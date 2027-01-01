/* r351 · OS AGLOMERADOS GLOBULARES DE VERDADE EM VOLTA DA VIA LÁCTEA. Monta a tabela AGLOB do index.html (entre as marcas
   GLOB:ini e GLOB:fim): os enxames de estrelas velhas que formam o halo da nossa galáxia, cada um na posição medida.

   DE ONDE VÊM, sem chave:
     1. a base de Holger Baumgardt (people.smp.uq.edu.au/HolgerBaumgardt/globular, combined_table.txt): a posição, a distância
        (Baumgardt e Vasiliev 2021, com o Gaia e o Hubble), a massa, o raio que contém metade da luz e o raio de maré;
     2. o catálogo de Harris (1996, edição de 2010), pelo arquivo HEASARC da NASA (tabela globclust): o nome popular (M13,
        47 Tucanae) e a quantidade de metais.
   Os dois são casados pela posição no céu. Os crus ficam em _gaia/ (fora do git; pode apagar, a ferramenta baixa de novo).

   Linha: [id, nome, outro nome, AR graus, Dec graus, anos-luz, massa em mil sóis, raio de meia luz em anos-luz, raio de maré em
   anos-luz, magnitude V, metais (log em relação ao Sol, 99 = sem medida), anos-luz até o centro da galáxia]
   Uso: node tools/globulares.js          baixa o que faltar, monta e cola no index.html
        node tools/globulares.js --lista  só mostra */
const fs = require('fs'), path = require('path'), https = require('https');
const RAIZ = path.join(__dirname, '..'), CACHE = process.env.GAIA_CACHE || path.join(RAIZ, '_gaia'), PC = 3.26156;
function pega(u){ return new Promise((ok, erro)=>{ const rq = https.get(u, {headers:{'User-Agent':'curl'}, timeout:50000}, r=>{ const b = []; r.on('data', d=>b.push(d)); r.on('end', ()=>r.statusCode === 200 ? ok(Buffer.concat(b).toString('latin1')) : erro(new Error('HTTP ' + r.statusCode + ' em ' + u))); }); rq.on('timeout', ()=>rq.destroy(new Error('tempo'))); rq.on('error', erro); }); }
async function guarda(nome, u){ const a = path.join(CACHE, nome); if(fs.existsSync(a) && fs.statSync(a).size > 4000) return fs.readFileSync(a, 'latin1'); fs.mkdirSync(CACHE, {recursive:true}); const s = await pega(u); fs.writeFileSync(a, s, 'latin1'); return s; }
function leVO(s){   /* a tabela VOTable em binário do HEASARC */
  const cab = [...s.matchAll(/<FIELD([^>]*)>/g)].map(m=>({nome:(m[1].match(/name="([^"]*)"/) || [])[1], tipo:(m[1].match(/datatype="([^"]*)"/) || [])[1]}));
  const b = Buffer.from(s.slice(s.indexOf('<STREAM'), s.indexOf('</STREAM>')).replace(/^<STREAM[^>]*>/, '').replace(/\s/g, ''), 'base64'), L = []; let i = 0;
  while(i < b.length){ const o = {}; for(const c of cab){ if(c.tipo === 'char'){ const n = b.readInt32BE(i); i += 4; o[c.nome] = b.toString('latin1', i, i + n).trim(); i += n; } else if(c.tipo === 'double'){ o[c.nome] = b.readDoubleBE(i); i += 8; } else if(c.tipo === 'int'){ const v = b.readInt32BE(i); o[c.nome] = v === -2147483648 ? NaN : v; i += 4; } else if(c.tipo === 'short'){ const v = b.readInt16BE(i); o[c.nome] = v === -32768 ? NaN : v; i += 2; } else throw new Error('tipo ' + c.tipo); } L.push(o); }
  return L; }
/* o nome como se escreve: NGC_6205 vira NGC 6205, Pal_5 vira PALOMAR 5, Ter_5 vira TERZAN 5 */
const LONGO = {Pal:'PALOMAR', Ter:'TERZAN', Djor:'DJORGOVSKI', Lil:'LILLER', Rup:'RUPRECHT', Arp:'ARP', AM:'AM', BH:'BH', HP:'HP', IC:'IC', NGC:'NGC', FSR:'FSR', ESO:'ESO', Ton:'TONANTZINTLA', UKS:'UKS', Pyxis:'PYXIS', Crater:'CRATER', Eridanus:'ERIDANUS', Whiting:'WHITING', Laevens:'LAEVENS', Liller:'LILLER', Mercer:'MERCER', Ryu:'RYU', Gran:'GRAN', Patchick:'PATCHICK', VVV:'VVV'};
const nomeDe = s=>{ const p = s.split('_'); return ((LONGO[p[0]] || p[0]) + ' ' + p.slice(1).join(' ')).trim().toUpperCase(); };
const num = (x, k)=>+(+x).toPrecision(k);
(async ()=>{
  const [B, H] = await Promise.all([guarda('glob_baumgardt.txt', 'https://people.smp.uq.edu.au/HolgerBaumgardt/globular/combined_table.txt'),
    guarda('glob_harris.xml', 'https://heasarc.gsfc.nasa.gov/xamin/vo/tap/sync?REQUEST=doQuery&LANG=ADQL&MAXREC=2000&QUERY=' + encodeURIComponent('select name, alt_name, ra, dec, metallicity, helio_distance, half_light_radius from globclust'))]);
  const harris = leVO(H), L = [];
  for(const ln of B.split('\n')){ if(!ln.trim() || ln[0] === '#') continue; const c = ln.trim().split(/\s+/); if(c.length < 20) continue;
    const ra = +c[1], dec = +c[2], h = harris.map(x=>({x, d:Math.hypot((x.ra - ra)*Math.cos(dec*Math.PI/180), x.dec - dec)})).sort((a, b)=>a.d - b.d)[0], H1 = (h && h.d < 0.12) ? h.x : null;
    let outro = (H1 && H1.alt_name) ? H1.alt_name.replace(/^M (\d+)$/, 'M$1').toUpperCase().replace('OMEGA CEN', 'ÔMEGA CENTAURI').replace('47 TUC', '47 TUCANAE') : '';
    const nome = nomeDe(c[0]); if(!/^(M\d+|47 TUCANAE|ÔMEGA CENTAURI)$/.test(outro)) outro = '';   /* só o nome popular; os outros apelidos são números de catálogos velhos */
    L.push([c[0].toLowerCase().replace(/[^a-z0-9]/g, ''), nome, outro, +ra.toFixed(3), +dec.toFixed(3), Math.round(+c[3]*1000*PC/10)*10, num(c[9]/1000, 3), num(c[16]*PC, 3), num(c[18]*PC, 3), num(c[11], 3), (H1 && isFinite(H1.metallicity) && H1.metallicity > -9 && H1.metallicity !== 0) ? +H1.metallicity.toFixed(2) : 99, Math.round(+c[5]*1000*PC/10)*10]); }
  L.sort((a, b)=>a[5] - b[5]);
  const ruim = L.filter(r=>r.some(v=>typeof v === 'number' && !isFinite(v)));
  console.log(L.length + ' aglomerados · ' + L.filter(r=>r[2]).length + ' com nome popular · o mais perto ' + L[0][1] + ' (' + L[0][5] + ') · o mais longe ' + L[L.length - 1][1] + ' (' + L[L.length - 1][5] + ') · ' + ruim.length + ' com buraco');
  for(const r of L.filter(r=>r[2] || ruim.includes(r))) console.log('  ' + r.join(' | '));
  if(process.argv[2] === '--lista') return;
  const F = path.join(RAIZ, 'index.html'), s = fs.readFileSync(F, 'utf8'), a = s.indexOf('/*GLOB:ini*/'), b = s.indexOf('/*GLOB:fim*/');
  if(a < 0 || b < 0){ console.error('ERRO: faltam as marcas GLOB no index.html'); process.exit(1); }
  fs.writeFileSync(F, s.slice(0, a) + '/*GLOB:ini*/\nconst AGLOB = [\n' + L.map(r=>' ' + JSON.stringify(r)).join(',\n') + '\n];\n' + s.slice(b));
  console.log('colado no index.html');
})().catch(e=>{ console.error('ERRO ' + e.message); process.exit(1); });
