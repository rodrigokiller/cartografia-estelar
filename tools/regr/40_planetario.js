//@ hash=sistema=sol
//@ lang=pt-BR
//@ tempo=240
/* O PLANETÁRIO: o céu de um lugar da Terra, da Lua e de Marte. Abre, carrega as 5 mil estrelas, confere os
   eclipses do catálogo pelo céu local, ESTA NOITE, as passagens da ISS (contra uma fonte de fora), o link do céu,
   o fuso do lugar e o mapa grande. */
const G = Math.PI/180, clica = el=>el && el.dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true}));
const digita = (id, txt)=>{ const e = document.getElementById(id); e.value = txt; e.dispatchEvent(new Event('input', {bubbles:true})); };
const AGORA = Date.now();
//@ comeco

/* 1 · abrir em São Paulo */
localAbre(-23.55, -46.63); await dorme(600);
ok('r287', 'o planetário abre em São Paulo, com renderizador próprio', LOCAL.on && !!LOCAL.r && /PLANETÁRIO/.test(document.getElementById('localtit').textContent), document.getElementById('localtit').textContent);
ok('r297', 'cabeçalho: APONTAR, GPS, ESTA NOITE, ISS, HUD, data, ⧉ e ✕', ['localsens', 'localgps', 'localnoite', 'localiss', 'localhud', 'localdata', 'localvista', 'localx'].every(i=>!!document.getElementById(i)), document.getElementById('localnoite').textContent);
ok('r312', 'o botão chama ESTA NOITE', /ESTA NOITE/.test(document.getElementById('localnoite').textContent));
await ate(()=>LOCAL.cat6 === 'ok' && !!LOCAL.p6a, 15000);
{ const n = typeof CEU6 !== 'undefined' ? CEU6.length : 0, cnt = o=>(o && o.geometry && o.geometry.index) ? o.geometry.index.count : 0, pts = cnt(LOCAL.p6a) + cnt(LOCAL.p6b);
  ok('r289', 'as 5.044 estrelas do catálogo de Yale entram no céu', n === 5044 && pts === 5044, n + ' no catálogo · ' + pts + ' pontos desenhados (' + cnt(LOCAL.p6a) + ' brilhantes)'); }
ok('r298', 'a faixa da Via Láctea está no céu do planetário', !!LOCAL.via);
{ const lb = document.getElementById('locallbls'), az0 = LOCAL.az, N = []; for(const a of [0, 90, 180, 270]){ LOCAL.az = a; LOCAL.ultimo = 0; await dorme(160); N.push(lb.children.length); } LOCAL.az = az0; ok('r289', 'rótulos clicáveis no céu (horizonte, astros, estrelas), olhando para os quatro lados', Math.max(...N) >= 6 && N.every(n=>n >= 2), N.join(' · ') + ' rótulos'); }   /* r362 · num lado só, a conta dependia da hora em que a bateria roda */
ok('r287', 'linha de informação: lugar, data, direção, dia ou noite, Lua', document.getElementById('localinfo').textContent.length > 40, document.getElementById('localinfo').textContent.slice(0, 130));

/* 2 · os eclipses pelo céu local */
{ const C = localCalc(Date.UTC(2026, 7, 12, 17, 46), 64.15, -21.94);
  ok('r287', 'eclipse total de 12 AGO 2026 visto de Reykjavik: a Lua cobre o Sol', C.lua.sepSL/G < 0.08 && !!C.lua.eclSolar && C.lua.ang >= C.sol.ang*0.98, 'separação ' + (C.lua.sepSL/G).toFixed(3) + '° · Lua ' + (C.lua.ang/G).toFixed(3) + '° · Sol ' + (C.sol.ang/G).toFixed(3) + '° · ' + C.lua.eclSolar);
  const S = localCalc(Date.UTC(2026, 7, 12, 17, 46), -23.55, -46.63);
  ok('r287', 'no mesmo instante, de São Paulo não há eclipse do Sol', !S.lua.eclSolar && S.lua.sepSL/G > 1, 'separação ' + (S.lua.sepSL/G).toFixed(1) + '°');
  const t = Date.UTC(2026, 7, 28, 4, 13), tipos = [[-23.55, -46.63], [69.65, 18.96], [35.68, 139.69]].map(p=>String(localCalc(t, p[0], p[1]).lua.eclLunar));
  ok('r290', 'eclipse da Lua de 28 AGO 2026: a mesma classificação de qualquer lugar', tipos.every(x=>x === tipos[0]) && tipos[0] !== 'false' && tipos[0] !== 'null' && tipos[0] !== 'undefined', tipos.join(' / '));
  const X = localCalc(Date.UTC(2028, 11, 31, 16, 52), -23.55, -46.63); ok('r290', 'eclipse da Lua de 31 DEZ 2028 é total', /tot/i.test(String(X.lua.eclLunar)), String(X.lua.eclLunar)); }
{ const C = localCalc(AGORA, -23.55, -46.63), f = faseDaLua();
  perto('r302', 'a fração iluminada do planetário é a mesma do relógio', C.lua.ilum*100, f.ilum*100, 0.95, '%'); }   /* r356 · uma é vista do lugar e a outra do centro da Terra: a paralaxe da Lua chega a 61 minutos de arco, e meio seno dela são 0,89 ponto */

/* 3 · ESTA NOITE */
await tenta('r303', 'esta noite', async ()=>{
  const N = localNoiteCalc(AGORA, -23.55, -46.63);
  ok('r303', 'ESTA NOITE em São Paulo: acha a noite e os astros acima de 10 graus', N.noites.length >= 1 && N.alvos.length >= 1, N.alvos.map(a=>a.id + ' ' + (a.alt/G).toFixed(0) + '°').join(' · '));
  const Pn = localNoiteCalc(Date.UTC(2026, 5, 21, 12), 89, 0);
  ok('r303', 'no Polo Norte em junho não há noite', Pn.noites.length === 0, Pn.noites.length + ' noites');
  clica(document.getElementById('localnoite')); await dorme(500);
  await ate(()=>LOCAL.tz !== undefined || LOCAL.nuvemErro, 12000); await dorme(300);
  ok('r303', 'o fuso do lugar vem da previsão do tempo (São Paulo, UTC-3)', LOCAL.tz === -10800, 'fuso ' + LOCAL.tz + ' s');
  ok('r303', 'a previsão de nuvem do lugar chegou', !!LOCAL.nuvem && !LOCAL.nuvemErro, LOCAL.nuvemErro ? 'erro de rede' : (LOCAL.nuvem ? 'ok' : 'vazia'));
  const card = document.getElementById('localcard');
  ok('r303', 'o card ESTA NOITE lista os astros com ▶ VER NO CÉU e a faixa de nuvem', /VER/.test(card.textContent) && card.querySelectorAll('button').length >= 2, card.textContent.replace(/\s+/g, ' ').slice(0, 150));
  const b = [...card.querySelectorAll('button')].find(x=>/VER/.test(x.textContent)), az0 = LOCAL.az, t0 = SIMT.data;
  clica(b); await dorme(500);
  ok('r303', '▶ VER NO CÉU leva o relógio ao melhor momento e vira o olhar', SIMT.data !== t0 && SIMT.vel !== 'real', new Date(SIMT.data).toISOString().slice(0, 16) + ' · azimute ' + az0.toFixed(0) + ' → ' + LOCAL.az.toFixed(0));
  SIMT.vel = 'real'; SIMT.pausado = false; SIMT.data = Date.now();
});

/* 4 · as passagens da ISS, contra a posição que outra fonte dá no mesmo instante */
await tenta('r296', 'passagens', async ()=>{
  await ate(()=>SATV.pronto && typeof satellite !== 'undefined', 25000);
  ok('r296', 'o planetário carrega os satélites sozinho', SATV.pronto && !!SATV.porNorad[25544] && !!SATV.porNorad[48274], SATV.sats.length + ' satélites');
  let ps = localPassagens(25544, AGORA, -23.55, -46.63, 5), dias = 5;
  if(!ps.length){ ps = localPassagens(25544, AGORA, -23.55, -46.63, 12); dias = 12; }
  ok('r296', 'há passagens visíveis da ISS em São Paulo nos próximos dias', ps.length >= 1, ps.length + ' em ' + dias + ' dias' + (ps[0] ? ' · a primeira em ' + new Date(ps[0].msMax).toISOString().slice(0, 16) + ' UTC a ' + (ps[0].max/G).toFixed(0) + '°' : ''));
  if(ps[0]){
    const e = localEstPos(25544, ps[0].msMax, -23.55, -46.63, localSolRaDec(ps[0].msMax));
    try{
      const j = (await (await fetch('https://api.wheretheiss.at/v1/satellites/25544/positions?timestamps=' + Math.round(ps[0].msMax/1000) + '&units=kilometers')).json())[0];
      /* altura da ISS vista de São Paulo pela posição de fora (esfera: basta para 1 grau) */
      const Rt = 6371, la1 = -23.55*G, lo1 = -46.63*G, la2 = j.latitude*G, lo2 = j.longitude*G;
      const cg = Math.sin(la1)*Math.sin(la2) + Math.cos(la1)*Math.cos(la2)*Math.cos(lo2 - lo1), gam = Math.acos(cg), rs = Rt + j.altitude;
      const el = Math.atan2(rs*cg - Rt, rs*Math.sin(gam))/G;
      perto('r296', 'a altura máxima da primeira passagem bate com a wheretheiss.at', e.alt/G, el, 2.5, '°');
      ok('r296', 'a passagem acontece com o céu escuro e a estação ao Sol', !!e.luz && j.visibility !== 'eclipsed', 'visibilidade lá fora: ' + j.visibility);
    }catch(err){ R.notas.push('wheretheiss.at não respondeu: a altura da passagem (' + (e.alt/G).toFixed(1) + '°) ficou sem referência de fora'); }
  }
  clica(document.getElementById('localiss')); await dorme(500);
  ok('r296', 'o botão ISS lista as passagens com ▶ VER ESTA PASSAGEM', /ISS|TIANGONG|PASSAG/i.test(document.getElementById('localcard').textContent), document.getElementById('localcard').textContent.replace(/\s+/g, ' ').slice(0, 140));
});

/* 5 · o link do céu */
LOCAL.az = 123.4; LOCAL.alt = 31.5; LOCAL.fov = 55; const cod = planetarioCodifica();
localFecha(); await dorme(250); ok('r299', 'fechar o planetário devolve o mapa', !LOCAL.on);
planetarioAbreLink(cod); await dorme(700);
ok('r312', 'o link do céu (⧉) reabre no mesmo lugar e na mesma direção', LOCAL.on && Math.abs(LOCAL.az - 123.4) < 0.2 && Math.abs(LOCAL.alt - 31.5) < 0.2 && Math.round(LOCAL.fov) === 55, cod);

/* 6 · o mapa grande e a busca de lugares */
clica(document.getElementById('lmgabre')); await dorme(300); digita('lmgq', 'lisboa'); await dorme(300);
{ const li = document.querySelector('#lmglista .satrow, #lmglista [data-lat]'); clica(li); await dorme(500);
  ok('r289', 'o mapa grande acha Lisboa e muda o lugar', Math.abs(LOCAL.lat - 38.72) < 0.3 && Math.abs(LOCAL.lon + 9.14) < 0.3, LOCAL.lat.toFixed(2) + ' / ' + LOCAL.lon.toFixed(2)); }
ok('r289', 'cidades e observatórios na busca do planetário', LOCAL_CIDADES.length >= 90, LOCAL_CIDADES.length + ' lugares');
localFecha(); await dorme(250);

/* 7 · a Lua e Marte */
await tenta('r308', 'outros mundos', async ()=>{
  localAbrirPara('lua', true); await dorme(700);
  ok('r308', 'planetário da Lua abre no último sítio', LOCAL.on && LOCAL.mundo === 'lua' && /LUA/.test(document.getElementById('localtit').textContent), document.getElementById('localtit').textContent);
  const T = localCalcMundo(AGORA, 0.67, 23.47), V = localCalcMundo(AGORA, -44.8, 175.9), Cn = localCalcMundo(AGORA, 0, 0);
  ok('r308', 'do Mar da Tranquilidade a Terra fica alta no céu (uns 64 graus)', Math.abs(T.lua.alt/G - 64) < 12, (T.lua.alt/G).toFixed(1) + '°');
  ok('r308', 'do centro do lado visível a Terra fica perto do zênite', T && Cn.lua.alt/G > 78, (Cn.lua.alt/G).toFixed(1) + '°');
  ok('r308', 'do Von Kármán (lado oculto) a Terra nunca aparece', V.lua.alt < 0, (V.lua.alt/G).toFixed(1) + '°');
  perto('r308', 'a Terra vista da Lua tem 1,8 a 2 graus de diâmetro', T.lua.ang/G, 1.9, 0.15, '°');
  const f = faseDaLua(); perto('r308', 'a fase da Terra vista de lá é o complemento da fase da Lua', T.lua.ilum*100 + f.ilum*100, 100, 2.5, '%');
  ok('r308', 'nove sítios na Lua e nove em Marte', LOCAL_SITIOS.lua.length === 9 && LOCAL_SITIOS.marte.length === 9);
  localFecha(); await dorme(200);
  localAbrirPara('marte', true); await dorme(700);
  ok('r308', 'planetário de Marte abre em Jezero', LOCAL.on && LOCAL.mundo === 'marte', document.getElementById('localtit').textContent);
  const M = localCalcMundo(AGORA, 18.44, 77.45);
  { const k = corpoAU('marte', AGORA), rM = Math.hypot(k.x, k.y, k.z); perto('r308', 'de Marte o Sol tem o tamanho que a distância de hoje manda (0,53 grau dividido por ' + rM.toFixed(2) + ' UA)', M.sol.ang/G, 0.5332/rM, 0.006, '°'); }
  ok('r308', 'a Terra entra na lista de planetas do céu de Marte', M.planetas.some(p=>p.id === 'terra'), M.planetas.map(p=>p.id).join(' '));
  const M2 = localCalcMundo(AGORA + 88775244, 18.44, 77.45); perto('r308', 'um sol marciano depois, o Sol na mesma altura', M2.sol.alt/G, M.sol.alt/G, 0.4, '°');
  /* o céu de Marte e o mapa concordam: no lugar onde o mapa põe o Sol a pino, o planetário põe o Sol no zênite */
  const Z = localCalcMundo(AGORA, 0, lonSubsolar(AGORA, 'marte')); const decSol = Math.max(...[-25, -15, -5, 5, 15, 25].map(la=>localCalcMundo(AGORA, la, lonSubsolar(AGORA, 'marte')).sol.alt/G));
  ok('r325', 'planetário de Marte e mapa concordam sobre onde é meio-dia', decSol > 80, 'altura máxima do Sol no meridiano do meio-dia: ' + decSol.toFixed(1) + '°');
  localFecha(); await dorme(200);
});
/* r332 · Fobos e Deimos no céu de Marte. Os trânsitos pelo Sol são conferidos contra os que os jipes fotografaram, com a
   hora do JPL Horizons visto do lugar (Jezero em 2 ABR 2022: 10:54:46; Gale em 20 AGO 2013: 07:12:29) */
await tenta('r332', 'Fobos e Deimos no planetário de Marte', async ()=>{
  localAbrirPara('marte'); await ate(()=>LOCAL.on, 8000); await dorme(700);
  const Jz = [18.44, 77.45]; localVaiPara(Jz[0], Jz[1]);
  const t0 = Date.UTC(2026, 11, 27), nasce = [], some = []; let ant = null, mxF = 0, mxD = 0, naSombra = 0;
  for(let k = 0; k < 2200; k++){ const C = localCalcMundo(t0 + k*60000, Jz[0], Jz[1]), f = C.luas[0], d = C.luas[1];
    if(ant !== null && ant < 0 && f.alt >= 0) nasce.push(f.az/G); if(ant !== null && ant >= 0 && f.alt < 0) some.push(f.az/G); ant = f.alt;
    if(f.alt > 0){ mxF = Math.max(mxF, f.ang/G); if(f.ecl > 0.5) naSombra++; } if(d.alt > 0) mxD = Math.max(mxD, d.ang/G); }
  ok('r332', 'Fobos nasce no OESTE e some no leste, mais de uma vez por dia', nasce.length >= 3 && nasce.every(a=>a > 240 && a < 300) && some.every(a=>a > 60 && a < 120), 'nasce em ' + nasce.map(a=>a.toFixed(0)).join(', ') + ' · some em ' + some.map(a=>a.toFixed(0)).join(', ') + ' graus');
  perto('r332', 'no alto do céu Fobos mede 0,21 grau (um terço da nossa Lua)', mxF, 0.21, 0.02, '°');
  perto('r332', 'e Deimos, 0,034 grau', mxD, 0.034, 0.006, '°');
  ok('r332', 'Fobos passa parte da noite apagada, dentro da sombra de Marte', naSombra > 20, naSombra + ' minutos em 37 horas');
  const tj = localTransitos(Date.UTC(2022, 2, 31), 18.44, 77.45, 4, 3).find(x=>x.id === 'fobos' && new Date(x.ms).getUTCDate() === 2);
  ok('r332', 'acha o trânsito de Fobos que o Perseverance filmou em 2 ABR 2022 (JPL visto de Jezero: 10:54:46 UTC)', !!tj && Math.abs(tj.ms - Date.UTC(2022, 3, 2, 10, 54, 46)) < 30000, tj ? new Date(tj.ms).toISOString().slice(11, 19) + ' · ' + tj.dur.toFixed(0) + ' s · cobre ' + tj.pct + '%' : 'não achou');
  const tg = localTransitos(Date.UTC(2013, 7, 20), -4.59, 137.44, 1, 3).find(x=>x.id === 'fobos');
  ok('r332', 'e o que o Curiosity fotografou em 20 AGO 2013 (JPL visto de Gale: 07:12:29 UTC)', !!tg && Math.abs(tg.ms - Date.UTC(2013, 7, 20, 7, 12, 29)) < 30000, tg ? new Date(tg.ms).toISOString().slice(11, 19) + ' · ' + tg.dur.toFixed(0) + ' s' : 'não achou');
  const td = localTransitos(Date.UTC(2019, 2, 17), -4.59, 137.44, 1.2, 3).find(x=>x.id === 'deimos');
  ok('r332', 'e o de Deimos que o Curiosity viu em 17 MAR 2019', !!td, td ? new Date(td.ms).toISOString().slice(0, 19) + ' · ' + td.dur.toFixed(0) + ' s' : 'não achou');
  const c0 = performance.now(), prox = localTransitos(AGORA, Jz[0], Jz[1], 720, 2), custo = performance.now() - c0;
  ok('r332', 'há trânsitos de Fobos e de Deimos em Jezero nos próximos dois anos, e a busca não trava a tela', prox.some(x=>x.id === 'fobos') && prox.some(x=>x.id === 'deimos') && custo < 2500, prox.map(x=>x.id + ' ' + dataCurta(x.ms)).join(' · ') + ' · ' + custo.toFixed(0) + ' ms');
  const pf = prox.find(x=>x.id === 'fobos');
  if(pf){ const C = localCalcMundo(pf.ms, Jz[0], Jz[1]); SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = pf.ms; LOCAL.az = C.sol.az/G; LOCAL.alt = C.sol.alt/G; LOCAL.ultimo = 0; await dorme(500);
    ok('r332', 'no instante do trânsito a esfera de Fobos está na frente do disco do Sol e o rótulo avisa', C.luas[0].trans && LOCAL.luasM.fobos.mesh.visible && LOCAL.luasM.fobos.mesh.position.length() < LOCAL.solDisco.position.length() && /NA FRENTE/.test(document.getElementById('locallbls').textContent), document.getElementById('locallbls').textContent.replace(/\s+/g, ' ').slice(0, 70)); }
  /* de noite, com Fobos alta e acesa: o rótulo com a fase */
  { let ms = t0, achou = 0; for(let k = 0; k < 4000 && !achou; k++){ const C = localCalcMundo(ms + k*120000, Jz[0], Jz[1]), f = C.luas[0]; if(C.sol.alt < -0.25 && f.alt > 0.5 && f.ecl < 0.1){ achou = ms + k*120000; LOCAL.az = f.az/G; LOCAL.alt = f.alt/G; } }
    SIMT.data = achou; LOCAL.ultimo = 0; await dorme(500);
    ok('r332', 'de noite Fobos aparece com o nome e a fase, e abre a ficha dela', !!achou && /FOBOS · \d+%/.test(document.getElementById('locallbls').textContent) && LOCAL.alvos.some(a=>a.id === 'fobos'), document.getElementById('locallbls').textContent.replace(/\s+/g, ' ').slice(0, 90)); }
  SIMT.data = Date.UTC(2027, 10, 18, 3, 0); await dorme(300); localNoiteCard();
  ok('r332', 'ESTA NOITE em Marte lista as luas e os próximos trânsitos pelo Sol, com o VER', await ate(()=>document.querySelectorAll('#lctrans button[data-trans]').length >= 2, 9000) && /FOBOS/.test(document.getElementById('localcard').textContent), document.querySelectorAll('#lctrans button[data-trans]').length + ' trânsitos');
  ok('r332', 'e o fuso continua UTC: não pega o de um lugar da Terra com as mesmas coordenadas', LOCAL.tz === undefined && !LOCAL.nuvemVoo);
  const bt = document.querySelector('#lctrans button[data-trans]');
  if(bt){ const ini = +bt.dataset.ini; clica(bt); await dorme(400);
    ok('r332', 'VER O TRÂNSITO leva o relógio para segundos antes e fecha o zoom no Sol', Math.abs(SIMT.data - ini) < 60000 && LOCAL.fov <= 10 && SIMT.vel === 'seg' && !document.getElementById('localcard').classList.contains('on'), 'campo ' + LOCAL.fov + '° · ' + ((ini - SIMT.data)/1000).toFixed(0) + ' s antes'); }
  { const cv = document.getElementById('localcv'); for(let k = 0; k < 60; k++) cv.dispatchEvent(new WheelEvent('wheel', {deltaY:-120, bubbles:true, cancelable:true})); await dorme(200);
    ok('r332', 'o zoom do planetário chega a 6 graus de campo (era 30)', Math.abs(LOCAL.fov - 6) < 0.01, LOCAL.fov.toFixed(1) + '°'); LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix(); }
  localFecha(); LOCAL.mundo = 'terra'; SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(200);
});
/* r334 · A LUNETA DE JÚPITER. O instante é o do meio da sombra de Io de 27 DEZ 2026 vista da Terra (20:47:48 UTC, conferido com
   o JPL no r332): Io na frente do disco com a sombra, Europa e Ganimedes escondidas, Calisto à vista. Tóquio, onde é noite */
await tenta('r334', 'a luneta de Júpiter', async ()=>{
  LOCAL.mundo = 'terra'; localAbre(35.68, 139.69); await ate(()=>LOCAL.on, 8000); await dorme(600);
  SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2026, 11, 27, 20, 47, 48); LOCAL.ultimo = 0; await dorme(400);
  localFicha('jupiter', 'corpo'); await dorme(200);
  const bl = document.getElementById('localcardlun');
  ok('r334', 'o card de Júpiter no planetário tem a porta da LUNETA', !!bl && /LUNETA/.test(bl.textContent));
  clica(bl); await dorme(900);
  ok('r334', 'a luneta fecha o campo (0,21 grau no lado menor da tela) e prende o olhar em Júpiter', LOCAL.segue === 'jupiter' && Math.abs(LOCAL.fov*Math.min(1, LOCAL.W/LOCAL.H) - 0.21) < 0.012 && Math.abs(LOCAL.cam.fov - LOCAL.fov) < 1e-6 && !document.getElementById('localcard').classList.contains('on'), 'campo ' + LOCAL.fov.toFixed(3) + '° · tela ' + LOCAL.W + ' x ' + LOCAL.H);
  const C = localCalcMundo(SIMT.data, LOCAL.lat, LOCAL.lon), Jp = C.jup;
  ok('r334', 'Júpiter está alto no céu de Tóquio nessa hora', !!Jp && Jp.alt > 0.5, Jp ? (Jp.alt/G).toFixed(0) + '°' : 'sem Júpiter');
  if(Jp){
    perto('r334', 'o disco de Júpiter mede uns 41 segundos de arco', Jp.ang/G*3600, 41, 4, '"');
    const b = Jp.luas.map(q=>q.bits);
    ok('r334', 'Io na frente com a sombra no disco, Europa e Ganimedes escondidas, Calisto à vista', (b[0] & 5) === 5 && !!(b[1] & 10) && !!(b[2] & 10) && b[3] === 0 && Jp.sombras.length === 1, 'bits ' + b.join(' ') + ' · ' + Jp.sombras.length + ' sombra');
    /* as luas ficam na linha do equador de Júpiter: a direção de cada uma é perpendicular ao polo */
    const dj = localDir(Jp.alt, Jp.az), pol = localDir(Jp.poloAlt, Jp.poloAz).sub(dj); pol.addScaledVector(dj, -pol.dot(dj)).normalize();
    let pior = 0, maior = 0; for(const q of Jp.luas){ const v = localDir(q.alt, q.az).sub(dj), sep = v.length()/G; maior = Math.max(maior, sep); if(sep > 0.01) pior = Math.max(pior, Math.abs(v.normalize().dot(pol))); }
    ok('r334', 'as quatro em fila, no plano do equador dele', pior < 0.2, 'maior desvio da fila: ' + (Math.asin(pior)/G).toFixed(1) + '°');
    ok('r334', 'e a mais afastada (Calisto) a menos de 11 minutos de arco', maior > 0.02 && maior < 0.185, (maior*60).toFixed(1) + "'");
  }
  await dorme(400);
  { const lg = document.querySelector('#locallbls .llbl.leg'), cx = document.getElementById('locallbls').getBoundingClientRect(), rl = lg ? lg.getBoundingClientRect() : null;
    const nomes = [...document.querySelectorAll('#locallbls .llbl.pla')].map(e=>e.getBoundingClientRect());
    const emCima = rl ? nomes.some(n=>n.left < rl.right && n.right > rl.left && n.top < rl.bottom && n.bottom > rl.top) : true;
    ok('r334', 'a legenda mora embaixo do disco, leva o nome de Júpiter, cabe na tela e não tem nome de lua em cima', !!rl && /^JÚPITER/.test(lg.textContent) && rl.left >= cx.left - 1 && rl.right <= cx.right + 1 && rl.bottom <= cx.bottom + 1 && !emCima, rl ? 'legenda de ' + Math.round(rl.left - cx.left) + ' a ' + Math.round(rl.right - cx.left) + ' px numa tela de ' + Math.round(cx.width) : 'sem legenda'); }
  ok('r334', 'o desenho: o disco no lugar do ponto, a sombra, Calisto com nome e a legenda de quem está escondida', LOCAL.jup.mesh.visible && !LOCAL.plan.jupiter.visible && LOCAL.jup.sombras[0].visible && LOCAL.jup.luas[3].visible && !LOCAL.jup.luas[1].visible && /CALISTO/.test(document.getElementById('locallbls').textContent) && /EUROPA ESCONDIDA/.test(document.getElementById('locallbls').textContent), document.getElementById('locallbls').textContent.replace(/\s+/g, ' ').slice(0, 110));
  { const az0 = LOCAL.az; SIMT.pausado = false; SIMT.data += 20*60000; LOCAL.ultimo = 0; await dorme(400); const C2 = localCalcMundo(SIMT.data, LOCAL.lat, LOCAL.lon);
    ok('r334', 'vinte minutos depois o olhar continua em cima de Júpiter (o céu girou 5 graus)', LOCAL.segue === 'jupiter' && Math.abs(LOCAL.az - C2.jup.az/G) < 0.05 && Math.abs(LOCAL.alt - C2.jup.alt/G) < 0.05 && Math.abs(LOCAL.az - az0) > 0.5, 'azimute ' + az0.toFixed(1) + ' → ' + LOCAL.az.toFixed(1)); SIMT.pausado = true; }
  { const cv = document.getElementById('localcv'); for(let k = 0; k < 30; k++) cv.dispatchEvent(new WheelEvent('wheel', {deltaY:-120, bubbles:true, cancelable:true})); await dorme(200);
    ok('r334', 'com a luneta o zoom chega a 7 minutos de arco de campo', Math.abs(LOCAL.fov - 0.12) < 1e-6, (LOCAL.fov*60).toFixed(1) + "'");
    const r = cv.getBoundingClientRect(), ev = (tp, x, y)=>cv.dispatchEvent(new PointerEvent(tp, {bubbles:true, cancelable:true, pointerId:72, pointerType:'mouse', isPrimary:true, clientX:x, clientY:y}));
    ev('pointerdown', r.left + 200, r.top + 200); ev('pointermove', r.left + 230, r.top + 210); ev('pointerup', r.left + 230, r.top + 210); await dorme(300);
    ok('r334', 'arrastar solta a luneta e devolve o campo de 6 graus', LOCAL.segue === null && Math.abs(LOCAL.fov - 6) < 1e-6 && !LOCAL.jup.mesh.visible, 'campo ' + LOCAL.fov + '°'); }
  /* ESTA NOITE em Tóquio: os fenômenos das luas com Júpiter no céu */
  SIMT.data = Date.UTC(2026, 11, 27, 9, 0); LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix(); await dorme(300); localNoiteCard(); await dorme(600);
  const bs = [...document.querySelectorAll('#localcard button[data-lun]')];
  ok('r334', 'ESTA NOITE lista o que as luas de Júpiter fazem enquanto ele está no céu', bs.length >= 2 && /AS LUAS DE JÚPITER NESTA NOITE/.test(document.getElementById('localcard').textContent), bs.length + ' fenômenos');
  if(bs[0]){ const alvo = +bs[0].dataset.lun; clica(bs[0]); await dorme(600);
    ok('r334', 'VER NA LUNETA leva o relógio ao fenômeno e abre a luneta', Math.abs(SIMT.data - alvo) < 60000 && LOCAL.segue === 'jupiter' && LOCAL.fov < 1, 'campo ' + LOCAL.fov + '°'); }
  /* de dia, com Júpiter embaixo do horizonte, a luneta avisa e não abre */
  LOCAL.segue = null; LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix(); SIMT.data = Date.UTC(2026, 11, 27, 3, 0); await dorme(300); localLuneta(); await dorme(200);
  ok('r334', 'com Júpiter abaixo do horizonte a luneta avisa e não abre', LOCAL.segue === null && LOCAL.fov === 70 && /HORIZONTE/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent.slice(0, 60));
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(200);
});
/* r335 · A LUNETA NOS OUTROS PLANETAS. Os números de fora são do JPL Horizons, vistos do centro da Terra (fração iluminada,
   diâmetro angular e o ponto do disco virado para cá): Marte em 19 FEV 2027 0h UT 99,94% · 13,81" · 163,37 O · +20,43;
   Saturno em 1 JUN 2027 com a Terra 13,19 graus ao sul do plano dos anéis (o JPL dá -16,06 planetodéticos) e Titã a 170,4"
   no ângulo de posição 91,8; Saturno em 1 ABR 2032 a -26,83; Vênus em 1 JAN 2027 48,73% · 25,54" e em 1 JUN 94,20% · 10,45";
   Mercúrio em 10 JAN 2027 98,78% */
await tenta('r335', 'a luneta nos outros planetas', async ()=>{
  LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await dorme(700); SIMT.vel = 'seg'; SIMT.pausado = true;
  const calc = (id, ms)=>{ LOCAL.querLun = id; const C = localCalcMundo(ms, LOCAL.lat, LOCAL.lon); LOCAL.querLun = null; return C.lun; };
  const pose = A=>{ const Y = localDir(A.polo.alt, A.polo.az), X = localDir(A.pm.alt, A.pm.az); X.addScaledVector(Y, -X.dot(Y)).normalize(); const Z = new THREE.Vector3().crossVectors(X, Y), v = localDir(A.alt, A.az).negate();
    return {lonW:(((360 - Math.atan2(-v.dot(Z), v.dot(X))/G) % 360) + 360) % 360, lat:Math.asin(v.dot(Y))/G}; };
  let A = calc('marte', Date.UTC(2027, 1, 19));
  perto('r335', 'Marte em 19 FEV 2027, na oposição: 99,9% iluminado (JPL 99,94)', A.fase*100, 99.94, 0.1, '%');
  perto('r335', 'com o disco de 13,8 segundos de arco (JPL 13,81)', A.ang/G*3600, 13.81, 0.08, '"');
  { const p = pose(A); perto('r335', 'o meridiano do centro do disco em 163 graus oeste (JPL 163,37): o mapa está na pose da data', p.lonW, 163.37, 1.2, '°'); perto('r335', 'e o polo norte virado 20 graus para cá (JPL +20,43)', p.lat, 20.43, 0.6, '°'); }
  A = calc('marte', Date.UTC(2026, 11, 27, 12));
  { const p = pose(A); perto('r335', 'Marte em 27 DEZ 2026: 92,2% iluminado e o meridiano 101,6 O (JPL 92,22 e 101,60)', p.lonW, 101.60, 1.2, '° · fase ' + (A.fase*100).toFixed(2) + '%'); }
  A = calc('saturno', Date.UTC(2027, 5, 1));
  perto('r335', 'Saturno em 1 JUN 2027: os anéis abertos 13 graus, vistos pelo lado sul (JPL -13,19)', A.B, -13.19, 0.3, '°');
  { const sd = localDir(A.alt, A.az), ti = A.luas.find(q=>q.id === 'tita'), td = localDir(ti.alt, ti.az), pc = localDir(LOCAL.lat*G, 0);
    const n = pc.clone().addScaledVector(sd, -pc.dot(sd)).normalize(), e = new THREE.Vector3().crossVectors(pc, sd).normalize(), d = td.clone().sub(sd);
    perto('r335', 'Titã a 170 segundos de arco de Saturno (JPL 170,4)', d.length()/G*3600, 170.4, 4, '"');
    perto('r335', 'no ângulo de posição 92 graus: a leste, no plano dos anéis (JPL 91,8)', ((Math.atan2(d.dot(e), d.dot(n))/G) + 360) % 360, 91.8, 2, '°'); }
  A = calc('saturno', Date.UTC(2032, 3, 1));
  perto('r335', 'em ABR 2032 os anéis chegam à abertura máxima: 26,8 graus (JPL -26,83)', A.B, -26.83, 0.3, '°');
  A = calc('venus', Date.UTC(2027, 0, 1));
  perto('r335', 'Vênus em 1 JAN 2027: meia fase, 48,7% (JPL 48,73)', A.fase*100, 48.73, 0.3, '%');
  perto('r335', 'com 25,5 segundos de arco (JPL 25,54)', A.ang/G*3600, 25.54, 0.15, '"');
  A = calc('venus', Date.UTC(2027, 5, 1));
  perto('r335', 'cinco meses depois, do outro lado do Sol: quase cheia e pequena, 94,2% e 10,5" (JPL 94,20 e 10,45)', A.fase*100, 94.20, 0.3, '% · ' + (A.ang/G*3600).toFixed(2) + '"');
  A = calc('mercurio', Date.UTC(2027, 0, 10));
  perto('r335', 'Mercúrio em 10 JAN 2027: 98,8% iluminado (JPL 98,78)', A.fase*100, 98.78, 0.4, '%');
  /* a luneta de verdade, numa noite de São Paulo com Saturno alto */
  SIMT.data = Date.UTC(2027, 9, 10, 3, 0); await dorme(350);
  localFicha('saturno', 'corpo'); await dorme(250);
  const bl = document.getElementById('localcardlun');
  ok('r335', 'o card de Saturno no planetário tem a porta da LUNETA (os anéis e Titã)', !!bl && /ANÉIS E TITÃ/.test(bl.textContent));
  clica(bl); await dorme(900);
  ok('r335', 'a luneta em Saturno: o globo e os anéis no lugar do ponto, o olhar preso, 0,12 grau no lado menor da tela', LOCAL.segue === 'saturno' && LOCAL.lun.grp.visible && LOCAL.lun.anT.visible && LOCAL.lun.anF.visible && !LOCAL.plan.saturno.visible && Math.abs(LOCAL.fov*Math.min(1, LOCAL.W/LOCAL.H) - 0.12) < 0.008, 'campo ' + LOCAL.fov.toFixed(3) + '°');
  { const lg = document.querySelector('#locallbls .llbl.leg'), rl = lg ? lg.getBoundingClientRect() : null, nomes = [...document.querySelectorAll('#locallbls .llbl.pla')];
    const emCima = rl ? nomes.some(el=>{ const r = el.getBoundingClientRect(); return r.left < rl.right && r.right > rl.left && r.top < rl.bottom && r.bottom > rl.top; }) : true;
    ok('r335', 'a legenda diz a abertura dos anéis (13 graus, a face sul), Titã tem nome e nenhum nome de lua cai em cima da legenda', !!lg && /^SATURNO/.test(lg.textContent) && /ANÉIS ABERTOS 1[234]° · A FACE SUL/.test(lg.textContent) && nomes.some(el=>/TITÃ/.test(el.textContent)) && !emCima, lg ? lg.textContent + ' · luas: ' + nomes.map(el=>el.textContent).join(' ') : 'sem legenda'); }
  ok('r335', 'as quatro luas de Saturno estão desenhadas', LOCAL.lun.luas.filter(sp=>sp.visible).length >= 3, LOCAL.lun.luas.filter(sp=>sp.visible).length + ' pontos');
  { const cv = document.getElementById('localcv'); for(let k = 0; k < 30; k++) cv.dispatchEvent(new WheelEvent('wheel', {deltaY:-120, bubbles:true, cancelable:true})); await dorme(250);
    ok('r335', 'o zoom vai até um terço do campo de abertura (os anéis enchem a tela)', Math.abs(LOCAL.fov - LOCAL.fovMin) < 1e-9 && LOCAL.fovMin < LOCAL.fov*1.01 && LOCAL.fovMin > 0.03, 'campo ' + (LOCAL.fov*3600).toFixed(0) + '"'); }
  SIMT.data = Date.UTC(2027, 0, 1, 8, 0); await dorme(350); localLuneta('venus'); await dorme(700);
  { const lg = document.querySelector('#locallbls .llbl.leg');
    ok('r335', 'a luneta em Vênus: o disco com a fase, sem anéis, e a legenda com a fração iluminada', LOCAL.segue === 'venus' && LOCAL.lun.grp.visible && !LOCAL.lun.anT.visible && LOCAL.lun.mat.uniforms.uOpaco.value === 0 && !!lg && /VÊNUS4[89]% ILUMINADA · DISCO DE 2[56]″/.test(lg.textContent), lg ? lg.textContent : 'sem legenda'); }
  { const L = LOCAL.lun.mat.uniforms.uL.value, v = localDir(LOCAL.alt*G, LOCAL.az*G).negate();
    perto('r335', 'a luz do globo vem do Sol visto de Vênus: 91 graus do nosso olhar (meia fase)', L.angleTo(v)/G, 91.5, 2.5, '°'); }
  SIMT.data = Date.UTC(2027, 1, 19, 3, 30); await dorme(350); localLuneta('marte'); await dorme(900);
  { const lg = document.querySelector('#locallbls .llbl.leg'), im = LOCAL.lun.mat.uniforms.uMap.value && LOCAL.lun.mat.uniforms.uMap.value.image;
    ok('r335', 'a luneta em Marte: o mapa do planeta no globo e o polo norte virado para cá na legenda', LOCAL.segue === 'marte' && !!im && im.width >= 512 && !!lg && /MARTE.*ILUMINADO.*POLO NORTE VIRADO PARA CÁ/.test(lg.textContent), (lg ? lg.textContent : 'sem legenda') + ' · mapa ' + (im ? im.width : 0) + ' px'); }
  localLuneta('mercurio'); await dorme(250);
  ok('r335', 'Mercúrio abaixo do horizonte: a luneta avisa e continua onde estava', LOCAL.segue === 'marte' && /MERCÚRIO ESTÁ ABAIXO DO HORIZONTE/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent.slice(0, 60));
  LOCAL.segue = null; LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix(); await dorme(250); localNoiteCard(); await dorme(700);
  { const bs = [...document.querySelectorAll('#localcard button[data-lunp]')];
    ok('r335', 'ESTA NOITE: cada planeta da lista tem o botão da LUNETA ao lado do VER NO CÉU', bs.length >= 1 && bs.every(b=>!!LUNETA_ROT[b.dataset.lunp]), bs.map(b=>b.dataset.lunp).join(' '));
    if(bs[0]){ const alvo = bs[0].dataset.lunp, quando = +bs[0].dataset.ms; clica(bs[0]); await dorme(700);
      ok('r335', 'e ele leva o relógio à melhor hora e abre a luneta nesse planeta', LOCAL.segue === alvo && Math.abs(SIMT.data - quando) < 60000 && LOCAL.fov < 1, alvo + ' · campo ' + LOCAL.fov.toFixed(3) + '°'); } }
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(200);
});
/* r335 · OS RADIANTES DAS CHUVAS DE METEOROS. De fora: o calendário de 2026 da International Meteor Organization (os picos
   de 2026 em UT: Quadrântidas 3 JAN 21h, Líridas 22 ABR 19h40, Perseidas 13 AGO das 2 às 4h, Leônidas 17 NOV 23h45,
   Gemínidas 14 DEZ 14h) e o radiante das Gemínidas ao lado de Castor */
await tenta('r335', 'os radiantes das chuvas de meteoros', async ()=>{
  const Cm = id=>CHUVAS_MET.find(x=>x.id === id), hora = ms=>new Date(ms).toISOString().slice(5, 16), aberto = id=>document.getElementById(id).classList.contains('on');
  { const casos = [['quadrantidas', 0, 3, Date.UTC(2026, 0, 3, 21, 0)], ['liridas', 3, 22, Date.UTC(2026, 3, 22, 19, 40)], ['perseidas', 7, 12, Date.UTC(2026, 7, 13, 3, 0)], ['leonidas', 10, 17, Date.UTC(2026, 10, 17, 23, 45)], ['geminidas', 11, 14, Date.UTC(2026, 11, 14, 14, 0)]];
    let pior = 0; const txt = []; for(const c of casos){ const p = chuvaPico(Cm(c[0]), Date.UTC(2026, c[1], c[2], 12)); pior = Math.max(pior, Math.abs(p - c[3])/3600000); txt.push(c[0].slice(0, 3) + ' ' + hora(p)); }
    ok('r335', 'os picos de 2026 saem da longitude do Sol e batem com o calendário da IMO a uma hora', pior < 1.3, 'maior diferença ' + pior.toFixed(1) + ' h · ' + txt.join(' · ')); }
  { const g = Cm('geminidas'), q = chuvaRadiante(g, chuvaPico(g, Date.UTC(2026, 11, 14))), a = 113.65*G, d = 31.89*G;
    perto('r335', 'no pico, o radiante das Gemínidas fica a menos de dois graus de Castor', Math.acos(Math.sin(q.dec)*Math.sin(d) + Math.cos(q.dec)*Math.cos(d)*Math.cos(q.ra - a))/G, 1.5, 1.2, '°'); }
  ok('r335', 'as dez chuvas da tabela têm o pai no atlas (menos as Quadrântidas, que vêm de um asteroide fora dele)', CHUVAS_MET.length === 10 && CHUVAS_MET.every(c=>c.pai ? !!ALLBODIES[c.pai] : c.id === 'quadrantidas'), CHUVAS_MET.filter(c=>c.pai && !ALLBODIES[c.pai]).map(c=>c.id).join(' ') || 'todos no atlas');
  SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2026, 11, 13, 22, 0);
  LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await dorme(900);
  ok('r335', 'em 13 DEZ só as Gemínidas estão em atividade', chuvasAtivas(SIMT.data).map(x=>x.c.id).join(' ') === 'geminidas', chuvasAtivas(SIMT.data).map(x=>x.c.id).join(' '));
  localNoiteCard(); await dorme(900);
  { const linha = [...document.querySelectorAll('#localcard .lc-alvo')].find(e=>/GEMÍNIDAS/.test(e.textContent)), tx = linha ? linha.textContent : '', n = +(tx.match(/Uns (\d+) por hora/) || [0, 0])[1];
    ok('r335', 'ESTA NOITE em São Paulo, na noite do pico: as Gemínidas com uns 50 por hora num céu escuro, radiante a 33 graus, sem Lua', !!linha && /PICO NESTA NOITE/.test(tx) && n >= 35 && n <= 70 && /radiante a 3[0-4]° de altura/.test(tx) && /Sem Lua/.test(tx), tx.slice(0, 130));
    const bR = linha && linha.querySelector('button[data-noite]');
    if(bR){ clica(bR); await dorme(800);
      const rot = [...document.querySelectorAll('#locallbls .llbl.rad')].map(e=>e.textContent);
      ok('r335', 'VER O RADIANTE leva o relógio à melhor hora da madrugada e vira o olhar: a marca e o nome estão no céu', LOCAL.rad.filter(sp=>sp.visible).length === 1 && rot.join('') === 'RADIANTE · GEMÍNIDAS' && Math.abs(LOCAL.alt - 33) < 3 && new Date(SIMT.data).getUTCHours() >= 3 && new Date(SIMT.data).getUTCHours() <= 7, new Date(SIMT.data).toISOString().slice(0, 16) + ' UTC · olhando a ' + LOCAL.alt.toFixed(0) + '°'); } }
  localCardFecha(); await dorme(150); clica(document.querySelector('#locallbls .llbl.rad')); await dorme(350);
  { const tx = document.getElementById('localcard').textContent;
    ok('r335', 'tocar no radiante abre o card da chuva: o pico de 14 DEZ 2026, 150 por hora, 35 km/s, a poeira de Faetonte', aberto('localcard') && /GEMÍNIDAS/.test(tx) && /14 DEZ 2026 · 13 h UTC/.test(tx) && /~150 por hora/.test(tx) && /35 km\/s/.test(tx) && /Poeira de FAETONTE/.test(tx) && !!document.getElementById('localcardpico') && !!document.getElementById('localcardgo'), tx.replace(/\s+/g, ' ').slice(0, 150)); }
  SIMT.data = Date.UTC(2026, 11, 12, 15, 0); await dorme(300); clica(document.getElementById('localcardpico')); await dorme(500);
  ok('r335', 'VER O PICO DAQUI acha a melhor hora deste lugar em volta do pico', !aberto('localcard') && Math.abs(SIMT.data - Date.UTC(2026, 11, 14, 13, 37)) < 20*3600000 && new Date(SIMT.data).getUTCHours() >= 3 && new Date(SIMT.data).getUTCHours() <= 7 && /GEMÍNIDAS · uns \d+ por hora/.test(document.getElementById('hint').textContent), new Date(SIMT.data).toISOString().slice(0, 16) + ' · ' + document.getElementById('hint').textContent.slice(0, 60));
  ok('r335', 'de São Paulo o radiante das Ursídeas (76 graus norte) nunca sobe', chuvaMelhor(Cm('ursideas'), Date.UTC(2026, 11, 22, 0), Date.UTC(2026, 11, 23, 0), -23.55, -46.63) === null);
  SIMT.data = Date.UTC(2027, 2, 1, 3, 0); await dorme(500);
  ok('r335', 'fora de época (1 MAR) não há chuva em atividade nem marca no céu', chuvasAtivas(SIMT.data).length === 0 && LOCAL.rad.every(sp=>!sp.visible) && !document.querySelector('#locallbls .llbl.rad'));
  { const pe = EVENTOS.filter(e=>e.g === 'chuva' && /^2027-08/.test(e.d));
    ok('r335', 'nos eventos, as Perseidas de 2027 caem em 13 AGO (a longitude do Sol, não um dia fixo)', pe.length === 1 && /^2027-08-13T0[6-9]/.test(pe[0].d), pe.map(e=>e.d).join(' ')); }
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(200);
});
//@ corte localAbre(-23.55, -46.63); await ate(()=>LOCAL.cat6 === 'ok' && !!LOCAL.p6a, 15000); await dorme(500);
/* r336 · URANO E NETUNO. Do JPL Horizons, vistos do centro da Terra em 1 OUT 2027 0h UT: Urano 3,732" com a Terra 78,83
   graus ao norte do equador dele (79,33 planetodéticos), Titânia a 31,2" no ângulo de posição 134,0 e Oberon a 42,4" em
   186,4; Netuno 2,365", a -18,09 (planetocêntrica), e Tritão a 11,56" em 168,9 */
await tenta('r336', 'Urano e Netuno no planetário e na luneta', async ()=>{
  LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await dorme(700); SIMT.vel = 'seg'; SIMT.pausado = true;
  const T0 = Date.UTC(2027, 9, 1), calc = id=>{ LOCAL.querLun = id; const C = localCalcMundo(T0, LOCAL.lat, LOCAL.lon); LOCAL.querLun = null; return C; };
  const pa = (A, q)=>{ const sd = localDir(A.alt, A.az), td = localDir(q.alt, q.az), pc = localDir(LOCAL.lat*G, 0), n = pc.clone().addScaledVector(sd, -pc.dot(sd)).normalize(), e = new THREE.Vector3().crossVectors(pc, sd).normalize(), d = td.clone().sub(sd); return {sep:d.length()/G*3600, pa:((Math.atan2(d.dot(e), d.dot(n))/G) + 360) % 360}; };
  const fora = (C, A, ra, dec)=>{ const hz = localAltAzPrec(ra*G, dec*G, C.lst, LOCAL.lat*G, C.PM); return localDir(hz.alt, hz.az).angleTo(localDir(A.alt, A.az))/G*60; };
  let C = calc('urano'), A = C.lun;
  ok('r336', 'Urano e Netuno entram na lista de planetas do céu, marcados como fracos', C.planetas.length === 7 && C.planetas.filter(p=>p.fraco).map(p=>p.id).join(' ') === 'urano netuno', C.planetas.map(p=>p.id + (p.fraco ? '*' : '')).join(' '));
  perto('r336', 'Urano em 1 OUT 2027: o disco de 3,73 segundos de arco (JPL 3,732)', A.ang/G*3600, 3.732, 0.03, '"');
  perto('r336', 'visto quase de polo: a Terra a 78,8 graus do equador dele (JPL +78,83)', A.B, 78.83, 0.4, '°');
  perto('r336', 'no lugar do céu que o JPL dá, a menos de 2 minutos de arco', fora(C, A, 67.80088, 21.77119), 0, 2, "'");
  { const q = pa(A, A.luas.find(x=>x.id === 'titania')); perto('r336', 'Titânia a 31 segundos de arco de Urano (JPL 31,2)', q.sep, 31.2, 1.2, '"'); perto('r336', 'no ângulo de posição 134 graus (JPL 134,0)', q.pa, 134.0, 3, '°'); }
  { const q = pa(A, A.luas.find(x=>x.id === 'oberon')); perto('r336', 'Oberon a 42 segundos, no ângulo 186 (JPL 42,4 e 186,4)', q.sep, 42.4, 1.2, '" · ângulo ' + q.pa.toFixed(1) + '°'); ok('r336', 'e o ângulo de Oberon bate', Math.abs(q.pa - 186.4) < 3, q.pa.toFixed(1) + '°'); }
  C = calc('netuno'); A = C.lun;
  perto('r336', 'Netuno em 1 OUT 2027: o disco de 2,37 segundos de arco (JPL 2,365)', A.ang/G*3600, 2.365, 0.02, '"');
  perto('r336', 'a menos de 2 minutos de arco do lugar que o JPL dá', fora(C, A, 4.96355, 0.55334), 0, 2, "'");
  { const q = pa(A, A.luas[0]); perto('r336', 'Tritão a 11,6 segundos de arco de Netuno (JPL 11,56)', q.sep, 11.56, 0.6, '"'); perto('r336', 'no ângulo de posição 169 graus (JPL 168,9)', q.pa, 168.9, 4, '°'); }
  SIMT.data = Date.UTC(2027, 9, 1, 2, 0); await dorme(450);
  ok('r336', 'de noite os dois têm ponto no céu', LOCAL.plan.netuno.visible && !!LOCAL.plan.urano, 'netuno ' + LOCAL.plan.netuno.visible + ' · urano ' + LOCAL.plan.urano.visible);
  localFicha('netuno', 'corpo'); await dorme(250);
  { const bl = document.getElementById('localcardlun'); ok('r336', 'o card de Netuno no planetário tem a porta da LUNETA (Netuno e Tritão)', !!bl && /NETUNO E TRITÃO/.test(bl.textContent)); clica(bl); await dorme(900); }
  { const lg = document.querySelector('#locallbls .llbl.leg');
    ok('r336', 'a luneta em Netuno: o disco, sem anéis, 0,016 grau no lado menor da tela, e Tritão com nome', LOCAL.segue === 'netuno' && LOCAL.lun.grp.visible && !LOCAL.lun.anT.visible && Math.abs(LOCAL.fov*Math.min(1, LOCAL.W/LOCAL.H) - 0.016) < 0.002 && !!lg && /^NETUNODISCO DE 2,4″/.test(lg.textContent) && [...document.querySelectorAll('#locallbls .llbl.pla')].some(e=>e.textContent === 'TRITÃO'), (lg ? lg.textContent : 'sem legenda') + ' · campo ' + (LOCAL.fov*3600).toFixed(0) + '"'); }
  SIMT.data = Date.UTC(2027, 11, 15, 1, 0); await dorme(350); localLuneta('urano'); await dorme(800);
  { const lg = document.querySelector('#locallbls .llbl.leg');
    ok('r336', 'a luneta em Urano: a legenda diz que ele está de polo para cá, e as luas aparecem em volta', LOCAL.segue === 'urano' && !!lg && /^URANODISCO DE 3,[78]″ · VISTO QUASE DE POLO · (7[5-9]|80)°/.test(lg.textContent) && LOCAL.lun.luas.filter(sp=>sp.visible).length === 4, (lg ? lg.textContent : 'sem legenda') + ' · ' + LOCAL.lun.luas.filter(sp=>sp.visible).length + ' luas'); }
  LOCAL.segue = null; LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix(); await dorme(250); localNoiteCard(); await dorme(700);
  { const nomes = [...document.querySelectorAll('#localcard .lc-alvo .an')].map(e=>e.textContent), iU = nomes.indexOf('URANO'), fortes = ['LUA', 'VÊNUS', 'MARTE', 'JÚPITER', 'SATURNO', 'MERCÚRIO'].map(n=>nomes.indexOf(n)).filter(i=>i >= 0);
    ok('r336', 'no ESTA NOITE Urano vem depois dos astros de olho nu, com a dica honesta e o botão da luneta', iU >= 0 && fortes.every(i=>i < iU) && /limite do olho nu/.test(document.getElementById('localcard').textContent) && !!document.querySelector('#localcard button[data-lunp=urano]'), nomes.slice(0, 8).join(' · ')); }
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(200);
});
/* r336 · AS CONJUNÇÕES. De fora: as posições geocêntricas do JPL Horizons de 6 em 6 horas (a Lua de hora em hora), de DEZ 2026
   ao fim de 2028, e o mínimo da distância entre cada par. Planetas a 12 graus ou mais do Sol: Vênus e Saturno 7 MAI 2027
   18:42 UTC a 0,605; Vênus e Marte 25 NOV 2027 00:38 a 0,310; Mercúrio e Marte 8 JAN 2028 23:38 a 0,679; Mercúrio e Júpiter
   22 OUT 2028 13:19 a 0,953; Vênus e Júpiter 10 NOV 2028 00:51 a 0,612 (sete no total). Com a Lua: Júpiter 19 MAR 2027 09:25
   a 0,876; Vênus 30 NOV 2027 13:35 a 0,877; Marte 29 DEZ 2027 11:52 a 0,515; Mercúrio 23 FEV 2028 00:03 a 0,205 */
await tenta('r336', 'as conjunções', async ()=>{
  const t0 = Date.UTC(2026, 11, 1), t1 = Date.UTC(2029, 0, 1), pp = conjBusca(t0, t1, 'pp'), lu = conjBusca(t0, t1, 'lua');
  const acha = (L, a, b, ms)=>L.find(c=>c.a === a && c.b === b && Math.abs(c.ms - ms) < 12*3600000);
  const REF = [['venus', 'saturno', Date.UTC(2027, 4, 7, 18, 42), 0.605], ['venus', 'marte', Date.UTC(2027, 10, 25, 0, 38), 0.310], ['mercurio', 'marte', Date.UTC(2028, 0, 8, 23, 38), 0.679], ['mercurio', 'jupiter', Date.UTC(2028, 9, 22, 13, 19), 0.953], ['venus', 'jupiter', Date.UTC(2028, 10, 10, 0, 51), 0.612]];
  { let piorH = 0, piorG = 0, faltou = []; for(const r of REF){ const c = acha(pp, r[0], r[1], r[2]); if(!c){ faltou.push(r[0] + '+' + r[1]); continue; } piorH = Math.max(piorH, Math.abs(c.ms - r[2])/3600000); piorG = Math.max(piorG, Math.abs(c.sep - r[3])); }
    ok('r336', 'as cinco conjunções de planetas mais fechadas de 2027 e 2028 batem com as posições do JPL', !faltou.length && piorG < 0.06 && piorH < 4, faltou.length ? 'faltou ' + faltou.join(' ') : 'maior diferença: ' + piorG.toFixed(3) + '° e ' + piorH.toFixed(1) + ' h (o mínimo é raso: horas não mudam nada)');
    ok('r336', 'e são sete no período, nenhuma a menos de 12 graus do Sol', pp.length === 7 && pp.every(c=>c.elong >= 12), pp.length + ' · ' + pp.map(c=>c.a.slice(0, 3) + '+' + c.b.slice(0, 3) + ' ' + new Date(c.ms).toISOString().slice(2, 10)).join(' · ')); }
  const REFL = [['jupiter', Date.UTC(2027, 2, 19, 9, 25), 0.876], ['venus', Date.UTC(2027, 10, 30, 13, 35), 0.877], ['marte', Date.UTC(2027, 11, 29, 11, 52), 0.515], ['mercurio', Date.UTC(2028, 1, 23, 0, 3), 0.205]];
  { let piorM = 0, piorG = 0, faltou = []; for(const r of REFL){ const c = acha(lu, 'lua', r[0], r[1]); if(!c){ faltou.push(r[0]); continue; } piorM = Math.max(piorM, Math.abs(c.ms - r[1])/60000); piorG = Math.max(piorG, Math.abs(c.sep - r[2])); }
    ok('r336', 'a Lua com Júpiter, Vênus, Marte e Mercúrio: a hora e a distância batem com o JPL', !faltou.length && piorG < 0.05 && piorM < 20, faltou.length ? 'faltou ' + faltou.join(' ') : 'maior diferença: ' + piorG.toFixed(3) + '° e ' + piorM.toFixed(0) + ' min · ' + lu.length + ' no período'); }
  { const a = acha(pp, 'venus', 'marte', REF[1][2]), b = acha(pp, 'venus', 'saturno', REF[0][2]);
    ok('r336', 'Vênus e Marte em NOV 2027 ficam no céu do anoitecer; Vênus e Saturno em MAI 2027, no da madrugada', !!a && a.leste === true && !!b && b.leste === false);
    ok('r336', 'o título diz quem, a distância e quando olhar', !!a && conjTitulo(a) === 'VÊNUS E MARTE LADO A LADO · a 0,3° um do outro, ao anoitecer', a ? conjTitulo(a) : '');
    { const j = acha(lu, 'lua', 'jupiter', Date.UTC(2027, 0, 23, 23, 20)); ok('r336', 'a Lua e Júpiter de 23 JAN 2027, com Júpiter perto da oposição: a noite inteira (e não de madrugada)', !!j && /a 1,4° um do outro, a noite inteira$/.test(conjTitulo(j)), j ? conjTitulo(j) : 'não achou'); }
    const m = a ? conjMelhor('venus', 'marte', a.ms, -23.55, -46.63) : null;
    ok('r336', 'de São Paulo, a melhor hora é o começo da noite, com os dois a menos de um grau e meio', !!m && m.sep < 1.5 && new Date(m.ms).getUTCHours() >= 21 && new Date(m.ms).getUTCHours() <= 23 && localCalc(m.ms, -23.55, -46.63).sol.alt < -6*G, m ? new Date(m.ms).toISOString().slice(0, 16) + ' UTC · ' + m.sep.toFixed(2) + '° · a ' + (m.alt/G).toFixed(0) + '° de altura' : 'sem hora'); }
  LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await dorme(700);
  conjVer('venus', 'marte', REF[1][2]); await dorme(500);
  { const C = localCalc(SIMT.data, LOCAL.lat, LOCAL.lon), v = C.planetas.find(p=>p.id === 'venus'), olhar = localDir(LOCAL.alt*G, LOCAL.az*G);
    ok('r336', 'o ► VER leva o relógio a essa hora e vira o planetário para o par, com o campo fechado', C.sol.alt < -6*G && olhar.angleTo(localDir(v.alt, v.az))/G < 1.5 && LOCAL.fov >= 8 && LOCAL.fov <= 12 && /VÊNUS E MARTE · a \d,\d° um do outro deste lugar/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent.slice(0, 70) + ' · campo ' + LOCAL.fov.toFixed(0) + '°'); }
  LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix(); await dorme(250); localNoiteCard(); await dorme(800);
  { const tx = document.getElementById('localcard').textContent, bt = [...document.querySelectorAll('#localcard button[data-campo]')];
    ok('r336', 'e o ESTA NOITE dessa data avisa: Vênus e Marte lado a lado, com o ► VER NO CÉU de campo fechado', /LADO A LADO NESTA NOITE/.test(tx) && /VÊNUS E MARTE/.test(tx) && bt.length >= 1, bt.length + ' pares');
    if(bt[0]){ clica(bt[0]); await dorme(400); ok('r336', 'que fecha o campo no par', LOCAL.fov <= 40 && LOCAL.fov >= 8 && LOCAL.fov < 60, 'campo ' + LOCAL.fov.toFixed(0) + '°'); } }
  LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix();
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(200);
});
/* r336 · OS METEOROS: na madrugada do pico das Gemínidas em São Paulo (uns 51 por hora) */
await tenta('r336', 'os meteoros no céu', async ()=>{
  SIMT.vel = 'seg'; SIMT.pausado = false; SIMT.data = Date.UTC(2026, 11, 14, 5, 33);
  LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await dorme(900); LOCAL.az = 352; LOCAL.alt = 33; LOCAL.ultimo = 0; await dorme(600);
  const M = LOCAL.met, aberto = id=>document.getElementById(id).classList.contains('on');
  ok('r336', 'com o céu escuro e o radiante no alto, a taxa de agora é a do card: uns 50 por hora das Gemínidas', M.nome === 'GEMÍNIDAS' && M.taxa > 35 && M.taxa < 70 && /GEMÍNIDAS ~\d+ por hora/.test(document.getElementById('localinfo').textContent), M.nome + ' ~' + M.taxa.toFixed(0) + ' por hora');
  { const rv = LOCAL.radVis[0]; let sem = 11; const rnd = ()=>{ sem = (sem*16807) % 2147483647; return sem/2147483647; }; let ruins = 0, n = 0, curtos = 0;
    for(let k = 0; k < 10; k++){ const m = localMeteoro(rv.c, rv.dir, rnd); if(!m) continue; n++;
      const fim = m.R.clone().multiplyScalar(Math.cos(m.D + m.L)).addScaledVector(m.U, Math.sin(m.D + m.L));
      if(Math.abs(m.U.dot(m.R)) > 1e-9 || m.D < 0.12 || m.D > 2.0 || fim.y < 0.03 || m.L <= 0) ruins++;
      if(m.L <= 0.38*Math.sin(m.D) + 0.031) curtos++; }
    ok('r336', 'cada risco nasce acima do horizonte e corre para longe do radiante, mais curto quanto mais perto dele', n >= 6 && ruins === 0 && curtos === n, n + ' riscos · ' + ruins + ' fora da regra');
    await dorme(350);
    { let pior = 0, vistos = 0; for(let i = 0; i < M.vivos.length; i++){ const a = new THREE.Vector3((M.pos[i*12] + M.pos[i*12 + 3])/2, (M.pos[i*12 + 1] + M.pos[i*12 + 4])/2, (M.pos[i*12 + 2] + M.pos[i*12 + 5])/2), b = new THREE.Vector3((M.pos[i*12 + 6] + M.pos[i*12 + 9])/2, (M.pos[i*12 + 7] + M.pos[i*12 + 10])/2, (M.pos[i*12 + 8] + M.pos[i*12 + 11])/2); if(a.distanceTo(b) < 1e-6) continue; vistos++; pior = Math.max(pior, Math.abs(a.clone().cross(b).normalize().dot(M.vivos[i].R))); }
      ok('r336', 'no desenho, o radiante fica no prolongamento de todo risco', vistos >= 3 && pior < 1e-4 && M.linha.visible && M.cab.filter(sp=>sp.visible).length === M.vivos.length, vistos + ' no ar · desvio ' + pior.toExponential(1));
      { const lg = new THREE.Vector3(M.pos[6] - M.pos[9], M.pos[7] - M.pos[10], M.pos[8] - M.pos[11]).length(), px = lg/(655*(LOCAL.fov*G)/Math.max(200, LOCAL.H));
        ok('r336', 'o risco é uma faixa de 2 a 5 pixels de largura na cabeça (a linha de um pixel de aparelho sumia no celular)', px > 1.8 && px < 5.2, px.toFixed(1) + ' px'); } } }
  await dorme(1700);
  ok('r336', 'os riscos somem depois de passar (ninguém fica preso no céu)', M.vivos.length <= 1 && M.cab.filter(sp=>sp.visible).length <= 1, M.vivos.length + ' no ar');
  localFicha('geminidas', 'chuva'); await dorme(250);
  { const bt = document.getElementById('localcardlapso'); ok('r336', 'o card da chuva tem o VER CHOVER', !!bt && /VER CHOVER · 1 s = 1 min/.test(bt.textContent)); clica(bt); await dorme(300); }
  const tA = SIMT.data, nA = M.total, rA = performance.now();
  ok('r336', 'VER CHOVER fecha o card, põe o relógio a 1 s = 1 min e avisa como voltar', LOCAL.lapso === 60 && !aberto('localcard') && /1 S = 1 MIN/.test(document.getElementById('hint').textContent));
  await dorme(9000);
  { const real = (performance.now() - rA)/1000, sim = (SIMT.data - tA)/1000;
    perto('r336', 'em nove segundos o relógio do planetário anda nove minutos', sim/real, 60, 6, ' vezes o tempo real');
    ok('r336', 'e os meteoros caem na taxa: no céu inteiro (2,8 vezes o que um observador vê), uns vinte nesse tempo', M.total - nA >= 5 && M.total - nA <= 60, (M.total - nA) + ' riscos · esperado ' + (M.taxa*MET_CEU/3600*sim).toFixed(1));
    ok('r336', 'o nome do radiante avisa que o tempo está acelerado', [...document.querySelectorAll('#locallbls .llbl.rad')].some(e=>/1 S = 1 MIN/.test(e.textContent))); }
  clica(document.querySelector('#locallbls .llbl.rad')); await dorme(300);
  { const bt = document.getElementById('localcardlapso'); ok('r336', 'tocar no radiante reabre o card, agora com o botão de voltar', !!bt && /VOLTAR AO TEMPO NORMAL/.test(bt.textContent)); clica(bt); await dorme(300); }
  ok('r336', 'e o relógio volta ao tempo normal', LOCAL.lapso === 0 && /TEMPO NORMAL/.test(document.getElementById('hint').textContent));
  { const n1 = M.total; SIMT.data = Date.UTC(2026, 11, 14, 15, 0); await dorme(1500);
    ok('r336', 'de dia não cai meteoro nenhum, nem com o radiante no céu', M.taxa === 0 && M.total === n1, 'taxa ' + M.taxa + ' · ' + (M.total - n1) + ' riscos'); }
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(200);
});
//@ corte localAbre(-23.55, -46.63); await ate(()=>LOCAL.cat6 === 'ok' && !!LOCAL.p6a, 15000); await dorme(500);
/* r338 · AS OCULTAÇÕES, OS COMETAS E A AGENDA. As referências são do JPL Horizons, baixadas antes do código:
   (a) o eclipse do Sol de 6 FEV 2027 visto de São Paulo (Sol e Lua topocêntricos de minuto em minuto, lon -46,63 lat -23,55):
       começa às 14:31:23, máximo às 16:21:39 com 78,1 por cento da área coberta e o Sol a 73,5 graus, termina às 17:59:24 UT;
   (b) quatro ocultações pelas posições topocêntricas de 10 em 10 s: Antares de São Paulo em 28 FEV 2027 (05:00:10 a 05:46:00),
       Alcíone de Lisboa em 5 FEV 2028 (01:41:30 a 02:25:10), Antares da Cidade do Cabo em 14 JUL 2027 (19:56:02 a 21:27:30) e
       Júpiter de Sydney em 19 MAR 2027 (08:33:32 a 09:48:45);
   (c) seis cometas vistos do centro da Terra (RA e Dec astrométricas, graus): Hale-Bopp 1 ABR 1997 26,873 +44,556; Halley
       20 MAR 1986 296,342 -25,807; 67P 15 ABR 2028 43,46 +17,68; Encke 1 FEV 2027 327,24 -7,41; Pons-Brooks 10 ABR 2024
       41,647 +17,452; Wirtanen 16 DEZ 2018 59,016 +20,231.
   As oposições e as elongações são as dos almanaques: Júpiter 11 FEV 2027, Marte 19 FEV 2027, Vênus 47,0 graus a oeste em
   3 JAN 2027, Mercúrio 18,3 graus a leste em 3 FEV 2027. O eclipse parcial da Lua de 12 JAN 2028 tem o máximo às 04:13 UT */
await tenta('r338', 'os eclipses, as ocultações e os planetas da agenda', async ()=>{
  const E = agEclipses(Date.UTC(2026, 11, 28), Date.UTC(2028, 11, 31), -23.55, -46.63), s = E.find(e=>e.solar && Math.abs(e.max - Date.UTC(2027, 1, 6, 16, 22)) < 3600000);
  ok('r338', 'de São Paulo, o eclipse do Sol de 6 FEV 2027 é parcial', !!s && s.classe === 'parcial', E.map(e=>(e.solar ? 'Sol ' : 'Lua ') + e.classe + ' ' + new Date(e.max).toISOString().slice(0, 16)).join(' · '));
  if(s){
    perto('r338', 'começa às 14:31:23 UT (JPL)', (s.ini - Date.UTC(2027, 1, 6, 14, 31, 23))/1000, 0, 60, ' s');
    perto('r338', 'o máximo é às 16:21:39 UT', (s.max - Date.UTC(2027, 1, 6, 16, 21, 39))/1000, 0, 60, ' s');
    perto('r338', 'termina às 17:59:24 UT', (s.fim - Date.UTC(2027, 1, 6, 17, 59, 24))/1000, 0, 60, ' s');
    perto('r338', 'a Lua cobre 78,1 por cento da área do Sol', s.cob*100, 78.1, 1.2, '%');
    perto('r338', 'com o Sol a 73,5 graus de altura', s.alt/G, 73.5, 0.5, '°'); }
  { const l = E.find(e=>!e.solar); ok('r338', 'o eclipse parcial da Lua de 12 JAN 2028 tem o máximo às 04:13 UT, com uns 7 por cento na sombra', !!l && l.classe === 'parcial' && Math.abs(l.max - Date.UTC(2028, 0, 12, 4, 13)) < 4*60000 && l.mg > 0.03 && l.mg < 0.11, l ? new Date(l.max).toISOString().slice(0, 19) + ' · ' + l.mg.toFixed(3) : 'sem'); }
  { const T = agEclipses(Date.UTC(2027, 1, 1), Date.UTC(2027, 1, 12), 35.68, 139.69); ok('r338', 'de Tóquio não há eclipse nesse dia (a sombra passa pela América do Sul e pela África)', T.length === 0, T.length + ' eclipses'); }
  { const L = agEclipses(Date.UTC(2027, 6, 25), Date.UTC(2027, 7, 10), 38.72, -9.14)[0]; ok('r338', 'de Lisboa, o eclipse de 2 AGO 2027 é parcial e grande (a faixa total passa pelo sul da Espanha)', !!L && L.solar && L.classe === 'parcial' && L.cob > 0.85 && L.cob < 0.99, L ? Math.round(L.cob*100) + '% · ' + new Date(L.max).toISOString().slice(0, 16) : 'sem'); }
  /* as ocultações contra o JPL */
  const oc = (nome, lat, lon, ms, id, ini, fim, tol)=>{ const l = ocuBusca(ms - 2*86400000, ms + 2*86400000, lat, lon), e = l.find(x=>x.id === id);
    ok('r338', nome, !!e && Math.abs(e.ini - ini) < tol*1000 && Math.abs(e.fim - fim) < tol*1000, e ? 'some ' + new Date(e.ini).toISOString().slice(11, 19) + ' (' + Math.round((e.ini - ini)/1000) + ' s) · volta ' + new Date(e.fim).toISOString().slice(11, 19) + ' (' + Math.round((e.fim - fim)/1000) + ' s)' : 'não achou · ' + l.map(x=>x.id).join(' ')); return e; };
  const e1 = oc('Antares atrás da Lua vista de São Paulo em 28 FEV 2027: das 05:00:10 às 05:46:00 UT (JPL), com meio minuto de folga', -23.55, -46.63, Date.UTC(2027, 1, 28, 5), 'antares', Date.UTC(2027, 1, 28, 5, 0, 10), Date.UTC(2027, 1, 28, 5, 46, 0), 40);
  oc('Alcíone, das Plêiades, vista de Lisboa em 5 FEV 2028: das 01:41:30 às 02:25:10', 38.72, -9.14, Date.UTC(2028, 1, 5, 2), 'pleiades', Date.UTC(2028, 1, 5, 1, 41, 30), Date.UTC(2028, 1, 5, 2, 25, 10), 45);
  oc('Antares vista da Cidade do Cabo em 14 JUL 2027: das 19:56:02 às 21:27:30', -33.93, 18.42, Date.UTC(2027, 6, 14, 20), 'antares', Date.UTC(2027, 6, 14, 19, 56, 2), Date.UTC(2027, 6, 14, 21, 27, 30), 60);
  oc('Júpiter visto de Sydney em 19 MAR 2027: das 08:33:32 às 09:48:45, com sete minutos de folga (a elipse média do planeta)', -33.87, 151.21, Date.UTC(2027, 2, 19, 9), 'jupiter', Date.UTC(2027, 2, 19, 8, 33, 32), Date.UTC(2027, 2, 19, 9, 48, 45), 420);
  ok('r338', 'a de São Paulo é com a Lua minguante: some na borda clara e volta na escura, e as duas pontas dão para ver', !!e1 && !e1.cresce && e1.visI && e1.visF && /borda clara.*borda escura/.test(ocuTexto(e1)), e1 ? ocuTexto(e1) : '');
  { const c0 = performance.now(), l = ocuBusca(Date.UTC(2027, 0, 1), Date.UTC(2028, 0, 1), -23.55, -46.63); ok('r338', 'um ano de ocultações de um lugar sai em menos de um segundo e meio', performance.now() - c0 < 1500 && l.length >= 1 && l.length < 20, l.length + ' em ' + Math.round(performance.now() - c0) + ' ms'); }
  /* as oposições e as maiores distâncias do Sol */
  const P = agPlanetas(Date.UTC(2026, 11, 28), Date.UTC(2027, 11, 28)), dia = (id, op)=>{ const x = P.find(q=>q.id === id && !!q.op === !!op); return x ? x.ms : 0; }, DIA = 86400000;
  ok('r338', 'Júpiter em oposição em 11 FEV 2027 e Marte em 19 FEV 2027', Math.abs(dia('jupiter', 1) - Date.UTC(2027, 1, 11, 2)) < 1.2*DIA && Math.abs(dia('marte', 1) - Date.UTC(2027, 1, 19, 16)) < 1.2*DIA, new Date(dia('jupiter', 1)).toISOString().slice(0, 13) + ' · ' + new Date(dia('marte', 1)).toISOString().slice(0, 13));
  { const v = P.find(q=>q.id === 'venus'), m = P.find(q=>q.id === 'mercurio');
    ok('r338', 'Vênus a 47 graus a oeste do Sol em 3 JAN 2027 e Mercúrio a 18,3 a leste em 3 FEV 2027', !!v && !v.leste && Math.abs(v.elong - 47.0) < 0.4 && Math.abs(v.ms - Date.UTC(2027, 0, 3, 12)) < 2*DIA && !!m && m.leste && Math.abs(m.elong - 18.3) < 0.4 && Math.abs(m.ms - Date.UTC(2027, 1, 3, 12)) < 2*DIA, (v ? v.elong.toFixed(1) + (v.leste ? ' L ' : ' O ') + new Date(v.ms).toISOString().slice(0, 10) : '') + ' · ' + (m ? m.elong.toFixed(1) + (m.leste ? ' L ' : ' O ') + new Date(m.ms).toISOString().slice(0, 10) : '')); }
});
await tenta('r338', 'os cometas no céu', async ()=>{
  const aberto = id=>document.getElementById(id).classList.contains('on');
  const REF = [['halebopp', Date.UTC(1997, 3, 1), 26.873, 44.556, 0.1], ['halley', Date.UTC(1986, 2, 20), 296.342, -25.807, 0.6], ['p67', Date.UTC(2028, 3, 15), 43.46, 17.68, 0.15], ['encke', Date.UTC(2027, 1, 1), 327.24, -7.41, 0.15], ['ponsbrooks', Date.UTC(2024, 3, 10), 41.647, 17.452, 0.7], ['wirtanen', Date.UTC(2018, 11, 16), 59.016, 20.231, 0.6]];
  for(const r of REF){ const T = localKepler('terra', r[1]), g = cometasGeo(r[1], T, 40).find(c=>c.id === r[0]), q = g ? localEquat(Math.atan2(g.y, g.x), Math.asin(g.z), 23.4392911*G) : null;
    const sep = q ? Math.acos(Math.max(-1, Math.min(1, Math.sin(q.dec)*Math.sin(r[3]*G) + Math.cos(q.dec)*Math.cos(r[3]*G)*Math.cos(q.ra - r[2]*G))))/G : 99;
    ok('r338', ALLBODIES[r[0]].name + ' em ' + new Date(r[1]).toISOString().slice(0, 10) + ' a menos de ' + String(r[4]).replace('.', ',') + ' grau do lugar do JPL', sep < r[4], sep.toFixed(2) + '° · mag ' + (g ? g.mag.toFixed(1) : '?')); }
  { const T = localKepler('terra', Date.UTC(1997, 3, 1)), l = cometasGeo(Date.UTC(1997, 3, 1), T, 40), hb = l.find(c=>c.id === 'halebopp'), T2 = localKepler('terra', Date.UTC(2018, 11, 16)), w = cometasGeo(Date.UTC(2018, 11, 16), T2, 40).find(c=>c.id === 'wirtanen');
    ok('r338', 'o brilho estimado: Hale-Bopp perto de -0,7 em abril de 1997 e Wirtanen perto de 4 em dezembro de 2018', !!hb && Math.abs(hb.mag + 0.7) < 0.4 && !!w && Math.abs(w.mag - 4) < 0.5, (hb ? hb.mag.toFixed(1) : '?') + ' · ' + (w ? w.mag.toFixed(1) : '?')); }
  { const h61 = cometaHelio('halley', Date.UTC(2061, 6, 28, 17, 17), {}), h10 = cometaHelio('halley', Date.UTC(1910, 3, 20, 4, 17), {}), e27 = cometaHelio('encke', Date.UTC(2027, 1, 10, 5, 26), {});
    ok('r338', 'nas outras voltas o periélio cai na data do JPL: Halley em 1910 e em 2061, Encke em 10 FEV 2027', Math.abs(h61.r - 0.586) < 0.002 && Math.abs(h10.r - 0.586) < 0.002 && Math.abs(e27.r - 0.3386) < 0.001, h61.r.toFixed(4) + ' · ' + h10.r.toFixed(4) + ' · ' + e27.r.toFixed(4)); }
  /* no céu de Lisboa em 1 ABR 1997, ao anoitecer */
  SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(1997, 3, 1, 20, 10);
  LOCAL.mundo = 'terra'; localAbre(38.72, -9.14); await ate(()=>LOCAL.on, 8000); LOCAL.tz = 3600; LOCAL.nuvemErro = true; await dorme(700);
  const C = localCalc(SIMT.data, 38.72, -9.14), c = C.cometas.find(x=>x.id === 'halebopp');
  ok('r338', 'de Lisboa, às 20:10 UT, o Hale-Bopp está a uns 23 graus de altura no noroeste, com o Sol 14 graus abaixo do horizonte', !!c && c.alt/G > 18 && c.alt/G < 28 && c.az/G > 295 && c.az/G < 320 && C.sol.alt/G < -12, c ? (c.alt/G).toFixed(0) + '° · az ' + (c.az/G).toFixed(0) : 'sem');
  if(c){ const dS = localDir(C.sol.alt, C.sol.az), dc = localDir(c.alt, c.az), dT = localDir(c.ion[4].alt, c.ion[4].az), dP = localDir(c.poeira[4].alt, c.poeira[4].az);
    ok('r338', 'a cauda de íons aponta para longe do Sol (o Sol, a cabeça e a ponta na mesma linha) e mede de 5 a 30 graus', c.cauda/G > 5 && c.cauda/G <= 30.1 && Math.abs(dS.angleTo(dT) - dS.angleTo(dc) - dc.angleTo(dT)) < 0.5*G, (c.cauda/G).toFixed(1) + '° · desvio ' + ((dS.angleTo(dT) - dS.angleTo(dc) - dc.angleTo(dT))/G).toFixed(2) + '°');
    ok('r338', 'a de poeira sai para o mesmo lado, mais curta e curvada para trás na órbita', dS.angleTo(dP) > dS.angleTo(dc) && dc.angleTo(dP) < c.cauda && dT.angleTo(dP) > 1*G, (dc.angleTo(dP)/G).toFixed(1) + '° · ' + (dT.angleTo(dP)/G).toFixed(1) + '° entre as pontas');
    LOCAL.az = c.az/G; LOCAL.alt = c.alt/G + 6; LOCAL.fov = 50; LOCAL.cam.fov = 50; LOCAL.cam.updateProjectionMatrix(); LOCAL.ultimo = 0; await dorme(600);
    const K = LOCAL.com, rt = [...document.querySelectorAll('#locallbls .llbl')].find(e=>/HALE-BOPP/.test(e.textContent));
    ok('r338', 'no desenho: a coma acesa, as faixas das caudas e o nome com a magnitude embaixo', K.vis.length === 1 && K.vis[0].c.id === 'halebopp' && K.comas[0].visible && !K.comas[1].visible && K.malha.visible && !!rt && /HALE-BOPP · MAG -0,[4-9]/.test(rt.textContent) && /emb/.test(rt.className), rt ? rt.textContent + ' · ' + rt.className : 'sem rótulo');
    { let aceso = 0, torto = 0; for(let k = 0; k < 10; k++){ const i = (k*3 + 1)*3; if(K.cor[i] + K.cor[i + 1] + K.cor[i + 2] > 0.01) aceso++; const v = new THREE.Vector3(K.pos[i], K.pos[i + 1], K.pos[i + 2]); if(Math.abs(v.length() - 690) > 0.5) torto++; }
      ok('r338', 'cada faixa tem o meio aceso, apagando do núcleo para a ponta, na esfera do céu', aceso >= 7 && torto === 0 && K.cor[4] > K.cor[3*3*3 + 4] && K.cor[0] === 0, aceso + ' vértices acesos · ' + torto + ' fora da esfera'); }
    clica(rt); await dorme(300);
    { const tx = document.getElementById('localcard').textContent; ok('r338', 'tocar no cometa abre a ficha com o AGORA, DAQUI: a magnitude estimada, a distância do Sol no céu e a cauda', aberto('localcard') && /HALE-BOPP/.test(tx) && /AGORA, DAQUI/.test(tx) && /magnitude estimada -0,\d · a olho nu/.test(tx) && /a 4\d° do Sol · cauda de uns \d+°/.test(tx), tx.replace(/\s+/g, ' ').slice(0, 200)); }
    localCardFecha(); }
  SIMT.data = Date.UTC(1997, 3, 1, 13, 0); await dorme(500);
  ok('r338', 'de dia o cometa some do céu', LOCAL.com.vis.length === 0 && !LOCAL.com.comas[0].visible && !LOCAL.com.malha.visible);
  SIMT.data = Date.UTC(1997, 3, 1, 17, 0); await dorme(300); clica(document.getElementById('localnoite')); await dorme(900);
  { const el = document.getElementById('localcard'), ln = [...el.querySelectorAll('.lc-alvo')].find(d=>/HALE-BOPP/.test(d.textContent));
    ok('r338', 'o ESTA NOITE lista o cometa, com o brilho e como olhar', /COMETA NESTA NOITE/.test(el.textContent) && !!ln && /Magnitude estimada -0,\d\. A olho nu/.test(ln.textContent), ln ? ln.textContent.slice(0, 150) : 'sem linha');
    if(ln){ clica(ln.querySelector('button')); await dorme(700);
      const cc = localCalc(SIMT.data, 38.72, -9.14), ch = cc.cometas.find(x=>x.id === 'halebopp');
      ok('r338', 'o VER NO CÉU do cometa leva à hora escura em que ele está alto e fecha o campo em volta da cauda', cc.sol.alt/G < -10 && !!ch && ch.alt/G > 10 && Math.abs(LOCAL.alt - ch.alt/G) < 1.5 && LOCAL.fov >= 14 && LOCAL.fov <= 50, 'Sol ' + (cc.sol.alt/G).toFixed(0) + '° · cometa ' + (ch ? (ch.alt/G).toFixed(0) : '?') + '° · campo ' + LOCAL.fov); } }
  localCardFecha(); LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix();
  SIMT.data = Date.UTC(2026, 11, 28, 23, 0); await dorme(500);
  ok('r338', 'em 28 DEZ 2026 nenhum cometa do atlas está ao alcance: o céu fica sem mancha nenhuma', LOCAL.com.vis.length === 0 && localCalc(SIMT.data, 38.72, -9.14).cometas.every(x=>x.mag > 9.5));
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(200);
});
await tenta('r338', 'a agenda do céu de um lugar e a ocultação na luneta', async ()=>{
  const aberto = id=>document.getElementById(id).classList.contains('on');
  SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2026, 11, 28, 15, 0);
  LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await ate(()=>LOCAL.on, 8000); LOCAL.tz = -10800; LOCAL.nuvemErro = true; LOCAL.agCache = null; await dorme(600);
  clica(document.getElementById('localnoite')); await dorme(800);
  const bt = document.getElementById('localcardagenda');
  ok('r338', 'o ESTA NOITE tem a porta da agenda', !!bt && /AGENDA · OS PRÓXIMOS 12 MESES DAQUI/.test(bt.textContent));
  const c0 = performance.now(); clica(bt); await dorme(60);
  ok('r338', 'a agenda abre na hora, dizendo que está calculando, com o ✕ no canto', aberto('localcard') && !!document.getElementById('lcagcalc') && !!document.getElementById('localcardx') && /A AGENDA DO CÉU DESTE LUGAR/.test(document.getElementById('localcard').textContent));
  await ate(()=>!document.getElementById('lcagcalc'), 20000);
  const el = document.getElementById('localcard'), ln = [...el.querySelectorAll('.lc-alvo')], tx = el.textContent, acha = re=>ln.find(d=>re.test(d.textContent));
  ok('r338', 'a lista de doze meses chega em poucos segundos, separada por mês', ln.length >= 18 && ln.length <= 60 && performance.now() - c0 < 9000 && [...el.querySelectorAll('.lc-kind.mes')].map(e=>e.textContent).join(' ').indexOf('JAN 2027 FEV 2027 MAR 2027') === 0 && !window.__agErro, ln.length + ' linhas em ' + Math.round(performance.now() - c0) + ' ms · ' + (window.__agErro || 'sem erro'));
  { const e = acha(/ECLIPSE PARCIAL DO SOL/); ok('r338', 'o eclipse de 6 FEV 2027 com a hora de São Paulo: máximo às 13:21 ou 13:22, das 11:31 às 14:59 ou 15:00, 78 por cento coberto', !!e && /6 FEV · 13:2[12]/.test(e.textContent) && /às 13:2[12], a Lua cobre 7[789]% do Sol, que está a 7[34]° de altura\. Daqui vai das 11:3[12] às (14:59|15:00)/.test(e.textContent) && /filtro de eclipse/.test(e.textContent), e ? e.textContent.slice(0, 190) : 'sem'); }
  ok('r338', 'as oposições de Júpiter (11 FEV) e de Marte (19 ou 20 FEV) e a de Saturno em outubro', !!acha(/JÚPITER EM OPOSIÇÃO1[01] FEV/) && !!acha(/MARTE EM OPOSIÇÃO(19|20) FEV/) && !!acha(/SATURNO EM OPOSIÇÃO1[78] OUT/));
  { const o = acha(/A LUA ESCONDE ANTARES28 FEV/); ok('r338', 'Antares atrás da Lua em 28 FEV, some às 02:00 na borda clara e volta às 02:46', !!o && /some às 02:00 na borda clara, volta às 02:46 na borda escura/.test(o.textContent) && /VER SUMIR NA LUNETA/.test(o.textContent), o ? o.textContent.slice(0, 150) : 'sem'); }
  ok('r338', 'as chuvas que sobem em São Paulo, com a taxa e a Lua (as Quadrântidas, do norte, ficam de fora)', !!acha(/GEMÍNIDAS · PICO1[34] DEZ/) && !!acha(/ETA AQUÁRIDAS · PICO/) && !/QUADRÂNTIDAS/.test(tx) && /Com a Lua \(\d+%\) no céu, uns \d+\./.test(acha(/GEMÍNIDAS/).textContent));
  ok('r338', 'as conjunções na melhor hora do lugar (Vênus e Marte a 0,3 grau em 24 NOV) e Mercúrio e Vênus longe do Sol', !!acha(/VÊNUS E MARTE24 NOV.*a 0,3° um do outro/) && !!acha(/VÊNUS LONGE DO SOL3 JAN.*A 47° do Sol.*de madrugada/) && ln.filter(d=>/MERCÚRIO LONGE DO SOL/.test(d.textContent)).length >= 3);
  ok('r338', 'as linhas vêm em ordem de data e cada uma tem o seu botão', ln.every(d=>!!d.querySelector('button[data-ag]')) && (()=>{ const it = LOCAL.agCache.itens; for(let i = 1; i < it.length; i++) if(it[i].ms < it[i - 1].ms) return false; return it.length === ln.length; })());
  /* o VER do eclipse */
  clica(acha(/ECLIPSE PARCIAL DO SOL/).querySelector('button')); await dorme(700);
  { const C = localCalc(SIMT.data, -23.55, -46.63); ok('r338', 'o VER do eclipse leva o relógio ao máximo, fecha o card e vira o olhar para o Sol mordido', Math.abs(SIMT.data - Date.UTC(2027, 1, 6, 16, 21, 39)) < 90000 && !aberto('localcard') && C.lua.eclSolar === 'parcial' && Math.abs(LOCAL.alt - C.sol.alt/G) < 0.6 && LOCAL.fov === 6, new Date(SIMT.data).toISOString().slice(0, 19) + ' · alt ' + LOCAL.alt.toFixed(1) + ' · campo ' + LOCAL.fov);
    ok('r338', 'e o rótulo do Sol diz ECLIPSE PARCIAL', [...document.querySelectorAll('#locallbls .llbl.sol')].some(e=>/ECLIPSE PARCIAL/.test(e.textContent))); }
  /* de volta: a agenda guardada abre sem calcular, e o ◂ ESTA NOITE volta */
  LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix(); SIMT.data = Date.UTC(2026, 11, 28, 15, 0); await dorme(300);
  localAgendaCard(); await dorme(80);
  ok('r338', 'aberta de novo no mesmo dia, a agenda vem guardada (sem calcular outra vez)', !document.getElementById('lcagcalc') && document.querySelectorAll('#localcard .lc-alvo').length === ln.length);
  clica(document.getElementById('localcardvolta')); await dorme(700);
  ok('r338', 'o ◂ ESTA NOITE volta para o card da noite', /O QUE VER NAS PRÓXIMAS HORAS/.test(document.getElementById('localcard').textContent) && !!document.getElementById('localcardagenda'));
  /* a ocultação na luneta */
  localAgendaCard(); await dorme(80);
  clica([...document.querySelectorAll('#localcard .lc-alvo')].find(d=>/A LUA ESCONDE ANTARES28 FEV/.test(d.textContent)).querySelector('button')); await dorme(900);
  { const e = ocuBusca(Date.UTC(2027, 1, 27), Date.UTC(2027, 2, 1), -23.55, -46.63)[0], nomeE = ()=>[...document.querySelectorAll('#locallbls .llbl.est')].some(x=>x.textContent === 'ANTARES');
    ok('r338', 'VER SUMIR NA LUNETA: a luneta presa na Lua, o campo fechado e o relógio 25 segundos antes de a estrela sumir', LOCAL.segue === 'lua' && LOCAL.fov <= 4 && Math.abs(SIMT.data - (e.ini - 25000)) < 4000 && !aberto('localcard') && /A LUA ESCONDE ANTARES · em 25 segundos o astro some na borda/.test(document.getElementById('hint').textContent) && /LUNETA NA LUA/.test(document.getElementById('localinfo').textContent), new Date(SIMT.data).toISOString().slice(11, 19) + ' · campo ' + LOCAL.fov.toFixed(2));
    const antes = nomeE(); SIMT.data = e.ini + 40000; await dorme(500); const durante = nomeE(); SIMT.data = e.fim + 40000; await dorme(500); const depois = nomeE();
    ok('r338', 'o nome ANTARES está ao lado da Lua antes, some enquanto ela a esconde e volta depois', antes && !durante && depois, antes + ' · ' + durante + ' · ' + depois);
    { const C = localCalc(e.ini + 600000, -23.55, -46.63), o = {}; const sp = ocuSep(ocuAlvos().find(a=>a.id === 'antares'), e.ini + 600000, -23.55, -46.63, localPrecMatriz(e.ini), o);
      ok('r338', 'dez minutos depois a estrela está mesmo atrás do disco (a esfera da Lua tampa o ponto)', sp < o.sd && Math.abs(o.sd - C.lua.ang/2) < 0.0002, (sp/G*60).toFixed(1) + '′ do centro · raio ' + (o.sd/G*60).toFixed(1) + '′'); }
    const fa = LOCAL.fov; LOCAL.fov = 20; LOCAL.cam.fov = 20; await dorme(400);
    ok('r338', 'abrindo o campo além de 12 graus a luneta solta a Lua', LOCAL.segue === null, 'campo ' + fa.toFixed(1) + ' > 20'); }
  /* a novidade leva ao Hale-Bopp na melhor noite do lugar */
  localFecha(); await dorme(300);
  { const nv = NOVIDADES.find(n=>n.b === 'r338'); ok('r338', 'a novidade do r338 existe, com o botão de ver', !!nv && typeof nv.ver === 'function', nv ? nv.t : 'sem a entrada'); }   /* r339 · a conferência cravava o BUILD no r338 e acusaria todo build seguinte */
  NOVIDADES.find(n=>n.b === 'r338').ver(); await ate(()=>LOCAL.on && new Date(SIMT.data).getUTCFullYear() === 1997, 9000);   /* r340 · pela entrada, não pela posição: a novidade seguinte tomou o lugar 0 */ await dorme(700);
  { const C = localCalc(SIMT.data, LOCAL.lat, LOCAL.lon), c = C.cometas.find(x=>x.id === 'halebopp');
    ok('r338', 'o botão da novidade abre o planetário no Hale-Bopp de 1997, na noite em que ele fica alto no escuro do lugar guardado', LOCAL.on && !!c && c.alt/G > 10 && C.sol.alt/G < -10 && LOCAL.com.vis.some(v=>v.c.id === 'halebopp'), new Date(SIMT.data).toISOString().slice(0, 16) + ' · ' + (c ? (c.alt/G).toFixed(0) + '° · mag ' + c.mag.toFixed(1) : 'sem cometa') + ' · lat ' + LOCAL.lat.toFixed(1)); }
  LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix();
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(200);
});
/* r343 · OS COMETAS DE ÓRBITA ABERTA e o espalhamento frontal. Referência baixada do JPL Horizons antes do código (visto do
   centro da Terra, RA e Dec astrométricas em graus, e o brilho que cada um mostrou): McNaught 14 JAN 2007 12h 301,721
   -21,986 (magnitude -5,5, visto de dia) e 20 JAN 23h 309,565 -40,230; Hyakutake 25 MAR 1996 0h 218,725 +53,963
   (magnitude 0, a 0,102 UA) e 15 ABR 44,353 +37,017; Tsuchinshan-ATLAS 9 OUT 2024 12h 194,653 -2,937 (magnitude -4,9,
   com o cometa a 3,5 graus do Sol) e 14 OUT 22h 224,216 +0,245; ATLAS G3 13 JAN 2025 12h 295,530 -16,541 (-3,8);
   3I/ATLAS 29 OUT 2025 12h 202,403 -6,949 e 19 DEZ 2025 6h 161,521 +7,100 */
await tenta('r343', 'os cometas de órbita aberta', async ()=>{
  const REF = [['mcnaught', Date.UTC(2007, 0, 14, 12), 301.72143, -21.98602], ['mcnaught', Date.UTC(2007, 0, 20, 23), 309.56528, -40.22966], ['hyakutake', Date.UTC(1996, 2, 25), 218.72544, 53.96340], ['hyakutake', Date.UTC(1996, 3, 15), 44.35291, 37.01730],
    ['tsuchinshan', Date.UTC(2024, 9, 9, 12), 194.65334, -2.93728], ['tsuchinshan', Date.UTC(2024, 9, 14, 22), 224.21592, 0.24531], ['atlasg3', Date.UTC(2025, 0, 13, 12), 295.52965, -16.54129], ['atlas3i', Date.UTC(2025, 9, 29, 12), 202.40347, -6.94918], ['atlas3i', Date.UTC(2025, 11, 19, 6), 161.52083, 7.10015]];
  const geo = (id, ms)=>cometasGeo(ms, localKepler('terra', ms), 40).find(c=>c.id === id);
  let pior = 0, quem = '', falta = 0;
  for(const r of REF){ const g = geo(r[0], r[1]); if(!g){ falta++; continue; } const q = localEquat(Math.atan2(g.y, g.x), Math.asin(g.z), 23.4392911*G), ra = ((q.ra/G) % 360 + 360) % 360, dec = q.dec/G;
    const sp = Math.acos(Math.max(-1, Math.min(1, Math.sin(dec*G)*Math.sin(r[3]*G) + Math.cos(dec*G)*Math.cos(r[3]*G)*Math.cos((ra - r[2])*G))))/G; if(sp > pior){ pior = sp; quem = r[0]; } }
  ok('r343', 'os cinco cometas de órbita aberta a menos de um quarto de grau do JPL, em nove datas', !falta && pior < 0.25, 'pior ' + pior.toFixed(3) + '° (' + quem + ')' + (falta ? ' · ' + falta + ' sem posição' : ''));
  const m1 = geo('mcnaught', Date.UTC(2007, 0, 14, 12)), m2 = geo('tsuchinshan', Date.UTC(2024, 9, 9, 12)), m3 = geo('tsuchinshan', Date.UTC(2024, 9, 14, 22)), m4 = geo('hyakutake', Date.UTC(1996, 2, 25)), m5 = geo('atlasg3', Date.UTC(2025, 0, 13, 12));
  ok('r343', 'o brilho de cada um na data famosa: McNaught perto de -5, Tsuchinshan -5 entre a Terra e o Sol e 0,4 cinco dias depois, Hyakutake 0, ATLAS G3 -4', !!m1 && m1.mag > -5.7 && m1.mag < -4.6 && !!m2 && m2.mag > -5.8 && m2.mag < -4.5 && !!m3 && m3.mag > -0.2 && m3.mag < 1.0 && !!m4 && Math.abs(m4.mag) < 0.4 && !!m5 && m5.mag > -4.5 && m5.mag < -3.4, [m1, m2, m3, m4, m5].map(x=>x ? x.mag.toFixed(1) : '?').join(' · '));
  ok('r343', 'o espalhamento frontal só entra com o cometa entre a Terra e o Sol: nada de lado ou de frente, 2,3 magnitudes a 31 graus, 6,3 a 7 graus', cometaFrontal(0) === 0 && cometaFrontal(-0.6) === 0 && Math.abs(cometaFrontal(Math.cos(31.46*G)) - 2.32) < 0.1 && Math.abs(cometaFrontal(Math.cos(7*G)) - 6.3) < 0.2, cometaFrontal(Math.cos(31.46*G)).toFixed(2) + ' · ' + cometaFrontal(Math.cos(7*G)).toFixed(2));
  { const a = cometaHelio('hyakutake', Date.UTC(2026, 8, 6), {}), b = cometaHelio('mcnaught', Date.UTC(2026, 8, 6), {}), c = cometaHelio('atlas3i', Date.UTC(2026, 8, 6), {}), p = cometaHelio('mcnaught', COMETAS_ABERTOS.mcnaught.tp, {});
    ok('r343', 'longe do periélio a conta não se perde: em 2026 o Hyakutake a uns 54 UA, o McNaught a 41 e o 3I/ATLAS, na hipérbole, a 11; no periélio, a distância da tabela', Math.abs(a.r - 54.3) < 1.5 && Math.abs(b.r - 40.8) < 1.5 && Math.abs(c.r - 11) < 0.6 && Math.abs(p.r - COMETAS_ABERTOS.mcnaught.q) < 1e-9, a.r.toFixed(1) + ' · ' + b.r.toFixed(1) + ' · ' + c.r.toFixed(1) + ' · ' + p.r.toFixed(6)); }
  { const s = cometaMelhorNoite('mcnaught', -23.55, -46.63), l = cometaMelhorNoite('hyakutake', 38.72, -9.14), d = x=>new Date(x.ms).toISOString().slice(0, 16);
    ok('r343', 'a melhor noite: o McNaught de São Paulo é no crepúsculo de meados de janeiro de 2007, a sudoeste; o Hyakutake de Lisboa é a noite de 25 MAR 1996, alto no céu escuro', !!s && s.crep && s.ms > Date.UTC(2007, 0, 14) && s.ms < Date.UTC(2007, 0, 25) && s.mag < 1 && s.az/G > 210 && s.az/G < 255 && !!l && !l.crep && l.ms > Date.UTC(1996, 2, 23) && l.ms < Date.UTC(1996, 2, 28) && l.alt/G > 40, (s ? d(s) + ' mag ' + s.mag.toFixed(1) + ' az ' + (s.az/G).toFixed(0) : 'nada') + ' · ' + (l ? d(l) + ' alt ' + (l.alt/G).toFixed(0) : 'nada')); }
  ok('r343', 'a passagem de cada um: McNaught 2007, Hale-Bopp 1997, Halley 1986; o 67P e o 3I/ATLAS, que nunca chegam ao binóculo, ficam sem botão', cometaPassagem('mcnaught').ano === 2007 && cometaPassagem('halebopp').ano === 1997 && cometaPassagem('halley').ano === 1986 && cometaPassagem('p67') === null && cometaPassagem('atlas3i') === null && cometaPassagem('terra') === null);
  const guardado = store.get('carto:local', ''); store.set('carto:local', '-23.550,-46.630');
  cometaVerPassagem('mcnaught'); await ate(()=>LOCAL.on && new Date(SIMT.data).getUTCFullYear() === 2007, 9000); await dorme(900);
  { const C = localCalc(SIMT.data, LOCAL.lat, LOCAL.lon), c = C.cometas.find(x=>x.id === 'mcnaught'), hint = document.getElementById('hint').textContent;
    ok('r343', 'VER A PASSAGEM abre o planetário no lugar guardado, no crepúsculo de janeiro de 2007, com o McNaught desenhado e a cauda de dezenas de graus', LOCAL.on && !!c && c.mag < 1 && c.alt/G > 4 && C.sol.alt/G < -4.5 && C.sol.alt/G > -12 && LOCAL.com.vis.some(q=>q.c.id === 'mcnaught') && c.cauda/G > 15 && /EM 2007, NO CREPÚSCULO DESTE LUGAR/.test(hint), new Date(SIMT.data).toISOString().slice(0, 16) + ' · mag ' + (c ? c.mag.toFixed(1) + ' · ' + (c.alt/G).toFixed(0) + '° · cauda ' + (c.cauda/G).toFixed(0) + '°' : '?') + ' · ' + hint.slice(0, 50)); }
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now(); store.set('carto:local', guardado); await dorme(300);
  ACTION('focus', 'mcnaught'); await dorme(500);
  { const b = document.getElementById('cometaver'); ok('r343', 'a ficha do McNaught tem o botão VER A PASSAGEM DE 2007 NO PLANETÁRIO', !!b && /VER A PASSAGEM DE 2007 NO PLANETÁRIO/.test(b.textContent), b ? b.textContent : 'sem botão'); }
  ACTION('focus', 'p67'); await dorme(500); const sem67 = !document.getElementById('cometaver');
  ACTION('focus', 'terra'); await dorme(500);
  ok('r343', 'a do 67P e a da Terra não têm', sem67 && !document.getElementById('cometaver'));
  ST.mapCard = null; uiSync(); await dorme(200);
});
//@ corte localAbre(-23.55, -46.63); await ate(()=>LOCAL.cat6 === 'ok' && !!LOCAL.p6a, 15000); await dorme(500);
/* r344 · O CÉU VISTO DE OUTRO SOL. Os fatos conhecidos de antemão: visto de Alpha Centauri o Sol é uma estrela de magnitude 0,4
   em Cassiopeia e Sírius fica colada em Betelgeuse; visto de TRAPPIST-1e a estrela tem 2,2 graus (quatro vezes o Sol daqui),
   os vizinhos chegam a meio grau, e o Sol é uma estrela fraca no Leão */
await tenta('r344', 'o céu visto de outro sol', async ()=>{
  const Gd = 1/D2R, vx = (X, i)=>[Math.cos(X[i][1])*Math.cos(X[i][0]), Math.cos(X[i][1])*Math.sin(X[i][0]), Math.sin(X[i][1])], sepG = (a, b)=>Math.acos(Math.max(-1, Math.min(1, a[0]*b[0] + a[1]*b[1] + a[2]*b[2])))*Gd;
  ok('r344', 'os nove mundos entram no planetário: os sete de TRAPPIST-1 e os dois de Proxima', ['t1b', 't1c', 't1d', 't1e', 't1f', 't1g', 't1h', 'proximab', 'proximad'].every(k=>LOCAL_MUNDOS[k] && LOCAL_MUNDOS[k].exo && LOCAL_SITIOS[k].length === 5));
  ok('r344', 'o catálogo grande traz a distância de quase todas as estrelas (a paralaxe do Hipparcos)', typeof CEU6 !== 'undefined' && CEU6.filter(x=>x[5] > 0).length > 4900 && Math.abs(CEU6.find(x=>x[4] === 32349)[5] - 8.6) < 0.1 && Math.abs(CEU6.find(x=>x[4] === 91262)[5] - 25) < 0.5, typeof CEU6 !== 'undefined' ? CEU6.filter(x=>x[5] > 0).length + ' de ' + CEU6.length : 'sem catálogo');
  /* TRAPPIST-1e */
  LOCAL.mundo = 't1e'; localAbre(0, 72); await ate(()=>LOCAL.on && !!LOCAL.p6a && !!LOCAL.ceuX, 15000); await dorme(900);
  { const C = localCalcMundo(SIMT.data, LOCAL.lat, LOCAL.lon), X = LOCAL.ceuX, E = exoCeuOrb('trappist'), sol = [-E.s[0], -E.s[1], -E.s[2]], qS = C.exo.ext[0];
    ok('r344', 'o título diz de onde é o céu, e a estrela fica a 18 graus de altura no lugar de abertura', /PLANETÁRIO DE TRAPPIST-1E/.test(document.getElementById('localtit').textContent) && Math.abs(C.sol.alt*Gd - 18) < 0.5, document.getElementById('localtit').textContent + ' · ' + (C.sol.alt*Gd).toFixed(1) + '°');
    perto('r344', 'a estrela TRAPPIST-1 tem 2,17 graus de diâmetro vista do planeta e', C.sol.ang*Gd, 2.17, 0.03, '°');
    ok('r344', 'o Sol é uma estrela de magnitude 5,3, no Leão (a menos de 8 graus de Denébola)', Math.abs(qS.mag - 5.3) < 0.1 && sepG(vx(X, LOCAL.idxDe.denebola), sol) < 8, 'mag ' + qS.mag.toFixed(2) + ' · ' + sepG(vx(X, LOCAL.idxDe.denebola), sol).toFixed(1) + '° de Denébola');
    ok('r344', 'Sírius, a 40 anos-luz dali, cai para a magnitude 2, e Canopus passa a ser a mais brilhante', Math.abs(X[LOCAL.idxDe.sirius][2] - 2.1) < 0.25 && X[LOCAL.idxDe.canopus][2] < -0.5, 'Sírius ' + X[LOCAL.idxDe.sirius][2].toFixed(2) + ' · Canopus ' + X[LOCAL.idxDe.canopus][2].toFixed(2));
    let mx = {}; for(let ms = SIMT.data; ms < SIMT.data + 40*86400000; ms += 900000){ const Cq = localCalcMundo(ms, 0, 0); for(const q of Cq.exo.irm) if(!mx[q.id] || q.ang > mx[q.id]) mx[q.id] = q.ang; }
    ok('r344', 'os vizinhos passam como discos: d e f chegam a 0,55 grau (a nossa Lua tem 0,52), h não passa de 0,11', Math.abs(mx.t1d*Gd - 0.55) < 0.03 && Math.abs(mx.t1f*Gd - 0.55) < 0.03 && Math.abs(mx.t1h*Gd - 0.11) < 0.02, Object.keys(mx).map(k=>k + ' ' + (mx[k]*Gd).toFixed(2)).join(' · '));
    ok('r344', 'a fase de um vizinho é a de verdade: iluminado pela estrela DELE, não por uma luz no infinito', C.exo.irm.every(q=>q.ilum >= 0 && q.ilum <= 1) && C.exo.irm.some(q=>q.ilum > 0.5), C.exo.irm.map(q=>Math.round(q.ilum*100)).join(' '));
    const C2 = localCalcMundo(SIMT.data + 3*86400000, LOCAL.lat, LOCAL.lon);
    ok('r344', 'preso pela maré: três dias depois a estrela está no mesmo lugar do céu', Math.abs(C2.sol.alt - C.sol.alt)*Gd < 0.05 && Math.abs(C2.sol.az - C.sol.az)*Gd < 0.05, ((C2.sol.alt - C.sol.alt)*Gd).toFixed(3) + '°');
    ok('r344', 'o céu é desenhado sem ar: as estrelas ficam com a estrela no alto, e o catálogo grande foi refeito para lá', LOCAL.pB.material.opacity > 0.9 && LOCAL.p6a.geometry.index.count < LOCAL.c6ia.length && LOCAL.solDisco.material.color.getHex() === EXOCEU.trappist.cor, 'brilhantes ' + LOCAL.p6a.geometry.index.count + ' de ' + LOCAL.c6ia.length);
    LOCAL.az = 270; LOCAL.alt = 18; LOCAL.ultimo = 0; await dorme(600);
    ok('r344', 'o nome da estrela e os dos vizinhos aparecem no céu', [...document.querySelectorAll('#locallbls .llbl')].some(x=>/^TRAPPIST-1( |$)/.test(x.textContent)) && [...document.querySelectorAll('#locallbls .llbl')].some(x=>/^TRAPPIST-1[B-H] · /.test(x.textContent)), [...document.querySelectorAll('#locallbls .llbl')].map(x=>x.textContent).filter(x=>/TRAPPIST/.test(x)).join('|')); }
  /* Proxima b */
  LOCAL.mundo = 'proximab'; localAbre(0, 72); await ate(()=>LOCAL.on && LOCAL.ceuDe === 'proxima|1', 9000); await dorme(700);
  { const C = localCalcMundo(SIMT.data, LOCAL.lat, LOCAL.lon), X = LOCAL.ceuX, E = exoCeuOrb('proxima'), sol = [-E.s[0], -E.s[1], -E.s[2]], ex = C.exo.ext;
    ok('r344', 'de Proxima b o Sol tem magnitude 0,4 e fica em Cassiopeia, a 4 graus de Segin', Math.abs(ex[0].mag - 0.4) < 0.05 && Math.abs(sepG(vx(X, LOCAL.idxDe.segin), sol) - 4.1) < 0.6, 'mag ' + ex[0].mag.toFixed(2) + ' · ' + sepG(vx(X, LOCAL.idxDe.segin), sol).toFixed(1) + '°');
    ok('r344', 'Sírius fica colada em Betelgeuse (a menos de 2,5 graus; daqui são 27) e segue a mais brilhante', sepG(vx(X, LOCAL.idxDe.sirius), vx(X, LOCAL.idxDe.betelg)) < 2.5 && X[LOCAL.idxDe.sirius][2] < -1.1, sepG(vx(X, LOCAL.idxDe.sirius), vx(X, LOCAL.idxDe.betelg)).toFixed(1) + '° · mag ' + X[LOCAL.idxDe.sirius][2].toFixed(2));
    ok('r344', 'Alpha Centauri A e B a uns 13 mil UA: magnitudes -6,6 e -5,3, a poucos minutos de arco uma da outra', Math.abs(ex[1].ua - 12850) < 400 && Math.abs(ex[1].mag + 6.65) < 0.15 && Math.abs(ex[2].mag + 5.3) < 0.15 && ex[2].sepA*Gd*60 < 5.5, Math.round(ex[1].ua) + ' UA · ' + ex[1].mag.toFixed(2) + ' e ' + ex[2].mag.toFixed(2) + " · " + (ex[2].sepA*Gd*60).toFixed(1) + "'");
    perto('r344', 'Proxima tem 1,69 grau de diâmetro vista do planeta b e', C.sol.ang*Gd, 1.69, 0.03, '°');
    { const B = exoCeuAcenB(Date.UTC(2026, 0, 1), {}), a = EXOCEU_ACEN.ra*D2R, d = EXOCEU_ACEN.dec*D2R, nN = B.x*(-Math.sin(d)*Math.cos(a)) + B.y*(-Math.sin(d)*Math.sin(a)) + B.z*Math.cos(d), nE = -B.x*Math.sin(a) + B.y*Math.cos(a), k = 206264.8/(EXOCEU_ACEN.ly*63241.077)*4.3653/4.3441;
      ok('r344', 'a órbita de B em volta de A bate com o catálogo de órbitas: 9,3 segundos de arco no ângulo 11,9 em 2026', Math.abs(Math.hypot(nN, nE)*k - 9.29) < 0.15 && Math.abs(((Math.atan2(nE, nN)*Gd + 360) % 360) - 11.9) < 0.6, (Math.hypot(nN, nE)*k).toFixed(2) + '" · ' + ((Math.atan2(nE, nN)*Gd + 360) % 360).toFixed(1) + '°'); } }
  /* a porta e a volta */
  localFecha(); await dorme(300);
  LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await ate(()=>LOCAL.on && LOCAL.ceuDe === '|1', 9000); await dorme(600);
  { let igual = true; for(let i = 0; i < LOCAL.eq6.length; i += 97) if(LOCAL.eq6[i] !== LOCAL.c6eq[i]){ igual = false; break; }
    ok('r344', 'de volta à Terra o céu é o de sempre: as estrelas no lugar, o Sol na cor dele', LOCAL.ceuX === null && igual && LOCAL.p6a.geometry.index.count === LOCAL.c6ia.length && LOCAL.pB.geometry.index.count === LOCAL.cIa.length && LOCAL.solDisco.material.color.getHex() === 0xfff6e0, 'catálogo ' + LOCAL.p6a.geometry.index.count + ' de ' + LOCAL.c6ia.length); }
  localFecha(); await dorme(200);
  { const n = NOVIDADES.find(x=>x.b === 'r344'); ok('r344', 'a novidade do r344 existe, com três linhas e o botão de ver', !!n && n.ls.length === 3 && typeof n.ver === 'function');
    if(n){ n.ver(); await ate(()=>LOCAL.on && LOCAL.mundo === 't1e', 9000); await dorme(300); ok('r344', 'o botão da novidade abre o céu de TRAPPIST-1e', LOCAL.on && LOCAL.mundo === 't1e'); localFecha(); await dorme(200); } }
  LOCAL.mundo = 'terra';
});
/* r345 · O PLANETÁRIO EM QUALQUER SISTEMA, DE PERTO DAS ESTRELAS, E OS DOIS SÓIS DE KEPLER-16 */
await tenta('r345', 'o céu de qualquer sistema', async ()=>{
  const g = x=>x*180/Math.PI, C0 = ms=>localCalcMundo(ms, 0, 0);
  ok('r345', 'a porta existe nos planetas com medidas e nas estrelas do atlas, e não existe nos outros', ['kepler16b:mundo', 'siriusa:perto', 'vegastar:perto', 'barnardb:mundo', 't1e:mundo', 'k16b_star:', 'k16a:', 'terra:', 'marte:'].every(s=>{ const p = s.split(':'); return ALLBODIES[p[0]] && exoCeuPorta(ALLBODIES[p[0]]) === p[1]; }), ['kepler16b', 'siriusa', 'vegastar', 'barnardb', 'k16a'].map(id=>id + '=' + exoCeuPorta(ALLBODIES[id])).join(' '));
  localAbrirPara('kepler16b', true); await ate(()=>LOCAL.on && LOCAL.mundo === 'kepler16b', 9000); await dorme(600);
  { const C = C0(K16_EP), s2 = C.exo.sol2;
    ok('r345', 'o planetário de Kepler-16b abre, com um dia de 24 horas (o planeta não fica preso)', LOCAL.on && LOCAL.mundo === 'kepler16b' && LOCAL_MUNDOS.kepler16b.preso === false && /KEPLER-16B/.test(document.getElementById('localtit').textContent), document.getElementById('localtit').textContent);
    perto('r345', 'a estrela A com 0,45 grau no céu do planeta (quase o Sol do nosso)', g(C.sol.ang), 0.454, 0.01, '°'); perto('r345', 'a estrela B com 0,23 grau', g(s2.ang), 0.234, 0.01, '°');
    /* a conta à parte, no plano: as estrelas no eixo, a 0,2598 UA uma da outra; o planeta 16,51 graus depois da conjunção a 0,7048 UA (no planetário a órbita do planeta é o círculo médio: a elipse de verdade, 16,9 graus e 0,709 UA, daria 7,7) */
    const th = 16.51*Math.PI/180, px = 0.7048*Math.cos(th), py = 0.7048*Math.sin(th), q = 0.22701, rr = 0.2598, vA = [-q*rr - px, -py], vB = [(1 - q)*rr - px, -py], sepC = Math.acos((vA[0]*vB[0] + vA[1]*vB[1])/(Math.hypot(vA[0], vA[1])*Math.hypot(vB[0], vB[1])));
    perto('r345', 'na época as duas a 7,6 graus uma da outra, como a conta no plano manda', g(s2.sep), g(sepC), 0.1, '°');
    perto('r345', 'o Sol visto de lá: magnitude 9,2', C.exo.solMag, 9.21, 0.05, '');
    let mn = 9, fr = false, mx = 0; for(let k = 0; k < 60*48; k++){ const c = C0(K16_EP + k*1800000).exo.sol2; if(c.sep < mn){ mn = c.sep; fr = c.frente; } if(c.sep > mx) mx = c.sep; }
    ok('r345', 'do planeta as duas se eclipsam: em 60 dias B passa na frente de A, e o maior afastamento fica perto de 21 graus', g(mn) < 0.2 && fr === true && g(mx) > 17 && g(mx) < 24, 'menor ' + g(mn).toFixed(3) + '° · maior ' + g(mx).toFixed(1) + '°');
    const a0 = g(C.sol.alt), a12 = g(C0(K16_EP + 12*3600000).sol.alt), a24 = g(C0(K16_EP + 24*3600000).sol.alt);
    ok('r345', 'o sol nasce e se põe: meio dia depois a altura troca de sinal, um dia depois volta', Math.abs(a0 + a12) < 4 && Math.abs(a0 - a24) < 4 && Math.abs(a0) > 10, [a0, a12, a24].map(x=>x.toFixed(0)).join(' ')); }
  SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = K16_EP + 6.2*86400000; exoCeuVer('kepler16b'); await dorme(900);
  { const C = localCalcMundo(SIMT.data, LOCAL.lat, LOCAL.lon), nomes = Array.from(document.querySelectorAll('#localpop .llbl')).map(e=>e.textContent);
    ok('r345', 'o VER abre com a estrela a uns 25 graus e o olhar virado para ela, e o segundo sol é um disco à parte', Math.abs(g(C.sol.alt) - 25) < 4 && Math.abs((((LOCAL.az - g(C.sol.az)) % 360) + 540) % 360 - 180) < 2 && !!LOCAL.sol2 && LOCAL.sol2.visible === (C.exo.sol2.alt > -0.03 && !C.exo.sol2.tras), 'altura ' + g(C.sol.alt).toFixed(1) + ' · B ' + g(C.exo.sol2.alt).toFixed(1));
    ok('r345', 'os nomes das duas estrelas no céu', nomes.some(x=>/KEPLER-16 A/.test(x)) && (C.exo.sol2.alt < 0.01 || nomes.some(x=>/KEPLER-16 B/.test(x))), nomes.filter(x=>/KEPLER/.test(x)).join(' | ')); }
  localFecha(); await dorme(250);
  localAbrirPara('siriusa', true); await ate(()=>LOCAL.on && LOCAL.mundo === 'siriusa' && !!LOCAL.ceuX, 9000); await dorme(500);
  { const C = C0(Date.UTC(2026, 0, 1)), sb = C.exo.ext.find(x=>x.id === 'siriusb'), iP = ESTRELAS_CEU.findIndex(s=>s[0] === 'procyon'), iS = ESTRELAS_CEU.findIndex(s=>s[0] === 'sirius');
    ok('r345', 'o céu de perto de Sírius: o título, e a estrela com o tamanho do nosso Sol (0,533 grau)', /PERTO DE SIRIUS A/.test(document.getElementById('localtit').textContent) && Math.abs(g(C.sol.ang) - 0.533) < 0.006, document.getElementById('localtit').textContent + ' · ' + g(C.sol.ang).toFixed(3));
    perto('r345', 'o Sol visto de Sírius: magnitude 1,9', C.exo.solMag, 1.94, 0.04, '');
    ok('r345', 'Sírius B a uns 29 UA em 2026 (a órbita de 50 anos, perto do ponto mais afastado), brilhando como a Lua cheia', !!sb && sb.ua > 27 && sb.ua < 31.5 && sb.mag < -12 && sb.mag > -13.6, sb ? sb.ua.toFixed(1) + ' UA · mag ' + sb.mag.toFixed(1) : 'sem');
    ok('r345', 'Sírius some do catálogo (é o sol de lá) e Procyon, a 5,2 anos-luz, fica com magnitude -1,3', LOCAL.ceuX[iS][2] === 99 && Math.abs(LOCAL.ceuX[iP][2] + 1.33) < 0.12, 'Sírius ' + LOCAL.ceuX[iS][2] + ' · Procyon ' + LOCAL.ceuX[iP][2].toFixed(2)); }
  /* a órbita de Sírius B e de Procyon B contra a efeméride do catálogo de órbitas (2026: 11,163 segundos de arco em 57,1 graus; 5,101 em 353,7) */
  { const sep = (Q, ano)=>{ const o = exoCeuBin(Q, Date.UTC(2000, 0, 1, 12) + (ano - 2000)*31557600000, {}), a = Q.ra*Math.PI/180, d = Q.dec*Math.PI/180, nN = o.x*(-Math.sin(d)*Math.cos(a)) + o.y*(-Math.sin(d)*Math.sin(a)) + o.z*Math.cos(d), nE = o.x*(-Math.sin(a)) + o.y*Math.cos(a), pc = Q.ly/3.26156; return [Math.hypot(nN, nE)/pc, ((Math.atan2(nE, nN)*180/Math.PI) + 360) % 360]; };
    const s = sep(BINARIAS.sirius, 2026), p = sep(BINARIAS.procyon, 2026);
    ok('r345', 'a órbita medida de Sírius B e de Procyon B dá a separação do catálogo de órbitas em 2026', Math.abs(s[0] - 11.163) < 0.01 && Math.abs(s[1] - 57.1) < 0.4 && Math.abs(p[0] - 5.101) < 0.01 && Math.abs(p[1] - 353.7) < 0.4, 'Sírius ' + s[0].toFixed(3) + '" em ' + s[1].toFixed(1) + '° · Procyon ' + p[0].toFixed(3) + '" em ' + p[1].toFixed(1) + '°'); }
  localFecha(); await dorme(250);
  localAbrirPara('procyons', true); await ate(()=>LOCAL.on && LOCAL.mundo === 'procyons' && !!LOCAL.ceuX, 9000); await dorme(400);
  { const C = C0(Date.UTC(2026, 0, 1)), lu = C.exo.ext.find(x=>x.id === 'viz_estreladeluyten'), pb = C.exo.ext.find(x=>x.id === 'procyonb');
    ok('r345', 'de perto de Procyon: a Estrela de Luyten, invisível daqui, chega a olho nu (a 1,2 ano-luz de lá), e Procyon B aparece', !!lu && lu.mag > 4 && lu.mag < 5.2 && !!pb && pb.mag < -10, (lu ? 'Luyten ' + lu.mag.toFixed(1) : 'sem Luyten') + ' · ' + (pb ? 'B ' + pb.mag.toFixed(1) : 'sem B')); }
  localFecha(); await dorme(250);
  localAbrirPara(SYS.alphacen.star.id, true); await ate(()=>LOCAL.on && LOCAL.mundo === SYS.alphacen.star.id, 9000); await dorme(400);
  { const C = C0(Date.UTC(2026, 0, 1)), b = C.exo.ext.find(x=>x.id === 'acenb'), px = C.exo.ext.find(x=>x.id === 'viz_proximacentauri');
    ok('r345', 'de perto de Alpha Centauri A: o Sol com magnitude 0,5, B a uns 19 UA com -19,5 e Proxima com 4,5', Math.abs(C.exo.solMag - 0.5) < 0.06 && !!b && b.ua > 17 && b.ua < 21 && Math.abs(b.mag + 19.5) < 0.4 && !!px && Math.abs(px.mag - 4.5) < 0.2, 'Sol ' + C.exo.solMag.toFixed(2) + (b ? ' · B ' + b.mag.toFixed(1) + ' a ' + b.ua.toFixed(1) : '') + (px ? ' · Proxima ' + px.mag.toFixed(2) : ' · sem Proxima')); }
  localFecha(); await dorme(250);
  localAbrirPara('barnardb', true); await ate(()=>LOCAL.on && LOCAL.mundo === 'barnardb', 40000); await dorme(600);
  { const ab = LOCAL.on && LOCAL.mundo === 'barnardb', C = ab ? C0(SIMT.data) : null;
    ok('r345', 'Barnard b: o censo desce, o céu abre, o planeta fica preso pela maré e o Sol tem magnitude 1,1', ab && LOCAL_MUNDOS.barnardb.preso === true && Math.abs(C.exo.solMag - 1.15) < 0.06 && g(C.sol.ang) > 3 && g(C.sol.ang) < 6, ab ? 'Sol ' + C.exo.solMag.toFixed(2) + ' · estrela ' + g(C.sol.ang).toFixed(2) + '°' : 'não abriu: ' + document.getElementById('hint').textContent.slice(0, 60)); }
  localFecha(); await dorme(250);
  { const iK = EXO.dados ? EXO.dados.h.findIndex(h=>h[0] === 'KOI-351' || h[0] === 'Kepler-90') : -1, sid = iK >= 0 ? exoSistema(iK) : null, ids = sid ? SYS[sid].bodies.map(b=>b.id) : [], ult = ids[ids.length - 1];
    if(ult){ localAbrirPara(ult, true); await ate(()=>LOCAL.on && LOCAL.mundo === ult && !!LOCAL.p6a && LOCAL.ceuVis > 0 && LOCAL.ceuVis < 4000, 20000); await dorme(700);
      const C = C0(SIMT.data);
      ok('r345', 'de um planeta de Kepler-90, a 2.767 anos-luz: sete vizinhos, o Sol só de telescópio (14,5) e poucas centenas das 5 mil estrelas do nosso céu', LOCAL.on && C.exo.irm.length === 7 && Math.abs(C.exo.solMag - 14.5) < 0.2 && LOCAL.ceuVis > 50 && LOCAL.ceuVis < 900, 'vizinhos ' + C.exo.irm.length + ' · Sol ' + C.exo.solMag.toFixed(1) + ' · ' + LOCAL.ceuVis + ' estrelas');
      ok('r345', 'longe de casa o desenho das constelações descansa, e o aviso diz o que sobra do nosso céu', LOCAL.linhas.visible === false && /ANOS-LUZ DE CASA/.test(document.getElementById('hint').textContent) && /O CATÁLOGO GAIA MOSTRA [\d.]+ ESTRELAS A OLHO NU DAQUI/.test(document.getElementById('hint').textContent) && /AS FIGURAS DO NOSSO CÉU NÃO VALEM AQUI/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent.slice(0, 150));   /* r346 · Kepler-90 ganhou a lista do Gaia: o aviso conta o céu de lá */
      const cod = planetarioCodifica(); localFecha(); await dorme(250);
      delete LOCAL_MUNDOS[ult];   /* quem abre o link ainda não tem o mundo na tabela do planetário */
      planetarioAbreLink(cod); await ate(()=>LOCAL.on && LOCAL.mundo === ult, 9000);
      ok('r345', 'o link do planetário reabre o céu desse mundo do censo', LOCAL.on && LOCAL.mundo === ult, cod.slice(0, 40));
      localFecha(); await dorme(250); }
    else ok('r345', 'o censo tem Kepler-90', false, 'sem o sistema'); }
  ok('r345', 'fechando, o planetário volta à Terra', LOCAL.mundo === 'terra');
  { const n = NOVIDADES.find(x=>x.b === 'r345'); ok('r345', 'a novidade do r345 existe, com três linhas e o botão de ver', !!n && n.ls.length === 3 && typeof n.ver === 'function');
    if(n){ n.ver(); await ate(()=>LOCAL.on && LOCAL.mundo === 'kepler16b', 9000); await dorme(300); ok('r345', 'o botão da novidade abre o céu de Kepler-16b', LOCAL.on && LOCAL.mundo === 'kepler16b'); localFecha(); await dorme(200); } }
  SIMT.data = Date.now(); SIMT.vel = 'real'; SIMT.pausado = false; LOCAL.mundo = 'terra';
});
/* r345 · os botões do planetário: o GPS fica aceso enquanto o lugar é o do aparelho, e o realce do mouse não vale no toque */
await tenta('r345', 'os botões do planetário', async ()=>{
  localAbrirPara('terra', true); await ate(()=>LOCAL.on && LOCAL.mundo === 'terra', 9000); await dorme(300);
  const bg = document.getElementById('localgps'), l0 = [LOCAL.lat, LOCAL.lon], geo = navigator.geolocation, orig = geo && geo.getCurrentPosition;
  if(geo){ geo.getCurrentPosition = fn=>fn({coords:{latitude:-30.03, longitude:-51.23}}); localGps(); await dorme(250);
    ok('r345', 'depois do GPS o botão fica aceso e o lugar é o do aparelho', bg.classList.contains('on') && Math.abs(LOCAL.lat + 30.03) < 0.01 && Math.abs(LOCAL.lon + 51.23) < 0.01, LOCAL.lat + ', ' + LOCAL.lon);
    localVaiPara(l0[0], l0[1]); await dorme(100);
    ok('r345', 'escolher outro lugar apaga o GPS', !bg.classList.contains('on'));
    /* r348 · o aparelho que já diz que a posição está bloqueada: o app nem pede; e os três desfechos do pedido deixam o planetário respondendo */
    if(navigator.permissions && navigator.permissions.query){ const q0 = navigator.permissions.query; let pediu = 0; geo.getCurrentPosition = ()=>{ pediu++; };
      navigator.permissions.query = ()=>Promise.resolve({state:'denied'}); localGps(); await dorme(250);
      ok('r348', 'com a posição bloqueada no aparelho o app não faz o pedido e avisa', pediu === 0 && /BLOQUEADA PARA ESTE SITE/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent.slice(0, 70));
      navigator.permissions.query = ()=>Promise.resolve({state:'prompt'}); localGps(); await dorme(250);
      ok('r348', 'com o pedido pendurado (o aparelho não responde) o planetário segue vivo: o aviso de espera aparece e o ✕ continua lá', pediu === 1 && /PEDINDO A POSIÇÃO/.test(document.getElementById('hint').textContent) && LOCAL.on && !!document.getElementById('localx'), document.getElementById('hint').textContent.slice(0, 50));
      try{ delete navigator.permissions.query; }catch(e){} if(navigator.permissions.query !== q0){ try{ navigator.permissions.query = q0; }catch(e){} } }
    try{ delete geo.getCurrentPosition; }catch(e){ geo.getCurrentPosition = orig; } }
  else ok('r345', 'este navegador tem geolocalização para o teste', false);
  { let solto = false; for(const ss of Array.from(document.styleSheets)){ try{ for(const r of Array.from(ss.cssRules)) if(r.selectorText === '#localpop .lpbtns button:hover') solto = true; }catch(e){} }
    ok('r345', 'o realce do mouse nos botões do planetário não vale no toque (ele grudava no último botão tocado)', !solto); }
  localFecha(); await dorme(200);
});
/* r346 · AS ESTRELAS DE LÁ: para os sistemas da lista o céu de outro sol usa as estrelas do catálogo Gaia que chegam a olho nu
   vistas daquele lugar (tools/ceuviz.js). Conferido por um fato de fora: a 9 anos-luz de TOI-700 fica Alpha Pictoris */
await tenta('r346', 'o céu de outro sol com as estrelas do catálogo Gaia', async ()=>{
  ok('r346', 'os sistemas da lista têm chave, e os que não estão nela não pedem arquivo', CEUVIZ_TEM.length === 25 && ceuVizChave('kepler452') === 'kepler452' && ceuVizChave('sirius') === '' && ceuVizChave('trappist') === '', CEUVIZ_TEM.length + ' sistemas');
  await escrPrepara('toi700');
  { const i = EXO.dados.h.findIndex(h=>h[0] === 'KOI-351'); ok('r346', 'um sistema do censo casa pelo nome da estrela no arquivo (Kepler-90 é KOI-351)', i >= 0 && ceuVizChave('exo_' + i) === 'c_koi351', 'exo_' + i); }
  const idP = SYS.toi700.bodies[0].id;
  localAbrirPara(idP, true); await ate(()=>LOCAL.on && LOCAL.mundo === idP && !!LOCAL.p6a && !!LOCAL.vizDe, 25000); await dorme(900);
  const V = LOCAL.vizDe;
  ok('r346', 'o céu de TOI-700 baixa a lista de lá: mais de 4 mil estrelas até a magnitude 6', !!V && V.n > 4000 && V.n < 6500 && V.mg[V.n - 1] <= 6.01, V ? V.n + ' estrelas, de ' + V.mg[0].toFixed(1) + ' a ' + V.mg[V.n - 1].toFixed(1) : 'sem lista');
  if(V){
    let pior = 0, ord = true; for(let i = 0; i < V.n; i += 23) pior = Math.max(pior, Math.abs(Math.hypot(V.eq[i*3], V.eq[i*3 + 1], V.eq[i*3 + 2]) - 1)); for(let i = 1; i < V.n; i++) if(V.mg[i] < V.mg[i - 1] - 0.001){ ord = false; break; }
    ok('r346', 'as direções são vetores de comprimento 1 e a lista vem da mais brilhante para a mais fraca', pior < 1e-5 && ord, 'pior ' + pior.toExponential(1));
    /* Alpha Pictoris (AR 102,0477, Dec -61,9414, 96,6 anos-luz, magnitude 3,27) vista de TOI-700 (97,095, -65,58, 101,5 anos-luz) */
    const u = (ra, de)=>[Math.cos(de*G)*Math.cos(ra*G), Math.cos(de*G)*Math.sin(ra*G), Math.sin(de*G)], a = u(102.0477, -61.9414), p = u(97.095, -65.58);
    const x = a[0]*96.6 - p[0]*101.5, y = a[1]*96.6 - p[1]*101.5, z = a[2]*96.6 - p[2]*101.5, r = Math.hypot(x, y, z), mEsp = 3.27 + 5*Math.log10(r/96.6);
    const sep = Math.acos(Math.max(-1, Math.min(1, (V.eq[0]*x + V.eq[1]*y + V.eq[2]*z)/r)))/G;
    perto('r346', 'a estrela mais brilhante do céu de TOI-700 é Alpha Pictoris, a 9 anos-luz de lá, com magnitude -2 (a conta refeita aqui)', V.mg[0], mEsp, 0.25, '');
    ok('r346', 'e ela está na direção que a conta manda', sep < 3, sep.toFixed(2) + '° de diferença, a ' + r.toFixed(1) + ' anos-luz');
    ok('r346', 'com a lista na mão o catálogo grande da Terra descansa, e as estrelas com nome ficam', LOCAL.p6a.geometry.index.count === 0 && LOCAL.p6b.geometry.index.count === 0 && LOCAL.pB.geometry.index.count + LOCAL.pF.geometry.index.count > 100 && LOCAL.pVa.geometry.index.count + LOCAL.pVb.geometry.index.count + LOCAL.pVc.geometry.index.count === V.n, 'com nome ' + (LOCAL.pB.geometry.index.count + LOCAL.pF.geometry.index.count));
    await dorme(400);
    { let acima = 0; for(let i = 0; i < V.n; i++) if(LOCAL.posV[i*3 + 1] > 0) acima++; ok('r346', 'perto da metade delas está acima do horizonte', acima > V.n*0.3 && acima < V.n*0.7, acima + ' de ' + V.n); }
    ok('r346', 'o aviso de chegada conta o céu de lá pelo catálogo Gaia', /O CATÁLOGO GAIA MOSTRA [\d.]+ ESTRELAS A OLHO NU DAQUI/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent.slice(0, 130));
  }
  localFecha(); await dorme(300); localAbrirPara('terra', true); await ate(()=>LOCAL.on && LOCAL.mundo === 'terra', 9000); await dorme(700);
  ok('r346', 'de volta ao céu da Terra as estrelas de lá saem e o catálogo grande volta', !LOCAL.pVa && LOCAL.p6a.geometry.index.count + LOCAL.p6b.geometry.index.count > 4500, 'catálogo ' + (LOCAL.p6a.geometry.index.count + LOCAL.p6b.geometry.index.count));
  localFecha(); await dorme(200);
});
/* r349 · O PLANETÁRIO DA TERRA ABRE NO LUGAR DO APARELHO: o botão pergunta ao navegador em que pé está a permissão. Já dada, abre
   direto; nunca respondida, a escolha no globo começa e o pedido sai junto; bloqueada, só a escolha. Resposta atrasada não abre nada */
await tenta('r349', 'o planetário da Terra abre no lugar do aparelho', async ()=>{
  if(!(ACT.kind === 'system' && ST.sys === 'sol')){ gotoSystem('sol'); await ate(()=>ACT.kind === 'system' && ST.sys === 'sol' && !FADEIN && !PREP.hold, 30000); await dorme(600); }
  if(LOCAL.on) localFecha(); if(LOCAL.sel) localSelecao(false); LOCAL.gpsNao = false; await dorme(200);
  const geo = navigator.geolocation, perm = navigator.permissions, aviso = ()=>document.getElementById('hint').textContent;
  if(!geo || !perm || !perm.query){ ok('r349', 'este navegador tem posição e permissões para o teste', false); return; }
  const g0 = geo.getCurrentPosition, q0 = perm.query, loc0 = store.get('carto:local', ''), l0 = [LOCAL.lat, LOCAL.lon];
  const poe = (estado, fn)=>{ perm.query = ()=>Promise.resolve({state:estado}); geo.getCurrentPosition = fn; };
  let pedidos = 0, guarda = null;
  poe('granted', sim=>{ pedidos++; setTimeout(()=>sim({coords:{latitude:-30.03, longitude:-51.23}}), 150); });
  localAbrirPara('terra'); await ate(()=>LOCAL.on, 4000); await dorme(300);
  ok('r349', 'com a posição já permitida, o botão abre o planetário direto no lugar do aparelho, sem passar pela escolha no globo', LOCAL.on && !LOCAL.sel && pedidos === 1 && Math.abs(LOCAL.lat + 30.03) < 0.01 && Math.abs(LOCAL.lon + 51.23) < 0.01 && /PLANETÁRIO NO SEU LUGAR/.test(aviso()), LOCAL.lat + ', ' + LOCAL.lon + ' · ' + aviso().slice(0, 50));
  ok('r349', 'o GPS fica aceso e o lugar guardado', !!LOCAL.gps && document.getElementById('localgps').classList.contains('on') && /^-30\.03/.test(store.get('carto:local', '')), store.get('carto:local', ''));
  localFecha(); await dorme(300);
  pedidos = 0; poe('denied', ()=>{ pedidos++; }); LOCAL.gpsNao = false;
  localAbrirPara('terra'); await dorme(500);
  ok('r349', 'com a posição bloqueada no aparelho, o botão cai direto na escolha do lugar no globo, sem pedir', LOCAL.sel && !LOCAL.on && pedidos === 0 && /TOQUE NUM LUGAR DA TERRA/.test(aviso()), aviso().slice(0, 50));
  localAbrirPara('terra'); await dorme(250);
  ok('r349', 'o botão de novo cancela a escolha', !LOCAL.sel && !LOCAL.on);
  LOCAL.gpsNao = false; pedidos = 0; poe('prompt', (sim, nao)=>{ pedidos++; guarda = [sim, nao]; });
  localAbrirPara('terra'); await dorme(500);
  ok('r349', 'sem resposta anterior, a escolha no globo começa na hora e o pedido sai junto', LOCAL.sel && !LOCAL.on && pedidos === 1 && LOCAL.pedindo === true);
  guarda[0]({coords:{latitude:38.72, longitude:-9.14}}); await dorme(500);
  ok('r349', 'respondido que sim, o planetário abre no lugar do aparelho e a escolha sai', LOCAL.on && !LOCAL.sel && Math.abs(LOCAL.lat - 38.72) < 0.01 && Math.abs(LOCAL.lon + 9.14) < 0.01, LOCAL.lat + ', ' + LOCAL.lon);
  localFecha(); await dorme(300);
  LOCAL.gpsNao = false; guarda = null; localAbrirPara('terra'); await dorme(500); localSelecao(false); await dorme(100);
  if(guarda) guarda[0]({coords:{latitude:10, longitude:10}}); await dorme(400);
  ok('r349', 'a resposta que chega depois de cancelar a escolha não abre nada', !!guarda && !LOCAL.on && !LOCAL.sel && Math.abs(LOCAL.lat - 10) > 1);
  LOCAL.gpsNao = false; guarda = null; localAbrirPara('terra'); await dorme(500); if(guarda) guarda[1]({code:1}); await dorme(300);
  ok('r349', 'recusado, a escolha no globo continua lá', !!guarda && LOCAL.sel && !LOCAL.on && LOCAL.gpsNao === true);
  localSelecao(false); await dorme(100); pedidos = 0; localAbrirPara('terra'); await dorme(350);
  ok('r349', 'e no toque seguinte o app vai direto para a escolha, sem perguntar de novo nesta visita', LOCAL.sel && pedidos === 0);
  localSelecao(false); LOCAL.gpsNao = false; LOCAL.gps = false; localGpsSync();
  try{ delete geo.getCurrentPosition; }catch(e){} if(geo.getCurrentPosition !== g0){ try{ geo.getCurrentPosition = g0; }catch(e){} }
  try{ delete perm.query; }catch(e){} if(perm.query !== q0){ try{ perm.query = q0; }catch(e){} }
  LOCAL.lat = l0[0]; LOCAL.lon = l0[1]; store.set('carto:local', loc0);
  fecharFicha(); await dorme(200); fecharFicha(); await dorme(300);
});
ok('geral', 'fechar tudo devolve o mapa do Sol', !LOCAL.on && ACT.kind === 'system');
