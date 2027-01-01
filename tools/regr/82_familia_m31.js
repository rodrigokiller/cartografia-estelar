//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=150
/* A FAMÍLIA DE ANDRÔMEDA (r355), contra fatos de fora: a quantos minutos de arco cada satélite famosa fica do núcleo de Andrômeda no céu, o
   par NGC 147 e NGC 185, quantas estão do lado de cá (Kanehisa et al. 2025), o plano fino de Ibata et al. 2013; e o caminho inteiro (os
   pontos, os nomes, tocar, ENTRAR, a ficha, a busca, o endereço, a volta). */
const AL = LY_UA*ESCR_UA, GR = Math.PI/180, lug = id=>ACT.ceuAlvos[id], des = id=>ACT.prof.de[id], M31 = [10.6847, 41.2690];
const nome = ()=>(document.querySelector('.bodyname') || {}).textContent || '', temEntrar = ()=>!!document.getElementById('navgo'), corpo = ()=>document.getElementById('panelbody').textContent, rastro = ()=>document.getElementById('crumbs').textContent;
const casa = async ()=>{ fecharFicha(); VOOLONGE = null; VOOCEU = null; CAMTW = null; ZOOM = null; CAM.pivot.set(0, 0, 0); CAM.yaw = 0.65; CAM.pitch = 0.55; CAM.dist = 48; await dorme(300); };
const voa = async id=>{ voarAteGalaxia(id); await ate(()=>!VOOCEU && VOOLONGE && VOOLONGE.gal === id, 9000); await dorme(300); };
const radec = v=>{ const q = profRaDec(v); return [q[0]*15, q[1]]; }, sep = (a, b)=>{ const c = Math.sin(a[1]*GR)*Math.sin(b[1]*GR) + Math.cos(a[1]*GR)*Math.cos(b[1]*GR)*Math.cos((a[0] - b[0])*GR); return Math.acos(Math.max(-1, Math.min(1, c)))/GR; };
//@ comeco
await tenta('r355', 'a tabela e o lugar de cada uma', async ()=>{
  await casa();
  ok('r355', 'são 42, todas com lugar, distância e tamanho no mapa', SATM.length === 42 && SATM.every(g=>{ const v = lug('an_' + g[0]); return v && Math.abs(v.length()/AL/g[5] - 1) < 1e-6 && sep(radec(v), [g[3], g[4]]) < 0.02 && ACT.galRaios['an_' + g[0]] > 0; }), SATM.length + ' na tabela');
  ok('r355', 'de casa nada disso é montado nem aparece', SATM.every(g=>!des('an_' + g[0]).grp) && !ACT.prof.satM.visible);
  const r = id=>radec(lug('an_' + id));
  perto('r355', 'M32 a 24 minutos de arco do núcleo de Andrômeda', sep(r('m32'), M31)*60, 24.2, 1, ' minutos'); perto('r355', 'M110 a 36 minutos', sep(r('ngc205'), M31)*60, 36.5, 1.2, ' minutos'); perto('r355', 'NGC 147 e NGC 185 a menos de um grau uma da outra', sep(r('ngc147'), r('ngc185'))*60, 58, 2, ' minutos');
  ok('r355', 'IC 10 está em Cassiopeia, escondida atrás do disco da nossa galáxia', sep(r('ic10'), [5.072, 59.304]) < 0.02, r('ic10').map(x=>x.toFixed(2)).join(' e '));
  /* de que lado: o ângulo, visto de Andrômeda, entre a satélite e nós */
  { const A = dirCeu(M31[0]/15, M31[1]).normalize().multiplyScalar(2537000*AL), lado = SATM.map(g=>{ const q = lug('an_' + g[0]).clone().sub(A); return q.angleTo(A.clone().negate())/GR; }), cá = lado.filter(a=>a < 90).length; ok('r355', 'três em cada quatro ficam do lado de cá, como diz a ficha', cá/SATM.length > 0.68 && cá/SATM.length < 0.8, cá + ' de ' + SATM.length);
    ok('r355', 'M110 é das poucas do lado de lá', lado[SATM.findIndex(g=>g[0] === 'ngc205')] > 120, lado[SATM.findIndex(g=>g[0] === 'ngc205')].toFixed(0) + ' graus');
    /* o plano de Ibata 2013: os quinze que ele achou, com uns 40 mil anos-luz de espessura */
    const ids = ['andromeda1', 'andromeda3', 'andromeda9', 'andromeda11', 'andromeda12', 'andromeda13', 'andromeda14', 'andromeda16', 'andromeda17', 'andromeda25', 'andromeda26', 'andromeda27', 'cassiopeia2', 'ngc147', 'ngc185'], tem = ids.filter(i=>satgLinha(i)), P = tem.map(i=>lug('an_' + i).clone().sub(A).divideScalar(AL)); let b = [1e12];
    for(let i = 0; i < 9000; i++){ const u = (i + 0.5)/9000, f = i*2.399963, s = Math.sqrt(1 - u*u), n = new THREE.Vector3(s*Math.cos(f), s*Math.sin(f), u), m = P.map(p=>p.dot(n)), e = Math.sqrt(m.reduce((x, y)=>x + y*y, 0)/m.length); if(e < b[0]) b = [e, n]; }
    const raio = Math.sqrt(P.reduce((x, p)=>x + p.lengthSq(), 0)/P.length); ok('r355', 'o disco fino existe no mapa: quinze delas quase num plano que passa por Andrômeda', tem.length === 15 && b[0] < 75000 && b[0] < raio*0.2, tem.length + ' no plano, ' + Math.round(b[0]/1000) + ' mil al de espessura em ' + Math.round(raio/1000) + ' mil de raio'); }
  /* o fundo de galáxias não repete ninguém da família, nem da nossa */
  CAM.pivot.copy(ACT.galCentro); VOOLONGE = {nome:'x', ly:1}; CAM.dist = 1.2e6*AL; await ate(()=>{ try{ return !!galCampoLe(); }catch(e){ return false; } }, 9000); { const G = galCampoLe(), D = []; for(let i = 0; i < G.n; i++){ const a = Math.hypot(G.pos[i*3], G.pos[i*3+1], G.pos[i*3+2]), v = new THREE.Vector3(G.pos[i*3], G.pos[i*3+1], G.pos[i*3+2]); for(const g of SATG.concat(SATM)){ const w1 = lug('an_' + g[0]); if(w1.angleTo(v)/GR < 0.03 && G.ly[i] < 2e7) D.push(g[0] + ' e ' + galCampoNome(i)); } } ok('r355', 'nenhuma satélite aparece duas vezes, como galáxia do fundo', !D.length, D.slice(0, 5).join(' | ') || G.n + ' galáxias no fundo'); }
});
//@ corte
await tenta('r355', 'o caminho', async ()=>{
  await casa(); await voa('andromeda'); CAM.dist = 9e5*AL; await ate(()=>ACT.prof.satM.visible && ACT.prof.satM.material.opacity > 0.4, 5000); await dorme(500);
  const nm = [...document.querySelectorAll('.lbl')].filter(e=>e.style.display !== 'none' && e.offsetWidth).map(e=>e.textContent); ok('r355', 'chegando em Andrômeda a família acende, com os nomes das maiores', ACT.prof.satM.visible && ['M110', 'NGC 147', 'NGC 185'].filter(s=>nm.includes(s)).length >= 2, nm.join(' | '));
  CAM.dist = 2.9e6*AL; await dorme(600); ok('r355', 'afastando até caberem as duas galáxias, as duas famílias aparecem', ACT.prof.sat.visible && ACT.prof.satM.visible, ACT.prof.sat.material.opacity.toFixed(2) + ' e ' + ACT.prof.satM.material.opacity.toFixed(2)); CAM.dist = 9e5*AL; await dorme(300);
  ok('r355', 'a ficha de Andrômeda ganhou a dobra da família', /SATÉLITES DE ANDRÔMEDA/.test(corpo()) && /42 NO MAPA/.test(corpo()) && SATM.filter(g=>SATG_FATOS[g[0]]).every(g=>document.querySelector('#panelbody [data-galir="an_' + g[0] + '"]')), SATM.filter(g=>SATG_FATOS[g[0]]).length + ' com história na lista');
  document.querySelector('#panelbody [data-galir="an_m32"]').click(); await dorme(500); ok('r355', 'tocar num nome da lista abre a ficha dela, com o ENTRAR', nome() === 'M32' && temEntrar(), nome());
  await voa('an_m32'); await ate(()=>des('an_m32').grp && des('an_m32').f > 0.8, 6000); ok('r355', 'o ENTRAR voa até ela, desenhada, e o rastro acompanha', des('an_m32').f > 0.8 && /M32/.test(rastro()) && !temEntrar(), rastro()); ok('r355', 'a ficha conta de que lado ela está e o que foi', /De que lado/i.test(corpo()) && /A FAMÍLIA DE ANDRÔMEDA/.test(corpo()) && /2 bilhões de anos/.test(corpo()), '');
  ok('r355', 'com o endereço dela', /#galaxia=m32/.test(location.hash), location.hash);
  await voa('an_pisces7'); ok('r355', 'Peixes VII diz que é do Triângulo', /Triângulo/.test(corpo()) && /ATÉ O TRIÂNGULO/.test(corpo()));
  await voa('an_andromeda18'); ok('r355', 'a Andrômeda XVIII fica muito atrás de todas', /Muito atrás de Andrômeda/.test(corpo()));
  /* as sem história também têm ficha e desenho */
  { const s = SATM.filter(g=>!SATG_FATOS[g[0]]).map(g=>g[0]); await voa('an_' + s[0]); await ate(()=>des('an_' + s[0]).grp, 5000); ok('r355', 'as sem história também têm ficha, viagem e desenho', !!des('an_' + s[0]).grp && /DISTÂNCIA/.test(corpo()) && s.every(i=>{ const F = galDe('an_' + i); return F && F.card.quick.length >= 4 && F.card.sections.length >= 2; }), s.length + ' sem história'); }
  /* o irregular: a IC 10 é larga e cheia de estrelas azuis */
  await voa('an_ic10'); await ate(()=>des('an_ic10').grp && des('an_ic10').f > 0.8, 6000); { let n = 0, az = 0; des('an_ic10').grp.children.forEach(p=>{ const c = p.geometry.attributes.color; if(!c) return; for(let i = 0; i < c.count; i++){ n++; if(c.array[i*3 + 2] > c.array[i*3]*1.1) az++; } }); ok('r355', 'a IC 10 tem estrelas azuis, recém-nascidas', az/n > 0.1, az + ' de ' + n); }
  location.hash = '#galaxia=ngc205'; await ate(()=>nome() === 'M110', 9000); ok('r355', 'o link de uma delas abre a ficha', nome() === 'M110', nome());
  findOpen(); findRender('m110'); const r1 = document.getElementById('findlist').textContent; findRender('peixes vii'); const r2 = document.getElementById('findlist').textContent; findClose(); ok('r355', 'a busca diz de quem cada uma é', /M110.*SATÉLITE DE ANDRÔMEDA/.test(r1) && /SATÉLITE DO TRIÂNGULO/.test(r2), r1.slice(0, 80) + ' | ' + r2.slice(0, 80));
  await casa();
});
