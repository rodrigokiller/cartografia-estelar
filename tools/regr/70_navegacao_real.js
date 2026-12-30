//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=300
/* A NAVEGAÇÃO NO MAPA 1:1: entrar num corpo sem trocar de cena, o piso do zoom, as setas, o histórico, o rastro
   que segue o zoom, o link da vista, as fichas do céu que não mexem a câmera, o voo até uma estrela e a volta, o
   ENTRAR numa estrela do atlas e numa do censo, e a troca de modo que guarda o lugar. */
const KM = ESCR_UA/149597870, AL = LY_UA*ESCR_UA, G = Math.PI/180;
const P = id=>acharPick(id).getWorldPosition(new THREE.Vector3());
const raio = id=>{ const p = (ACT.peles || []).find(x=>x.id === id); return p ? p.mesh.geometry.parameters.radius : (acharPick(id).userData.r || 0); };
const pousou = async ms=>{ await ate(()=>!CAMTW && !VOOCEU && !DIVE, ms || 12000); await dorme(350); };
const ent = ()=>{ const c = currentEntity(); return (c && c.b) || c || {}; };
const clica = el=>{ if(el) el.dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true})); return !!el; };
const cena0 = ACT;
ok('geral', 'a cena é o mapa 1:1 do Sol', ACT.kind === 'system' && !!ACT.escr && ST.sys === 'sol');

/* 1 · entrar sem trocar de cena */
await tenta('r157', 'entrar no 1:1', async ()=>{
  ACTION('focus', 'marte'); await dorme(450); ACTION('focus', 'marte'); await pousou();
  const d = CAM.pivot.distanceTo(P('marte')), R = raio('marte');
  ok('r157', 'o segundo toque em Marte voa até ele dentro do mesmo mapa (nenhuma cena nova)', ACT === cena0 && ACT.kind === 'system' && ST.level === 'system' && ST.mapCard && ST.mapCard.id === 'marte' && !!ST.mapCard.entrou, 'cena ' + ACT.kind + ' · ficha ' + (ST.mapCard ? ST.mapCard.id : '-'));
  ok('r157', 'a câmera fica presa em Marte, a uns 7,5 raios', d < R*0.02 && CAM.dist > R*5 && CAM.dist < R*10, 'pivô a ' + Math.round(d/KM) + ' km do centro · câmera a ' + (CAM.dist/R).toFixed(1) + ' raios');
  ok('r188', 'o endereço vira #corpo=marte&escala=real', /^#corpo=marte&escala=real/.test(location.hash), location.hash);
  await dorme(900);
  { const m = (ACT.peles || []).find(x=>x.id === 'marte').mesh; ok('r157', 'de perto a esfera de Marte ganha a malha fina', m.geometry.parameters.widthSegments >= 96, m.geometry.parameters.widthSegments + ' segmentos'); }
  for(let i = 0; i < 40; i++){ dolly(0.7); await dorme(30); } await dorme(1200);
  ok('r157', 'o zoom para a 1,45 raio do centro (não entra no planeta)', CAM.dist/R > 1.40 && CAM.dist/R < 1.55, (CAM.dist/R).toFixed(2) + ' raios');
  ok('r106', 'o plano de corte acompanha o zoom fundo', camera.near < CAM.dist - R, 'near ' + camera.near.toExponential(1) + ' · altitude ' + ((CAM.dist - R)).toExponential(1));
});

/* 2 · as setas, o histórico e o ✕ de perto */
await tenta('r174', 'setas e histórico', async ()=>{
  clica(document.getElementById('chevR')); await pousou();
  const seg = ST.mapCard ? ST.mapCard.id : '-';
  ok('r174', 'a seta › voa de Marte ao planeta seguinte sem trocar de cena', ACT === cena0 && seg === 'jupiter' && CAM.pivot.distanceTo(P('jupiter')) < raio('jupiter')*0.05, 'ficha ' + seg);
  clica(document.getElementById('chevL')); await pousou();
  ok('r174', 'a seta ‹ volta a Marte', ST.mapCard && ST.mapCard.id === 'marte', ST.mapCard ? ST.mapCard.id : '-');
  aproximarNoMapa('io'); await pousou();
  clica(document.getElementById('chevR')); await pousou();
  ok('r174', 'com uma lua na ficha a seta anda pelas luas do mesmo planeta (Io, depois Europa)', ST.mapCard && ST.mapCard.id === 'europa', ST.mapCard ? ST.mapCard.id : '-');
  navBack(); await pousou();
  ok('r277', 'o « do histórico volta ao corpo anterior voando no mesmo mapa', ACT === cena0 && ST.mapCard && ST.mapCard.id === 'io', ST.mapCard ? ST.mapCard.id : 'sem ficha');
  aproximarNoMapa('terra'); await pousou();
  fecharFicha(); await dorme(500);
  ok('r280', 'fechar a ficha colado na Terra não joga a câmera no Sol', CAM.pivot.distanceTo(P('terra')) < raio('terra')*0.05 && !ST.mapCard, 'pivô a ' + Math.round(CAM.pivot.distanceTo(P('terra'))/KM) + ' km da Terra');
  CAMTW = null; ZOOM = null; CAM.dist = 60; await dorme(1500);
  ok('r280', 'afastando além de 20 unidades o centro volta para o Sol', CAM.pivot.length() < 0.5, 'pivô a ' + CAM.pivot.length().toFixed(2) + ' un do Sol');
});

/* 3 · o rastro que segue o zoom */
await tenta('r185', 'rastro por zoom', async ()=>{
  const rastro = ()=>[...document.querySelectorAll('#crumbs a, #crumbs .here')].map(e=>(e.className === 'here' ? '[' + e.textContent.trim() + ']' : e.textContent.trim())).join('›');
  CAMTW = null; ZOOM = null; CAM.dist = 30000*AL; await dorme(900);
  ok('r185', 'a 30 mil anos-luz o nível é galáxia e o rastro termina na Via Láctea', nivel1x1() === 'galaxia' && /\[VIA LÁCTEA\]$/.test(rastro()), rastro());
  CAM.dist = 2e6*AL; await dorme(900);
  ok('r185', 'a 2 milhões de anos-luz o nível é universo e o "aqui" do rastro passa para UNIVERSO', nivel1x1() === 'universo' && /^\[UNIVERSO\]/.test(rastro()), rastro());
  ok('r159', 'o nome SOL descansa de longe e nenhum nome de planeta sobra na tela', !ACT.labels.some(l=>l.lid && ALLBODIES[l.lid] && l.el.style.display !== 'none' && !l.off && ['terra', 'marte', 'jupiter', 'sedna'].includes(l.lid)));
  voarNivel('sistema'); await pousou();
  ok('r185', 'o elo SISTEMA SOLAR traz de volta voando na mesma cena', ACT.kind === 'system' && nivel1x1() === 'sistema' && CAM.dist < 2000 && CAM.pivot.length() < 1, 'distância ' + CAM.dist.toFixed(0) + ' un');
});

/* 4 · o link da vista */
await tenta('r305', 'link da vista', async ()=>{
  aproximarNoMapa('saturno'); await pousou();
  CAM.yaw = 1.234; CAM.pitch = 0.321; CAM.dist = raio('saturno')*4.2; await dorme(400);
  const v = vistaCodifica(), a = {yaw:CAM.yaw, pitch:CAM.pitch, dist:CAM.dist, piv:CAM.pivot.clone(), data:SIMT.data};
  ok('r305', 'o pacote da vista cabe em 160 caracteres', v.length <= 160, v.length + ' · ' + v.slice(0, 60));
  fecharFicha(); voarNivel('sistema'); await pousou(); CAM.yaw = 0; CAM.pitch = 0.9;
  location.hash = '#v=' + v; await dorme(2500); await pousou();
  const erroKm = CAM.pivot.distanceTo(P('saturno'))/KM;
  ok('r305', 'colar o link devolve o corpo, o giro, a inclinação e a distância', ST.mapCard && ST.mapCard.id === 'saturno' && Math.abs(CAM.yaw - a.yaw) < 1e-4 && Math.abs(CAM.pitch - a.pitch) < 1e-4 && Math.abs(CAM.dist/a.dist - 1) < 1e-4, 'yaw ' + CAM.yaw.toFixed(4) + ' · pitch ' + CAM.pitch.toFixed(4) + ' · dist ' + (CAM.dist/a.dist).toFixed(5) + 'x');
  ok('r305', 'a câmera volta presa em Saturno', erroKm < 600, Math.round(erroKm) + ' km do centro de Saturno');
  fecharFicha(); voarNivel('sistema'); await pousou();
});

/* 5 · as fichas do céu não mexem na distância */
await tenta('r151', 'fichas do céu', async ()=>{
  const d0 = CAM.dist, p0 = CAM.pivot.clone();
  ACTION('constel', 'orion'); await dorme(900);
  ok('r151', 'tocar numa constelação abre a ficha sem dar zoom nem tirar o centro do lugar', ST.mapCard && ST.mapCard.type === 'constel' && Math.abs(CAM.dist/d0 - 1) < 0.01 && CAM.pivot.distanceTo(p0) < 0.01, ent().name + ' · distância ' + (CAM.dist/d0).toFixed(3) + 'x');
  ok('r137', 'a ficha de Órion tem as seções de como achar e das divisões', (ent().sections || []).length >= 3, (ent().sections || []).map(s=>s.t).join(' | '));
  ACTION('constel', 'orion'); await dorme(500);
  ok('r137', 'o segundo toque na constelação fecha a ficha', !ST.mapCard);
  ACTION('estrela', 'aldeb'); await dorme(700);
  { const e = ent(); ok('r325', 'a ficha de Aldebaran no céu tem o ENTRAR do sistema do atlas', ST.mapCard && ST.mapCard.type === 'estrela' && e._sis === 'aldebaran' && !!document.getElementById('navgo'), e.name + ' · sistema ' + e._sis); }
  { const faltam = Object.keys(CEU_SISTEMA).filter(k=>!ESTRELAS_CEU.some(x=>x[0] === k) || !SYS[CEU_SISTEMA[k]]); ok('r325', 'as 11 estrelas do céu que são sistemas do atlas apontam para uma estrela e um sistema que existem', faltam.length === 0, faltam.join(', ') || Object.keys(CEU_SISTEMA).join(' ')); }
  fecharFicha();
  ACTION('galviz', 'andromeda'); await dorme(1200);
  { const c = currentEntity(); ok('r176', 'tocar em Andrômeda no céu abre a ficha da galáxia com ENTRAR', ST.mapCard && ST.mapCard.type === 'galviz' && c && c.nav && c.navKind === 'gal', (ent().name || '') + ' · ' + (c ? c.navKind : '')); }
  fecharFicha(); await dorme(300);
});

/* 6 · o voo até uma estrela sem sistema, e o ESC que traz para casa */
await tenta('r143', 'voo até Algol', async ()=>{
  voarNivel('sistema'); await pousou(); const cenaA = ACT;
  voarAteEstrela('algol'); await ate(()=>!VOOCEU, 20000); await dorme(600);
  const ly = CAM.pivot.length()/AL;
  ok('r143', 'buscar ALGOL voa até perto dela e abre a ficha', ACT === cenaA && ST.mapCard && ST.mapCard.type === 'estrela' && ly > 40 && ly < (CEU_LY.algol || 93), 'a ' + ly.toFixed(0) + ' anos-luz de casa (Algol a ' + CEU_LY.algol + ') · ficha ' + (ST.mapCard ? ST.mapCard.type + ':' + ST.mapCard.id : 'nenhuma') + ' · mesma cena ' + (ACT === cenaA));
  ok('r216', 'estacionado longe, o mapa lembra que está fora de casa', !!VOOLONGE, VOOLONGE ? VOOLONGE.nome + ' · ' + VOOLONGE.ly + ' al' : 'sem marca');
  await dorme(1500);
  ok('r216', 'o centro não escorre de volta ao Sol enquanto se está lá', CAM.pivot.length()/AL > 40, (CAM.pivot.length()/AL).toFixed(0) + ' al');
  voltarParaCasa(); await pousou(15000);
  ok('r143', 'o ESC (voltar para casa) devolve o Sol ao centro', CAM.pivot.length() < 1 && !VOOLONGE, 'pivô a ' + CAM.pivot.length().toFixed(2) + ' un');
});

/* 7 · ENTRAR numa estrela do atlas pelo céu, e o zoom out que devolve ao mapa */
await tenta('r216', 'entrar em Aldebaran', async ()=>{
  voarAteEstrela('aldeb'); await ate(()=>ST.sys === 'aldebaran' && ACT.kind === 'system' && !FADEIN, 30000); await dorme(1200);
  ok('r325', 'o voo até Aldebaran termina dentro do sistema dela (antes parava do lado de fora)', ST.sys === 'aldebaran' && ACT.kind === 'system', 'sistema ' + ST.sys);
  ok('r216', 'a chegada guarda de onde se veio', !!DE11 && DE11.sis === 'aldebaran', DE11 ? (DE11.alvo.length()/AL).toFixed(0) + ' al' : 'sem registro');
  up(); await ate(()=>ST.sys === 'sol' && ACT.kind === 'system' && ACT.escr && !FADEIN, 20000); await dorme(1500);
  const ly = CAM.pivot.length()/AL;
  ok('r216', 'o zoom out devolve ao mapa 1:1, estacionado a 65 anos-luz, no lugar de Aldebaran', ST.sys === 'sol' && !!ACT.escr && ly > 55 && ly < 75 && !!VOOLONGE, ly.toFixed(1) + ' al de casa');
  voltarParaCasa(); await pousou(15000);
});

/* 8 · ENTRAR numa estrela do censo */
await tenta('r313', 'entrar em Kepler-442', async ()=>{
  await exoGarante();
  const i = EXO.dados.h.findIndex(x=>x[0] === 'Kepler-442');
  exoIr(i); await dorme(700);
  ok('r313', 'a ficha de Kepler-442 no censo tem o botão ENTRAR', ST.mapCard && ST.mapCard.type === 'exo' && !!document.getElementById('navgo'), ent().name);
  clica(document.getElementById('navgo')); await ate(()=>ST.sys === 'exo_' + i && ACT.kind === 'system' && !FADEIN, 30000); await dorme(1000);
  ok('r313', 'ENTRAR voa pelo mapa e chega no sistema montado na hora', ST.sys === 'exo_' + i && ACT.kind === 'system', 'sistema ' + ST.sys + ' · ' + (SYS[ST.sys] ? SYS[ST.sys].bodies.map(b=>b.name).join(', ') : ''));
  { const pl = SYS['exo_' + i].bodies.find(b=>b.id !== SYS['exo_' + i].star.id); gotoFocus(pl.id); await ate(()=>ST.level === 'focus' && ST.body === pl.id && !FADEIN, 20000); await dorme(800);
    ok('r313', 'o planeta do censo abre a cena de foco', ST.level === 'focus' && ST.body === pl.id, pl.name + ' · ' + pl.kind); up(); await ate(()=>ST.level === 'system' && !FADEIN && !DIVE, 20000); await dorme(700); }
  up(); await ate(()=>ST.sys === 'sol' && ACT.kind === 'system' && ACT.escr && !FADEIN, 20000); await dorme(1500);
  { const ly = CAM.pivot.length()/AL; ok('r313', 'o zoom out devolve ao mapa 1:1 estacionado a uns 1.200 anos-luz', ST.sys === 'sol' && ly > 1000 && ly < 1400, ly.toFixed(0) + ' al'); }
  EXO.on = false; store.set('carto:exo', '0'); exoDesmonta();
  voltarParaCasa(); await pousou(15000);
});

/* 9 · trocar de modo guarda o lugar */
await tenta('r185', 'troca de modo', async ()=>{
  CAMTW = null; ZOOM = null; CAM.pivot.set(0, 0, 0); CAM.dist = 30000*AL; await dorme(700);
  trocaEscala(); await ate(()=>!ESCR.on && ACT.kind === 'galaxy' && !FADEIN, 20000); await dorme(800);
  ok('r185', 'do zoom galáctico do 1:1 para o cênico: cai na cena da galáxia', !ESCR.on && ST.level === 'galaxy' && ST.gal === 'vialactea', 'nível ' + ST.level + ' · ' + ST.gal);
  trocaEscala(); await ate(()=>ESCR.on && ACT.kind === 'system' && ACT.escr && !FADEIN, 20000); await dorme(2500); await pousou();
  ok('r185', 'de volta ao 1:1: o mapa abre já no zoom da galáxia', ESCR.on && ST.sys === 'sol' && nivel1x1() === 'galaxia', 'nível ' + nivel1x1() + ' · ' + (CAM.dist/AL).toFixed(0) + ' al');
  voarNivel('sistema'); await pousou();
});
/* r339 · trocar de modo de DENTRO DE OUTRO SISTEMA (bug dele: no cênico, no centro da galáxia, o botão virava a chave e a
   tela não mudava). O 1:1 abre o mapa no lugar daquele sistema, com a ficha dele; o cênico, parado lá, cai dentro dele */
await tenta('r339', 'troca de modo de dentro de outro sistema', async ()=>{
  const rastro = ()=>[...document.querySelectorAll('#crumbs a, #crumbs .here')].map(e=>(e.className === 'here' ? '[' + e.textContent + ']' : e.textContent)).join(' › ');
  const noCenico = async (sid, foco)=>{
    if(ESCR.on){ ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); }
    VOOLONGE = null; DE11 = null;
    if(foco){ gotoFocus(foco); await ate(()=>ST.level === 'focus' && ST.body === foco && !FADEIN && !DIVE, 25000); }
    else { gotoSystem(sid); await ate(()=>ST.sys === sid && ACT.kind === 'system' && !ACT.escr && !FADEIN, 25000); }
    await dorme(700);
  };
  const noMapa = async ()=>{ await ate(()=>ESCR.on && ACT.kind === 'system' && ACT.escr && ST.sys === 'sol' && !FADEIN, 30000); await dorme(1600); };
  /* o caso dele */
  await noCenico('sgra');
  ok('r339', 'antes: cênico, dentro do sistema do Sagittarius A*', !ESCR.on && ST.sys === 'sgra' && !ACT.escr, document.getElementById('modebtn').textContent.trim() + ' · ' + ST.sys);
  trocaEscala(); await noMapa();
  { const ly = CAM.pivot.length()/AL;
    ok('r339', 'o 1:1 abre o mapa único (a cena muda de verdade)', ESCR.on && ACT.kind === 'system' && !!ACT.escr && ST.sys === 'sol', ACT.kind + (ACT.escr ? ' 1:1' : ' cênico') + ' · ' + ST.sys);
    ok('r339', 'a câmera fica parada no centro da galáxia, a uns 26 mil anos-luz de casa', ly > 24000 && ly < 28000 && !!VOOLONGE, Math.round(ly) + ' al · câmera a ' + Math.round(CAM.dist/AL) + ' al do ponto');
    ok('r339', 'a ficha é a do centro da galáxia, com o ENTRAR', ST.mapCard && ST.mapCard.type === 'fronteira' && ST.mapCard.id === 'centro' && !!document.getElementById('navgo'), (ent().name || '') + ' · ' + (ST.mapCard ? ST.mapCard.type + ':' + ST.mapCard.id : 'sem ficha'));
    ok('r339', 'o rastro diz onde se está (não SISTEMA SOLAR)', /\[SAGITTARIUS A\*\]/.test(rastro()) && !/SISTEMA SOLAR/.test(rastro()), rastro());
    ok('r339', 'o aviso diz a distância de casa', /26\.000 ANOS-LUZ DE CASA/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent);
    await dorme(1500);
    ok('r339', 'o centro não escorre de volta ao Sol', CAM.pivot.length()/AL > 24000, Math.round(CAM.pivot.length()/AL) + ' al'); }
  /* a volta: parado no lugar do sistema, o cênico cai DENTRO dele */
  trocaEscala(); await ate(()=>!ESCR.on && ST.sys === 'sgra' && ACT.kind === 'system' && !FADEIN, 25000); await dorme(700);
  ok('r339', 'de volta ao cênico, parado lá: cai dentro do sistema (não em casa)', !ESCR.on && ST.sys === 'sgra' && ACT.kind === 'system' && !ACT.escr && !VOOLONGE, ST.sys + ' · ' + ST.level);
  /* de novo no 1:1, o ENTRAR do card voa (curto: a câmera já está lá) e o zoom out devolve ao mapa */
  trocaEscala(); await noMapa();
  { const t0 = performance.now(); clica(document.getElementById('navgo'));
    await ate(()=>ST.sys === 'sgra' && ACT.kind === 'system' && !FADEIN && !VOOCEU, 30000); const ms = performance.now() - t0; await dorme(700);
    ok('r339', 'o ENTRAR do card volta para dentro em menos de 4 s (o voo é só o zoom)', ST.sys === 'sgra' && ACT.kind === 'system' && ms < 4000, Math.round(ms) + ' ms');
    ok('r339', 'entrando pelo mapa, a chegada guarda de onde se veio', !!DE11 && DE11.sis === 'sgra', DE11 ? DE11.sis : 'sem registro');
    up(); await noMapa();
    ok('r339', 'o zoom out do centro da galáxia devolve ao mapa 1:1, parado lá', ST.sys === 'sol' && !!ACT.escr && CAM.pivot.length()/AL > 24000 && /\[SAGITTARIUS A\*\]/.test(rastro()), Math.round(CAM.pivot.length()/AL) + ' al · ' + rastro()); }
  /* dentro do sistema com o 1:1 ligado, o botão só vira a chave (a cena de lá é a mesma) e diz isso */
  clica(document.getElementById('navgo')) || enterTarget('starsys', 'sgra');
  await ate(()=>ST.sys === 'sgra' && ACT.kind === 'system' && !FADEIN && !VOOCEU, 30000); await dorme(700);
  { const cenaS = ACT; trocaEscala(); await dorme(900);
    ok('r339', 'dentro do sistema, o cênico mantém a cena, avisa e esquece o caminho de volta ao mapa', !ESCR.on && ACT === cenaS && ST.sys === 'sgra' && !DE11 && /DESENHADO NOS DOIS MODOS/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent); }
  /* os outros lugares */
  /* r343 · TRAPPIST-1 ganhou cena 1:1 própria (a sonda 75 confere); r344 · e os sistemas do censo também (Kepler-16 inclusive): o exemplo de sistema SEM cena própria passa a ser Kepler-16, que tem dois sóis e o censo não monta */
  await noCenico('kepler16'); trocaEscala(); await noMapa();
  { const ly = CAM.pivot.length()/AL, lb = ACT.labels.find(l=>l.sisId === 'kepler16');
    ok('r339', 'Kepler-16: o mapa para a 245 anos-luz com a ficha do sistema', ly > 225 && ly < 265 && ST.mapCard && ST.mapCard.type === 'starsys' && ST.mapCard.id === 'kepler16' && !!document.getElementById('navgo'), ly.toFixed(1) + ' al · ' + (ST.mapCard ? ST.mapCard.type + ':' + ST.mapCard.id : ''));
    ok('r339', 'o sistema que está na ficha aparece no mapa mesmo de perto (o nome dele no centro da tela)', !!lb && lb._vis === true, lb ? 'rótulo ' + (lb._vis ? 'à vista' : 'escondido') : 'sem rótulo'); }
  /* com a ficha fechada o estacionamento ainda lembra de qual sistema é */
  fecharFicha(); await dorme(400); trocaEscala(); await ate(()=>!ESCR.on && ST.sys === 'kepler16' && ACT.kind === 'system' && !FADEIN, 25000); await dorme(600);
  ok('r339', 'parado em Kepler-16 com a ficha fechada, o cênico ainda cai dentro dele', !ESCR.on && ST.sys === 'kepler16' && ACT.kind === 'system', ST.sys + ' · ' + ST.level);
  /* o Olho de Gato tem duas entradas no atlas e só uma no céu do mapa: vale o lugar da outra */
  await noCenico('gato'); trocaEscala(); await noMapa();
  ok('r339', 'o Olho de Gato (a entrada sem marcador próprio) para no lugar da nebulosa, a uns 3.300 anos-luz', CAM.pivot.length()/AL > 3000 && CAM.pivot.length()/AL < 3600 && ST.mapCard && ST.mapCard.type === 'starsys' && !!document.getElementById('navgo'), Math.round(CAM.pivot.length()/AL) + ' al · ' + (ST.mapCard ? ST.mapCard.type + ':' + ST.mapCard.id : 'sem ficha'));
  /* um sistema do censo, montado na hora */
  { await exoGarante(); const iK = EXO.dados.h.findIndex(x=>x[0] === 'Kepler-442'), eraOn = EXO.on; exoSistema(iK);
    /* r344 · o sistema do censo tem cena 1:1 própria: o botão troca a cena DELE, e é o zoom out de lá que para no lugar dele no mapa */
    await noCenico('exo_' + iK); trocaEscala(); await ate(()=>ESCR.on && ACT.kind === 'system' && !!ACT.escr && !ACT.escrSol && ST.sys === 'exo_' + iK && !FADEIN && !PREP.hold, 30000); await dorme(900);
    ok('r344', 'um sistema do censo (Kepler-442): o botão de modo troca a cena dele para o 1:1', ESCR.on && !!ACT.escr && !ACT.escrSol && ST.sys === 'exo_' + iK, ST.sys + ' · escr ' + !!ACT.escr);
    fecharFicha(); await dorme(300);
    for(let k = 0; k < 16 && ST.sys === 'exo_' + iK; k++){ for(let i = 0; i < 6; i++) dolly(1.6); await dorme(450); }
    await noMapa();
    ok('r339', 'e o zoom out além do teto para o mapa 1:1 no lugar dele, a uns 1.200 anos-luz', CAM.pivot.length()/AL > 1000 && CAM.pivot.length()/AL < 1400 && !!VOOLONGE && VOOLONGE.sis === 'exo_' + iK, Math.round(CAM.pivot.length()/AL) + ' al · ' + (VOOLONGE ? VOOLONGE.sis : 'sem estacionamento'));
    trocaEscala(); await ate(()=>!ESCR.on && ST.sys === 'exo_' + iK && ACT.kind === 'system' && !FADEIN, 25000); await dorme(500);
    ok('r339', 'e de lá o cênico volta para dentro do sistema do censo', ST.sys === 'exo_' + iK, ST.sys);
    if(!eraOn){ EXO.on = false; store.set('carto:exo', '0'); cfgSync(); } }
  await noCenico('kepler16', 'kepler16b'); trocaEscala(); await noMapa();
  ok('r339', 'de dentro de um planeta (Kepler-16b): o mapa para no sistema dele', CAM.pivot.length()/AL > 225 && ST.mapCard && ST.mapCard.id === 'kepler16', (CAM.pivot.length()/AL).toFixed(1) + ' al');
  await noCenico('sirius'); trocaEscala(); await noMapa();
  ok('r339', 'Sirius: o mapa para a 8,6 anos-luz com a ficha da estrela do céu', Math.abs(CAM.pivot.length()/AL - 8.6) < 0.3 && ST.mapCard && ST.mapCard.type === 'estrela' && ST.mapCard.id === 'sirius' && !!document.getElementById('navgo'), (CAM.pivot.length()/AL).toFixed(2) + ' al');
  await noCenico('pa99'); trocaEscala(); await noMapa();
  ok('r339', 'um sistema de Andrômeda: o mapa para na galáxia, a 2,5 milhões de anos-luz, com a ficha dela', CAM.pivot.length()/AL > 2.4e6 && ST.mapCard && ST.mapCard.type === 'galviz' && ST.mapCard.id === 'andromeda' && /\[ANDRÔMEDA/.test(rastro()) && !/VIA LÁCTEA/.test(rastro()), Math.round(CAM.pivot.length()/AL) + ' al · ' + rastro());
  trocaEscala(); await ate(()=>!ESCR.on && ACT.kind === 'galaxy' && !FADEIN, 25000); await dorme(600);
  ok('r339', 'e de lá o cênico cai na cena de Andrômeda', ST.level === 'galaxy' && ST.gal === 'andromeda', ST.level + ' · ' + ST.gal);
  await noCenico('m51uls'); trocaEscala(); await noMapa();
  ok('r339', 'um sistema que o mapa não tem (o do Redemoinho): o 1:1 abre em casa e diz por quê', ST.sys === 'sol' && !!ACT.escr && CAM.pivot.length() < 1 && !VOOLONGE && /NÃO TEM LUGAR NO MAPA 1:1/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent);
  { const sem = Object.keys(SYS).filter(k=>k !== 'sol' && !/^exo_/.test(k) && !lugarNoMapa(k));
    ok('r339', 'todo sistema do atlas tem lugar no mapa 1:1, menos os de galáxias que o mapa não desenha', sem.every(k=>(SYS[k].gal || 'vialactea') !== 'vialactea' && !ACT.ceuAlvos[SYS[k].gal]), sem.length ? 'sem lugar: ' + sem.join(', ') : 'todos'); }
  ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); VOOLONGE = null; ST.mapCard = null; voarNivel('sistema'); await pousou();
});
/* r332 · no 1:1 o fenômeno de uma lua de Júpiter leva a câmera com a luneta cheia (18 vezes: a 160 raios, campo de 3 graus) */
await tenta('r332', 'a luneta no 1:1', async ()=>{
  const ev = jupEventos(Date.now(), Date.now() + 6*86400000).find(e=>e.tipo === 'tr');
  ok('r332', 'há um trânsito de lua de Júpiter nos próximos seis dias', !!ev);
  if(!ev) return;
  SIMT.vel = 'seg'; SIMT.pausado = false; SIMT.data = (ev.ini + ev.fim)/2 - ev.tau; await dorme(500);
  jupVer();
  ok('r332', 'a câmera chega a Júpiter com a luneta em 18', await ate(()=>ST.mapCard && ST.mapCard.id === 'jupiter' && CAM.tele === 18 && !CAMTW, 9000), 'luneta ' + CAM.tele.toFixed(1) + ' · campo ' + camera.fov.toFixed(2) + '°');
  const pJ = acharPick('jupiter'), vJ = pJ.getWorldPosition(new THREE.Vector3()), rJ = pJ.userData.r, lua = acharPick(JUP_LUAS[ev.i][0]).getWorldPosition(new THREE.Vector3());
  perto('r332', 'a câmera fica a 160 raios de Júpiter (nove raios vezes dezoito)', camera.position.distanceTo(vJ)/rJ, 162, 6, ' raios');
  /* no meio do trânsito, vista da Terra, a lua está em cima do disco: na tela, a menos de um raio do centro */
  const a = vJ.clone().project(camera), b = lua.clone().project(camera), k = vJ.clone().add(new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(rJ)).project(camera);
  const rTela = Math.hypot((k.x - a.x)*CRECT.width/2, (k.y - a.y)*CRECT.height/2), dTela = Math.hypot((b.x - a.x)*CRECT.width/2, (b.y - a.y)*CRECT.height/2);
  ok('r332', 'no meio do trânsito a lua aparece em cima do disco de Júpiter, como se vê da Terra', dTela < rTela*1.05 && rTela > 20, 'lua a ' + dTela.toFixed(0) + ' px do centro · disco de ' + rTela.toFixed(0) + ' px de raio');
  const d0 = CAM.dist; ZOOM = null; CAM.dist = d0*3; await dorme(900);
  ok('r332', 'afastar o zoom além de duas vezes e meia desliga a luneta', await ate(()=>CAM.tele === 1, 5000), 'luneta ' + CAM.tele.toFixed(2));
  fecharFicha(); SIMT.vel = 'real'; SIMT.data = Date.now(); await dorme(300);
});
/* r334 · UM NOME SÓ PARA A NOSSA CASA: SOL até o primeiro vizinho entrar na vista, SISTEMA SOLAR dali até a galáxia virar mancha */
await tenta('r334', 'o nome da nossa casa', async ()=>{
  if(ST.mapCard) fecharFicha(); await dorme(300);
  const sol = ACT.labels.find(L=>L.solLbl), sis = ACT.labels.find(L=>L.sisCasa);
  ok('r334', 'os dois rótulos existem: SOL e SISTEMA SOLAR', !!sol && !!sis && sis.el.textContent === 'SISTEMA SOLAR', (sol ? sol.el.textContent : '?') + ' · ' + (sis ? sis.el.textContent : '?'));
  const em = async ly=>{ ZOOM = null; CAMTW = null; VOOLONGE = false; CAM.pivot.set(0, 0, 0); CAM.dist = ly*AL; await dorme(450); return {sol:sol._vis === true, sis:sis._vis === true}; };
  const linha = [], ruins = [];
  for(const ly of [0.001, 0.2, 2, 3.2, 4, 12, 60, 250, 1000, 3200, 4500, 5900, 7000, 100000, 500000]){ const r = await em(ly); linha.push(ly + ':' + (r.sol ? 'SOL' : (r.sis ? 'SIS' : '-'))); if(r.sol === r.sis) ruins.push(ly); if((ly <= 3.5) !== r.sol) ruins.push(ly + '!'); }
  ok('r334', 'afastando de casa até 500 mil anos-luz há sempre UM nome: SOL até 3,5 anos-luz, SISTEMA SOLAR depois', ruins.length === 0, linha.join(' '));
  { const r = await em(700000); ok('r334', 'com a galáxia virando mancha (700 mil anos-luz) o nome descansa', !r.sol && !r.sis); }
  /* ninguém em cima do nome */
  const cima = [];
  for(const ly of [60, 150, 300, 600, 1500, 2900]){ await em(ly); const r0 = sis.el.getBoundingClientRect();
    for(const L of ACT.labels){ if(L === sis || L._vis !== true || !(L.ceuNome || L.sisLy)) continue; const r = L.el.getBoundingClientRect();
      if(r.left < r0.right - 3 && r.right > r0.left + 3 && r.top < r0.bottom - 3 && r.bottom > r0.top + 3) cima.push(ly + ' al: ' + L.el.textContent); } }
  ok('r334', 'nenhum nome de estrela ou de sistema vizinho fica escrito em cima do SISTEMA SOLAR', cima.length === 0, cima.slice(0, 5).join(' · ') || 'seis zooms, de 60 a 2.900 anos-luz');
  await em(300); const viz = ACT.labels.filter(L=>L._vis === true && (L.ceuNome || L.sisLy)).length;
  ok('r334', 'e os vizinhos que estão separados continuam com nome (a 300 anos-luz)', viz >= 3, viz + ' nomes de vizinhos na tela');
  voarNivel('sistema'); await pousou();
});
/* r334 · O ENDEREÇO DAS FICHAS DO CÉU */
await tenta('r334', 'link de constelação e de estrela', async ()=>{
  const ceu0 = CEUV.on;
  location.hash = '#constelacao=orion&escala=real';
  ok('r334', 'o link #constelacao=orion abre a ficha de Órion, com as constelações ligadas', await ate(()=>ST.mapCard && ST.mapCard.type === 'constel' && ST.mapCard.id === 'orion' && CEUV.on, 8000), JSON.stringify(ST.mapCard));
  await dorme(1300);
  { const dC = new THREE.Vector3(); let n = 0; for(const par of CEU_LINHAS.orion.seg){ const e0 = ESTRELAS_CEU.find(x=>x[0] === par[0]); if(e0){ dC.add(dirCeu(e0[2], e0[3])); n++; } } dC.normalize();
    const olhar = CAM.pivot.clone().sub(camera.position).normalize();
    ok('r334', 'e a câmera vira para a figura', olhar.dot(dC) > 0.97, 'cosseno ' + olhar.dot(dC).toFixed(3)); }
  ok('r334', 'o endereço da página passa a ser o da constelação', /#constelacao=orion/.test(location.hash), location.hash);
  { const c1 = cartaoCompartilhar(null, {retorna:'tudo'}); ok('r334', 'e o compartilhar manda esse endereço', !!c1 && /#constelacao=orion/.test(c1.link), c1 ? c1.link : 'vazio'); }
  fecharFicha(); await dorme(300);
  ok('r334', 'fechar a ficha devolve o endereço do sistema', /#sistema=sol/.test(location.hash), location.hash);
  location.hash = '#estrela=sirius&escala=real';
  ok('r334', 'o link #estrela=sirius abre a ficha de Sírius', await ate(()=>ST.mapCard && ST.mapCard.type === 'estrela' && ST.mapCard.id === 'sirius', 8000), JSON.stringify(ST.mapCard));
  ok('r334', 'e o endereço é o da estrela', /#estrela=sirius/.test(location.hash), location.hash);
  fecharFicha(); await dorme(300);
  location.hash = '#constelacao=naoexiste&escala=real'; await dorme(500);
  ok('r334', 'constelação que não existe não abre nada nem quebra', !ST.mapCard);
  if(!ceu0){ CEUV.on = false; if(ACT.ceuLinhas) ACT.ceuLinhas.visible = false; if(ACT.ceuLbls) ACT.ceuLbls.forEach(l=>{ l.off = true; }); }
  location.hash = '#sistema=sol&escala=real'; await dorme(300);
});
