/* r357 · O CÉU ATRAVÉS DOS MILÊNIOS. Monta o mov6.js: para onde cada estrela visível a olho nu está indo, com o que o planetário refaz
   o céu de até 100 mil anos atrás ou à frente.

   DE ONDE VEM, sem chave:
     1. o movimento no céu (movimento próprio) e a distância: a nova redução do catálogo Hipparcos (van Leeuwen 2007), no arquivo da ESA
        (gea.esac.esa.int/tap-server, public.hipparcos_newreduction);
     2. a velocidade na nossa direção (radial): o Gaia DR3, no mesmo arquivo, e, para as brilhantes demais para ele, o Bright Star
        Catalogue de Yale, quinta edição (Hoffleit e Warren 1991; cópia em tdc-www.harvard.edu/catalogs);
     3. as que hoje NÃO se veem e chegam à magnitude 6 nesse tempo: o mesmo Hipparcos, até 160 anos-luz.
   Os crus ficam em _gaia/ (fora do git; pode apagar).

   Saída, na ORDEM do ceu6.js:
     MOV6   base64 de Int16 [movimento em AR (já com o cosseno) x5, em Dec x5 (milésimos de segundo de arco por ano), radial x20 (km/s)]
     MOV6_X as que acendem: [AR, Dec, magnitude, B-V, Hipparcos, anos-luz, movimento em AR, em Dec, radial]
   Uso: node tools/milenios.js */
const fs = require('fs'), path = require('path'), https = require('https'), http = require('http'), zlib = require('zlib');
const RAIZ = path.join(__dirname, '..'), CACHE = process.env.GAIA_CACHE || path.join(RAIZ, '_gaia'), dorme = ms=>new Promise(r=>setTimeout(r, ms));
function pega(u){ return new Promise((ok, erro)=>{ const rq = (u.startsWith('https') ? https : http).get(u, {headers:{'User-Agent':'curl'}, timeout:200000}, r=>{ const b = []; r.on('data', d=>b.push(d)); r.on('end', ()=>r.statusCode === 200 ? ok(Buffer.concat(b)) : erro(new Error('HTTP ' + r.statusCode))); }); rq.on('error', erro); rq.on('timeout', ()=>rq.destroy(new Error('tempo esgotado'))); }); }
/* a fila do arquivo da ESA enche e ele recusa com 503: espera e pede de novo */
async function guarda(nome, u, min){ const a = path.join(CACHE, nome); if(fs.existsSync(a) && fs.statSync(a).size > min) return fs.readFileSync(a); fs.mkdirSync(CACHE, {recursive:true}); for(let k = 0; ; k++){ try{ const b = await pega(u); if(b.length <= min) throw new Error('resposta curta'); fs.writeFileSync(a, b); return b; }catch(e){ if(k > 14) throw new Error(nome + ': ' + e.message); console.log('  ' + nome + ': ' + e.message + ', de novo em ' + (6 + k*2) + ' s'); await dorme(6000 + k*2000); } } }
const tap = q=>'https://gea.esac.esa.int/tap-server/tap/sync?REQUEST=doQuery&LANG=ADQL&FORMAT=csv&MAXREC=200000&QUERY=' + encodeURIComponent(q), csv = b=>b.toString('utf8').trim().split('\n').slice(1).map(l=>l.split(','));
const LIM = '(n.hp_mag < 7.2 OR (n.plx > 20 AND n.hp_mag < 11))';
(async ()=>{
  const [M, B, G, Y] = await Promise.all([
    guarda('mil_hip2.csv', tap('SELECT n.hip, n.ra, n.dec, n.plx, n.e_plx, n.pm_ra, n.pm_de FROM public.hipparcos_newreduction AS n WHERE ' + LIM), 50000),
    guarda('mil_bv.csv', tap('SELECT hip, vmag, b_v FROM public.hipparcos WHERE vmag < 11.5 AND (vmag < 7.4 OR plx > 18)'), 50000),
    guarda('mil_rv.csv', tap('SELECT x.original_ext_source_id, g.radial_velocity, g.radial_velocity_error FROM gaiadr3.hipparcos2_best_neighbour AS x JOIN gaiadr3.gaia_source AS g ON g.source_id = x.source_id WHERE g.radial_velocity IS NOT NULL AND g.phot_g_mean_mag < 11.5'), 50000),
    guarda('bsc5.dat.gz', 'http://tdc-www.harvard.edu/catalogs/bsc5.dat.gz', 100000)]);
  const mov = new Map(csv(M).map(c=>[+c[0], c.slice(1).map(Number)])), bv = new Map(csv(B).map(c=>[+c[0], [parseFloat(c[1]), parseFloat(c[2])]])), rvG = new Map(csv(G).map(c=>[+c[0], [+c[1], +c[2]]]));
  /* o catálogo de Yale casa com o Hipparcos pela posição de 2000, pelo brilho e pelo movimento */
  const yale = zlib.gunzipSync(Y).toString('latin1').split('\n').filter(l=>l.length > 110 && l.slice(75, 77).trim()).map(l=>({ra:(+l.slice(75, 77) + l.slice(77, 79)/60 + l.slice(79, 83)/3600)*15, dec:(l[83] === '-' ? -1 : 1)*(+l.slice(84, 86) + l.slice(86, 88)/60 + l.slice(88, 90)/3600), v:parseFloat(l.slice(102, 107)), rv:parseFloat(l.slice(166, 170))}));
  const w = {}; new Function('window', fs.readFileSync(path.join(RAIZ, 'ceu6.js'), 'utf8'))(w); const C = w.CEU6, perto = (ra, dec, v)=>{ let m = null, d = 0.06; for(const y of yale){ if(Math.abs(y.dec - dec) > d) continue; const e = Math.hypot(((y.ra - ra + 540) % 360 - 180)*Math.cos(dec*Math.PI/180), y.dec - dec); if(e < d && Math.abs(y.v - v) < 1.2){ d = e; m = y; } } return m; };
  const I = new Int16Array(C.length*3); let semMov = 0, deG = 0, deY = 0, semRv = 0;
  const rvDe = (hip, ra, dec, v)=>{ const g = rvG.get(hip), y = v < 7 ? perto(ra, dec, v) : null; if(g && g[1] < 3 && !(y && isFinite(y.rv) && Math.abs(y.rv - g[0]) > 25 && v < 4)){ deG++; return g[0]; } if(y && isFinite(y.rv)){ deY++; return y.rv; } if(g){ deG++; return g[0]; } return null; };
  C.forEach((s, i)=>{ const m = mov.get(s[4]); if(!m){ semMov++; return; } let r = rvDe(s[4], s[0], s[1], s[2]); if(r === null){ semRv++; r = 0; } I[i*3] = Math.round(m[4]*5); I[i*3 + 1] = Math.round(m[5]*5); I[i*3 + 2] = Math.round(r*20); });
  /* as que acendem: a menor magnitude em mais ou menos 100 mil anos chega a 6 */
  const tem = new Set(C.map(s=>s[4])), X = []; for(const [hip, m] of mov){ if(tem.has(hip) || !(m[2] > 20) || m[2] < 8*m[3]) continue; const b = bv.get(hip), g = rvG.get(hip); if(!b || !isFinite(b[0]) || b[0] < 6.0 || !g || g[1] > 5) continue;
    const d = 3261.56/m[2], vt = Math.hypot(m[4], m[5])/1000/206264.806*d, vr = g[0]/299792.458; let mn = 99; for(let T = -100000; T <= 100000; T += 2000){ const x = d + vr*T, y = vt*T, dn = Math.hypot(x, y); mn = Math.min(mn, b[0] + 5*Math.log10(dn/d)); } if(mn < 6) X.push([+m[0].toFixed(3), +m[1].toFixed(3), b[0], isFinite(b[1]) ? b[1] : 0.8, hip, +d.toFixed(1), +m[4].toFixed(1), +m[5].toFixed(1), +g[0].toFixed(1)]); }
  X.sort((a, b)=>a[2] - b[2]);
  const out = '/* r357 · tools/milenios.js · o movimento de cada estrela do ceu6.js (Hipparcos, van Leeuwen 2007; velocidade radial do Gaia DR3 e do\n   Bright Star Catalogue), e as que hoje não se veem e acendem em até 100 mil anos. O formato está no cabeçalho da ferramenta */\nwindow.MOV6 = \'' + Buffer.from(I.buffer).toString('base64') + '\';\nwindow.MOV6_X = ' + JSON.stringify(X) + ';\n';
  fs.writeFileSync(path.join(RAIZ, 'mov6.js'), out);
  console.log(C.length + ' estrelas · sem movimento: ' + semMov + ' · radial do Gaia: ' + deG + ', de Yale: ' + deY + ', sem: ' + semRv + ' · acendem: ' + X.length + ' · mov6.js ' + (out.length/1024).toFixed(0) + ' KB');
  for(const [n, h] of [['Sírius', 32349], ['Alpha Centauri', 71683], ['Arcturus', 69673], ['Vega', 91262], ['Polaris', 11767], ['Canopus', 30438]]){ const i = C.findIndex(s=>s[4] === h); console.log('  ' + n + ': ' + I[i*3]/5 + ' ' + I[i*3+1]/5 + ' mas/ano · ' + I[i*3+2]/20 + ' km/s · ' + C[i][5] + ' al'); } console.log('  acendem: ' + X.slice(0, 6).map(x=>x[4] + ' (' + x[2] + ', ' + x[5] + ' al, ' + x[8] + ' km/s)').join(' | '));
})().catch(e=>{ console.error('ERRO ' + e.message); process.exit(1); });
