//@ hash=sistema=sol&escala=real
//@ lang=pt-BR
//@ tempo=220
/* O TOQUE NO MAPA 1:1 (r331): quem não tem nome na tela não pega toque. No 1:1 todo alvo respira com o zoom (uns
   32 px de raio em qualquer distância), e antes do r331 o alvo da Lua, com o nome descansando, vencia o da Terra
   quando ficava mais perto da câmera; com o sistema inteiro na tela, tocar num planeta abria o Sol, um vizinho ou
   um asteroide sem nome. Aqui o toque é dado em cima de cada corpo e em oito pontos a 6 px em volta, em seis zooms. */
const AL = LY_UA*ESCR_UA;
const tela = o=>{ const v = new THREE.Vector3(); o.getWorldPosition(v); v.project(camera); return {x:(v.x*0.5 + 0.5)*CRECT.width + CRECT.left, y:(-v.y*0.5 + 0.5)*CRECT.height + CRECT.top, z:v.z}; };
const dentro = p=>p && p.z < 1 && p.x > 8 && p.y > 8 && p.x < CRECT.width - 8 && p.y < CRECT.height - 8;
const rotulo = id=>{ const pk = acharPick(id); if(!pk) return null; pickDorme(pk); return pk.lblDe; };
const comNome = id=>{ const L = rotulo(id); if(!L) return false; if(L._vis !== false) return true; if(L.off || L._dorme) return false; const v = new THREE.Vector3(); L.get(v); v.project(camera); return v.z > 1 || Math.abs(v.x) > 1 || Math.abs(v.y) > 1; };
const camera0 = async (d, pivo)=>{ ZOOM = null; CAMTW = null; ST.mapCard = null; if(pivo) CAM.pivot.copy(pivo); else CAM.pivot.set(0, 0, 0); CAM.dist = d; CAM.pitch = 0.9; CAM.yaw = 0.65; await dorme(650); ACT.scene.updateMatrixWorld(true); };
const VOLTA = [[0, 0], [6, 0], [-6, 0], [0, 6], [0, -6], [4, 4], [-4, 4], [4, -4], [-4, -4]];
const CORPOS = ['mercurio', 'venus', 'terra', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao', 'sol'];
ok('geral', 'a cena é o mapa 1:1 do Sol', ACT.kind === 'system' && !!ACT.escr && ST.sys === 'sol');

/* 1 · em seis zooms, o toque nunca abre um corpo que está sem nome na tela, e o centro de um planeta com nome abre o planeta */
{ const centroErrado = []; let centros = 0;
  for(const d of [20, 48, 120, 400, 2000, 12000]){
    await camera0(d);
    const semNome = []; let toques = 0;
    for(const id of CORPOS){
      const pk = acharPick(id), p = pk && tela(pk); if(!dentro(p)) continue;
      for(const [dx, dy] of VOLTA){
        const ud = rayHit(p.x + dx, p.y + dy); toques++;
        if(ud && ud.act === 'focus' && ALLBODIES[ud.id] && !comNome(ud.id)) semNome.push(id + '>' + ud.id);
        if(!dx && !dy && comNome(id)){ centros++; if(!ud || ud.id !== id) centroErrado.push(id + ' a ' + d + ' un abriu ' + (ud ? ud.id : 'nada')); }
      }
    }
    ok('r331', 'com a câmera a ' + d + ' un, o toque nunca abre um corpo sem nome na tela', semNome.length === 0 && toques >= 9, semNome.length ? [...new Set(semNome)].slice(0, 6).join(' · ') : toques + ' toques');
  }
  ok('r331', 'tocar no centro de um planeta com o nome à vista abre esse planeta', centroErrado.length === 0 && centros >= 12, centroErrado.slice(0, 5).join(' · ') || centros + ' centros'); }

/* 2 · o caso dele: só o nome TERRA na tela, e o toque (pelo caminho inteiro do clique) abre a Terra, não a Lua */
for(const d of [20, 48]){
  await camera0(d);
  const p = tela(acharPick('terra'));
  ok('r331', 'a ' + d + ' un a Lua está sem nome e a Terra com', !comNome('lua') && comNome('terra'));
  pick(p.x + 3, p.y - 2); await dorme(350);
  ok('r331', 'a ' + d + ' un o toque em cima da Terra cataloga a Terra', !!(ST.mapCard && ST.mapCard.id === 'terra'), ST.mapCard ? ST.mapCard.id : 'nada');
  ST.mapCard = null; uiSync();
}

/* 3 · de perto, com os dois nomes à vista, cada toque abre o seu (vence o centro mais perto do dedo) */
{ const pT = acharPick('terra').getWorldPosition(new THREE.Vector3());
  let a, b, sep = 0;
  /* a Lua pode estar na linha de visada: gira a câmera até as duas se separarem na tela */
  /* sem um corpo travado o pivô volta sozinho para o Sol: a Terra fica catalogada enquanto a câmera chega perto */
  ACTION('focus', 'terra'); await dorme(400);
  for(const yw of [0.65, 1.45, 2.25, 3.05]){ ZOOM = null; CAMTW = null; CAM.dist = 1.5; CAM.pitch = 0.9; CAM.yaw = yw; await dorme(900); ACT.scene.updateMatrixWorld(true); a = tela(acharPick('terra')); b = tela(acharPick('lua')); sep = Math.hypot(a.x - b.x, a.y - b.y); if(sep > 12) break; }
  ok('r331', 'a 1,5 un da Terra a Lua tem nome e fica a poucos pixels dela', comNome('lua') && comNome('terra') && dentro(b) && sep > 12 && sep < 40, sep.toFixed(0) + ' px entre as duas · Lua com nome: ' + comNome('lua'));
  const uT = rayHit(a.x, a.y), uL = rayHit(b.x, b.y);
  ok('r331', 'o toque em cima da Terra abre a Terra', !!uT && uT.id === 'terra', uT ? uT.id : 'nada');
  ok('r331', 'o toque em cima da Lua abre a Lua', !!uL && uL.id === 'lua', uL ? uL.id : 'nada');
  ST.mapCard = null; uiSync(); }

/* 4 · a zona habitável desligada não pega toque (o alvo dela valia com a camada apagada) */
{ await camera0(60);
  const zpk = ACT.pickables.find(o=>o.userData && o.userData.id === 'zonahab');
  if(!zpk) ok('r331', 'a zona habitável tem alvo', false);
  else {
    const L = zpk.lblDe, ligado0 = !L.off, p = tela(zpk);
    L.off = true; await dorme(200);
    const u0 = rayHit(p.x, p.y);
    ok('r331', 'com a camada ZONA HABITÁVEL desligada, o toque no lugar dela não abre a ficha', !(u0 && u0.id === 'zonahab'), u0 ? u0.act + ':' + u0.id : 'nada');
    L.off = false; await dorme(250);
    const u1 = rayHit(p.x, p.y);
    ok('r331', 'com a camada ligada, o toque abre a ficha da zona', !!u1 && u1.id === 'zonahab', u1 ? u1.act + ':' + u1.id : 'nada');
    L.off = !ligado0; } }

/* 5 · do zoom galáctico, o toque na casa não abre nada de dentro do sistema */
{ await camera0(8000*AL);
  const p = tela(acharPick('sol')); const ruins = [];
  for(const [dx, dy] of VOLTA){ const ud = rayHit(p.x + dx, p.y + dy); if(ud && ud.act === 'focus' && ALLBODIES[ud.id]) ruins.push(ud.id); }
  ok('r331', 'a 8 mil anos-luz, tocar onde fica o Sistema Solar não abre planeta, lua nem asteroide', ruins.length === 0, [...new Set(ruins)].join(' · ') || 'nenhum corpo de dentro');
  ok('r331', 'e o nome SISTEMA SOLAR está lá para levar de volta', ACT.labels.some(l=>l.sisCasa && l._vis !== false)); }
await camera0(48);
