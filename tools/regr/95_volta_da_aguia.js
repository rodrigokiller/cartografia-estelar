//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=110
/* A VOLTA DA ÁGUIA (r359): a subida do módulo, o encontro com a cápsula, a quinta foto e a Apollo 13 atrás da Lua. O que se confere vem de
   fora: as alturas que Buzz Aldrin leu no rádio durante a subida (Apollo 11 Lunar Surface Journal), a hora em que Collins viu a Terra
   nascer e a da acoplagem (Flight Journal), a própria foto AS11-44-6642 medida ponto a ponto, e os horários da Apollo 13 atrás da Lua. */
const GR = Math.PI/180, D = DENTRO, PE = 0.0003048, V3 = ()=>new THREE.Vector3();
const corpo = id=>D.corpos.find(c=>c.id === id), cap = ()=>document.getElementById('bordocap').textContent, agora = ()=>trajMs(TRAJ.prog), topo = ()=>document.getElementById('bordotop').textContent.replace(/\s+/g, ' ');
const naLua = ()=>{ const lv = TRAJ.luaViz, p = lv.worldToLocal(BORDO_P.clone()), r = p.length(); return [r/ESCR_UA*AU_KM - GEO_RL, Math.asin(p.y/r)/GR, Math.atan2(-p.z, p.x)/GR, p.clone().multiplyScalar(1/ESCR_UA*AU_KM)]; };
const alturaTerra = ()=>{ const l = corpo('lua'), e = corpo('terra'); return l.n.angleTo(e.n)/GR - 90 + Math.acos(Math.min(1, l.r/l.d))/GR; };
const momento = async id=>{ momentoAbre(id); await ate(()=>D.on && D.mom && D.mom.id === id && !MOM_VEU, 20000); await dorme(350); };
const naHora = async ms=>{ TRAJ.passo = null; TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(ms); await dorme(240); };
const passo = async s=>{ const a = agora(), q = performance.now(); await dorme(s*1000); return (agora() - a)/(performance.now() - q); };
const sai = async ()=>{ if(D.on) dentroLiga(false); if(TRAJ) trajCancelar(); await ate(()=>!TRAJ, 5000); fecharFicha(); await dorme(250); };
/* a hora em que uma conta troca de sinal, entre dois instantes */
const vira = async (f, a, b)=>{ await naHora(a); const s = f() > 0; for(let i = 0; i < 9; i++){ const m = (a + b)/2; await naHora(m); if((f() > 0) === s) a = m; else b = m; } return (a + b)/2; };
/* onde a Águia cai na tela, em pontos, com o quadro dela */
const naTela = ()=>{ const A = AGUIA, c = canvas.getBoundingClientRect(), v = A.g.position.clone().project(A.cam); return [c.left + (v.x + 1)/2*c.width, c.top + (1 - v.y)/2*c.height, v.z]; };
//@ comeco
await tenta('r359', 'a Águia sobe', async ()=>{
  await momento('subidaaguia'); const G = TRAJ.geo, tD = (G.jd0 + G.ev.deco - 2440587.5)*86400000;
  ok('r359', 'A ÁGUIA SOBE abre dentro do módulo, no chão, segundos antes de decolar', D.modulo && TRAJ.id === 'apollo11' && (tD - agora())/1000 > -25 && (tD - agora())/1000 < 9 && naLua()[0] < 0.6, ((tD - agora())/1000).toFixed(0) + ' s antes, a ' + (naLua()[0]*1000).toFixed(0) + ' m');
  perto('r359', 'a decolagem é às 17h54min01s UTC de 21 JUL 1969', (tD - Date.UTC(1969, 6, 21, 17, 54, 1))/1000, 0, 30, ' s');
  ok('r359', 'com a moldura e o nome do módulo', D.janela === 'modulo' && /EAGLE/.test(topo()), topo().slice(0, 50)); perto('r359', 'e anda onze vezes mais depressa', await passo(1.5), 11, 0.8, ' vezes');
  await naHora(tD - 2000); { const q = naLua(); ok('r359', 'parte do lugar do pouso', q[0] < 0.03 && Math.abs(q[1] - 0.674) < 0.06 && Math.abs(q[2] - 23.473) < 0.06, q[1].toFixed(3) + ' N ' + q[2].toFixed(3) + ' L'); }
  for(const [s, pes, f] of [[97, 9000, 900], [125, 14000, 1200], [435, 60000, 2000]]){ await naHora(tD + s*1000); perto('r359', 'aos ' + s + ' s, a altura que Aldrin leu', naLua()[0]/PE, pes, f, ' pés'); }
  { await naHora(tD + 434000); const a = naLua()[3]; await naHora(tD + 444000); const b = naLua()[3]; perto('r359', 'o motor desliga na velocidade de órbita (5.537 pés por segundo no rádio)', a.distanceTo(b)/10/PE, 5537, 90, ' pés/s'); }
  await momento('subidaaguia'); TRAJ.prog = trajProgDeMs(tD + 436000); await ate(()=>!TRAJ.passo, 6000); ok('r359', 'quando o momento acaba a viagem continua, no passo de sempre', D.on && D.modulo && !TRAJ.passo, '');
});
await tenta('r359', 'o encontro visto da cápsula', async ()=>{
  await momento('encontro'); ok('r359', 'a Lua já abre com as imagens no lugar, e não borrada', LADR.corpo === 'lua' && LADR.grupo && LADR.grupo.children.length > 3, (LADR.grupo ? LADR.grupo.children.length : 0) + ' ladrilhos'); ok('r359', 'O ENCONTRO troca o módulo pela cápsula: moldura, nome e botão', !D.modulo && D.janela === 'capsula' && /APOLLO 11/.test(topo()) && !/EAGLE/.test(topo()) && !!document.querySelector('#bordoolha [data-modulo]') && /MÓDULO/.test(document.querySelector('#bordoolha [data-modulo]').textContent), D.janela + ' · ' + topo().slice(0, 40));
  ok('r359', 'com a Lua embaixo e o olhar na Terra, um pouco para baixo', D.alvo === 'terra' && D.pitch < -0.1 && V3().set(0, 1, 0).applyQuaternion(camera.quaternion).dot(corpo('lua').n) < -0.7, '');
  const G = TRAJ.geo, tA = (G.jd0 + G.ev.acop - 2440587.5)*86400000; perto('r359', 'a acoplagem é às 21h35 UTC', (tA - Date.UTC(1969, 6, 21, 21, 35, 0))/1000, 0, 60, ' s');
  const nasce = await vira(alturaTerra, Date.UTC(1969, 6, 21, 21, 20), Date.UTC(1969, 6, 21, 21, 29)); perto('r359', 'a Terra nasce na hora em que Collins avisou (21h23min36s UTC)', (nasce - Date.UTC(1969, 6, 21, 21, 23, 36))/1000, 0, 120, ' s');
  const topoBot = ()=>document.getElementById('bordobaixo').getBoundingClientRect().top; let fora = 0, ds = []; for(const s of [700, 640, 590, 560, 540]){ await naHora(tA - s*1000); await dorme(120); const q = naTela(); ds.push(AGUIA.d.toFixed(0)); if(!AGUIA.vis || q[2] > 1 || q[0] < innerWidth*0.2 || q[0] > innerWidth*0.8 || q[1] < innerHeight*0.12 || q[1] > topoBot()) fora++; } ok('r359', 'a Águia fica dentro da janela o momento inteiro, acima dos botões', fora === 0, fora + ' fora · a ' + ds.join(', ') + ' m');
  await naHora(tA - 1500*1000); ok('r359', 'longe da hora ela não está lá', !AGUIA.vis); await naHora(tA - 850*1000); const d1 = AGUIA.d; await naHora(tA - 600*1000); ok('r359', 'ela vem chegando: das centenas de metros para uns trinta', d1 > 500 && AGUIA.d < 40 && AGUIA.d > 25, d1.toFixed(0) + ' m, ' + AGUIA.d.toFixed(0) + ' m'); await naHora(tA - 10*1000); ok('r359', 'e no fim encosta', AGUIA.vis && AGUIA.d < 12, AGUIA.d.toFixed(1) + ' m'); await naHora(tA + 30*1000); ok('r359', 'acoplada, some da janela', !AGUIA.vis);
  /* ela é desenhada de verdade: os pontos da tela no lugar dela mudam quando ela some */
  await naHora(tA - 560*1000); { const q = naTela(), pega = ()=>{ ACT.update && renderer.render(ACT.scene, camera); if(AGUIA.vis) aguiaPinta(); const g = renderer.getContext(), R = renderer.getPixelRatio(), b = new Uint8Array(4*40*40); g.readPixels(Math.round(q[0]*R) - 20, Math.round((innerHeight - q[1])*R) - 20, 40, 40, g.RGBA, g.UNSIGNED_BYTE, b); return b; }, a = pega(); AGUIA.vis = false; const b = pega(); let n = 0; for(let i = 0; i < a.length; i += 4) if(Math.abs(a[i] - b[i]) + Math.abs(a[i+1] - b[i+1]) + Math.abs(a[i+2] - b[i+2]) > 24) n++; ok('r359', 'e ela aparece no desenho', n > 300, n + ' de 1600 pontos'); }
});
//@ corte
await tenta('r359', 'a quinta foto', async ()=>{
  const f = FOTOS.find(x=>x.id === 'todosmenosum'); ok('r359', 'a foto de Collins está entre as famosas', FOTOS.length === 16 && !!f, FOTOS.map(x=>x.id).join(', '));
  fotoAbre('todosmenosum'); await ate(()=>D.on && D.foto && D.foto.id === 'todosmenosum' && !D.tDe, 15000); await dorme(900);
  /* medido na foto de verdade: 1000 pontos para 38,6 graus; a Terra a 3,5 graus do horizonte e a Águia a 13,5 graus dela */
  perto('r359', 'a Terra está à altura da foto, acima do horizonte da Lua', alturaTerra(), 3.5, 0.5, ' graus'); perto('r359', 'e a Águia, à distância da foto, abaixo dela', AGUIA.g.position.clone().normalize().angleTo(corpo('terra').n)/GR, 13.5, 2, ' graus');
  perto('r359', 'a Águia tem na janela o tamanho que tem na foto', 4.3/AGUIA.d/GR, 7.8, 1.2, ' graus'); ok('r359', 'os dois na mesma janela', AGUIA.vis && naTela()[1] < document.getElementById('bordobaixo').getBoundingClientRect().top && naTela()[1] > innerHeight*0.3, naTela().map(x=>x.toFixed(0)).join());
  ok('r359', 'o endereço é o da foto', /#foto=todosmenosum/.test(location.hash), location.hash); document.getElementById('bordofotob').click(); { const im = document.querySelector('#bordofoto img'); await ate(()=>im.complete && im.naturalWidth > 0, 5000); ok('r359', 'a foto de verdade abre, com o crédito', im.naturalWidth >= 900 && /AS11-44-6642/.test(document.getElementById('bordofoto').textContent), im.naturalWidth + ' pontos'); } document.getElementById('bordofotob').click();
  await sai();
});
await tenta('r359', 'o véu e os avisos', async ()=>{
  /* partindo do mapa cênico a tela clareava antes de o chão chegar, e o crédito das imagens tomava o lugar do texto */
  if(ESCR.on){ trocaEscala(); await ate(()=>ACT && !ACT.escr && ACT.kind === 'system', 9000); await dorme(500); } hideHint(); LADR.credlua = 0; LADR.cred = null;
  const f = document.getElementById('fader'), h = document.getElementById('hint'); let claro = 0, comVeu = 0, textos = []; const q = setInterval(()=>{ if(D.on && MOM_VEU){ comVeu++; if(!f.classList.contains('on')) claro++; } if(h.classList.contains('on') && !f.classList.contains('on') && textos[textos.length - 1] !== h.textContent) textos.push(h.textContent); }, 30);
  momentoAbre('subidaaguia'); await ate(()=>D.on && D.mom && !MOM_VEU, 20000); await dorme(400); ok('r359', 'do mapa cênico, a tela só clareia com o chão no lugar', comVeu > 3 && claro === 0 && LADR.grupo && LADR.grupo.children.length > 0, claro + ' de ' + comVeu + ' instantes sem o véu');
  ok('r359', 'e o texto do momento aparece quando ela clareia', h.classList.contains('on') && /motor só/.test(h.textContent), h.textContent.slice(0, 50)); await dorme(8500); clearInterval(q); const i = textos.findIndex(x=>/motor só/.test(x)), j = textos.findIndex(x=>/LRO WAC/.test(x)); ok('r359', 'o crédito das imagens espera o texto acabar', i >= 0 && j > i, textos.map(x=>x.slice(0, 24)).join(' › '));
  { const b = document.getElementById('bordobaixo').getBoundingClientRect(), r = h.getBoundingClientRect(); ok('r359', 'o aviso fica acima da legenda e dos botões', r.bottom <= b.top + 1 && b.top - r.bottom < 30, (b.top - r.bottom).toFixed(0) + ' px de folga'); }
  await sai(); if(!ESCR.on){ trocaEscala(); await ate(()=>ACT && ACT.escrSol, 9000); await dorme(600); }
});
await tenta('r359', 'a Apollo 13 atrás da Lua', async ()=>{
  await momento('trezelua'); ok('r359', 'A TREZE ATRÁS DA LUA abre na Apollo 13, com a Terra escondida', TRAJ.id === 'apollo13' && !D.modulo && alturaTerra() < 0, alturaTerra().toFixed(0) + ' graus');
  const T0 = Date.UTC(1970, 3, 11, 19, 13, 0), some = await vira(alturaTerra, Date.UTC(1970, 3, 14, 23, 50), Date.UTC(1970, 3, 15, 0, 34)), volta = await vira(alturaTerra, Date.UTC(1970, 3, 15, 0, 35), Date.UTC(1970, 3, 15, 1, 10));
  perto('r359', 'a Terra some às 77h08min35s de missão', (some - T0)/60000, 77*60 + 8.58, 2, ' min'); perto('r359', 'e fica escondida uns 25 minutos', (volta - some)/60000, 24.6, 1.5, ' min');
  let m = [1e9, 0]; for(let q = Date.UTC(1970, 3, 15, 0, 28); q <= Date.UTC(1970, 3, 15, 0, 42); q += 60000){ await naHora(q); const h = naLua()[0]; if(h < m[0]) m = [h, q]; } perto('r359', 'o ponto mais baixo é o previsto no voo (137,5 milhas náuticas)', m[0], 254.7, 4, ' km');
  await momento('trezelua'); ok('r359', 'o momento começa olhando o lado oculto', D.alvo === 'auto' && D.cur === 'lua' || D.alvo === 'auto', D.alvo); TRAJ.prog = trajProgDeMs(Date.UTC(1970, 3, 15, 0, 44, 25)); await ate(()=>D.alvo === 'terra', 4000); await dorme(3600); ok('r359', 'e no fim vira sozinho para a Terra que reaparece', D.alvo === 'terra' && V3().set(0, 0, -1).applyQuaternion(camera.quaternion).angleTo(corpo('terra').n)/GR < 12, (V3().set(0, 0, -1).applyQuaternion(camera.quaternion).angleTo(corpo('terra').n)/GR).toFixed(1) + ' graus');
  await momento('trezelua'); document.querySelector('#bordoolha [data-olha="sol"], #bordoolha [data-alvo="sol"]')?.click(); await dorme(200); const esc = D.alvo; TRAJ.prog = trajProgDeMs(Date.UTC(1970, 3, 15, 0, 44, 25)); await dorme(700); ok('r359', 'mas quem já escolheu para onde olhar fica onde está', esc === 'sol' && D.alvo === 'sol', esc + ' › ' + D.alvo);
  await sai();
});
await tenta('r359', 'as portas', async ()=>{
  missOpen(); await dorme(200); document.querySelector('#misschips [data-k="missoes"]').click(); await dorme(250); ok('r359', 'o registro lista os três momentos novos e a foto', ['subidaaguia', 'encontro', 'trezelua'].every(i=>document.querySelector('#misslist [data-gmom="' + i + '"]')) && !!document.querySelector('[data-gfoto="todosmenosum"]')); missClose();
  ok('r359', 'na ordem do que aconteceu', MOMENTOS.map(m=>m.id).join().startsWith('terranasce,pousoaguia,subidaaguia,encontro,trezelua,jupiterperto'), MOMENTOS.map(m=>m.id).join());
  const n = NOVIDADES.find(q=>q.b === 'r359'); n.ver(); await ate(()=>D.on && D.mom && D.mom.id === 'encontro' && !MOM_VEU, 20000); ok('r359', 'o botão da novidade abre o encontro', D.on && D.mom && D.mom.id === 'encontro' && /momento=encontro/.test(location.hash), location.hash);
  await sai();
});
