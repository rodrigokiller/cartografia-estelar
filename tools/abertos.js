/* r352 · AS ESTRELAS DE VERDADE DOS AGLOMERADOS ABERTOS. Monta o abertos.js: as Híades, as Plêiades, o Presépio, o Duplo de
   Perseu e a Caixa de Joias, estrela por estrela, na posição que o Gaia mediu.

   DE ONDE VÊM: o catálogo Gaia DR3 (ESA), pelo arquivo público gea.esac.esa.int/tap-server, sem chave. Para cada aglomerado, um
   cone no céu com a faixa de paralaxe dele. Quem é do aglomerado se sabe pelo movimento:
     - nas Híades, nas Plêiades e no Presépio (perto), cada estrela tem que andar no céu como andaria se levasse a velocidade do
       conjunto no espaço: a conta é feita em km/s, com a direção e a distância de cada uma;
     - nos dois de longe, o movimento próprio tem que ser o do conjunto.
   A PROFUNDIDADE: nas Híades a paralaxe separa as estrelas umas das outras; nas Plêiades e no Presépio ela é puxada para o centro
   na medida do erro; no Duplo e na Caixa de Joias o erro é maior que o aglomerado inteiro, e a profundidade é sorteada com a
   mesma largura que ele tem no céu.

   Saída: window.ABERTOS = {id:{n, ly, u, d}}: u = anos-luz por passo; d = oito bytes por estrela em base64: três int16 (oeste,
   norte e fundo, em passos, a partir do centro), a magnitude (x 10, mais 20) e a cor BP-RP (x 50, mais 40).
   Os crus ficam em _gaia/ (fora do git; pode apagar, a ferramenta baixa de novo).
   Uso: node tools/abertos.js          baixa o que faltar e monta
        node tools/abertos.js --lista  só mostra o que sairia */
const fs = require('fs'), path = require('path'), https = require('https');
const RAIZ = path.join(__dirname, '..'), CACHE = process.env.GAIA_CACHE || path.join(RAIZ, '_gaia'), PC = 3.26156, G = Math.PI/180;
/* ra, dec (graus), raio do cone, paralaxe (mas): de, até; G máximo; rmax (pc do centro); v0 (km/s no espaço, ICRS) ou pm (mas/ano) e folga */
const LISTA = [
  {id:'hiades', ra:66.73, dec:15.87, cone:17, px:[14.5, 32], g:17.5, rmax:11, v0:[-6.06, 45.69, 5.54], dv:2.6, pxErr:0.10,
    mao:[[67.144, 15.962, 3.84, 1.05]]},   /* Theta 1 é uma dupla apertada, e a órbita engana a medida do movimento */
  {id:'pleiades', ra:56.75, dec:24.12, cone:5.5, px:[6.5, 8.3], g:17.5, rmax:9, pm0:[20.0, -45.5], dv:1.7, pxErr:0.12,
    /* as mais brilhantes saturam o Gaia e faltam nele: posição e brilho de catálogo, na distância do centro */
    mao:[[56.871, 24.105, 2.87], [56.219, 24.113, 3.70], [57.291, 24.053, 3.62], [56.457, 24.368, 3.87], [56.582, 23.948, 4.18], [56.302, 24.467, 4.30], [57.297, 24.137, 5.05], [56.201, 24.290, 5.45], [56.477, 24.555, 5.76]]},
  {id:'presepio', ra:130.10, dec:19.67, cone:3.6, px:[4.8, 6.0], g:17.5, rmax:11, pm0:[-35.9, -12.9], dv:1.9, pxErr:0.12},
  {id:'duplo', ra:35.18, dec:57.14, cone:0.62, px:[0.15, 0.70], g:14.6, pm:[-0.67, -1.15], dpm:0.20, longe:1, pc:2300, nucleos:[[34.75, 57.13], [35.60, 57.15]], pxErr:0.05},
  {id:'joias', ra:193.415, dec:-60.37, cone:0.16, px:[0.15, 0.80], g:14.6, pm:[-4.64, -1.06], dpm:0.28, longe:1, pc:1990, nucleos:[[193.415, -60.37]], pxErr:0.06}
];
function pega(u){ return new Promise((ok, erro)=>{ const rq = https.get(u, {headers:{'User-Agent':'curl'}, timeout:200000}, r=>{ const b = []; r.on('data', d=>b.push(d)); r.on('end', ()=>r.statusCode === 200 ? ok(Buffer.concat(b).toString('utf8')) : erro(new Error('HTTP ' + r.statusCode + ' ' + Buffer.concat(b).toString('utf8').slice(0, 200)))); }); rq.on('error', erro); rq.on('timeout', ()=>rq.destroy(new Error('tempo'))); }); }
async function baixa(q){
  const arq = path.join(CACHE, 'aberto_' + q.id + '_g' + q.g + '.csv'); if(fs.existsSync(arq) && fs.statSync(arq).size > 4000) return fs.readFileSync(arq, 'utf8');
  const sql = `SELECT TOP 200000 source_id, ra, dec, parallax, parallax_error, pmra, pmdec, phot_g_mean_mag, bp_rp, ruwe FROM gaiadr3.gaia_source WHERE 1=CONTAINS(POINT('ICRS',ra,dec),CIRCLE('ICRS',${q.ra},${q.dec},${q.cone})) AND parallax BETWEEN ${q.px[0]} AND ${q.px[1]} AND parallax_error < ${q.pxErr*(q.longe ? 1 : 4)} AND phot_g_mean_mag < ${q.g}`;
  for(let k = 0; k < 40; k++){
    try{ const s = await pega('https://gea.esac.esa.int/tap-server/tap/sync?REQUEST=doQuery&LANG=ADQL&FORMAT=csv&QUERY=' + encodeURIComponent(sql)); fs.mkdirSync(CACHE, {recursive:true}); fs.writeFileSync(arq, s); return s; }
    catch(e){ if(!/503|overloaded|tempo|ECONN|socket|EAI|502|504/i.test(String(e.message))) throw e; await new Promise(r=>setTimeout(r, 6000 + k*1500)); } }
  throw new Error('o arquivo do Gaia não atendeu: ' + q.id);
}
const med = a=>{ const b = a.slice().sort((x, y)=>x - y); return b[b.length >> 1]; };
const dirDe = (ra, de)=>[Math.cos(de*G)*Math.cos(ra*G), Math.cos(de*G)*Math.sin(ra*G), Math.sin(de*G)], esc = (a, b)=>a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const leste = ra=>[-Math.sin(ra*G), Math.cos(ra*G), 0], norte = (ra, de)=>[-Math.sin(de*G)*Math.cos(ra*G), -Math.sin(de*G)*Math.sin(ra*G), Math.cos(de*G)];
function escolhe(q, csv){
  const L = csv.trim().split('\n').slice(1).map(l=>l.split(',')).map(c=>({id:c[0], ra:+c[1], de:+c[2], px:+c[3] + 0.035, ep:+c[4], a:+c[5], d:+c[6], g:+c[7], cor:c[8] === '' || c[8] === undefined ? 0.8 : +c[8], ruwe:+c[9]})).filter(s=>isFinite(s.a) && isFinite(s.g));
  const u0 = dirDe(q.ra, q.dec), e0 = leste(q.ra), n0 = norte(q.ra, q.dec); let S = [], dist, v0 = q.v0;
  if(q.longe){
    S = L.filter(s=>Math.hypot(s.a - q.pm[0], s.d - q.pm[1]) < q.dpm + 2*Math.max(0, s.ep - 0.03)); q.medida = 1000/med(S.filter(s=>s.g < 13).map(s=>s.px)); dist = q.pc;   /* a distância da ficha; a da paralaxe sai no relatório, para conferir */
    let x = 7; const rnd = ()=>{ x = (x*16807) % 2147483647; return x/2147483647; };
    for(const s of S){ const u = dirDe(s.ra, s.de), nu = q.nucleos.map(n=>dirDe(n[0], n[1])).sort((a, b)=>esc(b, u) - esc(a, u))[0], k = dist/esc(u, u0), kn = dist/esc(nu, u0);
      s.p = [-(esc(u, e0))*k, esc(u, n0)*k, 0]; const rho = Math.hypot(s.p[0] + esc(nu, e0)*kn, s.p[1] - esc(nu, n0)*kn); s.p[2] = (rnd() + rnd() + rnd() - 1.5)*1.1*Math.max(1.2, rho); }
  } else {
    /* a velocidade do conjunto: dada, ou tirada do movimento próprio médio com a velocidade radial que falta deixada em zero (na largura destes dois ela pesa menos que a folga) */
    const c = 1000/((q.px[0] + q.px[1])/2); if(!v0){ const k = 4.74047*c/1000, e = e0, n = n0; v0 = [0, 1, 2].map(i=>k*(q.pm0[0]*e[i] + q.pm0[1]*n[i]) + (q.rv || 0)*u0[i]); }
    let cen = [0, 1, 2].map(i=>u0[i]*c);
    for(let volta = 0; volta < 12; volta++){
      S = L.filter(s=>{ const u = dirDe(s.ra, s.de), r = 1000/s.px, P = u.map(x=>x*r); if(Math.hypot(P[0] - cen[0], P[1] - cen[1], P[2] - cen[2]) > q.rmax*1.15) return false;
        const k = 4.74047*r/1000, dA = s.a*k - esc(v0, leste(s.ra)), dD = s.d*k - esc(v0, norte(s.ra, s.de)); s.P = P; s.res = [dA, dD]; return Math.hypot(dA, dD) < q.dv*(s.g < 6 ? 1.6 : 1); });
      cen = [0, 1, 2].map(i=>med(S.map(s=>s.P[i])));
      if(!q.v0){ const a = med(S.map(s=>s.res[0])), d = med(S.map(s=>s.res[1])); v0 = [0, 1, 2].map(i=>v0[i] + a*e0[i] + d*n0[i]); }
    }
    dist = Math.hypot(...cen); const uc = cen.map(x=>x/dist), ra = Math.atan2(uc[1], uc[0])/G, de = Math.asin(uc[2])/G, e = leste(ra), n = norte(ra, de); q.centro = [(ra + 360) % 360, de];
    for(const s of S){ const d = s.P.map((x, i)=>x - cen[i]); s.p = [-esc(d, e), esc(d, n), esc(d, uc)]; }
    /* o erro da paralaxe estica o aglomerado na linha de visada: a profundidade é puxada para o centro na medida dele */
    const larg = 1.4826*med(S.map(s=>Math.abs(s.p[0]))); for(const s of S){ const ez = s.ep*dist*dist/1000, k = larg*larg/(larg*larg + ez*ez); s.p[2] *= k; }
    S = S.filter(s=>Math.hypot(...s.p) < q.rmax);
    for(const m of q.mao || []){ if(S.some(s=>Math.hypot((s.ra - m[0])*Math.cos(m[1]*G), s.de - m[1]) < 0.01 && Math.abs(s.g - m[2]) < 1)) continue; const u = dirDe(m[0], m[1]), k = dist/esc(u, uc); S.push({ra:m[0], de:m[1], g:m[2], cor:m[3] === undefined ? -0.05 : m[3], p:[-esc(u, e)*k, esc(u, n)*k, 0], mao:1}); }
  }
  return {S, dist};
}
(async ()=>{
  const so = process.argv.includes('--lista'), SAI = [];
  await Promise.all(LISTA.map(async q=>{ q.csv = await baixa(q); }));
  for(const q of LISTA){
    const {S, dist} = escolhe(q, q.csv), R = Math.max(...S.map(s=>Math.max(...s.p.map(Math.abs))))*PC, u = +(R/32000).toPrecision(4), b = Buffer.alloc(S.length*8);
    S.sort((a, c)=>a.g - c.g); S.forEach((s, i)=>{ for(let k = 0; k < 3; k++) b.writeInt16LE(Math.round(s.p[k]*PC/u), i*8 + k*2); b[i*8 + 6] = Math.max(0, Math.min(255, Math.round(s.g*10 + 20))); b[i*8 + 7] = Math.max(0, Math.min(255, Math.round(s.cor*50 + 40))); });
    const rr = S.map(s=>Math.hypot(s.p[0], s.p[1])*PC).sort((a, c)=>a - c), zz = S.map(s=>Math.abs(s.p[2])*PC).sort((a, c)=>a - c);
    console.log(q.id.padEnd(9), String(S.length).padStart(5), 'estrelas' + (q.mao ? ' (' + S.filter(x=>x.mao).length + ' à mão)' : '') + ' ·', (dist*PC).toFixed(0), 'al' + (q.medida ? ' (paralaxe ' + (q.medida*PC).toFixed(0) + ')' : '') + ' · metade dentro de', rr[rr.length >> 1].toFixed(1), 'al no céu,', zz[zz.length >> 1].toFixed(1), 'na profundidade · mais brilhantes', S.slice(0, 6).map(s=>s.g.toFixed(1)).join(' '), q.centro ? '· centro ' + q.centro.map(x=>x.toFixed(2)).join(' ') : '');
    SAI.push(q.id + ':{n:' + S.length + ', ly:' + (dist*PC).toFixed(1) + (q.centro ? ', c:[' + q.centro.map(x=>x.toFixed(3)).join(', ') + ']' : '') + ', u:' + u + ", d:'" + b.toString('base64') + "'}");
  }
  if(so) return;
  const s = '/* r352 · as estrelas dos aglomerados abertos, do catálogo Gaia DR3 (ESA). Montado pelo tools/abertos.js: não editar à mão */\nwindow.ABERTOS = {\n' + SAI.join(',\n') + '\n};\n';
  fs.writeFileSync(path.join(RAIZ, 'abertos.js'), s); console.log('abertos.js · ' + (s.length/1024).toFixed(0) + ' KB');
})().catch(e=>{ console.error(e.message); process.exit(1); });
