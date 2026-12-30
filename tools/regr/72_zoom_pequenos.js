//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=300
/* O ZOOM NOS CORPOS PEQUENOS (r344, pedido dele com o link do 2024 YR4). No mapa 1:1 o zoom parava a 4 mil km de qualquer
   corpo com menos de 2.750 km de raio, e os asteroides são desenhados com 40 km de raio para não sumir. Agora: a chegada
   é a 7,5 raios DE VERDADE, o corpo encolhe até o tamanho real quando a câmera chega, o piso é 1,45 raio real, o vazio
   entre o piso de desenho e o tamanho real se atravessa sozinho, e a câmera carrega o corpo (ele fica no centro). */
const KM = 149597870/ESCR_UA, v = new THREE.Vector3(), w = new THREE.Vector3();
const gr = id=>ACT.graos.find(g=>g.pk === acharPick(id));
const mede = id=>{ const pk = acharPick(id), g = gr(id); pk.getWorldPosition(v); const d = v.distanceTo(camera.position); w.copy(v).project(camera);
  const cx = (w.x*0.5 + 0.5)*CRECT.width, cy = (-w.y*0.5 + 0.5)*CRECT.height, r = g ? g.cur : (pk.userData.rG || pk.userData.r);
  return {km:CAM.dist*KM, rKm:r*KM, px:r/d/Math.tan(camera.fov*Math.PI/360)*CRECT.height/2, fora:Math.hypot(cx - CRECT.width/2, cy - CRECT.height/2)}; };
const vai = async id=>{ irAoCorpo(id); await dorme(300); await ate(()=>!CAMTW && !ZOOM, 16000); await dorme(600); };
const fundo = async ()=>{ for(let i = 0; i < 60; i++) dolly(1/1.11); await ate(()=>!ZOOM, 9000); await dorme(350); };
ok('geral', 'a sonda começa no mapa 1:1 do Sol', ESCR.on && ACT.kind === 'system' && !!ACT.escrSol);
ok('r344', 'de longe nada muda: nenhum corpo está encolhido (' + ACT.graos.length + ' grãos)', ACT.graos.length > 40 && ACT.graos.every(g=>Math.abs(g.g.scale.x - 1) < 1e-6));

await tenta('r344', 'o 2024 YR4, de 60 metros', async ()=>{
  await vai('yr4');
  { const m = mede('yr4'), g = gr('yr4');
    ok('r344', 'o ENTRAR chega a 225 m do YR4 (7,5 raios de verdade), e a pedra tem os 30 m de raio dela', Math.abs(m.km - 0.225) < 0.01 && Math.abs(m.rKm - 0.03) < 0.001 && Math.abs(g.rB*KM - 39.9) < 0.5, (m.km*1000).toFixed(0) + ' m · raio ' + (m.rKm*1000).toFixed(0) + ' m (o piso de desenho: ' + (g.rB*KM).toFixed(0) + ' km)');
    ok('r344', 'ela ocupa uns 13% da altura da tela e fica no centro', m.px/CRECT.height > 0.10 && m.px/CRECT.height < 0.16 && m.fora < 2.5, m.px.toFixed(0) + ' px de raio · ' + m.fora.toFixed(1) + ' px fora do centro');
    ok('r344', 'o campo de visão e a barra de escala contam em metros', /\d+ M$/.test(document.getElementById('fovline').textContent) && /^\d+ M$/.test(document.getElementById('rbtxt').textContent), document.getElementById('fovline').textContent + ' · ' + document.getElementById('rbtxt').textContent);
    ok('r344', 'o nome da pedra escolhida continua na tela', ACT.labels.some(L=>L.lid === 'yr4' && L._vis === true)); }
  { const a = []; for(let i = 0; i < 8; i++){ await dorme(130); a.push(mede('yr4').fora); }
    ok('r344', 'a 12 km por segundo e a 225 m, ela não sai do centro (a câmera carrega o corpo)', Math.max.apply(null, a) < 2.5, a.map(x=>x.toFixed(1)).join(' ') + ' px'); }
  await fundo();
  { const m = mede('yr4'); ok('r344', 'o piso do zoom é 1,45 raio: a 43 m, com a pedra enchendo a tela', Math.abs(m.km - 0.0435) < 0.002 && m.px > CRECT.height*0.5, (m.km*1000).toFixed(1) + ' m · ' + m.px.toFixed(0) + ' px'); }
  let pulo = null; for(let i = 0; i < 70; i++){ dolly(1.11); if(ZOOM && ZOOM.k){ pulo = ZOOM.d1*KM; break; } }
  await ate(()=>!ZOOM, 9000); await dorme(350);
  { const m = mede('yr4'); ok('r344', 'girando para fora, o vazio se atravessa sozinho: de 2,5 km para 3,8 mil km, e o desenho volta ao piso de sempre', !!pulo && Math.abs(pulo - 3823) < 40 && Math.abs(m.km - 3823) < 60 && Math.abs(m.rKm - 39.9) < 0.5, 'salto para ' + (pulo ? Math.round(pulo) : '-') + ' km · raio ' + m.rKm.toFixed(1) + ' km'); }
  dolly(1/1.11); dolly(1/1.11); const pIn = ZOOM && ZOOM.k ? ZOOM.d1*KM : null; await ate(()=>!ZOOM, 9000); await dorme(350);
  { const m = mede('yr4'); ok('r344', 'e girando para dentro ele volta direto aos 225 m', !!pIn && Math.abs(pIn - 0.225) < 0.01 && Math.abs(m.km - 0.225) < 0.01, (m.km*1000).toFixed(0) + ' m'); }
  SIMT.vel = 'hora'; await dorme(1300);
  { const m = mede('yr4'); ok('r344', 'com o relógio a 1 s = 1 hora a pedra segue no centro', m.fora < 3, m.fora.toFixed(1) + ' px'); }
  SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(400);
});

await tenta('r344', 'luas miúdas, anões, cometa e nave', async ()=>{
  await vai('deimos'); { const m = mede('deimos'), real = parseDia(ALLBODIES.deimos).km/2;
    ok('r344', 'Deimos no tamanho de verdade (o piso era quatro milésimos de Marte, 13,6 km): chega a 7,5 raios', Math.abs(m.rKm - real) < 0.2 && Math.abs(m.km/real - 7.5) < 0.3 && m.fora < 3, 'raio ' + m.rKm.toFixed(1) + ' km · a ' + m.km.toFixed(0) + ' km'); }
  await vai('mimas'); { const m = mede('mimas'); ok('r344', 'Mimas (198 km de raio): a chegada era a 6 mil km, agora a 1.485', Math.abs(m.km - 1485) < 30 && Math.abs(m.px/CRECT.height - 0.128) < 0.02, m.km.toFixed(0) + ' km'); }
  await vai('plutao'); { const m = mede('plutao'), real = parseDia(ALLBODIES.plutao).km/2;
    ok('r344', 'Plutão de perto no raio real (era desenhado com 1.995 km): Caronte fica a 16,5 raios dele', Math.abs(m.rKm - real) < 5 && Math.abs(acharPick('caronte').getWorldPosition(new THREE.Vector3()).distanceTo(acharPick('plutao').getWorldPosition(new THREE.Vector3()))*KM/m.rKm - 16.5) < 0.9, 'raio ' + m.rKm.toFixed(0) + ' km'); }
  await vai('halley'); { const m = mede('halley'); ok('r344', 'o núcleo do Halley (15 km) em vez da bola de 2 mil km', m.rKm < 9 && m.rKm > 4 && m.km < 80, 'raio ' + m.rKm.toFixed(1) + ' km · a ' + m.km.toFixed(0) + ' km'); }
  await vai('voyager1'); { const m = mede('voyager1'); ok('r344', 'a Voyager 1: o voo vai até o modelo (era um ponto de 5 px a 15 mil km)', m.km < 6 && m.px > 60 && m.fora < 3, 'a ' + m.km.toFixed(2) + ' km · ' + m.px.toFixed(0) + ' px'); }
  await vai('terra'); { const m = mede('terra'); ok('r344', 'a Terra chega como sempre, a 7,5 raios', Math.abs(m.km/6371 - 7.5) < 0.1 && !gr('terra'), (m.km/6371).toFixed(2) + ' raios'); }
  await fundo(); { const m = mede('terra'); ok('r344', 'e o piso dela segue em 1,45 raio', Math.abs(m.km/6371 - 1.45) < 0.03, (m.km/6371).toFixed(2) + ' raios'); }
  SIMT.vel = 'hora'; await dorme(1300);
  { const m = mede('terra'); ok('r344', 'com o relógio a 1 s = 1 hora a Terra travada não fica para trás', m.fora < 3, m.fora.toFixed(1) + ' px'); }
  SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(300);
  fecharFicha(); await dorme(300);
});
