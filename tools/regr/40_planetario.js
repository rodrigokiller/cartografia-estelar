//@ hash=sistema=sol
//@ lang=pt-BR
//@ tempo=240
/* O PLANETÁRIO: o céu de um lugar da Terra, da Lua e de Marte. Abre, carrega as 5 mil estrelas, confere os
   eclipses do catálogo pelo céu local, ESTA NOITE, as passagens da ISS (contra uma fonte de fora), o link do céu,
   o fuso do lugar e o mapa grande. */
const G = Math.PI/180, clica = el=>el && el.dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true}));
const digita = (id, txt)=>{ const e = document.getElementById(id); e.value = txt; e.dispatchEvent(new Event('input', {bubbles:true})); };
const AGORA = Date.now();

/* 1 · abrir em São Paulo */
localAbre(-23.55, -46.63); await dorme(600);
ok('r287', 'o planetário abre em São Paulo, com renderizador próprio', LOCAL.on && !!LOCAL.r && /PLANETÁRIO/.test(document.getElementById('localtit').textContent), document.getElementById('localtit').textContent);
ok('r297', 'cabeçalho: APONTAR, GPS, ESTA NOITE, ISS, HUD, data, ⧉ e ✕', ['localsens', 'localgps', 'localnoite', 'localiss', 'localhud', 'localdata', 'localvista', 'localx'].every(i=>!!document.getElementById(i)), document.getElementById('localnoite').textContent);
ok('r312', 'o botão chama ESTA NOITE', /ESTA NOITE/.test(document.getElementById('localnoite').textContent));
await ate(()=>LOCAL.cat6 === 'ok' && !!LOCAL.p6a, 15000);
{ const n = typeof CEU6 !== 'undefined' ? CEU6.length : 0, cnt = o=>(o && o.geometry && o.geometry.index) ? o.geometry.index.count : 0, pts = cnt(LOCAL.p6a) + cnt(LOCAL.p6b);
  ok('r289', 'as 5.044 estrelas do catálogo de Yale entram no céu', n === 5044 && pts === 5044, n + ' no catálogo · ' + pts + ' pontos desenhados (' + cnt(LOCAL.p6a) + ' brilhantes)'); }
ok('r298', 'a faixa da Via Láctea está no céu do planetário', !!LOCAL.via);
{ const lb = document.getElementById('locallbls'); ok('r289', 'rótulos clicáveis no céu (horizonte, astros, estrelas)', lb && lb.children.length >= 6, lb ? lb.children.length + ' rótulos' : ''); }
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
  perto('r302', 'a fração iluminada do planetário é a mesma do relógio', C.lua.ilum*100, f.ilum*100, 0.8, '%'); }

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
ok('geral', 'fechar tudo devolve o mapa do Sol', !LOCAL.on && ACT.kind === 'system');
