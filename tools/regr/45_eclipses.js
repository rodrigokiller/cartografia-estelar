//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=300
/* O MAPA DE CADA ECLIPSE (r343): a geometria contra os catálogos (tipo, ponto de maior eclipse, largura da faixa e
   duração), a lista calculada de 2024 a 2039, o popover com o mapa tocável, o eclipse visto de um lugar, o planetário
   daquele lugar com o céu escurecendo na totalidade, a sombra atravessando a Terra em cima da faixa desenhada no globo,
   o eclipse da Lua e o botão do mapa na agenda do planetário. */
const G = Math.PI/180, iso = ms=>new Date(ms).toISOString().slice(0, 19);
const aberto = id=>document.getElementById(id).classList.contains('on');
const clica = el=>{ if(el) el.dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true})); return !!el; };
const sepG = (la1, lo1, la2, lo2)=>Math.acos(Math.max(-1, Math.min(1, Math.sin(la1*G)*Math.sin(la2*G) + Math.cos(la1*G)*Math.cos(la2*G)*Math.cos((lo1 - lo2)*G))))/G;
const txt = id=>document.getElementById(id).textContent;
const abre = async (ms, lat, lon)=>{ emapaAbre(ms, lat, lon); await ate(()=>!!EMAPA.e && txt('ecllocal').length > 5, 8000); await dorme(150); };
const lugar = (lat, lon)=>{ EMAPA.lat = lat; EMAPA.lon = lon; emapaDesenha(); emapaLocal(); return txt('ecllocal'); };
ok('geral', 'a cena é o mapa 1:1 do Sol', ACT.kind === 'system' && !!ACT.escr && ST.sys === 'sol');

/* 1 · a geometria. Referência: o catálogo de eclipses da NASA (Espenak e Meeus). A hora de lá é dada em tempo dinâmico;
   aqui ela entra já em UT (menos uns 70 s), com um minuto e meio de folga: a Lua do app é a série abreviada */
await tenta('r343', 'a geometria dos eclipses do Sol', async ()=>{
  const REF = [[Date.UTC(2026, 7, 12, 17, 45, 56), 'total', 65.2, -25.2, 294, 138], [Date.UTC(2027, 7, 2, 10, 6, 40), 'total', 25.5, 33.2, 258, 383], [Date.UTC(2027, 1, 6, 15, 59, 38), 'anular', -31.3, -48.5, 282, 471],
    [Date.UTC(2028, 0, 26, 15, 7, 49), 'anular', 3.0, -51.5, 323, 627], [Date.UTC(2024, 3, 8, 18, 17, 20), 'total', 25.3, -104.1, 198, 268], [Date.UTC(2023, 9, 14, 17, 59, 32), 'anular', 11.4, -83.1, 187, 317]];
  let pior = {t:0, g:0, l:0, d:0}, tipos = 0;
  for(const r of REF){ const e = emapaCalc(r[0]); if(!e || !e.solar) continue; if(e.tipo === r[1]) tipos++;
    pior.t = Math.max(pior.t, Math.abs(e.max - r[0])/1000); pior.g = Math.max(pior.g, sepG(e.ge.lat/G, e.ge.lon/G, r[2], r[3])); pior.l = Math.max(pior.l, Math.abs(e.largura - r[4])); pior.d = Math.max(pior.d, Math.abs(e.dur/1000 - r[5])); }
  ok('r343', 'seis eclipses centrais (2023 a 2028): o tipo de cada um, total ou anular, é o do catálogo', tipos === 6, tipos + ' de 6');
  ok('r343', 'o instante do máximo a menos de um minuto e meio do catálogo', pior.t < 90, 'pior ' + pior.t.toFixed(0) + ' s');
  ok('r343', 'o ponto de maior eclipse a menos de meio grau do catálogo', pior.g < 0.5, 'pior ' + pior.g.toFixed(2) + '°');
  ok('r343', 'a largura da faixa a menos de 15 km e a duração central a menos de 10 s do catálogo', pior.l < 15 && pior.d < 10, 'pior ' + pior.l.toFixed(0) + ' km · ' + pior.d.toFixed(0) + ' s');
  const p29 = emapaCalc(Date.UTC(2029, 0, 14, 17, 13)), h31 = emapaCalc(Date.UTC(2031, 10, 14, 21, 6));
  ok('r343', 'o parcial de 14 JAN 2029 não tem faixa e cobre uns 82% no máximo; o de 14 NOV 2031 é híbrido', !!p29 && p29.tipo === 'parcial' && p29.P.length === 0 && Math.abs(p29.cobMax - 0.82) < 0.04 && !!h31 && h31.tipo === 'hibrido', (p29 ? p29.tipo + ' ' + p29.cobMax.toFixed(2) : 'nulo') + ' · ' + (h31 ? h31.tipo : 'nulo'));
  ok('r343', 'sem eclipse por perto, o mapa não inventa um (20 JUN 2027)', emapaCalc(Date.UTC(2027, 5, 20)) === null);
});
await tenta('r343', 'a geometria dos eclipses da Lua', async ()=>{
  const a = emapaCalc(Date.UTC(2025, 8, 7, 18, 12)), b = emapaCalc(Date.UTC(2026, 7, 28, 4, 13)), c = emapaCalc(Date.UTC(2028, 11, 31, 16, 52));
  ok('r343', '7 SET 2025: total, 136% do diâmetro na sombra, a parte escura das 16:27 às 19:56 UT', !!a && !a.solar && a.tipo === 'total' && Math.abs(a.mg - 1.362) < 0.02 && Math.abs(a.u1 - Date.UTC(2025, 8, 7, 16, 27)) < 150000 && Math.abs(a.u4 - Date.UTC(2025, 8, 7, 19, 56, 30)) < 150000, a ? a.tipo + ' ' + a.mg.toFixed(3) + ' ' + iso(a.u1).slice(11) + ' ' + iso(a.u4).slice(11) : 'nulo');
  ok('r343', '28 AGO 2026: parcial, 93% do diâmetro; 31 DEZ 2028: total por uns 71 minutos', !!b && b.tipo === 'parcial' && Math.abs(b.mg - 0.93) < 0.02 && !!c && c.tipo === 'total' && Math.abs(c.dur/60000 - 71) < 3, (b ? b.mg.toFixed(3) : '?') + ' · ' + (c ? (c.dur/60000).toFixed(1) + ' min' : '?'));
});

/* 2 · a lista calculada e o botão MAPA */
await tenta('r343', 'a lista dos eclipses', async ()=>{
  const L = emapaEventos(), de = (a, b)=>L.filter(x=>x.d >= a && x.d < b).map(x=>x.d.slice(0, 10) + ' ' + x.t.replace('ECLIPSE ', ''));
  const ESP = ['2026-02-17 ANULAR DO SOL', '2026-03-03 TOTAL DA LUA', '2028-01-12 PARCIAL DA LUA', '2028-07-06 PARCIAL DA LUA', '2029-01-14 PARCIAL DO SOL', '2029-06-12 PARCIAL DO SOL', '2029-07-11 PARCIAL DO SOL', '2029-12-05 PARCIAL DO SOL', '2029-12-20 TOTAL DA LUA', '2030-06-01 ANULAR DO SOL', '2030-06-15 PARCIAL DA LUA', '2030-11-25 TOTAL DO SOL', '2031-05-21 ANULAR DO SOL', '2031-11-14 HÍBRIDO DO SOL'];
  const tem = de('2026', '2032');
  ok('r343', 'de 2026 a 2031 a lista calculada traz os 14 eclipses que o catálogo escrito à mão não tinha, no dia e no tipo certos', tem.length === ESP.length && ESP.every(x=>tem.includes(x)), tem.filter(x=>!ESP.includes(x)).concat(ESP.filter(x=>!tem.includes(x)).map(x=>'falta ' + x)).join(' · ') || tem.length + ' eclipses');
  ok('r343', 'nenhum eclipse do catálogo escrito à mão aparece em dobro', !L.some(x=>EVENTOS.some(y=>y.g === 'eclipse' && Math.abs(evtData(y) - evtData(x)) < 36*3600000)));
  EVTF.tag = 'todos'; EVTF.tempo = 'tud'; EVTF.q = ''; evtChips(); evtRender(); document.getElementById('evtpop').classList.add('on'); await dorme(200);
  const nTodos = document.querySelectorAll('#evtlista .evmapa').length;
  EVTF.tag = 'eclipse'; evtChips(); evtRender(); await dorme(200);
  const linhas = document.querySelectorAll('#evtlista .evrow').length, mapas = document.querySelectorAll('#evtlista .evmapa').length;
  ok('r343', 'no filtro ECLIPSES cada linha tem o botão MAPA, e a lista passa de 50 eclipses; em TODOS ficam só os do catálogo (e, desde o r344, os trânsitos)', linhas > 50 && mapas === linhas && nTodos === EVENTOS.filter(x=>x.g === 'eclipse' || x.g === 'transito').length, linhas + ' linhas · ' + mapas + ' mapas · ' + nTodos + ' em TODOS');
  ok('r343', 'a nota do filtro explica a lista e o botão', /2024 a 2039/.test(txt('evtnota')) && /MAPA/.test(txt('evtnota')));
  const bm = [...document.querySelectorAll('#evtlista .evmapa')].find(x=>/^2026-08-12/.test(x.dataset.eclmapa));
  const relogio0 = SIMT.data; clica(bm); await ate(()=>!!EMAPA.e, 8000); await dorme(200);
  ok('r343', 'o MAPA do eclipse de 12 AGO 2026 abre por cima da lista, sem mexer no relógio', aberto('eclpop') && aberto('evtpop') && Math.abs(SIMT.data - relogio0) < 5000 && !!EMAPA.e && EMAPA.e.tipo === 'total');
  ok('r343', 'o título diz o tipo, o dia, a hora do máximo, o lugar, a largura da faixa e a duração', /ECLIPSE TOTAL DO SOL · 12 AGO 2026/.test(txt('ecltit')) && /17:4[56] UTC sobre 65,\d° N 25,\d° O/.test(txt('ecltit')) && /uns (29|30)0 km/.test(txt('ecltit')) && /2 min (1|2)\d s/.test(txt('ecltit')), txt('ecltit').slice(0, 200));
  { const p = document.getElementById('eclpop').getBoundingClientRect(), x = document.getElementById('eclpopx').getBoundingClientRect();
    ok('r343', 'o ✕ fica no canto direito de cima do popover', x.width >= 17 && p.right - x.right < 30 && x.top - p.top < 30, Math.round(p.right - x.right) + ' px da borda'); }
  { const c = document.getElementById('eclcv'), g = c.getContext('2d'), px = (la, lo)=>{ const d = g.getImageData(Math.round((lo + 180)/360*c.width), Math.round((90 - la)/180*c.height), 1, 1).data; return [d[0], d[1], d[2]]; };
    const pF = EMAPA.e.P[Math.floor(EMAPA.e.P.length*0.45)], mF = [pF.v[0] + pF.a[0], pF.v[1] + pF.a[1], pF.v[2] + pF.a[2]], nF = Math.hypot(mF[0], mF[1], mF[2]);   /* a meio caminho entre o eixo e a beirada: fora do risco do meio e das horas */
    const faixa = px(Math.asin(mF[2]/nF)/G, Math.atan2(mF[1], mF[0])/G), fora = px(-40, 100), parcial = px(50, -40);
    ok('r343', 'no desenho, a faixa clara passa pelo Atlântico Norte, a mancha âmbar cobre a zona parcial e o resto do mundo fica sem cor', faixa[0] > 165 && faixa[1] > 150 && faixa[0] > parcial[0] + 50 && parcial[0] > fora[0] + 25 && parcial[0] > parcial[2] + 20, 'faixa ' + faixa.join(',') + ' · parcial ' + parcial.join(',') + ' · fora ' + fora.join(',')); }
});

/* 3 · o eclipse visto de um lugar */
await tenta('r343', 'o lugar tocado', async ()=>{
  const c = document.getElementById('eclcv'), r = c.getBoundingClientRect();
  c.dispatchEvent(new MouseEvent('click', {bubbles:true, clientX:r.left + (-3.70 + 180)/360*r.width, clientY:r.top + (90 - 42.34)/180*r.height})); await dorme(250);
  ok('r343', 'tocar no mapa leva a marca para o lugar tocado (Burgos, a meio grau)', Math.abs(EMAPA.lat - 42.34) < 0.6 && Math.abs(EMAPA.lon + 3.70) < 0.6, EMAPA.lat.toFixed(2) + ' ' + EMAPA.lon.toFixed(2));
  const bu = lugar(42.34, -3.70), ma = lugar(40.42, -3.70), re = lugar(64.15, -21.94), sp = lugar(-23.55, -46.63), li = lugar(38.72, -9.14);
  ok('r343', 'Burgos, dentro da faixa: TOTAL, máximo perto das 18:29 UT, com a escuridão de uns 1 min 45 s', /TOTAL DAQUI/.test(bu) && /às 18:(28|29|30) UTC/.test(bu) && /cobre 100% do Sol/.test(bu) && /escuridão dura uns 1 min (4|5)\d s/.test(bu), bu.slice(0, 200));
  ok('r343', 'Madri, a um fio da faixa: PARCIAL com 99%, sem escuridão (a folga da classificação dava total)', /^Madri/.test(ma) && /PARCIAL DAQUI/.test(ma) && /cobre 99% do Sol/.test(ma) && !/escuridão/.test(ma), ma.slice(0, 120));
  ok('r343', 'Reykjavik: TOTAL por cerca de um minuto, com o Sol a 25 graus; Lisboa: parcial de uns 95%', /^Reykjavik/.test(re) && /TOTAL DAQUI/.test(re) && /escuridão dura uns (55 s|1 min (0|1)\d s)/.test(re) && /a 2[45]° de altura/.test(re) && /PARCIAL DAQUI/.test(li) && /cobre 9[3-6]% do Sol/.test(li), re.slice(0, 150) + ' | ' + li.slice(0, 80));
  ok('r343', 'São Paulo: daqui o eclipse não aparece', /não aparece/.test(sp));
  ok('r343', 'a hora vem em UTC e no relógio de quem olha', /\(\d\d:\d\d no seu relógio\)/.test(bu));
  clica(document.getElementById('eclzin')); clica(document.getElementById('eclzin')); await dorme(150);
  { EMAPA.lat = 42.34; EMAPA.lon = -3.70; emapaDesenha(); const rr = c.getBoundingClientRect();
    c.dispatchEvent(new MouseEvent('click', {bubbles:true, clientX:rr.left + rr.width/2, clientY:rr.top + rr.height/2})); await dorme(200);
    ok('r343', 'com o zoom em 4x o mapa fecha em volta da marca, e o toque no meio cai no mesmo lugar', EMAPA.z === 4 && Math.abs(EMAPA.lat - 42.34) < 0.5 && Math.abs(EMAPA.lon + 3.70) < 0.5, 'z ' + EMAPA.z + ' · ' + EMAPA.lat.toFixed(2) + ' ' + EMAPA.lon.toFixed(2)); }
  clica(document.getElementById('eclpopx')); await dorme(150);
  ok('r343', 'o ✕ fecha o mapa e a lista de eventos continua aberta por baixo', !aberto('eclpop') && aberto('evtpop'));
  document.getElementById('evtpop').classList.remove('on');
});

/* 4 · o planetário daquele lugar */
await tenta('r343', 'o eclipse no planetário do lugar marcado', async ()=>{
  const guardado = store.get('carto:local', '');
  await abre(Date.UTC(2027, 7, 2, 10, 7), 25.69, 32.64);
  const lx = txt('ecllocal');
  ok('r343', 'Luxor, 2 AGO 2027: TOTAL, com mais de seis minutos de escuridão e o Sol a 82 graus', /TOTAL DAQUI/.test(lx) && /escuridão dura uns 6 min (1|2|3)\d s/.test(lx) && /a 8[1-3]° de altura/.test(lx), lx.slice(0, 220));
  const c = EMAPA.circ; clica(document.getElementById('eclplan')); await ate(()=>LOCAL.on, 6000); await dorme(1200);
  ok('r343', 'VER DAQUI NO PLANETÁRIO abre o céu daquele lugar vinte segundos antes de escurecer, sem trocar o lugar guardado', LOCAL.on && !aberto('eclpop') && Math.abs(LOCAL.lat - 25.69) < 0.01 && Math.abs(LOCAL.lon - 32.64) < 0.01 && store.get('carto:local', '') === guardado && Math.abs(SIMT.data - (c.max - c.dur/2 - 20000)) < 8000 && LOCAL.fov <= 8, iso(SIMT.data) + ' · campo ' + LOCAL.fov);
  SIMT.pausado = true; SIMT.data = c.max; LOCAL.ultimo = 0; await dorme(700);
  const u = LOCAL.dome.material.uniforms.uSunAlt.value, pop = document.getElementById('localpop'), rl = [...document.querySelectorAll('#locallbls .llbl')].find(e=>e.dataset.id === 'lua');
  ok('r343', 'na totalidade o céu vira crepúsculo fundo (era azul de dia) e os nomes voltam a ser claros', u < -0.05 && !pop.classList.contains('dia'), 'claridade ' + u.toFixed(3));
  ok('r343', 'o nome da Lua desce para baixo do disco em vez de cair em cima do nome do Sol', !!rl && /emb/.test(rl.className) && /ECLIPSE TOTAL/.test(txt('locallbls')), rl ? rl.className : 'sem rótulo');
  SIMT.data = c.max - 45*60000; LOCAL.ultimo = 0; await dorme(700);
  ok('r343', 'três quartos de hora antes, com o Sol só mordido, o céu segue de dia', LOCAL.dome.material.uniforms.uSunAlt.value > 0.9 && pop.classList.contains('dia'), 'claridade ' + LOCAL.dome.material.uniforms.uSunAlt.value.toFixed(3));
  SIMT.pausado = false; localFecha(); await dorme(200);
});

/* 5 · a sombra atravessando a Terra */
await tenta('r343', 'a sombra na Terra do mapa', async ()=>{
  await abre(Date.UTC(2027, 7, 2, 10, 7), 25.69, 32.64);
  const e = EMAPA.e; clica(document.getElementById('eclterra')); await ate(()=>!!EMAPA.faixa, 9000);
  ok('r343', 'VER A SOMBRA ATRAVESSAR A TERRA põe a Terra na ficha, desenha a faixa no globo e leva o relógio ao começo do eclipse', !aberto('eclpop') && !!EMAPA.faixa && !!EMAPA.lapso && ST.mapCard && ST.mapCard.id === 'terra' && SIMT.data < e.max, iso(SIMT.data));
  await ate(()=>!CAMTW, 7000);
  { const pk = acharPick('terra'), vT = pk.getWorldPosition(new THREE.Vector3()), dC = camera.position.clone().sub(vT).normalize(), dS = vT.clone().multiplyScalar(-1).normalize();
    ok('r343', 'a câmera chega pelo lado do dia (o Sol nas costas), com o disco inteiro na tela', dC.dot(dS) > 0.95 && CAM.dist > pk.userData.r*5 && CAM.dist < pk.userData.r*10, 'cos ' + dC.dot(dS).toFixed(3) + ' · ' + (CAM.dist/pk.userData.r).toFixed(1) + ' raios'); }
  const t0 = SIMT.data; await dorme(1500);
  ok('r343', 'o relógio corre depressa durante a travessia (centenas de vezes o tempo real)', (SIMT.data - t0)/1500 > 100, Math.round((SIMT.data - t0)/1500) + 'x');
  await ate(()=>SIMT.data >= e.max, 60000); SIMT.pausado = true; SIMT.data = e.max; await dorme(700);
  ok('r343', 'pausar o relógio para a travessia', !EMAPA.lapso);
  { const oo = ACT.objs.find(x=>x.id === 'terra'), lv = ACT.liveGiro.find(x=>x.grupo === oo.corpo), um = lv.mesh.material.uniforms;
    const lonS = -um.uSombraPos.value.x/G, latS = Math.asin(um.uSombraPos.value.y)/G, d = sepG(latS, lonS, e.ge.lat/G, e.ge.lon/G);
    ok('r343', 'no máximo, a sombra da Lua desenhada na Terra cai em cima do ponto de maior eclipse (a menos de 1,5 grau)', um.uSombraOn.value === 1 && d < 1.5, latS.toFixed(1) + ' ' + lonS.toFixed(1) + ' · a ' + d.toFixed(2) + '°');
    const fita = EMAPA.faixa.children[0], pos = fita.geometry.attributes.position, i = Math.round(e.P.findIndex(p=>Math.abs(p.t - e.max) < 31000)), R = Math.hypot(pos.getX(i*2), pos.getY(i*2), pos.getZ(i*2));
    const la = Math.asin((pos.getY(i*2) + pos.getY(i*2 + 1))/2/R)/G, lo = Math.atan2(-(pos.getZ(i*2) + pos.getZ(i*2 + 1)), pos.getX(i*2) + pos.getX(i*2 + 1))/G;
    ok('r343', 'a faixa é filha da malha da Terra (gira com ela), fica logo acima das nuvens e passa pelo ponto de maior eclipse', EMAPA.faixa.parent === lv.mesh && R/lv.mesh.geometry.parameters.radius > 1.02 && R/lv.mesh.geometry.parameters.radius < 1.03 && sepG(la, lo, e.ge.lat/G, e.ge.lon/G) < 1, la.toFixed(1) + ' ' + lo.toFixed(1) + ' · raio ' + (R/lv.mesh.geometry.parameters.radius).toFixed(3)); }
  SIMT.data += 13*3600000; await dorme(600);
  ok('r343', 'treze horas depois do eclipse a faixa sai do globo', !EMAPA.faixa && !EMAPA.faixaEcl);
  SIMT.pausado = false; fecharFicha(); await dorme(300);
});

/* 6 · o eclipse da Lua */
await tenta('r343', 'o mapa de um eclipse da Lua', async ()=>{
  await abre(Date.UTC(2028, 11, 31, 16, 52), 35.68, 139.69);
  ok('r343', 'o de 31 DEZ 2028: o título diz TOTAL DA LUA, a hora e onde a Lua fica a pino; o botão leva à Lua', /ECLIPSE TOTAL DA LUA · 31 DEZ 2028/.test(txt('ecltit')) && /a pino sobre 23,\d° N 10[78],\d° L/.test(txt('ecltit')) && /LUA NA SOMBRA DA TERRA/.test(txt('eclterra')), txt('ecltit').slice(0, 160));
  const tq = txt('ecllocal'), sp = lugar(-23.55, -46.63);
  ok('r343', 'de Tóquio vê-se inteiro, com a Lua alta; de São Paulo a Lua está abaixo do horizonte', /^Tóquio/.test(tq) && /TOTAL DAQUI/.test(tq) && /das 15:0\d às 18:3\d UTC/.test(tq) && /Lua está abaixo do horizonte/.test(sp), tq.slice(0, 160));
  { const e = EMAPA.e, k = (la, lo)=>e.cob[Math.round((la + 88)/2)*e.NLO + Math.round((lo + 180)/2)];
    ok('r343', 'na grade: Tóquio vê o começo, o máximo e o fim; São Paulo não vê nada', k(36, 140) === 3 && k(-24, -46) === 0); }
  clica(document.getElementById('eclterra')); await ate(()=>ST.mapCard && ST.mapCard.id === 'lua' && !CAMTW, 9000); await dorme(900);
  const q = ACT.sombras && ACT.sombras.terra && ACT.sombras.terra.luas.find(x=>x.lua);
  ok('r343', 'VER A LUA NA SOMBRA DA TERRA voa até a Lua no máximo do eclipse, com ela inteira na sombra', Math.abs(SIMT.data - EMAPA.e.max) < 20000 && !!q && q.ecl > 0.99, iso(SIMT.data) + ' · na sombra ' + (q ? q.ecl.toFixed(2) : '?'));
  fecharFicha(); await dorme(300);
});

/* 7 · a agenda do planetário */
await tenta('r343', 'o mapa na agenda do planetário', async ()=>{
  const agenda = (lat, lon)=>new Promise(r=>localAgenda(Date.UTC(2026, 7, 1), lat, lon, r));
  const am = (await agenda(40.42, -3.70)).find(x=>/ECLIPSE/.test(x.an) && /SOL/.test(x.an)), ab = (await agenda(42.34, -3.70)).find(x=>/ECLIPSE/.test(x.an) && /SOL/.test(x.an));
  ok('r343', 'na agenda, Madri fica com o eclipse PARCIAL de 99% e Burgos com o TOTAL; os dois levam o mapa', !!am && /PARCIAL/.test(am.an) && /cobre 99% do Sol/.test(am.ad) && !!am.mapa && !!ab && /TOTAL/.test(ab.an) && /cobre 100% do Sol/.test(ab.ad), (am ? am.an + ' · ' + am.ad.slice(0, 60) : 'sem') + ' | ' + (ab ? ab.an : 'sem'));
  SIMT.data = Date.UTC(2027, 1, 1); LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await ate(()=>LOCAL.on, 6000); LOCAL.tz = -10800;
  localAgendaCard(); await ate(()=>document.querySelectorAll('#localcard button[data-agm]').length > 0, 20000);
  const bm = document.querySelector('#localcard button[data-agm]');
  ok('r343', 'no card da agenda, a linha do eclipse tem o VER NO CÉU e o VER O MAPA lado a lado', !!bm && /VER O MAPA/.test(bm.textContent) && !!bm.parentNode.querySelector('button[data-ag]') && /ab/.test(bm.parentNode.className));
  clica(bm); await ate(()=>!!EMAPA.e && txt('ecllocal').length > 5, 8000); await dorme(200);
  ok('r343', 'o mapa abre por cima do planetário, no eclipse anular de 6 FEV 2027 e no lugar do planetário: São Paulo, parcial de uns 78%', aberto('eclpop') && LOCAL.on && /ECLIPSE ANULAR DO SOL · 6 FEV 2027/.test(txt('ecltit')) && /^São Paulo/.test(txt('ecllocal')) && /PARCIAL DAQUI/.test(txt('ecllocal')) && /cobre 7[6-9]% do Sol/.test(txt('ecllocal')), txt('ecllocal').slice(0, 140));
  { const z = +getComputedStyle(document.getElementById('eclpop')).zIndex, zl = +getComputedStyle(document.getElementById('localpop')).zIndex; ok('r343', 'o popover do mapa fica acima do planetário e é opaco', z > zl && /rgb\(7, 13, 27\)/.test(getComputedStyle(document.getElementById('eclpop')).backgroundColor), 'z ' + z + ' sobre ' + zl); }
  window.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape'})); await dorme(200);
  ok('r343', 'o ESC fecha primeiro o mapa e deixa o planetário aberto', !aberto('eclpop') && LOCAL.on);
  localFecha(); SIMT.data = Date.now(); await dorme(200);
});
/* 8 · a novidade */
await tenta('r343', 'a novidade', async ()=>{
  const n = NOVIDADES.find(x=>x.b === 'r343');
  ok('r343', 'a novidade do r343 existe, com três linhas e o botão de ver', !!n && n.ls.length === 3 && typeof n.ver === 'function');
  if(n){ n.ver(); await ate(()=>!!EMAPA.e, 9000); await dorme(200);
    ok('r343', 'o botão da novidade abre o mapa do próximo eclipse do Sol', aberto('eclpop') && !!EMAPA.e && EMAPA.e.solar && EMAPA.e.max > Date.now() - 86400000, EMAPA.e ? txt('ecltit').slice(0, 60) : 'sem eclipse'); emapaFecha(); }
});

/* r344 · OS TRÂNSITOS DE MERCÚRIO E DE VÊNUS. Os contatos vistos do centro da Terra contra o catálogo de trânsitos da NASA
   (Espenak), e os vistos de quatro cidades contra o JPL Horizons (posições do planeta e do Sol vistas do lugar, de minuto
   em minuto, baixadas antes do código): Honolulu e Sydney em 2012, São Paulo em 2019, Lisboa em 2032 */
await tenta('r344', 'os trânsitos de Mercúrio e de Vênus', async ()=>{
  const hm = x=>new Date(x).toISOString().slice(11, 19), Tr = ms=>transDe(ms), seg = (a, b)=>Math.abs(a - Date.parse(b))/1000;
  ok('r344', 'a tabela tem os doze trânsitos de 2003 a 2125 (oito de Mercúrio, quatro de Vênus)', TRANSITOS.length === 12 && TRANSITOS.filter(x=>x.p === 'venus').length === 4);
  { const c = transContatos(Tr(Date.UTC(2019, 10, 11, 15)), null, 0), d = [seg(c.c1, '2019-11-11T12:35:27Z'), seg(c.c2, '2019-11-11T12:37:08Z'), seg(c.max, '2019-11-11T15:19:48Z'), seg(c.c3, '2019-11-11T18:02:33Z'), seg(c.c4, '2019-11-11T18:04:14Z')];
    ok('r344', 'Mercúrio em 11 NOV 2019: os quatro contatos e o máximo a 2 s do catálogo, a 75,9 segundos de arco do centro', Math.max.apply(null, d) <= 2 && Math.abs(c.sep - 75.9) < 0.2, d.map(x=>x.toFixed(0)).join(' ') + ' s · ' + c.sep.toFixed(1) + '"'); }
  { const c = transContatos(Tr(Date.UTC(2012, 5, 6, 1)), null, 0), d = [seg(c.c1, '2012-06-05T22:09:38Z'), seg(c.c2, '2012-06-05T22:27:34Z'), seg(c.max, '2012-06-06T01:29:36Z'), seg(c.c3, '2012-06-06T04:31:39Z'), seg(c.c4, '2012-06-06T04:49:35Z')];
    ok('r344', 'Vênus em 6 JUN 2012: os contatos a 2 s do catálogo, a 554 segundos de arco do centro', Math.max.apply(null, d) <= 2 && Math.abs(c.sep - 554.4) < 0.3, d.map(x=>x.toFixed(0)).join(' ') + ' s · ' + c.sep.toFixed(1) + '"'); }
  { const c = transContatos(Tr(Date.UTC(2004, 5, 8, 8)), null, 0), d = [seg(c.c1, '2004-06-08T05:13:29Z'), seg(c.c4, '2004-06-08T11:25:59Z')];
    ok('r344', 'Vênus em 8 JUN 2004 a 2 s do catálogo', Math.max.apply(null, d) <= 2, d.map(x=>x.toFixed(0)).join(' ') + ' s'); }
  { const REF = {"honolulu_venus":{"lat":21.31,"lon":-157.86,"c1":1338934207716,"c2":1338935266685,"c3":1338956798332,"c4":1338957877655},"sydney_venus":{"lat":-33.87,"lon":151.21,"c1":1338934564225,"c2":1338935648851,"c3":1338956777894,"c4":1338957858440},"saopaulo_mercurio":{"lat":-23.55,"lon":-46.63,"c1":1573475745324,"c2":1573475846489,"c3":1573495323777,"c4":1573495424953},"lisboa_mercurio":{"lat":38.72,"lon":-9.14,"c1":1983940900975,"c2":1983941025394,"c3":1983956759505,"c4":1983956883658}}; let pior = 0; const det = [];
    for(const k in REF){ const R = REF[k], c = transContatos(Tr(R.c1), R.lat*D2R, R.lon*D2R), e = Math.max(Math.abs(c.c1 - R.c1), Math.abs(c.c2 - R.c2), Math.abs(c.c3 - R.c3), Math.abs(c.c4 - R.c4))/1000; pior = Math.max(pior, e); det.push(k.split('_')[0] + ' ' + e.toFixed(1)); }
    ok('r344', 'vistos do lugar (a paralaxe): os contatos de Honolulu, Sydney, São Paulo e Lisboa a 3 s do JPL', pior <= 3, det.join(' · ') + ' s');
    const h = transContatos(Tr(REF.honolulu_venus.c1), 21.31*D2R, -157.86*D2R), y = transContatos(Tr(REF.sydney_venus.c1), -33.87*D2R, 151.21*D2R);
    ok('r344', 'em 2012 Vênus entrou no disco quase 6 minutos antes para Honolulu do que para Sydney', Math.abs((y.c1 - h.c1)/1000 - 357) < 6, ((y.c1 - h.c1)/1000).toFixed(0) + ' s'); }
  /* a lista e o mapa */
  EVTF.tag = 'transito'; EVTF.tempo = 'tud'; EVTF.q = ''; evtChips(); evtRender(); document.getElementById('evtpop').classList.add('on'); await dorme(200);
  { const linhas = [...document.querySelectorAll('#evtlista .evrow')];
    ok('r344', 'o filtro TRÂNSITOS lista os doze, cada um com o botão do mapa', linhas.length === 12 && linhas.every(r=>!!r.querySelector('.evmapa')) && /13 NOV 2032 · 08:54 UTC/.test(linhas[6].textContent), linhas.length + ' linhas · ' + (linhas[6] ? linhas[6].textContent.slice(0, 50) : ''));
    const bm = [...document.querySelectorAll('#evtlista .evmapa')].find(x=>/^2032-11-13/.test(x.dataset.eclmapa)); clica(bm); }
  await ate(()=>!!EMAPA.e && !!EMAPA.e.trans, 6000); await dorme(250);
  ok('r344', 'o MAPA do trânsito de 13 NOV 2032 abre com o título e as horas', aberto('eclpop') && /TRÂNSITO DE MERCÚRIO · 13 NOV 2032/.test(txt('ecltit')) && /toca a borda do Sol às 06:41 UTC, passa mais perto do centro às 08:54 e sai às 11:07 UTC: 4 h 26 min/.test(txt('ecltit')) && /MAPA DO TRÂNSITO/.test(txt('eclcab')) && getComputedStyle(document.getElementById('eclterra')).display === 'none', txt('ecltit').slice(0, 150));
  { const e = EMAPA.e, at = (la, lo)=>e.cob[Math.round((la + 88)/2)*e.NLO + Math.round((lo + 180)/2)];
    ok('r344', 'a mancha: o Cairo vê inteiro (3), Tóquio e São Paulo um pedaço, Honolulu nada; o Sol a pino perto de Madagascar', at(30, 32) === 3 && at(36, 140) > 0 && at(36, 140) < 3 && at(-24, -46) > 0 && at(-24, -46) < 3 && at(22, -158) === 0 && Math.abs(e.ge.lat/D2R + 18.1) < 0.6 && Math.abs(e.ge.lon/D2R - 42.5) < 1.5, [at(30, 32), at(36, 140), at(-24, -46), at(22, -158)].join(' ') + ' · ' + (e.ge.lat/D2R).toFixed(1) + ' ' + (e.ge.lon/D2R).toFixed(1)); }
  const toca = (la, lo)=>{ EMAPA.lat = la; EMAPA.lon = lo; emapaDesenha(); emapaLocal(); return txt('ecllocal'); };
  { const cairo = toca(30.04, 31.24), lis = toca(38.72, -9.14), hon = toca(21.31, -157.86);
    ok('r344', 'o lugar tocado: Cairo inteiro, Lisboa em parte (o Sol nasce com o trânsito andando), Honolulu sem', /INTEIRO DAQUI/.test(cairo) && /com o Sol a 4\d° de altura/.test(cairo) && /EM PARTE DAQUI/.test(lis) && /o Sol só está no céu das 07:1\d às 11:08 UTC/.test(lis) && /não aparece/.test(hon) && EMAPA.circ === null, lis.slice(0, 170)); }
  /* no planetário, com a luneta no Sol */
  { toca(30.04, 31.24); const lugar0 = store.get('carto:local', '');
    clica(document.getElementById('eclplan')); await ate(()=>LOCAL.on && LOCAL.segue === 'sol', 9000); await dorme(1500);
    const C = localCalcMundo(SIMT.data, LOCAL.lat, LOCAL.lon), rot = [...document.querySelectorAll('#locallbls .llbl')].map(x=>x.textContent);
    ok('r344', 'VER DAQUI NO PLANETÁRIO: o céu do Cairo no meio do trânsito, a luneta no Sol e a silhueta de Mercúrio no disco', LOCAL.on && LOCAL.segue === 'sol' && LOCAL.fov < 2.6 && Math.abs(SIMT.data - Date.UTC(2032, 10, 13, 8, 54, 40)) < 90000 && LOCAL.transD.visible && !LOCAL.plan.mercurio.visible && rot.some(x=>/SOL · MERCÚRIO NA FRENTE/.test(x)) && /LUNETA NO SOL/.test(txt('localinfo')), rot.filter(x=>/SOL/.test(x)).join('|') + ' · campo ' + LOCAL.fov.toFixed(2));
    { const dS = localDir(C.sol.alt, C.sol.az), dT = LOCAL.transD.position.clone().normalize(), sep = dS.angleTo(dT)*206265, o = {}; transPos(transDe(SIMT.data), SIMT.data, LOCAL.lat*D2R, LOCAL.lon*D2R, o);
      ok('r344', 'a silhueta fica a 572 segundos de arco do centro do Sol, dentro do disco, onde a conta do lugar manda', Math.abs(sep - o.sep) < 3 && o.sep < o.rs && Math.abs(o.sep - 572) < 6, sep.toFixed(0) + '" (a conta: ' + o.sep.toFixed(0) + '", o raio do Sol: ' + o.rs.toFixed(0) + '")'); }
    ok('r344', 'o lugar guardado do planetário não muda', store.get('carto:local', '') === lugar0);
    SIMT.data += 4*3600000; await dorme(900);
    ok('r344', 'quatro horas depois o planeta já saiu: a silhueta some e o ponto de Mercúrio volta', !LOCAL.transD.visible);
    localFecha(); await dorme(200); SIMT.data = Date.now(); SIMT.vel = 'real'; }
  document.getElementById('evtpop').classList.remove('on');
});
