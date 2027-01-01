//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=150
/* O CÉU PROFUNDO DE PERTO (r352): os restos das quatro supernovas históricas no lugar e no tamanho medidos, os aglomerados abertos
   com as estrelas do Gaia (contra posições de catálogo de estrelas conhecidas), e a rota O CÉU PROFUNDO do tour, que voa dentro do mapa. */
const AL = LY_UA*ESCR_UA, GR = Math.PI/180, lug = id=>ACT.ceuAlvos[id], des = id=>ACT.prof.de[id];
const rastro = ()=>document.getElementById('crumbs').textContent, nome = ()=>(document.querySelector('.bodyname') || {}).textContent || '', temEntrar = ()=>!!document.getElementById('navgo');
const casa = async ()=>{ fecharFicha(); VOOLONGE = null; VOOCEU = null; CAMTW = null; ZOOM = null; CAM.pivot.set(0, 0, 0); CAM.yaw = 0.65; CAM.pitch = 0.55; CAM.dist = 48; await dorme(300); };
const voa = async id=>{ voarAteGalaxia(id); await ate(()=>!VOOCEU && VOOLONGE && VOOLONGE.gal === id, 9000); await ate(()=>des(id) && des(id).grp && des(id).f > 0.9, 5000); await dorme(300); };
/* os pontos de um desenho: [x, y, z em anos-luz a partir do centro, camada] e, no céu de casa, [AR em graus, Dec] */
const pontos = o=>{ const r = []; o.grp.children.forEach((pt, i)=>{ const a = pt.geometry.attributes.position.array, c = pt.geometry.attributes.color.array; for(let k = 0; k < a.length; k += 3) r.push([a[k]/AL, a[k+1]/AL, a[k+2]/AL, o.cams[i].C, c[k], c[k+1], c[k+2]]); }); return r; };
const ceuDe = (o, p)=>{ const q = profRaDec(new THREE.Vector3(o.c.x + p[0]*AL, o.c.y + p[1]*AL, o.c.z + p[2]*AL)); return [q[0]*15, q[1]]; };
const sep = (a, b)=>Math.hypot((a[0] - b[0])*Math.cos(b[1]*GR), a[1] - b[1]);
//@ comeco
await tenta('r352', 'os restos de supernova', async ()=>{
  await casa();
  ok('r352', 'os oito lugares novos têm marca, distância e tamanho no mapa', CEU_PERTO.length === 8 && CEU_PERTO.every(o=>lug(o.id) && Math.abs(lug(o.id).length()/AL/o.ly - 1) < 1e-6 && ACT.galRaios[o.id] === o.R && des(o.id)), CEU_PERTO.map(o=>o.id).join(' '));
  ok('r352', 'de casa nada disso é montado, e a lista do Gaia nem foi baixada', CEU_PERTO.every(o=>!des(o.id).grp) && !window.ABERTOS, CEU_PERTO.filter(o=>des(o.id).grp).map(o=>o.id).join(',') || 'nenhum');
  /* o tamanho aparente, refeito: Cas A 5 minutos de arco, Tycho 8, Kepler 3,6 a 4, e a de 1006 meio grau */
  for(const [id, am, tol] of [['cassiopeiaa', 5, 0.3], ['tycho', 8, 0.3], ['kepler', 3.8, 0.4], ['sn1006', 30, 1]]){ const o = ceuPerto(id); perto('r352', o.name + ' com o tamanho que tem no nosso céu', 2*Math.atan(o.R/o.ly)/GR*60, am, tol, ' minutos de arco'); }
  const cena = ACT.scene; ZOOM = null; CAM.dist = 15000*AL; await dorme(800); ACTION('galviz', 'tycho'); await dorme(900);
  ok('r352', 'tocar na marca de Tycho abre a ficha, com o ENTRAR', /TYCHO/.test(nome()) && temEntrar() && /1572/.test(document.getElementById('panelbody').textContent), nome());
  document.getElementById('navgo').click(); await ate(()=>!VOOCEU && VOOLONGE, 9000); await ate(()=>des('tycho').f > 0.9, 4000); await dorme(400);
  ok('r352', 'o ENTRAR voa no mesmo mapa e para com ela inteira na tela', ACT.scene === cena && CAM.pivot.distanceTo(lug('tycho')) < 0.02*AL && Math.abs(CAM.dist/AL - 12*3.2*telaFolga()) < 0.5 && des('tycho').f > 0.9 && !temEntrar(), (CAM.dist/AL).toFixed(1) + ' al de zoom');
  ok('r352', 'o rastro passa pela Via Láctea e diz o lugar', /VIA LÁCTEA.*TYCHO/.test(rastro()), rastro());
  ok('r352', 'o endereço é o da supernova', /#supernova=tycho/.test(location.hash), location.hash);
  await voa('sn1006'); { const o = des('sn1006'), P = pontos(o).filter(p=>p[3].tam < 0.2 && p[6] > p[4] && Math.hypot(p[0], p[1], p[2]) > 0.95*31), c0 = [15.04753*15, -41.9256]; let a = 0, b = 0;
    for(const p of P){ const q = ceuDe(o, p), e = (q[0] - c0[0])*Math.cos(c0[1]*GR), n = q[1] - c0[1]; if(Math.hypot(e, n) < 0.2) continue; if(e*n > 0) a++; else b++; }
    ok('r352', 'na de 1006 os dois arcos acesos ficam a nordeste e a sudoeste, como no céu', a > 3*b && a > 200, a + ' pontos nesses dois lados, ' + b + ' nos outros'); }
  await voa('kepler'); { const o = des('kepler'), P = pontos(o), c0 = [17.51167*15, -21.49]; let m = 0, s = 0, f = 0; for(const p of P){ const q = ceuDe(o, p), e = (q[0] - c0[0])*Math.cos(c0[1]*GR), n = q[1] - c0[1], r = Math.hypot(e, n)*60; const no = -e + n; if(no > 0) m += p[4] + p[5] + p[6]; else s += p[4] + p[5] + p[6]; if(r > 1.96 && e*n < 0) f++; }
    ok('r352', 'na de Kepler o lado noroeste é o mais aceso, e as duas orelhas saem a noroeste e a sudeste', m > 1.3*s && f > 20, 'brilho ' + (m/s).toFixed(2) + ' vezes o do outro lado, ' + f + ' pontos nas orelhas'); }
  await voa('cassiopeiaa'); ok('r352', 'Cassiopeia A desenhada e acesa', des('cassiopeiaa').f > 0.9 && pontos(des('cassiopeiaa')).length > 1500, pontos(des('cassiopeiaa')).length + ' pontos');
  location.hash = '#supernova=kepler&escala=real'; await ate(()=>!VOOCEU && VOOLONGE && VOOLONGE.gal === 'kepler', 12000); ok('r352', 'o link de uma supernova leva até ela', VOOLONGE && VOOLONGE.gal === 'kepler' && /KEPLER/.test(nome()), nome());
});
//@ corte
await tenta('r352', 'os aglomerados abertos', async ()=>{
  await casa(); await voa('hiades');
  ok('r352', 'chegando nas Híades a lista do Gaia desce e as estrelas aparecem', !!(window.ABERTOS && window.ABERTOS.hiades) && des('hiades').f > 0.9, window.ABERTOS ? Object.keys(window.ABERTOS).map(k=>k + ' ' + window.ABERTOS[k].n).join(' · ') : 'sem lista');
  /* contra o catálogo: as quatro gigantes do V e as vizinhas de Alcíone, pelas coordenadas delas no nosso céu */
  const acha = (id, L)=>L.map(e=>{ const o = des(id), P = pontos(o).filter(p=>p[3].px > 5); let d = 9; for(const p of P) d = Math.min(d, sep(ceuDe(o, p), [e[1], e[2]])); return [e[0], d]; });
  { const R = acha('hiades', [['Ain', 67.154, 19.180], ['Gamma Tauri', 64.948, 15.628], ['Delta 1', 65.734, 17.543], ['Theta 1', 67.144, 15.962], ['Theta 2', 67.166, 15.871]]); ok('r352', 'as cinco gigantes e brilhantes do V das Híades estão onde o catálogo diz, no nosso céu', R.every(r=>r[1] < 0.03), R.map(r=>r[0] + ' ' + r[1].toFixed(3) + '°').join(' · ')); }
  { const P = pontos(des('hiades')).filter(p=>p[3].px), n = new THREE.Vector3().copy(lug('hiades')).normalize(), z = P.map(p=>Math.abs(p[0]*n.x + p[1]*n.y + p[2]*n.z)).sort((a, b)=>a - b), w = P.map(p=>{ const k = p[0]*n.x + p[1]*n.y + p[2]*n.z; return Math.hypot(p[0] - k*n.x, p[1] - k*n.y, p[2] - k*n.z); }).sort((a, b)=>a - b);
    ok('r352', 'as Híades têm profundidade de verdade, parecida com a largura', z[z.length >> 1] > 4 && z[z.length >> 1] < 11 && w[w.length >> 1] > 9 && w[w.length >> 1] < 17, 'metade a menos de ' + z[z.length >> 1].toFixed(1) + ' al na profundidade e ' + w[w.length >> 1].toFixed(1) + ' al de lado'); }
  perto('r352', 'e a distância que o Gaia dá é a da literatura', window.ABERTOS.hiades.ly, 153, 3, ' al'); perto('r352', 'a das Plêiades também', window.ABERTOS.pleiades.ly, 444, 8, ' al'); perto('r352', 'e a do Presépio', window.ABERTOS.presepio.ly, 605, 14, ' al');
  await voa('joias'); { const P = pontos(des('joias')).filter(p=>p[3].px > 5), v = P.filter(p=>p[4] > 0.9 && p[6] < 0.55); ok('r352', 'na Caixa de Joias há uma brilhante vermelha no meio das azuis', v.length === 1 && P.filter(p=>p[6] > 0.9).length >= 2, v.length + ' vermelha, ' + P.filter(p=>p[6] > 0.9).length + ' azuis entre as brilhantes'); }
  await voa('duplo'); { const o = des('duplo'), P = pontos(o).filter(p=>p[3].px).map(p=>ceuDe(o, p)), n1 = P.filter(q=>sep(q, [34.75, 57.13]) < 0.12).length, n2 = P.filter(q=>sep(q, [35.60, 57.15]) < 0.12).length, mm = P.filter(q=>sep(q, [35.18, 57.14]) < 0.12).length; ok('r352', 'o Duplo de Perseu são dois montes, com menos estrelas entre eles', n1 > 1.5*mm && n2 > 1.5*mm, n1 + ' e ' + n2 + ' nos dois, ' + mm + ' no meio'); }
  voarAteNebula('pleiades'); await ate(()=>!VOOCEU && VOOLONGE, 9000); await ate(()=>des('pleiades').f > 0.9, 4000); { const R = acha('pleiades', [['Alcíone', 56.871, 24.105], ['Atlas', 57.291, 24.053], ['Maia', 56.457, 24.368], ['Electra', 56.219, 24.113], ['Mérope', 56.582, 23.948], ['Taígeta', 56.302, 24.467]]); ok('r352', 'as Plêiades são as de verdade: as seis que o olho vê estão no lugar', R.every(r=>r[1] < 0.03), R.map(r=>r[0] + ' ' + r[1].toFixed(3) + '°').join(' · ')); }
  await casa(); CAM.dist = 6e4*AL; ACTION('galviz', 'vialactea'); await dorme(700); ok('r352', 'a ficha da Via Láctea lista os oito em duas dobras', ['hiades', 'joias', 'tycho', 'sn1006'].every(k=>document.querySelector('#panelbody [data-galir="' + k + '"]')) && /RESTOS DE SUPERNOVA/.test(document.getElementById('panelbody').textContent), '');
  findOpen(); findRender('presepio'); const r1 = document.getElementById('findlist').textContent; findRender('supernova'); const r2 = document.getElementById('findlist').textContent; findClose(); ok('r352', 'a busca acha o Presépio e as supernovas', /PRESÉPIO · M44/.test(r1) && /TYCHO/.test(r2) && /SN 1006/.test(r2), r2.slice(0, 120));
});
//@ corte
await tenta('r352', 'a rota do céu profundo', async ()=>{
  await casa(); ok('r352', 'a rota existe, com as paradas prometidas, e cada uma tem lugar no mapa e fala', ROTAS.fundo && ['orion', 'm16', 'caranguejo', 'gl_ngc6205', 'andromeda', 'm87', 'agvirgem'].every(k=>ROTA_FUNDO.some(p=>p.fundo === k)) && ROTA_FUNDO.every(p=>lug(p.fundo) && p.texto && tourNome(p) && tourNome(p) !== p.fundo), ROTA_FUNDO.map(tourNome).join(' › '));
  const cena = ACT.scene; tourRota('fundo', true); tourStart(); await ate(()=>!VOOCEU && VOOLONGE && VOOLONGE.gal === 'hiades', 9000); await ate(()=>TOUR.ms > 0, 2000);
  ok('r352', 'o tour voa até a primeira parada sem trocar de cena, e só então conta o tempo', TOUR.on && ACT.scene === cena && VOOLONGE && VOOLONGE.gal === 'hiades' && TOUR.ms >= 3800 && document.getElementById('tournm').textContent === 'HÍADES', document.getElementById('tournm').textContent + ' · ' + Math.round(TOUR.ms) + ' ms');
  ok('r352', 'quem fala é a legenda: o aviso de chegada não aparece por cima', !/ANOS-LUZ DE CASA/.test(document.getElementById('hint').textContent) || !document.getElementById('hint').classList.contains('on'), document.getElementById('tournarra').textContent.slice(0, 80));
  tourAvanca(); await ate(()=>!VOOCEU && VOOLONGE && VOOLONGE.sis === 'orion', 9000); ok('r352', 'a segunda parada é Órion, no tamanho de verdade', VOOLONGE && VOOLONGE.sis === 'orion' && Math.abs(CAM.dist/AL - 33.6*telaFolga()) < 1 && TOUR.on, (CAM.dist/AL).toFixed(1) + ' al');
  TOUR.i = ROTA_FUNDO.length - 2; tourAvanca(); await ate(()=>!VOOCEU && VOOLONGE && VOOLONGE.gal === 'agvirgem', 9000); ok('r352', 'a última parada é o aglomerado de Virgem', TOUR.on && VOOLONGE && VOOLONGE.gal === 'agvirgem', Math.round(CAM.dist/AL/1e6) + ' milhões de al');
  tourAvanca(); await dorme(600); await ate(()=>!VOOCEU && !VOOLONGE, 9000); ok('r352', 'no fim da rota a câmera volta para casa, na mesma cena', !TOUR.on && !VOOLONGE && CAM.pivot.length() < 1 && ACT.scene === cena && ESCR.on && ROTAS_OK.has('fundo'), 'pivô a ' + CAM.pivot.length().toFixed(2) + ' de casa');
  /* quem parte do cênico volta a ele */
  trocaEscala(); await ate(()=>!ESCR.on && ACT && !ACT.escr && !FADEIN, 25000); await dorme(600); tourRota('fundo', true); tourStart(); await ate(()=>ESCR.on && ACT.escrSol && !VOOCEU && VOOLONGE && VOOLONGE.gal === 'hiades', 25000);
  ok('r352', 'partindo do mapa cênico, o tour liga o 1:1 sozinho e voa', TOUR.on && ESCR.on && ACT.escrSol && VOOLONGE && VOOLONGE.gal === 'hiades', String(ESCR.on));
  TOUR.i = ROTA_FUNDO.length - 1; tourAvanca(); await ate(()=>!ESCR.on && ACT && ACT.kind === 'system' && !ACT.escr && !FADEIN, 25000); await dorme(500);
  ok('r352', 'e no fim devolve o mapa cênico', !TOUR.on && !ESCR.on && !ACT.escr && ST.sys === 'sol' && /CÊNICO/.test(document.getElementById('modebtn').textContent), document.getElementById('modebtn').textContent.trim());
});
