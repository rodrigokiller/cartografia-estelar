//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=280
/* AS CAMADAS AO VIVO, ligadas pelo mesmo clique do usuário e conferidas contra a fonte: os ladrilhos da Terra
   (o satélite do dia, o do passado e a reserva), os da Lua e de Marte, os tremores contra o próprio USGS, a
   aurora, os lançamentos, o censo dos exoplanetas e os satélites com o toque que não trava. */
const G = Math.PI/180, KM = ESCR_UA/149597870;
const clica = el=>{ if(el) el.dispatchEvent(new MouseEvent('click', {bubbles:true})); return !!el; };
const linha = at=>document.querySelector('.filtrow[' + at + ']');
const pele = id=>ACT.peles.find(x=>x.id === id);
const centro = id=>{ const p = pele(id); return p ? p.mesh.getWorldPosition(new THREE.Vector3()) : acharPick(id).getWorldPosition(new THREE.Vector3()); };
const raioDe = id=>{ const p = pele(id); return p ? p.mesh.geometry.parameters.radius : (acharPick(id).userData.r || 0.00064); };
/* a câmera a n raios do centro, do lado do dia (entre o corpo e o Sol) */
const chega = async (id, raios)=>{
  if(!(ST.mapCard && ST.mapCard.id === id)) aproximarNoMapa(id);
  await ate(()=>!CAMTW, 9000); await dorme(250);
  const c = centro(id), d = c.clone().multiplyScalar(-1).normalize();
  CAMTW = null; ZOOM = null; CAM.yaw = Math.atan2(d.x, d.z); CAM.pitch = Math.asin(Math.max(-1, Math.min(1, d.y))); CAM.dist = raioDe(id)*raios;
  await dorme(500);
};
const fontes = ()=>{ const o = {}; for(const [k, v] of LADR.cache){ if(v.tex && k.indexOf(LADR.data + '/') === 0) o[v.de] = (o[v.de] || 0) + 1; } return o; };
const vivos = f=>Object.keys(f).filter(k=>/^VIIRS_NOAA2[01]/.test(k)).reduce((s, k)=>s + f[k], 0);   /* r328 · conta também os da véspera (VIIRS_NOAA20@data) */
const txt = o=>Object.keys(o).map(k=>k + ' ' + o[k]).join(' · ') || 'nenhum ladrilho';
const ent = ()=>{ const c = currentEntity(); return (c && c.b) || c || {}; };
const tela = p=>{ const q = p.clone().project(camera); return [(q.x + 1)/2*CRECT.width + CRECT.left, (1 - q.y)/2*CRECT.height + CRECT.top]; };
/* a câmera na vertical de um ponto da pele da Terra, a n raios do centro, com a Terra travada */
const sobre = async (obj, raios)=>{ const c = centro('terra'), d = obj.getWorldPosition(new THREE.Vector3()).sub(c).normalize(); ST.mapCard = {type:'body', id:'terra', act:'focus', t:performance.now()}; CAMTW = null; ZOOM = null; CAM.pivot.copy(c); CAM.yaw = Math.atan2(d.x, d.z); CAM.pitch = Math.asin(Math.max(-1, Math.min(1, d.y))); CAM.dist = raioDe('terra')*raios; await dorme(700); };
const relogio = async ms=>{ SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = ms; await dorme(300); };
ok('geral', 'a cena é o mapa 1:1 do Sol com a Terra, a Lua e Marte prontos para o tapete', ACT.kind === 'system' && !!ACT.escr && ['terra', 'lua', 'marte'].every(pele), ACT.peles.map(x=>x.id).join(','));
const T0 = Date.now();

/* 1 · os ladrilhos da Terra */
await tenta('r295', 'ladrilhos da Terra', async ()=>{
  if(!LADR.on) clica(linha('data-ladrilhos'));
  ok('r295', 'o interruptor TERRA EM LADRILHOS liga pela linha das configurações', LADR.on && /LIGADO|ON/.test(linha('data-ladrilhos').textContent), linha('data-ladrilhos').textContent.trim().slice(0, 80));
  await relogio(T0);
  await chega('terra', 1.5);
  await ate(()=>LADR.grupo && LADR.grupo.children.length >= 4, 30000); await dorme(2500);
  const ontem = new Date(Math.floor(Date.now()/86400000)*86400000 - 1).toISOString().slice(0, 10);
  const f = fontes(), nVivo = vivos(f);
  ok('r295', 'a pele da Terra vira o tapete de ladrilhos ao chegar perto', LADR.corpo === 'terra' && LADR.grupo && LADR.grupo.children.length >= 4, (LADR.grupo ? LADR.grupo.children.length : 0) + ' pedaços no nível ' + LADR.nivel);
  ok('r325', 'o dia pedido é o de ontem em UTC (' + ontem + ')', LADR.data === ontem, LADR.data);
  ok('r325', 'a foto de ontem vem dos satélites que estão no ar (NOAA-20 ou NOAA-21), não do mosaico fixo de 2004', nVivo >= 3 && nVivo >= (f.fixo || 0), txt(f));
  /* só os ladrilhos dos satélites podem vir pretos ou com buraco; o mosaico fixo é mar escuro de verdade (a régua antiga
     contava o Pacífico do Blue Marble como preto: pego em 27 DEZ às 00h20 UTC, com a foto de ontem ainda incompleta) */
  { let pretos = 0, n = 0; for(const [k, v] of LADR.cache){ if(v.tex && k.indexOf(LADR.data + '/') === 0){ n++; if(v.de !== 'fixo' && ladrVazio(v.tex.image)) pretos++; } }
    ok('r295', 'nenhum ladrilho preto ou com buraco fica na tela', pretos === 0 && n > 0, pretos + ' ruins de ' + n); }
  { const vesp = Object.keys(f).filter(k=>k.indexOf('@') > 0), nV = vesp.reduce((s, k)=>s + f[k], 0);
    ok('r328', 'o que falta na foto de ontem vem da de anteontem antes do mosaico fixo de 2004', ladrVespera(LADR.data) === new Date(Date.parse(LADR.data + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10) && ladrVespera('2024-06-01') === null && vesp.every(k=>k.split('@')[1] === ladrVespera(LADR.data)), nV ? nV + ' ladrilhos da véspera (' + vesp.join(', ') + ')' : 'a foto de ontem está inteira nesta região: nenhum ladrilho da véspera foi preciso'); }
  ok('r295', 'a câmera olha o lado do dia e o ponto embaixo dela é conhecido', LADR.sub && isFinite(LADR.sub.lat) && Math.abs(LADR.sub.lat) <= 30, LADR.sub ? 'lat ' + LADR.sub.lat.toFixed(1) + ' lon ' + LADR.sub.lon.toFixed(1) + ' · altitude ' + Math.round(LADR.sub.alt/KM) + ' km' : 'sem ponto');
  await chega('terra', 1.06); await ate(()=>LADR.nivel >= 5 && LADR.grupo.children.length >= 4, 25000);
  ok('r295', 'descendo a 400 km do chão o nível dos ladrilhos sobe', LADR.nivel >= 5, 'nível ' + LADR.nivel + ' · ' + LADR.grupo.children.length + ' pedaços · altitude ' + Math.round(LADR.sub.alt/KM) + ' km');
  ok('r295', 'o plano de corte da câmera desce para não atravessar o chão', camera.near < 2e-5, 'near ' + camera.near.toExponential(1));
  /* um dia de 2024: o Suomi NPP ainda voava */
  await chega('terra', 1.5); await relogio(Date.UTC(2024, 5, 15, 15));
  await ate(()=>LADR.data === '2024-06-15' && LADR.grupo.children.length >= 4, 30000); await dorme(1500);
  { const f2 = fontes(); ok('r325', 'num dia de 2024 a foto é a do Suomi NPP daquele dia', LADR.data === '2024-06-15' && (f2.VIIRS_SNPP || 0) >= 3, LADR.data + ' · ' + txt(f2)); }
  /* o futuro: não existe foto, vale o Blue Marble */
  await relogio(T0 + 40*86400000);
  await ate(()=>LADR.data === 'bm' && LADR.grupo.children.length >= 4, 30000); await dorme(800);
  { const f3 = fontes(); ok('r295', 'numa data do futuro entra o Blue Marble fixo', LADR.data === 'bm' && (f3.fixo || 0) >= 3, LADR.data + ' · ' + txt(f3)); }
  await relogio(T0);
});

/* 2 · a Lua e Marte em ladrilhos (NASA Trek) */
for(const [id, nome, nmin] of [['lua', 'Lua', 3], ['marte', 'Marte', 3]]){
  await tenta('r301', 'ladrilhos de ' + nome, async ()=>{
    await chega(id, 1.6);
    await ate(()=>LADR.corpo === id && LADR.grupo && LADR.grupo.children.length >= nmin, 30000); await dorme(600);
    ok('r301', 'chegando perto de ' + nome + ' entra o mosaico do NASA Trek', LADR.corpo === id && LADR.grupo && LADR.grupo.children.length >= nmin, (LADR.grupo ? LADR.grupo.children.length : 0) + ' pedaços no nível ' + LADR.nivel);
  });
}
await tenta('r299', 'ladrilhos desligando', async ()=>{
  irAoCorpo('terra'); await ate(()=>!CAMTW, 9000); await dorme(600);
  clica(linha('data-ladrilhos')); await dorme(300);
  ok('r299', 'desligar os ladrilhos tira o tapete e solta as texturas', !LADR.on && !LADR.grupo && LADR.cache.size === 0, 'cache ' + LADR.cache.size);
  /* r334 · o ladrilho que ainda estava a caminho chega depois do desligar: tem que ser descartado na chegada, sem mexer no contador */
  await dorme(2500);
  ok('r334', 'ladrilho que chega depois do desligar é descartado (cache vazio, nenhum pedido contado)', LADR.cache.size === 0 && LADR.emVoo === 0, 'cache ' + LADR.cache.size + ' · em voo ' + LADR.emVoo);
});

/* 3 · os terremotos, contra o próprio USGS */
await tenta('r262', 'terremotos', async ()=>{
  if(!SISM.on) clica(linha('data-sismos'));
  await ate(()=>SISM.pronto && SISM.grupo, 20000);
  ok('r262', 'a camada TERREMOTOS liga e desenha um ponto por tremor', SISM.pronto && SISM.lista.length > 0 && SISM.picks.length === SISM.lista.length, SISM.lista.length + ' tremores · ' + SISM.picks.length + ' pontos');
  let ref = null; try{ ref = await (await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson')).json(); }catch(e){}
  if(ref){
    const fs = ref.features, maior = fs.reduce((a, b)=>(b.properties.mag > a.properties.mag ? b : a), fs[0]);
    const meu = SISM.lista.reduce((a, b)=>(b.mag > a.mag ? b : a), SISM.lista[0]);
    ok('r262', 'a lista bate com a do USGS agora (' + fs.length + ' tremores, o maior M ' + maior.properties.mag.toFixed(1) + ')', Math.abs(fs.length - SISM.lista.length) <= 3 && Math.abs(meu.mag - maior.properties.mag) < 0.05, 'no app ' + SISM.lista.length + ' · o maior M ' + meu.mag.toFixed(1) + ' · ' + meu.lugar);
    const pk = SISM.picks[SISM.lista.indexOf(meu)], p = pk.position, r = p.length();
    const la = Math.asin(p.y/r)/G, lo = Math.atan2(-p.z, p.x)/G;
    ok('r262', 'o maior tremor está desenhado na latitude e longitude do catálogo', Math.abs(la - meu.lat) < 0.05 && Math.abs(((lo - meu.lon + 540) % 360) - 180) < 0.05 && Math.abs(r/KM - 6371*1.003) < 5, 'lat ' + la.toFixed(2) + ' lon ' + lo.toFixed(2) + ' · ' + Math.round(r/KM) + ' km do centro');
    ACTION('sismo', meu.i); await dorme(500);
    const pn = document.getElementById('panel').textContent;
    ok('r262', 'tocar num tremor abre a ficha dele', ST.mapCard && ST.mapCard.type === 'sismo' && /MAGNITUDE/.test(pn) && /PROFUNDIDADE/.test(pn), ent().name);
    ok('r276', 'com a ficha do tremor aberta a câmera continua presa na Terra', CAM.pivot.distanceTo(centro('terra')) < raioDe('terra')*0.05, (CAM.pivot.distanceTo(centro('terra'))/KM).toFixed(0) + ' km');
    fecharFicha(); await dorme(300);
    ok('r277', 'fechar a ficha do tremor devolve a Terra', ST.mapCard && ST.mapCard.id === 'terra', ST.mapCard ? ST.mapCard.type + ':' + ST.mapCard.id : 'sem ficha');
  } else R.notas.push('o USGS não respondeu à sonda: a comparação da lista ficou de fora');
  /* r328 · o ponto do tremor é tocável de verdade, e não cresce para sempre no zoom out */
  { const pk = SISM.picks[0], v3 = ()=>new THREE.Vector3(), RT = raioDe('terra');
    await sobre(pk, 7.5);
    { const t = tela(pk.getWorldPosition(v3())), h = rayHit(t[0], t[1]); ok('r328', 'tocar em cima de um tremor (a Terra a 7,5 raios) devolve o tremor, não a Terra', !!h && h.act === 'sismo', h ? h.act + ':' + h.id : 'nada'); }
    await sobre(pk, 400);
    { const fr = SISM.picks.map(o=>o.geometry.parameters.radius*o.getWorldScale(v3()).x/RT), mx = Math.max.apply(null, fr), fis = Math.max.apply(null, SISM.picks.map(o=>o.geometry.parameters.radius/RT));
      const t = tela(pk.getWorldPosition(v3())), h = rayHit(t[0], t[1]);
      ok('r328', 'no zoom out os pontos dos tremores param de crescer: no máximo um décimo do raio da Terra (ou o tamanho real, se for maior)', mx <= Math.max(0.1, fis) + 1e-6, 'o maior com ' + (mx*100).toFixed(1) + ' por cento do raio da Terra a 400 raios de distância');
      ok('r328', 'com a Terra pequena na tela, tocar nela abre a Terra', !!h && h.act === 'focus' && h.id === 'terra', h ? h.act + ':' + h.id : 'nada'); }
    await chega('terra', 5); }
  clica(linha('data-sismos')); await dorme(250);
  ok('r290', 'desligar os terremotos devolve os alvos de clique', !SISM.grupo && !ACT.pickables.some(o=>o.userData && o.userData.act === 'sismo'));
});

/* 4 · a aurora */
await tenta('r304', 'aurora', async ()=>{
  if(!AUR.on) clica(linha('data-aurora'));
  await ate(()=>AUR.pronto && AUR.malha, 25000);
  const mesh = satVivoTerra();
  ok('r304', 'a camada AURORA liga, baixa a grade do NOAA e veste a Terra', AUR.pronto && !!AUR.tex && AUR.malha && AUR.malha.parent === mesh, 'Kp ' + (AUR.kpEst !== null ? AUR.kpEst : AUR.kp) + ' · previsão de ' + AUR.obs);
  { const kp = AUR.kpEst !== null ? AUR.kpEst : AUR.kp; ok('r304', 'o Kp de agora veio e está entre 0 e 9', isFinite(kp) && kp >= 0 && kp <= 9, aurLinha()); }
  { const idade = (Date.now() - Date.parse(String(AUR.obs).replace(' ', 'T') + (/Z$/.test(AUR.obs) ? '' : 'Z')))/60000;
    ok('r304', 'a grade da aurora é de agora (menos de 90 minutos)', isFinite(idade) && idade < 90 && idade > -10, isFinite(idade) ? Math.round(idade) + ' min' : 'data ' + AUR.obs); }
  { const cv = AUR.tex.image, g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data; let ac = 0, fora = 0;
    for(let y = 0; y < cv.height; y++) for(let x = 0; x < cv.width; x++){ if(d[(y*cv.width + x)*4 + 3] > 40){ ac++; const lat = 90 - y*180/(cv.height - 1); if(Math.abs(lat) < 40) fora++; } }
    ok('r304', 'o oval aceso fica nas latitudes altas, não nos trópicos', ac > 200 && fora < ac*0.02, ac + ' pontos acesos · ' + fora + ' abaixo de 40 graus'); }
  await chega('terra', 3); await dorme(700);
  ok('r304', 'de perto a casca da aurora acende', AUR.op.value > 0.2, 'opacidade ' + AUR.op.value.toFixed(2));
  clica(linha('data-aurora')); await dorme(250);
  ok('r304', 'desligar a aurora tira a casca', !AUR.malha);
});

/* 5 · os lançamentos */
await tenta('r306', 'lançamentos', async ()=>{
  if(!LANC.on) clica(linha('data-lanc'));
  await ate(()=>(LANC.pronto && LANC.grupo) || LANC.erro, 25000);
  if(LANC.erro && !LANC.pronto){ R.notas.push('a Launch Library não respondeu (limite de 15 pedidos por hora para anônimos): ' + (LANC.erro.message || LANC.erro)); clica(linha('data-lanc')); return; }
  const fut = LANC.montados || [], prox = lancProximo(fut);
  ok('r306', 'a camada LANÇAMENTOS liga e põe um cone em cada base', LANC.lista.length >= 5 && LANC.picks.length === fut.length && fut.length > 0, LANC.lista.length + ' lançamentos · ' + LANC.picks.length + ' cones');
  ok('r325', 'o próximo lançamento ainda não subiu (ou subiu há menos de 20 minutos) e tem foguete, base e coordenadas', prox && prox.net > Date.now() - 1200000 && prox.net < Date.now() + 60*86400000 && !!prox.foguete && isFinite(prox.lat) && isFinite(prox.lon), prox ? prox.foguete + ' · ' + new Date(prox.net).toISOString().slice(0, 16) + ' UTC · ' + lancContagem(prox.net) : '');
  /* T- antes da decolagem; T+ só nos 20 minutos de folga em que o rótulo segura o foguete que acabou de subir (pego ao vivo em 26 DEZ 2026, com um Falcon 9 a T+2 min) */
  ok('r325', 'o rótulo na Terra é o desse próximo, com a contagem regressiva', LANC.lbl && LANC.lblId === prox.i && LANC.lbl.el.textContent.indexOf(prox.foguete.toUpperCase()) === 0 && (/T-/.test(LANC.lbl.el.textContent) ? prox.net > Date.now() - 60000 : /T\+/.test(LANC.lbl.el.textContent) && prox.net < Date.now() + 60000), LANC.lbl ? LANC.lbl.el.textContent : 'sem rótulo');
  ACTION('lanc', prox.i); await dorme(500);
  const bts = [...document.querySelectorAll('#panel [data-acao]')];
  ok('r306', 'a ficha do lançamento abre com IR AO T-0 e VER A BASE', ST.mapCard && ST.mapCard.type === 'lanc' && bts.length === 2, bts.map(b=>b.textContent.trim()).join(' | '));
  clica(bts[1]); await dorme(500);
  { const anc = LANC.picks[fut.indexOf(prox)], c = centro('terra'), d = anc.getWorldPosition(new THREE.Vector3()).sub(c).normalize(), v = camera.position.clone().sub(c).normalize();
    ok('r306', 'VER A BASE põe a câmera em cima da plataforma', Math.acos(Math.min(1, d.dot(v)))/G < 1.5, (Math.acos(Math.min(1, d.dot(v)))/G).toFixed(2) + ' graus da vertical da base'); }
  ok('r328', 'VER A BASE chega perto: a Terra enche a tela', CAM.dist < raioDe('terra')*2.5, 'câmera a ' + (CAM.dist/raioDe('terra')).toFixed(2) + ' raio do centro da Terra');
  { const anc = LANC.picks[fut.indexOf(prox)], t = tela(anc.getWorldPosition(new THREE.Vector3())), h = rayHit(t[0], t[1]), fr = anc.geometry.parameters.radius*anc.getWorldScale(new THREE.Vector3()).x/raioDe('terra');
    ok('r328', 'tocar no cone da base devolve o lançamento, e o cone tem tamanho fixo na pele da Terra', !!h && h.act === 'lanc' && fr < 0.08, (h ? h.act + ':' + h.id : 'nada') + ' · raio do cone ' + (fr*100).toFixed(1) + ' por cento do raio da Terra'); }
  clica(bts[0]); await dorme(400);
  ok('r306', 'IR AO T-0 leva o relógio a 30 segundos do lançamento', Math.abs(SIMT.data - (prox.net - 30000)) < 4000, new Date(SIMT.data).toISOString());
  fecharFicha(); await relogio(T0); SIMT.pausado = false; SIMT.vel = 'real';
  clica(linha('data-lanc')); await dorme(250);
  ok('r306', 'desligar os lançamentos tira os cones e os alvos', !LANC.grupo && !ACT.pickables.some(o=>o.userData && o.userData.act === 'lanc'));
});

/* 6 · os satélites: o toque que não trava e o ENTRAR que trava */
await tenta('r283', 'satélites', async ()=>{
  FILTROBJ.satelite = true; filtSync(); aplicaObjetos(); applySel();
  await ate(()=>SATV.pronto && SATV.pontos && SATV.sats.length > 100, 30000);
  ok('r264', 'ligar SATÉLITES no filtro traz os satélites de verdade', SATV.pronto && SATV.sats.length >= 250, SATV.sats.length + ' satélites · fonte ' + (SATV.fonte || (SATV.snapshot ? 'fotografia' : 'CelesTrak')));
  await chega('terra', 5); await dorme(2500);
  const k = SATV.sats.findIndex(s=>/^GPS/.test(s.nome) && s.on !== false);
  ok('r264', 'há um GPS na lista para o teste', k >= 0, k >= 0 ? SATV.sats[k].nome : '');
  ACTION('satlive', k); await dorme(700);
  const dT = CAM.pivot.distanceTo(centro('terra'));
  ok('r283', 'tocar num satélite perto da Terra só abre a ficha: a câmera fica na Terra', ST.mapCard && ST.mapCard.type === 'satlive' && !ST.mapCard.entrou && dT < raioDe('terra')*0.05, 'pivô a ' + Math.round(dT/KM) + ' km do centro da Terra');
  { const e = ent(), q = (e.quick || []).map(x=>x[0]).join(' · '); ok('r277', 'a ficha do satélite tem altitude, período, inclinação e operador', /ALTITUDE/.test(q) && /PER[IÍ]ODO/.test(q) && /INCLINA/.test(q) && /OPERADOR/.test(q), e.name + ' · ' + q); }
  { const el = document.getElementById('liveinfo'); await ate(()=>el && /km/.test(el.textContent), 4000); ok('r264', 'a linha AGORA do satélite dá latitude, longitude, altitude e velocidade', !!el && /km/.test(el.textContent) && /km\/s/.test(el.textContent), el ? el.textContent.slice(0, 110) : 'sem linha'); }
  satVivoIr(k); await ate(()=>!CAMTW, 9000); await dorme(700);
  { const a = SATV.focoAnc.getWorldPosition(new THREE.Vector3()), dS = CAM.pivot.distanceTo(a);
    ok('r283', 'ENTRAR trava a câmera no satélite', ST.mapCard && ST.mapCard.entrou && dS < raioDe('terra')*0.02, 'pivô a ' + Math.round(dS/KM) + ' km do satélite · câmera a ' + Math.round(CAM.dist/KM) + ' km'); }
  fecharFicha(); await dorme(400);
  ok('r277', 'fechar a ficha do satélite devolve a Terra', ST.mapCard && ST.mapCard.id === 'terra', ST.mapCard ? ST.mapCard.type + ':' + ST.mapCard.id : 'sem ficha');
  await chega('terra', 4); await dorme(1800);
  { const vis = (SATV.pool || []).filter(q=>!q.L.off && q.P.sat); ok('r272', 'perto da Terra os satélites do centro da tela ganham nome (de 1 a 5)', vis.length >= 1 && vis.length <= 5, vis.length + ' nomes: ' + vis.map(q=>q.P.sat.nome).join(', ')); }
  CAMTW = null; ZOOM = null; CAM.dist = 0.3; await dorme(1500);
  { let n = 0; for(const s of SATV.sats) if(satVivoAlfa(s) > 0.5) n++; ok('r280', 'a 3 milhões de km quase todos os satélites desbotaram (ficam só os de órbita muito alta)', n < 20, n + ' visíveis de ' + SATV.sats.length); }
  FILTROBJ.satelite = false; filtSync(); aplicaObjetos(); applySel(); await dorme(700);
  ok('r290', 'desligar os satélites desmonta a nuvem', !SATV.pontos || !SATV.pontos.parent);
  /* r326 · a carga guardada: dentro de 2 h o app não volta ao CelesTrak (que bloqueia quem baixa demais) */
  { const daRede = SATV.fonte === 'CELESTRAK', gd = satVivoGuardado();
    if(daRede) ok('r326', 'a carga do CelesTrak fica guardada no navegador', !!gd && gd.fresco, gd ? 'guardada há ' + Math.round((Date.now() - gd.t)/1000) + ' s' : 'nada guardado');
    else R.notas.push('satélites: a sonda rodou com a ' + SATV.fonte + ' (o CelesTrak recusou ou as ferramentas estão na espera de 2 h)');
    const base = (gd && gd.g) || (typeof TLE_SNAPSHOT !== 'undefined' ? TLE_SNAPSHOT.grupos : null), f0 = window.fetch; let pedidos = 0;
    if(base){
      window.fetch = function(u){ if(/celestrak/.test(String((u && u.url) || u))) pedidos++; return f0.apply(this, arguments); };
      try{
        store.set('carto:tle', JSON.stringify({t:Date.now() - 3600000, g:base}));
        SATV.pronto = false; await satVivoCarrega();
        ok('r326', 'com a carga guardada há 1 hora, abrir os satélites de novo não pede nada ao CelesTrak', pedidos === 0 && SATV.pronto && SATV.fonte === 'CELESTRAK' && SATV.sats.length >= 250, pedidos + ' pedidos · ' + SATV.sats.length + ' satélites · ' + SATV.fonte);
        store.set('carto:tle', JSON.stringify({t:Date.now() - 3*3600000, g:base}));
        pedidos = 0; SATV.pronto = false; await satVivoCarrega();
        ok('r326', 'com a carga guardada há 3 horas, o app pede os seis grupos de novo', pedidos === 6 && SATV.pronto && SATV.sats.length >= 250, pedidos + ' pedidos · ' + SATV.sats.length + ' satélites · ' + SATV.fonte);
        store.set('carto:tle', JSON.stringify({t:Date.now() + 86400000, g:base}));
        ok('r326', 'carga com data no futuro ou incompleta não vale', satVivoGuardado() === null && (store.set('carto:tle', JSON.stringify({t:Date.now(), g:{stations:base.stations}})), satVivoGuardado() === null));
      } finally { window.fetch = f0; try{ localStorage.removeItem('carto:tle'); }catch(e){} }
    } }
});

/* 7 · o censo dos exoplanetas */
await tenta('r310', 'exoplanetas', async ()=>{
  fecharFicha(); voarNivel('sistema'); await ate(()=>!CAMTW, 9000);
  if(!EXO.on) clica(linha('data-exo'));
  await ate(()=>EXO.pronto, 20000);
  const D = EXO.dados, comPl = D.h.filter(x=>x[4] > 0).length;
  ok('r310', 'a camada EXOPLANETAS carrega o censo do NASA Exoplanet Archive', EXO.pronto && D.p.length > 6000 && comPl > 4500, D.p.length + ' planetas em ' + comPl + ' estrelas · censo de ' + (D.dia || '?'));
  { const soma = D.h.reduce((s, x)=>s + x[4], 0), orf = D.p.filter(q=>!D.h[q[0]]).length; ok('r325', 'a conta fecha: a soma dos planetas por estrela é o total, e nenhum planeta ficou sem estrela', soma === D.p.length && orf === 0, soma + ' somados · ' + orf + ' órfãos'); }
  CAMTW = null; ZOOM = null; CAM.dist = 300*LY_UA*ESCR_UA; await ate(()=>EXO.pts && EXO.pts.material.opacity > 0.4, 8000);
  ok('r310', 'a 300 anos-luz as estrelas com planeta acendem no céu', EXO.pts && EXO.pts.material.opacity > 0.4 && EXO.pts.userData.idx.length + EXO.ptsT.userData.idx.length === comPl, EXO.pts ? (EXO.pts.userData.idx.length + ' comuns + ' + EXO.ptsT.userData.idx.length + ' temperadas · opacidade ' + EXO.pts.material.opacity.toFixed(2)) : 'sem pontos');
  { const zero = D.h.map((x, i)=>x[4] ? -1 : i).filter(i=>i >= 0), des = new Set([...EXO.pts.userData.idx, ...EXO.ptsT.userData.idx]);
    ok('r325', 'estrela que perdeu o planeta no arquivo não é desenhada, mas guarda o número dela', zero.every(i=>!des.has(i)), zero.length + ' reservadas: ' + zero.map(i=>D.h[i][0]).join(', ')); }
  const iT = D.h.findIndex(x=>x[0] === 'TRAPPIST-1'), iK = D.h.findIndex(x=>x[0] === 'KOI-351'), i442 = D.h.findIndex(x=>x[0] === 'Kepler-442');
  ok('r325', 'os números antigos continuam com o mesmo dono (TRAPPIST-1 309, KOI-351 495, Kepler-442 4624)', iT === 309 && iK === 495 && i442 === 4624, iT + ' · ' + iK + ' · ' + i442);
  exoIr(iT); await dorme(600);
  { const e = ent(); ok('r310', 'a ficha da TRAPPIST-1 no censo tem 7 planetas e o ENTRAR do sistema do atlas', ST.mapCard && ST.mapCard.type === 'exo' && e._nav === 'trappist' && D.h[iT][4] === 7, e.name + ' · ' + e.kind + ' · entra em ' + e._nav); }
  { const alvo = ACT.ceuAlvos['exo_' + iT], d = alvo.length()/(LY_UA*ESCR_UA); perto('r310', 'a TRAPPIST-1 está a 40 anos-luz no céu do mapa', d, 40.7, 1.2, ' al'); }
  fecharFicha();
  const sid = exoSistema(iK);
  ok('r313', 'o sistema de Kepler-90 (KOI-351) é montado na hora com 8 planetas', sid === 'exo_495' && SYS[sid] && SYS[sid].bodies.filter(b=>b.id !== SYS[sid].star.id).length === 8, SYS[sid] ? SYS[sid].name + ' · ' + SYS[sid].bodies.map(b=>b.name).join(', ').slice(0, 120) : 'não montou');
  { const orb = SYS[sid].bodies.filter(b=>b.sys && b.id !== SYS[sid].star.id).map(b=>b.sys.orbit); ok('r313', 'as órbitas desenhadas crescem para fora, com pelo menos 2,2 unidades entre vizinhas', orb.every((o, i)=>i === 0 || o - orb[i - 1] >= 2.19), orb.map(o=>o.toFixed(1)).join(' ')); }
  { const s442 = exoSistema(i442), pl = SYS[s442].bodies.find(b=>b.id !== SYS[s442].star.id); ok('r313', 'Kepler-442 b nasce como mundo temperado com habitabilidade', !!pl && pl.hab > 0 && /temperad/i.test(pl.kind), pl ? pl.name + ' · ' + pl.kind + ' · hab ' + pl.hab : ''); }
  ok('r313', 'os sistemas do censo não mexem nos totais do atlas', atlasTotal() === Object.values(ALLBODIES).filter(b=>!b.exo).length, atlasTotal() + ' corpos · ' + sysTotal() + ' sistemas');
  clica(linha('data-exo')); await dorme(250);
  ok('r310', 'desligar a camada tira os pontos do céu', !EXO.on && !EXO.pts);
});
voarNivel('sistema'); await ate(()=>!CAMTW, 9000);
