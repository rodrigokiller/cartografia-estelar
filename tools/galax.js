/* r350 · AS GALÁXIAS DE VERDADE EM VOLTA DA NOSSA. O fundo do zoom mais aberto do mapa 1:1 eram 900 manchinhas sorteadas (e, por
   um limite de alcance da câmera do céu, nem apareciam). Esta ferramenta monta o galax.js com as galáxias do universo próximo
   no lugar delas, que o app baixa quando o zoom passa da Via Láctea.

   DE ONDE VÊM: o arquivo HEASARC da NASA (heasarc.gsfc.nasa.gov/xamin/vo/tap), sem chave.
     1. neargalcat: o catálogo atualizado das galáxias próximas (Karachentsev, Makarov e Kaisina 2013), 869 galáxias até uns
        36 milhões de anos-luz, com a distância MEDIDA uma a uma (Cefeidas, ponta do ramo das gigantes, Tully-Fisher);
     2. twomassrsc: o levantamento de desvios para o vermelho do 2MASS (Huchra et al. 2012), 44 mil galáxias no céu inteiro.
   A CONTA: as do primeiro entram com a distância da tabela. As do segundo, com a velocidade de afastamento dividida por 70 km/s
   por megaparsec (corrigida do movimento do Sol no Grupo Local, ou em relação ao fundo cósmico para as rápidas). Isso erra
   onde a velocidade própria é grande: por isso as galáxias dos aglomerados de Virgem, Fornalha, Perseu e Coma vão para a
   distância do aglomerado delas, espalhadas pela largura dele, como se faz nos mapas. Do segundo catálogo ficam as luminosas
   (magnitude absoluta K menor que o limite LUZ, que aperta em dois degraus com a distância, como a própria busca do 2MASS).
   FORA: as que o mapa já desenha (Via Láctea, as duas Nuvens, Andrômeda, Triângulo, Sombrero e Redemoinho com a companheira).

   Saída: galax.js, sete bytes por galáxia: AR (16 bits), Dec (16), distância em logaritmo (16) e um byte com o brilho, o tipo, se
   a distância foi medida e se ela é a do aglomerado (r351); e, na mesma ordem, o nome de catálogo de cada uma.
   Uso: node tools/galax.js            baixa (uma vez, em _gaia/) e monta
        node tools/galax.js --baixa    só baixa */
const fs = require('fs'), path = require('path'), https = require('https');
const RAIZ = path.join(__dirname, '..'), CACHE = process.env.GAIA_CACHE || path.join(RAIZ, '_gaia'), D2R = Math.PI/180, MPC = 3.26156;
const ATE = 330, LUZ = ly=>ly < 110 ? -21.6 : (ly < 200 ? -23.2 : -24.2);   /* o que o levantamento vê inteiro a cada distância: perto, também as menos luminosas */
function pede(query){ return new Promise((ok, erro)=>{
  const u = 'https://heasarc.gsfc.nasa.gov/xamin/vo/tap/sync?REQUEST=doQuery&LANG=ADQL&MAXREC=60000&QUERY=' + encodeURIComponent(query);
  const rq = https.get(u, {headers:{'User-Agent':'curl'}, timeout:55000}, r=>{ const b = []; r.on('data', d=>b.push(d)); r.on('end', ()=>{ const s = Buffer.concat(b).toString('latin1'); (r.statusCode === 200 && /<STREAM/.test(s)) ? ok(s) : erro(new Error('HTTP ' + r.statusCode + ' ' + s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 200))); }); });
  rq.on('timeout', ()=>rq.destroy(new Error('tempo'))); rq.on('error', erro); }); }
async function guarda(nome, query){ const a = path.join(CACHE, nome); if(fs.existsSync(a) && fs.statSync(a).size > 400) return fs.readFileSync(a, 'latin1'); fs.mkdirSync(CACHE, {recursive:true});
  for(let k = 0; ; k++){ try{ const s = await pede(query); fs.writeFileSync(a, s, 'latin1'); return s; }catch(e){ if(k >= 3) throw e; await new Promise(r=>setTimeout(r, 2500*(k + 1))); } } }
/* a tabela VOTable em binário: cada campo no tipo dele, na ordem */
function le(s){
  const cab = [...s.matchAll(/<FIELD([^>]*)>/g)].map(m=>({nome:(m[1].match(/name="([^"]*)"/) || [])[1], tipo:(m[1].match(/datatype="([^"]*)"/) || [])[1]}));
  const b = Buffer.from(s.slice(s.indexOf('<STREAM'), s.indexOf('</STREAM>')).replace(/^<STREAM[^>]*>/, '').replace(/\s/g, ''), 'base64'), L = []; let i = 0;
  while(i < b.length){ const o = {}; for(const c of cab){
    if(c.tipo === 'char'){ const n = b.readInt32BE(i); i += 4; o[c.nome] = b.toString('latin1', i, i + n).trim(); i += n; }
    else if(c.tipo === 'double'){ o[c.nome] = b.readDoubleBE(i); i += 8; } else if(c.tipo === 'int'){ const v = b.readInt32BE(i); o[c.nome] = v === -2147483648 ? NaN : v; i += 4; }
    else if(c.tipo === 'short'){ const v = b.readInt16BE(i); o[c.nome] = v === -32768 ? NaN : v; i += 2; } else throw new Error('tipo ' + c.tipo); } L.push(o); }
  return L;
}
const dir = (ra, dec)=>[Math.cos(dec*D2R)*Math.cos(ra*D2R), Math.cos(dec*D2R)*Math.sin(ra*D2R), Math.sin(dec*D2R)];
const sep = (a, b)=>Math.acos(Math.max(-1, Math.min(1, a[0]*b[0] + a[1]*b[1] + a[2]*b[2])))/D2R;
const AGLOM = [   /* nome, AR, Dec, raio em graus, velocidade de e até, distância em Mpc, meia largura em Mpc */
  ['Virgem', 187.706, 12.391, 6, -700, 2700, 16.5, 1.0], ['Fornalha', 54.621, -35.45, 4.2, 500, 2300, 19.0, 0.6],
  ['Perseu', 49.95, 41.51, 1.6, 2800, 8000, 73.6, 1.2], ['Coma', 194.953, 27.981, 1.8, 4300, 9800, 98.5, 1.6]];
const DESENHADAS = [[80.894, -69.756, 4], [13.187, -72.829, 2.5], [10.685, 41.269, 0.3], [23.462, 30.66, 0.3], [189.998, -11.623, 0.1], [202.47, 47.195, 0.08], [202.498, 47.266, 0.05]];
/* r351 · as galáxias famosas que o app desenha e nomeia (GAL_FAMA, no index.html): o ponto delas sai daqui, senão ficariam duas no mesmo lugar */
const FAMOSAS = [[148.888, 69.065], [148.968, 69.680], [201.365, -43.019], [204.254, -29.866], [210.802, 54.349], [11.888, -25.288], [187.706, 12.391], [53.402, -36.140], [189.087, 25.988], [180.471, -18.868], [180.474, -18.886],
  [338.967, 33.945], [338.986, 33.966], [338.993, 33.966], [339.015, 33.976], [339.014, 33.948], [9.421, -33.716]];
/* r355 · as galáxias satélites da nossa e as de Andrômeda (SATG e SATM, do tools/satelites_vl.js) têm ponto próprio, na distância do outro
   catálogo: aqui elas repetiam, algumas a mais de um milhão de anos-luz do lugar. A Bol 520 é um aglomerado globular que o catálogo lista junto */
const LVDB = path.join(CACHE, 'lvdb_v1.1.3.csv');
function satelites(){ if(!fs.existsSync(LVDB)) throw new Error('falta ' + LVDB + ': rode antes node tools/satelites_vl.js --lista'); const L = fs.readFileSync(LVDB, 'utf8').split(/\r?\n/), h = L[0].split(','), k = ['ra', 'dec', 'table', 'confirmed_real'].map(x=>h.indexOf(x)), q = l=>{ const c = []; let v = '', a = false; for(const x of l){ if(x === '"') a = !a; else if(x === ',' && !a){ c.push(v); v = ''; } else v += x; } c.push(v); return c; };
  return L.slice(1).filter(Boolean).map(q).filter(c=>/^dwarf_(mw|m31)$/.test(c[k[2]]) && +c[k[3]] === 1).map(c=>[+c[k[0]], +c[k[1]]]); }
/* as galáxias do catálogo de Messier, que os dois levantamentos às vezes chamam só pelo número NGC */
const MESSIER = {221:32, 4472:49, 4579:58, 4621:59, 4649:60, 4303:61, 5055:63, 4826:64, 3623:65, 3627:66, 628:74, 1068:77, 4374:84, 4382:85, 4406:86, 4501:88, 4552:89, 4569:90, 4548:91, 4736:94, 3351:95, 3368:96, 4192:98, 4254:99, 4321:100, 5866:102, 3379:105, 4258:106, 3556:108, 3992:109, 205:110};
function sorteio(i){ const x = Math.sin(i*127.1 + 311.7)*43758.5453; return x - Math.floor(x); }
(async ()=>{
  const C2 = 'name, ra, dec, ks_mag_0_tot, radial_velocity, morph_type';
  const [U, ...P] = await Promise.all([guarda('gal_perto.xml', 'select name, ra, dec, distance, distance_method, linear_diameter, bmag, abs_bmag, morph_type from neargalcat'),
    ...[[-5, 9.8], [9.8, 10.6], [10.6, 11.1], [11.1, 11.5], [11.5, 12.5]].map(q=>guarda('gal_2mrs_' + q[0] + '.xml', 'select ' + C2 + ' from twomassrsc where ks_mag_0_tot >= ' + q[0] + ' and ks_mag_0_tot < ' + q[1]))]);
  const perto = le(U), longe = [].concat(...P.map(le));
  console.log('baixadas: ' + perto.length + ' próximas, ' + longe.length + ' do 2MASS');
  if(process.argv[2] === '--baixa') return;
  const fora = u=>DESENHADAS.some(q=>sep(dir(q[0], q[1]), u) < q[2]), famosa = u=>FAMOSAS.some(q=>sep(dir(q[0], q[1]), u) < 0.022);
  /* r351 · o nome de catálogo de cada uma (o toque numa galáxia abre a ficha dela): MESSIER_049 vira M49, NGC_0253 vira N253 (o app escreve por extenso) */
  const SAT = satelites().map(q=>dir(q[0], q[1])); let nSat = 0;   /* r355 */
  const nomes = {}; for(const q of le(await guarda('gal_2mrs_nomes.xml', 'select name, alt_name from twomassrsc where ks_mag_0_tot < 11.9'))) if(q.alt_name) nomes[q.name] = q.alt_name;
  const curto = (s, perto)=>{ const w = String(s || '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim(); let m;
    if((m = w.match(/^(?:MESSIER|M) ?0*(\d+)$/i))) return 'M' + m[1]; if((m = w.match(/^NGC ?0*(\d+\w?)$/i))) return MESSIER[m[1]] ? 'M' + MESSIER[m[1]] : 'N' + m[1]; if((m = w.match(/^IC ?0*(\d+\w?)$/i))) return 'I' + m[1]; if((m = w.match(/^UGC ?0*(\d+\w?)$/i))) return 'U' + m[1]; if((m = w.match(/^ESO ?(\d+)[- ]*G? ?0*(\d+\w?)$/i))) return 'E' + (+m[1]) + '-' + m[2];
    return (/^(UGCA|DDO|KDG|KK|KKH|KKR|MCG|CGCG|MRK|ARK|PGC|LEO|SEXTANS|MAFFEI|HOLMBERG|HO|CIRCINUS|DWINGELOO|FAIRALL|ARP|VV|III ZW|II ZW|VII ZW|WLM|PHOENIX|TUCANA|CETUS|DRACO|CARINA|FORNAX|SCULPTOR|ANTLIA|PEGASUS|AND|CANIS|SAGITTARIUS|SAG)/i.test(w) && w.length < 20) ? w.toUpperCase().replace(/[,|']/g, '') : (perto ? w.replace(/\[[^\]]*\]/g, '').toUpperCase().replace(/[,|']/g, '').trim().slice(0, 20) : ''); };   /* as próximas têm todas nome, mesmo que seja o de um levantamento de rádio */
  const out = []; let nFora = 0, nAgl = {};
  for(const g of perto){ const u = dir(g.ra, g.dec), dM = g.distance; if(!(dM > 0.02) || famosa(u)) { nFora++; continue; }
    if(dM < 1.6 && (/^(BOL520|SMC|LMC)$/i.test(String(g.name).trim()) || SAT.some(q=>sep(q, u) < 0.12))){ nSat++; continue; }
    if(fora(u) && dM < 20 && (dM < 0.095 || dM > 0.7)){ const q = DESENHADAS.find(x=>sep(dir(x[0], x[1]), u) < x[2]); if(sep(dir(q[0], q[1]), u) < 0.02){ nFora++; continue; } }
    const MB = isFinite(g.abs_bmag) ? g.abs_bmag : -12; out.push({ra:g.ra, dec:g.dec, ly:dM*MPC, lum:MB < -19 ? 3 : (MB < -16 ? 2 : (MB < -12.5 ? 1 : 0)), tipo:g.morph_type < 0 ? 0 : (g.morph_type <= 4 ? 1 : 2), u, perto:1, nome:g.name}); }
  const nP = out.length;
  /* a equatorial para a galáctica, para a correção da velocidade */
  const PN = dir(192.85948, 27.12825), C0 = dir(266.40500, -28.93617), E0 = [PN[1]*C0[2] - PN[2]*C0[1], PN[2]*C0[0] - PN[0]*C0[2], PN[0]*C0[1] - PN[1]*C0[0]], pr = (a, b)=>a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
  const CMB = (()=>{ const l = 264.021*D2R, b = 48.253*D2R; return [Math.cos(b)*Math.cos(l), Math.cos(b)*Math.sin(l), Math.sin(b)]; })();
  let k = 0;
  for(const g of longe){ k++; const v = g.radial_velocity; if(!isFinite(v) || !isFinite(g.ks_mag_0_tot)) continue; const u = dir(g.ra, g.dec), gal = [pr(u, C0), pr(u, E0), pr(u, PN)];
    if((fora(u) && v < 1500) || famosa(u)) continue;
    let dM = 0; const ag = AGLOM.find(a=>v >= a[4] && v <= a[5] && sep(dir(a[1], a[2]), u) < a[3]);
    if(ag){ dM = ag[6] + (sorteio(k) + sorteio(k + 0.37) - 1)*ag[7]*1.4; nAgl[ag[0]] = (nAgl[ag[0]] || 0) + 1; }
    else { const vLG = v + 300*gal[1], vC = v + 369.8*pr(gal, CMB); dM = (v > 3000 ? vC : vLG)/70; }
    const ly = dM*MPC; if(!(dM > 4) || ly > ATE) continue;
    if(ly < 40 && out.slice(0, nP).some(p=>Math.abs(p.dec - g.dec) < 0.05 && sep(p.u, u) < 0.05)) continue;   /* a mesma do catálogo próximo */
    const MK = g.ks_mag_0_tot - 5*Math.log10(dM*1e5); if(MK > LUZ(ly)) continue;
    out.push({ra:g.ra, dec:g.dec, ly, lum:MK < -25.6 ? 3 : (MK < -24.9 ? 2 : 1), tipo:/^-/.test(g.morph_type) ? 0 : (+String(g.morph_type).slice(0, 2).trim() <= 4 ? 1 : 2), u, nome:nomes[g.name], agl:ag ? 1 : 0}); }
  out.sort((a, b)=>a.ly - b.ly);
  const b = Buffer.alloc(out.length*7), L0 = Math.log(0.05), L1 = Math.log(400);
  out.forEach((g, i)=>{ b.writeUInt16BE(Math.round((((g.ra % 360) + 360) % 360)/360*65535), i*7); b.writeUInt16BE(Math.round((g.dec + 90)/180*65535), i*7 + 2); b.writeUInt16BE(Math.max(0, Math.min(65535, Math.round((Math.log(g.ly) - L0)/(L1 - L0)*65535))), i*7 + 4); b[i*7 + 6] = g.lum | (g.tipo << 2) | (g.perto ? 16 : 0) | (g.agl ? 32 : 0); });
  const N = out.map(g=>curto(g.nome, g.perto)), comNome = N.filter(Boolean).length;
  const js = '/* r350 · as galaxias do universo proximo (tools/galax.js, arquivo HEASARC da NASA): o catalogo de galaxias proximas de Karachentsev et al.\n   2013 e o levantamento 2MASS de Huchra et al. 2012. Sete bytes cada: AR, Dec, distancia (logaritmo, de 0,05 a 400 milhoes de anos-luz), brilho e tipo. */\n'
    + 'window.GALAX = {n:' + out.length + ', nPerto:' + nP + ", d:'" + b.toString('base64') + "',\nm:'" + N.join(',') + "'};\n";
  fs.writeFileSync(path.join(RAIZ, 'galax.js'), js);
  const faixa = [[0, 4], [4, 12], [12, 36], [36, 70], [70, 120], [120, 200], [200, 330]].map(q=>q[0] + ' a ' + q[1] + ': ' + out.filter(g=>g.ly >= q[0] && g.ly < q[1]).length).join(' · ');
  console.log(out.length + ' galáxias (' + nP + ' com distância medida, ' + nFora + ' fora por já estarem desenhadas ou sem distância, ' + nSat + ' satélites da nossa e de Andrômeda) · aglomerados ' + JSON.stringify(nAgl) + '\npor distância, em milhões de anos-luz: ' + faixa + '\n' + (js.length/1024).toFixed(0) + ' KB');
  console.log(comNome + ' com nome de catálogo · perto sem nome: ' + out.filter((g, i)=>g.perto && !N[i]).length);
  /* conferência com distâncias conhecidas de outra fonte */
  for(const q of [['M81 (fora)', 148.888, 69.065, 0], ['M87 (fora)', 187.706, 12.391, 0], ['M49', 187.445, 8.000, 54], ['M106', 184.740, 47.304, 24.7], ['NGC 4945', 196.364, -49.468, 12], ['NGC 1316', 50.674, -37.208, 62], ['M104 (fora)', 189.998, -11.623, 0]]){ const u = dir(q[1], q[2]), g = out.filter(x=>sep(x.u, u) < 0.06).sort((a, c)=>c.lum - a.lum)[0]; console.log('  ' + q[0] + ': ' + (g ? g.ly.toFixed(1) : 'não está') + ' (conhecida: ' + q[3] + ')'); }
})().catch(e=>{ console.error('ERRO ' + e.message); process.exit(1); });
