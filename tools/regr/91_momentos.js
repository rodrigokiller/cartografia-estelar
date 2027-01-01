//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=150
/* OS MOMENTOS E A ROTA A BORDO (r355; três a mais no r359, conferidos na 95): onze instantes vistos de dentro, cada um no segundo certo e no passo dele. O que se confere vem de
   fora: a tabela de descida da Apollo 11 (NASA TN D-6846), o lugar do pouso, a hora e a distância das passagens da Voyager 1 e da New
   Horizons, e a hora em que a Artemis II viu a Terra se pôr. */
const GR = Math.PI/180, D = DENTRO, V3 = ()=>new THREE.Vector3(), olho = ()=>V3().set(0, 0, -1).applyQuaternion(camera.quaternion);
const corpo = id=>D.corpos.find(c=>c.id === id), cap = ()=>document.getElementById('bordocap').textContent, relogio = ()=>document.getElementById('trajtxt').textContent;
const visto = sel=>{ const e = document.querySelector(sel); return !!e && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none'; };
const km = id=>{ const c = corpo(id); return c.d/ESCR_UA*AU_KM; }, agora = ()=>trajMs(TRAJ.prog);
const naLua = ()=>{ const lv = TRAJ.luaViz, p = lv.worldToLocal(BORDO_P.clone()), r = p.length(); return [r/ESCR_UA*AU_KM - GEO_RL, Math.asin(p.y/r)/GR, Math.atan2(-p.z, p.x)/GR]; };
const alturaTerra = ()=>{ const l = corpo('lua'), e = corpo('terra'); return l.n.angleTo(e.n)/GR - 90 + Math.acos(Math.min(1, l.r/l.d))/GR; };
const momento = async id=>{ momentoAbre(id); await ate(()=>D.on && D.mom && D.mom.id === id && !MOM_VEU, 20000); await dorme(350); };
const naHora = async ms=>{ TRAJ.passo = null; TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(ms); await dorme(260); };
/* o passo medido: quantos segundos de viagem por segundo de verdade */
const passo = async s=>{ const a = agora(), q = performance.now(); await dorme(s*1000); return (agora() - a)/(performance.now() - q); };
const sai = async ()=>{ if(D.on) dentroLiga(false); if(TRAJ) trajCancelar(); await ate(()=>!TRAJ, 5000); fecharFicha(); await dorme(250); };
//@ comeco
await tenta('r355', 'o pouso da Águia', async ()=>{
  await momento('pousoaguia');
  const G = TRAJ.geo, tP = (G.jd0 + G.ev.pouso - 2440587.5)*86400000;
  ok('r355', 'a tela só clareia com o chão da NASA no lugar, e o relógio espera', LADR.grupo && LADR.grupo.children.length > 3 && (tP - agora())/1000 > 205, LADR.grupo.children.length + ' ladrilhos');
  ok('r355', 'O POUSO DA ÁGUIA abre dentro do módulo, no mapa 1:1, uns quatro minutos antes do chão', ACT.escr && TRAJ.id === 'apollo11' && D.modulo && (tP - agora())/1000 > 180 && (tP - agora())/1000 < 228, Math.round((tP - agora())/1000) + ' s antes');
  perto('r355', 'o pouso é às 20h17min40s UTC de 20 JUL 1969', (tP - Date.UTC(1969, 6, 20, 20, 17, 40))/1000, 0, 30, ' s');
  perto('r355', 'e anda onze vezes mais depressa que o tempo de verdade', await passo(1.5), 11, 0.8, ' vezes');
  ok('r355', 'a janela é a do módulo, e o título também', D.janela === 'modulo' && /EAGLE/.test(document.getElementById('bordotop').textContent), document.getElementById('bordotop').textContent.trim().slice(0, 60));
  ok('r355', 'a linha da viagem conta a altura e a velocidade do módulo', /KM\/H/.test(relogio()) && /\d/.test(relogio()), relogio());
  /* a curva: [segundos antes do chão, altura em km, folga] da tabela da NASA */
  for(const [s, h, f] of [[720, 14.9, 0.8], [480, 10.4, 1.5], [240, 2.1, 0.5], [120, 0.1, 0.06]]){ await naHora(tP - s*1000); perto('r355', 'a ' + (s/60) + ' min do chão, a altura da tabela da NASA', naLua()[0], h, f, ' km'); }
  await naHora(tP); { const q = naLua(); ok('r355', 'no fim o módulo está no chão do Mar da Tranquilidade', q[0] < 0.03 && Math.abs(q[1] - 0.674) < 0.06 && Math.abs(q[2] - 23.473) < 0.06, (q[0]*1000).toFixed(0) + ' m, ' + q[1].toFixed(3) + ' e ' + q[2].toFixed(3)); ok('r355', 'e a legenda fala em metros', /LUA · \d+ m do chão/.test(cap()), cap()); }
  ok('r355', 'a marca âmbar do módulo não aparece de dentro dele', !(TRAJ.lmSpr && TRAJ.lmSpr.visible && TRAJ.lmSpr.layers.mask !== 0));
  ok('r355', 'nenhum desenho do mapa de dentro da nave: linhas, réguas e anéis das fronteiras', (()=>{ let n = 0; ACT.scene.traverse(o=>{ if((o.isLine || o.isPoints || o.userData.soFora) && !o.userData.bordo && o.layers.mask !== 0) n++; }); return n === 0; })());
  { const b = document.querySelector('[data-modulo]'); ok('r355', 'o botão IR PARA A CÁPSULA está lá', !!b && /CÁPSULA/.test(b.textContent), b && b.textContent); b.click(); await dorme(500); const q = naLua(); ok('r355', 'e leva para a Columbia, que ficou em órbita', !D.modulo && q[0] > 90 && q[0] < 130, q[0].toFixed(0) + ' km'); document.querySelector('[data-modulo]').click(); await dorme(400); ok('r355', 'e de volta ao módulo', D.modulo && naLua()[0] < 0.03); }
  /* o fim: o relógio para sozinho no chão */
  momentoAbre('pousoaguia'); await dorme(400); await ate(()=>!MOM_VEU, 8000); await dorme(200); TRAJ.prog = trajProgDeMs(tP - 14000); await ate(()=>TRAJ.pausado, 6000); ok('r355', 'no chão o relógio para sozinho', TRAJ.pausado && Math.abs(agora() - tP) < 1500, ((agora() - tP)/1000).toFixed(1) + ' s do pouso');
  /* antes da separação não há módulo */
  await naHora(Date.UTC(1969, 6, 18, 12)); ok('r355', 'no meio do caminho não há módulo para entrar: a vista volta à cápsula sozinha', !D.modulo && !document.querySelector('[data-modulo]'));
  await sai();
});
//@ corte
await tenta('r355', 'os momentos das viagens', async ()=>{
  await momento('terranasce'); { const a = alturaTerra(); ok('r355', 'A TERRA NASCE: no começo ela está atrás da Lua ou no fio dela', a < 1.2 && D.alvo === 'terra' && !TRAJ.pausado, a.toFixed(2) + ' graus'); perto('r355', 'a sete vezes o tempo de verdade', await passo(1.5), 7, 0.6, ' vezes'); await naHora(Date.UTC(1968, 11, 24, 16, 38, 15)); ok('r355', 'e dois minutos depois está no alto da foto', alturaTerra() > 4 && alturaTerra() < 6.2, alturaTerra().toFixed(1) + ' graus'); }
  ok('r355', 'o endereço é o do momento', /#momento=terranasce/.test(location.hash) && /escala=real/.test(location.hash), location.hash);
  await momento('jupiterperto'); { ok('r355', 'de uma nave para a outra: a Voyager 1 chega a Júpiter', TRAJ.id === 'voyager1' && D.dom === 'jupiter' || D.olha === 'jupiter', D.olha); await naHora(Date.UTC(1979, 2, 5, 12, 5)); perto('r355', 'a maior aproximação: 348.890 km do centro às 12h05 UTC de 5 MAR 1979', km('jupiter'), 348890, 5000, ' km'); }
  await momento('saturnoperto'); { await naHora(Date.UTC(1980, 10, 12, 23, 46)); perto('r355', 'Saturno: 184.300 km do centro às 23h46 UTC de 12 NOV 1980', km('saturno'), 184300, 4000, ' km'); }
  ok('r355', 'mudar de momento na mesma nave não troca de viagem', TRAJ.id === 'voyager1' && D.on && D.mom.id === 'saturnoperto');
  await momento('pontinho'); { const e = corpo('terra'), s = corpo('sol'); ok('r355', 'A CASA VISTA DE LONGE: a Terra no meio, o Sol no quadro', olho().angleTo(e.n)/GR < 0.2 && olho().angleTo(s.n)/GR < 3, (olho().angleTo(e.n)/GR).toFixed(2) + ' e ' + (olho().angleTo(s.n)/GR).toFixed(2) + ' graus'); }
  await momento('plutao'); { await naHora(Date.UTC(2015, 6, 14, 11, 49)); perto('r355', 'Plutão: 12.500 km do chão às 11h49 UTC de 14 JUL 2015', km('plutao') - 1188, 12500, 900, ' km'); }
  await momento('terrasepoe'); { ok('r355', 'A TERRA SE PÕE: no começo ela ainda está no céu da Lua', alturaTerra() > 0.6, alturaTerra().toFixed(1) + ' graus'); await naHora(Date.UTC(2026, 3, 6, 22, 42, 30)); ok('r355', 'e às 22h42 UTC ela está se pondo', alturaTerra() < 0.5, alturaTerra().toFixed(1) + ' graus'); }
  await momento('estacao'); ok('r355', 'AGORA, NA ESTAÇÃO: a ISS ao vivo, um minuto por segundo', D.fonte === 'sat' && D.id === 'iss' && D.lapso === 60 && Math.abs(SIMT.data - Date.now()) < 900000, 'lapso ' + D.lapso);
  await sai(); ok('r355', 'sair de um momento devolve o mapa', !D.on && !TRAJ && visto('#panel') && !/momento/.test(location.hash), location.hash);
  location.hash = '#momento=plutao&escala=real'; await ate(()=>D.on && D.mom && D.mom.id === 'plutao', 15000); ok('r355', 'o link de um momento abre direto nele', D.on && TRAJ && TRAJ.id === 'newhorizons'); await sai();
  /* a guia do registro */
  missOpen(); await dorme(200); document.querySelector('#misschips [data-k="missoes"]').click(); await dorme(250); { const n = MOMENTOS.filter(m=>document.querySelector('#misslist [data-gmom="' + m.id + '"]')).length; ok('r355', 'a guia MISSÕES lista os onze momentos', n === MOMENTOS.length, n + ' de ' + MOMENTOS.length); const b = document.querySelector('#misslist [data-gmom="terrasepoe"]'); if(b) b.click(); await ate(()=>D.on && D.mom && D.mom.id === 'terrasepoe', 15000); ok('r355', 'e a linha abre o momento', D.on && TRAJ && TRAJ.id === 'artemis2' && !document.getElementById('mission').classList.contains('on')); }
  await sai();
});
//@ corte
await tenta('r355', 'a rota A BORDO', async ()=>{
  const L = ROTAS.abordo.lista, ms0 = L.map(p=>p.ms); ok('r355', 'a rota tem as onze paradas, todas com texto', L.length === 11 && L.every(p=>p.momento && p.texto && p.ms >= 12000), L.length + ' paradas, ' + Math.round(ms0.reduce((a, b)=>a + b, 0)/1000) + ' s');
  /* parte do mapa cênico: a rota liga a escala 1:1 e devolve o cênico no fim */
  if(ESCR.on){ trocaEscala(); await ate(()=>ACT && !ACT.escr && ACT.kind === 'system', 9000); await dorme(600); }
  L.forEach(p=>{ p.ms = 1500; }); tourRota('abordo', true); tourStart();
  const vistos = [], textos = new Set(), avisos = new Set(); let limpo = true; hideHint();
  await ate(()=>{ if(D.on && D.mom && vistos[vistos.length - 1] !== D.mom.id){ vistos.push(D.mom.id); } if(D.on && D.mom && TOUR.on){ const b = document.getElementById('tourbar'); textos.add(b.textContent.replace(/\s+/g, ' ')); { const h = document.getElementById('hint'); if(h.classList.contains('on')) avisos.add(h.textContent); } if(getComputedStyle(b).visibility === 'hidden' || getComputedStyle(b).display === 'none') limpo = false; } return !TOUR.on; }, 75000);
  ok('r355', 'as onze vistas em ordem, sem tocar em nada', vistos.join() === MOMENTOS.map(m=>m.id).join(), vistos.join(' › '));
  ok('r355', 'a faixa do tour aparece de dentro da nave, com a fala de cada parada', limpo && textos.size >= 11 && [...textos].some(x=>/Plutão/.test(x)), textos.size + ' textos');
  await ate(()=>ACT && ACT.kind === 'system' && !ACT.escr && !TRAJ && !D.on, 15000); await dorme(700);
  ok('r355', 'no fim a rota sai da nave, tira a viagem e devolve o mapa cênico', !D.on && !TRAJ && !ESCR.on && ACT.kind === 'system' && ST.sys === 'sol' && !document.body.classList.contains('tour') && !document.body.classList.contains('dentro'), (ACT.escr ? '1:1' : 'cênico') + ' ' + location.hash);
  ok('r355', 'e fica marcada como concluída', ROTAS_OK.has('abordo'));
  ok('r355', 'na rota os avisos ficam calados: quem fala é a faixa do tour', avisos.size === 0, [...avisos].join(' | ').slice(0, 160) || 'nenhum');
  /* partindo do 1:1, parar no meio devolve a casa */
  trocaEscala(); await ate(()=>ACT && ACT.escrSol, 9000); await dorme(900); L.forEach(p=>{ p.ms = 60000; }); tourStart(); await ate(()=>D.on && D.mom && D.mom.id === 'terranasce', 20000); tourAvanca(); await ate(()=>D.on && D.mom && D.mom.id === 'pousoaguia' && !MOM_VEU, 20000); ok('r355', 'o ▸ passa da Apollo 8 para o módulo da Apollo 11', D.on && D.modulo && TRAJ.id === 'apollo11');
  document.getElementById('bordox') && ok('r355', 'com o tour ligado não sobram dois ✕ na tela', !visto('#bordox') || getComputedStyle(document.getElementById('bordotop')).visibility === 'hidden' || getComputedStyle(document.getElementById('bordotop')).display === 'none');
  document.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape', bubbles:true})); await ate(()=>!TOUR.on && !D.on, 4000); await ate(()=>!TRAJ && !CAMTW, 6000); await dorme(300);
  ok('r355', 'o ESC encerra a rota, sai da nave e não deixa viagem aberta', !TOUR.on && !D.on && !TRAJ && ACT.escrSol, 'zoom ' + CAM.dist.toFixed(0));
  /* parar no meio de uma sonda também tira a viagem (a Voyager ficava no mapa) */
  await dorme(400); tourStart(); for(let i = MOMENTOS.findIndex(m=>m.id === 'jupiterperto'); i > 0; i--) tourAvanca(); await ate(()=>D.on && D.mom && D.mom.id === 'jupiterperto' && !MOM_VEU, 20000); tourAvanca(); await ate(()=>D.on && D.mom && D.mom.id === 'saturnoperto' && !MOM_VEU, 20000); tourStop(true); await dorme(500); ok('r355', 'parar a rota dentro da Voyager também tira a viagem do mapa', !TRAJ && !D.on && TRAJ_TOUR === null && !document.getElementById('fader').classList.contains('on'));
  L.forEach((p, i)=>{ p.ms = ms0[i]; }); await sai();
});
