//@ hash=sistema=sol&escala=real
//@ lang=en-US
//@ tempo=90
/* r351 · as fichas do céu profundo em inglês: nenhuma palavra em português, e os números no formato de lá */
const PT = /\b(anos|galáxia|galáxias|estrelas|Sóis|daqui|nós|não|uma|dos|das|com|foi|onde|mais|centro da|aglomerado|milhões|mil|volta|pela|metade|luz|Terra)\b|ção|ções|ã[oe]\b/i, textoDe = c=>[c.desig, c.kind].concat((c.quick || []).map(q=>t(q[0]) + ' ' + q[1]), (c.sections || []).flatMap(s=>[t(s.t)].concat(s.rows.map(r=>t(r[0]) + ' ' + r[1]))), c.facts || [], c.fict ? [c.fict] : []);
await tenta('r351', 'o céu profundo em inglês', async ()=>{
  ok('r351', 'a página está em inglês', LANG === 'en', LANG);
  const sobra = []; for(const f of GAL_FAMA){ const L = [f.name].concat(textoDe(f.card)); L.forEach(s=>{ if(PT.test(s)) sobra.push(f.id + ': ' + s.slice(0, 60)); }); } ok('r351', 'as 17 galáxias e regiões famosas em inglês', GAL_FAMA.length === 17 && !sobra.length, sobra.slice(0, 4).join(' | ') || 'limpo');
  const sg = []; for(const g of AGLOB){ if(GLOB_SIS[g[0]]) continue; const F = galDe('gl_' + g[0]); [F.name].concat(textoDe(F.card)).forEach(s=>{ if(PT.test(s)) sg.push(g[0] + ': ' + s.slice(0, 60)); }); } ok('r351', 'os 165 aglomerados globulares em inglês', !sg.length, sg.slice(0, 4).join(' | ') || 'limpo');
  { const c = galDe('gl_ngc6205').card; ok('r351', 'os números no formato inglês', /24,200 ly/.test(c.quick[0][1]) && /484,000 Suns/.test(c.quick[1][1]), c.quick.map(q=>q[1]).join(' | ')); }
  const AL = LY_UA*ESCR_UA; CAM.dist = 2.5e7*AL; await ate(()=>ACT.prof.fundo(), 9000); await dorme(700);
  const sf = [], G = galCampoLe(); for(let i = 0; i < G.n; i += 37){ const F = galDe('gf_' + i); textoDe(F.card).forEach(s=>{ if(PT.test(s)) sf.push(i + ': ' + s.slice(0, 60)); }); } ok('r351', 'e as galáxias do fundo também', G.n > 5000 && !sf.length, sf.slice(0, 4).join(' | ') || Math.ceil(G.n/37) + ' fichas');
  const r = [...document.querySelectorAll('.lbl')].filter(e=>e.style.display !== 'none' && e.offsetWidth).map(e=>e.textContent); ok('r351', 'os nomes no mapa em inglês', r.every(s=>!PT.test(s)), r.join(' | '));
  ACTION('galviz', 'vialactea'); await dorme(600); const pb = document.getElementById('panelbody').textContent; ok('r351', 'as duas dobras da Via Láctea em inglês', /GALAXIES FARTHER OUT/.test(pb) && /GLOBULAR CLUSTERS/.test(pb) && /ON THE MAP/.test(pb), pb.slice(0, 60));
  voarAteNebula('orion'); await ate(()=>!VOOCEU && VOOLONGE, 9000); await dorme(300); const h = document.getElementById('hint').textContent; ok('r351', 'o aviso da chegada em inglês', /24 LIGHT-YEARS WIDE, AT ITS TRUE SIZE/.test(h), h);
});
await tenta('r352', 'o céu profundo de perto em inglês', async ()=>{
  const s = []; for(const o of CEU_PERTO){ textoDe(galDe(o.id).card).concat(o.name).forEach(x=>{ if(PT.test(x)) s.push(o.id + ': ' + x.slice(0, 50)); }); }
  ok('r352', 'os restos de supernova e os aglomerados abertos em inglês', !s.length && ceuPerto('hiades').name === 'HYADES' && ceuPerto('joias').name === 'JEWEL BOX', s.slice(0, 4).join(' | ') || CEU_PERTO.map(o=>o.name).join(' · '));
  const r = ROTA_FUNDO.filter(p=>t(p.texto) === p.texto || PT.test(t(p.texto))); ok('r352', 'a rota do céu profundo fala inglês', !r.length && t(ROTAS.fundo.nome) === 'THE DEEP SKY', r.map(p=>p.fundo).join(','));
  fecharFicha(); CAM.pivot.set(0, 0, 0); VOOLONGE = null; CAM.dist = 6e4*LY_UA*ESCR_UA; ACTION('galviz', 'vialactea'); await dorme(600); const pb = document.getElementById('panelbody').textContent; ok('r352', 'as dobras novas da Via Láctea em inglês', /OPEN CLUSTERS/.test(pb) && /SUPERNOVA REMNANTS/.test(pb), pb.slice(0, 60));
});
