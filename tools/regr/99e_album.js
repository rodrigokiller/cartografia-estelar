//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=120
/* O ÁLBUM DAS FOTOS FAMOSAS E A LUA DESENHADA (r364). Cada foto abre com a câmera medida na própria imagem (tools/fotos.js); aqui se confere o
   outro lado: as luas, os planetas e os acidentes do chão DESENHADOS pelo app têm que cair no ponto da imagem em que aparecem na foto. Os pontos
   foram lidos nas imagens, antes do código */
const GR = Math.PI/180, D = DENTRO, V3 = ()=>new THREE.Vector3();
const foto = async id=>{ fotoAbre(id); await ate(()=>D.on && D.foto && D.foto.id === id && TRAJ.pausado && !D.tDe && D.ctQ, 16000); await dorme(500); };
/* onde um ponto do mapa cai na imagem (W x H pontos) */
const naFoto = (v, W, H)=>{ const p = v.clone().sub(BORDO_P).applyQuaternion(D.ctQ.clone().invert()), c = D.foto.campo; return [(p.x/-p.z/Math.tan(c[0]*GR/2) + 1)/2*W, (1 - p.y/-p.z/Math.tan(c[1]*GR/2))/2*H]; };
const lugar = id=>{ const v = V3(); if(id === 'lua' && TRAJ.luaViz) return TRAJ.luaViz.getWorldPosition(v); return bordoDesvia(id, acharPick(id).getWorldPosition(v)); };
const cai = (nome, v, W, H, x, y, f)=>{ const p = naFoto(v, W, H), d = Math.hypot(p[0] - x, p[1] - y); ok('r364', nome, d < f, 'a ' + d.toFixed(1) + ' pontos (imagem de ' + W + ')'); };
const noChao = (mesh, la, lo, R)=>mesh.localToWorld(V3().set(Math.cos(la*GR)*Math.cos(lo*GR), Math.sin(la*GR), -Math.cos(la*GR)*Math.sin(lo*GR)).multiplyScalar(R || mesh.geometry.parameters.radius));
const malha = id=>ACT.detalhe.find(x=>x.id === id).mesh;
TUT.v.add('boasvindas'); TUT.v.add('linhadotempo'); TUT.v.add('lt_intro'); BPELE.dentro = true;
//@ comeco
await tenta('r364', 'as fotos', async ()=>{
  ok('r364', 'dezesseis fotos, todas com a câmera medida menos a do ponto azul', FOTOS.length === 16 && FOTOS.filter(f=>f.cam).length === 15 && FOTOS.every(f=>f.ms && f.campo), FOTOS.filter(f=>!f.cam).map(f=>f.id).join());
  ok('r364', 'em ordem de data', FOTOS.every((f, i)=>!i || f.ms > FOTOS[i - 1].ms));
  { const ruins = []; await Promise.all(FOTOS.map(f=>f.img).concat('fotos/mini.jpg').map(s=>new Promise(r=>{ const i = new Image(); i.onload = ()=>{ if(i.naturalWidth < 500) ruins.push(s + ' ' + i.naturalWidth); r(); }; i.onerror = ()=>{ ruins.push(s); r(); }; i.src = s; }))); ok('r364', 'as imagens existem, e a folha de miniaturas também', !ruins.length, ruins.join(' ')); }
  await foto('jupitereluas'); cai('Io no ponto em que está na foto de 13 FEV 1979', lugar('io'), 820, 540, 140.7, 236.7, 5); cai('e Europa também', lugar('europa'), 820, 540, 433.7, 251, 5);
  { const m = malha('jupiter'), lon = m.material.uniforms.uMap ? MANCHA_MAPA : -63; cai('a Grande Mancha Vermelha embaixo de Io, onde estava', noChao(m, -20.2, lon), 820, 540, 153, 253, 9); }
  perto('r364', 'a Voyager 1 a 21,6 milhões de km de Júpiter', BORDO_P.distanceTo(lugar('jupiter'))/ESCR_UA*AU_KM/1e6, 21.56, 0.05, ' milhões');
  ok('r364', 'o endereço é o da foto', /#foto=jupitereluas/.test(location.hash), location.hash);
  fotoPassa(1); await ate(()=>D.foto && D.foto.id === 'adeussaturno' && !D.tDe, 9000); ok('r364', 'a seta leva à foto seguinte, na mesma nave', D.on && TRAJ.id === 'voyager1' && Math.abs(trajMs(TRAJ.prog) - Date.UTC(1980, 10, 16, 17, 32)) < 120000, D.foto && D.foto.id);
  await dorme(600);
  { const a = BORDO_P.clone().sub(lugar('saturno')).angleTo(lugar('saturno').negate())/GR; perto('r364', 'Saturno minguante: 121 graus entre o Sol e a nave, vistos de lá', a, 120.6, 1, ' graus'); }
  fotoPassa(1); await ate(()=>D.foto && D.foto.id === 'adeusurano' && TRAJ.id === 'voyager2' && !D.tDe, 16000); ok('r364', 'e troca de nave quando a próxima é de outra', D.on && TRAJ.id === 'voyager2', TRAJ && TRAJ.id);
  await foto('netunoetritao'); cai('Tritão no lugar dele', lugar('tritao'), 800, 600, 405, 373, 6);
  await foto('titaesaturno'); cai('Titã na frente de Saturno, no ponto da foto', lugar('tita'), 1000, 935, 331.2, 535.9, 13);   /* o modelo das luas erra 3 centésimos de grau na órbita: uns 10 pontos aqui */
  await foto('terrasorriu'); cai('a Terra embaixo dos anéis, na foto da Cassini', lugar('terra'), 838, 958, 610.2, 496.7, 3);
  { const s = lugar('saturno'); perto('r364', 'a Cassini a 1,21 milhão de km de Saturno (a legenda da NASA)', BORDO_P.distanceTo(s)/ESCR_UA*AU_KM/1e6, 1.212, 0.004, ' milhão'); }
});
//@ corte
await tenta('r364', 'as fotos da Terra e da Lua, e Plutão', async ()=>{
  await foto('terraelua'); cai('a Terra de 18 SET 1977', lugar('terra'), 565, 790, 254, 680, 5); cai('e a Lua, no alto', lugar('lua'), 565, 790, 139, 135, 6);
  await foto('terradelonge'); { const t1 = ACT.liveGiro.find(x=>x.grupo === ACT.objs.find(o=>o.id === 'terra').corpo).mesh; cai('a ponta da Somália, na foto da Apollo 11', noChao(t1, 11.83, 51.28), 720, 720, 381, 335, 9); cai('e Gibraltar', noChao(t1, 36, -5.5), 720, 720, 213, 312, 9); }
  await foto('todosmenosum'); cai('a Terra sobre o horizonte da Lua, na foto de Collins', lugar('terra'), 1000, 965, 442, 352, 4); { const p = AGUIA.g.position.clone().add(BORDO_P); cai('e a Águia embaixo dela', p, 1000, 965, 405, 700, 75); }
  await foto('luainteira'); cai('o Mar das Crises no meio da Lua de quem volta', noChao(TRAJ.luaViz, 17, 59.1), 900, 905, 537, 426, 14); cai('e Langrenus', noChao(TRAJ.luaViz, -8.9, 61), 900, 905, 359, 391, 14);
  await foto('eclipseorion'); cai('a Lua tapando o Sol', lugar('lua'), 1200, 800, 488.6, 403, 7); for(const [id, x, y] of [['saturno', 660.3, 561.4], ['marte', 839, 593.4], ['mercurio', 1009.2, 673.1]]) cai(id + ' no ponto da foto do eclipse', lugar(id), 1200, 800, x, y, 4);
  ok('r364', 'com a luz zodiacal em volta e o lado da Lua que a Terra ilumina', !!D.zod && D.zod.every(z=>z.visible) && TRAJ.luaViz.material.uniforms.uCin.value.w > 0.2);
  await foto('coracaodeplutao'); { const m = malha('plutao'), q = m.worldToLocal(BORDO_P.clone()), la = Math.asin(q.y/q.length())/GR, lo = (Math.atan2(-q.z, q.x)/GR + 360) % 360; ok('r364', 'Plutão com o coração virado para a New Horizons', la > 25 && la < 55 && lo > 150 && lo < 195, la.toFixed(0) + ' N, ' + lo.toFixed(0) + ' L'); ok('r364', 'e com a pele de foto', !!(m.material.uniforms.uMap && _texFoto.plutao && m.material.uniforms.uMap.value === _texFoto.plutao));
    const c = m.worldToLocal(acharPick('caronte').getWorldPosition(V3())); perto('r364', 'o meridiano zero de Plutão olha para Caronte, como manda a IAU', Math.abs(Math.atan2(-c.z, c.x)/GR), 0, 4, ' graus'); }
  ok('r364', 'fora da foto do eclipse a luz zodiacal não aparece', !D.zod || D.zod.every(z=>!z.visible));
});
await tenta('r364', 'a cortina e a lista', async ()=>{
  /* a cortina */
  cortinaAbre(); await ate(()=>D.cort && D.cort.m, 3000); await ate(()=>D.cort && Math.abs(D.cort.x - 0.5) < 0.01, 4000); const im = document.querySelector('#cortq img'), p = document.getElementById('cortp'); await ate(()=>im.complete && im.naturalWidth > 0, 4000);
  ok('r364', 'o COMPARAR deita a foto em cima da vista e para no meio', getComputedStyle(document.getElementById('bordocort')).display !== 'none' && /inset\(0(px)? 0(px)? 0(px)? 50/.test(im.style.clipPath) && /coracao-de-plutao/.test(im.src), im.style.clipPath);
  { const q = document.getElementById('cortq').getBoundingClientRect(), a = naFoto(lugar('plutao'), 900, 900), v = lugar('plutao').project(camera), x = (v.x + 1)/2*CRECT.width, y = (1 - v.y)/2*CRECT.height; ok('r364', 'no tamanho e no lugar certos: Plutão da foto em cima do desenhado', Math.hypot(q.left + a[0]/900*q.width - x, q.top + a[1]/900*q.height - y) < 3, 'a ' + Math.hypot(q.left + a[0]/900*q.width - x, q.top + a[1]/900*q.height - y).toFixed(1) + ' pontos'); }
  { const r = p.getBoundingClientRect(), q = document.getElementById('cortq').getBoundingClientRect(), ev = (n, x)=>p.dispatchEvent(new PointerEvent(n, {pointerId:9, pointerType:'touch', clientX:x, clientY:r.top + 22, bubbles:true, cancelable:true})); ev('pointerdown', r.left + 22); ev('pointermove', q.left + q.width*0.2); await dorme(200); const x1 = D.cort.x; ev('pointerup', q.left + q.width*0.2); ok('r364', 'arrastar a cortina com o dedo', Math.abs(x1 - 0.2) < 0.03 && Math.abs(p.getBoundingClientRect().left + 22 - q.left - q.width*0.2) < 4, x1.toFixed(2)); ok('r364', 'o pegador tem tamanho de dedo', r.width >= 44 && r.height >= 44); }
  document.getElementById('bordofotob').click(); await dorme(150); ok('r364', 'A FOTO DE VERDADE fecha a cortina e abre a foto inteira', !D.cort && document.getElementById('bordofoto').classList.contains('on')); document.getElementById('bordocortb').click(); await dorme(150); ok('r364', 'e o COMPARAR faz o contrário', !!D.cort && !document.getElementById('bordofoto').classList.contains('on')); document.getElementById('bordocortb').click(); ok('r364', 'tocar de novo fecha', !D.cort);
  document.querySelector('#bordoolha [data-olha="terra"]').click(); await dorme(200); ok('r364', 'virar para outro lado larga a foto', !D.foto && !document.getElementById('bordofotos').classList.contains('tem'));
  await foto('coracaodeplutao'); TRAJ.pausado = false; await ate(()=>!D.foto, 3000); ok('r364', 'dar o play também, e a viagem segue', !D.foto && D.on && D.alvo === 'auto'); dentroLiga(false); trajLimpar();
  /* a lista */
  MISS.filtro = 'missoes'; missOpen(); await dorme(300); const L = [...document.querySelectorAll('#misslist li[data-gfoto]')]; ok('r364', 'a lista mostra as dezesseis, com miniatura', L.length === 16 && L.every(l=>l.querySelector('.gmini')) && new Set(L.map(l=>l.querySelector('.gmini').style.backgroundPosition)).size === 16, String(L.length));
  L[6].querySelector('button').click(); await ate(()=>D.on && D.foto && !D.tDe, 15000); const id1 = D.foto && D.foto.id; fotoPassa(1); await ate(()=>D.foto && D.foto.id !== id1 && !D.tDe, 9000); document.getElementById('trajx2').click(); await ate(()=>document.getElementById('mission').classList.contains('on'), 5000); ok('r364', 'fechar depois das setas ainda volta para a lista', document.getElementById('mission').classList.contains('on') && !D.on, id1); missClose(); trajLimpar();
  FOTOV.clear(); FEITO.delete('fotosfamosas'); FEITO.delete('album'); for(const f of FOTOS.slice(0, 15)) FOTOV.add(f.id); await foto(FOTOS[14].id); ok('r364', 'cinco fotos fecham uma conquista, e quinze ainda não fecham o álbum', FEITO.has('fotosfamosas') && !FEITO.has('album')); await foto('eclipseorion'); ok('r364', 'a décima sexta fecha O ÁLBUM INTEIRO', FEITO.has('album')); dentroLiga(false); trajLimpar();
});
//@ corte
await tenta('r364', 'a Lua desenhada de perto', async ()=>{
  const n0 = LADR.cache.size; BPELE.dentro = false; await foto('nascerdaterra'); await ate(()=>LADR.grupo && LADR.grupo.children.length > 5, 5000); const u = ()=>LADR.grupo.children[0].material;
  ok('r364', 'com o desenho ligado o chão da Lua é o desenhado', LADR.des && LADR.data === 'desenho' && LADR.grupo.children.every(c=>c.material.uniforms.uMap.value === texturaLua()), LADR.data + ' ' + LADR.grupo.children.length); ok('r364', 'e nada é baixado', LADR.cache.size === n0 && !LADR.emVoo, LADR.cache.size + ' na memória');
  ok('r364', 'a Terra, no fundo, também é desenhada', !(malha('terra').material.uniforms.uMap && _texFoto.terra && malha('terra').material.uniforms.uMap.value === _texFoto.terra));
  { const c = LADR.grupo.children[0], s = c.material.uniforms.uSub.value, k = c.userData.k.split('/').map(Number), W = 2**(k[0] + 1); ok('r364', 'cada pedaço usa a parte certa do mapa', Math.abs(s.x - k[1]/W) < 1e-6 && Math.abs(s.y - (1 - (k[2] + 1)/(W/2))) < 1e-6, c.userData.k); }
  bordoPeleTroca(); await ate(()=>!LADR.des && LADR.grupo && LADR.grupo.children.length > 0, 9000); ok('r364', 'a meia lua troca para a foto na hora', !LADR.des && /LRO/.test(LADR.data), LADR.data); bordoPeleTroca(); await ate(()=>LADR.des && LADR.grupo.children.length > 5, 4000); ok('r364', 'e de volta', LADR.data === 'desenho');
  dentroLiga(false); trajLimpar(); momentoAbre('pousoaguia'); await ate(()=>D.on && D.modulo && !MOM_VEU, 15000); await ate(()=>LADR.grupo && LADR.grupo.children.some(c=>c.material.defines && c.material.defines.CHAO), 6000); ok('r364', 'no pouso, o chão desenhado ganha as crateras miúdas', LADR.des && LADR.grupo.children.some(c=>c.material.defines && c.material.defines.CHAO)); ok('r364', 'contadas a partir do lugar do pouso (a conta longe dele serrilhava)', LADR.grupo.children.filter(c=>c.material.uniforms.uCel).every(c=>Math.abs(c.material.uniforms.uCel.value.x) < 40), LADR.grupo.children.map(c=>c.material.uniforms.uCel.value.x).join(' ').slice(0, 60));
  ok('r364', 'nenhum erro de desenho', !(window.__err || []).length, (window.__err || []).join(' | ').slice(0, 200)); BPELE.dentro = true; store.set('carto:bordopele', 'foto'); dentroLiga(false); trajLimpar();
});
