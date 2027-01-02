//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=100
/* r364 · A VIAGEM LONGA É UM ZOOM SÓ: nenhum voo do mapa 1:1 pula. Cada viagem é andada aqui num relógio de 60 quadros por segundo,
   e o que se mede é o que o olho vê: quanto a vista cresce de um quadro para o outro, e quanto o centro dela anda em relação ao tamanho. */
const passo = async (n, f, w)=>{ await tenta('r364', n, async ()=>{ f(); }); await dorme(w); };
const UNL = LY_UA*ESCR_UA;
function anda(){ /* anda o voo inteiro, sem esperar: devolve o maior pulo de escala, o maior deslizamento e o alto do caminho */
  const v = VOOCEU || CAMTW; if(!v) return null; const t0 = Math.max(v.t0, performance.now() - 30); let lz = 0, lp = 0, alto = 0, d = CAM.dist, n = 0, ult = 0; const p = CAM.pivot.clone(), ehVoo = !!VOOCEU;
  const passo = now=>{ if(ehVoo) vooCeuStep(now); else { const C = CAMTW; if(C.unico && C.z === undefined){ C.z = zoomUnico(C.p0, C.p1, C.f.dist, C.t.dist); if(C.z) C.ms = C.z.ms; } const k = Math.min(1, (now - C.t0)/C.ms); if(C.z) zoomUnicoPasso(C.z, C.p0, C.p1, k, C.f.yaw, C.f.pitch); if(k >= 1) CAMTW = null; } };
  const un = ()=>ehVoo ? (VOOCEU && VOOCEU.z) : (CAMTW && CAMTW.z); let z = null, ms = 0;
  for(let i = 1; i < 2000 && (ehVoo ? VOOCEU : CAMTW); i++){ passo(t0 + i*1000/60); if(un()) z = un(); if(ehVoo ? VOOCEU : CAMTW) ms = (ehVoo ? VOOCEU : CAMTW).ms; const a = Math.abs(Math.log(CAM.dist/d)), b = CAM.pivot.distanceTo(p)/Math.max(CAM.dist, d); lz = Math.max(lz, a); lp = Math.max(lp, b); ult = Math.max(a, b); alto = Math.max(alto, CAM.dist/UNL); d = CAM.dist; p.copy(CAM.pivot); n++; }
  return {lz, lp, alto, n, ult, z:!!z, s:ms/1000};
}
await passo('preparo', ()=>{ for(const x of ['boasvindas', 'ladrilhos', 'satvivo']) TUT.v.add(x); return true; }, 300);
await passo('até o buraco negro', ()=>{
  CAMTW = null; ZOOM = null; ST.mapCard = null; CAM.pivot.set(0, 0, 0); CAM.dist = 2.2*ESCR_UA; voarAteNebula('sgra'); const alvo = ACT.galCentro.clone(), m = anda();
  ok('r364', 'do Sistema Solar ao buraco negro nenhum quadro muda a vista em mais de um quarto', m.z && m.lz < 0.25 && m.lp < 0.25, 'escala ' + m.lz.toFixed(3) + ' · centro ' + m.lp.toFixed(3));
  ok('r364', 'e o último quadro não pula', m.ult < 0.02, m.ult.toFixed(4));
  ok('r364', 'no alto do caminho a galáxia cabe na tela', m.alto > 50000 && m.alto < 90000, Math.round(m.alto) + ' anos-luz');
  perto('r364', 'a viagem dura menos de dez segundos', m.s, 9, 1);
  ok('r364', 'e chega no centro, com a sombra na tela', CAM.pivot.distanceTo(alvo) < 0.01 && CAM.dist/ESCR_UA < 3, (CAM.dist/ESCR_UA).toFixed(2) + ' UA');
  return true;
}, 700);
await passo('a vista fica parada lá', ()=>{ ok('r364', 'depois de chegar, o centro não escorre de volta', CAM.pivot.distanceTo(ACT.galCentro) < 0.01, ''); ok('r364', 'o rastro diz onde se está', $('#crumbs').textContent.includes('SAGITTARIUS'), $('#crumbs').textContent); voltarParaCasa(); return true; }, 250);
await passo('no meio da viagem ninguém puxa', ()=>{
  if(!VOOCEU) return false; VOOCEU.t0 = performance.now() - VOOCEU.ms*0.30; return true; }, 160);
await passo('a volta', ()=>{
  const v = VOOCEU, q = CAM.pivot.distanceTo(v.p0)/CAM.dist; ok('r364', 'com o laço rodando, no começo da volta o centro continua no buraco negro', q < 0.5, q.toFixed(3) + ' da vista');
  ok('r364', 'e o rastro ainda diz de onde se sai', $('#crumbs').textContent.includes('SAGITTARIUS') || nivel1x1() !== 'sistema', $('#crumbs').textContent);
  const m = anda(); ok('r364', 'a volta para casa também é um zoom só', m.z && m.lz < 0.25 && m.lp < 0.25 && m.ult < 0.02, 'escala ' + m.lz.toFixed(3) + ' · centro ' + m.lp.toFixed(3) + ' · fim ' + m.ult.toFixed(4));
  ok('r364', 'e termina com o Sol no meio', CAM.pivot.length() < 1e-6, CAM.pivot.length().toExponential(1)); return true; }, 300);
await passo('os outros destinos', ()=>{
  const casa = ()=>{ VOOCEU = null; CAMTW = null; ZOOM = null; VOOLONGE = null; ST.mapCard = null; CAM.pivot.set(0, 0, 0); CAM.dist = 420; };
  const L = [['sn1987a', ()=>voarAteNebula('sn1987a')], ['andromeda', ()=>voarAteGalaxia('andromeda')], ['m87', ()=>voarAteGalaxia('m87')], ['uma anã', ()=>voarAteGalaxia('an_sculptor')], ['um aglomerado', ()=>voarAteGalaxia('gl_ngc6205')]], ruins = [];
  for(const [n, f] of L){ casa(); f(); const m = anda(); if(!m || !m.z || m.lz > 0.25 || m.lp > 0.25 || m.ult > 0.02) ruins.push(n + ' ' + (m ? m.lz.toFixed(2) + '/' + m.lp.toFixed(2) + '/' + m.ult.toFixed(3) + (m.z ? '' : ' reto') : 'sem voo')); }
  ok('r364', 'supernova, Andrômeda, M87, uma anã e um aglomerado: sem pulo', !ruins.length, ruins.join(' · '));
  /* a estrela do bairro e a nebulosa grande seguem em linha reta, com as estrelas passando: o fim delas não pode pular */
  const R = []; for(const [n, f] of [['sirius', ()=>voarAteEstrela('sirius')], ['algol', ()=>voarAteEstrela('algol')], ['orion', ()=>voarAteNebula('orion')]]){ casa(); const gs = window.gotoSystem; window.gotoSystem = ()=>{}; try{ f(); const m = anda(); if(!m || m.z || m.ult > 0.02) R.push(n + ' ' + (m ? m.ult.toFixed(3) + (m.z ? ' zoom' : '') : 'sem voo')); } finally { window.gotoSystem = gs; } DE11 = null; }
  ok('r364', 'estrela e nebulosa do bairro: o voo de sempre, e a chegada sem pulo', !R.length, R.join(' · '));
  casa(); return true; }, 300);
await passo('o rastro e os botões', ()=>{
  CAM.pivot.copy(ACT.galCentro); CAM.dist = 1.5*ESCR_UA; voarNivel('galaxia'); let m = anda(); ok('r364', 'do buraco negro à galáxia pelo rastro: um zoom só', m.z && m.lz < 0.25 && m.ult < 0.02, m.lz.toFixed(3));
  CAM.pivot.copy(ACT.galCentro); CAM.dist = 1.5*ESCR_UA; voarNivel('sistema'); m = anda(); ok('r364', 'do buraco negro ao Sistema Solar pelo rastro: idem', m.z && m.lz < 0.25 && m.lp < 0.25 && m.ult < 0.02, m.lz.toFixed(3) + '/' + m.lp.toFixed(3));
  CAM.pivot.set(0, 0, 0); CAM.dist = 30; voarNivel('sistema'); ok('r364', 'e um passo curto continua curto', CAMTW && !CAMTW.z && zoomUnico(CAMTW.p0, CAMTW.p1, 30, 420) === null, ''); CAMTW = null; ST.mapCard = null; return true; }, 400);
await passo('os nomes e as cascas', ()=>{
  /* a cena troca no meio de uma viagem de volta: o laço não pode tropeçar */
  CAM.pivot.copy(ACT.galCentro); CAM.dist = 2*ESCR_UA; VOOLONGE = {nome:'x', ly:26000}; voltarParaCasa(); vooCeuStep(VOOCEU.t0 + 100); const gp = ACT.galPolo; ACT.galPolo = null; let erro = ''; try{ vooCeuStep(VOOCEU.t0 + 3000); }catch(e){ erro = e.message; } ACT.galPolo = gp; VOOCEU = null; ok('r364', 'trocar de cena no meio da viagem não dá erro', !erro, erro);
  CAM.pivot.set(0, 0, 0); CAM.dist = 40; ST.mapCard = null; uiSync(); return true; }, 400);
await passo('de casa', ()=>{
  const L = ACT.labels.filter(l=>l.prof && l._vis === true).map(l=>l.el.textContent); ok('r364', 'de dentro do Sistema Solar nenhuma galáxia anã tem o nome aceso', !L.length, L.join(', ')); CAM.dist = 3*UNL; return true; }, 400);
await passo('a três anos-luz', ()=>{
  let n = 0; ACT.scene.traverse(o=>{ if(!o.isPoints || !o.visible || !(o.material.opacity > 0.02) || o.material.sizeAttenuation) return; const s = o.geometry.boundingSphere || (o.geometry.computeBoundingSphere(), o.geometry.boundingSphere); if(s && s.radius > 1000 && s.radius < 3*UNL*0.4) n++; });
  ok('r364', 'a três anos-luz nenhuma casca de pontos sobra empilhada em cima do Sol', n === 0, n + ' cascas'); CAM.dist = 420; return true; }, 200);
