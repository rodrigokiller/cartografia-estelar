/* r354 · AS GALÁXIAS SATÉLITES DA VIA LÁCTEA E AS CORRENTES DE ESTRELAS. Monta as tabelas SATG e CORR_TRILHA do index.html (entre as
   marcas SATG:ini e SATG:fim): as galáxias anãs em volta da nossa, cada uma na posição medida, e o caminho de três correntes.

   DE ONDE VÊM, sem chave:
     1. o Local Volume Database (Pace 2025, arXiv 2411.07424; github.com/apace7/local_volume_database, domínio público CC0), arquivo
        comb_all.csv, a tabela dwarf_mw: posição, distância, raio de meia luz, forma, brilho, metais, massa e velocidade;
     2. o galstreams (Mateu 2023; github.com/cmateu/galstreams, licença BSD de 3 cláusulas): o traçado da corrente de Sagitário
        (Antoja et al. 2020), da Órfã e Chenab (Koposov et al. 2023) e da GD-1 (Ibata et al. 2021).
   Ficam de fora as desmentidas (confirmed_real = 0) e as duas Nuvens de Magalhães, que o mapa já tem. Os crus ficam em _gaia/
   (fora do git; pode apagar, a ferramenta baixa de novo).

   SATG: [id, nome, nome em inglês, AR graus, Dec graus, anos-luz, raio de meia luz em anos-luz (no eixo maior), achatamento,
   ângulo de posição (999 = sem medida), magnitude absoluta V, metais (log em relação ao Sol, 99 = sem medida), log da massa dentro do
   miolo em sóis (0 = sem medida), anos-luz até o centro da galáxia, velocidade em relação à galáxia em km/s (9999 = sem medida),
   magnitude aparente V, marca: 1 chegou com a Grande Nuvem de Magalhães, 2 ainda pode ser um aglomerado]
   SATM (r355): as satélites de Andrômeda, a tabela dwarf_m31 do mesmo catálogo, nas mesmas colunas, com a distância até o centro de
   ANDRÔMEDA (ou do Triângulo) no lugar da distância até o centro da nossa; marca: 1 satélite do Triângulo, 2 ainda em dúvida, 4 sozinha
   CORR_TRILHA: {id: [AR, Dec, anos-luz, AR, Dec, anos-luz...]}
   Uso: node tools/satelites_vl.js          baixa o que faltar, monta e cola no index.html
        node tools/satelites_vl.js --lista  só mostra */
const fs = require('fs'), path = require('path'), https = require('https');
const RAIZ = path.join(__dirname, '..'), CACHE = process.env.GAIA_CACHE || path.join(RAIZ, '_gaia'), PC = 3.26156, VERSAO = 'v1.1.3';
function pega(u, n){ return new Promise((ok, erro)=>{ const rq = https.get(u, {headers:{'User-Agent':'curl'}, timeout:50000}, r=>{ if(r.statusCode > 299 && r.statusCode < 400 && r.headers.location && (n || 0) < 5){ r.resume(); return ok(pega(new URL(r.headers.location, u).href, (n || 0) + 1)); } const b = []; r.on('data', d=>b.push(d)); r.on('end', ()=>r.statusCode === 200 ? ok(Buffer.concat(b).toString('utf8')) : erro(new Error('HTTP ' + r.statusCode + ' ' + u))); }); rq.on('error', erro); rq.on('timeout', ()=>rq.destroy(new Error('demorou: ' + u))); }); }
async function guarda(nome, u){ const a = path.join(CACHE, nome); if(fs.existsSync(a) && fs.statSync(a).size > 4000) return fs.readFileSync(a, 'utf8'); fs.mkdirSync(CACHE, {recursive:true}); const s = await pega(u); fs.writeFileSync(a, s); return s; }
function csv(s){ const L = []; let c = [], v = '', q = false; for(let i = 0; i < s.length; i++){ const x = s[i]; if(q){ if(x === '"'){ if(s[i+1] === '"'){ v += '"'; i++; } else q = false; } else v += x; } else if(x === '"') q = true; else if(x === ','){ c.push(v); v = ''; } else if(x === '\n'){ c.push(v.replace(/\r$/, '')); L.push(c); c = []; v = ''; } else v += x; } if(v || c.length){ c.push(v); L.push(c); }
  const h = L.shift(); return L.filter(l=>l.length === h.length).map(l=>Object.fromEntries(h.map((k, i)=>[k, l[i]]))); }
/* o nome da constelação em português; as clássicas, sem número, viram ANÃ DE... */
const PT = {antlia:'MÁQUINA PNEUMÁTICA', aquarius:'AQUÁRIO', bootes:'BOIEIRO', canes_venatici:'CÃES DE CAÇA', carina:'CARINA', centaurus:'CENTAURO', cetus:'BALEIA', columba:'POMBA', coma_berenices:'CABELEIRA DE BERENICE', crater:'TAÇA', delve:'DELVE', draco:'DRAGÃO', eridanus:'ERÍDANO', fornax:'FORNALHA', grus:'GROU', hercules:'HÉRCULES', horologium:'RELÓGIO', hydra:'HIDRA', hydrus:'HIDRA MACHO', leo:'LEÃO', leo_minor:'LEÃO MENOR', pegasus:'PÉGASO', phoenix:'FÊNIX', pictor:'PINTOR', pisces:'PEIXES', reticulum:'RETÍCULO', sagittarius:'SAGITÁRIO', sculptor:'ESCULTOR', segue:'SEGUE', sextans:'SEXTANTE', triangulum:'TRIÂNGULO', tucana:'TUCANO', ursa_major:'URSA MAIOR', ursa_minor:'URSA MENOR', virgo:'VIRGEM', willman:'WILLMAN'};
const CLASSICA = {sagittarius_1:['ANÃ DE SAGITÁRIO', 'SAGITTARIUS DWARF'], sculptor_1:['ANÃ DO ESCULTOR', 'SCULPTOR DWARF'], fornax_1:['ANÃ DA FORNALHA', 'FORNAX DWARF'], draco_1:['ANÃ DO DRAGÃO', 'DRACO DWARF'], ursa_minor_1:['ANÃ DA URSA MENOR', 'URSA MINOR DWARF'], carina_1:['ANÃ DE CARINA', 'CARINA DWARF'], sextans_1:['ANÃ DO SEXTANTE', 'SEXTANS DWARF']};
const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'], ARAB = {segue:1, willman:1, delve:1};
function nomes(k){ if(CLASSICA[k]) return [k.replace(/_1$/, '').replace(/_/g, ''), ...CLASSICA[k]]; const m = k.match(/^(.*)_(\d+)$/), b = m[1], n = +m[2], s = ARAB[b] ? String(n) : ROM[n]; if(!PT[b] || !s) throw new Error('sem nome em português: ' + k); const so = (b === 'coma_berenices' || b === 'columba' || b === 'hercules') && n === 1; return [k.replace(/_/g, ''), PT[b] + (so && b !== 'columba' ? '' : ' ' + s), b.replace(/_/g, ' ').toUpperCase() + (so && b !== 'columba' ? '' : ' ' + s)]; }
/* r355 · os nomes da família de Andrômeda */
const roma = n=>{ let o = ''; for(const [v, r] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while(n >= v){ o += r; n -= v; } return o; };
const PTM = {andromeda:'ANDRÔMEDA', cassiopeia:'CASSIOPEIA', lacerta:'LAGARTO', pegasus:'PÉGASO', perseus:'PERSEU', pisces:'PEIXES'}, SOLTAS = {m_032:['m32', 'M32', 'M32'], ngc_0205:['ngc205', 'M110', 'M110'], ngc_0147:['ngc147', 'NGC 147', 'NGC 147'], ngc_0185:['ngc185', 'NGC 185', 'NGC 185'], ic_0010:['ic10', 'IC 10', 'IC 10'], lgs_3:['lgs3', 'LGS 3', 'LGS 3']};
function nomesM(k){ if(SOLTAS[k]) return SOLTAS[k]; const m = k.match(/^(.*)_(\d+)$/), n = roma(+m[2]); if(!PTM[m[1]]) throw new Error('sem nome em português: ' + k); return [m[1] + (+m[2]), PTM[m[1]] + ' ' + n, m[1].toUpperCase() + ' ' + n]; }
const num = (x, k)=>+(+x).toPrecision(k), tem = v=>v !== undefined && v !== '' && isFinite(v);
(async ()=>{
  const gs = f=>guarda('corr_' + f + '.ecsv', 'https://raw.githubusercontent.com/cmateu/galstreams/master/galstreams/tracks/track.st.' + f + '.ecsv');
  const [V, S, O, G] = await Promise.all([guarda('lvdb_' + VERSAO + '.csv', 'https://github.com/apace7/local_volume_database/releases/download/' + VERSAO + '/comb_all.csv'), gs('Sagittarius.antoja2020'), gs('Orphan-Chenab.koposov2023'), gs('GD-1.ibata2021')]);
  const L = csv(V).filter(r=>r.table === 'dwarf_mw' && +r.confirmed_real === 1 && r.key !== 'lmc' && r.key !== 'smc').map(r=>{ const n = nomes(r.key);
    return [n[0], n[1], n[2], +(+r.ra).toFixed(3), +(+r.dec).toFixed(3), Math.round(r.distance*PC*10)*100, num(r.rhalf_physical*PC, 3), tem(r.ellipticity) ? +(+r.ellipticity).toFixed(2) : 0, tem(r.position_angle) ? Math.round(((+r.position_angle % 180) + 180) % 180) : 999, +(+r.M_V).toFixed(1), tem(r.metallicity) ? +(+r.metallicity).toFixed(2) : 99,
      tem(r.mass_dynamical_wolf) ? +(+r.mass_dynamical_wolf).toFixed(2) : 0, Math.round(r.distance_gc*PC*10)*100, tem(r.velocity_gsr) ? Math.round(r.velocity_gsr) : 9999, +(+r.apparent_magnitude_v).toFixed(1), (r.host === 'lmc' ? 1 : 0) + (+r.confirmed_galaxy === 1 ? 0 : 2)]; }).sort((a, b)=>a[5] - b[5]);
  const M = csv(V).filter(r=>r.table === 'dwarf_m31' && +r.confirmed_real === 1).map(r=>{ const n = nomesM(r.key), t3 = r.host === 'm_033', so = !r.host;
    return [n[0], n[1], n[2], +(+r.ra).toFixed(3), +(+r.dec).toFixed(3), Math.round(r.distance*PC*10)*100, num(r.rhalf_physical*PC, 3), tem(r.ellipticity) ? +(+r.ellipticity).toFixed(2) : 0, tem(r.position_angle) ? Math.round(((+r.position_angle % 180) + 180) % 180) : 999, +(+r.M_V).toFixed(1), tem(r.metallicity) ? +(+r.metallicity).toFixed(2) : 99,
      tem(r.mass_dynamical_wolf) ? +(+r.mass_dynamical_wolf).toFixed(2) : 0, Math.round((tem(r.distance_host) ? r.distance_host : r.distance_m31)*PC*10)*100, tem(r.velocity_gsr) ? Math.round(r.velocity_gsr) : 9999, +(+r.apparent_magnitude_v).toFixed(1), (t3 ? 1 : 0) + (+r.confirmed_galaxy === 1 ? 0 : 2) + (so ? 4 : 0)]; }).sort((a, b)=>a[9] - b[9]);
  if(new Set(L.concat(M).map(r=>r[0])).size !== L.length + M.length) throw new Error('dois ids iguais entre as duas famílias');
  const ruim = L.concat(M).filter(r=>r.some(v=>typeof v === 'number' && !isFinite(v)));
  /* o traçado: um ponto a cada tantos graus de caminho; o de Sagitário encosta no corpo da galáxia, que outro artigo pôs 8% mais perto */
  const D = Math.PI/180, sg = L.find(r=>r[0] === 'sagittarius');
  const trilha = (s, n, junta)=>{ const q = s.split(/\r?\n/).filter(x=>x && x[0] !== '#'), h = q[0].split(','), P = q.slice(1).map(l=>l.split(',')).map(p=>[+p[h.indexOf('ra')], +p[h.indexOf('dec')], p[h.indexOf('distance')]*PC*1000]), o = [];
    for(let k = 0; k < n; k++){ const p = P[Math.round(k*(P.length - 1)/(n - 1))]; let d = p[2]; if(junta){ const c = Math.sin(p[1]*D)*Math.sin(junta[4]*D) + Math.cos(p[1]*D)*Math.cos(junta[4]*D)*Math.cos((p[0] - junta[3])*D), a = Math.acos(Math.min(1, c))/D; d *= 1 + (junta[5]/(junta._d || (junta._d = P.map(x=>[Math.hypot((x[0] - junta[3])*Math.cos(junta[4]*D), x[1] - junta[4]), x[2]]).sort((x, y)=>x[0] - y[0])[0][1])) - 1)*Math.exp(-a*a/800); } o.push(+p[0].toFixed(1), +p[1].toFixed(1), Math.round(d/100)*100); } return o; };
  const T = {sagittarius:trilha(S, 73, sg), orfa:trilha(O, 46), gd1:trilha(G, 27)};
  console.log(L.length + ' galáxias satélites · a mais perto ' + L[0][1] + ' (' + L[0][5] + ') · a mais longe ' + L[L.length - 1][1] + ' (' + L[L.length - 1][5] + ') · ' + L.filter(r=>r[15] & 1).length + ' vieram com a Grande Nuvem · ' + L.filter(r=>r[15] & 2).length + ' em dúvida · ' + ruim.length + ' com buraco');
  console.log(M.length + ' satélites de Andrômeda · a mais brilhante ' + M[0][1] + ' · a mais fraca ' + M[M.length - 1][1] + ' (' + M[M.length - 1][9] + ') · ' + M.filter(r=>r[15] & 1).length + ' do Triângulo · ' + M.filter(r=>r[15] & 2).length + ' em dúvida · ' + M.filter(r=>r[15] & 4).length + ' sozinha');
  for(const k in T) console.log('  corrente ' + k + ': ' + T[k].length/3 + ' pontos');
  if(process.argv[2] === '--lista'){ for(const r of L.concat(M)) console.log('  ' + r.join(' | ')); return; }
  const F = path.join(RAIZ, 'index.html'), s = fs.readFileSync(F, 'utf8'), a = s.indexOf('/*SATG:ini*/'), b = s.indexOf('/*SATG:fim*/');
  if(a < 0 || b < 0){ console.error('ERRO: faltam as marcas SATG no index.html'); process.exit(1); }
  fs.writeFileSync(F, s.slice(0, a) + '/*SATG:ini*/\nconst SATG = [\n' + L.map(r=>' ' + JSON.stringify(r)).join(',\n') + '\n];\nconst SATM = [\n' + M.map(r=>' ' + JSON.stringify(r)).join(',\n') + '\n];\nconst CORR_TRILHA = {\n' + Object.keys(T).map(k=>' ' + k + ':' + JSON.stringify(T[k])).join(',\n') + '\n};\n' + s.slice(b));
  console.log('colado no index.html');
})().catch(e=>{ console.error('ERRO ' + e.message); process.exit(1); });
