/* AS FOTOS FAMOSAS, MEDIDAS NA PRÓPRIA IMAGEM (r364).
   Para a janela de bordo abrir igual à foto é preciso saber onde a nave estava, para onde a câmera olhava e quanto ela estava
   torta. A nave sai do JPL Horizons (ou da nossa rota integrada, nas Apollo); o resto sai da imagem: a beirada dos discos,
   as luas, os planetas, os anéis e os acidentes do chão são achados em pontos da imagem, e a câmera (três ângulos e a
   abertura) é ajustada por mínimos quadrados até a previsão cair em cima deles. Onde a hora não é conhecida ao minuto, ela
   também sai daí: é a que deixa menos resto.
   Uso: node tools/fotos.js [id ...]          mede e mostra
        node tools/fotos.js --cola            mede tudo e cola a tabela FOTO_CAM no index.html (entre FOTOC:ini e FOTOC:fim)
        node tools/fotos.js --desenha=<pasta> grava cada foto com a previsão em vermelho por cima
        node tools/fotos.js --mini             refaz fotos/mini.jpg, as miniaturas da lista
   Os vetores do Horizons ficam em _gaia/fotos (cache, fora do git). Precisa do ffmpeg. */
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto');
const RAIZ = path.join(__dirname, '..'), CACHE = path.join(RAIZ, '_gaia', 'fotos'), D2R = Math.PI/180, EPS = 23.4392911*D2R, AU = 149597870.7;
const ARG = process.argv.slice(2), COLA = ARG.includes('--cola'), DES = (ARG.find(a=>/^--desenha=/.test(a)) || '').slice(10), SO = ARG.filter(a=>!/^--/.test(a));
/* ---------- vetores ---------- */
const V = {d:(a, b)=>a[0]*b[0] + a[1]*b[1] + a[2]*b[2], x:(a, b)=>[a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]], n:a=>Math.hypot(...a), u:a=>{ const n = Math.hypot(...a); return a.map(x=>x/n); }, k:(a, k)=>a.map(x=>x*k), s:(a, b)=>a.map((x, i)=>x + b[i]), m:(a, b)=>a.map((x, i)=>x - b[i])};
const ec = v=>[v[0], v[1]*Math.cos(EPS) + v[2]*Math.sin(EPS), -v[1]*Math.sin(EPS) + v[2]*Math.cos(EPS)], eqd = (ra, de)=>ec([Math.cos(de*D2R)*Math.cos(ra*D2R), Math.cos(de*D2R)*Math.sin(ra*D2R), Math.sin(de*D2R)]);
/* polo (AR e Dec da IAU), meridiano zero (W0, graus por dia) e raios */
const CORPO = {terra:{ad:[0, 90], R:6378.1, rp:6356.8}, lua:{ad:[269.9949, 66.5392], w:[38.3213, 13.17635815], R:1737.4}, jupiter:{ad:[268.057, 64.495], w:[284.95, 870.536], R:71492, rp:66854}, saturno:{ad:[40.589, 83.537], w:[38.9, 810.7939024], R:60268, rp:54364}, urano:{ad:[257.311, -15.175], w:[203.81, -501.1600928], R:25559, rp:24973}, netuno:{ad:[299.36, 43.46], w:[249.978, 541.1397757], R:24764, rp:24341}, plutao:{ad:[132.993, -6.163], w:[302.695, 56.3625225], R:1188.3}, tita:{ad:[39.4827, 83.4279], w:[186.5855, 22.5769768], R:2575}, tritao:{ad:[299.36, 41.17], w:[296.53, -61.2572637], R:1353}, io:{ad:[268.05, 64.5], w:[200.39, 203.4889538], R:1821.5}, europa:{ad:[268.08, 64.51], w:[36.022, 101.3747235], R:1560.8}};
const polo = id=>eqd(...CORPO[id].ad), dia = ms=>ms/86400000 + 2440587.5 - 2451545;
/* os três eixos do corpo no instante: meridiano zero no equador, 90 graus leste, polo */
function eixos(id, ms){
  const c = CORPO[id]; if(id === 'terra'){ const g = (280.46061837 + 360.98564736629*dia(ms))*D2R; return [ec([Math.cos(g), Math.sin(g), 0]), ec([-Math.sin(g), Math.cos(g), 0]), ec([0, 0, 1])]; }
  const W = (c.w[0] + c.w[1]*dia(ms))*D2R, a = c.ad[0]*D2R, e = c.ad[1]*D2R, Z = [Math.cos(e)*Math.cos(a), Math.cos(e)*Math.sin(a), Math.sin(e)], Q = [-Math.sin(a), Math.cos(a), 0], X = V.s(V.k(Q, Math.cos(W)), V.k(V.x(Z, Q), Math.sin(W)));
  return [ec(X), ec(V.x(Z, X)), ec(Z)];
}
const chao = (A, la, lo, R)=>V.k(V.s(V.s(V.k(A[0], Math.cos(la*D2R)*Math.cos(lo*D2R)), V.k(A[1], Math.cos(la*D2R)*Math.sin(lo*D2R))), V.k(A[2], Math.sin(la*D2R))), R);
/* ---------- Horizons ---------- */
let fila = Promise.resolve();
function hz(cmd, centro, ini, fim, passo){
  const q = {COMMAND:cmd, OBJ_DATA:'NO', MAKE_EPHEM:'YES', EPHEM_TYPE:'VECTORS', CENTER:centro, REF_PLANE:'ECLIPTIC', REF_SYSTEM:'J2000', OUT_UNITS:'KM-S', VEC_TABLE:'1', VEC_CORR:'LT', TIME_TYPE:'UT', START_TIME:ini, STOP_TIME:fim, STEP_SIZE:passo, CSV_FORMAT:'YES'};
  const p = new URLSearchParams({format:'text'}); for(const k in q) p.set(k, "'" + q[k] + "'");
  const u = 'https://ssd.jpl.nasa.gov/api/horizons.api?' + p, f = path.join(CACHE, crypto.createHash('md5').update(u).digest('hex') + '.txt');
  const le = t=>{ const a = t.indexOf('$$SOE'), b = t.indexOf('$$EOE'); if(a < 0) throw new Error(cmd + ' ' + centro + ': ' + t.slice(-400)); return t.slice(a + 5, b).trim().split(/\r?\n/).map(l=>{ const c = l.split(','); return {ms:(+c[0] - 2440587.5)*864e5, v:[+c[2], +c[3], +c[4]]}; }); };
  if(fs.existsSync(f)) return Promise.resolve(le(fs.readFileSync(f, 'utf8')));
  return fila = fila.catch(()=>{}).then(async ()=>{ for(let i = 0; i < 6; i++){ const r = await fetch(u), t = await r.text(); if(r.status === 503 || r.status === 429){ await new Promise(k=>setTimeout(k, 3000)); continue; } const v = le(t); fs.mkdirSync(CACHE, {recursive:true}); fs.writeFileSync(f, t); return v; } throw new Error('o Horizons não respondeu'); });
}
const HZ = {sol:'10', mercurio:'199', venus:'299', terra:'399', lua:'301', marte:'499', jupiter:'599', io:'501', europa:'502', saturno:'699', tita:'606', urano:'799', netuno:'899', tritao:'801', plutao:'999', caronte:'901'};
const txt = ms=>new Date(ms).toISOString().slice(0, 16).replace('T', ' ');
/* devolve D(ms) -> {corpo: vetor em km, da nave até ele, como ele é visto (com o tempo que a luz levou)} */
async function daNave(nave, corpos, a, b, passoMin){
  const T = {}; for(const k of corpos) T[k] = await hz(HZ[k], '500@' + nave, txt(a - 36e5), txt(b + 36e5), passoMin + ' m');
  return ms=>{ const o = {}; for(const k in T){ const v = T[k]; let i = 0; while(i < v.length - 2 && v[i + 1].ms <= ms) i++; const u = (ms - v[i].ms)/(v[i + 1].ms - v[i].ms); o[k] = v[i].v.map((x, j)=>x + (v[i + 1].v[j] - x)*u); } return o; };
}
/* as Apollo: a nossa rota (efem/<id>.js), a mesma que o app usa */
function daApollo(id){
  const w = {}; new Function('window', fs.readFileSync(path.join(RAIZ, 'efem', id + '.js'), 'utf8'))(w); const E = w.EFEM[id];
  const nave = t=>{ const g = E.g, n = g.length/4; let i = 0; while(i < n - 2 && g[(i + 1)*4] <= t) i++; const a = i*4, b = a + 4, u = (t - g[a])/(g[b] - g[a]); return [1, 2, 3].map(k=>g[a + k] + (g[b + k] - g[a + k])*u); };
  const lua = t=>{ const q = E.m, n = q.length/4, f = Math.max(0, Math.min(n - 1.001, (t - q[0])/E.mdt)), i = Math.floor(f), u = f - i; return [1, 2, 3].map(k=>{ const p = j=>q[Math.max(0, Math.min(n - 1, j))*4 + k]; return 0.5*(2*p(i) + (-p(i - 1) + p(i + 1))*u + (2*p(i - 1) - 5*p(i) + 4*p(i + 1) - p(i + 2))*u*u + (-p(i - 1) + 3*p(i) - 3*p(i + 1) + p(i + 2))*u*u*u); }); };
  return ms=>{ const t = ms/864e5 + 2440587.5 - E.jd0, n = nave(t); return {terra:V.k(n, -1), lua:V.m(lua(t), n)}; };
}
/* ---------- a imagem ---------- */
function abre(f){
  const [W, H] = cp.execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f]).toString().trim().split(',').map(Number), b = cp.execFileSync('ffmpeg', ['-loglevel', 'error', '-i', f, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], {maxBuffer:1e9});
  return {W, H, f, g:(x, y)=>{ const k = (Math.max(0, Math.min(H - 1, Math.round(y)))*W + Math.max(0, Math.min(W - 1, Math.round(x))))*3; return (b[k] + b[k + 1] + b[k + 2])/3; }};
}
/* a beirada de um disco: em cada ângulo (graus, 0 = direita, 90 = baixo) acha onde o claro começa. o.inv: disco escuro em fundo claro */
function beirada(I, cx, cy, r, a0, a1, da, o){
  o = o || {}; let P = [];
  for(let a = a0; a <= a1; a += da){ const c = Math.cos(a*D2R), s = Math.sin(a*D2R), L = []; for(let q = (1 - (o.f || 0.14))*r; q <= (1 + (o.f || 0.14))*r; q += 0.25){ const x = cx + c*q, y = cy + s*q; if(x < 1 || y < 1 || x > I.W - 2 || y > I.H - 2) continue; const fx = Math.floor(x), fy = Math.floor(y), u = x - fx, v = y - fy; L.push([q, (I.g(fx, fy)*(1 - u) + I.g(fx + 1, fy)*u)*(1 - v) + (I.g(fx, fy + 1)*(1 - u) + I.g(fx + 1, fy + 1)*u)*v]); }
    if(L.length < 30) continue; const mx = Math.max(...L.map(k=>k[1])), mn = Math.min(...L.map(k=>k[1])); if(mx - mn < (o.min || 25)) continue; const T = mn + (mx - mn)*0.4; let q = null;
    if(o.inv){ for(let i = 1; i < L.length; i++) if(L[i][1] >= T && L[i - 1][1] < T){ q = L[i - 1][0] + 0.25*(T - L[i - 1][1])/(L[i][1] - L[i - 1][1]); break; } }
    else for(let i = L.length - 2; i >= 0; i--) if(L[i][1] >= T && L[i + 1][1] < T){ q = L[i][0] + 0.25*(L[i][1] - T)/(L[i][1] - L[i + 1][1]); break; }
    if(q !== null) P.push([cx + c*q, cy + s*q]); }
  if(P.length < 5) throw new Error(I.f + ': a beirada não apareceu (' + P.length + ')');
  const c = circulo(P); P = P.filter(p=>Math.abs(Math.hypot(p[0] - c.x, p[1] - c.y) - c.r) < 2.2*c.e + 0.3); return P;
}
function resolve(A, B){ const n = B.length, M = A.map((r, i)=>[...r, B[i]]); for(let i = 0; i < n; i++){ let p = i; for(let k = i + 1; k < n; k++) if(Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k; [M[i], M[p]] = [M[p], M[i]]; for(let k = 0; k < n; k++) if(k !== i){ const f = M[k][i]/M[i][i]; for(let j = i; j <= n; j++) M[k][j] -= f*M[i][j]; } } return M.map((r, i)=>r[n]/r[i]); }
function circulo(P){ const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], B = [0, 0, 0]; for(const [x, y] of P){ const v = [x, y, 1]; for(let i = 0; i < 3; i++){ B[i] += v[i]*(x*x + y*y); for(let j = 0; j < 3; j++) A[i][j] += v[i]*v[j]; } } const s = resolve(A, B), x = s[0]/2, y = s[1]/2, r = Math.sqrt(s[2] + x*x + y*y); return {x, y, r, e:Math.sqrt(P.reduce((a, p)=>a + (Math.hypot(p[0] - x, p[1] - y) - r)**2, 0)/P.length)}; }
/* ---------- a câmera ---------- B = [direita, baixo, frente]; f = pontos da imagem por unidade de tangente */
function gira(B, rx, ry, rz){ const f = (a, b, t)=>[V.s(V.k(a, Math.cos(t)), V.k(b, Math.sin(t))), V.s(V.k(b, Math.cos(t)), V.k(a, -Math.sin(t)))]; let [X, Y, Z] = B; [Y, Z] = f(Y, Z, rx); [Z, X] = f(Z, X, ry); [X, Y] = f(X, Y, rz); return [X, Y, Z]; }
function ajusta(I, f0, B, M){
  const W = I.W, H = I.H; let lf = Math.log(f0);
  const resto = (B, lf)=>{ const f = Math.exp(lf), r = [], raio = p=>V.u(V.s(V.s(V.k(B[0], p[0] - W/2), V.k(B[1], p[1] - H/2)), V.k(B[2], f)));
    for(const m of M.disco || []){ const C0 = CORPO[m.id], N = polo(m.id), q = C0.R/(C0.rp || C0.R), E = v=>V.s(v, V.k(N, V.d(v, N)*(q - 1))), C = E(m.c), D = V.n(m.c); for(const p of m.P){ const d = V.u(E(raio(p))), t = V.d(C, d); r.push((V.n(V.m(C, V.k(d, t)))/C0.R - 1)*C0.R/D*f*(m.w || 1)); } }
    for(const m of M.pontos || []){ const u = V.u(m.v), z = V.d(u, B[2]); r.push((V.d(u, B[0])/z*f + W/2 - m.p[0])*(m.w || 1), (V.d(u, B[1])/z*f + H/2 - m.p[1])*(m.w || 1)); }
    for(const m of M.anel || []){ const N = polo(m.id); for(const p of m.P){ const d = raio(p), t = V.d(m.c, N)/V.d(d, N); r.push((V.n(V.m(V.k(d, t), m.c)) - m.raio)/V.n(m.c)*f*(m.w || 0.5)); } }
    for(const m of M.fio || []){ const N = polo(m.id), L0 = V.n(m.c); for(const p of m.P) r.push(V.d(N, V.m(V.k(raio(p), L0), m.c))/L0*f*(m.w || 1)); }   /* o anel visto de perfil: o ponto está no plano dele */
    return r; };
  let L = 1e-3, r = resto(B, lf), c = V.d ? r.reduce((a, x)=>a + x*x, 0) : 0;
  for(let it = 0; it < 90; it++){ const J = []; for(let k = 0; k < 4; k++){ const h = 1e-6, a = [0, 0, 0]; if(k < 3) a[k] = h; const r2 = k < 3 ? resto(gira(B, ...a), lf) : resto(B, lf + h); J.push(r2.map((x, i)=>(x - r[i])/h)); }
    const A = J.map((a, i)=>J.map((b, j)=>a.reduce((s, x, k)=>s + x*b[k], 0)*(i === j ? 1 + L : 1))), g = J.map(a=>-a.reduce((s, x, k)=>s + x*r[k], 0)), d = resolve(A, g), B2 = gira(B, d[0], d[1], d[2]), l2 = lf + d[3], rr = resto(B2, l2), c2 = rr.reduce((a, x)=>a + x*x, 0);
    if(c2 < c){ const pouco = c - c2 < 1e-12*c; B = B2; lf = l2; r = rr; c = c2; L *= 0.3; if(pouco) break; } else { L *= 6; if(L > 1e12) break; } }
  const f = Math.exp(lf); return {B, f, resto:Math.sqrt(c/r.length), n:r.length, campo:[2*Math.atan(W/2/f)/D2R, 2*Math.atan(H/2/f)/D2R], px:v=>{ const u = V.u(v), z = V.d(u, B[2]); return [V.d(u, B[0])/z*f + W/2, V.d(u, B[1])/z*f + H/2]; }};
}
/* oito partidas em volta do alvo: o giro da câmera não é conhecido de antemão */
function procura(I, f0, alvo, p0, M){ let b = null; const Z = V.u(alvo), N = [0, 0, 1], r0 = V.u(V.m(N, V.k(Z, Z[2]))), s0 = V.x(Z, r0); for(let a = 0; a < 360; a += 45){ const c = Math.cos(a*D2R), s = Math.sin(a*D2R), X = V.s(V.k(r0, c), V.k(s0, -s)), Y = V.s(V.k(r0, s), V.k(s0, c)), B = gira([X, Y, Z], Math.atan((p0[1] - I.H/2)/f0), -Math.atan((p0[0] - I.W/2)/f0), 0); let q; try{ q = ajusta(I, f0, B, M); }catch(e){ continue; } if(isFinite(q.resto) && q.campo[0] < 90 && (!b || q.resto < b.resto)) b = q; } return b; }
/* ---------- as fotos ----------
   nave: o número no Horizons, ou apollo: a nossa rota. ms = a hora conhecida; de/ate/passo = a hora procurada. M(D, I, ms) monta as medidas */
const e2 = (k, l)=>l.map(p=>[p[0]*k, p[1]*k]), T = s=>Date.parse(s + 'Z');
const FT = {
  terraelua:{img:'terra-e-lua', nave:'-31', corpos:['terra', 'lua', 'sol'], c:'terra', ms:T('1977-09-18T19:23'), p0:[254, 680], r:69.5,   /* a hora em que a nave estava aos 11,66 milhões de km da legenda da NASA */
    M:(D, I)=>({disco:[{id:'terra', c:D.terra, P:beirada(I, 254, 680, 69.5, -50, 50, 3)}, {id:'lua', c:D.lua, P:beirada(I, 139, 135, 19.5, -50, 50, 5, {min:10, f:0.3})}]})},
  jupitereluas:{img:'jupiter-e-luas', nave:'-31', corpos:['jupiter', 'io', 'europa', 'sol'], c:'jupiter', de:T('1979-02-13T05:00'), ate:T('1979-02-13T07:00'), passo:15, p0:[270, 35], r:417, mancha:[153, 253],
    M:(D, I)=>({disco:[{id:'jupiter', c:D.jupiter, P:beirada(I, 297, 61, 385, -3, 62, 2)}], pontos:[{v:D.io, p:[140.7, 236.7], w:2}, {v:D.europa, p:[433.7, 251], w:2}]})},
  adeussaturno:{img:'adeus-a-saturno', nave:'-31', corpos:['saturno', 'sol'], c:'saturno', ms:T('1980-11-16T17:32'), p0:[404, 272], r:160,   /* 5,3 milhões de km, quatro dias depois */
    M:(D)=>({disco:[{id:'saturno', c:D.saturno, P:e2(0.5, [[1128, 590], [1090, 420], [1000, 320], [870, 265], [1115, 680], [1030, 790]])}], anel:[{id:'saturno', c:D.saturno, raio:136775, w:1, P:e2(0.5, [[97, 345], [300, 178], [700, 215], [1050, 352], [1300, 520], [1470, 715], [1493, 800], [1440, 890], [1200, 966], [900, 922], [600, 830], [375, 708]])}]})},
  adeusurano:{img:'adeus-a-urano', nave:'-32', corpos:['urano', 'sol'], c:'urano', ms:T('1986-01-25T11:10'), p0:[683, 361], r:434, luz:1,   /* 965 mil km */
    M:(D, I)=>({disco:[{id:'urano', c:D.urano, P:beirada(I, 683, 361, 434, 110, 230, 2, {min:15})}]})},
  netunoetritao:{img:'netuno-e-tritao', nave:'-32', corpos:['netuno', 'tritao', 'sol'], c:'netuno', de:T('1989-08-28T09:45'), ate:T('1989-08-28T12:00'), passo:15, p0:[511, -357], r:642,
    M:(D, I)=>({disco:[{id:'netuno', c:D.netuno, P:beirada(I, 511, -357, 642, 60, 150, 2, {min:15, f:0.05})}, {id:'tritao', c:D.tritao, P:beirada(I, 405, 373, 34, 130, 250, 5, {min:12})}]})},
  titaesaturno:{img:'tita-e-saturno', nave:'-82', corpos:['saturno', 'tita', 'sol'], c:'saturno', de:T('2012-05-06T20:30'), ate:T('2012-05-06T21:30'), passo:10, p0:[484, 480], r:312,
    M:(D, I)=>({disco:[{id:'saturno', c:D.saturno, P:beirada(I, 484, 482, 312, 110, 250, 4)}], pontos:[{v:D.tita, p:[331.2, 535.9], w:2}], fio:[{id:'saturno', c:D.saturno, w:0.6, P:[[4, 649.5], [60, 631], [120, 611], [900, 355], [940, 341.3], [995, 322.5]]}]})},
  terrasorriu:{img:'terra-sorriu', nave:'-82', corpos:['saturno', 'terra', 'lua', 'sol'], c:'saturno', de:T('2013-07-19T22:30'), ate:T('2013-07-19T23:00'), passo:5, p0:[-180, -330], r:870, dir:['terra', 'sol'],
    M:(D)=>({disco:[{id:'saturno', c:D.saturno, P:e2(1/1.3126, [[600, 5], [575, 70], [545, 130], [520, 165], [440, 270], [390, 330], [300, 412], [235, 465], [150, 517], [65, 565], [5, 590]])}], anel:[{id:'saturno', c:D.saturno, raio:140180, w:0.6, P:e2(1/1.3126, [[300, 416], [500, 389], [700, 360], [900, 322], [1095, 278]])}, {id:'saturno', c:D.saturno, raio:136775, w:0.6, P:e2(1/1.3126, [[325, 391], [600, 357], [900, 300], [1095, 255]])}], pontos:[{v:D.terra, p:[610.2, 496.7], w:2}]})},
  eclipseorion:{img:'eclipse-da-orion', nave:'-1024', corpos:['lua', 'saturno', 'marte', 'mercurio', 'sol'], c:'lua', de:T('2026-04-07T01:02'), ate:T('2026-04-07T01:10'), passo:2, p0:[488.6, 403], r:177.7, dir:['saturno', 'marte', 'mercurio', 'sol'],
    M:(D, I)=>({disco:[{id:'lua', c:D.lua, P:beirada(I, 488.6, 403, 177.7, -50, 170, 3, {inv:1, min:6, f:0.06})}], pontos:[{v:D.saturno, p:e2(0.9375, [[704.3, 598.8]])[0], w:3}, {v:D.marte, p:e2(0.9375, [[895, 633]])[0], w:3}, {v:D.mercurio, p:e2(0.9375, [[1076.5, 718]])[0], w:3}]})},
  terradelonge:{img:'terra-de-longe', apollo:'apollo11', c:'terra', de:T('1969-07-17T11:30'), ate:T('1969-07-17T13:30'), passo:15, p0:[361, 360], r:190.7,
    M:(D, I, ms)=>({disco:[{id:'terra', c:D.terra, P:beirada(I, 361, 360, 190.7, 110, 250, 4, {f:0.06})}], pontos:[[36, -5.5, 207, 430], [11.83, 51.28, 628, 487], [-11.95, 49.27, 693, 692], [-25.6, 45.2, 690, 787], [37, 11, 285, 400]].map(q=>({v:V.s(D.terra, chao(eixos('terra', ms), q[0], q[1], 6371)), p:[q[2]/2.5 + 130, q[3]/2.5 + 140], w:0.5}))})},
  bolinhaazul:{img:'bolinha-azul', apollo:'apollo17', c:'terra', ms:T('1972-12-07T10:39'), p0:[452, 458], r:298,
    M:(D, I, ms)=>({disco:[{id:'terra', c:D.terra, P:beirada(I, 452, 458, 298, 100, 330, 4, {f:0.06})}], pontos:[[11.83, 51.28, 373, 173], [-11.95, 49.27, 363, 265], [-25.6, 45.2, 352, 314]].map(q=>({v:V.s(D.terra, chao(eixos('terra', ms), q[0], q[1], 6371)), p:[q[2]*1.40625, q[3]*1.40625], w:0.5}))})},
  /* as três com o horizonte da Lua: a nave estava em órbita dela, e os vetores (km, eclíptica) são os do próprio app naquela hora */
  nascerdaterra:{img:'nascer-da-terra', vet:{terra:[-356052.2, 128052.9, 14448.2], lua:[100.2, 1807.3, 376.8]}, c:'terra', ms:Date.UTC(1968, 11, 24, 16, 37, 40), p0:[568, 535], r:74,
    M:(D, I)=>({disco:[{id:'terra', c:D.terra, P:beirada(I, 568, 535, 74, 190, 350, 5)}, {id:'lua', c:D.lua, w:0.3, P:[[20, 739], [90, 746], [160, 753], [230, 767], [300, 773], [370, 778], [440, 785], [650, 805], [720, 813], [790, 818], [860, 831], [930, 840]]}]})},
  todosmenosum:{img:'todos-menos-um', vet:{terra:[357419.9, 141171.4, 16551.9], lua:[1122.9, -1457.3, -95.1]}, c:'terra', ms:Date.UTC(1969, 6, 21, 21, 25, 47), p0:[442, 352], r:25,
    M:(D, I)=>({disco:[{id:'terra', c:D.terra, P:beirada(I, 442, 352, 25, 195, 345, 8, {f:0.3})}, {id:'lua', c:D.lua, w:0.3, P:[[20, 437], [90, 433], [160, 430], [230, 428], [300, 426], [370, 431], [440, 434], [510, 438], [580, 442], [650, 450], [720, 457], [790, 465], [860, 476], [930, 485]]}]})},
  pordaterra:{img:'por-da-terra', vet:{terra:[131466.7, 389903.8, 36432.5], lua:[1194.1, 8285, 84.9]}, c:'terra', ms:Date.UTC(2026, 3, 6, 22, 42, 55), p0:[520, 564], r:215,
    M:(D, I)=>({disco:[{id:'terra', c:D.terra, P:beirada(I, 520, 564, 215, 242, 298, 3)}, {id:'lua', c:D.lua, w:0.3, P:[[20, 410], [90, 402], [160, 397], [230, 392], [300, 390], [370, 389], [720, 418], [790, 428], [860, 443], [930, 460], [1000, 475], [1070, 497]]}]})},
  /* Plutão não tem acidente fácil de apontar: a foto foi comparada ponto a ponto com o mapa em cores da New Horizons (PIA11707), e o giro, o
     centro, o raio e a hora são os de maior semelhança (0,90 em 1) */
  coracaodeplutao:{img:'coracao-de-plutao', nave:'-98', corpos:['plutao', 'sol'], c:'plutao', ms:T('2015-07-14T11:02'), mapa:{giro:1.72, x:446.3, y:439.5, r:404.3}},
  luainteira:{img:'lua-inteira', apollo:'apollo11', c:'lua', de:T('1969-07-22T05:30'), ate:T('1969-07-22T06:40'), passo:10, p0:[462, 404], r:323.7,
    M:(D, I, ms)=>({disco:[{id:'lua', c:D.lua, P:beirada(I, 462, 404, 323.7, 60, 250, 3, {f:0.05})}], pontos:[[17.0, 59.1, 610, 512], [16.1, 46.8, 635, 398], [-8.9, 61, 358, 463], [56.8, 81.5, 862, 690], [53.6, 56.5, 884, 570], [-1.7, 87.1, 375, 715]].map(q=>({v:V.s(D.lua, chao(eixos('lua', ms), q[0], q[1], 1737.4)), p:[(q[2] + 150)*0.70699, (q[3] + 90)*0.70699], w:0.5}))})}
};
async function mede(id){
  const q = FT[id], I = abre(path.join(RAIZ, 'fotos', q.img + '.jpg')), a = q.ms || q.de, b = q.ms || q.ate, D = q.vet ? ()=>q.vet : q.apollo ? daApollo(q.apollo) : await daNave(q.nave, q.corpos, a, b, 10), R0 = CORPO[q.c].R;
  const um = ms=>{ const d = D(ms), r = procura(I, q.r*V.n(d[q.c])/R0, d[q.c], q.p0, q.M(d, I, ms)); r.ms = ms; r.D = d; return r; };
  let w = null;
  if(q.mapa){ const d = D(q.ms), g = q.mapa, L = V.n(d[q.c]), Z0 = V.u(d[q.c]), f = g.r/Math.tan(Math.asin(R0/L)), N0 = polo(q.c), u = V.u(V.m(N0, V.k(Z0, V.d(N0, Z0)))), e = V.x(Z0, u), a = g.giro*D2R, X = V.s(V.k(e, Math.cos(a)), V.k(u, -Math.sin(a))), Y = V.s(V.k(e, -Math.sin(a)), V.k(u, -Math.cos(a)));
    w = {B:gira([X, Y, Z0], Math.atan((g.y - I.H/2)/f), -Math.atan((g.x - I.W/2)/f), 0), f, resto:0, n:0, campo:[2*Math.atan(I.W/2/f)/D2R, 2*Math.atan(I.H/2/f)/D2R], ms:q.ms, D:d}; w.px = v=>{ const k = V.u(v), z = V.d(k, w.B[2]); return [V.d(k, w.B[0])/z*f + I.W/2, V.d(k, w.B[1])/z*f + I.H/2]; }; console.log('  plutao cai em', w.px(d[q.c]).map(x=>x.toFixed(1)).join(' ')); }
  else if(q.ms) w = um(q.ms); else { for(let t = a; t <= b; t += q.passo*6e4){ const r = um(t); if(!w || r.resto < w.resto) w = r; } for(let h = q.passo*3e4; h > 500; h /= 2) for(const s of [-1, 1]){ const r = um(w.ms + s*h); if(r.resto < w.resto) w = r; } }
  if(q.luz){ /* um disco só não diz o giro: quem diz é a luz. O meio da beirada acesa aponta para o Sol */
    const c = w.px(w.D[q.c]), P = q.M(w.D, I, w.ms).disco[0].P; let sx = 0, sy = 0; for(const a of Array.from({length:360}, (_, i)=>i)){ for(let k = 0.80; k < 1.01; k += 0.01){ const x = c[0] + Math.cos(a*D2R)*q.r*k, y = c[1] + Math.sin(a*D2R)*q.r*k; if(x > 2 && y > 2 && x < I.W - 3 && y < I.H - 3){ const g = I.g(x, y); if(g > 25){ sx += Math.cos(a*D2R)*g; sy += Math.sin(a*D2R)*g; } } } }
    const s = V.u(V.m(w.D.sol, w.D[q.c])), Z = V.u(w.D[q.c]), t = V.u(V.m(s, V.k(Z, V.d(s, Z)))), quer = Math.atan2(sy, sx), tem = Math.atan2(V.d(t, w.B[1]), V.d(t, w.B[0])); let best = null; for(let k = 0; k < 2; k++){ const B = giraEm(w.B, Z, (tem - quer)*(k ? 1 : -1)), g = Math.atan2(V.d(t, B[1]), V.d(t, B[0])), er = Math.abs(Math.atan2(Math.sin(g - quer), Math.cos(g - quer))); if(!best || er < best.er) best = {B, er}; }
    const nv = ajusta(I, w.f, best.B, {disco:[{id:q.c, c:w.D[q.c], P}]}); nv.ms = w.ms; nv.D = w.D; w = nv; }
  const N = V.k(w.B[1], -1), dist = V.n(w.D[q.c]), c5 = v=>v.map(x=>+x.toFixed(6)), o = {ms:Math.round((w.ms - (q.apollo || q.vet ? 0 : dist/299792.458*1000))/1000)*1000, F:c5(w.B[2]), C:c5(N), campo:w.campo.map(x=>+x.toFixed(4)), resto:+w.resto.toFixed(2)};
  if(!q.apollo && !q.vet && q.nave !== '-1024') o.nave = {c:q.c, p:w.D[q.c].map(x=>Math.round(-x))};
  if(q.dir){ o.dir = {}; for(const k of q.dir) o.dir[k] = c5(V.u(w.D[k])); }
  if(q.mancha){ /* a longitude (Sistema III, leste) da Grande Mancha na foto */
    const d = V.u(V.s(V.s(V.k(w.B[0], q.mancha[0] - I.W/2), V.k(w.B[1], q.mancha[1] - I.H/2)), V.k(w.B[2], w.f))), A = eixos(q.c, o.ms), k = CORPO[q.c].R/CORPO[q.c].rp, E = v=>V.s(v, V.k(A[2], V.d(v, A[2])*(k - 1))), S = E(V.k(w.D[q.c], -1)), u = E(d), a2 = V.d(u, u), b2 = V.d(S, u), t = (-b2 - Math.sqrt(b2*b2 - a2*(V.d(S, S) - CORPO[q.c].R**2)))/a2, p = V.s(S, V.k(u, t)); o.mancha = [+(Math.atan2(V.d(p, A[1]), V.d(p, A[0]))/D2R).toFixed(1), +(Math.asin(V.d(p, A[2])/CORPO[q.c].R)/D2R).toFixed(1)]; }
  console.log(id.padEnd(14), new Date(w.ms).toISOString().slice(0, 19), 'resto', w.resto.toFixed(2), 'em', w.n, '· campo', w.campo.map(x=>x.toFixed(2)).join(' x '), '·', Math.round(dist), 'km', o.mancha ? '· mancha ' + o.mancha.join(' ') : '');
  if(DES && q.M){ const pts = []; for(const m of q.M(w.D, I, w.ms).disco){ const C0 = CORPO[m.id], n = polo(m.id), k = C0.R/(C0.rp || C0.R), E = (v, k)=>V.s(v, V.k(n, V.d(v, n)*(k - 1))), C = E(m.c, k), L = V.n(C), u = V.u(C), h = C0.R*Math.sqrt(1 - (C0.R/L)**2), a1 = V.u(V.x(u, [0.1, 0.2, 1])), a2 = V.x(u, a1); for(let a = 0; a < 360; a += 1.5) pts.push(w.px(E(V.s(V.k(u, L - C0.R**2/L), V.s(V.k(a1, h*Math.cos(a*D2R)), V.k(a2, h*Math.sin(a*D2R)))), 1/k))); } for(const m of q.M(w.D, I, w.ms).pontos || []){ const p = w.px(m.v); for(let a = 0; a < 360; a += 30) pts.push([p[0] + 9*Math.cos(a*D2R), p[1] + 9*Math.sin(a*D2R)]); }
    fs.mkdirSync(DES, {recursive:true}); const sc = path.join(DES, id + '.txt'); fs.writeFileSync(sc, pts.filter(p=>p[0] > 1 && p[1] > 1 && p[0] < I.W - 3 && p[1] < I.H - 3).map(p=>'drawbox=x=' + Math.round(p[0] - 1) + ':y=' + Math.round(p[1] - 1) + ':w=2:h=2:color=red@0.9:t=fill').join(',') || 'null'); cp.execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', I.f, '-filter_script:v', sc, '-update', '1', '-frames:v', '1', path.join(DES, id + '.png')]); }
  return o;
}
function giraEm(B, Z, a){ const r = v=>V.s(V.s(V.k(v, Math.cos(a)), V.k(V.x(Z, v), Math.sin(a))), V.k(Z, V.d(Z, v)*(1 - Math.cos(a)))); return B.map(r); }
(async ()=>{
  if(ARG.includes('--mini')){ /* as miniaturas da lista do registro, na ordem do FOTOS do index.html, quatro por linha */
    const L = [...fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8').split('const FOTOS = [')[1].split('\n];')[0].matchAll(/img:'(fotos\/[^']+)'/g)].map(m=>m[1]), a = ['-y', '-loglevel', 'error']; for(const f of L) a.push('-i', path.join(RAIZ, f));
    const n = Math.ceil(L.length/4)*4; for(let i = L.length; i < n; i++) a.push('-f', 'lavfi', '-i', 'color=black:s=160x120:d=1');
    const fl = Array.from({length:n}, (_, i)=>'[' + i + ':v]' + (/terra-e-lua/.test(L[i] || '') ? 'crop=300:225:120:560,scale=160:120' : 'scale=160:120:force_original_aspect_ratio=increase,crop=160:120') + ',setsar=1,format=yuvj420p[v' + i + ']').join(';') + ';' + Array.from({length:n}, (_, i)=>'[v' + i + ']').join('') + 'xstack=inputs=' + n + ':layout=' + Array.from({length:n}, (_, i)=>(i % 4)*160 + '_' + Math.floor(i/4)*120).join('|');
    cp.execFileSync('ffmpeg', a.concat(['-filter_complex', fl, '-frames:v', '1', '-update', '1', '-q:v', '5', path.join(RAIZ, 'fotos', 'mini.jpg')])); console.log('fotos/mini.jpg: ' + L.length); return; }
  const ids = SO.length ? SO : Object.keys(FT), R = {}; for(const id of ids) R[id] = await mede(id);
  if(!COLA) return;
  const f = path.join(RAIZ, 'index.html'); let s = fs.readFileSync(f, 'utf8'); const a = s.indexOf('/*FOTOC:ini*/'), b = s.indexOf('/*FOTOC:fim*/'); if(a < 0 || b < 0) throw new Error('sem as marcas FOTOC no index.html');
  s = s.slice(0, a) + '/*FOTOC:ini*/\n' + ids.map(k=>'  ' + k + ':' + JSON.stringify(R[k]).replace(/"([a-zA-Z_]+)":/g, '$1:')).join(',\n') + '\n' + s.slice(b); fs.writeFileSync(f, s); console.log('FOTO_CAM colada: ' + ids.length);
})().catch(e=>{ console.error('FALHA: ' + e.stack); process.exit(1); });
