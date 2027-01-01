/* r350 · O NOME DE CADA ESTRELA DO PLANETÁRIO. Tocar num ponto do céu abre a ficha da estrela, e quem dá o nome é o nomes6.js, que
   esta ferramenta monta: para cada número Hipparcos das 5 mil estrelas do nosso céu (ceu6.js) e das listas dos céus de outros
   sóis (ceuviz/), o nome próprio, a letra grega ou o número da constelação, o número HD e o tipo espectral.

   DE ONDE VÊM: os nomes, do d3-celestial (Olaf Frohn, BSD-3, starnames.json, o mesmo projeto do ceu6.js); o HD e o tipo
   espectral, do catálogo Hipparcos original, no arquivo da ESA (gea.esac.esa.int/tap-server, public.hipparcos).
   Uma linha por estrela: hip,hd,tipo,designação,nome. A designação é curta (τ1 Eri, 29 Psc): o app a escreve por extenso.

   Uso: node tools/nomes6.js   (depois do tools/ceuviz.js; a cópia do que baixa fica em _gaia/) */
const fs = require('fs'), path = require('path'), https = require('https');
const RAIZ = path.join(__dirname, '..'), CACHE = process.env.GAIA_CACHE || path.join(RAIZ, '_gaia');
function baixa(u){ return new Promise((ok, erro)=>{ const rq = https.get(u, {headers:{'User-Agent':'curl'}, timeout:120000}, r=>{ const b = []; r.on('data', d=>b.push(d)); r.on('end', ()=>r.statusCode === 200 ? ok(Buffer.concat(b).toString('utf8')) : erro(new Error('HTTP ' + r.statusCode))); }); rq.on('timeout', ()=>rq.destroy(new Error('tempo'))); rq.on('error', erro); }); }
async function guarda(nome, u){ const a = path.join(CACHE, nome); if(!(fs.existsSync(a) && fs.statSync(a).size > 1000)){ fs.mkdirSync(CACHE, {recursive:true}); for(let k = 0; ; k++){ try{ fs.writeFileSync(a, await baixa(u)); break; }catch(e){ if(k > 12) throw e; await new Promise(r=>setTimeout(r, 5000)); } } } return fs.readFileSync(a, 'utf8'); }
(async ()=>{
  const q = 'SELECT hip, hd, sptype FROM public.hipparcos';
  const [N, H] = await Promise.all([guarda('starnames.json', 'https://raw.githubusercontent.com/ofrohn/d3-celestial/master/data/starnames.json'),
    guarda('hip_hd.csv', 'https://gea.esac.esa.int/tap-server/tap/sync?REQUEST=doQuery&LANG=ADQL&FORMAT=csv&MAXREC=200000&QUERY=' + encodeURIComponent(q))]);
  const nomes = JSON.parse(N), hd = new Map(); H.trim().split('\n').slice(1).forEach(l=>{ const p = l.split(','); hd.set(+p[0], [p[1] || '', (p[2] || '').replace(/"/g, '').trim()]); });
  const quer = new Set(), w = {}; new Function('window', fs.readFileSync(path.join(RAIZ, 'ceu6.js'), 'utf8'))(w); w.CEU6.forEach(c=>{ if(c[4]) quer.add(c[4]); });
  for(const f of fs.readdirSync(path.join(RAIZ, 'ceuviz'))){ const v = {}; new Function('window', fs.readFileSync(path.join(RAIZ, 'ceuviz', f), 'utf8'))(v); const V = Object.values(v.CEUVIZ)[0], b = Buffer.from(V.q, 'base64'); for(let i = 0; i < V.n; i++){ const h = b.readUIntBE(i*5 + 2, 3); if(h) quer.add(h); } }
  const L = []; let comNome = 0, comDes = 0, comHd = 0;
  for(const h of [...quer].sort((a, b)=>a - b)){
    const n = nomes[h] || {}, d = hd.get(h) || ['', ''];
    const sobre = {'¹':'1', '²':'2', '³':'3', '⁴':'4', '⁵':'5', '⁶':'6', '⁷':'7', '⁸':'8', '⁹':'9'};
    if(n.bayer === 'undefined') n.bayer = ''; let des = n.bayer ? n.bayer.replace(/[¹²³⁴⁵⁶⁷⁸⁹]/g, c=>sobre[c]) : (n.flam || ''); if(des && n.c) des += ' ' + n.c; else des = '';
    const nome = (n.name || '').replace(/,/g, ' ').trim(), sp = d[1].replace(/,/g, '.').replace(/\s+/g, '').slice(0, 10), hdn = d[0] || (n.hd || '').replace(/\D/g, '');
    if(!des && !nome && !hdn && !sp) continue;
    if(nome) comNome++; if(des) comDes++; if(hdn) comHd++;
    L.push([h, hdn, sp, des, nome].join(',').replace(/,+$/, '')); }
  /* as estrelas do NOSSO céu que têm planeta no censo (as dos outros céus já levam isso na lista delas) */
  const e = {}; new Function('window', fs.readFileSync(path.join(RAIZ, 'exo.js'), 'utf8'))(e); const pl = {}, R = Math.PI/180;
  for(const c of w.CEU6){ if(!c[4] || !(c[5] > 0)) continue; e.EXO.h.forEach((h, i)=>{ if(!h[4] || Math.abs(h[2] - c[1]) > 0.03 || Math.abs(h[3] - c[5]) > c[5]*0.12) return; if(Math.abs(((h[1]*15 - c[0] + 540) % 360) - 180)*Math.cos(c[1]*R) < 0.03) pl[c[4]] = i; }); }
  const js = '/* r350 · o nome de cada estrela do planetario (tools/nomes6.js): hip,hd,tipo espectral,designacao,nome proprio. Nomes do d3-celestial\n   (Olaf Frohn, BSD-3); HD e tipo espectral do catalogo Hipparcos (ESA). */\n'
    + 'window.NOMES6 = ' + JSON.stringify(L.join('\n')) + ';\nwindow.NOMES6_P = ' + JSON.stringify(pl) + ';\n';
  fs.writeFileSync(path.join(RAIZ, 'nomes6.js'), js);
  console.log(quer.size + ' estrelas com Hipparcos nas listas · ' + L.length + ' linhas · ' + comNome + ' com nome próprio, ' + comDes + ' com letra ou número da constelação, ' + comHd + ' com HD · ' + Object.keys(pl).length + ' do nosso céu com planeta no censo · ' + (js.length/1024).toFixed(0) + ' KB');
  console.log(L.filter(l=>/^(677|24436|27989|32349|65474|113368|21421|7588|3419),/.test(l)).join('\n'));
  const let1 = new Set(); L.forEach(l=>{ const d = l.split(',')[3] || ''; const m = d.match(/^([^\d ]+)/); if(m) let1.add(m[1]); }); console.log('letras: ' + [...let1].join(' ')); const cs = new Set(); L.forEach(l=>{ const d = (l.split(',')[3] || '').split(' ')[1]; if(d) cs.add(d); }); console.log(cs.size + ' constelações: ' + [...cs].sort().join(' '));
})().catch(e=>{ console.error('ERRO ' + e.message); process.exit(1); });
