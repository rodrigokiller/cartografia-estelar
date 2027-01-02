/* OS VÍDEOS CURTOS DO PRÓPRIO APP (r368), quadro a quadro: os da /vitrine/ e os de pé para as redes.

   node tools/clipes.js                     a lista
   node tools/clipes.js aneis pc            um clipe deitado (1280 x 720)
   node tools/clipes.js aneis celular       o mesmo, na tela de celular de verdade, com toque (9:16)
   node tools/clipes.js aneis celular pc    os dois
   CLIPE_AMOSTRAS=<pasta>  guarda cinco quadros de cada um, para conferir sem abrir o vídeo
   CLIPE_RASCUNHO=1        meia taxa de quadros: para acertar o enquadramento

   O tempo fica na mão da ferramenta (tools/navegador.js, relogio): cada quadro anda 1/30 de segundo do relógio do app,
   demore o que demorar para desenhar. Por isso o vídeo sai liso em qualquer máquina. Sai em vitrine/v/<clipe>-<tela>.mp4
   com a primeira figura em .jpg. Os roteiros das redes (com a legenda grande e sem os botões) são os de REDE, e saem em
   _notas/videos/, que não vai para o site. Precisa do ffmpeg. */
const fs = require('fs'), path = require('path'), cp = require('child_process'), N = require('./navegador'), R = N.RAIZ;
const RASC = !!process.env.CLIPE_RASCUNHO, FPS = RASC ? 15 : 30, AMOSTRAS = process.env.CLIPE_AMOSTRAS || '';
/* {hash, s: segundos do vídeo, vel: quanto o relógio do app corre, espera: ms de verdade antes de filmar (as imagens chegando),
    antes: JS que prepara, comeca: JS no primeiro quadro, quadro: JS por quadro (k de 0 a 1, i o número)} */
const CLIPES = {
  viagem:  {hash:'corpo=terra&escala=real', s:13, espera:4500, comeca:"sisIr('sgra')", capa:0.85},
  aneis:   {hash:'aneis', s:14, espera:2500, comeca:"palVai(0, true)", quadro:"palVai(k*0.995, true)", capa:0.12},
  dentro:  {hash:'dentro=terra', s:12, antes:"DD.vista = 'mundo'; palVai(0, true); palMonta()", espera:3000, quadro:"if(k > 0.2 && DD.vista !== 'auto'){ DD.vista = 'auto'; palMonta(); } palVai(Math.max(0, (k - 0.3)/0.7)*0.99, true)", capa:0.1},
  descida: {hash:'descida=huygens', s:14, espera:3500, comeca:"palVai(0.03, true)", quadro:"palVai(0.03 + 0.97*Math.min(1, k/0.86), true)", capa:0.75},
  sol:     {hash:'vidadosol=0~terra', s:11, espera:2500, comeca:"vsVai(vsP(0), true)", quadro:"vsVai(vsP(0) + (vsP(7582) - vsP(0))*Math.min(1, k/0.93), true)", capa:0.93},
  eras:    {hash:'eras=250', s:11, espera:4500, comeca:"erVai(ERA.p, true); window.__p0 = ERA.p", quadro:"erVai(__p0 + (0.752 - __p0)*k, true)", capa:0.05},
  radio:   {hash:'radio=berlim', s:10, espera:3500, comeca:"rdVaiMs(Date.UTC(1937, 0, 1), true)", quadro:"rdVaiMs(Date.UTC(1937, 0, 1) + (Date.UTC(2027, 0, 1) - Date.UTC(1937, 0, 1))*Math.min(1, k/0.9), true)", capa:0.9},
  eclipse: {hash:'eclipse=porto-alegre', s:9, espera:1800, comeca:"ECC.parou = true; palVai(0, true)", quadro:"ECC.parou = true; palVai(ECC.pm*(1 - Math.pow(1 - Math.min(1, k/0.85), 1.6)), true)", capa:0.95},
  lua:     {hash:'momento=terranasce', s:12, vel:1.6, espera:7000, comeca:"TRAJ.prog = trajProgDeMs(Date.UTC(1968, 11, 24, 16, 36, 28)); TRAJ.pausado = false", capa:0.95},
  io:      {hash:'sistema=sol', s:11, vel:0.95, antes:"ceulAbre('io', true)", espera:6500, comeca:"ceulVolta(true)", capa:0.4},
  andromeda:{hash:'relogio=3600~acerta', s:13, espera:5000, comeca:"RGT.cam = 'duas'; RGT.vel = 5; RGT.pausado = false", capa:0.45},
  foto:    {hash:'foto=adeussaturno', s:9, antes:"setTimeout(()=>{ try{ cortinaAbre(); }catch(e){ __err.push(e.message); } }, 4500)", espera:8000, quadro:"if(DENTRO.cort){ DENTRO.cort.pega = true; DENTRO.cort.x = 0.5 + 0.4*Math.cos(k*Math.PI*2); cortinaPoe(); }", capa:0.5},
  mapa:    {hash:'sistema=sol', s:10, espera:2500, comeca:"SIMT.pausado = false; SIMT.vel = 'semana'; window.__y = CAM.yaw", quadro:"CAM.yaw = __y + 0.5*k; CAM.pitch = 0.55 + 0.25*k; CAM.dist = (innerWidth < innerHeight ? 74 : 62) - 14*k", capa:0.5}
};
/* tudo o que é do painel some: sobra a cena */
const SEMPAINEL = '#topbar,#topright,#navpod,#simclock,#panel,#reguabar,.chev,.corner,#solflare,#diagchip,#labels,#palbaixo,#paltopo,#palfrase,#palmais,#palolha,#palx,#palnome,#eras>*:not(#ernomes),#vstopo,#vsbaixo,#vsfrase,#vsolha,#vsbar,#vsnome,#vsx,#vstoque~*:not(#vschao):not(#vsnomes),#rdtop,#rdfrase,#rdbaixo,#rgtop,#rgfrase,#rgbaixo,#bordotop,#bordobaixo,#bordonome,#bordofoto,#bordofotob,#trajclock,#localpop .lphead,#localbussola,#localmapa,#localinfo,#localcard{visibility:hidden!important}';
CLIPES.abertura = {hash:'corpo=terra&escala=real', s:13, espera:4500, comeca:"sisIr('sgra')", css:SEMPAINEL, capa:0.9};
/* OS VÍDEOS DE PÉ PARA AS REDES: 1080 x 1920, sem o painel, com legenda grande. legendas: [começo em segundos, fim, texto]. O
   endereço entra sozinho nos últimos segundos. Sem som: a música se põe no aplicativo de cada rede */
const REDE = {
  'rede-eclipse': {hash:'eclipse=sao-paulo', s:19, espera:1800, css:SEMPAINEL, fim:'universatlas.com/eclipse', antes:"window.__c = [['São Paulo', 0], ['Rio de Janeiro', 5.2], ['Porto Alegre', 8.8], ['Chuí', 12.4]].map(q=>[LOCAL_CIDADES.findIndex(c=>c[0] === q[0]), q[1]]); window.__q = 0; eccTroca({i:__c[0][0]}); ECC.parou = true; palVai(0, true)",
    quadro:"const s = k*19; let j = 0; while(j < 3 && s >= __c[j+1][1]) j++; if(j !== __q){ __q = j; eccTroca({i:__c[j][0]}); } const a = __c[j][1], d = j ? 1.6 : 3.4, u = Math.min(1, Math.max(0, (s - a)/d)); ECC.parou = true; palVai(ECC.pm*((j ? 0.55 : 0) + (j ? 0.45 : 1)*(1 - Math.pow(1 - u, 2))), true)",
    legendas:[[-1, 3.2, 'Sábado de Carnaval, a Lua vai morder o Sol'], [3.5, 5.1, 'São Paulo, 13h21'], [5.4, 8.7, 'Rio de Janeiro, 13h29'], [9, 12.3, 'Porto Alegre, 12h56'], [12.6, 16.2, 'No Chuí ele vira um anel'], [16.4, 19, 'E na sua cidade?']]},
  'rede-sol': {hash:'vidadosol=0~terra', s:17, espera:2500, css:SEMPAINEL, fim:'universatlas.com', quadro:"const u = Math.max(0, Math.min(1, (k - 0.12)/0.7)); vsVai(vsP(0) + (vsP(7582) - vsP(0))*u, true)", legendas:[[-1, 2.6, 'Este é o tamanho do Sol no nosso céu'], [3, 6.2, 'Daqui a 1 bilhão de anos, os mares secam'], [6.6, 10.2, 'Ele gasta o combustível e começa a inchar'], [10.6, 14, 'Até tomar o céu inteiro'], [14.2, 17, 'Aí a Terra derrete']]},
  'rede-terra': {hash:'dentro=terra', s:19, espera:3000, css:SEMPAINEL, fim:'universatlas.com', antes:"DD.vista = 'mundo'; palVai(0, true); palMonta()", quadro:"if(k > 0.17 && DD.vista !== 'auto'){ DD.vista = 'auto'; palMonta(); } palVai(Math.max(0, Math.min(1, (k - 0.24)/0.62))*0.995, true)", legendas:[[-1, 3, 'A Terra, cortada ao meio'], [3.6, 7, 'O furo mais fundo que já fizemos tem 12 km'], [7.3, 9.6, 'Faltam 6.359 km'], [10, 13, 'Um mar de ferro derretido'], [13.4, 16.4, 'E no meio, uma bola sólida, pouco menor que a Lua'], [16.6, 19, 'Desça você mesmo']]},
  'rede-buraco': {hash:'corpo=terra&escala=real', s:19, espera:4500, css:SEMPAINEL, fim:'universatlas.com', comeca:"1", quadro:"if(k > 0.1 && !window.__foi){ window.__foi = 1; sisIr('sgra'); }", legendas:[[-1, 2.2, 'Você está aqui'], [3, 5.4, 'Aqui está o Sol'], [6, 8.8, 'E aqui, centenas de bilhões de sóis'], [9.4, 12, 'No meio deles mora isto'], [13, 16, 'O buraco negro da nossa galáxia'], [16.3, 19, 'Vá até lá, num zoom só']]},
  'rede-pangeia': {hash:'eras=250', s:17, espera:4500, css:SEMPAINEL, fim:'universatlas.com', comeca:"erVai(ERA.p, true); window.__p0 = ERA.p", quadro:"erVai(__p0 + (0.752 - __p0)*Math.max(0, Math.min(1, (k - 0.16)/0.66)), true)", legendas:[[-1, 3, 'O Brasil já foi grudado na África'], [3.4, 6.6, 'Era tudo uma terra só: a Pangeia'], [7, 10.6, 'Há 130 milhões de anos ela rachou aqui'], [11, 14, 'E o Atlântico abriu no meio'], [14.3, 17, 'Por onde a sua cidade andou?']]},
  'rede-aneis': {hash:'aneis', s:19, espera:2500, css:SEMPAINEL, fim:'universatlas.com', comeca:"palVai(0, true)", quadro:"palVai(Math.max(0, Math.min(1, (k - 0.1)/0.74))*0.995, true)", legendas:[[-1, 2.8, 'De longe, parece um disco liso'], [3.2, 6.6, 'São 280 mil km de ponta a ponta'], [7, 10, 'E uns 10 metros de espessura'], [10.4, 13, 'Luas passam e fazem ondas'], [13.6, 16.4, 'De perto, é isto: blocos de gelo'], [16.6, 19, 'Entre lá no meio']]},
  'rede-tita': {hash:'descida=huygens', s:19, espera:3500, css:SEMPAINEL, fim:'universatlas.com', comeca:"palVai(0.03, true)", quadro:"palVai(0.03 + 0.97*Math.max(0, Math.min(1, (k - 0.04)/0.82)), true)", legendas:[[-1, 2.8, 'Em 2005, uma sonda caiu aqui'], [3.2, 6, 'Esta é Titã, uma lua de Saturno'], [6.4, 9.4, 'Ela desceu por duas horas e meia na névoa'], [9.8, 12.8, 'E apareceram rios. De metano'], [13.2, 16.2, 'O chão: 180 graus abaixo de zero'], [16.5, 19, 'Desça pela mesma janela']]},
  'rede-marte': {hash:'descida=perseverance', s:19, espera:5500, css:SEMPAINEL, fim:'universatlas.com', comeca:"palVai(0.02, true)", quadro:"const q = k*19, u = q < 8.3 ? Math.max(0, q - 0.6)/7.7*0.49 : q < 12.2 ? 0.49 + (q - 8.3)/3.9*0.125 : Math.min(1, 0.615 + (q - 12.2)/4.2*0.385), p = 0.02 + 0.98*u, s = dsT(p); DS.vista = s > 262 && s < 334 ? 'cima' : 'auto'; palVai(p, true)", legendas:[[-1, 2.8, 'Sete minutos para não bater em Marte'], [3.2, 6, 'A nave chega a 19 mil km por hora'], [6.3, 8.2, 'E o ar quase não freia'], [8.7, 12.2, 'O paraquedas abre, com um recado em código', 62], [12.6, 16, 'E alguém tem que escolher onde pousar'], [16.4, 19, 'Desça com a Perseverance']]},
  'rede-radio': {hash:'radio=berlim', s:18, espera:3500, css:SEMPAINEL, fim:'universatlas.com', comeca:"rdVaiMs(Date.UTC(1937, 0, 1), true)", quadro:"rdVaiMs(Date.UTC(1937, 0, 1) + (Date.UTC(2027, 0, 1) - Date.UTC(1937, 0, 1))*Math.max(0, Math.min(1, (k - 0.1)/0.68)), true)", legendas:[[-1, 2.8, 'Em 1936, um sinal de TV saiu da Terra'], [3.2, 6, 'Ele nunca mais parou'], [6.4, 9.6, 'Cada ponto aceso é uma estrela que já recebeu'], [10, 13, 'Centenas delas têm planetas'], [13.4, 15.6, 'Hoje ele está a 90 anos-luz'], [15.8, 18, 'E o dia em que você nasceu?']]},
  'rede-io': {hash:'sistema=sol', s:17, vel:0.58, antes:"ceulAbre('io', true)", espera:6500, css:SEMPAINEL + '#localpop,#localwrap{border:0!important;box-shadow:none!important}#localpop{padding:0!important}', fim:'universatlas.com', comeca:"ceulVolta(true)", legendas:[[-1, 2.8, 'O céu de Io, uma lua de Júpiter'], [3.2, 6.2, 'Júpiter fica parado lá em cima'], [6.6, 9.8, 'Quase 40 vezes mais largo que a nossa Lua'], [10.2, 13.6, 'E muda de fase em menos de dois dias'], [14, 17, 'Fique em pé lá']]},
  'rede-nascer': {hash:'momento=terranasce', s:18, vel:1.15, espera:7000, css:SEMPAINEL, fim:'universatlas.com', comeca:"TRAJ.prog = trajProgDeMs(Date.UTC(1968, 11, 24, 16, 36, 12)); TRAJ.pausado = false", legendas:[[-1, 2.8, 'Véspera de Natal de 1968'], [3.2, 6.2, 'Três pessoas dão a volta na Lua'], [6.6, 9.4, 'E então a Terra nasce'], [9.8, 13.4, 'Ninguém tinha visto isso com os próprios olhos'], [14, 18, 'Olhe pela mesma janela']]}
};
const LEGENDA = "#rleg{position:fixed;left:7%;right:7%;top:12.5%;z-index:100000;text-align:center;font:700 33px/1.12 'Chakra Petch',sans-serif;color:#fff;text-wrap:balance;text-shadow:0 2px 3px #000,0 0 22px #000,0 0 44px #000}#rfim{position:fixed;left:0;right:0;bottom:21%;z-index:100000;text-align:center;font:600 24px/1.2 'Chakra Petch',sans-serif;color:#05070c;text-shadow:none}#rfim b{background:#ffb454;padding:9px 16px;display:inline-block;font-weight:700}";
const LIMPA = '#tut,#tutcaixa,#nowplay,#mtoast,#phototoast,#tip,#solalerta,#hint{display:none!important}';
const TELAS = {pc:{w:1280, h:720, dpr:1, celular:false, vf:'scale=1280:720', crf:27}, celular:{w:432, h:768, dpr:1.6667, celular:true, vf:'scale=720:1280', crf:27}};

async function filma(id, tela){
  const C = CLIPES[id] || REDE[id], T = TELAS[tela], rede = !!REDE[id], dir = rede ? path.join(R, '_notas', 'videos') : path.join(R, 'vitrine', 'v'), nome = rede ? id : id + '-' + tela, sai = path.join(dir, nome + (RASC ? '-rascunho' : '') + '.mp4'), t0 = Date.now();
  fs.mkdirSync(dir, {recursive:true}); if(AMOSTRAS) fs.mkdirSync(AMOSTRAS, {recursive:true});
  const a = await N.abre({hash:C.hash, w:T.w, h:T.h, dpr:rede ? 2.5 : T.dpr, celular:T.celular, relogio:true}), c = a.cdp;
  try{
    await c.eval(`(function(){ ['boasvindas','linhadotempo','subsis','busca','comparar','registro','satvivo','ceulocal','ladrilhos'].forEach(k=>TUT.v.add(k)); try{ tutFecha(); }catch(e){} const s = document.createElement('style'); s.textContent = ${JSON.stringify(LIMPA + (C.css || '') + (rede ? LEGENDA : ''))}; if(${rede}){ const l = document.createElement('div'), q = document.createElement('div'); l.id = 'rleg'; q.id = 'rfim'; q.innerHTML = '<b>' + ${JSON.stringify(C.fim || '')} + '</b>'; q.style.opacity = 0; document.body.append(l, q); renderer.setPixelRatio(2.2); } document.head.appendChild(s); window.__amo = 1; return 1; })()`);
    if(C.antes) await c.eval('(function(){ ' + C.antes + ' ; return 1; })()');
    await N.dorme(C.espera || 2000); await c.send('Animation.enable').catch(()=>{});
    await c.eval('__V.liga(); 1'); if(C.comeca) await c.eval('(function(){ ' + C.comeca + ' ; return 1; })()');
    const n = Math.round(C.s*FPS), dt = 1000/FPS*(C.vel || 1), ff = cp.spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', (rede ? 'scale=1080:1920' : T.vf) + ':flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(rede ? 22 : T.crf), '-movflags', '+faststart', sai], {stdio:['pipe', 'inherit', 'inherit']});
    const fim = new Promise((ok, erro)=>ff.on('close', x=>x ? erro(new Error('ffmpeg ' + x)) : ok())); let tR = Date.now();
    for(let i = 0; i < n; i++){
      if(C.quadro) await c.eval('(function(k, i){ ' + C.quadro + ' ; return 1; })(' + (i/(n - 1)) + ',' + i + ')');
      if(rede){ const s = i/FPS, L = (C.legendas || []).find(x=>s >= x[0] && s <= x[1]), op = L ? Math.min(1, (s - L[0])/0.22, (L[1] - s)/0.22 + (L[1] >= C.s ? 9 : 0)) : 0, of = Math.max(0, Math.min(1, (s - (C.s - 2.8))/0.3)); await c.eval(`(()=>{ const l = document.getElementById('rleg'); l.textContent = ${JSON.stringify(L ? L[2] : '')}; l.style.opacity = ${op.toFixed(3)}; l.style.top = '${L && L[3] || 12.5}%'; document.getElementById('rfim').style.opacity = ${of.toFixed(3)}; return 1; })()`); }
      await c.eval('__V.passo(' + dt + ')'); if(i % 12 === 11){ const d = (Date.now() - tR)/12; tR = Date.now(); c.send('Animation.setPlaybackRate', {playbackRate:Math.max(0.05, Math.min(4, dt/d))}).catch(()=>{}); }
      const q = Buffer.from((await c.send('Page.captureScreenshot', {format:'jpeg', quality:93, optimizeForSpeed:true})).data, 'base64'); if(!ff.stdin.write(q)) await new Promise(ok=>ff.stdin.once('drain', ok));
      if(AMOSTRAS && [0, 1, 2, 3, 4].some(j=>i === Math.round(j*(n - 1)/4))) fs.writeFileSync(path.join(AMOSTRAS, nome + '_' + String(i).padStart(4, '0') + '.jpg'), q);
      if(!RASC && !rede && i === Math.round((C.capa === undefined ? 0.7 : C.capa)*(n - 1))) cp.spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'mjpeg', '-i', '-', '-vf', T.vf, '-q:v', '5', path.join(dir, nome + '.jpg')], {input:q});
    }
    ff.stdin.end(); await fim; const er = await c.eval('JSON.stringify(__err.slice(0, 3))');
    console.log(nome + ' · ' + n + ' quadros · ' + (fs.statSync(sai).size/1048576).toFixed(2) + ' MB · ' + ((Date.now() - t0)/1000).toFixed(0) + ' s' + (er === '[]' ? '' : ' · ERROS ' + er));
  }finally{ a.fecha(); }
}
(async ()=>{
  const q = process.argv.slice(2), ids = q.filter(x=>CLIPES[x] || REDE[x]), telas = q.filter(x=>TELAS[x]);
  if(!ids.length){ console.log('clipes: ' + Object.keys(CLIPES).join(', ') + '\nredes: ' + Object.keys(REDE).join(', ')); process.exit(0); }
  for(const id of ids) for(const tela of REDE[id] ? ['celular'] : telas.length ? telas : ['pc', 'celular']) await filma(id, tela);
  process.exit(0);
})().catch(e=>{ console.error('FALHA: ' + e.message); process.exit(1); });
