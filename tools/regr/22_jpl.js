//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=260
//@ dados=LUAS_REF:luas_ref.json
/* AS LUAS E O APOPHIS PELO JPL (r330), medidos na cena do mapa 1:1 contra vetores do JPL Horizons guardados em
   tools/regr/luas_ref.json (gerado por tools/luas.js: cada lua vista do centro do dono em três datas, em km, na
   eclíptica J2000). Mais os fatos conhecidos de antemão: o equinócio de Saturno e o de Urano (o Sol no plano dos
   anéis), as luas no plano do equador do planeta, e a passagem do Apophis a 38 mil km do centro da Terra. */
const G = Math.PI/180, UN_KM = ESCR_UA/149597870;
const P = id=>{ const pk = acharPick(id); if(!pk) return null; return pk.getWorldPosition(new THREE.Vector3()); };
const relogio = async ms=>{ SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = ms; await dorme(260); ACT.scene.updateMatrixWorld(true); };
const jdMs = jd=>(jd - 2440587.5)*86400000;
const dataTxt = ms=>new Date(ms).toISOString().slice(0, 10);
ok('geral', 'a cena é o mapa 1:1 do Sol', ACT.kind === 'system' && !!ACT.escr && ST.sys === 'sol');
['sonda', 'cometa', 'satelite', 'asteroide', 'anao'].forEach(k=>{ FILTROBJ[k] = true; }); aplicaObjetos(); await dorme(400);
const T0 = Date.now();
ok('r330', 'a tabela das luas tem as 51 (todas menos a Lua, que tem efeméride própria)', Object.keys(LUAS_EL).length === 51 && !LUAS_EL.lua, Object.keys(LUAS_EL).length + ' luas');

/* 1 · cada lua contra o JPL, em três datas */
const FOLGA = {himalia:7, febe:7, epimeteu:4.5, jano:2.5, hiperion:3.5, pandora:3, prometeu:2, nereida:3};
for(let k = 0; k < LUAS_REF.datas.length; k++){
  const ms = jdMs(LUAS_REF.datas[k]); await relogio(ms);
  const ruins = []; let n = 0, pior = 0, quem = '', somaD = 0;
  for(const id in LUAS_REF.luas){
    const ref = LUAS_REF.luas[id][k]; if(!ref) continue;
    const el = LUAS_EL[id]; if(!el){ ruins.push(id + ' sem modelo'); continue; }
    const pm = P(id), pp = P(el.p); if(!pm || !pp){ ruins.push(id + ' fora do mapa'); continue; }
    const v = pm.sub(pp), e = new THREE.Vector3(v.x, -v.z, v.y).multiplyScalar(1/UN_KM), r = new THREE.Vector3(ref[0], ref[1], ref[2]);
    const ang = e.angleTo(r)/G, dd = Math.abs(e.length()/r.length() - 1)*100; n++; somaD += dd;
    if(ang > pior){ pior = ang; quem = id; }
    if(ang > (FOLGA[id] || 1.5)) ruins.push(id + ' ' + ang.toFixed(1) + '°');
    if(dd > (id === 'himalia' || id === 'febe' ? 6 : 2.5)) ruins.push(id + ' distância ' + dd.toFixed(1) + '%');
  }
  ok('r330', 'em ' + dataTxt(ms) + ' as ' + n + ' luas estão onde o JPL diz', !ruins.length && n >= 45, ruins.slice(0, 8).join(' · ') || ('a pior: ' + quem + ' a ' + pior.toFixed(2) + '°; distância média ' + (somaD/n).toFixed(2) + '% fora'));
  if(k === 1){
    const um = id=>{ const el = LUAS_EL[id], v = P(id).sub(P(el.p)), ref = LUAS_REF.luas[id][k]; return new THREE.Vector3(v.x, -v.z, v.y).angleTo(new THREE.Vector3(ref[0], ref[1], ref[2]))/G; };
    perto('r330', 'Io a menos de 0,3 grau do JPL', um('io'), 0, 0.3, '°');
    perto('r330', 'Titã a menos de 0,3 grau do JPL', um('tita'), 0, 0.3, '°');
    perto('r330', 'Tritão a menos de 0,3 grau do JPL', um('tritao'), 0, 0.3, '°');
    perto('r330', 'Caronte a menos de 0,3 grau do JPL', um('caronte'), 0, 0.3, '°');
  }
}

/* 2 · o eixo dos planetas (o polo da IAU) e as luas no plano do equador */
await relogio(T0);
const eixo = id=>{ const o = ACT.objs.find(x=>x.id === id); let g = o && o.corpo; if(!g){ const pk = acharPick(id); g = pk && pk.parent; } if(!o || !o.corpo) return null; return new THREE.Vector3(0, 1, 0).transformDirection(o.corpo.matrixWorld); };
const poloCena = id=>{ const p = POLOS_IAU[id], a = p.a0*G, d = p.d0*G, e = 23.4392911*G; const x = Math.cos(d)*Math.cos(a), y = Math.cos(d)*Math.sin(a), z = Math.sin(d); return new THREE.Vector3(x, -y*Math.sin(e) + z*Math.cos(e), -(y*Math.cos(e) + z*Math.sin(e))).normalize(); };
{ const res = [];
  for(const id of ['jupiter', 'saturno', 'urano', 'netuno']){ const ex = eixo(id); if(!ex){ res.push(id + ' sem corpo'); continue; } const a = ex.angleTo(poloCena(id))/G; if(a > 0.3) res.push(id + ' ' + a.toFixed(1) + '°'); }
  ok('r330', 'Júpiter, Saturno, Urano e Netuno com o eixo no polo da IAU', !res.length, res.join(' · ') || 'os quatro a menos de 0,3°'); }
{ const lat = (m, p)=>{ const v = P(m).sub(P(p)).normalize(); return Math.asin(Math.max(-1, Math.min(1, v.dot(eixo(p)))))/G; };
  perto('r330', 'Encélado anda no plano dos anéis de Saturno', lat('encelado', 'saturno'), 0, 0.3, '°');
  perto('r330', 'Titã anda no plano dos anéis de Saturno', lat('tita', 'saturno'), 0, 0.8, '°');
  perto('r330', 'Titânia anda no plano do equador de Urano (de pé sobre a eclíptica)', lat('titania', 'urano'), 0, 0.4, '°');
  const vJ = P('japeto').sub(P('saturno')), nJ = new THREE.Vector3(); { const o = {x:0, y:0, z:0, nx:0, ny:0, nz:1}; luaJPL('japeto', SIMT.data, o); nJ.set(o.nx, o.nz, -o.ny); }
  perto('r330', 'Jápeto anda fora do equador de Saturno (o plano dele fica a 15 graus)', nJ.angleTo(eixo('saturno'))/G, 15.5, 1.5, '°'); }
/* os equinócios: o Sol no plano do equador (o anel de Saturno de perfil em 6 MAI 2025; Urano em 7 DEZ 2007) */
{ const latSol = id=>{ const s = P(id).multiplyScalar(-1).normalize(); return Math.asin(Math.max(-1, Math.min(1, s.dot(eixo(id)))))/G; };
  await relogio(Date.UTC(2025, 4, 6)); perto('r330', 'equinócio de Saturno em 6 MAI 2025: o Sol no plano dos anéis', latSol('saturno'), 0, 0.5, '°');
  await relogio(Date.UTC(2017, 4, 24)); perto('r330', 'solstício de Saturno em MAI 2017: os anéis abertos 26,7 graus para o Sol', Math.abs(latSol('saturno')), 26.7, 0.6, '°');
  await relogio(Date.UTC(2032, 3, 12)); perto('r330', 'solstício de Saturno em ABR 2032: os anéis abertos ao máximo de novo', Math.abs(latSol('saturno')), 26.7, 0.6, '°');
  await relogio(Date.UTC(2007, 11, 7)); perto('r330', 'equinócio de Urano em 7 DEZ 2007: o Sol sobre o equador', latSol('urano'), 0, 1.0, '°');
  await relogio(T0); }

/* 3 · o sentido: as luas regulares giram com o planeta; Tritão e Febe, ao contrário */
{ const giro = id=>{ const p = POLOS_IAU[id]; return poloCena(id).multiplyScalar(p.s); };
  const casos = [['fobos', 'marte', 1], ['io', 'jupiter', 1], ['tita', 'saturno', 1], ['febe', 'saturno', -1], ['miranda', 'urano', 1], ['tritao', 'netuno', -1], ['caronte', 'plutao', 1]];
  const res = [];
  for(const [m, p, s] of casos){
    await relogio(T0); const a = P(m).sub(P(p));
    await relogio(T0 + 360/LUAS_EL[m].n/8*86400000); const b = P(m).sub(P(p));
    const ang = a.angleTo(b)/G, lado = Math.sign(new THREE.Vector3().crossVectors(a, b).dot(giro(p)));
    res.push(m + ' ' + (lado*ang).toFixed(0) + '°' + ((lado === s && ang > 25 && ang < 65) ? '' : ' ✗'));
  }
  await relogio(T0);
  ok('r330', 'um oitavo de volta adiante, 45 graus no sentido do giro do planeta (Tritão e Febe ao contrário)', !res.some(x=>/✗/.test(x)), res.join(' · ')); }

/* 4 · cada lua anda em cima do anel desenhado */
{ const res = [];
  for(const id of ['io', 'tita', 'japeto', 'miranda', 'tritao', 'nereida', 'hidra']){
    const o = ACT.sel.orbits.find(x=>x.id === id), pm = P(id); if(!o || !pm){ res.push(id + ' sem anel'); continue; }
    o.obj.updateWorldMatrix(true, false);
    const at = o.obj.geometry.attributes.position, v = new THREE.Vector3(), pp = P(LUAS_EL[id].p); let mn = 1e99;
    for(let i = 0; i < at.count; i++){ v.fromBufferAttribute(at, i).applyMatrix4(o.obj.matrixWorld); mn = Math.min(mn, v.distanceTo(pm)); }
    const raio = pm.distanceTo(pp), passo = 2*Math.PI*raio/at.count;
    if(mn > passo*0.75) res.push(id + ' a ' + (mn/raio*100).toFixed(1) + '% do anel');
  }
  ok('r330', 'a lua anda em cima do anel da órbita (Io, Titã, Jápeto, Miranda, Tritão, Nereida, Hidra)', !res.length, res.join(' · ') || 'todas a menos de um passo do desenho'); }

/* 5 · o Apophis de 2029 */
await tenta('r330', 'o Apophis de 2029', async ()=>{
  const TP = Date.UTC(2029, 3, 13, 21, 46);
  const dTerra = ()=>P('apophis').distanceTo(P('terra'))/UN_KM, rSol = ()=>P('apophis').length()/ESCR_UA;
  await relogio(Date.UTC(2027, 0, 1)); const r27 = rSol();
  ok('r244', 'antes da passagem o Apophis anda na órbita de sempre (0,75 a 1,10 UA)', r27 > 0.74 && r27 < 1.105, r27.toFixed(3) + ' UA em 1 JAN 2027');
  await relogio(TP - 20*86400000);
  ok('r330', 'a trajetória do JPL desce quando o relógio chega perto de 2029', await ate(()=>!!efemDe('apophis'), 20000));
  await relogio(TP);
  perto('r330', 'em 13 ABR 2029 21:46 o Apophis passa a 38 mil km do centro da Terra', dTerra(), 38013, 500, ' km');
  ok('r330', 'e por dentro do anel dos geoestacionários, sem entrar na Terra', dTerra() < 42164 && dTerra() > 6371*3);
  await relogio(TP - 17.2*3600000); perto('r330', 'dezessete horas antes ele cruza a distância da Lua', dTerra(), 384400, 25000, ' km');
  await relogio(TP + 3*86400000); ok('r330', 'três dias depois já está a mais de 1,5 milhão de km', dTerra() > 1.5e6, Math.round(dTerra()) + ' km');
  /* a órbita de depois: o afélio sobe de 1,10 para 1,31 UA */
  let mx = 0; for(let i = 0; i < 14; i++){ await relogio(Date.UTC(2030, 0, 1) + i*32*86400000); mx = Math.max(mx, rSol()); }
  perto('r330', 'depois da passagem a órbita é outra: o afélio vai a 1,31 UA', mx, 1.31, 0.03, ' UA');
  const o = ACT.sel.orbits.find(x=>x.id === 'apophis'), at = o.obj.geometry.attributes.position; o.obj.updateWorldMatrix(true, false);
  let mxL = 0; const v = new THREE.Vector3(); for(let i = 0; i < at.count; i++) mxL = Math.max(mxL, v.fromBufferAttribute(at, i).applyMatrix4(o.obj.matrixWorld).length()/ESCR_UA);
  perto('r330', 'e a linha da órbita desenhada troca junto', mxL, 1.31, 0.03, ' UA');
  await relogio(Date.UTC(2027, 0, 1)); mxL = 0; for(let i = 0; i < at.count; i++) mxL = Math.max(mxL, v.fromBufferAttribute(at, i).applyMatrix4(o.obj.matrixWorld).length()/ESCR_UA);
  perto('r330', 'voltando no tempo, a linha e o corpo voltam à órbita antiga', mxL, 1.099, 0.02, ' UA');
  ok('r330', 'e o corpo volta para cima dela', Math.abs(rSol() - r27) < 0.002, rSol().toFixed(4) + ' contra ' + r27.toFixed(4) + ' UA');
  /* a linha do tempo da passagem */
  ok('r330', 'o Apophis tem linha do tempo', temLinhaDoTempo(ALLBODIES.apophis) && ALLBODIES.apophis.marcos.length === 4);
  await relogio(T0); ACTION('focus', 'apophis'); await dorme(500); trajStart('apophis');
  ok('r330', 'a linha do tempo da passagem abre com a rota do JPL', await ate(()=>!!(TRAJ && TRAJ.efem && TRAJ.id === 'apophis'), 15000), TRAJ ? (dataCurta(TRAJ.ms0) + ' a ' + dataCurta(TRAJ.ms1)) : 'sem TRAJ');
  if(TRAJ){ ok('r330', 'com os quatro marcos na barra', document.querySelectorAll('#trajbar .tmk').length === 4, document.querySelectorAll('#trajbar .tmk').length + ' losangos');
    TRAJ.pausado = true; TRAJ.fase = 'vai'; TRAJ.prog = trajProgDeMs(TP); await dorme(700); ACT.scene.updateMatrixWorld(true);
    perto('r330', 'no marco do ponto mais próximo, o corpo está a 38 mil km da Terra', dTerra(), 38013, 2500, ' km'); }
  trajLimpar(); await dorme(400);
  fechaTudo();
});
/* 6 · r332 · as sombras no mapa, contra fatos conhecidos de antemão: onde a sombra da Lua cai nos dois eclipses totais do
   catálogo (o ponto de maior eclipse da NASA), quanto da Lua entra na umbra nos dois eclipses lunares, e Io em Júpiter
   nos instantes que a conta dos fenômenos dá (conferida com o JPL Horizons em 27 DEZ 2026: 79 s no pior caso) */
await tenta('r332', 'as sombras no mapa', async ()=>{
  const S = ACT.sombras;
  ok('r332', 'cada planeta com lua está na conta das sombras', !!(S && S.terra && S.marte && S.jupiter && S.saturno) && S.jupiter.luas.length >= 4 && S.terra.luas[0].lua === true, S ? Object.keys(S).map(k=>k + ':' + S[k].luas.length).join(' ') : 'sem tabela');
  const onde = Dn=>{ const u = Dn.mesh.material.uniforms; if(!u || !u.uSombraOn || u.uSombraOn.value < 0.5) return null; return {lat:Math.asin(u.uSombraPos.value.y)/G, lon:-u.uSombraPos.value.x/G, R:u.uSombraR.value}; };
  const longe = (a, lat, lon)=>a ? Math.acos(Math.max(-1, Math.min(1, Math.sin(a.lat*G)*Math.sin(lat*G) + Math.cos(a.lat*G)*Math.cos(lat*G)*Math.cos((a.lon - lon)*G))))/G : 999;
  const diz = (g, lat, lon)=>g ? g.lat.toFixed(1) + ' / ' + g.lon.toFixed(1) + ' · a ' + longe(g, lat, lon).toFixed(1) + '° do ponto do catálogo' : 'sem sombra';
  await relogio(Date.UTC(2026, 7, 12, 17, 46, 6)); let g = onde(S.terra);
  ok('r332', 'eclipse total de 12 AGO 2026: a sombra da Lua cai a oeste da Islândia (65 N, 25 O)', S.terra.sombraDe === 'lua' && longe(g, 65.2, -25.2) < 2.5, diz(g, 65.2, -25.2));
  await relogio(Date.UTC(2027, 7, 2, 10, 7, 50)); g = onde(S.terra);
  ok('r332', 'eclipse total de 2 AGO 2027: a sombra cai no Egito (25,5 N, 33 L)', S.terra.sombraDe === 'lua' && longe(g, 25.5, 33.2) < 2.5, diz(g, 25.5, 33.2));
  await relogio(Date.UTC(2027, 7, 3, 10, 7));
  ok('r332', 'um dia depois não há sombra nenhuma na Terra', !S.terra.sombraDe && !onde(S.terra));
  const lua = S.terra.luas[0], uL = ()=>lua.mesh.material.uniforms;
  await relogio(Date.UTC(2028, 11, 31, 16, 52));
  ok('r332', 'eclipse lunar total de 31 DEZ 2028: a Lua inteira dentro da umbra da Terra', lua.ecl > 0.999 && !!uL().uEclR && uL().uEclR.value.x > 2.4 && uL().uEclR.value.x < 2.9, 'fração ' + lua.ecl.toFixed(3) + ' · umbra de ' + (uL().uEclR ? uL().uEclR.value.x.toFixed(2) : '?') + ' raios lunares');
  await relogio(Date.UTC(2026, 7, 28, 4, 13));
  perto('r332', 'eclipse parcial de 28 AGO 2026: 93 por cento do diâmetro da Lua na umbra', lua.ecl*100, 93, 4, ' %');
  await relogio(Date.UTC(2026, 7, 20, 4, 13));
  ok('r332', 'fora de eclipse a Lua não tem sombra', lua.ecl === 0 && uL().uEclR.value.y === 0);
  const ev = jupEventos(Date.UTC(2026, 11, 27), Date.UTC(2026, 11, 29));
  const so = ev.find(e=>e.i === 0 && e.tipo === 'so'), sm = ev.find(e=>e.i === 0 && e.tipo === 'som');
  ok('r332', 'a conta acha a sombra de Io e o sumiço de Io em 27 e 28 DEZ 2026', !!so && !!sm, ev.length + ' fenômenos em dois dias');
  if(so && sm){
    await relogio((so.ini + so.fim)/2 - so.tau); g = onde(S.jupiter);
    ok('r332', 'no meio da passagem a sombra de Io está no disco de Júpiter, perto do equador', S.jupiter.sombraDe === 'io' && !!g && Math.abs(g.lat) < 8, g ? 'latitude ' + g.lat.toFixed(1) + '° · raio ' + g.R.toFixed(3) : 'sem sombra');
    await relogio(so.ini - so.tau - 20*60000);
    ok('r332', 'vinte minutos antes ela ainda não chegou', S.jupiter.sombraDe !== 'io');
    const io = S.jupiter.luas.find(x=>x.id === 'io');
    await relogio((sm.ini + sm.fim)/2 - sm.tau);
    ok('r332', 'no meio do sumiço Io está apagada pela sombra de Júpiter', io.ecl > 0.99 && io.mesh.material.uniforms.uSombraOn.value === 1, 'fração ' + io.ecl.toFixed(2));
    await relogio(sm.fim - sm.tau + 40*60000);
    ok('r332', 'e acesa de novo quarenta minutos depois de reaparecer', io.ecl === 0 && io.mesh.material.uniforms.uSombraOn.value === 0);
  }
  const tr = ev.find(e=>e.i === 0 && e.tipo === 'tr' && e.ini > Date.UTC(2026, 11, 27, 12)), ecG = ev.find(e=>e.i === 2 && e.tipo === 'ec');
  perto('r332', 'o trânsito de Io de 27 DEZ 2026 começa às 20:36 UTC visto da Terra (com as posições do JPL: 20:36:10)', tr ? (tr.ini - Date.UTC(2026, 11, 27, 20, 36, 10))/60000 : 99, 0, 2, ' min');
  perto('r332', 'e o eclipse de Ganimedes às 19:05 (com as posições do JPL: 19:05:10)', ecG ? (ecG.ini - Date.UTC(2026, 11, 27, 19, 5, 10))/60000 : 99, 0, 3, ' min');
});

/* 7 · r332 · o 2024 YR4 rente à Lua (JPL Horizons, solução de 28 JUL 2026: 22.937 km do centro da Lua em 22 DEZ 2032 14:56:16) */
await tenta('r332', 'o 2024 YR4 de 2032', async ()=>{
  const TL = Date.UTC(2032, 11, 22, 14, 56, 16), km = (a, b)=>P(a).distanceTo(P(b))/UN_KM;
  await relogio(Date.UTC(2027, 0, 1));
  const r27 = P('yr4') ? P('yr4').length()/ESCR_UA : 0;
  ok('r332', 'o 2024 YR4 está no mapa, na órbita de quatro anos (0,87 a 4,18 UA)', r27 > 0.86 && r27 < 4.19, r27.toFixed(2) + ' UA em 1 JAN 2027');
  await relogio(TL);
  ok('r332', 'a trajetória do JPL desce quando o relógio chega perto de 2032', await ate(()=>!!efemDe('yr4'), 20000));
  await relogio(TL);
  perto('r332', 'em 22 DEZ 2032 14:56 passa a 22.937 km do centro da Lua (21.200 km do chão)', km('yr4', 'lua'), 22937, 250, ' km');
  ok('r332', 'pelo lado de fora: mais longe da Terra do que a Lua está', km('yr4', 'terra') > km('lua', 'terra'), Math.round(km('yr4', 'terra')) + ' contra ' + Math.round(km('lua', 'terra')) + ' km');
  await relogio(Date.UTC(2032, 11, 22, 8, 20, 51));
  perto('r332', 'seis horas e meia antes, a 278 mil km do centro da Terra', km('yr4', 'terra'), 278333, 600, ' km');
  await relogio(Date.UTC(2033, 5, 1));
  const c = corpoAU('yr4', SIMT.data);
  perto('r332', 'depois da passagem vale a órbita nova, com o ano de 3,80 anos (era 4,01)', Math.pow(ELA_AST.yr4.depois.a, 1.5), 3.796, 0.01, ' anos');
  ok('r332', 'e o corpo anda em cima dela', Math.abs(P('yr4').length()/ESCR_UA - Math.hypot(c.x, c.y, c.z)) < 0.003, (P('yr4').length()/ESCR_UA).toFixed(4) + ' contra ' + Math.hypot(c.x, c.y, c.z).toFixed(4) + ' UA');
  ok('r332', 'o 2024 YR4 tem linha do tempo com quatro marcos', temLinhaDoTempo(ALLBODIES.yr4) && ALLBODIES.yr4.marcos.length === 4);
  ok('r332', 'e o evento de 22 DEZ 2032 está nos eventos do céu', EVENTOS.some(e=>e.c === 'yr4' && /2032-12-22T14:56/.test(e.d)));
  await relogio(T0); ACTION('focus', 'yr4'); await dorme(500); trajStart('yr4');
  ok('r332', 'a linha do tempo abre com a rota do JPL', await ate(()=>!!(TRAJ && TRAJ.efem && TRAJ.id === 'yr4'), 15000), TRAJ ? (dataCurta(TRAJ.ms0) + ' a ' + dataCurta(TRAJ.ms1)) : 'sem TRAJ');
  if(TRAJ){ TRAJ.pausado = true; TRAJ.fase = 'vai'; TRAJ.prog = trajProgDeMs(TL); await dorme(700); ACT.scene.updateMatrixWorld(true);
    perto('r332', 'no marco RENTE À LUA o corpo está a 23 mil km dela', km('yr4', 'lua'), 22937, 3000, ' km'); }
  trajLimpar(); await dorme(400);
  fechaTudo();
});

/* r335 · AS SOMBRAS MÚLTIPLAS EM JÚPITER. O fato conhecido de antemão: a sombra TRIPLA de 20 MAR 2032 (a primeira desde
   24 JAN 2015), que o modelo do app acha sozinho; com as posições do JPL Horizons na mesma geometria o trecho com as
   três vai das 10:50:20 às 13:06:50 UTC visto da Terra, e a dupla de 29 DEZ 2026 das 14:07:05 às 16:24:50 */
await tenta('r335', 'as sombras duplas e triplas em Júpiter', async ()=>{
  const S = ACT.sombras, uJ = ()=>S.jupiter.mesh.material.uniforms, o = {b:[0, 0, 0, 0]};
  const vS = (lon, sl)=>{ const c = Math.sqrt(Math.max(0, 1 - sl*sl)); return new THREE.Vector3(c*Math.cos(lon), sl, c*Math.sin(lon)); };
  await relogio(Date.UTC(2032, 2, 20, 11, 12));   /* o meio do trecho com as três, na hora de lá (46 min antes de a luz chegar aqui) */
  ok('r335', 'em 20 MAR 2032 Io, Ganimedes e Calisto têm a sombra em Júpiter ao mesmo tempo, e o mapa desenha as três', S.jupiter.sombrasDe.length >= 3 && ['io', 'ganimedes', 'calisto'].every(i=>S.jupiter.sombrasDe.includes(i)) && uJ().uSombraOn.value === 1 && uJ().uSombraB.value[0].w === 1 && uJ().uSombraB.value[1].w === 1, S.jupiter.sombrasDe.join(' + '));
  { const a = vS(uJ().uSombraPos.value.x, uJ().uSombraPos.value.y), b = vS(uJ().uSombraB.value[0].x, uJ().uSombraB.value[0].y), c = vS(uJ().uSombraB.value[1].x, uJ().uSombraB.value[1].y), m = Math.min(a.angleTo(b), a.angleTo(c), b.angleTo(c));
    ok('r335', 'cada uma no seu lugar do disco (nenhuma em cima da outra)', m > 0.08, 'a menor distância entre duas: ' + (m/G).toFixed(1) + '°'); }
  await relogio(Date.UTC(2026, 11, 29, 14, 40));
  ok('r335', 'em 29 DEZ 2026 são duas (Io e Europa): a segunda acende e a terceira fica apagada', S.jupiter.sombrasDe.includes('io') && S.jupiter.sombrasDe.includes('europa') && uJ().uSombraOn.value === 1 && uJ().uSombraB.value[0].w === 1 && uJ().uSombraB.value[1].w === 0, S.jupiter.sombrasDe.join(' + '));
  await relogio(Date.UTC(2026, 11, 29, 18, 30));
  ok('r335', 'duas horas depois as duas sombras saíram do disco', !S.jupiter.sombrasDe.includes('io') && !S.jupiter.sombrasDe.includes('europa') && uJ().uSombraB.value[1].w === 0, S.jupiter.sombrasDe.join(' + ') || 'nenhuma');
  { let ruins = 0, n = 0; for(let k = 0; k < JUP_DUPLAS.length; k += 7){ const d = JUP_DUPLAS[k]; if(d.length > 3) continue; jupEstado(JUP_DUPLAS_E0 + (d[0] + d[1]/2)*60000, o); let m = 0; for(let i = 0; i < 4; i++) if(o.b[i] & 1) m |= 1 << i; n++; if((m & d[2]) !== d[2]) ruins++; }
    ok('r335', 'a tabela das sombras duplas (até 2032) bate com o modelo: uma em cada sete, conferida no meio', ruins === 0 && JUP_DUPLAS.length > 100, JUP_DUPLAS.length + ' na tabela · ' + n + ' conferidas · ' + ruins + ' fora'); }
  { const tr = JUP_DUPLAS.filter(d=>d.length > 3).map(d=>new Date(JUP_DUPLAS_E0 + (d[0] + d[3])*60000).toISOString().slice(0, 16));
    ok('r335', 'as duas triplas da tabela: 20 MAR 2032 às 10:50 UTC (o JPL dá 10:50:20) e 30 DEZ 2032', tr.length === 2 && /^2032-03-20T10:(49|50|51)/.test(tr[0]) && /^2032-12-30/.test(tr[1]), tr.join(' · ')); }
  { const dp = jupDuplas(jupEventos(Date.UTC(2026, 11, 29, 6), Date.UTC(2026, 11, 30, 0)));
    ok('r335', 'os fenômenos de 29 DEZ 2026 dão a sombra dupla das 14:07 às 16:25 UTC (o JPL: 14:07:05 às 16:24:50)', dp.length === 1 && dp[0].n === 2 && Math.abs(dp[0].ini - Date.UTC(2026, 11, 29, 14, 7, 5)) < 120000 && Math.abs(dp[0].fim - Date.UTC(2026, 11, 29, 16, 24, 50)) < 120000, dp.map(d=>new Date(d.ini).toISOString().slice(11, 19) + ' a ' + new Date(d.fim).toISOString().slice(11, 19)).join(' · ')); }
  { const dt = jupDuplas(jupEventos(Date.UTC(2032, 2, 20, 4), Date.UTC(2032, 2, 20, 20)));
    ok('r335', 'e os de 20 MAR 2032 dão a tripla com o trecho das três das 10:50 às 13:07 (o JPL: 10:50:20 às 13:06:50)', dt.length === 1 && dt[0].n === 3 && !!dt[0].tri && Math.abs(dt[0].tri[0] - Date.UTC(2032, 2, 20, 10, 50, 20)) < 120000 && Math.abs(dt[0].tri[1] - Date.UTC(2032, 2, 20, 13, 6, 50)) < 120000, dt[0] && dt[0].tri ? new Date(dt[0].tri[0]).toISOString().slice(11, 19) + ' a ' + new Date(dt[0].tri[1]).toISOString().slice(11, 19) : 'sem tripla'); }
});

await relogio(T0);
