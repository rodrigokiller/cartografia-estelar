/* O CENSO DOS EXOPLANETAS (r310): baixa a tabela pscomppars do NASA Exoplanet
   Archive (uma linha por planeta confirmado, parametros compostos) e grava
   exo.js na raiz, compacto, para a camada EXOPLANETAS do mapa 1:1. O TAP do
   arquivo responde 200 SEM cabecalho CORS, entao o navegador nao pode buscar
   direto: e fonte de BUILD, como o tle_snapshot.js. Rodar de vez em quando.
   Uso: node tools/exo.js
   Formato gravado (window.EXO):
     dia            a data da geracao
     met[k]         os nomes dos metodos de descoberta
     h[i]  = [nome, RA em horas, Dec em graus, distancia em anos-luz, n planetas, temperado 0/1, tipo espectral, Teff K, raio Sois, massa Sois]  (r313: os tres ultimos podem ser null)
     p[j]  = [i da estrela, nome, raio em Terras, massa em Terras, periodo em dias, Teq em K, ano, k do metodo, semi-eixo em UA, excentricidade, transito (dia juliano - 2400000)]
             (r344: os tres ultimos, para a cena 1:1 de cada sistema; podem ser null, e os null do fim da linha sao cortados)
   Temperado = tem ao menos um planeta com raio < 1,8 Terras e Teq entre 180 e 320 K
   (a faixa em que agua liquida e concebivel; e um filtro, nao uma promessa).
   r325 · OS NUMEROS NAO MUDAM DE DONO: o indice da estrela (exo_N) e a ordem dos planetas dela (exo_N_k) estao
   dentro dos LINKS que as pessoas guardam (#sistema=exo_495) e no registro de visitas. O arquivo nao promete ordem
   nenhuma, entao a cada geracao as estrelas e os planetas que ja estavam no exo.js anterior ficam onde estavam e
   so o que e NOVO entra no fim. Estrela que sumiu do arquivo (rarissimo: planeta desmentido) continua na lista com
   zero planetas, para o numero dela nao passar para outra.   */
const fs = require('fs'), path = require('path');
const COLS = 'hostname,ra,dec,sy_dist,pl_name,pl_rade,pl_bmasse,pl_orbper,pl_eqt,disc_year,discoverymethod,st_spectype,st_teff,st_rad,st_mass,pl_orbsmax,pl_orbeccen,pl_tranmid';   /* r313: a estrela medida (temperatura, raio, massa) para o sistema gerado */
const URL = 'https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+' + COLS + '+from+pscomppars&format=csv';
function csv(txt){
  /* o CSV do arquivo poe aspas so nos campos com virgula ou espaco: parser simples com aspas */
  const linhas = txt.replace(/\r/g, '').split('\n').filter(l => l.length);
  const out = [];
  for(const l of linhas){
    const campos = []; let cur = '', q = false;
    for(let i = 0; i < l.length; i++){
      const c = l[i];
      if(c === '"'){ q = !q; continue; }
      if(c === ',' && !q){ campos.push(cur); cur = ''; continue; }
      cur += c;
    }
    campos.push(cur); out.push(campos);
  }
  return out;
}
const num = (s, d) => { const n = parseFloat(s); return isFinite(n) ? +n.toFixed(d) : null; };
(async ()=>{
  const r = await fetch(URL);
  if(!r.ok) throw new Error('HTTP ' + r.status);
  const rows = csv(await r.text()); rows.shift();
  const hosts = new Map(), met = [], p = [];
  /* r325 · a ordem de antes manda */
  let velho = null;
  try{ const w = {}; new Function('window', fs.readFileSync(path.join(__dirname, '..', 'exo.js'), 'utf8'))(w); velho = w.EXO; }catch(e){}
  const ordemPl = new Map();   /* nome do planeta -> posicao antiga dentro da estrela */
  if(velho){
    velho.met.forEach(m=>met.push(m));
    velho.h.forEach((H, i)=>hosts.set(H[0], {i, nome:H[0], ra:H[1], dec:H[2], ly:H[3], n:0, temp:0, spec:H[6] || '', teff:H[7], srad:H[8], smass:H[9], velha:true}));
    const cont = new Map(); velho.p.forEach(P=>{ const k = cont.get(P[0]) || 0; ordemPl.set(P[1], k); cont.set(P[0], k + 1); });
  }
  const nAntesH = hosts.size, nAntesP = velho ? velho.p.length : 0;
  for(const c of rows){
    const [host, ra, dec, dist, pl, rade, masse, per, teq, ano, metodo, spec, teff, srad, smass, sma, ecc, tran] = c;
    const dpc = parseFloat(dist); if(!isFinite(dpc) || dpc <= 0) continue;
    if(!hosts.has(host)) hosts.set(host, {i:hosts.size, nome:host, ra:num(+ra/15, 3), dec:num(dec, 2), ly:num(dpc*3.26156, 1), n:0, temp:0, spec:(spec || '').trim(), teff:num(teff, 0), srad:num(srad, 2), smass:num(smass, 2)});
    const H = hosts.get(host); H.n++;
    if(H.velha){ H.velha = false; H.ra = num(+ra/15, 3); H.dec = num(dec, 2); H.ly = num(dpc*3.26156, 1); H.spec = (spec || '').trim(); H.teff = num(teff, 0); H.srad = num(srad, 2); H.smass = num(smass, 2); }   /* a medida mais nova vale */
    let k = met.indexOf(metodo); if(k < 0){ met.push(metodo); k = met.length - 1; }
    const R = num(rade, 2), T = num(teq, 0);
    if(R !== null && R < 1.8 && T !== null && T >= 180 && T <= 320) H.temp = 1;
    /* r344 · o periodo com seis casas (a fase de um transito de anos atras depende dele), o semi-eixo com quatro algarismos, o transito ao minuto */
    const aU = parseFloat(sma), eX = parseFloat(ecc), tJ = parseFloat(tran);
    const lin = [H.i, pl, R, num(masse, 1), num(per, per && parseFloat(per) < 400 ? 6 : 2), T, parseInt(ano) || null, k, (isFinite(aU) && aU > 0) ? +aU.toPrecision(4) : null, (isFinite(eX) && eX > 0.005) ? +eX.toFixed(3) : null, (isFinite(tJ) && tJ > 2400000) ? +(tJ - 2400000).toFixed(3) : null];
    while(lin.length > 8 && lin[lin.length - 1] === null) lin.pop();
    p.push(lin);
  }
  /* dentro de cada estrela: os planetas que ja existiam na ordem de antes, os novos depois (ordenacao estavel) */
  { const porEstrela = new Map();
    p.forEach((P, k)=>{ if(!porEstrela.has(P[0])) porEstrela.set(P[0], []); porEstrela.get(P[0]).push([ordemPl.has(P[1]) ? ordemPl.get(P[1]) : 1e6 + k, P]); });
    p.length = 0;
    [...porEstrela.keys()].sort((a, b)=>a - b).forEach(i=>porEstrela.get(i).sort((a, b)=>a[0] - b[0]).forEach(x=>p.push(x[1]))); }
  const h = [...hosts.values()].map(H => [H.nome, H.ra, H.dec, H.ly, H.n, H.temp, H.spec, H.teff, H.srad, H.smass]);
  if(velho){
    let mudou = 0; velho.h.forEach((H, i)=>{ if(h[i][0] !== H[0]) mudou++; });
    const sumidas = h.filter(H=>H[4] === 0).length;
    console.log('antes: ' + nAntesP + ' planetas em ' + nAntesH + ' estrelas (' + velho.dia + ') · estrelas novas: ' + (h.length - nAntesH) + ' · planetas novos: ' + (p.length - nAntesP) + ' · estrelas que mudaram de numero: ' + mudou + ' (tem que ser 0) · sumidas do arquivo: ' + sumidas);
    if(mudou) throw new Error('a ordem antiga nao foi preservada');
  }
  const dia = new Date().toISOString().slice(0, 10);
  const js = '/* o censo dos exoplanetas confirmados (r310) · NASA Exoplanet Archive, tabela pscomppars · gerado por tools/exo.js em ' + dia + ' · nao editar a mao */\n'
    + 'window.EXO = ' + JSON.stringify({dia, met, h, p}) + ';\n';
  fs.writeFileSync(path.join(__dirname, '..', 'exo.js'), js);
  const temp = h.filter(x => x[5]).length;
  console.log('exo.js · ' + p.length + ' planetas · ' + h.length + ' estrelas (' + temp + ' com mundo temperado) · ' + met.length + ' metodos · ' + (js.length/1024).toFixed(0) + ' KB · ' + dia);
})().catch(e=>{ console.error('FALHA: ' + e.message); process.exit(1); });
