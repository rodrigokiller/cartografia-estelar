//@ hash=sistema=sol
//@ lang=pt-BR
//@ tempo=160
/* QUEM É AQUELA ESTRELA (r350): o toque em qualquer ponto do céu do planetário, na Terra e em outros sóis, abre a ficha da estrela
   certa, com o nome, as distâncias e o brilho conferidos contra o catálogo e contra a conta refeita. */
['isspass', 'sensores', 'ceulocal'].forEach(k=>TUT.v.add(k));
/* r350 · tocar numa estrela sem nome na tela diz quem ela é */
await tenta('r350', 'quem é aquela estrela', async ()=>{
  const G = Math.PI/180, el = document.getElementById('localcard'), v = new THREE.Vector3(), ficha = ()=>({nome:el.querySelector('h3').textContent, kind:el.querySelector('.lc-kind').innerText, q:Object.fromEntries([...el.querySelectorAll('.lc-q > div')].map(z=>[z.querySelector('.k').textContent, z.querySelector('.v').textContent]))});
  const naTela = (pos, i)=>{ v.set(pos[i*3], pos[i*3+1], pos[i*3+2]).project(LOCAL.cam); return {x:(v.x*0.5 + 0.5)*LOCAL.W, y:(-v.y*0.5 + 0.5)*LOCAL.H, ok:v.z < 1 && Math.abs(v.x) < 0.9 && Math.abs(v.y) < 0.9}; };
  const olha = async (pos, i)=>{ LOCAL.segue = null; LOCAL.alt = Math.asin(pos[i*3+1]/720)/G; LOCAL.az = ((Math.atan2(pos[i*3], -pos[i*3+2])/G) + 360) % 360; LOCAL.ultimo = 0; await dorme(500); return naTela(pos, i); };
  if(LOCAL.on) localFecha(); await dorme(200); LOCAL.mundo = 'terra'; SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2027, 0, 2, 3, 0); localAbrirPara('terra', true); localVaiPara(-23.55, -46.63); await ate(()=>LOCAL.p6a && LOCAL.c6De, 9000); LOCAL.fov = 60; await dorme(900);
  /* Beta Volantis (HIP 41312): magnitude 3,77, a 107,5 anos-luz, gigante K2 */
  const iB = CEU6.findIndex(c=>c[4] === 41312); let p = await olha(LOCAL.pos6, iB); localToqueNoCeu(p.x, p.y); await ate(()=>el.classList.contains('on') && ficha().nome === 'BETA VOLANTIS', 6000);
  { const f = ficha(); ok('r350', 'da Terra: o toque em Beta Volantis diz o nome, o tipo, a distância e o brilho', f.nome === 'BETA VOLANTIS' && /Gigante alaranjada/.test(f.kind) && /HD 71878/.test(f.kind) && /K2III/.test(f.kind) && f.q['BRILHO'] === 'magnitude 3,8' && /^10[78] anos-luz$/.test(f.q['DISTÂNCIA']) && f.q['A LUZ SAIU DE LÁ'] === 'em ' + Math.round(2027 - CEU6[iB][5]), JSON.stringify(f)); }
  ok('r350', 'e uma mira marca a estrela escolhida no céu', document.querySelectorAll('#locallbls .llbl.mira').length === 1 && /BETA VOLANTIS/.test(document.querySelector('#locallbls .llbl.mira').textContent));
  document.getElementById('localcardx').click(); await dorme(400); ok('r350', 'o ✕ fecha a ficha e tira a mira', !el.classList.contains('on') && !document.querySelector('#locallbls .llbl.mira'));
  /* uma famosa, com nome na tela: a ficha de sempre */
  { const iS = ESTRELAS_CEU.findIndex(s=>s[0] === 'sirius'); p = await olha(LOCAL.pos, iS); localToqueNoCeu(p.x + 3, p.y - 3); await dorme(300); ok('r350', 'quem tem nome na tela continua abrindo a ficha de sempre', /SÍRIUS/.test(ficha().nome) && !!document.getElementById('localcardgo'), ficha().nome); localCardFecha(); }
  /* uma com planeta no censo: Beta Cancri */
  { const i = CEU6.findIndex(c=>c[4] === 40526); p = await olha(LOCAL.pos6, i); localToqueNoCeu(p.x, p.y); await dorme(300); ok('r350', 'Beta Cancri tem planeta conhecido, e a ficha tem a porta para o censo', /TARF/.test(ficha().nome) && !!document.getElementById('localcardexo'), ficha().nome); localCardFecha(); }
  /* trinta estrelas quaisquer: o toque no ponto acha a própria, ou uma vizinha mais brilhante a menos de 18 px */
  { let certas = 0, perto1 = 0, n = 0; const P6 = LOCAL.pos6; for(let k = 0; k < CEU6.length && n < 30; k += 7){ if(P6[k*3+1] < 40 || LOCAL.c6Dup[k]) continue; const q = naTela(P6, k); if(!q.ok) continue; n++; const a = localPontoPerto(q.x, q.y); if(a && a.ceu6 && a.i === k) certas++; else if(a && a.d < 27) perto1++; } ok('r350', 'o toque acha a estrela certa', n >= 12 && certas >= n*0.8 && certas + perto1 === n, certas + ' de ' + n + ' certas, ' + perto1 + ' numa vizinha mais brilhante'); }
  localFecha(); await dorme(300);
  /* TOI-700: Alpha Pictoris, a mais brilhante do céu de lá. A conta refeita: a 97 anos-luz daqui e a uns 9 de lá */
  await exoCeuVer('toi700d'); await ate(()=>LOCAL.on && LOCAL.vizDe, 12000); await dorme(900);
  { const V = LOCAL.vizDe; localPontoDados({lista:1, i:0}); const i = V.hip.indexOf(32607); p = await olha(LOCAL.posV, i); if(!p.ok || LOCAL.posV[i*3+1] < 20){ localVaiPara(0, LOCAL.lon + 150); await dorme(500); p = await olha(LOCAL.posV, i); } localToqueNoCeu(p.x, p.y); await ate(()=>/ALPHA PICTORIS/.test(ficha().nome), 6000); const f = ficha(), o = localPontoDados({lista:1, i});
    const c = CEU6.find(q=>q[4] === 32607), u = (a, d)=>[Math.cos(d*G)*Math.cos(a*G), Math.cos(d*G)*Math.sin(a*G), Math.sin(d*G)], s = u(c[0], c[1]), t7 = u(97.095, -65.58), d7 = Math.hypot(s[0]*c[5] - t7[0]*101.5, s[1]*c[5] - t7[1]*101.5, s[2]*c[5] - t7[2]*101.5);
    ok('r350', 'de TOI-700 d, a estrela mais brilhante é Alpha Pictoris', f.nome === 'ALPHA PICTORIS' && f.q['VISTA DA TERRA'] === 'magnitude 3,2 · a olho nu', JSON.stringify(f)); perto('r350', 'e a distância dela até lá, com a conta refeita à mão', o.da, d7, 0.7, ' al'); perto('r350', 'e a distância até a Terra', o.dc, c[5], 1.2, ' al'); perto('r350', 'e o brilho de verdade bate com o daqui', o.magC, c[2], 0.12, ''); localCardFecha(); }
  /* as distâncias de todas: o triângulo Terra, estrela, sistema fecha, e quem tem Hipparcos volta à direção do catálogo */
  { const V = LOCAL.vizDe, E = exoCeuOrb('toi700'); let ruim = 0, n = 0, longe = 0; const M6 = new Map(CEU6.map(c=>[c[4], c])); for(let i = 0; i < V.n; i += 3){ const o = localPontoDados({lista:1, i}); if(Math.abs(o.da - o.dc) > E.ly + 0.5) ruim++; const c = M6.get(o.hip); if(!c || !(c[5] > 0)) continue; n++; const x = E.s[0]*E.ly + o.eq[0]*o.da, y = E.s[1]*E.ly + o.eq[1]*o.da, z = E.s[2]*E.ly + o.eq[2]*o.da, r = Math.hypot(x, y, z), w = exoCeuDir(c[0], c[1]); if((x*w[0] + y*w[1] + z*w[2])/r < 0.99999) longe++; } ok('r350', 'as listas dos outros céus sabem quem é cada estrela: levada de volta para cá, ela cai na direção do catálogo', ruim === 0 && n > 800 && longe < n*0.01, n + ' conferidas, ' + longe + ' fora de um quarto de grau'); }
  /* uma das com nome, vista de lá: o brilho e a distância de lá vêm antes */
  { const i = LOCAL.ceuX.findIndex((q, k)=>ESTRELAS_CEU[k][0] === 'canopus'); if(i >= 0){ localFicha('canopus', 'estrela'); const f = ficha(); ok('r350', 'Canopus vista de lá: o brilho e a distância de lá antes dos de casa', /^magnitude/.test(f.q['VISTA DAQUI'] || '') && /anos-luz/.test(f.q['DISTÂNCIA DAQUI'] || '') && /anos-luz/.test(f.q['DISTÂNCIA DE CASA'] || ''), JSON.stringify(f.q)); localCardFecha(); } }
  localFecha(); await dorme(300);
  /* a seis anos-luz de casa não há lista do Gaia: as do nosso céu, levadas para lá, também respondem */
  await exoCeuVer('proximab'); await ate(()=>LOCAL.on && LOCAL.mag6, 9000); await dorme(900);
  { const P6 = LOCAL.pos6; let i = -1; for(let k = 0; k < CEU6.length; k++) if(!LOCAL.c6Dup[k] && LOCAL.mag6[k] < 3.4 && P6[k*3+1] > 150 && CEU6[k][5] > 20 && CEU6[k][5] < 150){ i = k; break; } p = await olha(P6, i); localToqueNoCeu(p.x, p.y); await dorme(400); const o = localPontoDados({ceu6:1, i}); ok('r350', 'num céu sem lista do Gaia (Proxima b) o toque também responde, com as duas distâncias', el.classList.contains('on') && /DISTÂNCIA DAQUI/.test(el.textContent) && o.da > 0 && Math.abs(o.da - o.dc) < 4.4 && o.da !== o.dc, ficha().nome + ' · ' + o.da.toFixed(1) + ' e ' + o.dc.toFixed(1)); }
  localCardFecha(); localFecha(); LOCAL.mundo = 'terra'; SIMT.pausado = false; SIMT.vel = 'real'; await dorme(300);
});

