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
ok('geral', 'fechar tudo devolve o mapa do Sol', !LOCAL.on && ACT.kind === 'system');
