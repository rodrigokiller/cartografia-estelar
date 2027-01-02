/* tools/sonda_gpus.js · o brilho do disco de cada corpo, para comparar entre motores gráficos (r337).
   Quem roda é o tools/gpus.js, uma vez por motor. O relógio fica parado numa data fixa (a mesma em todos os motores) e a
   câmera vai para o lado do Sol de cada corpo: o que se mede é a média de um quadrado de 9 x 9 pixels no centro do disco */
if(typeof ACT === 'undefined' || !ACT || !ACT.scene || !document.getElementById('boot').classList.contains('off')) return;
if(!window.__run){ window.__run = (async()=>{ try{
  const dorme = ms=>new Promise(r=>setTimeout(r, ms));
  ['boasvindas', 'ceulocal', 'noite', 'isspass', 'satvivo', 'ladrilhos', 'subsis', 'linhadotempo'].forEach(k=>TUT.v.add(k)); if(typeof tutFecha === 'function') tutFecha();
  SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2027, 0, 15, 12, 0); await dorme(700);
  const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const res = {build:BUILD, gpu:dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '?', modo:ACT.escr ? '1:1' : 'cenico', c:{}};
  /* a média de 9 x 9 pixels em volta de um ponto do mundo */
  const brilho = v=>{
    renderer.render(ACT.scene, camera);
    const p = v.clone().project(camera), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, x = Math.round((p.x*0.5 + 0.5)*W), y = Math.round((p.y*0.5 + 0.5)*H), px = new Uint8Array(4*81);
    if(x < 5 || y < 5 || x > W - 6 || y > H - 6 || p.z > 1) return -1;
    gl.readPixels(x - 4, y - 4, 9, 9, gl.RGBA, gl.UNSIGNED_BYTE, px);
    let s = 0; for(let k = 0; k < 81; k++) s += px[k*4] + px[k*4 + 1] + px[k*4 + 2]; return Math.round(s/243);
  };
  if(ACT.escr){
    /* o mapa 1:1: um corpo de cada desenho (rochoso, bruma, terra, gás, lua com mapa, lua com mancha, anão, asteroide) */
    for(const id of ['mercurio', 'venus', 'terra', 'lua', 'marte', 'jupiter', 'io', 'saturno', 'tita', 'netuno', 'plutao', 'ceres']){
      if(!acharPick(id)){ res.c[id] = -2; continue; }
      irAoCorpo(id); await dorme(3200);
      const v = acharPick(id).getWorldPosition(new THREE.Vector3());
      CAM.yaw = Math.atan2(-v.x, -v.z); CAM.pitch = 0.15; applyCam(); await dorme(800);
      res.c[id] = brilho(acharPick(id).getWorldPosition(new THREE.Vector3()));
    }
    /* r353 · o ar da Terra visto de dentro (shader próprio): a Apollo 17 em órbita baixa, a borda do planeta e o chão logo abaixo
       dela, no primeiro minuto em que o Sol bate ali. Sem os ladrilhos, que dependem da rede */
    if(typeof aBordo === 'function'){
      aBordo('apollo17'); for(let k = 0; k < 60 && !(DENTRO.on && TRAJ && TRAJ.fase === 'vai'); k++) await dorme(250);
      TRAJ.pausado = true; LADR.on = false; ladrLimpa(true);
      const borda = (fora, abaixo)=>{ const c = DENTRO.corpos.find(x=>x.id === 'terra'), n = c.n.clone().negate(), sol = c.v.clone().negate().normalize(), e = sol.clone().addScaledVector(n, -sol.dot(n)).normalize(), th = Math.acos(c.r/c.d)*abaixo, u = n.clone().multiplyScalar(Math.cos(th)).addScaledVector(e, Math.sin(th)); return {v:c.v.clone().addScaledVector(u, c.r*fora), mu:u.dot(sol)}; };
      for(let m = 14; m < 130; m++){ TRAJ.prog = trajProgDeMs(TRAJ.ms0 + m*60000); for(let q = 0; q < 4; q++) await new Promise(r=>requestAnimationFrame(r)); /* r362 · a conta de bordo anda no quadro: com 60 ms fixos cada motor escolhia um minuto diferente */ const q = borda(1.001, 1).mu; if(q > 0.25 && q < 0.7) break; }
      for(let k = 0; k < 60 && !(bordoPelePronta('terra') && BPELE.l.some(x=>x.id === 'terra')); k++) await dorme(200);   /* r363 · a foto da Terra chega quando quer: medir antes dela dava 73 num motor e 91 no outro */
      await dorme(900);
      const mede = (fora, abaixo)=>{ const p = borda(fora, abaixo).v; camera.up.copy(DENTRO.corpos[0].n).negate(); camera.lookAt(p); camera.updateMatrixWorld(true); { const e = ACT.detalhe.find(x=>x.id === 'terra'), c = DENTRO.corpos.find(x=>x.id === 'terra'), u = e && e.mesh.material.uniforms; if(u && u.uL) u.uL.value.copy(c.v).negate().normalize().applyQuaternion(camera.quaternion.clone().invert()); } /* r365 · a luz do chão é guardada no espaço da câmera: sem refazer a conta, valia o olhar do último quadro, que vira devagar (73 ou 91) */ DENTRO.ar.forEach(a=>{ a.m.material.uniforms.uS.value.copy(DENTRO.corpos[0].v).negate().normalize().applyQuaternion(camera.quaternion.clone().invert()); }); return brilho(p); };
      /* r364 · a casca de nuvens gira com o relógio da máquina: com ela, cada motor media uma nuvem ou o mar (73 ou 91), conforme o segundo em que chegava */
      { const e = ACT.detalhe.find(x=>x.id === 'terra'), u = e && e.mesh.material.uniforms; if(e){ e.mesh.parent.traverse(o=>{ if(o.userData && o.userData.isClouds) o.visible = false; }); if(u.uNuvOn) u.uNuvOn.value = 0; } }
      res.c['ar: borda'] = mede(1.0016, 1); res.c['ar: chao'] = mede(1, 0.8); camera.up.set(0, 1, 0);
      /* r355 · o chão da Lua visto do módulo (shader próprio): a 75 s do pouso, com os ladrilhos no lugar. A média de um quadrado grande, e
         o contraste dentro dele (as crateras miúdas vêm da conta, não da foto). Sem rede fica -3 em todos */
      if(typeof momentoAbre === 'function'){
        dentroLiga(false); trajLimpar(); await dorme(300); momentoAbre('pousoaguia'); for(let k = 0; k < 80 && !(DENTRO.on && DENTRO.mom && !MOM_VEU); k++) await dorme(250);
        TRAJ.passo = null; TRAJ.pausado = true; TRAJ.prog = trajProgDeMs((TRAJ.geo.jd0 + TRAJ.geo.ev.pouso - 2440587.5)*86400000 - 75000); await dorme(1200);
        for(let k = 0; k < 40 && (LADR.emVoo || !LADR.grupo || LADR.grupo.children.length < 4); k++) await dorme(200); await dorme(500);
        if(!LADR.grupo || LADR.grupo.children.length < 4){ res.c['chao da Lua'] = -3; } else {
          const W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, w = 160, px = new Uint8Array(4*w*w); renderer.render(ACT.scene, camera); gl.readPixels((W - w) >> 1, Math.round(H*0.36), w, w, gl.RGBA, gl.UNSIGNED_BYTE, px);
          let s = 0, q = 0; for(let k = 0; k < w*w; k++){ const v = (px[k*4] + px[k*4 + 1] + px[k*4 + 2])/3; s += v; q += v*v; } s /= w*w; res.c['chao da Lua'] = Math.round(s); res.c['chao: crateras'] = Math.round(Math.sqrt(Math.max(0, q/(w*w) - s*s)));
        }
      }
      /* r361 · o buraco negro (shader próprio, com o caminho da luz em laço): o preto do meio, o anel dos dois lados e a vista de lado */
      if(typeof profAbre === 'function' && typeof SGR !== 'undefined'){
        dentroLiga(false); if(TRAJ) trajLimpar(); await dorme(300); profAbre('sgra'); for(let k = 0; k < 80 && !(SGR.lente && !VOOCEU); k++) await dorme(250); SIMT.pausado = true; CAM.yaw = 0; CAM.pitch = 0.4; CAM.pivot.copy(ACT.galCentro); CAM.dist = 2*ESCR_UA; await dorme(700); SGR.fase = 0.3;
        const W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, w = Math.round(SGR.px*renderer.getPixelRatio()*2.4), le = (fx, fy, l)=>{ const px = new Uint8Array(4*l*l); gl.readPixels(Math.round(W/2 + fx*w - l/2), Math.round(H/2 + fy*w - l/2), l, l, gl.RGBA, gl.UNSIGNED_BYTE, px); let s = 0; for(let k = 0; k < l*l; k++) s += px[k*4] + px[k*4 + 1] + px[k*4 + 2]; return Math.round(s/3/l/l); };
        sgrPinta(); res.c['sgra: sombra'] = le(0, 0, 21); res.c['sgra: direita'] = le(0.6, 0, 31); res.c['sgra: esquerda'] = le(-0.6, 0, 31); CAM.pitch = 0.1; CAM.yaw = 1.6; await dorme(500); SGR.fase = 0.3; sgrPinta(); res.c['sgra: de lado'] = le(0, 0, Math.round(w*1.2));
      }
    }
  } else {
    /* r360 · a Terra das eras (shader próprio): o meio do disco em cinco épocas, com a câmera no mesmo lugar */
    if(typeof erAbre === 'function'){ TUT.v.add('boasvindas'); erAbre({a:0, para:true}); for(let k = 0; k < 60 && !ERA.on; k++) await dorme(200); ERA.nomes = false; ERA.segue = false; for(const a of [0, 200, 445, 535, 700]){ erVai(erP(a), true); ERA.la = -10; ERA.lo = 15; ERA.pego = true; await dorme(300); erQuadro(0); const g = renderer.getContext(), R = renderer.getPixelRatio(), v = new THREE.Vector3().project(ERA.camera), b = new Uint8Array(4*21*21); g.readPixels(Math.round((v.x + 1)/2*innerWidth*R) - 10, Math.round((v.y + 1)/2*innerHeight*R) - 10, 21, 21, g.RGBA, g.UNSIGNED_BYTE, b); let s = 0; for(let k = 0; k < b.length; k += 4) s += b[k] + b[k+1] + b[k+2]; res.c['eras ' + a] = Math.round(s/(3*441)); } erFecha(true); await dorme(500); }
    /* r363 · a bolha de rádio (shader próprio): o meio, a beirada e a esfera da resposta, sem estrelas nem linhas na frente e com a câmera parada */
    if(typeof rdAbre === 'function'){ rdAbre({ev:'apollo11', ano:2040}); for(let k = 0; k < 60 && !RAD.on; k++) await dorme(200); RAD.pego = true; RAD.yaw = 0.7; RAD.pitch = 0.3; RAD.resp = true; RAD.fraseT = 1; await dorme(900); RAD.chega = 2; RAD.topo = 50; const some = [...RAD.pts, ...RAD.aneis, RAD.terra, RAD.mira].map(o=>o.material); some.forEach(m=>{ m.visible = false; }); for(const [q, n] of [[0, 'o meio'], [0.47, 'a resposta'], [0.975, 'a beirada']]){ RAD.chega = 2; rdQuadro(0); rdQuadro(0); const g = renderer.getContext(), R = renderer.getPixelRatio(), cam = RAD.camera, d = cam.position.length(), r = rdConta().r, v = cam.position.clone().multiplyScalar(r*r/d/d).addScaledVector(new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), q*r*Math.sqrt(1 - r*r/d/d)).project(cam), b = new Uint8Array(4*9*9); g.readPixels(Math.round((v.x + 1)/2*innerWidth*R) - 4, Math.round((v.y + 1)/2*innerHeight*R) - 4, 9, 9, g.RGBA, g.UNSIGNED_BYTE, b); let s = 0; for(let k = 0; k < b.length; k += 4) s += b[k] + b[k+1] + b[k+2]; res.c['rádio: ' + n] = Math.round(s/(3*81)); } some.forEach(m=>{ m.visible = true; }); rdFecha(true); await dorme(400); }
    /* r365 · as descidas (shader próprio): o fogo da entrada, o chão de longe e de perto, o paraquedas e as nuvens, com o olhar e o instante fixos */
    if(typeof dsAbre === 'function'){ const le = (n, id, t, ya, pi)=>{ PAL.pausado = true; palVai(dsP(t), true); PAL.pego = true; PAL.yaw = ya; PAL.pitch = pi; DS.fase = 3; DS.poeira = undefined; dsQuadro(0); const g = renderer.getContext(), W = g.drawingBufferWidth, H = g.drawingBufferHeight, l = 61, b = new Uint8Array(4*l*l); g.readPixels((W - l) >> 1, (H - l) >> 1, l, l, g.RGBA, g.UNSIGNED_BYTE, b); let s = 0; for(let k = 0; k < b.length; k += 4) s += b[k] + b[k+1] + b[k+2]; res.c['descida: ' + n] = Math.round(s/(3*l*l)); };
      const abre = async id=>{ dsAbre(id, {refaz:1, para:true}); for(let k = 0; k < 80 && !(PAL.on && DS.id === id && !PAL.abrindo); k++) await dorme(150); await dorme(200); };
      await abre('huygens'); le('fogo', 'huygens', -62, 0.5, -0.9); le('titã de longe', 'huygens', 6200, 0.5, -1.0); le('titã no chão', 'huygens', 8869, 0.5, -0.5); await abre('perseverance'); le('marte', 'perseverance', 330, 0.5, -1.2); le('paraquedas', 'perseverance', 300, 4.7, 1.33); await abre('venera13'); le('nuvens de vênus', 'venera13', 5, 1.5, -0.5); await abre('galileo'); le('júpiter', 'galileo', 420, 1.5, -0.3); palFecha(true); await dorme(400); }
    /* r366 e r367 · os mundos cortados e os anéis (shaders próprios): o meio da tela, com o instante fixo */
    { const meio = (n, l)=>{ const g = renderer.getContext(), W = g.drawingBufferWidth, H = g.drawingBufferHeight, b = new Uint8Array(4*l*l); g.readPixels((W - l) >> 1, (H - l) >> 1, l, l, g.RGBA, g.UNSIGNED_BYTE, b); let s = 0; for(let k = 0; k < b.length; k += 4) s += b[k] + b[k+1] + b[k+2]; res.c[n] = Math.round(s/(3*l*l)); }, pronto = async ()=>{ for(let k = 0; k < 80 && !(PAL.on && !PAL.abrindo); k++) await dorme(150); await dorme(250); };
      if(typeof ddAbre === 'function') for(const [id, ps] of [['terra', [0.3, 0.75, 1]], ['jupiter', [0.5]], ['sol', [0.02, 1]], ['bennu', [0.3, 0.8]], ['deimos', [0.5]], ['calisto', [0.6]]]){ ddAbre(id, {refaz:1, para:true}); await pronto(); for(const p of ps){ palVai(p, true); DD.chega = 3; DD.fase = 2; ddQuadro(0); DD.fase = 2; ddQuadro(0); meio('corte: ' + id + ' ' + p, 41); } }
      if(typeof anAbre === 'function'){ anAbre({refaz:1, para:true}); await pronto(); for(const [p, lado] of [[0.02, 1], [0.15, 1], [0.15, -1], [0.29, 1], [0.43, 1], [0.57, 1], [0.72, 1], [0.85, 1], [0.97, 1]]){ palVai(p, true); AR.lado = lado; AR.chega = 3; AR.fase = 1; anQuadro(0); AR.fase = 1; anQuadro(0); meio('anéis: ' + AN[anEm(p).k].k + (lado < 0 ? ' contra a luz' : ''), 121); } } palFecha(true); await dorme(400); }
    /* r362 · o céu das luas (três shaders próprios e o chão): o disco aceso, a noite dele, a sombra dos anéis, a beirada no eclipse, uma lua irmã, o chão e a névoa.
       O planetário tem o renderizador dele: cada medida desenha num alvo à parte e lê de lá; a pele é a pintada, para não depender da hora em que a foto chega */
    if(typeof ceulAbre === 'function'){
      ['boasvindas', 'ceulocal'].forEach(k=>TUT.v.add(k)); window.TEXFOTO = window.TEXFOTO || {}; const guarda = {}; for(const k of ['jupiter', 'saturno']){ guarda[k] = window.TEXFOTO[k]; delete window.TEXFOTO[k]; }
      const rt = new THREE.WebGLRenderTarget(400, 400), le = async (v, n)=>{ for(let k = 0; k < 40 && !LOCAL.ceul; k++) await dorme(100); LOCAL.ultimo = 0; await dorme(260); const cam = LOCAL.cam, f0 = cam.fov, a0 = cam.aspect; cam.fov = 8; cam.aspect = 1; cam.updateProjectionMatrix(); cam.up.set(0, 1, 0); cam.lookAt(v.x*10, v.y*10, v.z*10); cam.updateMatrixWorld(true); LOCAL.r.setRenderTarget(rt); LOCAL.r.render(LOCAL.sc, cam); const b = new Uint8Array(4*21*21); LOCAL.r.readRenderTargetPixels(rt, 190, 190, 21, 21, b); LOCAL.r.setRenderTarget(null); cam.fov = f0; cam.aspect = a0; cam.updateProjectionMatrix(); let s = 0; for(let k = 0; k < b.length; k += 4) s += b[k] + b[k + 1] + b[k + 2]; res.c[n] = Math.round(s/(3*441)); };
      const abre = async (id, ms, la, lo)=>{ SIMT.vel = 'seg'; SIMT.data = ms; SIMT.pausado = true; localAbrirPara(id, true); localVaiPara(la, lo); await dorme(700); return localCalcMundo(ms, la, lo).ceul; }, no = (G, a, b)=>{ const s = G.v.clone(), e = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), s).normalize(), n = new THREE.Vector3().crossVectors(s, e); return s.addScaledVector(e, a*Math.tan(G.ang/2)).addScaledVector(n, b*Math.tan(G.ang/2)).normalize(); };
      SIMT.data = Date.UTC(2027, 0, 10, 6); const eI = ceulEclipse('io', SIMT.data), T = ceulPeriodo('io'); let Q = await abre('io', eI.meio + T*0.5 + 9e6, 13, 51.2); for(let k = 0; k < 60 && !(LOCAL.ceul && LOCAL.ceul.globo.visible); k++) await dorme(150); await dorme(900);
      await le(no(Q.dono, 0, 0), 'luas: júpiter cheio'); await le(new THREE.Vector3(0.3, -0.5, -0.8).normalize(), 'luas: chão de io'); Q = await abre('io', eI.meio, 13, 51.2); await le(no(Q.dono, 0, 0), 'luas: júpiter no eclipse'); const sS = Q.dirS.clone().sub(Q.dono.v).normalize(); await le(Q.dono.v.clone().addScaledVector(sS, Math.tan(Q.dono.ang/2)*0.985).normalize(), 'luas: a beirada acesa');
      Q = await abre('mimas', Date.UTC(2027, 0, 10, 6), -23.6, 56.3); for(let k = 0; k < 24 && !(Q.dono.ilum > 0.9); k++) Q = await abre('mimas', Date.UTC(2027, 0, 10, 6) + k*ceulPeriodo('mimas')/24, -23.6, 56.3); await le(no(Q.dono, 0, 0), 'luas: saturno'); { const p = LOCAL.ceul.globo.material.uniforms.uPolo.value.clone(), s = Math.sign(Q.dirS.dot(p)); await le(Q.dono.v.clone().addScaledVector(p, -s*0.32*Math.tan(Q.dono.ang/2)).normalize(), 'luas: a sombra dos anéis'); await le(Q.dono.v.clone().addScaledVector(new THREE.Vector3().crossVectors(p, Q.dono.v).normalize(), 1.75*Math.tan(Q.dono.ang/2)).normalize(), 'luas: os anéis'); }
      await abre('tita', Date.UTC(2027, 0, 14, 6), 58.2, 35.9); LOCAL.semNevoa = false; ceulChao(); await le(new THREE.Vector3(0.3, 0.4, -0.8).normalize(), 'luas: a névoa de titã'); for(const k in guarda) if(guarda[k]) window.TEXFOTO[k] = guarda[k]; SIMT.pausado = false; localFecha(); await dorme(400);
    }
    /* o cênico: a cena de foco (toda pele é criada na hora) e um sistema de fora */
    for(const id of ['venus', 'terra', 'saturno', 'europa', 't1e', 'kepler452b']){
      if(!ALLBODIES[id]){ res.c['foco ' + id] = -2; continue; }
      gotoFocus(id); await dorme(3600);
      res.c['foco ' + id] = brilho(new THREE.Vector3(0, 0, 0));
    }
  }
  window.__res = JSON.stringify({res, err:window.__err});
}catch(e){ window.__res = 'ERRO ' + e.message + ' ' + String(e.stack).slice(0, 600); } })(); }
