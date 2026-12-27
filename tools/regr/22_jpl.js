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
await relogio(T0);
