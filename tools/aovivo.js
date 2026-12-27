/* O APP CONTRA A NASA, AGORA (r325). Abre o mapa 1:1 no relógio de verdade (tools/sonda_aovivo.js), lê onde o app
   põe cada coisa neste minuto e compara com fontes de fora, pedidas na mesma hora:
     · JPL Horizons (ssd.jpl.nasa.gov): posição heliocêntrica dos planetas, de Plutão, Ceres, Vesta e Apophis, das
       sondas (Voyager 1 e 2, Pioneer 10, New Horizons, JUICE, Europa Clipper, Lucy, Parker) e dos cometas; a Lua
       vista do centro da Terra (distância e fração iluminada); o Sol, a Lua e os cinco planetas no céu de São Paulo
       (azimute e altura); a ascensão reta do Sol (de onde sai o ponto subsolar);
     · wheretheiss.at: latitude, longitude e altitude da ISS no mesmo segundo;
     · USGS, SWPC e Launch Library: os mesmos números que as camadas ao vivo devem ter lido.
   Nasceu do pedido dele de 26 DEZ 2026: 'verifique se ainda tá em tempo real funcionando, olhando outros sites
   como nasa'. O que ele compara é o APP (o que vai para a tela), não as fórmulas soltas.
   Uso: node tools/aovivo.js            (uns 90 s; sai com código 1 se algo passar da tolerância)
        AOVIVO_JSON=arquivo.json        guarda a leitura crua do app                                         */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const RAIZ = path.join(__dirname, '..');
const dorme = ms=>new Promise(r=>setTimeout(r, ms));
const G = Math.PI/180;
async function horizons(par){
  const p = new URLSearchParams(); p.set('format', 'text');
  for(const [k, v] of Object.entries(par)) p.set(k, "'" + v + "'");
  for(let i = 0; i < 4; i++){
    await dorme(650);
    try{ const r = await fetch('https://ssd.jpl.nasa.gov/api/horizons.api?' + p.toString()); const t = await r.text(); if(r.status === 503 || r.status === 429){ await dorme(4000); continue; } return t; }catch(e){ await dorme(2500); }
  }
  return '';
}
const iso = ms=>new Date(ms).toISOString().slice(0, 16).replace('T', ' ');
/* a primeira linha de dados de uma tabela do Horizons em CSV */
function linha(t){ const a = t.indexOf('$$SOE'), b = t.indexOf('$$EOE'); if(a < 0 || b < 0) return null; return t.slice(a + 5, b).trim().split('\n')[0].split(',').map(x=>x.trim()); }
async function vetor(cmd, ms, centro){
  const t = await horizons({COMMAND:cmd, EPHEM_TYPE:'VECTORS', CENTER:centro || '500@10', REF_PLANE:'ECLIPTIC', REF_SYSTEM:'ICRF', TIME_TYPE:'UT', TLIST_TYPE:'JD', TLIST:(ms/86400000 + 2440587.5).toFixed(6), VEC_TABLE:'1', OUT_UNITS:'AU-D', CSV_FORMAT:'YES'});   /* r330 · o instante exato em UTC: o padrão (TDB, no minuto cheio) atrasava até dois minutos, e Fobos anda um grau nesse tempo */
  const l = linha(t); if(!l) return null; return [+l[2], +l[3], +l[4]];
}
async function observador(cmd, ms, centro, extra, quant){
  const t = await horizons(Object.assign({COMMAND:cmd, EPHEM_TYPE:'OBSERVER', CENTER:centro, START_TIME:iso(ms), STOP_TIME:iso(ms + 60000), STEP_SIZE:'1m', QUANTITIES:quant, CSV_FORMAT:'YES', ANG_FORMAT:'DEG', APPARENT:'AIRLESS'}, extra || {}));
  return linha(t);
}
function rodaSonda(){
  return new Promise(ok=>{
    const p = cp.spawn(process.execPath, [path.join(__dirname, 'sonda.js'), 'sistema=sol&escala=real', path.join(__dirname, 'sonda_aovivo.js'), 'pt-BR', '150'], {cwd:RAIZ});
    let s = ''; p.stdout.on('data', d=>s += d); p.stderr.on('data', d=>s += d);
    p.on('close', ()=>{ const i = s.indexOf('AOVIVO '); if(i < 0) return ok({falha:s.slice(0, 400)}); const j = s.lastIndexOf('}'); try{ ok(JSON.parse(s.slice(i + 7, j + 1))); }catch(e){ ok({falha:'JSON: ' + e.message + ' · ' + s.slice(0, 300)}); } });
  });
}
const lonLat = v=>{ const r = Math.hypot(v[0], v[1], v[2]); return {r, lon:(Math.atan2(v[1], v[0])/G + 360) % 360, lat:Math.asin(v[2]/r)/G}; };
const sep = (a, b)=>{ const ra = Math.hypot(...a), rb = Math.hypot(...b); return Math.acos(Math.max(-1, Math.min(1, (a[0]*b[0] + a[1]*b[1] + a[2]*b[2])/(ra*rb))))/G; };
const difAng = (a, b)=>{ let d = ((a - b + 540) % 360) - 180; return d; };
const linhas = []; let falhas = 0, avisos = 0;
function reg(grupo, nome, app, ref, erro, tol, unid, obs){
  const ruim = !(Math.abs(erro) <= tol);
  if(ruim) falhas++;
  linhas.push({grupo, nome, app, ref, erro, tol, unid, ruim, obs:obs || ''});
}
(async ()=>{
  console.log('abrindo o app no relógio de verdade...');
  const A = await rodaSonda();
  if(A.falha){ console.log('A SONDA FALHOU: ' + A.falha); process.exit(1); }
  if(process.env.AOVIVO_JSON) fs.writeFileSync(process.env.AOVIVO_JSON, JSON.stringify(A, null, 1));
  const T = A.t;
  console.log('app ' + A.build + ' · instante lido: ' + new Date(T).toISOString() + ' · relógio do app ' + (Math.abs(A.relogioAtrasoMs) < 3000 ? 'AO VIVO (atraso ' + A.relogioAtrasoMs + ' ms)' : 'FORA DO AGORA por ' + Math.round(A.relogioAtrasoMs/1000) + ' s') + ' · erros de console: ' + (A.erros || []).length);
  if(Math.abs(A.relogioAtrasoMs) > 5000) falhas++;
  /* 1 · posições heliocêntricas */
  const CORPOS = [['mercurio', '199', 'Mercúrio', 1.0], ['venus', '299', 'Vênus', 1.0], ['terra', '399', 'Terra', 1.0], ['marte', '499', 'Marte', 1.0], ['jupiter', '599', 'Júpiter', 1.0], ['saturno', '699', 'Saturno', 1.0],
    ['urano', '799', 'Urano', 1.0], ['netuno', '899', 'Netuno', 1.0], ['plutao', '999', 'Plutão', 2.0], ['ceres', '1;', 'Ceres', 1.5], ['vesta', '4;', 'Vesta', 1.5], ['apophis', '99942;', 'Apophis', 2.5],
    ['voyager1', '-31', 'Voyager 1', 1.0], ['voyager2', '-32', 'Voyager 2', 1.0], ['pioneer10', '-23', 'Pioneer 10', 1.0], ['newhorizons', '-98', 'New Horizons', 1.0],
    ['juice', '-28', 'JUICE', 1.5], ['clipper', '-159', 'Europa Clipper', 1.5], ['lucy', '-49', 'Lucy', 1.5], ['parker', '-96', 'Parker', 4.0],
    ['halley', 'DES=1P;CAP;', 'Halley', 2.0], ['encke', 'DES=2P;CAP;', 'Encke', 3.0], ['p67', 'DES=67P;CAP;', '67P', 3.0], ['swift', 'DES=109P;CAP;', 'Swift-Tuttle', 2.0], ['atlas3i', 'DES=C/2025 N1;', '3I/ATLAS', 2.0], ['tsuchinshan', 'DES=C/2023 A3;', 'Tsuchinshan', 2.0]];
  console.log('perguntando ao JPL Horizons (' + (CORPOS.length + 10) + ' pedidos)...');
  for(const [id, cmd, nome, tol] of CORPOS){
    const a = A.pos[id]; if(!a){ linhas.push({grupo:'POSIÇÃO NO SISTEMA', nome, app:'não está na cena', ref:'', erro:NaN, tol, unid:'', ruim:true}); falhas++; continue; }
    const h = await vetor(cmd, T); if(!h){ linhas.push({grupo:'POSIÇÃO NO SISTEMA', nome, app:'', ref:'o Horizons não respondeu', erro:NaN, tol, unid:'', ruim:false, obs:'sem referência'}); avisos++; continue; }
    const pa = lonLat(a), ph = lonLat(h), ang = sep(a, h), dr = (pa.r - ph.r)/ph.r*100;
    reg('POSIÇÃO NO SISTEMA (vista do Sol)', nome, pa.r.toFixed(pa.r < 10 ? 3 : 1) + ' UA · long ' + pa.lon.toFixed(1) + '°', ph.r.toFixed(ph.r < 10 ? 3 : 1) + ' UA · long ' + ph.lon.toFixed(1) + '°', ang, tol, '° de desvio', 'distância ' + (dr >= 0 ? '+' : '') + dr.toFixed(1) + '%');
    if(Math.abs(dr) > (id === 'parker' ? 12 : 3)){ falhas++; linhas[linhas.length - 1].ruim = true; }
  }
  /* 2 · a Lua vista do centro da Terra */
  if(A.pos.lua && A.pos.terra){
    const g = A.pos.lua.map((x, i)=>x - A.pos.terra[i]), hg = await vetor('301', T, '500@399');
    if(hg){ const km = Math.hypot(...g)*149597870.7, kmh = Math.hypot(...hg)*149597870.7;
      reg('A LUA', 'direção vista da Terra', lonLat(g).lon.toFixed(1) + '° de longitude', lonLat(hg).lon.toFixed(1) + '°', sep(g, hg), 2.0, '° de desvio');
      reg('A LUA', 'distância', Math.round(km).toLocaleString('pt-BR') + ' km', Math.round(kmh).toLocaleString('pt-BR') + ' km', (km - kmh)/kmh*100, 1, '%'); }
  }
  /* 2b · r330 · as outras luas vistas do centro do dono (o modelo ajustado sobre o JPL, conferido contra o JPL de agora) */
  for(const [id, cmd, dono, centro, nome, tol] of [['fobos', '401', 'marte', '500@499', 'Fobos', 1.0], ['io', '501', 'jupiter', '500@599', 'Io', 1.0], ['europa', '502', 'jupiter', '500@599', 'Europa', 1.0],
    ['ganimedes', '503', 'jupiter', '500@599', 'Ganimedes', 1.0], ['calisto', '504', 'jupiter', '500@599', 'Calisto', 1.0], ['mimas', '601', 'saturno', '500@699', 'Mimas', 1.5], ['encelado', '602', 'saturno', '500@699', 'Encélado', 1.0],
    ['tita', '606', 'saturno', '500@699', 'Titã', 1.0], ['japeto', '608', 'saturno', '500@699', 'Jápeto', 1.0], ['miranda', '705', 'urano', '500@799', 'Miranda', 1.0], ['titania', '703', 'urano', '500@799', 'Titânia', 1.0],
    ['tritao', '801', 'netuno', '500@899', 'Tritão', 1.0], ['caronte', '901', 'plutao', '500@999', 'Caronte', 1.0]]){
    if(!A.pos[id] || !A.pos[dono]){ reg('AS LUAS', nome, 'fora do mapa', '', 99, tol, '° de desvio'); continue; }
    const g = A.pos[id].map((x, i)=>x - A.pos[dono][i]), hg = await vetor(cmd, T, centro);
    if(hg) reg('AS LUAS', nome + ': direção vista do planeta', Math.round(Math.hypot(...g)*149597870.7).toLocaleString('pt-BR') + ' km', Math.round(Math.hypot(...hg)*149597870.7).toLocaleString('pt-BR') + ' km', sep(g, hg), tol, '° de desvio');
  }
  { const l = await observador('301', T, '500@399', null, '10');
    if(l){ const ref = +l[l.length - 2] || +l[3]; reg('A LUA', 'fração iluminada (disquinho do relógio)', (A.lua.ilum*100).toFixed(1) + '%', ref.toFixed(1) + '%', A.lua.ilum*100 - ref, 1.5, 'pontos'); } }
  /* 3 · o ponto subsolar da Terra: a ascensão reta aparente do Sol menos o tempo sideral de Greenwich */
  { const l = await observador('10', T, '500@399', null, '2');
    if(l){ const ra = +l[3], dec = +l[4]; const d = T/86400000 + 2440587.5 - 2451545.0; const gmst = ((280.46061837 + 360.98564736629*d) % 360 + 360) % 360; const sub = difAng(ra - gmst, 0);
      reg('A TERRA', 'longitude onde o Sol está a pino', A.subsolar.terra.toFixed(1) + '°', sub.toFixed(1) + '°', difAng(A.subsolar.terra, sub), 1.5, '°', 'latitude do Sol ' + dec.toFixed(1) + '°'); } }
  /* 4 · o céu de São Paulo */
  const SP = {COORD_TYPE:'GEODETIC', SITE_COORD:'-46.63,-23.55,0.76'};
  const noCeu = async (cmd, nome, a, tol)=>{
    const l = await observador(cmd, T, 'coord@399', SP, '4'); if(!l || !a) return;
    const az = +l[l.length - 3], el = +l[l.length - 2];
    const aAz = a.az/G, aAlt = a.alt/G;
    const u = (az1, al1)=>[Math.cos(al1*G)*Math.cos(az1*G), Math.cos(al1*G)*Math.sin(az1*G), Math.sin(al1*G)];
    reg('O CÉU DE SÃO PAULO (planetário)', nome, 'altura ' + aAlt.toFixed(1) + '° · azimute ' + ((aAz + 360) % 360).toFixed(1) + '°', 'altura ' + el.toFixed(1) + '° · azimute ' + az.toFixed(1) + '°', sep(u(aAz, aAlt), u(az, el)), tol, '° de desvio');
  };
  await noCeu('10', 'Sol', A.ceu.sol, 0.5);
  await noCeu('301', 'Lua', A.ceu.lua, 0.8);
  const pl = id=>A.ceu.planetas.find(p=>p.id === id);
  for(const [id, cmd, nome] of [['mercurio', '199', 'Mercúrio'], ['venus', '299', 'Vênus'], ['marte', '499', 'Marte'], ['jupiter', '599', 'Júpiter'], ['saturno', '699', 'Saturno']]) await noCeu(cmd, nome, pl(id), 1.0);
  /* 5 · a ISS */
  if(A.sat && A.sat.iss){
    try{
      const r = await fetch('https://api.wheretheiss.at/v1/satellites/25544/positions?timestamps=' + Math.round(T/1000) + '&units=kilometers'); const j = (await r.json())[0];
      const u = (la, lo)=>[Math.cos(la*G)*Math.cos(lo*G), Math.cos(la*G)*Math.sin(lo*G), Math.sin(la*G)];
      const km = sep(u(A.sat.iss.lat, A.sat.iss.lon), u(j.latitude, j.longitude))*G*6371;
      reg('SATÉLITES AO VIVO', 'ISS (ponto sobre a Terra)', A.sat.iss.lat.toFixed(2) + '° / ' + A.sat.iss.lon.toFixed(2) + '° · ' + Math.round(A.sat.iss.alt) + ' km', j.latitude.toFixed(2) + '° / ' + j.longitude.toFixed(2) + '° · ' + Math.round(j.altitude) + ' km', km, 60, 'km de desvio', A.sat.n + ' satélites · ' + (A.sat.fonte || ''));
    }catch(e){ linhas.push({grupo:'SATÉLITES AO VIVO', nome:'ISS', app:A.sat.iss.lat.toFixed(2) + ' / ' + A.sat.iss.lon.toFixed(2), ref:'wheretheiss.at não respondeu', erro:NaN, tol:0, unid:'', ruim:false, obs:'sem referência'}); avisos++; }
    if(A.sat.tiangong) linhas.push({grupo:'SATÉLITES AO VIVO', nome:'Tiangong', app:A.sat.tiangong.lat.toFixed(1) + '° / ' + A.sat.tiangong.lon.toFixed(1) + '° · ' + Math.round(A.sat.tiangong.alt) + ' km', ref:'(altitude esperada: 340 a 450 km)', erro:0, tol:0, unid:'', ruim:!(A.sat.tiangong.alt > 330 && A.sat.tiangong.alt < 460)});
    if(A.sat.hubble) linhas.push({grupo:'SATÉLITES AO VIVO', nome:'Hubble', app:A.sat.hubble.lat.toFixed(1) + '° / ' + A.sat.hubble.lon.toFixed(1) + '° · ' + Math.round(A.sat.hubble.alt) + ' km', ref:'(altitude esperada: 450 a 560 km)', erro:0, tol:0, unid:'', ruim:!(A.sat.hubble.alt > 440 && A.sat.hubble.alt < 570)});
  } else { linhas.push({grupo:'SATÉLITES AO VIVO', nome:'camada', app:'NÃO CARREGOU ' + ((A.sat && A.sat.erro) || ''), ref:'', erro:NaN, tol:0, unid:'', ruim:true}); falhas++; }
  /* 6 · as camadas contra a própria fonte, lida daqui */
  const pega = async u=>{ try{ const r = await fetch(u, {headers:{Origin:'https://www.universatlas.com'}}); return await r.json(); }catch(e){ return null; } };
  { const j = await pega('https://services.swpc.noaa.gov/json/goes/primary/xray-flares-latest.json');
    if(j && j[0]) linhas.push({grupo:'CAMADAS AO VIVO', nome:'raios X do Sol agora', app:String(A.sol.raiosX), ref:String(j[0].current_class), erro:0, tol:0, unid:'', ruim:!A.sol.raiosX || A.sol.raiosX[0] !== j[0].current_class[0], obs:'a classe muda de minuto a minuto: vale a letra'}); }
  { const j = await pega('https://services.swpc.noaa.gov/json/solar_regions.json');
    if(j){ const dia = j.reduce((m, x)=>x.observed_date > m ? x.observed_date : m, ''); const n = j.filter(x=>x.observed_date === dia && x.area).length; linhas.push({grupo:'CAMADAS AO VIVO', nome:'regiões com mancha no Sol', app:A.sol.regioes + ' (' + A.sol.dataRegioes + ')', ref:n + ' (' + dia + ')', erro:0, tol:0, unid:'', ruim:A.sol.regioes !== n}); } }
  { const j = await pega('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson');
    if(j && A.sismos && A.sismos.n !== undefined){ const mx = j.features.reduce((m, f)=>f.properties.mag > m.properties.mag ? f : m, j.features[0]); linhas.push({grupo:'CAMADAS AO VIVO', nome:'terremotos das últimas 24 h', app:A.sismos.n + ' · maior M ' + (A.sismos.maior ? A.sismos.maior.mag.toFixed(1) + ' ' + A.sismos.maior.lugar : '?'), ref:j.features.length + ' · maior M ' + mx.properties.mag.toFixed(1) + ' ' + mx.properties.place, erro:0, tol:0, unid:'', ruim:Math.abs(A.sismos.n - j.features.length) > 3}); }
    else { linhas.push({grupo:'CAMADAS AO VIVO', nome:'terremotos', app:JSON.stringify(A.sismos), ref:j ? j.features.length + ' no USGS' : 'USGS não respondeu', erro:0, tol:0, unid:'', ruim:true}); falhas++; } }
  if(A.lanc && A.lanc.n !== undefined) linhas.push({grupo:'CAMADAS AO VIVO', nome:'próximo lançamento', app:String(A.lanc.proximo).slice(0, 44) + (A.lanc.net ? ' · em ' + ((A.lanc.net - Date.now())/3600e3).toFixed(1) + ' h' : ''), ref:A.lanc.n + ' na lista da Launch Library', erro:0, tol:0, unid:'', ruim:!A.lanc.proximo});
  else { linhas.push({grupo:'CAMADAS AO VIVO', nome:'lançamentos', app:JSON.stringify(A.lanc), ref:'', erro:0, tol:0, unid:'', ruim:true}); falhas++; }
  if(A.aurora && A.aurora.kp !== undefined){ const j = await pega('https://services.swpc.noaa.gov/json/planetary_k_index_1m.json'); const kp = j ? j[j.length - 1].kp_index : null; linhas.push({grupo:'CAMADAS AO VIVO', nome:'aurora (índice Kp)', app:'Kp ' + A.aurora.kp + (A.aurora.malha ? ' · oval desenhado' : ' · SEM o oval'), ref:kp !== null ? 'Kp ' + kp : 'SWPC não respondeu', erro:0, tol:0, unid:'', ruim:!A.aurora.malha || (kp !== null && Math.abs(A.aurora.kp - kp) > 1)}); }
  else { linhas.push({grupo:'CAMADAS AO VIVO', nome:'aurora', app:JSON.stringify(A.aurora), ref:'', erro:0, tol:0, unid:'', ruim:true}); falhas++; }
  for(const l of linhas) if(l.ruim && !isNaN(l.erro) && l.tol === 0 && l.unid === '') falhas++;
  /* a tabela */
  let g = '';
  const col = (s, n)=>{ s = String(s); return s.length > n ? s.slice(0, n - 1) + '…' : s.padEnd(n); };
  for(const l of linhas){
    if(l.grupo !== g){ g = l.grupo; console.log('\n' + g); console.log('  ' + col('', 30) + col('NO APP', 44) + col('NA REFERÊNCIA', 44) + 'DIFERENÇA'); }
    const dif = isNaN(l.erro) ? '' : (l.unid ? (Math.abs(l.erro) < 10 ? l.erro.toFixed(2) : l.erro.toFixed(0)) + ' ' + l.unid + ' (tolerância ' + l.tol + ')' : '');
    console.log((l.ruim ? '✗ ' : '  ') + col(l.nome, 30) + col(l.app, 44) + col(l.ref, 44) + dif + (l.obs ? ' · ' + l.obs : ''));
  }
  const ruins = linhas.filter(l=>l.ruim).length;
  console.log('\n' + (linhas.length - ruins) + ' de ' + linhas.length + ' conferências dentro da tolerância' + (ruins ? ' · ' + ruins + ' FORA (marcadas com ✗)' : '') + (avisos ? ' · ' + avisos + ' sem referência (a fonte de fora não respondeu)' : '') + (A.avisos && A.avisos.length ? ' · avisos da sonda: ' + A.avisos.join('; ') : '') + ((A.erros || []).length ? ' · ERROS DE CONSOLE: ' + A.erros.join(' || ') : ''));
  process.exit(ruins || (A.erros || []).length ? 1 : 0);
})();
