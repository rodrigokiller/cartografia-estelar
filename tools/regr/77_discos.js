//@ hash=sistema=vega&escala=real
//@ lang=pt-BR
//@ tempo=160
/* VEGA E FOMALHAUT NA ESCALA 1:1 (r350): a estrela, os discos de poeira e os corpos nas medidas dos artigos. */
const KM = ESCR_UA/149597870, G = Math.PI/180, v = new THREE.Vector3(), w = new THREE.Vector3();
const P = id=>acharPick(id).getWorldPosition(new THREE.Vector3());
const rotulos = ()=>[...document.querySelectorAll('.lbl')].filter(e=>e.style.display !== 'none' && e.offsetWidth).map(e=>e.textContent.trim());
await tenta('r350', 'os discos', async ()=>{
  /* r350 · VEGA E FOMALHAUT, com os discos de poeira no tamanho medido */
  const discos = ()=>ACT.scene.children.filter(o=>o.isGroup && o.children.length >= 2 && o.children[0].isMesh && o.children[0].material.vertexColors && o.children[1].isPoints)[0];
  const raios = m=>{ const p = m.geometry.attributes.position.array, c = m.geometry.attributes.color.array; let r0 = 1e9, r1 = 0, rp = 0, bp = 0; for(let i = 0; i < p.length; i += 3){ const r = Math.hypot(p[i], p[i+1], p[i+2])/ESCR_UA, b = c[i] + c[i+1] + c[i+2]; if(b > 0.02){ r0 = Math.min(r0, r); r1 = Math.max(r1, r); } if(b > bp && r > 62){ bp = b; rp = r; } } return {r0, r1, rp}; };
  gotoSystem('vega'); await ate(()=>ST.sys === 'vega' && ACT.kind === 'system' && !!ACT.escr && !FADEIN && !PREP.hold, 40000); await dorme(900);
  { const pk = acharPick(SYS.vega.star.id), g = discos(), R = g ? raios(g.children[0]) : {}, lb = rotulos(); let ms = null; ACT.scene.traverse(o=>{ if(o.isMesh && o.scale.y > 0.88 && o.scale.y < 0.89) ms = o; });
    perto('r350', 'Vega no 1:1 com o raio do equador medido, 2,726 do Sol', pk.userData.r/KM/695700, 2.726, 0.01, ' R☉'); ok('r350', 'e achatada como a medida diz: 2,418 nos polos', !!ms && Math.abs(ms.scale.y*2.726 - 2.418) < 0.01, ms ? (ms.scale.y*2.726).toFixed(3) : 'redonda');
    ok('r350', 'o disco de Vega: poeira desde 4 a 5 UA, o pico perto de 105 a 110 UA e o halo até 250', !!g && R.r0 > 3.9 && R.r0 < 6 && R.rp > 95 && R.rp < 120 && R.r1 > 220 && R.r1 <= 251, JSON.stringify(R));
    perto('r350', 'o candidato a planeta a 0,0457 UA', P('vegab').length()/ESCR_UA, 0.04565, 0.0001, ' UA');
    ok('r350', 'os nomes: o disco, o candidato dito candidato (de perto) e a órbita de Netuno para comparar', lb.some(x=>/DISCO DE VEGA/.test(x)) && lb.some(x=>/ÓRBITA DE NETUNO · NO NOSSO SOL/.test(x)) && ESCR_SIS.vega.curto.vegab === 'VEGA B · CANDIDATO', lb.join(' | '));
    ok('r350', 'o botão de modo diz ESCALA 1:1, e a porta do céu de perto de Vega continua', document.getElementById('modebtn').textContent === 'ESCALA 1:1' && exoCeuPorta(SYS.vega.star) === 'perto' && exoCeuPorta(ALLBODIES.vegab) === '');
    /* o período do candidato: um quarto de volta em 0,6074 dia */
    const a0 = Math.atan2(P('vegab').z, P('vegab').x), d0 = SIMT.data; SIMT.vel = 'seg'; SIMT.data = d0 + 2.42971/4*86400000; await dorme(500); let da = (Math.atan2(P('vegab').z, P('vegab').x) - a0)/G; da = ((da % 360) + 360) % 360; ok('r350', 'e ele dá um quarto de volta em um quarto de 2,43 dias', Math.abs(da - 270) < 2 || Math.abs(da - 90) < 2, da.toFixed(1) + '°'); SIMT.data = d0; }
  { const l = [...document.querySelectorAll('.lbl')].find(e=>/DISCO DE VEGA/.test(e.textContent)); l.click(); await dorme(500); ok('r350', 'tocar no nome do disco abre a ficha dele', ST.mapCard && ST.mapCard.id === 'vegadisk', ST.mapCard && ST.mapCard.id); fecharFicha(); }
  gotoSystem('fomalhaut'); await ate(()=>ST.sys === 'fomalhaut' && ACT.kind === 'system' && !!ACT.escr && !FADEIN && !PREP.hold, 40000); await dorme(900);
  { const g = discos(), M = g ? g.children.filter(o=>o.isMesh).map(raios) : [], lb = rotulos();
    ok('r350', 'o anel de Fomalhaut: a borda de dentro vai de 120 UA (periastro) a 153, e a de fora a 172', M.length === 3 && Math.abs(M[0].r0 - 119) < 3 && M[0].r1 > 165 && M[0].r1 < 173, JSON.stringify(M[0]));
    ok('r350', 'o cinturão do meio entre 57 e 134 UA e o disco de dentro desde uns 10', M.length === 3 && M[1].r0 > 56 && M[1].r0 < 66 && M[1].r1 > 122 && M[1].r1 < 135 && M[2].r0 < 12 && M[2].r1 > 70 && M[2].r1 < 94, JSON.stringify(M.slice(1)));
    { const p = g.children[2].geometry.attributes.position.array; let ym = 0; for(let i = 1; i < p.length; i += 3) ym = Math.max(ym, Math.abs(p[i])/ESCR_UA); const q = g.children[0].geometry.attributes.position.array; let yq = 0; for(let i = 1; i < q.length; i += 3) yq = Math.max(yq, Math.abs(q[i])/ESCR_UA); ok('r350', 'o do meio é torto em relação ao de fora', ym > 12 && yq < 0.001, ym.toFixed(1) + ' UA fora do plano'); }
    perto('r350', 'a nuvem de Fomalhaut b a 130 UA, onde foi vista em 2013', P('fomalhautb').length()/ESCR_UA, 130, 0.5, ' UA');
    const q0 = P('fomalhautb').clone(), d0 = SIMT.data; SIMT.vel = 'seg'; SIMT.data = d0 + 50*365.25*86400000; await dorme(600); ok('r350', 'e ela não anda com o relógio (não é um planeta em órbita)', P('fomalhautb').distanceTo(q0) < 0.01*ESCR_UA); SIMT.data = d0; await dorme(300);
    { let bola = false; const h = acharPick('fomalhautb'); ACT.scene.traverse(o=>{ if(o.isMesh && o.visible && o.material.visible !== false && o.material.uniforms && o.getWorldPosition(w).distanceTo(h.getWorldPosition(v)) < 1e-3){ let vis = true; for(let x = o; x; x = x.parent) if(!x.visible) vis = false; if(vis) bola = true; } }); ok('r350', 'no lugar da bola de planeta há uma nuvem', !bola); }
    ok('r350', 'os quatro nomes de Fomalhaut', ['ANEL DE FOMALHAUT', 'O CINTURÃO DO MEIO', 'O DISCO DE DENTRO', 'FOMALHAUT B · ONDE SUMIU'].every(x=>lb.includes(x)), lb.join(' | ')); }
});
