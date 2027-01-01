/* r356 · O RELÓGIO DA GALÁXIA. Monta a tabela RG_VEL do index.html (entre as marcas VEL:ini e VEL:fim): o movimento medido de cada galáxia
   anã da Via Láctea e de cada aglomerado globular, com que o app põe cada um na órbita dele.

   DE ONDE VEM, sem chave:
     1. as anãs: o Local Volume Database (Pace 2025, arXiv 2411.07424, CC0), a mesma cópia do tools/satelites_vl.js: o movimento próprio
        (quase todos do satélite Gaia) e a velocidade na nossa direção;
     2. os aglomerados: a tabela de órbitas de Baumgardt, Hilker, Sollima e Vasiliev (people.smp.uq.edu.au/HolgerBaumgardt/globular).
   Casa cada linha com o SATG e o AGLOB do index.html pela posição no céu. Quem não tem as três medidas fica de fora, e o app o esconde
   enquanto o relógio anda. De carona sai tools/regr/glob_ref.json, as órbitas publicadas, contra as quais a sonda 92 confere a conta. Os crus ficam em _gaia/ (fora do git; pode apagar).

   RG_VEL: {an_<id> ou gl_<id>: [movimento em AR (já com o cosseno), em Dec, milésimos de segundo de arco por ano, velocidade radial km/s]}
   Uso: node tools/relogio.js          monta e cola no index.html
        node tools/relogio.js --lista  só mostra */
const fs = require('fs'), path = require('path'), https = require('https');
const RAIZ = path.join(__dirname, '..'), CACHE = process.env.GAIA_CACHE || path.join(RAIZ, '_gaia'), INDEX = process.env.RELOGIO_INDEX || path.join(RAIZ, 'index.html');
function pega(u){ return new Promise((ok, erro)=>{ const rq = https.get(u, {headers:{'User-Agent':'curl'}, timeout:50000}, r=>{ if(r.statusCode !== 200){ r.resume(); return erro(new Error('HTTP ' + r.statusCode + ' em ' + u)); } const b = []; r.on('data', d=>b.push(d)); r.on('end', ()=>ok(Buffer.concat(b).toString('utf8'))); }); rq.on('error', erro); rq.on('timeout', ()=>rq.destroy(new Error('tempo esgotado em ' + u))); }); }
async function guarda(nome, u){ const a = path.join(CACHE, nome); if(fs.existsSync(a) && fs.statSync(a).size > 4000) return fs.readFileSync(a, 'utf8'); if(!u) throw new Error('falta ' + a + ': rode antes node tools/satelites_vl.js'); fs.mkdirSync(CACHE, {recursive:true}); const s = await pega(u); fs.writeFileSync(a, s); return s; }
function csv(s){ const L = []; let c = [], v = '', q = false; for(let i = 0; i < s.length; i++){ const x = s[i]; if(q){ if(x === '"'){ if(s[i+1] === '"'){ v += '"'; i++; } else q = false; } else v += x; } else if(x === '"') q = true; else if(x === ','){ c.push(v); v = ''; } else if(x === '\n'){ c.push(v); L.push(c); c = []; v = ''; } else if(x !== '\r') v += x; } const h = L.shift(); return L.filter(l=>l.length === h.length).map(l=>Object.fromEntries(h.map((k, i)=>[k, l[i]]))); }
(async ()=>{
  const [A, B] = await Promise.all([guarda('lvdb_v1.1.3.csv'), guarda('glob_orbitas.txt', 'https://people.smp.uq.edu.au/HolgerBaumgardt/globular/orbits_table.txt')]), html = fs.readFileSync(INDEX, 'utf8');
  const tabela = nome=>{ const i = html.indexOf('const ' + nome + ' = ['); return new Function('return ' + html.slice(i + nome.length + 9, html.indexOf('\n];', i) + 2))(); };
  const SATG = tabela('SATG'), AGLOB = tabela('AGLOB'), perto = (L, g)=>{ let m = null, d = 0.03; for(const q of L){ const e = Math.hypot((q.ra - g[3])*Math.cos(g[4]*Math.PI/180), q.dec - g[4]); if(e < d){ d = e; m = q; } } return m; };
  const num = x=>x === '' || x === undefined ? NaN : +x, an = csv(A).map(o=>({ra:num(o.ra), dec:num(o.dec), v:[num(o.pmra), num(o.pmdec), num(o.vlos_systemic)]})), gl = B.split('\n').filter(l=>l.trim() && l[0] !== '#').map(l=>l.trim().split(/\s+/)).map(c=>({ra:+c[1], dec:+c[2], v:[+c[10], +c[12], +c[8]], orb:[27, 28, 29, 30].map(i=>+c[i])}));
  const V = {}, sem = [], REF = {}; for(const [L, pre, T] of [[an, 'an_', SATG], [gl, 'gl_', AGLOB]]) for(const g of T){ const q = perto(L, g); if(q && q.v.every(isFinite)) { V[pre + g[0]] = [+q.v[0].toFixed(3), +q.v[1].toFixed(3), +q.v[2].toFixed(1)]; if(q.orb && q.orb.every(isFinite)) REF[g[0]] = q.orb; } else sem.push(pre + g[0]); }
  const nA = Object.keys(V).filter(k=>k[0] === 'a').length; console.log(nA + ' de ' + SATG.length + ' anãs e ' + (Object.keys(V).length - nA) + ' de ' + AGLOB.length + ' aglomerados com o movimento medido\nsem: ' + sem.join(' '));
  if(process.argv[2] === '--lista') return;
  fs.writeFileSync(path.join(__dirname, 'regr', 'glob_ref.json'), '{' + Object.keys(REF).map(k=>JSON.stringify(k) + ':' + JSON.stringify(REF[k])).join(',\n') + '}\n');   /* para a sonda 92: o mais perto e o mais longe do centro, publicados, com o erro de cada um (kpc) */
  const a = html.indexOf('/*VEL:ini*/'), b = html.indexOf('/*VEL:fim*/'); if(a < 0 || b < 0){ console.error('ERRO: faltam as marcas VEL no index.html'); process.exit(1); }
  const ks = Object.keys(V), linhas = []; for(let i = 0; i < ks.length; i += 6) linhas.push(' ' + ks.slice(i, i + 6).map(k=>k + ':' + JSON.stringify(V[k])).join(', '));
  fs.writeFileSync(INDEX, html.slice(0, a) + '/*VEL:ini*/\nconst RG_VEL = {\n' + linhas.join(',\n') + '\n};\n' + html.slice(b)); console.log('colado no index.html');
})().catch(e=>{ console.error('ERRO ' + e.message); process.exit(1); });
