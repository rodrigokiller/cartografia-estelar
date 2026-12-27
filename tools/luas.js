/* AS LUAS NA POSIÇÃO REAL (r330): os elementos médios de cada lua, ajustados sobre os vetores do JPL Horizons.
   Uso: node tools/luas.js            ajusta todas e grava a tabela (tools/luas_el.js) e a referência das sondas
        node tools/luas.js io tita    só algumas (imprime o resultado; a tabela só é gravada na rodada completa)
        node tools/luas.js --cola     cola de novo a tabela já gravada no index.html (entre as marcas LUAS_EL)
   O QUE SAI: para cada lua, um modelo de Kepler que PRECESSA, no quadro do equador do planeta (o polo de giro) ou da
   eclíptica (as irregulares, capturadas):
     longitude média  L = L0 + n d + soma de A sen(2 pi d/P + fase)   (os termos longos: Mimas e Tétis em ressonância,
                                                                       Jano e Epimeteu trocando de faixa, Hipérion e Titã)
     excentricidade   e exp(i peri) = soma de termos que giram         (a livre e a forçada)
     plano            a ponta da normal = soma de termos que giram     (o plano de Laplace e a precessão do nó)
   com d em dias desde 1 JAN 2026 0h UTC. O app usa a mesma conta (luaJPL no index.html).
   COMO: três escadas de amostras (3 voltas finas, 3 mil voltas, e 70 anos em datas sorteadas) para desenrolar a
   longitude sem perder voltas; depois mínimos quadrados e uma busca de períodos no que sobra. No fim, a conferência
   contra datas que NÃO entraram no ajuste. Os vetores ficam guardados em disco (pasta temporária, LUAS_CACHE muda):
   rodar de novo não volta ao Horizons. */
const fs = require('fs'), path = require('path'), os = require('os');
const BASE = 'https://ssd.jpl.nasa.gov/api/horizons.api';
const D2R = Math.PI/180, EPS = 23.4392911*D2R, JD_EP = 2461041.5;   /* 1 JAN 2026 0h UTC */
const CACHE = process.env.LUAS_CACHE || path.join(os.tmpdir(), 'universatlas-luas');
fs.mkdirSync(CACHE, {recursive:true});
/* os polos da IAU (WGCCRE 2015, J2000): ascensão reta, declinação e o sinal do giro. O quadro das luas usa o polo de
   GIRO (a regra da mão direita): em Urano é o oposto do polo norte da IAU, e as luas dele ficam com inclinação zero */
const POLOS = {marte:[317.68143, 52.88650, 1], jupiter:[268.056595, 64.495303, 1], saturno:[40.589, 83.537, 1], urano:[257.311, -15.175, -1],
  netuno:[299.36, 43.46, 1], plutao:[132.993, -6.163, 1]};
/* GM em km3/s2: o planeta, ou o sistema para quem orbita por fora das luas grandes */
const GM = {marte:42828.4, jupiter:126686534, jupiterS:126712764, saturno:37931207, saturnoS:37940585, urano:5793951, uranoS:5794557, netuno:6835100, netunoS:6836527,
  plutao:975.5, eris:1100};
const CENTRO = {marte:'500@499', jupiter:'500@599', saturno:'500@699', urano:'500@799', netuno:'500@899', plutao:'500@999', plutaoB:'500@9', eris:'500@20136199'};
/* id do app, código do Horizons, dono, período aproximado (dias), quadro (0 equador do dono, 1 eclíptica), GM, centro */
const LUAS = [
  ['fobos', '401', 'marte', 0.3189], ['deimos', '402', 'marte', 1.2624],
  ['io', '501', 'jupiter', 1.769], ['europa', '502', 'jupiter', 3.551], ['ganimedes', '503', 'jupiter', 7.155], ['calisto', '504', 'jupiter', 16.689],
  ['amalteia', '505', 'jupiter', 0.498], ['tebe', '514', 'jupiter', 0.675], ['metis', '516', 'jupiter', 0.295], ['himalia', '506', 'jupiter', 250.6, 1, 'jupiterS'],
  ['mimas', '601', 'saturno', 0.942], ['encelado', '602', 'saturno', 1.370], ['tetis', '603', 'saturno', 1.888], ['dione', '604', 'saturno', 2.737], ['reia', '605', 'saturno', 4.518],
  ['tita', '606', 'saturno', 15.945], ['hiperion', '607', 'saturno', 21.277, 0, 'saturnoS'], ['japeto', '608', 'saturno', 79.33, 0, 'saturnoS'], ['febe', '609', 'saturno', 550.3, 1, 'saturnoS'],
  ['jano', '610', 'saturno', 0.695], ['epimeteu', '611', 'saturno', 0.694], ['telesto', '613', 'saturno', 1.888], ['calipso', '614', 'saturno', 1.888],
  ['prometeu', '616', 'saturno', 0.613], ['pandora', '617', 'saturno', 0.629], ['pan', '618', 'saturno', 0.575],
  ['ariel', '701', 'urano', 2.520], ['umbriel', '702', 'urano', 4.144], ['titania', '703', 'urano', 8.706], ['oberon', '704', 'urano', 13.463], ['miranda', '705', 'urano', 1.413],
  ['cordelia', '706', 'urano', 0.335], ['ofelia', '707', 'urano', 0.376], ['bianca', '708', 'urano', 0.435], ['cressida', '709', 'urano', 0.464], ['julieta', '711', 'urano', 0.493], ['puck', '715', 'urano', 0.762],
  ['tritao', '801', 'netuno', 5.877], ['nereida', '802', 'netuno', 360.1, 1, 'netunoS'], ['naiade', '803', 'netuno', 0.294], ['talassa', '804', 'netuno', 0.311], ['despina', '805', 'netuno', 0.335],
  ['galateia', '806', 'netuno', 0.429], ['larissa', '807', 'netuno', 0.555], ['proteu', '808', 'netuno', 1.122],
  ['caronte', '901', 'plutao', 6.387],
  /* as quatro pequenas giram em volta do centro de massa de Plutão e Caronte: o ajuste é feito de lá, e o app soma o
     passo de Plutão (0,1085 do vetor de Caronte) para devolver a posição vista do centro de Plutão */
  ['estige', '905', 'plutao', 20.16, 0, 'plutao', 'plutaoB'], ['nix', '902', 'plutao', 24.85, 0, 'plutao', 'plutaoB'], ['cerbero', '904', 'plutao', 32.17, 0, 'plutao', 'plutaoB'], ['hidra', '903', 'plutao', 38.2, 0, 'plutao', 'plutaoB'],
  ['disnomia', '120136199', 'eris', 15.786, 1, 'eris']
].map(v=>({id:v[0], cmd:v[1], dono:v[2], P:v[3], f:v[4] || 0, mu:GM[v[5] || v[2]], centro:CENTRO[v[6] || v[2]], bari:v[6] === 'plutaoB'}));
const BARI_PLUTAO = 0.1085;   /* massa de Caronte sobre a do par */

/* ---------- o Horizons, com os vetores guardados em disco ---------- */
let ultimo = 0, pedidos = 0;
async function horizons(par){
  const p = new URLSearchParams(); p.set('format', 'text');
  for(const [k, v] of Object.entries(par)) p.set(k, "'" + v + "'");
  for(let i = 0; i < 5; i++){
    const d = Date.now() - ultimo; if(d < 650) await new Promise(r=>setTimeout(r, 650 - d)); ultimo = Date.now();
    try{
      const r = await fetch(BASE + '?' + p.toString()); pedidos++;
      const t = await r.text();
      if(r.status === 503 || r.status === 429){ await new Promise(r=>setTimeout(r, 5000)); continue; }
      return t;
    }catch(e){ await new Promise(r=>setTimeout(r, 3000)); }
  }
  throw new Error('Horizons não respondeu');
}
const chave = jd=>jd.toFixed(4);
function cacheDe(m, centro){ const arq = path.join(CACHE, m.id + '_' + centro.replace(/\W/g, '') + '.json'); let c = {}; try{ c = JSON.parse(fs.readFileSync(arq, 'utf8')); }catch(e){} return {arq, c}; }
/* vetores (km, km/s, eclíptica J2000) nas datas pedidas (JD UTC); devolve na ordem pedida, null onde não há efeméride */
async function vetores(m, jds, centro){
  centro = centro || m.centro;
  const K = cacheDe(m, centro), falta = jds.filter(j=>K.c[chave(j)] === undefined);
  for(let i = 0; i < falta.length; i += 50){
    const lote = falta.slice(i, i + 50);
    const t = await horizons({COMMAND:m.cmd, OBJ_DATA:'NO', MAKE_EPHEM:'YES', EPHEM_TYPE:'VECTORS', CENTER:centro, REF_PLANE:'ECLIPTIC', REF_SYSTEM:'J2000',
      OUT_UNITS:'KM-S', VEC_TABLE:'2', TIME_TYPE:'UT', TLIST_TYPE:'JD', TLIST:lote.map(chave).join(' '), CSV_FORMAT:'YES'});
    const a = t.indexOf('$$SOE'), b = t.indexOf('$$EOE');
    if(a < 0){
      const fora = /No ephemeris for target/.test(t);
      if(!fora) throw new Error(m.id + ': ' + t.replace(/\s+/g, ' ').slice(0, 300));
      if(lote.length === 1){ K.c[chave(lote[0])] = null; continue; }
      /* um lote com data fora do intervalo: pede uma a uma */
      for(const j of lote){ const v1 = await vetores(m, [j], centro); K.c[chave(j)] = v1[0]; }
      continue;
    }
    const lin = t.slice(a + 5, b).trim().split(/\r?\n/).filter(Boolean).map(l=>l.split(',').map(s=>s.trim()));
    for(const c of lin){ const jd = +c[0]; let best = null; for(const j of lote) if(best === null || Math.abs(j - jd) < Math.abs(best - jd)) best = j; if(Math.abs(best - jd) < 2e-4) K.c[chave(best)] = [+c[2], +c[3], +c[4], +c[5], +c[6], +c[7]]; }
    for(const j of lote) if(K.c[chave(j)] === undefined && lote.length > 1){ const v1 = await vetores(m, [j], centro); K.c[chave(j)] = v1[0]; }
    fs.writeFileSync(K.arq, JSON.stringify(K.c));
  }
  if(falta.length) fs.writeFileSync(K.arq, JSON.stringify(K.c));
  return jds.map(j=>K.c[chave(j)] === undefined ? null : K.c[chave(j)]);
}
/* o intervalo da efeméride do JPL para a lua (lido da mensagem de erro), preso a 1990-2060 */
async function intervalo(m){
  const arq = path.join(CACHE, m.id + '_intervalo.json');
  try{ return JSON.parse(fs.readFileSync(arq, 'utf8')); }catch(e){}
  const jdDe = s=>Date.parse(s)/86400000 + 2440587.5, MES = {JAN:'01', FEB:'02', MAR:'03', APR:'04', MAY:'05', JUN:'06', JUL:'07', AUG:'08', SEP:'09', OCT:'10', NOV:'11', DEC:'12'};
  let A = jdDe('1990-01-01T00:00:00Z'), B = jdDe('2060-01-01T00:00:00Z');
  for(const [lado, quando] of [['prior to', '1990-01-01'], ['after', '2060-01-01']]){
    const t = await horizons({COMMAND:m.cmd, OBJ_DATA:'NO', MAKE_EPHEM:'YES', EPHEM_TYPE:'VECTORS', CENTER:m.centro, REF_PLANE:'ECLIPTIC', REF_SYSTEM:'J2000', OUT_UNITS:'KM-S', VEC_TABLE:'2', TIME_TYPE:'UT', TLIST:quando, CSV_FORMAT:'YES'});
    if(t.indexOf('$$SOE') >= 0) continue;
    const mm = t.match(new RegExp(lado + ' A\\.D\\. (\\d{4})-([A-Z]{3})-(\\d\\d)'));
    if(!mm) throw new Error(m.id + ': intervalo? ' + t.replace(/\s+/g, ' ').slice(0, 300));
    const j = jdDe(mm[1] + '-' + MES[mm[2]] + '-' + mm[3] + 'T00:00:00Z');
    if(lado === 'prior to') A = j + 3; else B = j - 3;
  }
  fs.writeFileSync(arq, JSON.stringify([A, B]));
  return [A, B];
}

/* ---------- a geometria ---------- */
const cruz = (a, b)=>[a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]];
const pto = (a, b)=>a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const mod = a=>Math.hypot(a[0], a[1], a[2]);
const uni = a=>{ const n = mod(a) || 1; return [a[0]/n, a[1]/n, a[2]/n]; };
const volta = x=>((x + 180) % 360 + 360) % 360 - 180;
/* a base do quadro (X, Y, Z em coordenadas da eclíptica): Z o polo de giro do dono, X o nó do equador dele sobre a eclíptica */
function base(m){
  if(m.f === 1 || !POLOS[m.dono]) return [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const [a0, d0, s] = POLOS[m.dono], ca = Math.cos(a0*D2R), sa = Math.sin(a0*D2R), cd = Math.cos(d0*D2R), sd = Math.sin(d0*D2R);
  const eq = [cd*ca, cd*sa, sd];
  const Z = uni([eq[0]*s, (eq[1]*Math.cos(EPS) + eq[2]*Math.sin(EPS))*s, (-eq[1]*Math.sin(EPS) + eq[2]*Math.cos(EPS))*s]);
  const X = uni(cruz([0, 0, 1], Z)), Y = cruz(Z, X);
  return [X, Y, Z];
}
const noQuadro = (B, v)=>[pto(B[0], v), pto(B[1], v), pto(B[2], v)];
const doQuadro = (B, v)=>[B[0][0]*v[0] + B[1][0]*v[1] + B[2][0]*v[2], B[0][1]*v[0] + B[1][1]*v[1] + B[2][1]*v[2], B[0][2]*v[0] + B[1][2]*v[1] + B[2][2]*v[2]];
/* estado -> elementos osculadores no quadro: a, e, a normal, o peri (ângulo quebrado nó + argumento) e a longitude média */
function elementos(r, v, mu){
  const h = cruz(r, v), n = uni(h), R = mod(r);
  const vh = cruz(v, h), ev = [vh[0]/mu - r[0]/R, vh[1]/mu - r[1]/R, vh[2]/mu - r[2]/R], e = mod(ev);
  const a = 1/(2/R - pto(v, v)/mu);
  let N = [-h[1], h[0], 0]; if(mod(N) < 1e-9*mod(h)) N = [1, 0, 0]; N = uni(N);
  const Om = Math.atan2(N[1], N[0]);
  const eh = e > 1e-12 ? [ev[0]/e, ev[1]/e, ev[2]/e] : N;
  const w = Math.atan2(pto(cruz(N, eh), n), pto(N, eh));
  const rh = [r[0]/R, r[1]/R, r[2]/R];
  const nu = Math.atan2(pto(cruz(eh, rh), n), pto(eh, rh));
  const E = 2*Math.atan2(Math.sqrt(Math.max(0, 1 - e))*Math.sin(nu/2), Math.sqrt(1 + e)*Math.cos(nu/2)), M = E - e*Math.sin(E);
  return {a, e, n, R, peri:(Om + w)/D2R, L:(Om + w + M)/D2R};
}
/* o modelo: a posição no quadro (km) em d dias desde a época */
function posModelo(el, d){
  let L = el.L + el.n*d;
  for(let k = 0; k < el.t.length; k += 3) L += el.t[k]*Math.sin(2*Math.PI*d/el.t[k + 1] + el.t[k + 2]*D2R);
  let zx = 0, zy = 0; for(let k = 0; k < el.e.length; k += 3){ const g = (el.e[k + 1] + el.e[k + 2]*d)*D2R; zx += el.e[k]*Math.cos(g); zy += el.e[k]*Math.sin(g); }
  let qx = 0, qy = 0; for(let k = 0; k < el.q.length; k += 3){ const g = (el.q[k + 1] + el.q[k + 2]*d)*D2R; qx += el.q[k]*Math.cos(g); qy += el.q[k]*Math.sin(g); }
  const e = Math.hypot(zx, zy), peri = Math.atan2(zy, zx), s2 = Math.min(1, qx*qx + qy*qy), nz = (el.r ? -1 : 1)*Math.sqrt(1 - s2);
  const inc = Math.acos(nz), Om = s2 > 1e-18 ? Math.atan2(qx, -qy) : 0;
  const dp = 2*Math.PI, M = (((L*D2R - peri) % dp) + dp) % dp; let E = e > 0.6 ? Math.PI : M;
  for(let k = 0; k < 40; k++){ const dE = (E - e*Math.sin(E) - M)/(1 - e*Math.cos(E)); E -= dE; if(Math.abs(dE) < 1e-13) break; }
  const nu = 2*Math.atan2(Math.sqrt(1 + e)*Math.sin(E/2), Math.sqrt(1 - e)*Math.cos(E/2)), r = el.a*(1 - e*Math.cos(E)), u = nu + peri - Om;
  const cO = Math.cos(Om), sO = Math.sin(Om), ci = Math.cos(inc), si = Math.sin(inc), cu = Math.cos(u), su = Math.sin(u);
  return [r*(cO*cu - sO*su*ci), r*(sO*cu + cO*su*ci), r*su*si];
}

/* ---------- mínimos quadrados ---------- */
function resolve(A, b){   /* eliminação de Gauss com pivô */
  const n = b.length, M = A.map((l, i)=>l.concat([b[i]]));
  for(let c = 0; c < n; c++){
    let p = c; for(let r = c + 1; r < n; r++) if(Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    if(Math.abs(M[c][c]) < 1e-300) continue;
    for(let r = 0; r < n; r++){ if(r === c) continue; const f = M[r][c]/M[c][c]; for(let k = c; k <= n; k++) M[r][k] -= f*M[c][k]; }
  }
  return M.map((l, i)=>l[n]/(l[i] || 1e-300));
}
function mmq(linhas, y, w){   /* linhas[i] = vetor de funções de base; devolve coeficientes e o resíduo quadrático médio */
  const m = linhas[0].length, A = Array.from({length:m}, ()=>new Array(m).fill(0)), b = new Array(m).fill(0);
  for(let i = 0; i < y.length; i++){ const l = linhas[i], wi = w ? w[i] : 1; for(let j = 0; j < m; j++){ b[j] += wi*l[j]*y[i]; for(let k = j; k < m; k++) A[j][k] += wi*l[j]*l[k]; } }
  for(let j = 0; j < m; j++) for(let k = 0; k < j; k++) A[j][k] = A[k][j];
  const c = resolve(A, b);
  let s = 0, sw = 0; for(let i = 0; i < y.length; i++){ let f = 0; for(let j = 0; j < m; j++) f += c[j]*linhas[i][j]; const wi = w ? w[i] : 1; s += wi*(y[i] - f)*(y[i] - f); sw += wi; }
  return {c, rms:Math.sqrt(s/sw)};
}
function sorteio(semente){ let a = 0; for(const ch of semente) a = (a*31 + ch.charCodeAt(0)) >>> 0; return ()=>{ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; }; }
/* termos que giram numa série complexa c(d): até dois, cada um [amplitude, fase na época (graus), taxa (graus/dia)] */
function giros(ds, cx, cy, faixa, piso){
  const N = ds.length, span = Math.max(...ds) - Math.min(...ds), passo = 0.12*360/span, out = [];
  cx = cx.slice(); cy = cy.slice();
  const pot = r=>{ let sx = 0, sy = 0; for(let i = 0; i < N; i++){ const g = r*ds[i]*D2R, c = Math.cos(g), s = Math.sin(g); sx += cx[i]*c + cy[i]*s; sy += cy[i]*c - cx[i]*s; } return [sx/N, sy/N]; };
  for(let termo = 0; termo < 2; termo++){
    let melhor = 0, mr = 0;
    for(let r = -faixa; r <= faixa; r += passo){ const p = pot(r), a2 = p[0]*p[0] + p[1]*p[1]; if(a2 > melhor){ melhor = a2; mr = r; } }
    /* afina a taxa (seção áurea) */
    let lo = mr - passo, hi = mr + passo; const f = r=>{ const p = pot(r); return -(p[0]*p[0] + p[1]*p[1]); }, g = 0.6180339887;
    let x1 = hi - g*(hi - lo), x2 = lo + g*(hi - lo), f1 = f(x1), f2 = f(x2);
    for(let k = 0; k < 40; k++){ if(f1 < f2){ hi = x2; x2 = x1; f2 = f1; x1 = hi - g*(hi - lo); f1 = f(x1); } else { lo = x1; x1 = x2; f1 = f2; x2 = lo + g*(hi - lo); f2 = f(x2); } }
    const r = (lo + hi)/2, p = pot(r), amp = Math.hypot(p[0], p[1]);
    let ruido = 0; for(let i = 0; i < N; i++) ruido += cx[i]*cx[i] + cy[i]*cy[i]; ruido = Math.sqrt(ruido/N);
    if(amp < Math.max(piso, 4.5*ruido/Math.sqrt(N))) break;
    out.push(amp, Math.atan2(p[1], p[0])/D2R, r);
    for(let i = 0; i < N; i++){ const gg = r*ds[i]*D2R + Math.atan2(p[1], p[0]); cx[i] -= amp*Math.cos(gg); cy[i] -= amp*Math.sin(gg); }
  }
  return out;
}

/* ---------- o ajuste de uma lua ---------- */
async function ajusta(m){
  const B = base(m), [jA, jB] = await intervalo(m);
  const rnd = sorteio(m.id);
  /* as três escadas */
  const passo1 = m.P/40, e1 = []; for(let k = 0; k < 120; k++) e1.push(JD_EP + k*passo1);
  const e2 = []; if(m.P < 2.4) for(let k = -60; k <= 60; k++){ if(k === 0) continue; const j = JD_EP + k*25*m.P + 0.37*m.P; if(j > jA && j < jB) e2.push(j); }
  const e3 = [], N3 = 300; for(let k = 0; k < N3; k++) e3.push(jA + (jB - jA)*(k + rnd())/N3);
  const fora = []; { const a = Math.max(jA, 2451544.5), b = Math.min(jB, 2469807.5); for(let k = 0; k < 40; k++) fora.push(a + (b - a)*(k + rnd())/40); }
  const todos = [];
  for(const [jds, peso, grupo] of [[e1, 0.25, 1], [e2, 0.25, 2], [e3, 1, 3]]){
    const v = await vetores(m, jds);
    jds.forEach((j, i)=>{ if(!v[i]) return; const r = noQuadro(B, v[i].slice(0, 3)), vv = noQuadro(B, v[i].slice(3)); todos.push(Object.assign({d:j - JD_EP, peso, grupo, r}, elementos(r, vv, m.mu))); });
  }
  todos.sort((a, b)=>a.d - b.d);
  /* 1 · desenrola a longitude: do miolo fino para fora, com o modelo reajustado no caminho */
  const g1 = todos.filter(s=>s.grupo === 1);
  g1[0].Lu = g1[0].L; for(let i = 1; i < g1.length; i++) g1[i].Lu = g1[i - 1].Lu + volta(g1[i].L - g1[i - 1].L);
  let feito = g1.slice(), lin = mmq(feito.map(s=>[1, s.d]), feito.map(s=>s.Lu));
  const resto = todos.filter(s=>s.grupo !== 1), dir = resto.filter(s=>s.d > g1[g1.length - 1].d), esq = resto.filter(s=>s.d < g1[0].d).reverse();
  let uD = g1[g1.length - 1], uE = g1[0], iD = 0, iE = 0, desde = 0;
  const mod1 = s=>lin.c[0] + lin.c[1]*s.d;
  /* a data sorteada que caiu DENTRO do miolo fino pega a volta do vizinho mais perto */
  for(const s of resto){ if(s.d < g1[0].d || s.d > g1[g1.length - 1].d) continue;
    let viz = g1[0]; for(const x of g1) if(Math.abs(x.d - s.d) < Math.abs(viz.d - s.d)) viz = x;
    const previsto = viz.Lu + lin.c[1]*(s.d - viz.d); s.Lu = previsto + volta(s.L - previsto); feito.push(s); }
  while(iD < dir.length || iE < esq.length){
    /* o próximo é o mais perto da época, de um lado ou do outro */
    const pD = iD < dir.length ? dir[iD] : null, pE = iE < esq.length ? esq[iE] : null;
    const vaiD = pD && (!pE || Math.abs(pD.d) <= Math.abs(pE.d));
    const s = vaiD ? pD : pE, viz = vaiD ? uD : uE;
    const previsto = mod1(s) + (viz.Lu - mod1(viz));
    s.Lu = previsto + volta(s.L - previsto);
    if(vaiD){ uD = s; iD++; } else { uE = s; iE++; }
    feito.push(s);
    if(++desde >= 12){ desde = 0; lin = mmq(feito.map(x=>[1, x.d]), feito.map(x=>x.Lu), feito.map(x=>x.peso)); }
  }
  /* 2 · a longitude média: reta, mais os termos longos achados no que sobra (busca de períodos de 0,7 a 250 anos) */
  const ds = todos.map(s=>s.d), ys = todos.map(s=>s.Lu), ws = todos.map(s=>s.peso);
  const termos = [];   /* períodos em dias */
  const linhasDe = (per, extra)=>todos.map(s=>{ const l = [1, s.d]; for(const P of per.concat(extra || [])){ l.push(Math.sin(2*Math.PI*s.d/P), Math.cos(2*Math.PI*s.d/P)); } return l; });
  let atual = mmq(linhasDe(termos), ys, ws);
  const span = (ds[ds.length - 1] - ds[0]);
  for(let nt = 0; nt < 5; nt++){
    let bp = 0, br = atual.rms;
    for(let k = 0; k < 420; k++){ const P = 0.7*365.25*Math.pow(250/0.7, k/419); if(P > span*3.2) break; const f = mmq(linhasDe(termos, [P]), ys, ws); if(f.rms < br){ br = f.rms; bp = P; } }
    if(!bp) break;
    /* afina o período */
    let lo = bp/1.016, hi = bp*1.016; const f = P=>mmq(linhasDe(termos, [P]), ys, ws).rms, g = 0.6180339887;
    let x1 = hi - g*(hi - lo), x2 = lo + g*(hi - lo), f1 = f(x1), f2 = f(x2);
    for(let k = 0; k < 24; k++){ if(f1 < f2){ hi = x2; x2 = x1; f2 = f1; x1 = hi - g*(hi - lo); f1 = f(x1); } else { lo = x1; x1 = x2; f1 = f2; x2 = lo + g*(hi - lo); f2 = f(x2); } }
    const P = (lo + hi)/2, novo = mmq(linhasDe(termos, [P]), ys, ws), c = novo.c, amp = Math.hypot(c[c.length - 2], c[c.length - 1]);
    if(amp < 0.25 || novo.rms > atual.rms*0.93) break;
    termos.push(P); atual = novo;
  }
  const el = {L:atual.c[0], n:atual.c[1], t:[], e:[], q:[], r:0};
  termos.forEach((P, k)=>{ const s = atual.c[2 + 2*k], c = atual.c[3 + 2*k]; el.t.push(Math.hypot(s, c), P, Math.atan2(c, s)/D2R); });
  /* 3 · o plano: a ponta da normal (x, y) como soma de termos que giram */
  const faixa = Math.max(0.03, 0.012*el.n);
  const nz = todos.reduce((a, s)=>a + s.n[2], 0)/todos.length; el.r = nz < 0 ? 1 : 0;
  el.q = giros(ds, todos.map(s=>s.n[0]), todos.map(s=>s.n[1]), faixa, 0.0009);
  /* 4 · a excentricidade: tira antes o termo de curto período do achatamento (gira com a própria lua) */
  { let ex = todos.map(s=>s.e*Math.cos(s.peri*D2R)), ey = todos.map(s=>s.e*Math.sin(s.peri*D2R));
    let sx = 0, sy = 0; todos.forEach((s, i)=>{ const g = s.Lu*D2R, c = Math.cos(g), sn = Math.sin(g); sx += ex[i]*c + ey[i]*sn; sy += ey[i]*c - ex[i]*sn; }); sx /= todos.length; sy /= todos.length;
    todos.forEach((s, i)=>{ const g = s.Lu*D2R, c = Math.cos(g), sn = Math.sin(g); ex[i] -= sx*c - sy*sn; ey[i] -= sx*sn + sy*c; });
    el.j2 = Math.hypot(sx, sy);
    el.e = giros(ds, ex, ey, faixa, 0.0012); }
  /* 5 · o semi-eixo: a média da distância (perto do planeta o osculador é enganado pelo achatamento) */
  { const g3 = todos.filter(s=>s.grupo === 3); let em = 0; for(let k = 0; k < el.e.length; k += 3) em = Math.max(em, el.e[k]);
    const e2m = el.e.reduce((a, x, k)=>k % 3 === 0 ? a + x*x : a, 0);
    el.a = em > 0.05 ? g3.reduce((a, s)=>a + s.a, 0)/g3.length : g3.reduce((a, s)=>a + s.R, 0)/g3.length/(1 + e2m/2); }
  /* 6 · a conferência: o erro em graus (visto do centro) e na distância, dentro e FORA do ajuste */
  const erro = (lista)=>{ let s2 = 0, mx = 0, sr = 0; for(const s of lista){ const p = posModelo(el, s.d), c = Math.max(-1, Math.min(1, pto(uni(p), uni(s.r)))), a = Math.acos(c)/D2R; s2 += a*a; mx = Math.max(mx, a); sr += Math.abs(mod(p)/mod(s.r) - 1); } return {rms:Math.sqrt(s2/lista.length), max:mx, raio:sr/lista.length*100, n:lista.length}; };
  const dentro = erro(todos.filter(s=>s.grupo === 3));
  const vf = await vetores(m, fora), lf = []; fora.forEach((j, i)=>{ if(vf[i]) lf.push({d:j - JD_EP, r:noQuadro(B, vf[i].slice(0, 3))}); });
  const foraE = erro(lf);
  el.de = +(2000 + (jA - 2451544.5)/365.25).toFixed(1); el.ate = +(2000 + (jB - 2451544.5)/365.25).toFixed(1);
  return {m, el, dentro, fora:foraE, rmsL:atual.rms};
}
const f = (x, n)=>+x.toFixed(n);
function escreve(R){
  const {m, el} = R, t = [], e = [], q = [];
  for(let k = 0; k < el.t.length; k += 3) t.push(f(el.t[k], 4), f(el.t[k + 1], 2), f(el.t[k + 2], 2));
  for(let k = 0; k < el.e.length; k += 3) e.push(f(el.e[k], 5), f(el.e[k + 1], 3), f(el.e[k + 2], 8));
  for(let k = 0; k < el.q.length; k += 3) q.push(f(el.q[k], 5), f(el.q[k + 1], 3), f(el.q[k + 2], 8));
  return m.id + ':{p:' + JSON.stringify(m.dono) + ', f:' + m.f + (el.r ? ', r:1' : '') + (m.bari ? ', b:1' : '') + ', a:' + f(el.a, el.a < 100000 ? 1 : 0) + ', n:' + f(el.n, 9) + ', L:' + f(((el.L % 360) + 360) % 360, 4)
    + ', e:' + JSON.stringify(e) + ', q:' + JSON.stringify(q) + ', t:' + JSON.stringify(t) + '}';
}
/* cola a tabela no index.html, entre as marcas LUAS_EL:ini e LUAS_EL:fim */
function cola(){
  const T = require('./luas_el.js'), arq = path.join(__dirname, '..', 'index.html'), h = fs.readFileSync(arq, 'utf8');
  const a = h.indexOf('/*LUAS_EL:ini*/'), b = h.indexOf('/*LUAS_EL:fim*/');
  if(a < 0 || b < 0) throw new Error('marcas LUAS_EL não achadas no index.html');
  const fonte = fs.readFileSync(path.join(__dirname, 'luas_el.js'), 'utf8'), dia = (fonte.match(/em (\d{4}-\d\d-\d\d)/) || [0, '?'])[1];
  const corpo = fonte.slice(fonte.indexOf('module.exports = {') + 18, fonte.lastIndexOf('};')).trim();
  fs.writeFileSync(arq, h.slice(0, a) + '/*LUAS_EL:ini*/\n/* gerado por tools/luas.js em ' + dia + ' sobre o JPL Horizons · ' + Object.keys(T).length + ' luas · não editar à mão */\nconst LUAS_EL = {\n  ' + corpo + '\n};\n' + h.slice(b));
  console.log('index.html: LUAS_EL com ' + Object.keys(T).length + ' luas');
}
(async()=>{
  if(process.argv[2] === '--cola'){ cola(); return; }
  const pedido = process.argv.slice(2), lista = pedido.length ? LUAS.filter(m=>pedido.includes(m.id)) : LUAS;
  const saida = [], ref = {datas:[2451545.0, 2461401.5, 2466154.5], luas:{}};
  console.log('lua          a km      e       incl   termos  | dentro do ajuste: rms  max | fora: rms  max  raio% | J2');
  for(const m of lista){
    let R; try{ R = await ajusta(m); }catch(err){ console.log(m.id.padEnd(10) + ' FALHA: ' + err.message); continue; }
    const el = R.el, em = el.e.length ? el.e[0] : 0, qm = Math.min(1, Math.hypot(...[0, 1].map(k=>el.q.reduce((a, x, i)=>i % 3 === 0 ? a + x*(k ? Math.sin(el.q[i + 1]*D2R) : Math.cos(el.q[i + 1]*D2R)) : a, 0))));
    console.log(m.id.padEnd(10) + String(Math.round(el.a)).padStart(9) + em.toFixed(4).padStart(8) + ((el.r ? 180 - Math.asin(qm)/D2R : Math.asin(qm)/D2R).toFixed(2)).padStart(8) + ('  L' + el.t.length/3 + ' e' + el.e.length/3 + ' q' + el.q.length/3).padEnd(12)
      + ' | ' + R.dentro.rms.toFixed(2).padStart(6) + R.dentro.max.toFixed(2).padStart(7) + ' | ' + R.fora.rms.toFixed(2).padStart(6) + R.fora.max.toFixed(2).padStart(7) + R.fora.raio.toFixed(2).padStart(6) + ' | ' + (el.j2 || 0).toFixed(4) + '  ' + el.de + '-' + el.ate
      + (el.t.length ? '  termos: ' + Array.from({length:el.t.length/3}, (_, k)=>el.t[k*3].toFixed(2) + '° em ' + (el.t[k*3 + 1]/365.25).toFixed(2) + ' a').join(', ') : ''));
    saida.push(escreve(R));
    /* a referência das sondas: o vetor do JPL visto do CENTRO DO DONO em três datas fixas (km, eclíptica J2000) */
    const centroDono = CENTRO[m.dono], vr = await vetores(m, ref.datas, centroDono);
    ref.luas[m.id] = vr.map(v=>v ? v.slice(0, 3).map(x=>Math.round(x)) : null);
  }
  console.log('\n' + pedidos + ' pedidos ao Horizons');
  if(pedido.length){ console.log('\n' + saida.join(',\n')); return; }
  const dia = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(__dirname, 'luas_el.js'), '/* os elementos médios das luas · ajustados sobre o JPL Horizons por tools/luas.js em ' + dia + ' · não editar à mão: a tabela é colada no index.html (LUAS_EL) */\nmodule.exports = {\n  ' + saida.join(',\n  ') + '\n};\n');
  fs.writeFileSync(path.join(__dirname, 'regr', 'luas_ref.json'), JSON.stringify(ref));
  console.log('tools/luas_el.js e tools/regr/luas_ref.json gravados');
  cola();
})().catch(e=>{ console.error('FALHA: ' + e.stack); process.exit(1); });
