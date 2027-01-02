/* AS DESCIDAS EM OUTROS MUNDOS (r365): monta descida/<id>.js, um arquivo por sonda, baixado só quando a descida abre.
   Uso: node tools/descidas.js [huygens perseverance venera13 galileo]   (os crus ficam em _gaia/descidas, fora do git)
   HUYGENS (Titã, 14 JAN 2005): a posição segundo a segundo reconstruída pelo grupo de trajetória (PDS HPDTWG_0001), a temperatura e a pressão
   medidas pelo HASI (HPHASI_0001) e os mosaicos do chão feitos por Erich Karkoschka com as fotos da própria descida (HPDISR_0001), de 60, 15, 4 e 1 m por ponto.
   PERSEVERANCE (Marte, 18 FEV 2021): a entrada é a trajetória do JPL Horizons (-168), segundo a segundo, até o paraquedas; dali ao chão a conta é
   nossa, presa aos números publicados pela NASA (paraquedas aos 11 km e 1.512 km/h; a tampa de trás a 2,1 km; o guindaste a 20 m e 2,7 km/h; o pouso
   às 20:43:49 UTC). O chão: Viking (Trek), o mosaico CTX de 6 m e o HiRISE de 25 cm que a própria nave usou para escolher o lugar (USGS).
   VENERA 13 (Vênus, 1 MAR 1982): não há trajetória publicada. A atmosfera é a de referência (VIRA, Seiff et al. 1985); a entrada é uma esfera de
   1.643 kg e 2,4 m; o paraquedas vai de 62 a 47 km; dali ela cai solta, freada só pelo ar, e chega a 7,5 m/s. O chão é o radar da Magellan (USGS).
   GALILEO (Júpiter, 7 DEZ 1995): as tabelas do ASI (PDS GP_0001): a entrada medida pelos acelerômetros e a descida medida pelos sensores. Não há chão */
const fs = require('fs'), path = require('path'), cp = require('child_process'), tif = require('./geotif');
const RAIZ = path.join(__dirname, '..'), CRU = path.join(RAIZ, '_gaia', 'descidas'), SAI = path.join(RAIZ, 'descida'), D2R = Math.PI/180, UTC = s=>Date.parse(s)/1000;
fs.mkdirSync(CRU, {recursive:true}); fs.mkdirSync(SAI, {recursive:true}); fs.mkdirSync(path.join(CRU, 'mos'), {recursive:true});
const PDS = 'https://atmos.nmsu.edu/PDS/data/', S3 = 'https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/';
function baixa(url, nome){ const f = path.join(CRU, nome); if(!fs.existsSync(f)) cp.execFileSync('curl', ['-s', '-f', '-L', '-A', 'curl', '--max-time', '180', '-o', f, url]); return f; }
const linhas = f=>fs.readFileSync(f, 'utf8').split(/\r?\n/).filter(l=>/^[\s\d-]/.test(l) && l.trim()).map(l=>l.trim().split(/[;\s]+/));
const interp = (T, x, k)=>{ let a = 0, b = T.length - 1; const cresce = T[b][0] > T[0][0]; while(b - a > 1){ const m = (a + b) >> 1; if((T[m][0] > x) === cresce) b = m; else a = m; } const u = Math.max(0, Math.min(1, (x - T[a][0])/(T[b][0] - T[a][0] || 1))), p = T[a][k], q = T[b][k]; return p + (q - p)*u; };
/* guarda só as linhas que fazem falta: entre duas guardadas, a reta erra menos que a folga */
function magra(L){ const ok = (i, j)=>{ for(let k = i + 1; k < j; k += Math.max(1, (j - i) >> 5)){ const u = (L[k][0] - L[i][0])/(L[j][0] - L[i][0]), m = c=>L[i][c] + (L[j][c] - L[i][c])*u; if(Math.abs(m(1) - L[k][1]) > 0.004*L[k][1] + 0.002 || Math.abs(m(2) - L[k][2]) > 0.05 + 0.002*Math.abs(L[k][2]) || Math.abs(m(3) - L[k][3]) > 0.05 + 0.002*Math.abs(L[k][3]) || Math.abs(m(4) - L[k][4]) > 0.02*L[k][4] + 0.05 || Math.abs(m(5) - L[k][5]) > 0.6 || Math.abs(Math.log(m(6)/L[k][6])) > 0.02) return false; } return true; };
  const S = [L[0]]; let i = 0; while(i < L.length - 1){ let p = 1; while(i + p*2 < L.length && ok(i, i + p*2)) p *= 2; let j = Math.min(L.length - 1, i + p), t = Math.min(L.length - 1, i + p*2); while(t - j > 1){ const m = (j + t) >> 1; if(ok(i, m)) j = m; else t = m; } S.push(L[j]); i = j; } return S; }
const sig = (v, n)=>+(+v).toPrecision(n);
/* um quadrado de 1024 pontos em JPEG cinza, e o que ele cobre em km */
function jpeg(px, n, q){ const b = Buffer.alloc(n*n); for(let i = 0; i < n*n; i++) b[i] = Math.max(0, Math.min(255, Math.round(px[i]))); const r = cp.execFileSync('ffmpeg', ['-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'gray', '-s', n + 'x' + n, '-i', '-', '-frames:v', '1', '-q:v', String(q), '-f', 'mjpeg', '-'], {input:b, maxBuffer:1 << 26}); return 'data:image/jpeg;base64,' + r.toString('base64'); }
function cinza(f, w, h, filtro){ return cp.execFileSync('ffmpeg', ['-loglevel', 'error', '-i', f].concat(filtro ? ['-vf', filtro] : []).concat(['-f', 'rawvideo', '-pix_fmt', w ? 'gray' : 'gray16le', '-']), {maxBuffer:1 << 28}); }
/* iguala o nível fino ao pedaço do nível largo que ele cobre (média e contraste), para não haver degrau na emenda */
function casa(fino, kf, largo, kl, n, peso){ const m = (A, t)=>{ let s = 0, q = 0, c = 0; for(let y = 0; y < n; y += 3) for(let x = 0; x < n; x += 3){ if(!t(x, y)) continue; const v = A[y*n + x]; s += v; q += v*v; c++; } return [s/c, Math.sqrt(Math.max(1e-6, q/c - s*s/c/c))]; };
  const r = kf/kl/2, a = m(fino, ()=>true), b = m(largo, (x, y)=>Math.abs(x/n - 0.5) < r && Math.abs(y/n - 0.5) < r), g = Math.pow(b[1]/a[1], peso); for(let i = 0; i < n*n; i++) fino[i] = b[0] + (fino[i] - a[0])*g; return fino; }
const grava = (id, o)=>{ const f = path.join(SAI, id + '.js'), s = '/* gerado por tools/descidas.js: não editar à mão */\nwindow.DESCIDA_' + id.toUpperCase() + ' = ' + JSON.stringify(o) + ';\n'; fs.writeFileSync(f, s); console.log(id + ' · ' + o.tab.length + ' linhas · ' + (o.img || []).map(i=>i.k + ' km ' + Math.round(i.d.length*0.75/1024) + ' KB').join(', ') + ' · ' + Math.round(s.length/1024) + ' KB no total'); };

async function huygens(){
  const P = linhas(baixa(PDS + 'hpdtwg_0001/DATA/HUY_DTWG_DESCENT_POS.TAB', 'HUY_DTWG_DESCENT_POS.TAB')), E = linhas(baixa(PDS + 'hpdtwg_0001/DATA/HUY_DTWG_ENTRY.TAB', 'HUY_DTWG_ENTRY.TAB')), V = linhas(baixa(PDS + 'hpdtwg_0001/DATA/HUY_DTWG_DESCENT_VEL.TAB', 'HUY_DTWG_DESCENT_VEL.TAB'));
  const A = linhas(baixa(PDS + 'hphasi_0001/DATA/PROFILES/HASI_L4_ATMO_PROFILE_DESCEN.TAB', 'HASI_L4_ATMO_PROFILE_DESCEN.TAB')).map(l=>[+l[1]/1000, +l[3], +l[2]/100]), B = linhas(baixa(PDS + 'hphasi_0001/DATA/PROFILES/HASI_L4_ATMO_PROFILE_ENTRY.TAB', 'HASI_L4_ATMO_PROFILE_ENTRY.TAB')).map(l=>[+l[1]/1000, +l[3], +l[2]/100]).filter(l=>l[0] > A[0][0] + 1 && l[2] > 0 && l[1] > 0);
  const ar = B.concat(A).sort((a, b)=>b[0] - a[0]), la0 = -10.2507113, lw0 = 192.3246778, R = 2575, kE = R*D2R*Math.cos(la0*D2R), L = [];
  for(const l of E){ const s = +l[1]; if(s > 64) break; L.push([s, +l[3], (lw0 - +l[4])*kE, (+l[5] - la0)*R*D2R, +l[7]/1]); }
  P.forEach((l, i)=>{ if(i % 4 && i < P.length - 30) return; L.push([+l[1], +l[4], (lw0 - +l[5])*kE, (+l[6] - la0)*R*D2R, Math.abs(+V[i][5])]); });
  const lnP = ar.map(l=>[l[0], l[1], Math.log(l[2])]); for(const l of L) l.push(interp(lnP, l[1], 1), Math.exp(interp(lnP, l[1], 2)));
  const tab = magra(L).map(l=>[sig(l[0], 6), sig(l[1], 5), sig(l[2], 5), sig(l[3], 5), sig(l[4], 4), sig(l[5], 4), sig(l[6], 4)]), n = 1024, img = [];
  for(const m of [60, 15, 4, 1]){ const f = baixa(PDS + 'hpdisr_0001/EXTRAS/MOSAICS/MOSIACS_PNG/' + m + '.PNG', 'mos/' + m + '.PNG'), b = cinza(f), px = new Float32Array(n*n); let mx = 0; for(let y = 0; y < n; y++) for(let x = 0; x < n; x++){ const o = ((y + 800 - 512)*1250 + x + 625 - 512)*2; px[y*n + x] = b.readUInt16LE(o)/65535*255*1.35; mx = Math.max(mx, px[y*n + x]); } img.push({k:n*m/1000, d:jpeg(px, n, 5)}); }
  grava('huygens', {t0:UTC('2005-01-14T09:10:21Z'), R, lugar:[la0, 360 - lw0], tab, img});
}

function marteSitio(){ /* a trajetória do JPL no chão de Marte: altitude sobre o lugar do pouso, leste e norte dele */
  const f = path.join(CRU, 'm2020_v.txt'), H = "https://ssd.jpl.nasa.gov/api/horizons.api?format=text&COMMAND='Mars2020'&OBJ_DATA=NO&MAKE_EPHEM=YES&EPHEM_TYPE=VECTORS&CENTER='500@499'&REF_PLANE=FRAME&REF_SYSTEM=ICRF&START_TIME='2021-02-18%2020:32'&STOP_TIME='2021-02-18%2020:43'&STEP_SIZE='660'&VEC_TABLE=2&TIME_TYPE=UT&CSV_FORMAT=YES&OUT_UNITS=KM-S&TIME_DIGITS=SECONDS"; baixa(H, 'm2020_v.txt');
  const a0 = 317.68143*D2R, d0 = 52.88650*D2R, X = [-Math.sin(a0), Math.cos(a0), 0], Z = [Math.cos(d0)*Math.cos(a0), Math.cos(d0)*Math.sin(a0), Math.sin(d0)], Y = [Z[1]*X[2] - Z[2]*X[1], Z[2]*X[0] - Z[0]*X[2], Z[0]*X[1] - Z[1]*X[0]], dot = (a, b)=>a[0]*b[0] + a[1]*b[1] + a[2]*b[2], w = 350.89198226*D2R/86400;
  return fs.readFileSync(f, 'utf8').split('$$SOE')[1].split('$$EOE')[0].trim().split('\n').map(l=>{ const c = l.split(','), t = (+c[0] - 2440587.5)*86400, r = c.slice(2, 5).map(Number), v = c.slice(5, 8).map(Number), d = t/86400 + 2440587.5 - 2451545 + 69.184/86400, R = Math.hypot(...r), W = (176.630 + 350.89198226*d) % 360, lon = ((Math.atan2(dot(r, Y), dot(r, X))/D2R - W) % 360 + 540) % 360 - 180, lat = Math.asin(dot(r, Z)/R)/D2R, u = [v[0] - w*(Z[1]*r[2] - Z[2]*r[1]), v[1] - w*(Z[2]*r[0] - Z[0]*r[2]), v[2] - w*(Z[0]*r[1] - Z[1]*r[0])], la = lat*D2R; return {t, lat, lon, h:R - 3396.19*3376.2/Math.hypot(3376.2*Math.cos(la), 3396.19*Math.sin(la)), v:Math.hypot(...u)*1000, vz:dot(u, r)/R*1000}; }); }
async function trek(lon, lat, km, n, L){ /* um quadrado de km em volta do lugar, do mosaico Viking colorido da NASA (Trek), em cinza */
  const g = 180/Math.pow(2, L), R = 3396.19, px = new Float32Array(n*n), T = {}, grau = km/(R*D2R), x0 = lon - grau/2/Math.cos(lat*D2R), y0 = lat + grau/2, pede = new Set(); for(let i = 0; i <= 8; i++) for(let j = 0; j <= 8; j++) pede.add(Math.floor((90 - (y0 - grau*j/8))/g) + '/' + Math.floor((x0 + grau/Math.cos(lat*D2R)*i/8 + 180)/g));
  for(const q of pede){ const f = baixa('https://trek.nasa.gov/tiles/Mars/EQ/Mars_Viking_MDIM21_ClrMosaic_global_232m/1.0.0/default/default028mm/' + L + '/' + q + '.jpg', 'trek_' + L + '_' + q.replace('/', '_') + '.jpg'); T[q] = cinza(f, 256, 256); }
  for(let y = 0; y < n; y++) for(let x = 0; x < n; x++){ const lo = x0 + grau/Math.cos(lat*D2R)*(x + 0.5)/n, la = y0 - grau*(y + 0.5)/n, fx = (lo + 180)/g, fy = (90 - la)/g, b = T[Math.floor(fy) + '/' + Math.floor(fx)]; px[y*n + x] = b ? b[Math.min(255, Math.floor((fy % 1)*256))*256 + Math.min(255, Math.floor((fx % 1)*256))] : 128; } return px; }
/* um quadrado de um GeoTIFF equirretangular enorme, lido aos pedaços: uma linha sim, outras não, na medida do tamanho pedido */
async function recorteGeo(url, R, lon, lat, km, n, vezes, arq){
  const cache = path.join(CRU, arq + '_' + km + '.bin'); if(fs.existsSync(cache)){ const b = fs.readFileSync(cache); return new Float32Array(b.buffer, b.byteOffset, n*n); }
  const f = await tif.abre(url), d = f.ifds[0], e = d.escala[0], cx = (R*1000*lon*D2R*(vezes || 1) - d.ponto[3])/e, cy = (d.ponto[4] - R*1000*lat*D2R)/e, w = km*1000/e, px = new Float32Array(n*n), W = Math.ceil(w*(vezes ? 1 : 1)), x0 = Math.round(cx - W/2), nl = Math.min(2, Math.max(1, Math.floor(w/n))); let feitas = 0;
  const linha = async y=>{ const ac = new Float64Array(n); for(let k = 0; k < nl; k++){ const Y = Math.round(cy - w/2 + (y + (k + 0.5)/nl)*w/n), r = await tif.recorta(f, d, x0, Y, W, 1), c = new Float64Array(n), q = new Float64Array(n); for(let x = 0; x < W; x++){ const i = Math.min(n - 1, Math.floor(x/W*n)); if(r[x] > 0){ c[i] += r[x]; q[i]++; } } for(let i = 0; i < n; i++) ac[i] += (q[i] ? c[i]/q[i] : 0)/nl; } for(let i = 0; i < n; i++) px[y*n + i] = ac[i]; if(++feitas % 256 === 0) console.log('   ' + arq + ' ' + km + ' km · ' + feitas); };
  let y = 0; await Promise.all(Array.from({length:36}, async ()=>{ while(y < n){ const k = y++; for(let t = 0; ; t++) try{ await linha(k); break; }catch(er){ if(t > 4) throw er; } } })); fs.writeFileSync(cache, Buffer.from(px.buffer)); return px;
}
async function perseverance(){
  const la0 = 18.4447, lo0 = 77.4508, R = 3390, pouso = UTC('2021-02-18T20:43:49Z'), M = marteSitio(), h0 = -2.57, ent = M.find(o=>o.h - h0 < 127.5), pq = M.find(o=>o.v < 420 && o.t > ent.t), L = [];   /* h0: o chão de Jezero, abaixo do nível de referência de Marte */
  const ultimo = M[M.length - 1], dLa = la0 - pq.lat, dLo = lo0 - pq.lon, kE = R*D2R*Math.cos(la0*D2R), kN = R*D2R;
  /* o paraquedas: o freio do ar com o paraquedas aberto, presos o fim (2,1 km, 90 m/s) e a hora do pouso */
  const H = pq.h - h0, ang = Math.asin(-pq.vz/pq.v); let t = 0, h = H*1000, vh = pq.v*Math.cos(ang), vz = pq.v*Math.sin(ang), x = 0; const rho = z=>0.0148*Math.exp(-z/10800), Q = []; const BC = 118/2/0.0148*0.0148/90/90*2*3.71/3.71;
  const k = 3.71/(rho(2100)*88*88); while(h > 2100 && t < 400){ const v = Math.hypot(vh, vz), a = k*rho(h)*v*Math.min(1, t/1.2); vh -= a*vh*0.1; vz += (3.71 - a*vz)*0.1; h -= vz*0.1; x += vh*0.1; t += 0.1; Q.push([t, h/1000, x/1000, Math.hypot(vh, vz)]); }
  const tB = t, vB = Q[Q.length - 1][3], tG = 2*(2100 - 20)/(vB + 0.75), fim = tB + tG + 20/0.75*0 + 15; console.log('   paraquedas ' + H.toFixed(2) + ' km · ' + (pq.v*3.6).toFixed(0) + ' km/h · E+' + (pq.t - ent.t) + ' s · tampa em +' + tB.toFixed(0) + ' s a ' + (vB*3.6).toFixed(0) + ' km/h · motores ' + tG.toFixed(0) + ' s · chão pela conta ' + (pq.t - ent.t + fim).toFixed(0) + ' s, de verdade ' + (pouso - ent.t) + ' s');
  const sobra = (pouso - pq.t - 15)/(tB + tG), xF = x/1000 + 0.3;
  const ar = [[0, 251, 7.35], [5, 238, 4.6], [10, 226, 2.87], [20, 206, 1.07], [30, 190, 0.36], [40, 176, 0.11], [50, 164, 0.033], [60, 154, 0.0092], [70, 146, 0.0024], [80, 141, 6e-4], [90, 138, 1.5e-4], [100, 136, 3.6e-5], [115, 134, 4.4e-6], [130, 140, 7e-7]].map(l=>[l[0], l[1], Math.log(l[2])]);   /* o ar é um modelo: 735 Pa no chão, medidos pela MEDA */
  const poe = (T, z, e, n, v)=>L.push([T, z, e, n, v, interp(ar, z, 1), Math.exp(interp(ar, z, 2))]);
  const az = Math.atan2((pq.lon - M[M.indexOf(pq) - 10].lon)*kE, (pq.lat - M[M.indexOf(pq) - 10].lat)*kN);
  for(const o of M) if(o.t >= ent.t && o.t <= pq.t) poe(o.t - ent.t, o.h - h0, (o.lon - pq.lon)*kE - xF*Math.sin(az), (o.lat - pq.lat)*kN - xF*Math.cos(az), o.v);
  for(let i = 9; i < Q.length; i += 10) poe(pq.t - ent.t + Q[i][0]*sobra, Q[i][1], (Q[i][2] - xF)*Math.sin(az), (Q[i][2] - xF)*Math.cos(az), Q[i][3]);
  for(let i = 1; i <= 40; i++){ const u = i/40, v = vB + (0.75 - vB)*u, z = 2100 - (vB*u + (0.75 - vB)*u*u/2)*tG; poe(pq.t - ent.t + (tB + tG*u)*sobra, Math.max(20, z)/1000, -0.3*(1 - u)*(1 - u)*Math.sin(az), -0.3*(1 - u)*(1 - u)*Math.cos(az), v); }
  const T1 = L[L.length - 1][0]; for(let i = 1; i <= 15; i++) poe(T1 + i, Math.max(0, 0.02*(1 - i/15)), 0, 0, 0.75*(i < 15 ? 1 : 0) + (i < 15 ? 0.6 : 0)); L[L.length - 1][4] = 0.75;
  const n = 1024, img = [], KM = [1600, 200, 28, 6, 1.2, 0.3], px = []; px.push(await trek(lo0, la0, 1600, n, 5)); px.push(await trek(lo0, la0, 200, n, 7));
  { const f = baixa(S3 + 'mars2020_trn/CTX/JEZ_ctx_B_soc_008_orthoMosaic_6m_Eqc_latTs0_lon0.tif', 'jez_ctx.tif'), W = 5322, HH = 5040, b = fs.readFileSync(f), cx = (3396190*lo0*D2R - 4573663.250853)/6, cy = (1109693.140188 - 3396190*la0*D2R)/6, c = Math.cos(la0*D2R), p = new Float32Array(n*n), T = await ctxPos(f); for(let y = 0; y < n; y++) for(let x = 0; x < n; x++){ let s = 0, q = 0; for(let j = 0; j < 4; j++) for(let i = 0; i < 4; i++){ const X = Math.round(cx + ((x + i/4)/n - 0.5)*28000/6/c), Y = Math.round(cy + ((y + j/4)/n - 0.5)*28000/6); if(X >= 0 && X < W && Y >= 0 && Y < HH){ const v = b[T[Y] + X]; if(v){ s += v; q++; } } } p[y*n + x] = q ? s/q : NaN; }
    let m = 0, q = 0; for(const v of p) if(v === v){ m += v; q++; } for(let i = 0; i < n*n; i++) if(p[i] !== p[i]) p[i] = m/q; px.push(p); }
  for(const km of [6, 1.2, 0.3]) px.push(await recorteGeo(S3 + 'mars2020_trn/HiRISE/JEZ_hirise_soc_006_orthoMosaic_25cm_Eqc_latTs0_lon0_first.tif', 3396.19, lo0, la0, km, n, 0, 'hirise'));
  for(let i = 1; i < px.length; i++) casa(px[i], KM[i], px[i - 1], KM[i - 1], n, i < 3 ? 0.35 : 0.5);
  KM.forEach((k, i)=>img.push({k, d:jpeg(px[i], n, i > 2 ? 9 : 7)}));
  grava('perseverance', {t0:ent.t, R, lugar:[la0, lo0], tab:magra(L).map(l=>[sig(l[0], 5), sig(l[1], 5), sig(l[2], 5), sig(l[3], 5), sig(l[4], 4), sig(l[5], 4), sig(l[6], 3)]), img});
}
async function ctxPos(f){ const b = fs.readFileSync(f), p = b.readUInt32LE(4), n = b.readUInt16LE(p); for(let i = 0; i < n; i++){ const o = p + 2 + i*12; if(b.readUInt16LE(o) === 273){ const c = b.readUInt32LE(o + 4), v = b.readUInt32LE(o + 8); return Array.from({length:c}, (_, k)=>b.readUInt32LE(v + k*4)); } } }

const VIRA = [[0, 735.3, 92.10], [5, 696.8, 66.65], [10, 658.2, 47.39], [15, 621.2, 33.04], [20, 580.7, 22.52], [25, 539.2, 14.93], [30, 496.9, 9.851], [35, 455.5, 5.917], [40, 417.6, 3.501], [45, 385.4, 1.979], [50, 350.5, 1.066], [55, 302.3, 0.5314], [60, 262.8, 0.2357], [65, 243.2, 0.09765], [70, 229.8, 0.03690], [75, 215.4, 0.01363], [80, 197.1, 0.004760], [85, 181, 0.001393], [90, 169.4, 3.736e-4], [95, 168.2, 1.016e-4], [100, 175.4, 2.660e-5], [110, 173, 2.4e-6], [125, 160, 5e-8]].map(l=>[l[0], l[1], Math.log(l[2])]);
async function venera13(){
  const la0 = -7.5, lo0 = 303, R = 6052, pouso = UTC('1982-03-01T03:57:21Z'), L = [], ALT = 0.55, T = h=>interp(VIRA, h + ALT, 1), P = h=>Math.exp(interp(VIRA, h + ALT, 2)), rho = h=>P(h)*101325*0.04345/(8.314*T(h)), g = 8.87;   /* 43,45 g por mol: 96,5 por cento de gás carbônico */
  /* a queda livre de 47 km ao chão, na velocidade em que o peso e o ar empatam; a constante sai dos 7,5 m/s do toque */
  const vt = h=>7.5*Math.sqrt(rho(0)/rho(h)); let cai = 0; for(let h = 0; h < 47; h += 0.01) cai += 10/vt(h); const paraq = 62*60 - cai; console.log('   da soltura ao chão ' + (cai/60).toFixed(1) + ' min · sobra para o paraquedas ' + (paraq/60).toFixed(1) + ' min (62 a 47 km)');
  /* a entrada: uma esfera de 1.643 kg e 2,4 m a 11,2 km/s, 20 graus abaixo do horizonte */
  let h = 125, v = 11200, a = 19*D2R, t = 0, x = 0; const beta = 1643/(1.0*Math.PI*1.44), E = []; while(h > 62.0 && t < 200){ const D = 0.5*rho(h)*v*v/beta; const dt = 0.05; v += (-D + g*Math.sin(a))*dt; a += (g/v - v/(R*1000 + h*1000))*Math.cos(a)*dt; h -= v*Math.sin(a)*dt/1000; x += v*Math.cos(a)*dt/1000; t += dt; E.push([t, h, x, v]); }
  const tE = t, xE = x; for(let i = 0; i < E.length; i += 10) L.push([E[i][0], E[i][1], E[i][2] - xE, 0, E[i][3]]);
  /* o paraquedas, de 62 a 47 km, com a velocidade que dá o tempo que sobra */
  let s = 0; for(let z = 47; z < 62; z += 0.01) s += 10*Math.sqrt(rho(z)/rho(47)); const v47 = s/paraq; t = tE; for(let z = 62; z > 47; z -= 0.05){ const u = Math.min(1, (62 - z)/0.3), vp = v47*Math.sqrt(rho(47)/rho(z)), vv = v + (vp - v)*u; t += 50/vv; if(Math.round(z*20) % 5 === 0) L.push([t, z, 0, 0, vv]); }
  for(let z = 47; z > 0; z -= 0.02){ const vv = z > 46.5 ? v47 + (vt(z) - v47)*(47 - z)/0.5 : vt(z); t += 20/vv; if(Math.round(z*50) % 10 === 0 || z < 0.3) L.push([t, z, 0, 0, vv]); } L.push([t, 0, 0, 0, 7.5]);
  for(const l of L) l.push(T(l[1]), P(l[1])*1013.25);
  const n = 1024, img = []; const px = []; for(const km of [1000, 250, 75]) px.push(await recorteGeo(S3 + 'Venus_Magellan_LeftLook_mosaic_global_75m.tif', 6051, lo0 - 360, la0, km, n, 0, 'magellan'));
  const KM = [1000, 250, 75]; for(let i = 0; i < 3; i++){ let m = 0, q = 0; for(const u of px[i]) if(u > 0){ m += u; q++; } m /= q; for(let k = 0; k < n*n; k++) if(!(px[i][k] > 0)) px[i][k] = m; if(i) casa(px[i], KM[i], px[i - 1], KM[i - 1], n, 0.6); img.push({k:KM[i], d:jpeg(px[i], n, 8)}); }
  grava('venera13', {t0:pouso - t, R, lugar:[la0, lo0], tab:magra(L).map(l=>[sig(l[0], 6), sig(l[1], 5), sig(l[2], 4), 0, sig(l[4], 4), sig(l[5], 4), sig(l[6], 4)]), img});
}
async function galileo(){
  const A = PDS + 'gp_0001/data/asi/', U = linhas(baixa(A + 'upperatm.tab', 'upperatm.tab')), B = linhas(baixa(A + 'descent.tab', 'descent.tab')), L = [];
  /* o zero da entrada (450 km acima de 1 bar) foi às 22:04:44 UTC de 7 DEZ 1995; os tempos da descida contam do primeiro quadro dos dados */
  const ze = U.find(l=>+l[1] <= 450), t45 = +ze[0]; for(let i = 0; i < U.length; i++){ const l = U[i], h = +l[1]; if(h > 460) continue; L.push([+l[0] - t45, h, 0, 0, +l[8]*1000, +l[3], +l[2]]); }
  const ult = L[L.length - 1], off = ult[0] + (ult[1] - +B[0][1])*1000/110 - +B[0][0]; B.forEach((l, i)=>{ const j = Math.min(B.length - 1, i + 6), k = Math.max(0, i - 6), v = Math.abs((+B[j][1] - +B[k][1])*1000/(+B[j][0] - +B[k][0])); L.push([+l[0] + off, +l[1], 0, 0, v, +l[3], +l[2]*1000]); });
  console.log('   a descida começa ' + (+B[0][0] + off).toFixed(0) + ' s depois dos 450 km e termina aos ' + ((+B[B.length - 1][0] + off)/60).toFixed(1) + ' min');
  const z = 140; grava('galileo', {t0:UTC('1995-12-07T22:04:44Z'), R:71492, lugar:[6.53, -4.94], zero:1, tab:magra(L.map(l=>[l[0], l[1] + z, l[2], l[3], l[4], l[5], l[6]])).map(l=>[sig(l[0], 5), sig(l[1] - z, 5), 0, 0, sig(l[4], 4), sig(l[5], 4), sig(l[6], 4)]), img:[]});
}
const TODAS = {huygens, perseverance, venera13, galileo};
(async ()=>{ const q = process.argv.slice(2).filter(x=>TODAS[x]); for(const id of q.length ? q : Object.keys(TODAS)){ console.log(id); await TODAS[id](); } })().catch(e=>{ console.error(e); process.exit(1); }).then(()=>process.exit(0));
