//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=150
/* A BORDO (r353): a vista da janela das naves, das estações e das sondas. A geometria é conferida contra o que se sabe de fora: a
   legenda da NASA para o Nascer da Terra (a Terra a uns 5 graus do horizonte, a nave perto de 110 graus leste), a hora em que a
   Artemis II viu a Terra se pôr, a distância da Voyager 1 em 1990, o nascer do Sol da estação e a posição do ponto L2. */
const GR = Math.PI/180, D = DENTRO, V3 = ()=>new THREE.Vector3(), olho = ()=>V3().set(0, 0, -1).applyQuaternion(camera.quaternion), cima = ()=>V3().set(0, 1, 0).applyQuaternion(camera.quaternion);
const corpo = id=>D.corpos.find(c=>c.id === id), mira = id=>olho().angleTo(corpo(id).n)/GR, cap = ()=>document.getElementById('bordocap').textContent, pilula = id=>document.querySelector('#bordoolha [data-olha="' + id + '"]');
const visto = sel=>{ const e = document.querySelector(sel); return !!e && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none'; };
const linhas = ()=>{ let n = 0; ACT.scene.traverse(o=>{ if((o.isLine || o.isPoints) && !o.userData.bordo && o.layers.mask !== 0) n++; }); return n; };
/* a nave vista da Lua: [altura km, latitude, longitude] na rotação IAU da Lua desenhada */
const naLua = ()=>{ const lv = TRAJ.luaViz, p = lv.worldToLocal(CAM.pivot.clone()), r = p.length(); return [r/ESCR_UA*AU_KM - 1737.4, Math.asin(p.y/r)/GR, Math.atan2(-p.z, p.x)/GR]; };
const alturaTerra = ()=>{ const l = corpo('lua'), e = corpo('terra'); return l.n.angleTo(e.n)/GR - 90 + Math.acos(Math.min(1, l.r/l.d))/GR; };   /* graus acima do horizonte da Lua */
const foto = async id=>{ fotoAbre(id); await ate(()=>D.on && D.foto && D.foto.id === id && !D.tDe, 15000); await dorme(700); };
const viagem = async (id, ms)=>{ aBordo(id); await ate(()=>D.on && D.id === id && TRAJ && TRAJ.fase === 'vai', 15000); if(ms){ TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(ms); } await dorme(1600); };
/* aperta um botão de olhar e espera a vista chegar */
const vira = async id=>{ pilula(id).click(); await dorme(140); await ate(()=>!D.tDe, 3000); await dorme(150); };
//@ comeco
await tenta('r353', 'as fotos famosas', async ()=>{
  const antes = linhas(), fov0 = camera.fov, ladr0 = LADR.on, p0 = ACT.peles.length;
  await foto('nascerdaterra');
  ok('r353', 'o Nascer da Terra abre no mapa 1:1, a bordo da Apollo 8 e parado no instante', ACT.escr && TRAJ.id === 'apollo8' && TRAJ.pausado && Math.abs(trajMs(TRAJ.prog) - Date.UTC(1968, 11, 24, 16, 39)) < 120000, new Date(trajMs(TRAJ.prog)).toISOString());
  { const q = naLua(); perto('r353', 'a Terra a uns 5 graus do horizonte da Lua (a legenda da NASA)', alturaTerra(), 5, 1, ' graus'); perto('r353', 'a nave perto de 110 graus leste', q[2], 110, 5, ' graus'); perto('r353', 'e a 110 km do chão', q[0], 111, 6, ' km'); }
  ok('r353', 'a Terra está no quadro, com a Lua embaixo', mira('terra') < camera.fov*0.3 && cima().dot(corpo('lua').n) < -0.9, 'mira ' + mira('terra').toFixed(2) + ' graus, campo ' + camera.fov);
  ok('r353', 'o endereço é o da foto', /#foto=nascerdaterra/.test(location.hash) && /escala=real/.test(location.hash), location.hash);
  { const b = document.getElementById('bordofotob'); b.click(); const im = document.querySelector('#bordofoto img'); await ate(()=>im.complete && im.naturalWidth > 0, 5000); ok('r353', 'a foto de verdade abre por cima, com o crédito', visto('#bordofoto') && im.naturalWidth >= 900 && /AS08-14-2383/.test(document.getElementById('bordofoto').textContent), im.naturalWidth + ' px'); b.click(); ok('r353', 'e fecha no mesmo botão', !visto('#bordofoto')); }
  ok('r353', 'a bordo não sobra linha nem ponto de enfeite no mapa', linhas() === 0 && antes > 40, antes + ' antes, ' + linhas() + ' a bordo');
  ok('r353', 'nem ficha, nem topo, nem nomes: só a janela, os botões e a barra da viagem', ['#panel', '#topbar', '#topright', '#navpod', '#labels'].every(s=>!visto(s)) && visto('#bordotop') && visto('#bordoolha') && visto('#trajclock'));
  /* as outras três, de uma para a outra, sem sair */
  await foto('bolinhaazul'); { const t1 = corpo('terra'), sol = corpo('sol'); perto('r353', 'a Bolinha Azul: a Apollo 17 a uns 30 mil km do chão', (t1.d - t1.r)/ESCR_UA*AU_KM, 30000, 1500, ' km'); ok('r353', 'com o Sol às costas', t1.n.angleTo(sol.n)/GR > 155, (t1.n.angleTo(sol.n)/GR).toFixed(0) + ' graus entre a Terra e o Sol');
    const m = ACT.liveGiro.find(x=>x.grupo === ACT.objs.find(o=>o.id === 'terra').corpo).mesh, q = m.worldToLocal(CAM.pivot.clone()), la = Math.asin(q.y/q.length())/GR, lo = Math.atan2(-q.z, q.x)/GR; ok('r353', 'sobre o sul da África, como na foto (Madagascar e a Antártida no quadro)', la > -35 && la < -20 && lo > 25 && lo < 50, la.toFixed(1) + ', ' + lo.toFixed(1)); }
  await foto('pontoazul'); { const c = corpo('terra'), y = BORDO_P.y/BORDO_P.length(); perto('r353', 'o Pálido Ponto Azul: a 40,5 UA de casa', c.d/ESCR_UA, 40.5, 0.15, ' UA'); perto('r353', 'e uns 32 graus acima do plano dos planetas', Math.asin(y)/GR, 32, 1.2, ' graus');
    const P = D.pontos, i = P.ids.indexOf('terra'), a = P.pt.geometry.attributes.color.array; ok('r353', 'a Terra é um ponto aceso no meio do quadro, mais forte que a Lua', a[i*3 + 2] > 0.5 && a[i*3 + 2] > a[P.ids.indexOf('lua')*3 + 2]*1.3 && mira('terra') < 0.03, a[i*3 + 2].toFixed(2) + ' e ' + a[P.ids.indexOf('lua')*3 + 2].toFixed(2)); }
  await foto('todosmenosum'); ok('r359', 'quatro fotos ainda não fecham a conquista: agora são cinco', !FEITO.has('fotosfamosas'));
  await foto('pordaterra'); { perto('r353', 'o pôr da Terra da Artemis II: às 22h41 UTC ela está encostada no horizonte da Lua', alturaTerra(), 0.4, 1, ' graus'); perto('r353', 'vista de 6.650 km de altura', naLua()[0], 6655, 60, ' km'); }
  ok('r353', 'as cinco fotos vistas fecham a conquista', FEITO.has('fotosfamosas') && FEITO.has('abordo'));
  document.getElementById('bordox').click(); await dorme(500);
  ok('r353', 'o ✕ sai da nave e a linha do tempo continua, com o endereço dela', !D.on && TRAJ && TRAJ.id === 'artemis2' && /traj=1/.test(location.hash) && visto('#trajclock') && !visto('#bordo'), location.hash);
  trajCancelar(); await ate(()=>!TRAJ, 4000); await dorme(300);
  ok('r353', 'e o mapa volta como era: linhas, campo, ladrilhos e peles', linhas() === antes && Math.abs(camera.fov - fov0) < 0.01 && LADR.on === ladr0 && ACT.peles.length === p0 && !D.pontos && !D.ceu && !D.ar, linhas() + ' linhas, campo ' + camera.fov);
});
//@ corte
await tenta('r353', 'o olhar e o ritmo', async ()=>{
  await viagem('apollo8', Date.UTC(1968, 11, 24, 12));
  const l = corpo('lua'), dip = Math.acos(Math.min(1, l.r/l.d))/GR, abaixo = ()=>90 - olho().angleTo(l.n.clone().negate())/GR;   /* quantos graus a vista aponta acima do horizontal do lugar */
  ok('r353', 'AUTO, em volta da Lua: olha para a Lua, com o horizonte no quadro e o chão embaixo', D.alvo === 'auto' && D.olha === 'lua' && Math.abs(abaixo() + dip) < camera.fov*0.3 && cima().dot(l.n) < -0.8, 'a vista a ' + abaixo().toFixed(1) + ' graus, o horizonte a ' + (-dip).toFixed(1));
  ok('r353', 'a legenda diz a altura', /LUA.*1\d\d km do chão/.test(cap()), cap());
  ok('r353', 'os botões são os da viagem', ['auto', 'frente', 'lua', 'terra', 'sol'].every(pilula), [...document.querySelectorAll('.bolha')].map(b=>b.textContent).join(' | '));
  for(const [id, lim] of [['terra', 4], ['sol', 4], ['lua', 4]]){ await vira(id); ok('r353', 'o botão ' + id.toUpperCase() + ' vira a vista para ' + id, mira(id) < lim && pilula(id).classList.contains('on'), mira(id).toFixed(2) + ' graus'); }
  await vira('frente'); { const a = BORDO_P.clone().sub(l.v); ok('r353', 'FRENTE é o rumo da órbita em volta da Lua, na horizontal', Math.abs(90 - olho().angleTo(a)/GR) < 6, (olho().angleTo(a)/GR).toFixed(1) + ' graus da vertical'); }
  await vira('auto');
  /* arrastar e aproximar */
  { const o0 = olho(), c = document.getElementById('scene') || renderer.domElement, ev = (t1, x, y)=>c.dispatchEvent(new PointerEvent(t1, {pointerId:7, pointerType:'mouse', button:0, buttons:t1 === 'pointerup' ? 0 : 1, clientX:x, clientY:y, bubbles:true}));
    ev('pointerdown', 400, 300); for(let i = 1; i <= 10; i++) ev('pointermove', 400 - i*12, 300); ev('pointerup', 280, 300); await dorme(300); ok('r353', 'arrastar gira o olhar', olho().angleTo(o0)/GR > 15 && D.preso === 'lua', (olho().angleTo(o0)/GR).toFixed(0) + ' graus');
    dolly(0.5); await dorme(200); ok('r353', 'aproximar fecha o campo de visão', camera.fov < 40, camera.fov.toFixed(1)); pilula('auto').click(); await dorme(1200); ok('r353', 'AUTO desfaz os dois', olho().angleTo(o0)/GR < 6 && camera.fov > 55, camera.fov.toFixed(1)); }
  /* o ritmo: em volta da Lua a vista não pode girar mais de 8 graus por segundo; no meio do caminho vale o passo do filme */
  { TRAJ.pausado = false; await dorme(500); const a = BORDO_P.clone().sub(corpo('lua').v), t0 = performance.now(); await dorme(1500); const b = BORDO_P.clone().sub(corpo('lua').v), v = a.angleTo(b)/GR/((performance.now() - t0)/1000); ok('r353', 'o relógio da viagem desacelera em volta da Lua', v > 2 && v < 10, v.toFixed(1) + ' graus por segundo');
    TRAJ.prog = trajProgDeMs(Date.UTC(1968, 11, 22, 20)); await dorme(300); const p1 = trajMs(TRAJ.prog), t1 = performance.now(); await dorme(1000); const h = (trajMs(TRAJ.prog) - p1)/3600000/((performance.now() - t1)/1000); ok('r353', 'e no meio do caminho corre no passo do filme', h > 2, h.toFixed(1) + ' horas de viagem por segundo'); TRAJ.pausado = true; }
  /* a moldura */
  { const c = document.getElementById('cabine'), g = c.getContext('2d'), px = (x, y)=>g.getImageData(Math.round(x*c.width), Math.round(y*c.height), 1, 1).data[3]; ok('r353', 'a moldura: parede nos cantos e vidro no meio', c.width > 0 && px(0.01, 0.5) > 240 && px(0.5, 0.45) < 40, px(0.01, 0.5) + ' e ' + px(0.5, 0.45)); document.getElementById('bordomold').click(); ok('r353', 'o botão da moldura esconde e guarda', getComputedStyle(c).display === 'none' && store.get('carto:moldura', '') === '0'); document.getElementById('bordomold').click(); }
  /* o celular como janela: dois eventos de sensor, o segundo com o aparelho virado 40 graus para a direita */
  { const ev = (a, b, g1)=>{ const e = new Event('deviceorientation'); e.alpha = a; e.beta = b; e.gamma = g1; window.dispatchEvent(e); }; const o0 = olho(); D.sens = {q0:null, q:null, y0:0, p0:0, n:0}; window.addEventListener('deviceorientation', bordoSensEvento); ev(100, 90, 0); await dorme(200); ok('r353', 'ligar o sensor não mexe na vista', olho().angleTo(o0)/GR < 1, (olho().angleTo(o0)/GR).toFixed(2)); for(let i = 0; i < 25; i++) ev(60, 90, 0); await dorme(200);
    const r = V3().set(1, 0, 0).applyQuaternion(camera.quaternion), g2 = olho().angleTo(o0)/GR; ok('r353', 'virar o aparelho 40 graus vira a vista 40 graus, para a direita', Math.abs(g2 - 40) < 2.5 && o0.dot(r) < 0, g2.toFixed(1)); bordoSensores(false); await dorme(200); ok('r353', 'desligar devolve', olho().angleTo(o0)/GR < 1); }
  window.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape', bubbles:true})); await dorme(300); ok('r353', 'o primeiro ESC sai da nave, sem encerrar a viagem', !D.on && !!TRAJ);
  document.getElementById('trajdentro').click(); await dorme(500); ok('r353', 'o ◉ da barra entra de novo', D.on && D.fonte === 'traj'); trajCancelar(); await ate(()=>!TRAJ, 4000); ok('r353', 'encerrar a viagem também sai da nave', !D.on);
});
await tenta('r353', 'as sondas e os cometas', async ()=>{
  await viagem('voyager2', Date.UTC(1981, 7, 25, 22)); { const c = corpo('saturno'); ok('r353', 'a Voyager 2 em Saturno: o planeta é o assunto e tem botão', D.olha === 'saturno' && !!pilula('saturno') && c.ang/GR > 5, (2*c.ang/GR).toFixed(1) + ' graus de largura'); ok('r353', 'a moldura é a da câmera', D.janela === 'camera'); }
  TRAJ.prog = trajProgDeMs(Date.UTC(1984, 1, 1)); await dorme(1800); ok('r353', 'no meio do caminho AUTO espera o próximo encontro, Urano', D.olha === 'urano' && !!pilula('urano') && /URANO.*UA/.test(cap()), cap());
  await viagem('halley', Date.UTC(1986, 1, 9)); ok('r353', 'de carona no Halley: o Sol na vista e o chão de pedra', D.olha === 'sol' && D.janela === 'solo' && mira('sol') < 8, cap());
  await viagem('apophis', Date.UTC(2029, 3, 13, 21, 45)); { const c = corpo('terra'); ok('r353', 'no Apophis, a Terra enche 19 graus do céu na noite de 13 de abril', D.olha === 'terra' && Math.abs(2*c.ang/GR - 19.3) < 1.5, (2*c.ang/GR).toFixed(1) + ' graus'); }
  trajCancelar(); await ate(()=>!TRAJ, 4000);
});
//@ corte
await tenta('r353', 'as estações ao vivo', async ()=>{
  const real0 = SIMT.vel; aBordo('iss'); await ate(()=>D.on && D.fonte === 'sat', 25000); await dorme(2500);
  ok('r353', 'a ISS abre ao vivo, com a cúpula', D.on && D.sat && D.sat.norad === 25544 && D.janela === 'cupula' && /AO VIVO/.test(document.getElementById('bordolapso').textContent) && visto('#bordosat'));
  { const t1 = corpo('terra'), pv = satellite.propagate(D.sat.rec, new Date(SIMT.data)).position, r = Math.hypot(pv.x, pv.y, pv.z); perto('r353', 'na altura de verdade', t1.d/t1.r*6371, r, 3, ' km do centro');
    const m = ACT.liveGiro.find(x=>x.grupo === ACT.objs.find(o=>o.id === 'terra').corpo).mesh, q = m.worldToLocal(camera.position.clone()), gd = satellite.eciToGeodetic(pv, satellite.gstime(new Date(SIMT.data))), la = Math.asin(q.y/q.length())/GR, lo = Math.atan2(-q.z, q.x)/GR; ok('r353', 'em cima do lugar certo do chão', Math.abs(la - gd.latitude/GR) < 0.4 && Math.abs(((lo - gd.longitude/GR + 540) % 360) - 180) < 0.4, la.toFixed(1) + ', ' + lo.toFixed(1));
    ok('r353', 'o horizonte no quadro e o chão embaixo', D.olha === 'terra' && cima().dot(t1.n) < -0.8); }
  ok('r353', 'a linha diz a altura, a velocidade e quando o Sol nasce ou se põe', /4\d\d km · 27\.\d{3} km\/h/.test(document.getElementById('bordosatx').textContent) && /o Sol (nasce|se põe) em \d+ min/.test(document.getElementById('bordosatx').textContent), document.getElementById('bordosatx').textContent);
  /* o próximo nascer ou pôr, refeito no mapa: a Terra desenhada tem que cobrir ou descobrir o Sol naquele minuto */
  { const s = bordoSolPor(D.sat, SIMT.data); SIMT.vel = 'seg'; SIMT.pausado = true; const coberto = ()=>{ const a = corpo('terra'), b = corpo('sol'); return a.n.angleTo(b.n) < a.ang; }; SIMT.data += (s.min - 3)*60000; await dorme(500); const antes = coberto(); SIMT.data += 6*60000; await dorme(500); await vira('sol'); if(!coberto()) SIMT.data -= 6*60000; await dorme(900); ok('r353', 'com o Sol do outro lado, a legenda diz quem está na frente', coberto() && /SOL.*tapado por TERRA/.test(cap()), cap()); if(s.noite) SIMT.data += 6*60000; await dorme(400); await vira('auto'); ok('r353', 'e o Sol some (ou volta) atrás da Terra desenhada na hora dita', antes === s.noite && coberto() === !s.noite, (s.noite ? 'nasce' : 'se põe') + ' em ' + s.min + ' min'); SIMT.pausado = false; }
  { const b = document.getElementById('bordolapso'); DENTRO.lapso = 1; bordoLapso(1); b.click(); b.click(); const a = SIMT.data, t0 = performance.now(); await dorme(1500); const k = (SIMT.data - a)/(performance.now() - t0); ok('r353', 'o botão do relógio apressa a órbita', /1 S = 1 MIN/.test(b.textContent) && Math.abs(k - 60) < 8, k.toFixed(0) + ' vezes'); b.click(); b.click(); ok('r353', 'e volta ao vivo', /AO VIVO/.test(b.textContent) && SIMT.vel === 'real' && Math.abs(SIMT.data - Date.now()) < 3000); }
  await vira('terra');
  const niveis = ()=>new Set((LADR.grupo ? LADR.grupo.children : []).map(m=>m.userData.k.replace('n', '').split('/')[0])); await ate(()=>niveis().size >= 2 && LADR.grupo.children.length > 14, 20000); { const g = LADR.grupo ? LADR.grupo.children : [], L = niveis(); if(!g.length) R.notas.push('sem rede para os ladrilhos: a conferência do chão ficou de fora'); else ok('r353', 'o chão tem dois tapetes de fotos, o fino onde se olha e o largo até o horizonte', g.length > 8 && L.size >= 2, g.length + ' pedaços, níveis ' + [...L].join(' e ')); }
  ok('r353', 'o endereço é o da estação', /#abordo=iss/.test(location.hash), location.hash);
  document.getElementById('bordox').click(); await dorme(500); ok('r353', 'sair devolve a câmera, o relógio e o mapa', !D.on && SIMT.vel === real0 && !TRAJ && visto('#panel') && !/abordo/.test(location.hash), location.hash + ' ' + SIMT.vel);
});
await tenta('r353', 'o James Webb, os links e a guia', async ()=>{
  /* o ponto L2: na linha do Sol, do lado de fora da Terra */
  const E = acharPick('terra').getWorldPosition(V3()), W = acharPick('jwst').getWorldPosition(V3()), d = W.clone().sub(E), km = d.length()/ESCR_UA*AU_KM;
  ok('r353', 'o James Webb está do lado de fora da Terra, perto da linha do Sol', d.angleTo(E)/GR < 33 && W.length() > E.length(), (d.angleTo(E)/GR).toFixed(0) + ' graus da linha'); ok('r353', 'a 1,3 a 1,9 milhão de km', km > 1.2e6 && km < 1.95e6, Math.round(km).toLocaleString('pt-BR') + ' km');
  { const m0 = SIMT.data, v0 = SIMT.vel; SIMT.vel = 'seg'; SIMT.pausado = true; let pior = 0; for(const dd of [30, 30, 30, 30, 30]){ SIMT.data += dd*86400000; await dorme(220); const e = acharPick('terra').getWorldPosition(V3()), w = acharPick('jwst').getWorldPosition(V3()); pior = Math.max(pior, w.sub(e).angleTo(e)/GR); } ok('r353', 'e continua lá o ano inteiro, com a Terra andando', pior < 34, 'no máximo ' + pior.toFixed(0) + ' graus'); SIMT.data = m0; SIMT.vel = v0; SIMT.pausado = false; await dorme(300); }
  location.hash = '#abordo=jwst&escala=real'; await ate(()=>D.on && D.id === 'jwst', 8000); await dorme(800); { const a = corpo('terra').n.angleTo(corpo('sol').n)/GR; ok('r353', 'dele, a Terra e o Sol ficam do mesmo lado do céu', D.fonte === 'corpo' && a < 35, a.toFixed(0) + ' graus'); ok('r353', 'e a vista é a do espaço, de costas para eles', D.olha === 'frente' && mira('sol') > 60 && D.janela === 'escudo', mira('sol').toFixed(0) + ' graus do Sol'); }
  location.hash = '#foto=pordaterra&escala=real'; await ate(()=>D.on && D.foto && D.foto.id === 'pordaterra', 15000); ok('r353', 'o link de uma foto abre direto nela, mesmo de dentro de outra nave', D.on && TRAJ && TRAJ.id === 'artemis2' && D.foto.id === 'pordaterra');
  trajCancelar(); await ate(()=>!TRAJ, 4000); fecharFicha(); await dorme(300);
  missOpen(); await dorme(200); document.querySelector('#misschips [data-k="missoes"]').click(); await dorme(300);
  { const L = [...document.querySelectorAll('#misslist li.guia')], ids = GUIA.flatMap(g=>g.l.map(x=>x[0])); ok('r353', 'a guia MISSÕES: as cinco fotos e todas as viagens, com as duas portas', FOTOS.every(f=>document.querySelector('[data-gfoto="' + f.id + '"]')) && ids.every(i=>document.querySelector('#misslist [data-gab="' + i + '"]')) && ids.filter(i=>temLinhaDoTempo(ALLBODIES[i])).every(i=>document.querySelector('#misslist [data-glt="' + i + '"]')), L.length + ' linhas'); ok('r353', 'tudo na guia existe e pode ser visitado', ids.every(i=>ALLBODIES[i] && bordoPode(ALLBODIES[i])) && new Set(ids).size === ids.length, ids.filter(i=>!bordoPode(ALLBODIES[i])).join(',') || ids.length + ' naves e pedras');
    const falta = Object.values(ALLBODIES).filter(b=>(b.foguete || b.sonda || b.nave) && temLinhaDoTempo(b) && !ids.includes(b.id)).map(b=>b.id); ok('r353', 'nenhuma nave com linha do tempo ficou de fora dela', !falta.length, falta.join(',') || 'nenhuma'); }
  MISS.q = 'voyager'; missRender(); ok('r353', 'a busca do registro vale na guia', document.querySelectorAll('#misslist [data-gab]').length === 2, document.querySelectorAll('#misslist [data-gab]').length + ' naves'); MISS.q = ''; missRender();
  document.querySelector('#misslist [data-gab="apollo11"]').click(); await ate(()=>D.on && D.id === 'apollo11', 15000); ok('r353', 'A BORDO na lista entra na nave', D.on && TRAJ && TRAJ.id === 'apollo11' && !document.getElementById('mission').classList.contains('on')); trajCancelar(); await ate(()=>!TRAJ, 4000);
  ACTION('focus', 'cassini'); await dorme(500); const bt = document.getElementById('btnabordo'); ok('r353', 'a ficha de uma sonda tem o botão A BORDO', !!bt && bt.dataset.gab === 'cassini'); fecharFicha(); await dorme(200); ACTION('focus', 'marte'); await dorme(400); ok('r353', 'e a de um planeta não', !document.getElementById('btnabordo'));
});
await tenta('r353', 'no mapa cênico', async ()=>{
  fecharFicha(); trocaEscala(); await ate(()=>ACT && !ACT.escr && ACT.kind === 'system' && ST.sys === 'sol', 9000); await dorme(800);
  await viagem('apollo11', Date.UTC(1969, 6, 20, 14)); { const l = corpo('lua'), e = corpo('terra'); ok('r353', 'a Apollo 11 no cênico: a Lua embaixo e a Terra enorme, com as distâncias de verdade na legenda', D.olha === 'lua' && l.ang/GR > 30 && e.ang/GR > 5 && /LUA · 1\d\d km do chão/.test(cap()), (2*e.ang/GR).toFixed(0) + ' graus de Terra · ' + cap()); ok('r353', 'sem linhas no cênico também', linhas() === 0, linhas()); }
  trajCancelar(); await ate(()=>!TRAJ, 4000); aBordo('hubble'); await ate(()=>D.on && D.fonte === 'sat', 15000); await dorme(700); { const c = corpo('terra'); perto('r353', 'o Hubble no cênico: a altura de verdade, não a de desenho', c.d/c.r*6371 - 6371, 470, 70, ' km'); } dentroLiga(false);
});
