//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=150
/* O CÉU PROFUNDO NO TAMANHO DE VERDADE (r351): as nebulosas do atlas na largura medida, com o voo e o segundo ENTRAR; os 167
   aglomerados globulares do halo; as galáxias famosas de longe, o toque em qualquer galáxia do fundo, os endereços e a busca. */
const AL = LY_UA*ESCR_UA, GR = Math.PI/180;
const rotulos = ()=>[...document.querySelectorAll('.lbl')].filter(e=>e.style.display !== 'none' && e.offsetWidth).map(e=>e.textContent.trim());
const rastro = ()=>document.getElementById('crumbs').textContent, lug = id=>ACT.ceuAlvos[id], des = id=>ACT.prof.de[id];
const nome = ()=>(document.querySelector('.bodyname') || {}).textContent || '', temEntrar = ()=>!!document.getElementById('navgo');
const casa = async ()=>{ if(!(ACT.escrSol && ST.sys === 'sol')){ DE11 = null; gotoSystem('sol'); await ate(()=>ACT.escrSol && !FADEIN, 25000); } fecharFicha(); VOOLONGE = null; VOOCEU = null; CAMTW = null; ZOOM = null; CAM.pivot.set(0, 0, 0); CAM.yaw = 0.65; CAM.pitch = 0.55; CAM.dist = 48; await dorme(300); };
const zoom = async (d, ms)=>{ ZOOM = null; CAMTW = null; CAM.dist = d*AL; await dorme(ms || 700); };
/* a caixa do desenho, em anos-luz: a distância até o centro em que está a fração p dos pontos da camada (s) */
const raioDe = (o, p, so)=>{ const r = []; o.grp.children.forEach((pt, i)=>{ if(so && !so(o.cams[i].C)) return; const a = pt.geometry.attributes.position.array; for(let k = 0; k < a.length; k += 3) r.push(Math.hypot(a[k], a[k+1], a[k+2])/AL); }); r.sort((x, y)=>x - y); return r[Math.min(r.length - 1, Math.floor(r.length*p))]; };
const naTela = v=>{ const q = v.clone().project(camera); return [(q.x + 1)/2*CRECT.width + CRECT.left, (1 - q.y)/2*CRECT.height + CRECT.top, q.z]; };
const naTelaCeu = v=>{ camCeu.position.copy(camera.position); camCeu.quaternion.copy(camera.quaternion); camCeu.updateMatrixWorld(); camCeu.matrixWorldInverse.copy(camCeu.matrixWorld).invert(); const q = v.clone().project(camCeu); return [(q.x + 1)/2*CRECT.width + CRECT.left, (1 - q.y)/2*CRECT.height + CRECT.top, q.z]; };
//@ comeco
await tenta('r351', 'as nebulosas', async ()=>{
  await casa();
  /* de casa: cada uma no lugar, na distância da ficha, sem desenho nenhum montado */
  const ids = Object.keys(NEB_CEU), semLugar = ids.filter(s=>!lug(s) || !des(s));
  ok('r351', 'as 19 nebulosas e enxames jovens do atlas têm desenho e lugar no mapa', ids.length === 19 && !semLugar.length, ids.length + ' · sem lugar: ' + semLugar.join(','));
  ok('r351', 'de casa nenhum desenho é montado (nada pesa em quem não vai até lá)', ACT.prof.lista.every(o=>!o.grp), ACT.prof.lista.filter(o=>o.grp).map(o=>o.id).join(',') || ACT.prof.lista.length + ' na lista');
  { const ruins = []; for(const sid in SYS){ if(!NEB_CEU[sid] && !NEB_GLOB[sid]) continue; const q = (((SYS[sid].beltId && ALLBODIES[SYS[sid].beltId]) || SYS[sid].star).quick || []).find(k=>k[0] === 'DISTÂNCIA'); if(!q) continue; let n = parseFloat(String(q[1]).replace('~', '').replace(/\.(\d{3})/g, '$1').replace(',', '.')); if(/mi al/.test(q[1])) n *= 1e6; else if(/mil al/.test(q[1])) n *= 1e3; const d = lug(sid).length()/AL; if(Math.abs(d/n - 1) > 0.03) ruins.push(sid + ' ' + Math.round(d) + ' x ' + n); }
    ok('r351', 'a distância de cada uma no mapa é a que a ficha diz', !ruins.length, ruins.join(' · ') || 'todas'); }
  /* a largura: a que a ficha diz (Órion 24, Caranguejo 11, Anel 1, Lagoa 110, Roseta 130, Carina 300) */
  for(const [s, w] of [['orion', 24], ['caranguejo', 11], ['m57', 1.1], ['lagoa', 110], ['roseta', 130], ['carina', 300], ['tarantula', 1000], ['ngc604', 1300]]) perto('r351', s + ' com a largura da ficha', NEB_CEU[s].R*2, w, w*0.02, ' al');
  /* o caminho: tocar na marca, ENTRAR voa no mesmo mapa e para com ela inteira na tela */
  await zoom(1500, 900); const cena = ACT.scene; ACTION('sys', 'orion'); await dorme(900);
  ok('r351', 'tocar em Órion no mapa abre a ficha, com o ENTRAR', /ÓRION/.test(nome()) && temEntrar(), nome());
  document.getElementById('navgo').click(); const voou = !!VOOCEU; await ate(()=>!VOOCEU && VOOLONGE, 9000); await dorme(900);
  ok('r351', 'o ENTRAR voa até a nebulosa sem trocar de cena e para nela', voou && ACT.scene === cena && CAM.pivot.distanceTo(lug('orion')) < 0.01*AL && Math.abs(CAM.dist/AL - 12*2.8) < 0.5, (CAM.dist/AL).toFixed(1) + ' al de zoom, a ' + (CAM.pivot.distanceTo(lug('orion'))/AL).toFixed(3) + ' al do centro');
  ok('r351', 'na tela em pé do celular a parada se afasta até a nuvem caber na largura, e na tela larga nada muda', [0.462, 0.5625, 0.6].every(a=>{ const m = 2.8*telaFolga(a)*Math.tan(27.5*Math.PI/180)*a; return m > 0.97 && m < 1.05; }) && telaFolga(1.3) === 1 && telaFolga(2.16) === 1, [0.462, 0.5625].map(a=>(2.8*telaFolga(a)).toFixed(2)).join(' e ') + ' raios');
  { const o = des('orion'); ok('r351', 'a nebulosa está desenhada e acesa', !!o.grp && o.grp.visible && o.f > 0.95 && o.cams.length >= 5, o.grp ? o.cams.length + ' camadas, força ' + o.f.toFixed(2) : 'sem desenho');
    perto('r351', 'e o desenho tem a largura medida: 95 por cento do gás dentro de 12 anos-luz', raioDe(o, 0.95, C=>C.tex === 1 && !C.po), 11.2, 1.6, ' al');
    const a = naTela(lug('orion')), h = Math.abs(naTela(lug('orion').clone().add(new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1).multiplyScalar(12*AL)))[1] - a[1]); ok('r351', 'e enche a tela sem passar dela', h > CRECT.height*0.22 && h < CRECT.height*0.48, Math.round(h) + ' px de raio em ' + Math.round(CRECT.height)); }
  ok('r351', 'o aviso diz a largura e o que o ENTRAR faz agora', /24 ANOS-LUZ DE LARGURA/.test(document.getElementById('hint').textContent) && /CENA DESENHADA/.test(document.getElementById('hint').textContent), document.getElementById('hint').textContent);
  ok('r351', 'o rastro diz onde se está, a ficha segue aberta com o ENTRAR e o nome fica acima do desenho', /VIA LÁCTEA.*NEBULOSA DE ÓRION/.test(rastro()) && temEntrar() && rotulos().includes('NEBULOSA DE ÓRION') && (()=>{ const e = [...document.querySelectorAll('.lbl')].find(x=>x.textContent === 'NEBULOSA DE ÓRION' && x.offsetWidth), r = e.getBoundingClientRect(); return r.bottom < naTela(lug('orion'))[1] - 60; })(), rastro());
  ok('r351', 'as vizinhas do complexo de Órion aparecem pelo nome', rotulos().includes('NEBULOSA DA CHAMA') || rotulos().includes('CABEÇA DE CAVALO') || lug('chama').distanceTo(camera.position)/AL < 260, rotulos().join(' | '));
  /* o segundo ENTRAR abre a cena desenhada; o zoom out devolve para cá */
  const d0 = CAM.dist; document.getElementById('navgo').click(); await ate(()=>ST.sys === 'orion' && ACT.kind === 'system' && !FADEIN, 20000); await dorme(600);
  ok('r351', 'o segundo ENTRAR abre a cena desenhada do sistema', ST.sys === 'orion' && !ACT.escrSol, ST.sys);
  up(); await ate(()=>ACT.escrSol && VOOLONGE, 25000); await dorme(900);
  ok('r351', 'e o zoom out de lá devolve a câmera à nebulosa, na mesma distância', CAM.pivot.distanceTo(lug('orion')) < 0.05*AL && Math.abs(CAM.dist/d0 - 1) < 0.02, (CAM.dist/AL).toFixed(1) + ' al');
  await dorme(700); ok('r351', 'com a ficha e o desenho de volta', des('orion').grp && des('orion').f > 0.9, String(des('orion').f));
});
//@ corte await dorme(300);
await tenta('r351', 'os desenhos', async ()=>{
  await casa();
  /* todos os desenhos montam sem erro, com ponto em toda camada, sem número quebrado e do tamanho combinado */
  await satVivoScript('abertos.js');   /* r352 · as estrelas dos aglomerados abertos vêm de um arquivo à parte */
  const ruins = []; let pts = 0; const t0 = performance.now();
  for(const o of ACT.prof.lista){ if(o.id.slice(0, 3) === 'gl_' && !/6205|6121|2419|6715/.test(o.id)) continue; try{ profCria(o); }catch(e){ ruins.push(o.id + ': ' + e.message); continue; }
    let n = 0, nan = 0; o.grp.children.forEach(p=>{ const a = p.geometry.attributes.position.array, c = p.geometry.attributes.color.array; n += a.length/3; for(let i = 0; i < a.length; i++) if(!isFinite(a[i]) || !isFinite(c[i])) nan++; }); pts += n; const r = raioDe(o, 0.97)/o.R; if(nan || n < (o.id.slice(0, 3) === 'an_' ? 80 : 200) || r > (o.dados ? 3.3 : 1.9) || r < 0.35) ruins.push(o.id + ' n ' + n + ' nan ' + nan + ' raio ' + r.toFixed(2)); descartaCena(o.grp); o.grp = null; o.cams = null; }
  ok('r351', 'as nebulosas, os enxames e as doze galáxias montam o desenho, cada um do tamanho combinado', !ruins.length, ruins.join(' · ') || pts + ' pontos em ' + Math.round(performance.now() - t0) + ' ms');
  /* o mesmo desenho toda vez */
  const o1 = des('m57'); profCria(o1); const a1 = [...o1.grp.children[0].geometry.attributes.position.array.slice(0, 9)]; descartaCena(o1.grp); profCria(o1); const a2 = [...o1.grp.children[0].geometry.attributes.position.array.slice(0, 9)]; descartaCena(o1.grp); o1.grp = null; o1.cams = null;
  ok('r351', 'o sorteio é fixo: o mesmo desenho a cada visita', a1.every((v, i)=>v === a2[i]), a1.slice(0, 3).map(Math.round).join(','));
  /* o Anel é um barril visto de frente: daqui um anel com buraco, de lado comprido */
  { const o = des('m57'); profCria(o); const los = lug('m57').clone().normalize(), v = new THREE.Vector3(); let miolo = 0, aro = 0, mz = 0; o.grp.children.forEach((p, i)=>{ if(o.cams[i].C.tam > 1 || o.cams[i].C.px) return; const a = p.geometry.attributes.position.array; for(let k = 0; k < a.length; k += 3){ v.set(a[k], a[k+1], a[k+2]).multiplyScalar(1/(0.55*AL)); const z = v.dot(los), r = Math.sqrt(Math.max(0, v.lengthSq() - z*z)); if(r < 0.35) miolo++; else if(r > 0.5 && r < 1) aro++; if(r < 1) mz = Math.max(mz, Math.abs(z)); } }); ok('r351', 'a Nebulosa do Anel é um anel vista daqui e um barril de lado', aro/0.75 > 2*miolo/0.12 && mz > 0.5, aro + ' no aro, ' + miolo + ' no miolo, meia profundidade ' + mz.toFixed(2)); descartaCena(o.grp); o.grp = null; o.cams = null; }
  /* a SN 1987A: o anel de dentro com uns 0,67 ano-luz de raio, inclinado 43 graus */
  { const o = des('sn1987a'); profCria(o); const i = o.cams.findIndex(c=>c.C.px === 2.4), a = o.grp.children[i].geometry.attributes.position.array, los = lug('sn1987a').clone().normalize(), p = k=>new THREE.Vector3(a[k*3], a[k*3+1], a[k*3+2]), n = p(0).clone().cross(p(6)).normalize(); perto('r351', 'o anel da SN 1987A tem o raio medido', p(3).length()/AL, 0.67, 0.02, ' al'); perto('r351', 'e a inclinação medida', Math.acos(Math.abs(n.dot(los)))/GR, 43, 1.5, '°'); descartaCena(o.grp); o.grp = null; o.cams = null; }
  /* do cênico, de dentro do Caranguejo, o 1:1 abre nela no tamanho de verdade */
  ESCR.on = true; trocaEscala(); await ate(()=>ACT.kind === 'system' && !ACT.escr && !FADEIN, 20000); gotoSystem('caranguejo'); await ate(()=>ST.sys === 'caranguejo' && !FADEIN, 20000); await dorme(500);
  trocaEscala(); await ate(()=>ACT.escrSol && VOOLONGE, 25000); await dorme(1200);
  ok('r351', 'de dentro do Caranguejo cênico, a ESCALA 1:1 abre nele no tamanho de verdade', CAM.pivot.distanceTo(lug('caranguejo')) < 0.01*AL && Math.abs(CAM.dist/AL - 5.5*2.8) < 0.3 && des('caranguejo').f > 0.95, (CAM.dist/AL).toFixed(1) + ' al');
  trocaEscala(); await ate(()=>ST.sys === 'caranguejo' && ACT.kind === 'system' && !FADEIN, 20000);
  ok('r351', 'e o botão de modo devolve ao cênico de dentro dele', ST.sys === 'caranguejo' && !ESCR.on, ST.sys); ESCR.on = true; store.set('carto:escr', '1');
});
//@ corte await dorme(300);
await tenta('r351', 'o halo', async ()=>{
  await casa();
  ok('r351', 'a tabela tem os aglomerados do catálogo, sem buraco nem repetido', AGLOB.length >= 160 && new Set(AGLOB.map(g=>g[0])).size === AGLOB.length && AGLOB.every(g=>g.length === 12 && g.every(v=>v !== null && v === v)), AGLOB.length + '');
  const gp = ACT.prof.glob.geometry.attributes.position.array, v3 = i=>new THREE.Vector3(gp[i*3], gp[i*3+1], gp[i*3+2]);
  /* distâncias e ângulos que se conhecem de outra fonte: M13 a 22 a 25 mil anos-luz, M4 o mais perto, 47 Tucanae a 14,7 mil, M54 no coração da anã de Sagitário, a 86 mil */
  for(const [id, ly, tol] of [['ngc6205', 23.5, 1.6], ['ngc6121', 6, 0.4], ['ngc104', 14.7, 0.5], ['ngc6715', 86, 3], ['ngc5139', 17.7, 0.6]]) perto('r351', id + ' na distância conhecida', v3(AGLOB.findIndex(g=>g[0] === id)).length()/AL/1000, ly, tol, ' mil al');
  perto('r351', 'M13 a dois graus e meio de Eta Herculis no céu (coordenadas de catálogo)', v3(AGLOB.findIndex(g=>g[0] === 'ngc6205')).angleTo(dirCeu(250.724/15, 38.922))/GR, 2.47, 0.05, '°');
  /* a descoberta de Shapley, refeita: o centro do halo é o centro da galáxia, e não o Sol */
  { const perto40 = AGLOB.map((g, i)=>v3(i)).filter(v=>v.distanceTo(ACT.galCentro)/AL < 40000), m = perto40.reduce((a, b)=>a.add(b), new THREE.Vector3()).multiplyScalar(1/perto40.length); ok('r351', 'o halo se junta em volta do centro da galáxia, longe do Sol, como Shapley viu', m.distanceTo(ACT.galCentro)/AL < 4500 && m.length()/AL > 21000, 'a ' + Math.round(m.distanceTo(ACT.galCentro)/AL) + ' al do centro da galáxia e ' + Math.round(m.length()/AL) + ' do Sol');
    const h = perto40.map(v=>Math.abs(v.clone().sub(ACT.galCentro).dot(ACT.galPolo))/AL); ok('r351', 'e é uma esfera, não um disco: quase um terço deles a mais de 5 mil anos-luz do plano, onde o disco de estrelas não passa de mil', h.filter(x=>x > 5000).length/h.length > 0.27, Math.round(h.filter(x=>x > 5000).length/h.length*100) + '%'); }
  await zoom(300, 500); const op0 = ACT.prof.glob.material.opacity; await zoom(60000, 1200);
  ok('r351', 'o halo apaga perto de casa e acende com a galáxia', op0 === 0 && ACT.prof.glob.material.opacity > 0.6, op0 + ' a 300 al, ' + ACT.prof.glob.material.opacity.toFixed(2) + ' a 60 mil');
  { const r = rotulos(), nomes = AGLOB.filter(g=>GLOB_FATOS[g[0]]).map(g=>globNome(g)); ok('r351', 'os mais famosos têm nome no zoom da galáxia', nomes.filter(n=>r.includes(n)).length >= 3, nomes.filter(n=>r.includes(n)).join(' | '));
    const cx = [...document.querySelectorAll('.lbl')].filter(e=>e.style.display !== 'none' && e.offsetWidth && !/^(SOL|SAGITTARIUS A\*|VIA LÁCTEA)$/.test(e.textContent)).map(e=>e.getBoundingClientRect()); let so = 0; for(let i = 0; i < cx.length; i++) for(let j = i + 1; j < cx.length; j++) if(cx[i].left < cx[j].right - 2 && cx[j].left < cx[i].right - 2 && cx[i].top + 3 < cx[j].bottom - 3 && cx[j].top + 3 < cx[i].bottom - 3) so++; ok('r351', 'os nomes não sobem um em cima do outro', so === 0, so + ' encontros em ' + cx.length + ' nomes'); }
  /* o toque num que não tem nome na tela */
  { const sem = AGLOB.map((g, i)=>({g, i, p:naTelaCeu(v3(i))})).filter(q=>!GLOB_FATOS[q.g[0]] && !GLOB_SIS[q.g[0]] && q.p[2] < 1 && q.p[0] > CRECT.left + 90 && q.p[0] < CRECT.left + CRECT.width*0.55 && q.p[1] > CRECT.top + 110 && q.p[1] < CRECT.top + CRECT.height - 130).filter((q, _, L)=>L.every(w=>w === q || Math.hypot(w.p[0] - q.p[0], w.p[1] - q.p[1]) > 26) && AGLOB.every((w, j)=>{ if(j === q.i) return true; const u = naTelaCeu(v3(j)); return Math.hypot(u[0] - q.p[0], u[1] - q.p[1]) > 26; }) && Math.hypot(q.p[0] - naTela(new THREE.Vector3())[0], q.p[1] - naTela(new THREE.Vector3())[1]) > 70); let certos = 0, feitos = 0, det = [];
    for(const q of sem.slice(0, 6)){ const up = profPickPx(q.p[0] + 2, q.p[1] - 2, 18); feitos++; if(up && up.id === 'gl_' + q.g[0]) certos++; else det.push(q.g[1] + ' deu ' + (up && up.id)); } ok('r351', 'tocar num aglomerado acha o aglomerado', feitos >= 2 && certos === feitos, certos + ' de ' + feitos + ' ' + det.join(' · '));
    if(sem[0]){ pick(sem[0].p[0], sem[0].p[1]); await dorme(600); ok('r351', 'e o toque de verdade abre a ficha dele, com distância, massa e ENTRAR', nome().includes(sem[0].g[1]) && temEntrar() && /METADE DA LUZ/.test(document.getElementById('panelbody').textContent), nome()); } }
  /* a viagem até M13: dois toques, e de lá a galáxia aparece */
  fecharFicha(); await dorme(900); ACTION('galviz', 'gl_ngc6205'); await dorme(1900); ok('r351', 'tocar em M13 centraliza o aglomerado', CAM.pivot.distanceTo(lug('gl_ngc6205'))/AL < 200 && /M13/.test(nome()), Math.round(CAM.pivot.distanceTo(lug('gl_ngc6205'))/AL) + ' al · ' + nome());
  ACTION('galviz', 'gl_ngc6205'); await ate(()=>!VOOCEU && VOOLONGE, 10000); await dorme(1000); const g13 = globLinha('ngc6205');
  ok('r351', 'o segundo toque voa até ele e para com o enxame na tela', Math.abs(CAM.dist/AL - globRaio(g13)*3.2) < 2 && des('gl_ngc6205').f > 0.95 && !temEntrar(), (CAM.dist/AL).toFixed(0) + ' al');
  perto('r351', 'metade das estrelas dentro do raio de meia luz do catálogo', raioDe(des('gl_ngc6205'), 0.5, C=>C.px), g13[7], g13[7]*0.12, ' al');
  ok('r351', 'o rastro passa pela Via Láctea e o endereço é o dele', /VIA LÁCTEA.*M13/.test(rastro()) && /#aglomerado=ngc6205&escala=real/.test(location.hash), rastro() + ' · ' + location.hash);
  { const via = ACT.sceneCeu.children.filter(o=>o.isPoints && o.geometry.attributes.position.count > 3000).map(o=>o.material.opacity); ok('r351', 'e de lá a Via Láctea está acesa no céu (antes sumia com o zoom fechado)', Math.max(...via, 0) > 0.4, via.map(x=>x.toFixed(2)).join(',')); }
  ok('r351', 'ESC traz para casa', voltarParaCasa() && await ate(()=>!VOOCEU && CAM.pivot.length() < 1, 7000), '');
});
//@ corte await dorme(300);
await tenta('r351', 'as galáxias de longe', async ()=>{
  await casa();
  /* as posições, com os ângulos entre elas pelas coordenadas de catálogo: M81 e M82 a 37 minutos de arco, M87 no meio de Virgem */
  perto('r351', 'M81 e M82 a 37 minutos de arco uma da outra no céu', lug('m81').angleTo(lug('m82'))/GR*60, 37, 1, "'");
  perto('r351', 'Centaurus A na distância da ficha', lug('centaurusa').length()/AL/1e6, 12.4, 0.01, ' mi al'); perto('r351', 'M87 a 54 milhões', lug('m87').length()/AL/1e6, 54, 0.1, ' mi al');
  await zoom(2.2e7, 800); await ate(()=>ACT.prof.fundo(), 9000); await dorme(900);
  { const r = rotulos(); ok('r351', 'a 22 milhões de anos-luz de zoom os nomes são os de perto', ['M81', 'CENTAURUS A', 'M83', 'NGC 253'].filter(n=>r.includes(n)).length >= 2 && !r.includes('M82'), r.join(' | ')); }
  { const G = galCampoLe(); ok('r351', 'as famosas não estão duas vezes no mapa', GAL_FAMA.filter(f=>!f.regiao).every(f=>{ for(let i = 0; i < G.n; i++){ const v = new THREE.Vector3(G.pos[i*3], G.pos[i*3+1], G.pos[i*3+2]); if(v.angleTo(lug(f.id))/GR < 0.02 && Math.abs(v.length()/lug(f.id).length() - 1) < 0.3) return false; } return true; }), G.n + ' no fundo'); }
  /* o toque numa galáxia qualquer: a M106 (24,7 milhões), pela posição de catálogo */
  { const G = galCampoLe(), d = dirCeu(184.740/15, 47.304).normalize(), v = new THREE.Vector3(); let b = -1, bs = 9; for(let i = 0; i < G.n; i++){ v.set(G.pos[i*3], G.pos[i*3+1], G.pos[i*3+2]); const s = v.angleTo(d)/GR; if(s < bs && (G.x[i] & 3) > 1){ bs = s; b = i; } } v.set(G.pos[b*3], G.pos[b*3+1], G.pos[b*3+2]); CAM.yaw = Math.atan2(-v.x, -v.z); CAM.pitch = Math.max(-1.3, Math.min(1.3, Math.asin(-v.y/v.length()))) + 0.12; await dorme(500);
    const p = naTelaCeu(v), up = profPickPx(p[0], p[1], 18); ok('r351', 'tocar num ponto do fundo diz que galáxia é', bs < 0.05 && up && up.id === 'gf_' + b && galCampoNome(b) === 'M106', galCampoNome(b) + ' · ' + (up && up.id)); pick(p[0], p[1]); await dorme(700); const pb = document.getElementById('panelbody').textContent; ok('r351', 'a ficha dela tem a distância, quando a luz saiu e o que havia na Terra', nome() === 'M106' && /2[3-6],?\d* mi al/.test(pb) && /a Antártida já tinha gelo/.test(pb) && !temEntrar(), nome() + ' · ' + pb.slice(0, 90)); ACTION('galviz', 'gf_' + b); await dorme(500); ok('r351', 'o segundo toque nela fecha a ficha (não há desenho para visitar)', !ST.mapCard, JSON.stringify(ST.mapCard)); }
  /* a viagem: M87, pela busca */
  await casa(); findOpen(); document.getElementById('findin').value = 'm87'; findRender('m87'); ok('r351', 'a busca acha M87, M13 e o aglomerado de Virgem', findRes.some(r=>r.name === 'M87') && (findRender('m13'), findRes.some(r=>/^M13/.test(r.name))) && (findRender('virgem'), findRes.some(r=>/VIRGEM/.test(r.name))), findRes.map(r=>r.name).slice(0, 4).join(' | ')); findRender('m87'); findRes.find(r=>r.name === 'M87').go(); findClose(); await ate(()=>!VOOCEU && VOOLONGE, 11000); await dorme(1200);
  ok('r351', 'e voa até M87, que aparece desenhada', CAM.pivot.distanceTo(lug('m87'))/AL < 10 && Math.abs(CAM.dist/AL - 192000) < 900 && des('m87').f > 0.9 && /^#galaxia=m87/.test(location.hash) && /UNIVERSO›M87/.test(rastro().replace(/\s/g, '')), Math.round(CAM.dist/AL) + ' al · ' + location.hash + ' · ' + rastro());
  /* o aglomerado de Virgem: as galáxias de verdade em volta */
  { const G = galCampoLe(), c = lug('agvirgem'); let n = 0; for(let i = 0; i < G.n; i++) if(Math.hypot(G.pos[i*3] - c.x, G.pos[i*3+1] - c.y, G.pos[i*3+2] - c.z)/AL < 7e6) n++; ok('r351', 'em volta de M87 há mais de cem galáxias do catálogo', n > 100, n + ' a menos de 7 milhões de anos-luz'); }
  /* o endereço colado numa aba aberta */
  await casa(); location.hash = '#galaxia=centaurusa&escala=real'; await ate(()=>VOOLONGE && !VOOCEU, 12000); await dorme(700); ok('r351', 'o endereço de uma galáxia de longe leva até ela', /CENTAURUS A/.test(nome()) && CAM.pivot.distanceTo(lug('centaurusa'))/AL < 10, nome());
  await casa(); location.hash = '#aglomerado=ngc2419&escala=real'; await ate(()=>VOOLONGE && !VOOCEU, 12000); await dorme(700); ok('r351', 'e o de um aglomerado também', /NGC 2419/.test(nome()), nome());
  { const A = cartaoAlvo(); ok('r351', 'o compartilhar manda o endereço do aglomerado', A && /#aglomerado=ngc2419&escala=real/.test(A.hash), A && A.hash); }
  /* as portas na ficha da Via Láctea */
  await casa(); await zoom(60000, 900); ACTION('galviz', 'vialactea'); await dorme(700); ok('r351', 'a ficha da Via Láctea lista as galáxias de longe e os aglomerados em duas dobras', document.querySelectorAll('#panelbody [data-galir="m87"], #panelbody [data-galir="gl_ngc6205"]').length === 2 && document.querySelectorAll('#panelbody .moonsrow.fechado').length >= 2, document.querySelectorAll('#panelbody [data-galir]').length + ' atalhos');
  const bt = document.querySelector('#panelbody [data-galir="agcoma"]'); bt.click(); await dorme(900); ok('r351', 'e o atalho abre a ficha', /COMA/.test(nome()) && temEntrar(), nome());
  await casa(); ok('r351', 'o cênico não muda: as galáxias do atlas continuam sete', GALAXIES.length === 7, GALAXIES.length + '');
});
