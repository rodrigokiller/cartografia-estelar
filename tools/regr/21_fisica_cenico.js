//@ hash=sistema=sol
//@ lang=pt-BR
//@ tempo=200
/* O MAPA CÊNICO TAMBÉM É PRECISO: só as distâncias são desenhadas. Ângulo real de cada planeta na data, a Lua na
   direção da efeméride, o eixo e o dia da Terra e de Marte, e a entrada no foco da Terra com a Lua no mesmo
   ângulo do mapa. */
const G = Math.PI/180;
const P = id=>{ const pk = acharPick(id); if(!pk) return null; return pk.getWorldPosition(new THREE.Vector3()); };
const lon = v=>(Math.atan2(-v.z, v.x)/G + 360) % 360;
const dif = (a, b)=>((a - b + 540) % 360) - 180;
ok('geral', 'a cena é o mapa cênico do Sol', ACT.kind === 'system' && !ACT.escr && ST.sys === 'sol');
const T0 = SIMT.data; ACT.scene.updateMatrixWorld(true);

/* 1 · o ângulo de cada planeta é o real da data (o mesmo Kepler do 1:1) */
{ const res = [];
  for(const id of ['mercurio', 'venus', 'terra', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao']){
    const k = corpoAU(id, T0); if(!k){ res.push(id + ' sem Kepler ✗'); continue; }
    const esp = (Math.atan2(k.y, k.x)/G + 360) % 360, d = dif(lon(P(id)), esp);
    res.push(id + ' ' + d.toFixed(2) + '°' + (Math.abs(d) < 0.6 ? '' : ' ✗'));
  }
  ok('r316', 'cênico: cada planeta no ângulo real da data', !res.some(x=>/✗/.test(x)), res.join(' · ')); }
{ const ordem = ['mercurio', 'venus', 'terra', 'marte', 'jupiter', 'saturno', 'urano', 'netuno'].map(id=>P(id).length());
  ok('geral', 'cênico: as órbitas crescem de Mercúrio a Netuno e cabem na tela', ordem.every((r, i)=>i === 0 || r > ordem[i - 1]) && ordem[7] < 80, ordem.map(r=>r.toFixed(0)).join(' ')); }

/* 2 · a Lua na direção real, a face de sempre para a Terra */
{ const L = localLua(T0), pT = P('terra'), pL = P('lua'), g = pL.clone().sub(pT);
  const lamJ = (L.lam/G - 0.00024381*((T0 - 946728000000)/MS_ANO)/G + 360) % 360;
  perto('r325', 'cênico: a Lua na longitude da efeméride', dif(lon(g), lamJ), 0, 0.1, '°');
  const f = faseDaLua(), cosE = pT.clone().multiplyScalar(-1).normalize().dot(g.clone().normalize());
  perto('r302', 'cênico: a fase do relógio bate com a geometria do mapa', (1 - cosE)/2*100, f.ilum*100, 1.0, '%'); }

/* 3 · eixo e dia da Terra e de Marte */
{ const giro = id=>ACT.liveGiro.find(x=>x.id === id);
  const gT = giro('terra'), gM = giro('marte');
  ok('r316', 'cênico: Terra e Marte giram pelo relógio (não pelo giro decorativo)', !!gT && !!gM && !ACT.spinners.some(s=>s.id === 'terra' || s.id === 'marte'), 'decorativos: ' + ACT.spinners.length);
  const y = new THREE.Vector3(0, 1, 0).transformDirection(gT.mesh.matrixWorld);
  perto('r316', 'cênico: o eixo da Terra aponta para o polo celeste', Math.acos(Math.min(1, y.dot(new THREE.Vector3(0, Math.cos(23.4393*G), -Math.sin(23.4393*G)))))/G, 0, 0.3, '°');
  const sub = g=>{ const pos = g.grupo.getWorldPosition(new THREE.Vector3()); /* no cênico o Sol continua na origem */ const loc = g.mesh.worldToLocal(new THREE.Vector3(0, 0, 0)); return Math.atan2(-loc.z, loc.x)/G; };
  perto('r165', 'cênico: Terra com o Sol a pino na longitude certa', dif(sub(gT), lonSubsolar(T0, 'terra')), 0, 1.5, '°');
  perto('r325', 'cênico: Marte com o Sol a pino na longitude do relógio marciano', dif(sub(gM), lonSubsolar(T0, 'marte')), 0, 2.0, '°');
  const yM = new THREE.Vector3(0, 1, 0).transformDirection(gM.mesh.matrixWorld), k = corpoAU('marte', T0);
  ok('r179', 'cênico: o eixo de Marte inclinado uns 25 graus', Math.abs(Math.acos(yM.y)/G - 26.7) < 2.5, (Math.acos(yM.y)/G).toFixed(1) + '° da normal da eclíptica (25,2 do eixo mais 1,85 da órbita)'); }

/* 4 · dia e noite no cênico */
ok('r161', 'cênico: todo corpo tem dia e noite pelo lado do Sol', ACT.solLuz && ACT.solLuz.length >= 40, (ACT.solLuz || []).length + ' peles iluminadas pelo Sol');

/* 5 · o céu real também no cênico */
ok('r177', 'cênico: o céu real (estrelas e constelações) está na cena', !!ACT.sceneCeu && !!ACT.ceuLinhas && (ACT.ceuPicks || []).length >= 120, (ACT.ceuPicks || []).length + ' alvos no céu');
ok('r298', 'cênico: a faixa da Via Láctea está no céu', !!(ACT.sceneCeu && ACT.sceneCeu.userData.viaFaixa));

/* 6 · entrar na Terra: a Lua do foco no mesmo ângulo do mapa */
await tenta('r161', 'foco da Terra', async ()=>{
  const pT = P('terra'), g = P('lua').sub(pT), elong = Math.acos(Math.max(-1, Math.min(1, pT.clone().multiplyScalar(-1).normalize().dot(g.normalize()))))/G;
  gotoFocus('terra', true); await ate(()=>ACT.kind === 'focus' && ST.body === 'terra' && !DIVE, 9000); await dorme(700);
  ok('r31', 'ENTRAR na Terra abre a cena de foco', ACT.kind === 'focus' && ST.body === 'terra');
  ACT.scene.updateMatrixWorld(true);
  const kid = (ACT.subKids || [])[0];
  if(kid && kid.kh.children.length){
    const grp = kid.kh.children.find(c=>c.children && c.children.length) || kid.kh.children[0];
    const pk = grp.getWorldPosition(new THREE.Vector3()), c0 = ACT.wrap ? ACT.wrap.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3();
    const e2 = Math.acos(Math.max(-1, Math.min(1, ACT.luzDir.clone().normalize().dot(pk.sub(c0).normalize()))))/G;
    perto('r161', 'a Lua entra no foco com a mesma elongação do mapa', e2, elong, 6, '°');
  } else ok('r161', 'a Lua aparece no foco da Terra', false, 'sem luas na cena');
  ok('r312', 'foco cênico da Terra tem o botão do planetário', !!document.getElementById('btnlocal'));
  ok('r103', 'foco da Terra tem ◈ VER O SISTEMA PLANETÁRIO', !!document.getElementById('btnsubsis'));
  ok('r161', 'no foco o Sol ilumina de um rumo fixo no mundo', (ACT.luzFoco || []).length >= 3, (ACT.luzFoco || []).length + ' peles');
  up(); await ate(()=>ACT.kind === 'system' && !DIVE, 9000); await dorme(500);
  ok('r38', 'sair do foco devolve o mapa do sistema', ACT.kind === 'system' && ST.level === 'system');
});

/* r331 · o toque no mapa cênico: luas e satélites com o nome descansando (zoom longe) não pegam toque */
await tenta('r331', 'o toque no cênico', async ()=>{
  const tela = o=>{ const v = new THREE.Vector3(); o.getWorldPosition(v); v.project(camera); return {x:(v.x*0.5 + 0.5)*CRECT.width + CRECT.left, y:(-v.y*0.5 + 0.5)*CRECT.height + CRECT.top, z:v.z}; };
  const rotulo = id=>{ const pk = acharPick(id); if(!pk) return null; pickDorme(pk); return pk.lblDe; };
  const comNome = id=>{ const L = rotulo(id); if(!L) return false; if(L._vis !== false) return true; if(L.off || L._dorme) return false; const v = new THREE.Vector3(); L.get(v); v.project(camera); return v.z > 1 || Math.abs(v.x) > 1 || Math.abs(v.y) > 1; };
  for(const d of [48, 130]){
    ZOOM = null; CAMTW = null; ST.mapCard = null; CAM.pivot.set(0, 0, 0); CAM.dist = d; CAM.pitch = 0.9; CAM.yaw = 0.65; await dorme(650); ACT.scene.updateMatrixWorld(true);
    const semNome = []; let toques = 0;
    for(const id of ['terra', 'marte', 'jupiter', 'saturno', 'urano', 'netuno']){
      const p = tela(acharPick(id)); if(p.z > 1) continue;
      for(const [dx, dy] of [[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7], [12, 5], [-12, 5], [5, -12]]){ const ud = rayHit(p.x + dx, p.y + dy); toques++; if(ud && ud.act === 'focus' && ALLBODIES[ud.id] && !comNome(ud.id)) semNome.push(id + '>' + ud.id); }
    }
    ok('r331', 'no cênico a ' + d + ' un, o toque nunca abre lua ou satélite sem nome na tela', semNome.length === 0 && toques >= 24, [...new Set(semNome)].slice(0, 6).join(' · ') || toques + ' toques');
  }
  ZOOM = null; CAM.dist = 48; await dorme(400);
});
/* r337 · A SOMBRA FANTASMA. As sombras extras do r335 (uSombraB) nasciam LIGADAS com raio zero em toda pele que o sombrasPoe
   não visita (Vênus, Mercúrio, as luas, os corpos fora do mapa do Sol): o Vector4 do three nasce com w = 1, e o w é o
   'ligada'. Com raio zero o smoothstep da sombra fica com as duas bordas iguais, o que o GLSL deixa indefinido: no Windows
   (D3D) dá 0 e nada aparecia em sonda nenhuma; no celular dá 1 e o corpo ficava preto no modo desenho (o print dele de
   Vênus, 28 DEZ 2026). A sonda roda no D3D e não vê a cor: confere o estado que causa o defeito */
await tenta('r337', 'nenhuma sombra fantasma', async ()=>{
  let n = 0, ruins = 0;
  ACT.scene.traverse(m=>{ const u = m.material && m.material.uniforms; if(!u || !u.uSombraB) return; n++; if(u.uSombraB.value.some(q=>q.w > 0.5 && !(q.z > 0.0005)) || (u.uSombraOn.value > 0.5 && !(u.uSombraR.value > 0.0005))) ruins++; });
  ok('r337', 'nenhuma pele do mapa tem sombra ligada com raio zero (no celular ela pintava o corpo de preto)', n >= 8 && ruins === 0, n + ' peles · ' + ruins + ' com sombra fantasma');
  const mt = planetMaterial(ALLBODIES.venus.visual), ub = mt.uniforms.uSombraB.value;
  ok('r337', 'toda pele nova nasce com as sombras extras desligadas', ub.length === 2 && ub.every(q=>q.x === 0 && q.y === 0 && q.z === 0 && q.w === 0) && mt.uniforms.uSombraOn.value === 0, ub.map(q=>q.toArray().join(',')).join(' | '));
  ok('r337', 'e o shader ignora sombra de raio zero, na primeira e nas extras', /uSombraOn > 0\.5 && uSombraR > 0\.0005/.test(PLANET_FRAG) && /sB\.w > 0\.5 && sB\.z > 0\.0005/.test(PLANET_FRAG));
  { const ia = ANIM_MATS.indexOf(mt); if(ia >= 0) ANIM_MATS.splice(ia, 1); mt.dispose(); }
});

/* r343 · a faixa do eclipse e a sombra do instante no globo do mapa cênico */
await tenta('r343', 'a sombra do eclipse no cênico', async ()=>{
  const sepG = (la1, lo1, la2, lo2)=>Math.acos(Math.max(-1, Math.min(1, Math.sin(la1*G)*Math.sin(la2*G) + Math.cos(la1*G)*Math.cos(la2*G)*Math.cos((lo1 - lo2)*G))))/G;
  emapaAbre(Date.UTC(2027, 7, 2, 10, 7), 25.69, 32.64); await ate(()=>!!EMAPA.e, 9000);
  const e = EMAPA.e; emapaTerra(); await ate(()=>!!EMAPA.faixa && !CAMTW, 14000);
  SIMT.pausado = true; SIMT.data = e.max; await dorme(900);
  const oo = ACT.objs.find(x=>x.id === 'terra'), lv = ACT.liveGiro.find(x=>x.grupo === oo.corpo), um = lv.mesh.material.uniforms, pk = acharPick('terra');
  const vT = pk.getWorldPosition(new THREE.Vector3()), dC = camera.position.clone().sub(vT).normalize(), dS = vT.clone().multiplyScalar(-1).normalize();
  const d = sepG(Math.asin(um.uSombraPos.value.y)/G, -um.uSombraPos.value.x/G, e.ge.lat/G, e.ge.lon/G);
  ok('r343', 'no mapa cênico a faixa do eclipse também entra na Terra desenhada, e a câmera chega pelo lado do dia', ACT.kind === 'system' && !ACT.escr && !!EMAPA.faixa && EMAPA.faixa.parent === lv.mesh && dC.dot(dS) > 0.95 && CAM.dist >= 4.4, 'cos ' + dC.dot(dS).toFixed(3) + ' · zoom ' + CAM.dist.toFixed(1));
  ok('r343', 'no máximo de 2 AGO 2027 a sombra da Lua cai em cima do ponto de maior eclipse, no Egito', um.uSombraOn.value === 1 && d < 1.5, 'a ' + d.toFixed(2) + '°');
  SIMT.pausado = false; SIMT.data = T0; await dorme(700);
  ok('r343', 'de volta à data de hoje a faixa sai', !EMAPA.faixa);
  fecharFicha(); await dorme(300);
});
