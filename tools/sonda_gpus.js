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
      for(let m = 14; m < 130; m++){ TRAJ.prog = trajProgDeMs(TRAJ.ms0 + m*60000); await dorme(60); const q = borda(1.001, 1).mu; if(q > 0.25 && q < 0.7) break; }
      await dorme(900);
      const mede = (fora, abaixo)=>{ const p = borda(fora, abaixo).v; camera.up.copy(DENTRO.corpos[0].n).negate(); camera.lookAt(p); camera.updateMatrixWorld(true); DENTRO.ar.forEach(a=>{ a.m.material.uniforms.uS.value.copy(DENTRO.corpos[0].v).negate().normalize().applyQuaternion(camera.quaternion.clone().invert()); }); return brilho(p); };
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
    /* o cênico: a cena de foco (toda pele é criada na hora) e um sistema de fora */
    for(const id of ['venus', 'terra', 'saturno', 'europa', 't1e', 'kepler452b']){
      if(!ALLBODIES[id]){ res.c['foco ' + id] = -2; continue; }
      gotoFocus(id); await dorme(3600);
      res.c['foco ' + id] = brilho(new THREE.Vector3(0, 0, 0));
    }
  }
  window.__res = JSON.stringify({res, err:window.__err});
}catch(e){ window.__res = 'ERRO ' + e.message + ' ' + String(e.stack).slice(0, 600); } })(); }
