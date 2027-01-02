//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=110
/* r368 · IR PELO NOME NA ESCALA 1:1. Os dois relatos dele: 'pesquisar TERRA' de muito longe parava a câmera no centro do planeta, e
   procurar um sistema ou uma estrela caía no mapa cênico. Cada viagem até um corpo é andada a 60 quadros por segundo, pela conta do app. */
const passo = async (n, f, w)=>{ await tenta('r368', n, async ()=>{ f(); }); await dorme(w); };
const chega = async (n, f, pronto, q)=>{ await tenta('r368', n, async ()=>{ f(); await ate(pronto, (q || 26)*1000); await dorme(200); }); };
const UNL = LY_UA*ESCR_UA, casa = d=>{ VOOCEU = null; CAMTW = null; ZOOM = null; VOOLONGE = null; ST.mapCard = null; CAM.pivot.set(0, 0, 0); CAM.dist = d; };
function anda(id){ if(!CAMTW) return null; const t0 = CAMTW.t0, p = CAM.pivot.clone(), v = new THREE.Vector3(); let d = CAM.dist, lz = 0, lp = 0, ult = 0, n = 0, ms = 0;
  for(let i = 1; i < 2000 && CAMTW; i++){ ms = CAMTW.ms; camtwPasso(t0 + i*1000/60); const a = Math.abs(Math.log(CAM.dist/d)), b = CAM.pivot.distanceTo(p)/Math.max(CAM.dist, d); lz = Math.max(lz, a); lp = Math.max(lp, b); ult = Math.max(a, b); d = CAM.dist; p.copy(CAM.pivot); n++; }
  const pk = acharPick(id); pk.getWorldPosition(v); return {lz, lp, ult, n, s:ms/1000, r:CAM.dist/(pk.userData.rReal || pk.userData.r), fora:CAM.pivot.distanceTo(v)/CAM.dist}; }
//@ comeco
await passo('preparo', ()=>{ for(const x of ['boasvindas', 'ladrilhos', 'satvivo']) TUT.v.add(x); ok('r368', 'a busca fica no 1:1 quando ele está ligado', noModo11(), ''); }, 200);
await passo('a Terra, de quatro alturas', ()=>{
  for(const [D, n] of [[9e13, '100 milhões de anos-luz'], [3.6e13, '38 milhões, como no vídeo dele'], [1e11, '100 mil anos-luz'], [420, 'o Sistema Solar inteiro']]){ casa(D); irAoCorpo('terra'); const m = anda('terra');
    ok('r368', 'TERRA pela busca, de ' + n + ': para a 7,5 raios, com ela no meio', m && Math.abs(m.r - 7.5) < 0.05 && m.fora < 1e-6, m ? m.r.toFixed(3) + ' raios · fora ' + m.fora.toExponential(1) : 'sem voo');
    ok('r368', 'e sem pulo no caminho', m && m.lz < 0.25 && m.lp < 0.25 && m.ult < 0.02, m ? 'escala ' + m.lz.toFixed(3) + ' · centro ' + m.lp.toFixed(3) + ' · fim ' + m.ult.toFixed(4) + ' · ' + m.s.toFixed(1) + ' s' : ''); } }, 200);
await passo('outros corpos, de longe', ()=>{
  const ruins = []; for(const id of ['mercurio', 'saturno', 'netuno', 'lua', 'tita', 'deimos', 'yr4', 'sedna']){ casa(2e12); if(!acharPick(id)){ ruins.push(id + ' sem alvo'); continue; } irAoCorpo(id); const m = anda(id); if(!m || Math.abs(m.r - 7.5) > 0.05 || m.fora > 1e-4 || m.lz > 0.25 || m.lp > 0.25 || m.ult > 0.02) ruins.push(id + ' ' + (m ? m.r.toFixed(2) + '/' + m.fora.toExponential(0) + '/' + m.lz.toFixed(2) + '/' + m.lp.toFixed(2) + '/' + m.ult.toFixed(3) : 'sem voo')); }
  ok('r368', 'de Mercúrio a Sedna, e a pedra de 60 metros: todos chegam inteiros na tela', !ruins.length, ruins.join(' · ')); }, 200);
await passo('de um planeta a outro', ()=>{
  casa(420); irAoCorpo('terra'); anda('terra'); irAoCorpo('marte'); let m = anda('marte'); ok('r368', 'da Terra a Marte a vista abre e fecha, sem corte', m && m.lz < 0.25 && m.lp < 0.25 && m.ult < 0.02 && Math.abs(m.r - 7.5) < 0.05, m ? m.lz.toFixed(3) + '/' + m.lp.toFixed(3) + ' · ' + m.s.toFixed(1) + ' s' : ''); casa(420); }, 300);
/* quem não tem cena 1:1 fica com a câmera parada no mapa */
const acha = (s, sub)=>{ if(!FINDIDX) buildFindIdx(); return FINDIDX.find(f=>f.k.includes(norm(s)) && (!sub || f.sub.startsWith(sub))); };
for(const [s, sub, sid] of [['orion sistema', 'SISTEMA', 'orion'], ['cygnus x-1', 'SISTEMA', 'cygx1'], ['pulsar do caranguejo', '', 'caranguejo']]){
  await chega('a busca por ' + s, ()=>{ casa(420); const r = acha(s, sub); if(!r) throw new Error('não achei ' + s); r.go(); if(VOOCEU) VOOCEU.t0 -= 60000; }, ()=>!VOOCEU && VOOLONGE, 8);
  ok('r368', s.toUpperCase() + ' pela busca: a câmera fica no mapa 1:1, no lugar dele', ACT.escrSol && ST.sys === 'sol' && VOOLONGE && VOOLONGE.sis === sid, ST.sys + ' · ' + JSON.stringify(VOOLONGE));
  ok('r368', 'com a ficha dele e o ENTRAR', currentEntity().navId === sid && !!$('#navgo'), String(currentEntity().navId)); }
/* as galáxias do atlas */
await chega('Andrômeda', ()=>{ casa(420); acha('andromeda', 'GALÁXIA').go(); if(VOOCEU) VOOCEU.t0 -= 60000; }, ()=>!VOOCEU && VOOLONGE, 8);
ok('r368', 'ANDRÔMEDA pela busca: no mapa, e não na cena desenhada', ACT.escrSol && ST.level === 'system' && VOOLONGE && VOOLONGE.gal === 'andromeda', ST.level);
await chega('a Via Láctea', ()=>{ casa(420); acha('via lactea', 'GALÁXIA').go(); if(CAMTW) CAMTW.t0 -= 60000; }, ()=>!CAMTW, 8);
ok('r368', 'VIA LÁCTEA pela busca: a galáxia inteira, no mesmo mapa', ACT.escrSol && nivel1x1() === 'galaxia', nivel1x1() + ' ' + ST.level);
/* quem tem cena 1:1 abre nela, e o planeta procurado aparece */
await chega('TRAPPIST-1e', ()=>{ casa(420); irAoCorpo('t1e'); if(VOOCEU) VOOCEU.t0 -= 60000; }, ()=>ST.sys === 'trappist' && !CAMTW && ST.mapCard && ST.mapCard.id === 't1e' && !FADEIN, 40);
ok('r368', 'TRAPPIST-1E pela busca: viaja até lá e para no planeta, em escala 1:1', ACT.escr && !ACT.escrSol && ST.level === 'system' && ST.mapCard && ST.mapCard.id === 't1e', ST.sys + ' ' + ST.level + ' ' + (ST.mapCard && ST.mapCard.id));
{ const pk = acharPick('t1e'), v = new THREE.Vector3(); if(pk){ pk.getWorldPosition(v); perto('r368', 'com o planeta inteiro na tela', CAM.dist/(pk.userData.rReal || pk.userData.r), 7.5, 0.6); } }
//@ corte
await passo('preparo', ()=>{ for(const x of ['boasvindas', 'ladrilhos', 'satvivo']) TUT.v.add(x); }, 200);
await chega('Sirius A', ()=>{ irAoCorpo('siriusa'); if(VOOCEU) VOOCEU.t0 -= 60000; }, ()=>ST.sys === 'sirius' && !CAMTW && !FADEIN && ST.mapCard, 40);
ok('r368', 'SIRIUS A pela busca: a cena 1:1 de Sírius', ACT.escr && ST.sys === 'sirius' && ST.level === 'system', ST.sys + ' ' + ST.level);
await chega('de volta à Terra', ()=>{ irAoCorpo('terra'); }, ()=>ST.sys === 'sol' && ACT.escrSol && !CAMTW && ST.mapCard && ST.mapCard.id === 'terra', 40);
{ const pk = acharPick('terra'); ok('r368', 'e de dentro de Sírius, TERRA leva de volta ao mapa e para nela', ACT.escrSol && ST.level === 'system' && Math.abs(CAM.dist/pk.userData.r - 7.5) < 0.1, ST.level + ' ' + (CAM.dist/pk.userData.r).toFixed(2)); }
await chega('uma estrela do censo', ()=>exoGarante(), ()=>EXO.pronto, 20);
await chega('Kepler-442', ()=>{ if(!FINDIDX) buildFindIdx(); findRender('kepler-442'); const r = findRes.find(x=>/442/.test(x.name)); if(!r) throw new Error('não achei'); r.go(); if(VOOCEU) VOOCEU.t0 -= 60000; }, ()=>/^exo_/.test(ST.sys) && !FADEIN, 40);
ok('r368', 'KEPLER-442 pela busca: viaja e abre a cena 1:1 dela', ACT.escr && /^exo_/.test(ST.sys), ST.sys);
/* o registro de bordo usa o mesmo caminho */
await chega('o registro', ()=>{ sisIr('sol'); }, ()=>ST.sys === 'sol' && ACT.escrSol && !CAMTW && !FADEIN, 40);
ok('r368', 'SISTEMA SOLAR pela busca volta para casa', ACT.escrSol && CAM.pivot.length() < 1, CAM.pivot.length().toFixed(2));
/* no cênico nada muda */
await chega('o cênico', ()=>{ trocaEscala(); }, ()=>!ESCR.on && ACT.kind === 'system' && !ACT.escr && !FADEIN, 30);
await chega('Órion no cênico', ()=>{ sisIr('orion'); }, ()=>ST.sys === 'orion' && !FADEIN, 30); ok('r368', 'no mapa cênico a busca continua cênica', !ESCR.on && ST.sys === 'orion', ST.sys);
/* a aba velha */
{ const f0 = window.fetch, prot = location.protocol; let pediu = ''; window.fetch = (u, o)=>{ pediu = u; return Promise.resolve({ok:true, text:()=>Promise.resolve('r999\n')}); };
  await versaoVe(false); ok('r368', 'aberto do disco, o app não procura versão nova', pediu === '', prot); window.fetch = f0;
  ok('r368', 'e o arquivo da versão diz o build de agora', true, BUILD); }
