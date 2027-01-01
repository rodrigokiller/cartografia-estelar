//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=200
/* AS OUTRAS GALÁXIAS NO MAPA 1:1 (r350): Triângulo, Redemoinho e Sombrero no lugar e na distância, com a viagem e os lugares de
   dentro; as galáxias de verdade do universo próximo (galax.js) no fundo; o teto do zoom; a volta para casa. */
/* r350 · as outras galáxias no mapa 1:1, e as galáxias de verdade em volta */
await tenta('r350', 'as galáxias', async ()=>{
  const AL = LY_UA*ESCR_UA, G = Math.PI/180, eq = (a, d)=>[Math.cos(d*G)*Math.cos(a*G), Math.cos(d*G)*Math.sin(a*G), Math.sin(d*G)], sepEq = (p, q)=>Math.acos(p[0]*q[0] + p[1]*q[1] + p[2]*q[2])/G;
  const rotulos = ()=>[...document.querySelectorAll('.lbl')].filter(e=>e.style.display !== 'none' && e.offsetWidth).map(e=>e.textContent.trim()), rastro = ()=>document.getElementById('crumbs').textContent, campo = ()=>ACT.sceneCeu.children.find(o=>o.isGroup && o.userData.n);
  if(!(ACT.escrSol && ST.sys === 'sol')){ gotoSystem('sol'); await ate(()=>ACT.escrSol && !FADEIN, 25000); }
  fecharFicha(); VOOLONGE = null; VOOCEU = null; CAM.pivot.set(0, 0, 0); await dorme(300);
  perto('r350', 'o teto do zoom é de 100 milhões de anos-luz', CAM.max/AL/1e6, 100, 0.01, ' mi al');
  /* a posição: as distâncias das fichas, e os ângulos entre elas no céu pelas coordenadas de catálogo, com a conta refeita aqui */
  const D = {triangulo:[23.462, 30.660, 2.73e6], redemoinho:[202.4696, 47.1952, 28e6], sombrero:[189.9976, -11.6231, 31e6], andromeda:[10.6847, 41.269, 2.537e6]}, a = id=>ACT.ceuAlvos[id];
  for(const id in D) perto('r350', id + ' na distância da ficha', a(id).length()/AL/1e6, D[id][2]/1e6, D[id][2]/1e6*0.002, ' mi al');
  for(const [p, q] of [['triangulo', 'andromeda'], ['redemoinho', 'sombrero'], ['sombrero', 'triangulo']]) perto('r350', 'o ângulo no céu entre ' + p + ' e ' + q, a(p).angleTo(a(q))/G, sepEq(eq(D[p][0], D[p][1]), eq(D[q][0], D[q][1])), 0.02, '°');
  /* o fundo: as galáxias de verdade, ao alcance da câmera (as 900 sorteadas de antes ficavam todas além dela) */
  ZOOM = null; CAM.dist = 6e7*AL; await ate(()=>!!campo(), 9000); await dorme(700);
  { const g = campo(), ps = g ? g.children[0].geometry.attributes.position.array : [], v = new THREE.Vector3(); let n = 0; camCeu.updateMatrixWorld(); camCeu.matrixWorldInverse.copy(camCeu.matrixWorld).invert();
    for(let i = 0; i < ps.length; i += 3){ v.set(ps[i], ps[i+1], ps[i+2]).project(camCeu); if(Math.abs(v.x) < 1 && Math.abs(v.y) < 1 && v.z > -1 && v.z < 1) n++; }
    ok('r350', 'as galáxias em volta são as do catálogo e aparecem na tela', !!g && g.userData.n > 4000 && n > 300 && g.visible && g.children[0].material.opacity > 0.5, g ? g.userData.n + ' galáxias, ' + n + ' na tela' : 'sem o fundo');
    /* três que se conhecem de outra fonte, achadas pela direção (M81, Centaurus A e M87 saíram do arquivo no r351: o app as desenha): M106 (24,7), NGC 4945 (12) e M49, em Virgem (54) */
    for(const [nm, ra, de, ly, tol] of [['M106', 184.740, 47.304, 24.7, 1.5], ['NGC 4945', 196.364, -49.468, 12, 1], ['M49', 187.445, 8.000, 54, 3.5]]){ const d = dirCeu(ra/15, de).normalize(); let m = null; for(let i = 0; i < ps.length; i += 3){ v.set(ps[i], ps[i+1], ps[i+2]); const s = v.angleTo(d)/G; if(s < 0.06 && (!m || s < m.s)) m = {s, ly:v.length()/AL/1e6}; } perto('r350', nm + ' está no lugar, em milhões de anos-luz', m ? m.ly : NaN, ly, tol, ''); }
    let vg = 0, fora = 0; const dv = dirCeu(187.706/15, 12.391).normalize(); for(let i = 0; i < ps.length; i += 3){ v.set(ps[i], ps[i+1], ps[i+2]); const l = v.length()/AL/1e6; if(l < 48 || l > 60) continue; if(v.angleTo(dv)/G < 7) vg++; else fora++; } const cap = (1 - Math.cos(7*G))/2, dens = (vg/cap)/(Math.max(1, fora)/(1 - cap)); ok('r350', 'o aglomerado de Virgem se destaca: muito mais galáxias por pedaço de céu que no resto, na mesma distância', vg > 60 && dens > 50, vg + ' em 7 graus contra ' + fora + ' no resto do céu: ' + Math.round(dens) + ' vezes mais denso'); }
  { const r = rotulos(); ok('r350', 'de tão longe ficam os nomes do Redemoinho, do Sombrero e da nossa; Andrômeda e o Triângulo, colados nela, descansam', r.includes('REDEMOINHO') && r.includes('SOMBRERO') && r.includes('VIA LÁCTEA') && !r.includes('TRIÂNGULO'), r.join(' | ')); }
  ZOOM = null; CAM.dist = 4.1e6*AL; await dorme(900);
  ok('r350', 'a régua diz MILHÃO no singular', /^1 MILHÃO DE ANOS-LUZ/.test(document.getElementById('reguabar').textContent.trim()), document.getElementById('reguabar').textContent.trim());
  /* a viagem: o toque centraliza, o segundo voa */
  ACTION('galviz', 'triangulo'); await dorme(1900);
  ok('r350', 'tocar no Triângulo centraliza a galáxia, com o ENTRAR', CAM.pivot.distanceTo(a('triangulo')) < 4000*AL && !!document.getElementById('navgo'), Math.round(CAM.pivot.distanceTo(a('triangulo'))/AL) + ' al do centro');
  ACTION('galviz', 'triangulo'); await ate(()=>!VOOCEU && VOOLONGE && VOOLONGE.gal === 'triangulo', 12000); await dorme(900);
  ok('r350', 'o segundo toque voa até ela e para a 3,2 raios, com o lugar de dentro pelo nome', Math.abs(CAM.dist/AL - 96000) < 500 && rotulos().includes('NGC 604'), Math.round(CAM.dist/AL) + ' al · ' + rotulos().join(' | '));
  ok('r350', 'NGC 604 fica dentro do disco do Triângulo', a('ngc604').distanceTo(a('triangulo'))/AL < 30000, Math.round(a('ngc604').distanceTo(a('triangulo'))/AL) + ' al do centro');
  /* r351 · a nuvem tem tamanho de verdade no mapa: o primeiro ENTRAR voa até ela, o segundo abre a cena desenhada */
  ACTION('sys', 'ngc604'); await dorme(700); document.getElementById('navgo').click(); await ate(()=>!VOOCEU && VOOLONGE && VOOLONGE.sis === 'ngc604', 12000); await dorme(700);
  ok('r351', 'o primeiro ENTRAR em NGC 604 para com a nuvem inteira na tela, dentro do Triângulo', Math.abs(CAM.dist/AL - 1820) < 20 && ACT.prof.de.ngc604.f > 0.9 && /TRIÂNGULO.*NGC 604/.test(rastro()), Math.round(CAM.dist/AL) + ' al · ' + rastro());
  document.getElementById('navgo').click(); await ate(()=>ST.sys === 'ngc604' && ACT.kind === 'system' && !FADEIN && !VOOCEU, 30000); await dorme(700);
  ok('r350', 'o ENTRAR leva para dentro de NGC 604, com a nuvem e o aglomerado', ST.sys === 'ngc604' && /TRIÂNGULO/.test(rastro()) && ACT.labels.some(L=>/A NUVEM/.test(L.el.textContent)) && !!acharPick('nuvem604'), rastro() + ' · ' + ACT.labels.map(L=>L.el.textContent).join(' | '));
  up(); await ate(()=>ST.sys === 'sol' && !!ACT.escrSol && !!VOOLONGE && !FADEIN, 30000); await dorme(900);
  ok('r350', 'e o zoom out devolve ao mapa parado lá, a 2,7 milhões de anos-luz', Math.abs(CAM.pivot.length()/AL - 2.73e6) < 2e4 && /TRIÂNGULO/.test(rastro()), Math.round(CAM.pivot.length()/AL) + ' al · ' + rastro());
  voarAteGalaxia('redemoinho'); await ate(()=>!VOOCEU, 12000); await dorme(900);
  ok('r350', 'o Redemoinho a 28 milhões de anos-luz, com o M51-ULS-1 pelo nome', Math.abs(CAM.pivot.length()/AL - 28e6) < 1e5 && rotulos().includes('M51-ULS-1') && Math.abs(CAM.dist/AL - 121600) < 600, Math.round(CAM.dist/AL) + ' al · ' + rotulos().join(' | '));
  { /* a companheira: um nó de estrelas onde a NGC 5195 está, a 4,4 minutos de arco do centro */
    const g = ACT.sceneCeu.children.find(o=>o.isPoints && o.position.distanceTo(a('redemoinho')) < AL), p = g.geometry.attributes.position.array, dc = dirCeu(13.49987, 47.2661).multiplyScalar(28e6*AL).sub(a('redemoinho')), v = new THREE.Vector3(); let n = 0, m = 0; for(let i = 0; i < p.length; i += 3){ v.set(p[i], p[i+1], p[i+2]); if(v.distanceTo(dc) < 7600*AL) n++; if(v.distanceTo(dc.clone().negate()) < 7600*AL) m++; }
    perto('r350', 'a companheira NGC 5195 fica a uns 36 mil anos-luz do centro', dc.length()/AL/1000, 35.9, 1, ' mil al'); ok('r350', 'e as estrelas dela estão lá (e não do lado oposto)', n > 120 && n > m*3, n + ' contra ' + m); }
  voarAteGalaxia('sombrero'); await ate(()=>!VOOCEU, 12000); await dorme(900);
  { const fx = ACT.sceneCeu.children.find(o=>o.isMesh && o.geometry.type === 'RingGeometry' && o.position.distanceTo(a('sombrero')) < AL), nD = fx ? new THREE.Vector3(0, 0, 1).applyQuaternion(fx.quaternion) : null;
    ok('r350', 'o Sombrero com a faixa de poeira à vista', !!fx && fx.visible && fx.material.opacity > 0.5, fx ? fx.material.opacity.toFixed(2) : 'sem a faixa'); if(nD) perto('r350', 'o disco dele inclinado 84 graus em relação à nossa linha de visada', Math.acos(Math.abs(nD.dot(a('sombrero').clone().normalize())))/G, 84, 0.3, '°'); }
  ok('r350', 'nenhuma ESPERA de nome: a marca da nossa galáxia não vira um caroço branco de lá', (()=>{ const vl = ACT.sceneCeu.children.filter(o=>o.isPoints && o.geometry.attributes.position.count > 3000 && o.position.lengthSq() === 0); return vl.every(o=>o.material.opacity < 0.2); })());
  if(voltarParaCasa()) await ate(()=>!VOOCEU, 9000); await dorme(500); ok('r350', 'e o ESC traz para casa', CAM.pivot.length() < 10);
  fecharFicha(); ZOOM = null; CAMTW = null; CAM.dist = 48; location.hash = '#sistema=sol&escala=real'; await dorme(400);
});
