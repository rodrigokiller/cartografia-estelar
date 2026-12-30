//@ hash=sistema=trappist
//@ lang=pt-BR
//@ tempo=360
/* A ESCALA 1:1 NOS OUTROS SISTEMAS (r343): TRAPPIST-1 e Alpha Centauri nas medidas de verdade. O botão de modo troca a
   cena de lá; os tamanhos, as distâncias, os períodos e a posição de cada mundo contra as tabelas; o ENTRAR que voa no
   próprio mapa; o piso do zoom, as setas, o rastro; o zoom out que devolve ao mapa único no lugar do sistema; a volta
   ao cênico; e o mapa do Sol, que não muda. */
const KM = ESCR_UA/149597870, AL = LY_UA*ESCR_UA, G = Math.PI/180, v = new THREE.Vector3(), w = new THREE.Vector3();
const P = id=>acharPick(id).getWorldPosition(new THREE.Vector3());
const ang = id=>{ const p = P(id); return ((Math.atan2(-p.z, p.x)/G) % 360 + 360) % 360; };
const dif = (a, b)=>((a - b + 540) % 360) - 180;
const pousou = async ms=>{ await ate(()=>!CAMTW && !VOOCEU && !DIVE, ms || 12000); await dorme(350); };
const clica = el=>{ if(el) el.dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true})); return !!el; };
const rastro = ()=>[...document.querySelectorAll('#crumbs a, #crumbs .here')].map(e=>(e.className === 'here' ? '[' + e.textContent + ']' : e.textContent)).join(' › ');
const rotulos = ()=>ACT.labels.filter(L=>L._vis === true).map(L=>L.el.textContent);
const liga = async sid=>{ await ate(()=>ESCR.on && ACT.kind === 'system' && !!ACT.escr && ST.sys === sid && !FADEIN && !PREP.hold, 30000); await dorme(1300); };
const desliga = async sid=>{ await ate(()=>!ESCR.on && ACT.kind === 'system' && !ACT.escr && ST.sys === sid && !FADEIN && !PREP.hold, 30000); await dorme(900); };
if(ESCR.on){ ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); }
ok('geral', 'a sonda começa no cênico, dentro de TRAPPIST-1', !ESCR.on && ST.sys === 'trappist' && ACT.kind === 'system' && !ACT.escr);
const cfg = ESCR_SIS.trappist;

/* 1 · o botão de modo troca a cena de lá */
await tenta('r343', 'TRAPPIST-1 nas medidas de verdade', async ()=>{
  const bCen = P('t1b').length();
  clica(document.getElementById('modebtn')); await liga('trappist');
  ok('r343', 'o botão de modo, dentro de TRAPPIST-1, monta a cena 1:1 do próprio sistema (não vai mais para o mapa do Sol)', ESCR.on && ST.sys === 'trappist' && !!ACT.escr && !ACT.escrSol && !ACT.sceneCeu && /1:1/.test(document.getElementById('modebtn').textContent), ST.sys + ' · escr ' + !!ACT.escr);
  ok('r343', 'o aviso diz que são as medidas de verdade', /TRAPPIST-1 NAS MEDIDAS DE VERDADE/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent.slice(0, 80));
  ok('r343', 'a estrela tem o raio medido (82.927 km, pouco mais que Júpiter)', Math.abs(acharPick('trappist1').userData.r/KM - 82927) < 5, Math.round(acharPick('trappist1').userData.r/KM) + ' km');
  let piorR = 0, piorT = 0, piorF = 0;
  const jd = SIMT.data/86400000 + 2440587.5 + 69.184/86400;
  for(const id in cfg.dias){ piorR = Math.max(piorR, Math.abs(P(id).length()/ESCR_UA - cfg.real[id][0])); piorT = Math.max(piorT, Math.abs(acharPick(id).userData.r/KM - cfg.real[id][1]));
    piorF = Math.max(piorF, Math.abs(dif(ang(id), (((jd - cfg.transito[id])/cfg.dias[id]) % 1 + 1) % 1*360))); }
  ok('r343', 'os sete planetas na distância real da estrela (de 0,0115 a 0,0619 UA) e no tamanho real', piorR < 2e-5 && piorT < 2, 'pior ' + piorR.toExponential(1) + ' UA · ' + piorT.toFixed(1) + ' km');
  ok('r343', 'cada planeta na posição que os trânsitos medidos dão para a data (o eixo x é o rumo do Sol)', piorF < 0.05, 'pior ' + piorF.toFixed(3) + '°');
  ok('r343', 'o sistema inteiro cabe dentro da órbita de Mercúrio: a de fora fica a 0,93 unidade, e antes o desenho punha a de dentro a ' + bCen.toFixed(1), P('t1h').length() < 0.94 && bCen > 2);
  const rt = rotulos();
  ok('r343', 'os nomes viram 1B a 1H (o nome inteiro empilhava) e a linha do rumo do Sol tem rótulo', ['1B', '1C', '1D', '1E', '1F', '1G', '1H'].every(x=>rt.includes(x)) && rt.includes('TRAPPIST-1') && rt.some(x=>/^RUMO DO SOL · 40,7 ANOS-LUZ/.test(x)), rt.join(' | '));
  ok('r343', 'a zona habitável é a medida (0,024 a 0,049 UA): e, f e g dentro', !!ACT.hzRing && Math.abs(ACT.hzRing.geometry.parameters.innerRadius/ESCR_UA - 0.024) < 1e-4 && Math.abs(ACT.hzRing.geometry.parameters.outerRadius/ESCR_UA - 0.049) < 1e-4 && ['t1e', 't1f', 't1g'].every(id=>{ const r = P(id).length()/ESCR_UA; return r > 0.024 && r < 0.049; }) && P('t1d').length()/ESCR_UA < 0.024);
  ok('r343', 'a câmera abre no tamanho do sistema e o teto do zoom fica logo depois dele', CAM.dist > 1.4 && CAM.dist < 2.2 && CAM.max > 2.2 && CAM.max < 3.2, 'abre a ' + CAM.dist.toFixed(2) + ' · teto ' + CAM.max.toFixed(2));
  ok('r343', 'o contador e a barra de escala falam na medida de verdade (a tela mostra 0,2 UA de largura)', /CAMPO DE VISÃO · 0,[12] UA/.test(document.getElementById('fovline').textContent) && /UA/.test(document.getElementById('reguabar').textContent) && document.body.classList.contains('escr11'), document.getElementById('fovline').textContent + ' · ' + document.getElementById('reguabar').textContent.trim());
});

/* 2 · o relógio: os períodos medidos */
await tenta('r343', 'os períodos e a rotação presa', async ()=>{
  SIMT.vel = 'seg'; const a0 = ang('t1b'), h0 = ang('t1h'), ms0 = SIMT.data;
  const oo = ACT.spinners.find(s=>s.id === 't1e'), g0 = oo ? oo.obj.rotation.y : 0;
  SIMT.data = ms0 + cfg.dias.t1b*86400000; await dorme(500);
  ok('r343', 'um ano de b depois (1,51 dia), b está no mesmo lugar; h andou os 29 graus dele', Math.abs(dif(ang('t1b'), a0)) < 0.05 && Math.abs(dif(ang('t1h'), h0) - 360*cfg.dias.t1b/cfg.dias.t1h) < 0.1, dif(ang('t1b'), a0).toFixed(3) + '° · h ' + dif(ang('t1h'), h0).toFixed(2) + '°');
  SIMT.data = ms0 + cfg.dias.t1e*86400000/4; await dorme(500);
  ok('r343', 'presos pela maré: em um quarto do ano, o planeta e gira um quarto de volta em torno de si', !!oo && Math.abs(dif((oo.obj.rotation.y - g0)/G, 90)) < 1, oo ? ((oo.obj.rotation.y - g0)/G).toFixed(1) + '°' : 'sem');
  SIMT.data = ms0; await dorme(400);
});

/* 3 · entrar sem trocar de cena */
await tenta('r343', 'entrar num planeta no 1:1 de TRAPPIST-1', async ()=>{
  const cena0 = ACT;
  ACTION('focus', 't1e'); await dorme(450);
  ok('r343', 'o primeiro toque só abre a ficha, com o ENTRAR', ST.mapCard && ST.mapCard.id === 't1e' && !ST.mapCard.entrou && !!document.getElementById('navgo'));
  clica(document.getElementById('navgo')); await pousou();
  const pk = acharPick('t1e');
  ok('r343', 'o ENTRAR voa até o planeta dentro do mesmo mapa, a 7,5 raios, e a câmera fica presa nele', ACT === cena0 && ACT.kind === 'system' && ST.level === 'system' && ST.mapCard && ST.mapCard.entrou && Math.abs(CAM.dist/pk.userData.r - 7.5) < 0.3 && CAM.pivot.distanceTo(P('t1e')) < pk.userData.r*0.05, (CAM.dist/pk.userData.r).toFixed(1) + ' raios');
  ok('r343', 'de perto o planeta ganha a malha fina e a atmosfera (o mesmo contínuo do Sol)', /(lod|foto)-t1e/.test(RLOG.join(',')));
  ok('r343', 'o rastro ganha o planeta, e o endereço também', /TRAPPIST-1 › \[TRAPPIST-1E\]/.test(rastro()) && /#corpo=t1e&escala=real/.test(location.hash), rastro() + ' · ' + location.hash);
  ok('r343', 'colado no planeta, só o nome dele fica na tela', rotulos().join('|') === '1E', rotulos().join('|'));
  for(let i = 0; i < 60; i++) dolly(0.8); await dorme(900);
  ok('r343', 'o zoom desce até 1,45 raio do planeta', Math.abs(CAM.dist/pk.userData.r - 1.45) < 0.03, (CAM.dist/pk.userData.r).toFixed(2));
  fecharFicha(); await dorme(600);
  ok('r343', 'fechar a ficha de perto não solta o planeta', !ST.mapCard && ACT.pivoSegue === 't1e' && CAM.pivot.distanceTo(P('t1e')) < pk.userData.r*0.1);
  for(let i = 0; i < 18; i++) dolly(1.25); await dorme(2200);
  ok('r343', 'afastando, o centro volta para a estrela', !ACT.pivoSegue && CAM.pivot.length() < 0.01 && ST.sys === 'trappist', 'pivô a ' + CAM.pivot.length().toExponential(1) + ' · zoom ' + CAM.dist.toFixed(2));
  step(1); await pousou(); const s1 = ST.mapCard ? ST.mapCard.id : null; step(1); await pousou();
  ok('r343', 'as setas andam de planeta em planeta sem trocar de cena', s1 === 't1b' && ST.mapCard && ST.mapCard.id === 't1c' && ACT === cena0, s1 + ' › ' + (ST.mapCard ? ST.mapCard.id : '-'));
  clica([...document.querySelectorAll('#crumbs a')].find(a=>/TRAPPIST-1/.test(a.textContent))); await pousou();
  ok('r343', 'tocar no nome do sistema, no rastro, volta à vista do sistema inteiro', !ST.mapCard && CAM.dist > 1.4 && CAM.pivot.length() < 0.01 && ACT === cena0, 'zoom ' + CAM.dist.toFixed(2));
  location.hash = '#corpo=t1g&escala=real'; await dorme(400); await pousou();
  ok('r343', 'o link de um planeta, colado com o sistema aberto, voa até ele no mesmo mapa', ACT === cena0 && ST.mapCard && ST.mapCard.id === 't1g' && !!ST.mapCard.entrou);
  fecharFicha(); await dorme(300);
});

/* 4 · o zoom out devolve ao mapa único, no lugar do sistema */
await tenta('r343', 'sair de TRAPPIST-1 pelo zoom', async ()=>{
  DE11 = null; voarNivel('sistema'); await pousou();
  for(let k = 0; k < 10 && ST.sys === 'trappist'; k++){ for(let i = 0; i < 4; i++) dolly(1.5); await dorme(450); }
  await ate(()=>ST.sys === 'sol' && ACT.kind === 'system' && !!ACT.escr && !!VOOLONGE && !FADEIN, 30000); await dorme(1300);
  ok('r343', 'afastar além do teto volta ao mapa 1:1, parado no lugar de TRAPPIST-1 (a 40 anos-luz), com a ficha e o ENTRAR', ST.sys === 'sol' && !!ACT.escrSol && Math.abs(CAM.pivot.length()/AL - 39.9) < 0.6 && ST.mapCard && ST.mapCard.type === 'starsys' && ST.mapCard.id === 'trappist' && !!document.getElementById('navgo'), (CAM.pivot.length()/AL).toFixed(1) + ' al · ' + (ST.mapCard ? ST.mapCard.type + ':' + ST.mapCard.id : '-'));
  ok('r343', 'o rastro diz o lugar', /\[TRAPPIST-1\]/.test(rastro()), rastro());
  clica(document.getElementById('navgo')); await liga('trappist');
  ok('r343', 'o ENTRAR volta para dentro, já nas medidas de verdade', ST.sys === 'trappist' && !!ACT.escr && !ACT.escrSol && P('t1h').length() < 0.94);
});

/* 5 · a volta ao cênico, e o que não tem cena 1:1 */
await tenta('r343', 'a volta ao cênico', async ()=>{
  clica(document.getElementById('modebtn')); await desliga('trappist');
  ok('r343', 'desligando de dentro, a cena volta ao desenho (b a mais de 2 unidades) e os nomes inteiros', !ESCR.on && !ACT.escr && P('t1b').length() > 2 && rotulos().includes('TRAPPIST-1B') && !document.body.classList.contains('escr11'), 'b a ' + P('t1b').length().toFixed(2));
  gotoFocus('t1e'); await ate(()=>ST.level === 'focus' && ST.body === 't1e' && !FADEIN && !DIVE, 25000); await dorme(600);
  clica(document.getElementById('modebtn')); await liga('trappist'); await pousou();
  ok('r343', 'de dentro de um planeta, o 1:1 abre o mapa do sistema e já voa até ele', ST.level === 'system' && !!ACT.escr && ST.mapCard && ST.mapCard.id === 't1e' && !!ST.mapCard.entrou && CAM.pivot.distanceTo(P('t1e')) < 1e-4);
  clica(document.getElementById('modebtn')); await desliga('trappist');
  gotoSystem('sirius'); await ate(()=>ST.sys === 'sirius' && ACT.kind === 'system' && !FADEIN, 25000); await dorme(700);
  clica(document.getElementById('modebtn')); await ate(()=>ESCR.on && ST.sys === 'sol' && !!ACT.escrSol && !!VOOLONGE && !FADEIN, 30000); await dorme(1300);
  ok('r343', 'um sistema sem tabela própria (Sirius) segue como era: o 1:1 abre o mapa único no lugar dele', ST.sys === 'sol' && VOOLONGE && VOOLONGE.sis === 'sirius' && Math.abs(CAM.pivot.length()/AL - 8.6) < 0.3, VOOLONGE ? VOOLONGE.sis + ' a ' + (CAM.pivot.length()/AL).toFixed(1) + ' al' : 'sem');
});

/* 6 · o mapa do Sol não muda */
await tenta('r343', 'o mapa do Sol', async ()=>{
  voarNivel('sistema'); await pousou(); await dorme(500);
  ok('r343', 'no 1:1 do Sol: o céu de verdade, o teto a 4 milhões de anos-luz e a Terra a 1 UA', !!ACT.escrSol && !!ACT.sceneCeu && ACT.escrK === 1 && Math.abs(CAM.max/AL - 4e6) < 1 && Math.abs(P('terra').length()/ESCR_UA - 1) < 0.02, (P('terra').length()/ESCR_UA).toFixed(3) + ' UA');
  ok('r343', 'as tabelas dos outros sistemas não entram nas do Sol', !ESCALA_REAL_EL.t1b && !ESCALA_REAL_EL.acenb && !ESCALA_REAL_LUAS.proximab && !ESCALA_REAL.proxima);
});

/* 7 · Alpha Centauri */
await tenta('r343', 'Alpha Centauri nas medidas de verdade', async ()=>{
  clica(document.getElementById('modebtn')); await ate(()=>!ESCR.on && !FADEIN, 20000); await dorme(600);
  gotoSystem('alphacen'); await ate(()=>ST.sys === 'alphacen' && ACT.kind === 'system' && !ACT.escr && !FADEIN, 25000); await dorme(700);
  clica(document.getElementById('modebtn')); await liga('alphacen');
  const ca = ESCR_SIS.alphacen;
  ok('r343', 'o botão monta a cena 1:1 de Alpha Centauri, abrindo no par A e B (campo de uns 130 UA)', !!ACT.escr && !ACT.escrSol && ST.sys === 'alphacen' && Math.abs(CAM.dist - 75*ESCR_UA) < 1 && /1\d\d UA/.test(document.getElementById('fovline').textContent), document.getElementById('fovline').textContent);
  ok('r343', 'A com 847 mil km de raio e B com 598 mil', Math.abs(acharPick('acena').userData.r/KM - 847015) < 50 && Math.abs(acharPick('acenb').userData.r/KM - 597680) < 50);
  /* a órbita de B pela conta de Kepler, feita aqui do zero: 23,299 UA, e 0,51947, 79,762 anos, periastro em 1955,564 */
  const rB = ms=>{ const M = 2*Math.PI*(((ms - ca.anc.acenb.ep)/(79.762*365.25*86400000)) % 1); let E = M; for(let k = 0; k < 40; k++) E = M + 0.51947*Math.sin(E); return 23.299*(1 - 0.51947*Math.cos(E)); };
  const hoje = P('acenb').length()/ESCR_UA, ms0 = SIMT.data; SIMT.vel = 'seg';
  SIMT.data = Date.UTC(2035, 4, 1); await dorme(600); const peri = P('acenb').length()/ESCR_UA;
  SIMT.data = Date.UTC(1995, 5, 15); await dorme(600); const apo = P('acenb').length()/ESCR_UA; SIMT.data = ms0; await dorme(600);
  ok('r343', 'B na distância da data (a conta de Kepler refeita aqui), a 11,2 UA no periastro de 2035 e a 35,4 no apoastro de 1995', Math.abs(hoje - rB(ms0)) < 0.03 && Math.abs(peri - 11.2) < 0.05 && Math.abs(apo - 35.4) < 0.05, hoje.toFixed(2) + ' (conta ' + rB(ms0).toFixed(2) + ') · ' + peri.toFixed(2) + ' · ' + apo.toFixed(2));
  ok('r343', 'Proxima a uns 13 mil UA do par, mil vezes mais longe do que o desenho mostrava', Math.abs(P('proxima').length()/ESCR_UA - 13045) < 40, Math.round(P('proxima').length()/ESCR_UA) + ' UA');
  let pts = 0; ACT.scene.traverse(o=>{ if(o.isPoints && o.material && o.material.map === TEX_DOT && o.material.sizeAttenuation === false && o.geometry.attributes.position.count === 1) pts++; });
  ok('r343', 'as três estrelas têm um ponto de luz que não some com a distância', pts === 3, pts + ' pontos');
  ACTION('focus', 'proxima'); await dorme(400); enterTarget('focus', 'proxima'); await pousou(); await dorme(600);
  const pp = acharPick('proxima');
  ok('r343', 'ENTRAR em Proxima voa os 13 mil UA no mesmo mapa e chega a 7,5 raios, com o fundo do céu inteiro na tela', ACT.kind === 'system' && ST.mapCard && ST.mapCard.id === 'proxima' && Math.abs(CAM.dist/pp.userData.r - 7.5) < 0.3 && camera.far > ACT.fundoR && ACT.fundoR > 4e5, (CAM.dist/pp.userData.r).toFixed(1) + ' raios · alcance ' + camera.far.toExponential(1));
  const dB = P('proximab').distanceTo(P('proxima'))/KM, dD = P('proximad').distanceTo(P('proxima'))/KM;
  ok('r343', 'os planetas de Proxima na distância real: b a 7,26 milhões de km e d a 4,32 milhões', Math.abs(dB - 7264500) < 7000 && Math.abs(dD - 4315900) < 5000, Math.round(dB) + ' · ' + Math.round(dD) + ' km');
  { const a0 = Math.atan2(P('proximab').z - P('proxima').z, P('proximab').x - P('proxima').x)/G; SIMT.data += 11.1868*86400000/4; await dorme(600);
    const a1 = Math.atan2(P('proximab').z - P('proxima').z, P('proximab').x - P('proxima').x)/G;
    ok('r343', 'Proxima b anda um quarto de volta em um quarto dos 11,19 dias medidos', Math.abs(Math.abs(dif(a1, a0)) - 90) < 0.5, dif(a1, a0).toFixed(2) + '°'); SIMT.data = ms0; }
  fecharFicha(); await dorme(300);
  for(let k = 0; k < 16 && ST.sys === 'alphacen'; k++){ for(let i = 0; i < 6; i++) dolly(1.6); await dorme(450); }
  await ate(()=>ST.sys === 'sol' && !!ACT.escrSol && !!VOOLONGE && !FADEIN, 30000); await dorme(1200);
  ok('r343', 'o zoom out além do teto volta ao mapa 1:1 parado em Alpha Centauri, a 4,4 anos-luz', ST.sys === 'sol' && VOOLONGE && VOOLONGE.sis === 'alphacen' && Math.abs(CAM.pivot.length()/AL - 4.36) < 0.15, (CAM.pivot.length()/AL).toFixed(2) + ' al');
  clica(document.getElementById('modebtn')); await dorme(1500);
});

/* r344 · A ESCALA 1:1 EM TODO SISTEMA DO CENSO: a tabela montada do NASA Exoplanet Archive */
await tenta('r344', 'a escala 1:1 nos sistemas do censo', async ()=>{
  await ate(()=>ST.sys === 'sol' && ACT.kind === 'system' && !FADEIN, 30000); await dorme(600);
  if(!ESCR.on){ ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); }
  const dentro = async sid=>{ await ate(()=>ST.sys === sid && ACT.kind === 'system' && !FADEIN && !PREP.hold, 40000); await dorme(1100); };
  /* um sistema do atlas com o censo ainda fora: ele desce sozinho */
  const antes = EXO.pronto;
  gotoSystem('pegasi51'); await dentro('pegasi51');
  { const c = ESCR_SIS.pegasi51, d = P('dimidium').length()/ESCR_UA, r = acharPick('dimidium').userData.r/KM;
    ok('r344', '51 Pegasi com a escala 1:1 ligada: o censo desce e a cena já nasce nas medidas', EXO.pronto && !!ACT.escr && !ACT.escrSol && !!c, 'censo antes: ' + antes + ' · escr ' + !!ACT.escr);
    ok('r344', 'Dimidium a 0,052 UA da estrela, com 14 raios da Terra', Math.abs(d - 0.052) < 0.002 && Math.abs(r/6371 - 14.1) < 0.4, d.toFixed(4) + ' UA · ' + (r/6371).toFixed(1) + ' R');
    ok('r344', 'o aviso diz que são as medidas do censo', /ESCALA 1:1 · AS MEDIDAS DO CENSO · 51 PEGASI/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent.slice(0, 90)); }
  { const faltam = Object.keys(EXO.sysDe).map(i=>EXO.sysDe[i]).filter(x=>!escrCfg(x) && x !== 'kepler16'), semTab = ESCR_CENSO.filter(x=>!escrCfg(x));
    ok('r344', 'todo sistema do atlas que o censo conhece ganha a tabela (menos Kepler-16, de dois sóis), e a lista ESCR_CENSO confere com o censo', faltam.length === 0 && semTab.length === 0 && ESCR_CENSO.every(x=>Object.keys(EXO.sysDe).some(i=>EXO.sysDe[i] === x)), 'sem tabela: ' + faltam.concat(semTab).join(',')); }
  gotoSystem('hd80606'); await dentro('hd80606');
  { const c = ESCR_SIS.hd80606, id = SYS.hd80606.bodies[0].id, d = P(id).length()/ESCR_UA;
    ok('r344', 'HD 80606 b na elipse medida: de 0,03 a 0,89 UA', !!c && Math.abs(c.el[id][0] - 0.031) < 0.003 && Math.abs(c.el[id][1] - 0.889) < 0.01 && d > 0.029 && d < 0.9, c ? c.el[id].map(x=>x.toFixed(3)).join(' a ') + ' · hoje ' + d.toFixed(3) : 'sem tabela'); }
  /* um sistema montado do censo: os oito planetas de Kepler-90 */
  { const i = EXO.dados.h.findIndex(h=>h[0] === 'KOI-351' || h[0] === 'Kepler-90'), sid = exoSistema(i);
    gotoSystem(sid); await dentro(sid);
    const c = escrCfg(sid), bs = SYS[sid].bodies, pior = Math.max.apply(null, bs.map(b=>{ const d = P(b.id).length()/ESCR_UA; return (d < c.el[b.id][0]*0.995 || d > c.el[b.id][1]*1.005) ? 1 : 0; }));
    ok('r344', 'Kepler-90 (do censo): os oito planetas, cada um entre o periastro e o apoastro medidos, de 0,07 a 1 UA', !!ACT.escr && bs.length === 8 && pior === 0 && Math.abs(c.real[bs[0].id][0] - 0.074) < 0.004 && c.real[bs[7].id][0] > 0.9 && c.real[bs[7].id][0] < 1.1, bs.map(b=>(P(b.id).length()/ESCR_UA).toFixed(2)).join(' '));
    ok('r344', 'a estrela no raio medido (1,2 Sol) e a zona habitável calculada da luz dela', Math.abs(acharPick(sid + '_s').userData.r/KM/695700 - 1.2) < 0.15 && !!c.hz && c.hz[0] > 0.9 && c.hz[1] < 2.6, (acharPick(sid + '_s').userData.r/KM/695700).toFixed(2) + ' R · zona ' + (c.hz ? c.hz.map(x=>x.toFixed(2)).join(' a ') : 'sem'));
    { const b0 = bs[0], ep = c.anc[b0.id].ep, T = c.T[b0.id]*365.25*86400000, ms0 = SIMT.data; SIMT.vel = 'seg'; SIMT.data = ep + Math.round((ms0 - ep)/T)*T; await dorme(700);
      const p = P(b0.id); ok('r344', 'na hora de um trânsito o planeta b fica no eixo do rumo do Sol', Math.abs(Math.atan2(-p.z, p.x)/G) < 0.6 && p.x > 0, (Math.atan2(-p.z, p.x)/G).toFixed(2) + '°'); SIMT.data = ms0; await dorme(300); }
    const alvo = bs[2].id; ACTION('focus', alvo); await dorme(300); enterTarget('focus', alvo); await pousou(); await ate(()=>!ZOOM, 6000); await dorme(400);
    ok('r344', 'ENTRAR num planeta do censo voa no mesmo mapa e chega a 7,5 raios', ACT.kind === 'system' && ST.sys === sid && ST.mapCard && ST.mapCard.id === alvo && Math.abs(CAM.dist/acharPick(alvo).userData.r - 7.5) < 0.4, (CAM.dist/acharPick(alvo).userData.r).toFixed(1) + ' raios');
    ok('r344', 'a ficha do planeta diz a distância MEDIDA (sem o til)', /DISTÂNCIA DA ESTRELA\s*0,12 UA/.test(document.getElementById('panelbody').textContent.replace(/\s+/g, ' ')), (document.getElementById('panelbody').textContent.match(/DISTÂNCIA DA ESTRELA.{0,14}/) || [''])[0]);
    fecharFicha(); await dorme(300);
    for(let k = 0; k < 16 && ST.sys === sid; k++){ for(let j = 0; j < 6; j++) dolly(1.6); await dorme(450); }
    await ate(()=>ST.sys === 'sol' && !!ACT.escrSol && !!VOOLONGE && !FADEIN, 30000); await dorme(1000);
    ok('r344', 'o zoom out além do teto volta ao mapa 1:1 parado no lugar de Kepler-90, a uns 2.800 anos-luz', ST.sys === 'sol' && VOOLONGE && VOOLONGE.sis === sid && Math.abs(CAM.pivot.length()/AL - 2767) < 120, Math.round(CAM.pivot.length()/AL) + ' al'); }
  ok('r344', 'as tabelas do censo não entram nas do Sol', !ESCALA_REAL.dimidium && !ESCALA_REAL_EL.hd80606b && !ESCALA_REAL_T.dimidium);
  clica(document.getElementById('modebtn')); await dorme(1500);
});
