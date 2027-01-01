/* r346 · AS ESTRELAS DE VERDADE EM VOLTA DE CADA SISTEMA (a sugestão 1 do r345). O céu visto de outro sol só tinha as 5 mil
   estrelas que se veem da Terra, levadas para o lugar de lá: longe daqui quase todas ficam fracas demais, e as vizinhas de
   lá, que daqui não se veem a olho nu, não estavam no mapa. Esta ferramenta assa, para cada sistema da tabela, a lista das
   estrelas que chegam a olho nu (magnitude 6) VISTAS DE LÁ, e grava ceuviz/<chave>.js, que o planetário baixa quando o céu
   daquele sistema abre.

   DE ONDE VÊM: o catálogo Gaia DR3 (ESA), pelo arquivo público gea.esac.esa.int/tap-server, sem chave.
     1. o céu inteiro até a magnitude G 9,5 com paralaxe maior que 0,45 milésimo de segundo de arco e medida a 5 erros ou
        mais (287 mil estrelas, 28 MB, uns 3 minutos; baixado uma vez);
     2. por sistema, dois ou três cones em volta dele para as estrelas mais fracas que só brilham de perto: G de 9,5 a 12 num
        raio de 14,5 graus, de 12 a 15 em 4 graus e, a menos de 650 anos-luz, de 15 a 17,5 em 1 grau, cada um só na faixa de
        paralaxe em volta da distância do sistema;
     3. as estrelas brilhantes demais para o Gaia medir bem (magnitude menor que 4), do ceu6.js, que tem a distância do
        Hipparcos.
   A CONTA: a estrela vai para onde a paralaxe manda, e o brilho visto de lá é o de daqui mais 5 log10 (distância de lá /
   distância daqui). A cor sai do índice BP-RP. Ficam de fora a própria estrela do sistema e as 166 estrelas com nome do
   mapa (o app já as leva para lá sozinho).
   O QUE NÃO É MEDIDO: a poeira entre as estrelas (o brilho de lá supõe a mesma poeira do caminho até aqui); e a
   profundidade de cada estrela tem o erro da paralaxe, que a centenas de anos-luz passa de alguns anos-luz.

   QUEM É CADA UMA (r350, tocar numa estrela do céu de outro sol abre a ficha dela): cada estrela leva a distância até lá e o
   número dela: o do Hipparcos (a tabela gaiadr3.hipparcos2_best_neighbour do próprio arquivo), ou o do Gaia quando o Hipparcos
   não a tem. A que tem planeta no censo (exo.js) leva o número dela lá. Os nomes (Bayer, Flamsteed, o nome próprio, o HD e o
   tipo espectral) moram à parte, no nomes6.js, que o tools/nomes6.js monta depois deste.

   Uso: node tools/ceuviz.js            assa todos os sistemas da tabela
        node tools/ceuviz.js kepler452  só um (ou vários)
        node tools/ceuviz.js --prova    confere a conta: o céu visto do lado do Sol tem que ter as estrelas do nosso
   A cópia do Gaia fica em _gaia/ (fora do git, uns 50 MB; pode apagar: a ferramenta baixa de novo). */
const fs = require('fs'), path = require('path'), https = require('https');
const RAIZ = path.join(__dirname, '..'), CACHE = process.env.GAIA_CACHE || path.join(RAIZ, '_gaia'), SAIDA = path.join(RAIZ, 'ceuviz');
const D2R = Math.PI/180, LIM = 6.0;
/* [chave, AR graus, Dec graus, anos-luz]: a posição que o planetário usa para o sistema (a do censo, ou a da estrela no céu
   do mapa). As chaves c_ são sistemas do censo, pelo nome da estrela no arquivo */
const SIS = [
  ['hd189', 300.18, 22.71, 64.5], ['aldebaran', 68.9805, 16.509, 65], ['toi700', 97.095, -65.58, 101.5], ['k218', 172.56, 7.59, 124],
  ['hd80606', 140.655, 50.6, 216.8], ['kepler16', 289.0758, 51.7572, 244.9], ['polaris', 37.95, 89.26, 433], ['betelgeuse', 88.8, 7.41, 548],
  ['antares', 247.3515, -26.432, 550], ['kepler186', 298.65, 43.95, 579.2], ['wasp76', 26.64, 2.7, 634.2], ['rigel', 78.6, -8.2, 860],
  ['wasp12', 97.635, 29.67, 1393.5], ['deneb', 310.35, 45.28, 1550], ['kepler452', 296.01, 44.28, 1799.5], ['psr1257', 195.015, 12.68, 1956.9],
  /* o PSR J1719-1438, a 3.900 anos-luz, fica de fora: a essa distância o recorte só alcança as gigantes, e a lista sairia pela metade */
  ['c_kepler444', 289.755, 41.63, 118.8], ['c_hd209458', 330.795, 18.88, 157.5], ['c_kepler37', 284.055, 44.52, 208.5], ['c_kepler1649', 292.5, 41.83, 300.7],
  ['c_kepler22', 289.215, 47.88, 634.8], ['c_kepler62', 283.215, 45.35, 981.3], ['c_kepler442', 285.36, 39.28, 1193.6], ['c_kepler11', 297.12, 41.91, 2108.1],
  ['c_koi351', 284.43, 49.31, 2766.6]
];
const dir = (ra, dec)=>{ const a = ra*D2R, d = dec*D2R; return [Math.cos(d)*Math.cos(a), Math.cos(d)*Math.sin(a), Math.sin(d)]; };
function pede(query, max){
  const qs = 'REQUEST=doQuery&LANG=ADQL&FORMAT=csv&MAXREC=' + (max || 400000) + '&QUERY=' + encodeURIComponent(query);
  return new Promise((ok, erro)=>{
    const rq = https.get('https://gea.esac.esa.int/tap-server/tap/sync?' + qs, {headers:{'User-Agent':'curl'}, timeout:280000}, r=>{
      const b = []; r.on('data', d=>b.push(d)); r.on('end', ()=>{ const tx = Buffer.concat(b).toString('utf8');
        if(r.statusCode !== 200 || /^\s*</.test(tx)) erro(new Error('HTTP ' + r.statusCode + ' ' + tx.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(-160))); else ok(tx); });
    });
    rq.on('timeout', ()=>rq.destroy(new Error('tempo'))); rq.on('error', erro);
  });
}
/* o arquivo recusa com 503 quando a fila dele enche: esperar e pedir de novo */
async function tap(query, max){
  for(let k = 0; k < 40; k++){
    try{ return await pede(query, max); }
    catch(e){ if(!/503|overloaded|tempo|ECONN|socket|EAI|502|504/i.test(String(e.message))) throw e; await new Promise(r=>setTimeout(r, 6000 + k*1500)); }
  }
  throw new Error('o arquivo do Gaia não respondeu: ' + query.slice(0, 70));
}
const COLS = 'ra, dec, parallax, parallax_error, phot_g_mean_mag, bp_rp, source_id';
async function guardado(nome, query){
  const arq = path.join(CACHE, nome);
  if(!(fs.existsSync(arq) && fs.statSync(arq).size > 40)){ fs.mkdirSync(CACHE, {recursive:true}); fs.writeFileSync(arq, await tap(query)); }
  return fs.readFileSync(arq, 'utf8').trim().split('\n').slice(1).map(l=>{ const p = l.split(','), c = p.slice(0, 6).map(Number); c.push(p[6].replace(/"/g, '').trim()); return c; }).filter(c=>c[2] > 0);   /* o número do Gaia tem 19 algarismos: fica em texto */
}
/* quatro pedidos por vez: a fila do arquivo é por pedido, e um de cada vez leva quatro vezes mais */
async function emFila(lista, n, faz){ let i = 0; await Promise.all(Array.from({length:n}, async ()=>{ while(i < lista.length){ const k = i++; await faz(lista[k], k); } })); }
/* o número Hipparcos de cada estrela do Gaia que o tem (99 mil) */
async function hipDoGaia(){
  const arq = path.join(CACHE, 'hip_do_gaia.csv');
  if(!(fs.existsSync(arq) && fs.statSync(arq).size > 40)){ fs.mkdirSync(CACHE, {recursive:true}); fs.writeFileSync(arq, await tap('SELECT source_id, original_ext_source_id FROM gaiadr3.hipparcos2_best_neighbour')); }
  const M = new Map(); fs.readFileSync(arq, 'utf8').trim().split('\n').slice(1).forEach(l=>{ const p = l.replace(/"/g, '').split(','); M.set(p[0].trim(), +p[1]); }); return M;
}
async function ceuInteiro(){
  const F = [[-5, 6.5], [6.5, 7.3], [7.3, 7.8], [7.8, 8.2], [8.2, 8.5], [8.5, 8.75], [8.75, 8.95], [8.95, 9.1], [9.1, 9.22], [9.22, 9.32], [9.32, 9.41], [9.41, 9.5]].map(q=>['ceuI_' + q[0] + '_' + q[1] + '.csv', q[0], q[1], 'parallax > 0.7'])
    .concat([[-5, 7.8], [7.8, 8.5], [8.5, 8.95], [8.95, 9.25], [9.25, 9.5]].map(q=>['ceuIL_' + q[0] + '_' + q[1] + '.csv', q[0], q[1], 'parallax > 0.45 AND parallax <= 0.7']));
  const P = []; await emFila(F, 4, async (f, k)=>{ P[k] = await guardado(f[0], 'SELECT ' + COLS + ' FROM gaiadr3.gaia_source WHERE phot_g_mean_mag >= ' + f[1] + ' AND phot_g_mean_mag < ' + f[2] + ' AND ' + f[3] + ' AND parallax_over_error > 5'); });
  return [].concat(...P);
}
async function cones(chave, ra, dec, dpc){
  const out = [], faz = async (l, g0, g1, raio, folga)=>{
    const q = 'SELECT ' + COLS + " FROM gaiadr3.gaia_source WHERE 1=CONTAINS(POINT('ICRS', ra, dec), CIRCLE('ICRS', " + ra + ', ' + dec + ', ' + raio + ')) AND phot_g_mean_mag >= ' + g0 + ' AND phot_g_mean_mag < ' + g1
      + ' AND parallax > ' + (1000/(dpc*(1 + folga))).toFixed(4) + ' AND parallax < ' + (1000/(dpc*(1 - folga))).toFixed(4) + ' AND parallax_over_error > 5';
    for(const c of await guardado('coneI_' + chave + '_' + l + '.csv', q)) out.push(c);
  };
  await faz('a', 9.5, 12, 14.5, 0.30); await faz('b', 12, 15, 4.0, 0.12);
  if(dpc < 200) await faz('c', 15, 17.5, 1.0, 0.08);
  return out;
}
/* a magnitude visual e o B-V a partir do G e do BP-RP (Riello et al. 2021, e uma reta por trechos para a cor) */
function vDe(g, c){ if(!(c > -1 && c < 6)) c = 0.8; return g + 0.02704 - 0.01424*c + 0.2156*c*c - 0.01426*c*c*c; }
function bvDe(c){ if(!(c > -1 && c < 6)) return 0.65; const T = [[-0.6, -0.33], [0, -0.02], [0.82, 0.65], [1.5, 1.17], [2.5, 1.6], [3.5, 1.75], [6, 1.9]];
  for(let i = 1; i < T.length; i++) if(c <= T[i][0]){ const k = (c - T[i - 1][0])/(T[i][0] - T[i - 1][0]); return T[i - 1][1] + k*(T[i][1] - T[i - 1][1]); } return 1.9; }
const corDe = bv=>bv < 0 ? 0 : (bv < 0.3 ? 1 : (bv < 0.6 ? 2 : (bv < 0.95 ? 3 : (bv < 1.4 ? 4 : 5))));   /* as seis faixas do localCorBV do app */
function doIndex(nome, fim){ const h = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8'), i = h.indexOf('const ' + nome + ' = ['), j = h.indexOf(fim, i); return new Function('return ' + h.slice(i + nome.length + 9, j + fim.length - 1))(); }
function ceu6(){ const w = {}; new Function('window', fs.readFileSync(path.join(RAIZ, 'ceu6.js'), 'utf8'))(w); return w.CEU6; }
const sepG = (a, b)=>Math.acos(Math.max(-1, Math.min(1, a[0]*b[0] + a[1]*b[1] + a[2]*b[2])))/D2R;
/* as estrelas candidatas, uma vez: [direção daqui, parsecs, magnitude visual daqui, B-V] */
async function candidatas(){
  const HG = await hipDoGaia(), G = (await ceuInteiro()).map(c=>({u:dir(c[0], c[1]), ra:c[0], dec:c[1], d:1000/c[2], v:vDe(c[4], c[5]), bv:bvDe(c[5]), g:c[4], id:c[6], hip:HG.get(c[6]) || 0}));
  const C6 = ceu6(), NOM = doIndex('ESTRELAS_CEU', ']];');
  /* as faixas de declinação do Gaia, para casar com o catálogo brilhante */
  const faixa = new Map(); G.forEach((s, i)=>{ const k = Math.floor((s.dec + 90)/0.1); if(!faixa.has(k)) faixa.set(k, []); faixa.get(k).push(i); });
  const perto = (ra, dec, raio, f)=>{ const u = dir(ra, dec), k0 = Math.floor((dec + 90)/0.1), n = Math.ceil(raio/0.1); let m = -1, md = raio;
    for(let k = k0 - n; k <= k0 + n; k++) for(const i of (faixa.get(k) || [])){ const s = G[i]; if(Math.abs(s.dec - dec) > raio || !f(s)) continue; const sp = sepG(u, s.u); if(sp < md){ md = sp; m = i; } } return m; };
  /* as 166 com nome: a gêmea no ceu6 (a regra do app: a mais perto a um quarto de grau) e a do Gaia saem */
  const fora6 = new Set(), foraG = new Set();
  for(const st of NOM){ const u = dir(st[2]*15, st[3]); let bi = -1, bd = 0.25;
    C6.forEach((c, j)=>{ if(Math.abs(c[1] - st[3]) > 0.3 || Math.abs(c[2] - st[4]) > 1.2) return; const sp = sepG(u, dir(c[0], c[1])); if(sp < bd){ bd = sp; bi = j; } });
    if(bi >= 0) fora6.add(bi);
    const ig = perto(st[2]*15, st[3], 0.05, s=>Math.abs(s.v - st[4]) < 1.5); if(ig >= 0) foraG.add(ig); }
  const out = []; let dup = 0;
  C6.forEach((c, j)=>{ const ig = perto(c[0], c[1], 0.03, s=>Math.abs(s.v - c[2]) < 1.0);
    if(fora6.has(j)){ if(ig >= 0) foraG.add(ig); return; }
    if(ig >= 0){ dup++; if(!G[ig].hip) G[ig].hip = c[4];   /* a mesma estrela: o número do ceu6.js vale quando o Gaia não a liga ao Hipparcos */
      if(c[2] < 4 && c[5] > 0) foraG.add(ig); else return; }   /* a brilhante fica com o Hipparcos; o resto, com o Gaia */
    if(c[5] > 0) out.push({u:dir(c[0], c[1]), d:c[5]/3.26156, v:c[2], bv:c[3], hip:c[4], id:''}); });
  const n6 = out.length; G.forEach((s, i)=>{ if(!foraG.has(i)) out.push(s); });
  return {lista:out, n6, dup, nG:G.length, foraG:foraG.size, fora6:fora6.size, HG};
}
/* o céu visto do ponto P (direção e parsecs): as estrelas com magnitude menor que LIM, [AR, Dec, magnitude, cor] */
function vistoDe(lista, P, dP, exclui){
  const O = [P[0]*dP, P[1]*dP, P[2]*dP], out = [];
  for(const s of lista){
    const x = s.u[0]*s.d - O[0], y = s.u[1]*s.d - O[1], z = s.u[2]*s.d - O[2], r = Math.hypot(x, y, z); if(r < 0.05) continue;
    const m = s.v + 5*Math.log10(r/s.d); if(m >= LIM) continue;
    if(exclui && sepG(P, s.u) < 0.03 && Math.abs(s.d - dP) < dP*0.12) continue;   /* a própria estrela do sistema */
    out.push([Math.atan2(y, x)/D2R, Math.asin(z/r)/D2R, m, corDe(s.bv), r, s]);
  }
  return out;
}
/* as estrelas com planeta no censo (exo.js), para dizer isso na ficha: [direção, anos-luz, número] */
let _EXO = null;
function censo(){ if(_EXO) return _EXO; const w = {}; new Function('window', fs.readFileSync(path.join(RAIZ, 'exo.js'), 'utf8'))(w); const D = w.EXO; return (_EXO = D.h.map((h, i)=>h[4] ? [dir(h[1]*15, h[2]), h[3], i] : null).filter(Boolean)); }
function comPlaneta(s){ for(const e of censo()){ if(Math.abs(e[0][2] - s.u[2]) > 0.0008) continue; if(sepG(e[0], s.u) < 0.02 && Math.abs(e[1] - s.d*3.26156) < e[1]*0.12) return e[2]; } return -1; }
/* quem é cada uma: a distância até lá (logaritmo, 2 bytes: 0,1 a 100 mil anos-luz em passos de 0,02%) e o número Hipparcos
   (3 bytes, zero quando não tem); os números do Gaia das que não têm Hipparcos vão num bloco à parte, 8 bytes cada, na ordem */
const LD0 = Math.log(0.1), LD1 = Math.log(1e5);
function quemSao(L){
  const b = Buffer.alloc(L.length*5), semHip = [];
  L.forEach((s, i)=>{ const q = Math.max(0, Math.min(65535, Math.round((Math.log(s[4]*3.26156) - LD0)/(LD1 - LD0)*65535))), h = s[5].hip || 0; b.writeUInt16BE(q, i*5); b.writeUIntBE(h, i*5 + 2, 3); if(!h) semHip.push(s[5].id || '0'); });
  const g = Buffer.alloc(semHip.length*8); semHip.forEach((id, i)=>g.writeBigUInt64BE(BigInt(id), i*8));
  const p = []; L.forEach((s, i)=>{ const e = comPlaneta(s[5]); if(e >= 0) p.push([i, e]); });
  return {q:b.toString('base64'), g:g.toString('base64'), p, nG:semHip.length};
}
function empacota(L){
  const b = Buffer.alloc(L.length*5);
  L.forEach((s, i)=>{ const ra = Math.round((((s[0] % 360) + 360) % 360)/360*65535), de = Math.round((s[1] + 90)/180*32767), mg = Math.max(0, Math.min(63, Math.round((s[2] + 3.3)/0.15))), c = s[3];
    b[i*5] = ra >> 8; b[i*5 + 1] = ra & 255; b[i*5 + 2] = de >> 7; b[i*5 + 3] = ((de & 127) << 1) | (mg >> 5); b[i*5 + 4] = ((mg & 31) << 3) | c; });
  return b.toString('base64');
}
(async ()=>{
  const args = process.argv.slice(2), C = await candidatas();
  console.log('candidatas: ' + C.lista.length + ' (Gaia ' + C.nG + ', brilhantes do ceu6 ' + C.n6 + ', as mesmas nos dois ' + C.dup + ', com nome fora ' + C.fora6 + ')');
  if(args[0] === '--prova'){
    const L = vistoDe(C.lista, dir(0, 0), 0.02, false), c6 = ceu6().filter(c=>c[2] < LIM).length;
    const hist = [0, 0, 0, 0, 0, 0, 0, 0]; L.forEach(s=>{ hist[Math.max(0, Math.min(7, Math.floor(s[2] + 2)))]++; });
    console.log('visto do lado do Sol: ' + L.length + ' estrelas até a magnitude ' + LIM + ' (o ceu6.js tem ' + c6 + ', das quais ' + C.fora6 + ' com nome ficam de fora) · por magnitude de -2 a 5: ' + hist.join(' '));
    return;
  }
  fs.mkdirSync(SAIDA, {recursive:true});
  const quais = SIS.filter(q=>!args.length || args.indexOf(q[0]) >= 0);
  await emFila(quais, 4, async q=>{ await cones(q[0], q[1], q[2], q[3]/3.26156); console.log('baixado ' + q[0]); });   /* os cones de todos, quatro por vez; a conta vem depois */
  for(const [chave, ra, dec, ly] of quais){
    const dP = ly/3.26156, P = dir(ra, dec);
    const extra = (await cones(chave, ra, dec, dP)).map(c=>({u:dir(c[0], c[1]), d:1000/c[2], v:vDe(c[4], c[5]), bv:bvDe(c[5]), id:c[6], hip:C.HG.get(c[6]) || 0}));
    const L = vistoDe(C.lista.concat(extra), P, dP, true).sort((a, b)=>a[2] - b[2]);
    const nCone = vistoDe(extra, P, dP, true).length, perto = L.filter(s=>s[4] < 10).length, Q = quemSao(L);
    const js = '/* r346 · o ceu visto de ' + chave + ': as estrelas que chegam a olho nu vistas de la (tools/ceuviz.js, catalogo Gaia DR3 da ESA e\n'
      + '   Hipparcos). d: cinco bytes por estrela (AR e Dec vistas de la, magnitude e cor). q (r350): mais cinco, a distancia ate la e\n'
      + '   o numero Hipparcos. g: o numero do Gaia das que nao tem Hipparcos, oito bytes cada, na ordem. p: as que tem planeta no censo. */\n'
      + "(window.CEUVIZ = window.CEUVIZ || {})['" + chave + "'] = {n:" + L.length + ', ly:' + ly + ", d:'" + empacota(L) + "', q:'" + Q.q + "', g:'" + Q.g + "', p:" + JSON.stringify(Q.p) + "};\n";
    fs.writeFileSync(path.join(SAIDA, chave + '.js'), js);
    console.log(chave.padEnd(14) + String(ly).padStart(7) + ' al · ' + String(L.length).padStart(5) + ' estrelas (' + nCone + ' dos cones, ' + perto + ' a menos de 33 al) · a mais brilhante ' + L[0][2].toFixed(1) + ' · ' + (L.length - Q.nG) + ' com Hipparcos, ' + Q.p.length + ' com planeta no censo · ' + (js.length/1024).toFixed(0) + ' KB');
  }
})().catch(e=>{ console.error('ERRO', e.message); process.exit(1); });
