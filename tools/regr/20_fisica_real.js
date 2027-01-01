//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=200
/* A FÍSICA DO MAPA 1:1, medida na cena: luas na distância real e no sentido certo, a Lua pela efeméride, o eixo
   e o dia da Terra e de Marte, os eclipses do catálogo acontecendo no mapa, os cometas no periélio certo, os
   troianos a 60 graus de Júpiter e os limites do zoom. Tudo é lido da posição de MUNDO dos objetos desenhados. */
const G = Math.PI/180, UN_KM = ESCR_UA/149597870;
const P = id=>{ const pk = acharPick(id); if(!pk) return null; return pk.getWorldPosition(new THREE.Vector3()); };
const lon = v=>(Math.atan2(-v.z, v.x)/G + 360) % 360;   /* a cena é (x_ecl, z_ecl, -y_ecl) */
const dif = (a, b)=>((a - b + 540) % 360) - 180;
const relogio = async ms=>{ SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = ms; await dorme(260); ACT.scene.updateMatrixWorld(true); };
ok('geral', 'a cena é o mapa 1:1 do Sol', ACT.kind === 'system' && !!ACT.escr && ST.sys === 'sol');
['sonda', 'cometa', 'satelite', 'asteroide', 'anao'].forEach(k=>{ FILTROBJ[k] = true; }); aplicaObjetos(); await dorme(400);
const T0 = Date.now(); await relogio(T0);

/* 1 · as luas na distância real */
{ const ruins = [], lista = [];
  for(const pid of ['marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao', 'eris']){
    const pp = P(pid); if(!pp){ ruins.push(pid + ' sem alvo'); continue; }
    for(const m of (ALLBODIES[pid].moons || [])){
      const km = ESCALA_REAL_LUAS[m.id]; const pm = P(m.id); if(!km){ ruins.push(m.id + ' sem distância na tabela'); continue; } if(!pm){ ruins.push(m.id + ' fora do mapa'); continue; }
      /* r330 · com o modelo do JPL a lua anda numa ELIPSE em volta do semi-eixo ajustado: a folga é a excentricidade dela
         (Nereida vai de 1,4 a 9,6 milhões de km), e as pequenas de Plutão oscilam com o passo de Plutão em volta do par */
      const elJ = LUAS_EL[m.id], kmJ = elJ ? elJ.a : km, exc = elJ ? elJ.e.reduce((a, x, i)=>i % 3 === 0 ? a + x : a, 0) : 0;
      const d = pm.distanceTo(pp)/UN_KM, e = (d - kmJ)/kmJ*100, folga = 0.6 + exc*108 + (elJ && elJ.b ? 6 : 0); lista.push(m.id);
      if(Math.abs(e) > folga) ruins.push(m.id + ' ' + e.toFixed(1) + '% (folga ' + folga.toFixed(1) + ')');
      if(elJ && Math.abs(elJ.a/km - 1) > 0.012) ruins.push(m.id + ': semi-eixo do ajuste a ' + ((elJ.a/km - 1)*100).toFixed(1) + '% da tabela');
    }
  }
  ok('r160', lista.length + ' luas no mapa, cada uma na distância real do planeta', !ruins.length && lista.length >= 45, ruins.slice(0, 8).join(' · ') || 'todas dentro da elipse de cada uma');
  ok('r285', 'Saturno desenha as 16 luas', (ALLBODIES.saturno.moons || []).every(m=>!!P(m.id))); }

/* 2 · o sentido das órbitas: desde o r330 as luas andam no plano de verdade (as de Urano de pé sobre a eclíptica), e a
   conferência do sentido, medida em 3D contra o giro do planeta, mora em 22_jpl.js */

/* 3 · a Lua pela efeméride */
{ const L = localLua(T0), pT = P('terra'), pL = P('lua'), g = pL.clone().sub(pT);
  const lamJ = (L.lam/G - 0.00024381*((T0 - 946728000000)/MS_ANO)/G + 360) % 360;
  perto('r325', 'Lua: longitude vista da Terra igual à da efeméride', dif(lon(g), lamJ), 0, 0.05, '°');
  perto('r325', 'Lua: latitude sobre a eclíptica igual à da efeméride', Math.asin(g.y/g.length())/G, L.beta/G, 0.05, '°');
  perto('r325', 'Lua: distância da data (não a média)', g.length()/UN_KM, L.r, 60, ' km');
  const pele = ACT.peles.find(x=>x.id === 'lua');
  if(pele){ const loc = pele.mesh.worldToLocal(pT.clone()); const lo = Math.atan2(-loc.z, loc.x)/G, la = Math.asin(loc.y/loc.length())/G;
    ok('r325', 'Lua: a face de sempre (longitude 0) virada para a Terra', Math.abs(lo) < 10 && Math.abs(la) < 10, 'a Terra fica sobre a longitude ' + lo.toFixed(1) + '°, latitude ' + la.toFixed(1) + '° da Lua'); }
  const f = faseDaLua(), sunDir = pT.clone().multiplyScalar(-1), cosE = sunDir.normalize().dot(g.clone().normalize());
  perto('r302', 'Lua: a fração iluminada do relógio bate com a geometria do mapa', (1 - cosE)/2*100, f.ilum*100, 0.6, '%'); }

/* 4 · os eclipses do catálogo acontecem no mapa */
{ const sep = ()=>{ const pT = P('terra'), g = P('lua').sub(pT); return Math.acos(Math.max(-1, Math.min(1, pT.clone().multiplyScalar(-1).normalize().dot(g.normalize()))))/G; };
  await relogio(Date.UTC(2026, 7, 12, 17, 46)); perto('r287', 'eclipse total do Sol de 12 AGO 2026 17:46: Lua na frente do Sol', sep(), 0, 1.0, '°');
  await relogio(Date.UTC(2026, 7, 28, 4, 13)); perto('r156', 'eclipse da Lua de 28 AGO 2026 04:13: Lua oposta ao Sol', sep(), 180, 1.2, '°');
  await relogio(Date.UTC(2027, 7, 2, 10, 7)); perto('r108', 'eclipse total do Sol de 2 AGO 2027 10:07', sep(), 0, 1.0, '°');
  await relogio(Date.UTC(2028, 6, 22, 2, 56)); perto('r108', 'eclipse total do Sol de 22 JUL 2028 02:56', sep(), 0, 1.0, '°');
  await relogio(T0); }

/* 5 · a Terra e Marte: eixo e ponto subsolar lidos da malha */
{ const eixo = (id, esp)=>{ const pl = ACT.peles.find(x=>x.id === id); if(!pl) return NaN; const y = new THREE.Vector3(0, 1, 0).transformDirection(pl.mesh.matrixWorld); return Math.acos(Math.max(-1, Math.min(1, y.dot(esp))))/G; };
  perto('r316', 'Terra: o eixo aponta para o polo celeste', eixo('terra', new THREE.Vector3(0, Math.cos(23.4393*G), -Math.sin(23.4393*G))), 0, 0.3, '°');
  const sub = id=>{ const pl = ACT.peles.find(x=>x.id === id); const loc = pl.mesh.worldToLocal(new THREE.Vector3(0, 0, 0)); return {lon:Math.atan2(-loc.z, loc.x)/G, lat:Math.asin(loc.y/loc.length())/G}; };
  const sT = sub('terra'), so = localSol(T0), dec = Math.asin(Math.sin(23.4393*G)*Math.sin(so.lam))/G;
  perto('r165', 'Terra: o Sol a pino sobre a longitude certa (dia e noite no lugar)', dif(sT.lon, lonSubsolar(T0, 'terra')), 0, 1.5, '°');
  perto('r316', 'Terra: latitude do Sol a pino igual à declinação do Sol', sT.lat, dec, 0.8, '°');
  await relogio(Date.UTC(2026, 11, 21, 12, 0)); const sD = sub('terra'); perto('r316', 'solstício de dezembro: Sol a pino a 23,4° S', sD.lat, -23.43, 0.6, '°');
  await relogio(Date.UTC(2026, 8, 23, 0, 5)); const sE = sub('terra'); perto('r316', 'equinócio de setembro: Sol a pino no equador', sE.lat, 0, 0.6, '°');
  await relogio(T0);
  const sM = sub('marte'); perto('r301', 'Marte: Sol a pino na longitude do relógio marciano (Mars24)', dif(sM.lon, lonSubsolar(T0, 'marte')), 0, 2.0, '°');
  await relogio(T0 + 88775244); const sM2 = sub('marte'); perto('r301', 'Marte: um sol (24 h 39 min 35 s) depois, o mesmo meridiano', dif(sM2.lon, sM.lon), 0, 1.0, '°');
  await relogio(T0 + 86400000); const sM3 = sub('marte'); perto('r301', 'Marte: um dia terrestre depois, 9,6° antes de fechar a volta', Math.abs(dif(sM3.lon, sM.lon)), 9.6, 1.2, '°');
  await relogio(T0); }

/* 6 · cometas, troianos e visitantes */
{ const rUA = id=>{ const p = P(id); return p ? p.length()/ESCR_UA : NaN; };
  await relogio(Date.UTC(1986, 1, 9, 11, 0)); perto('r136', 'Halley no periélio de 9 FEV 1986', rUA('halley'), 0.586, 0.01, ' UA');
  await relogio(Date.UTC(2024, 11, 24, 11, 53)); perto('r270', 'Parker no mergulho de 24 DEZ 2024', rUA('parker'), 0.0459, 0.004, ' UA');
  await relogio(Date.UTC(2028, 3, 9, 14, 0)); perto('r325', '67P no periélio de 9 ABR 2028', rUA('p67'), 1.2126, 0.01, ' UA');
  await relogio(Date.UTC(2025, 9, 29, 12, 0)); perto('r237', '3I/ATLAS no periélio de 29 OUT 2025', rUA('atlas3i'), 1.36, 0.03, ' UA');
  await relogio(Date.UTC(2029, 3, 13, 21, 46)); { const d = P('apophis').distanceTo(P('terra'))/UN_KM; ok('r244', 'Apophis em 13 ABR 2029: colado na Terra na escala do sistema (menos de 0,02 UA)', d < 0.02*149597870, Math.round(d).toLocaleString('pt-BR') + ' km'); }
  await relogio(T0);
  const lj = lon(P('jupiter')); const tro = [['eurybates', 60], ['hektor', 60], ['patroclus', -60]].map(([id, esp])=>{ const d = dif(lon(P(id)), lj); return {id, d, ok:Math.sign(d) === Math.sign(esp) && Math.abs(d) > 35 && Math.abs(d) < 95}; });
  ok('r274', 'troianos: Euríbates e Heitor à frente de Júpiter, Pátroclo atrás', tro.every(x=>x.ok), tro.map(x=>x.id + ' ' + x.d.toFixed(0) + '°').join(' · ')); }

/* 7 · as manchas do Sol no mapa */
await tenta('r322', 'manchas no Sol do 1:1', async ()=>{
  await ate(()=>SOLR.pronto || SOLR.erro, 20000); await dorme(800);
  const regs = ACT.pickables.filter(o=>o.userData && o.userData.act === 'regiao');
  const pT = P('terra').normalize();
  const frente = regs.filter(o=>o.getWorldPosition(new THREE.Vector3()).normalize().dot(pT) > 0).length;
  ok('r322', 'manchas de hoje no Sol do mapa, do lado voltado para a Terra', SOLR.pronto && regs.length === SOLR.regs.length && frente === regs.length, regs.length + ' manchas, ' + frente + ' na face da Terra (o SWPC lista ' + SOLR.regs.length + ')');
  /* r328 · o desenho da mancha tem o tamanho dela na pele do Sol em qualquer zoom, e o toque só a pega quando é visível */
  const man = ACT.scene.getObjectByName('manchas'), pen = man ? man.children.filter(o=>o.userData.regiao && !o.userData.act && o.renderOrder === 5) : [];
  if(!pen.length){ R.notas.push('o Sol está sem manchas hoje: o tamanho e o toque das regiões ficaram sem conferir'); return; }
  const v3 = ()=>new THREE.Vector3(), kpx = ()=>(CRECT.height/2)/Math.tan(camera.fov*Math.PI/360), g0 = {yaw:CAM.yaw, pitch:CAM.pitch, dist:CAM.dist, card:ST.mapCard};
  const tela = p=>{ const q = p.clone().project(camera); return [(q.x + 1)/2*CRECT.width + CRECT.left, (1 - q.y)/2*CRECT.height + CRECT.top]; };
  const vai = async d=>{ CAMTW = null; ZOOM = null; ST.mapCard = null; CAM.pivot.set(0, 0, 0); CAM.yaw = Math.atan2(pT.x, pT.z); CAM.pitch = Math.asin(pT.y); CAM.dist = d; await dorme(700); };
  const mede = ()=>({esc:pen.map(o=>o.getWorldScale(v3()).x), px:pen.map(o=>o.geometry.parameters.radius/camera.position.distanceTo(o.getWorldPosition(v3()))*kpx()), toque:(()=>{ const t = tela(regs[0].getWorldPosition(v3())), h = rayHit(t[0] + 2, t[1] + 1.5); return h ? h.act + ':' + h.id : 'nada'; })()   /* r339 · o toque cai a 2 px do centro: o centro exato do alvo é o vértice comum dos gomos do círculo, e um raio em cima dele acerta de 0 a 4 gomos conforme o arredondamento (medido: 3 erros em 35 toques, com o r338 também) */, sol:Math.asin(Math.min(1, 0.0697/CAM.dist))*0 + 0.0697/CAM.dist*kpx()});
  await vai(0.25); const a = mede(); await vai(3); const b = mede();
  { await vai(0.25); const T = regs.map(o=>{ const t = tela(o.getWorldPosition(v3())), h = rayHit(t[0], t[1]); return h && h.act === 'regiao'; }); ok('r363', 'toda mancha responde ao toque, também perto da borda do Sol', T.every(Boolean), T.filter(Boolean).length + ' de ' + T.length);
    CAM.yaw += Math.PI; CAM.pitch = -CAM.pitch; await dorme(700); const F = regs.map(o=>{ const t = tela(o.getWorldPosition(v3())), h = rayHit(t[0], t[1]); return h ? h.act : ''; }); ok('r363', 'e por trás do Sol nenhuma atravessa', !F.includes('regiao'), F.join(' ')); await vai(3); }
  ok('r328', 'a penumbra desenhada tem o tamanho real em qualquer zoom (o laço dos alvos do 1:1 não a infla mais)', pen.length === regs.length && a.esc.concat(b.esc).every(s=>Math.abs(s - 1) < 1e-6), 'escala ' + a.esc.map(s=>s.toFixed(2)).join('/') + ' de perto e ' + b.esc.map(s=>s.toFixed(2)).join('/') + ' de longe');
  ok('r328', 'afastando, a mancha encolhe na tela junto com o Sol', a.px.every((p, i)=>p > 2 && b.px[i] < p/8 && b.px[i] < 1.5), 'com o Sol a ' + Math.round(a.sol) + ' px de raio a penumbra tem ' + a.px.map(p=>p.toFixed(1)).join('/') + ' px; com o Sol a ' + Math.round(b.sol) + ' px, ' + b.px.map(p=>p.toFixed(2)).join('/') + ' px');
  ok('r328', 'de perto o toque na mancha abre a região; com o Sol pequeno na tela, abre o Sol', /^regiao:/.test(a.toque) && b.toque === 'focus:sol', a.toque + ' · ' + b.toque);
  CAMTW = null; ZOOM = null; ST.mapCard = g0.card; CAM.yaw = g0.yaw; CAM.pitch = g0.pitch; CAM.dist = g0.dist; await dorme(400);
});

/* 8 · os limites do zoom e os níveis */
{ const al = LY_UA*ESCR_UA;
  ok('r155', 'o zoom vai de 1,45 raio de um planeta a 4 milhões de anos-luz', CAM.max >= 3.9e6*al, (CAM.max/al/1e6).toFixed(1) + ' milhões de al');
  const n = d=>{ const g = CAM.dist; CAM.dist = d; const r = nivel1x1(); CAM.dist = g; return r; };
  ok('r185', 'o rastro acompanha o zoom: sistema, galáxia, universo', n(100) === 'sistema' && n(2e4*al) === 'galaxia' && n(1e6*al) === 'universo', n(100) + ' / ' + n(2e4*al) + ' / ' + n(1e6*al));
  ok('r153', 'o centro da galáxia a 26 mil anos-luz', ACT.galCentro && Math.abs(ACT.galCentro.length()/al - 26000) < 800, ACT.galCentro ? Math.round(ACT.galCentro.length()/al) + ' al' : 'sem centro');
  const a = ACT.ceuAlvos || {}; ok('r155', 'Andrômeda a 2,5 milhões de anos-luz e as Nuvens de Magalhães', a.andromeda && Math.abs(a.andromeda.length()/al - 2.5e6) < 1e5 && !!a.magalhaes && !!a.pnm, Object.keys(a).filter(k=>!/^exo_/.test(k)).length + ' alvos no céu profundo'); }
SIMT.vel = 'real'; SIMT.pausado = false; SIMT.data = Date.now();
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
