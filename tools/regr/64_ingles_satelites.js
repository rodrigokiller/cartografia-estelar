//@ hash=sistema=sol&escala=real
//@ lang=en-US
//@ tempo=70
/* r354 · as galáxias satélites e as correntes de estrelas em inglês: nenhuma palavra em português nas 66 fichas, nas três correntes e nos nomes do mapa */
const PT = /\b(anos|galáxia|galáxias|estrelas|estrela|Sóis|daqui|nós|não|uma|dos|das|com|foi|onde|mais|centro da|aglomerado|milhões|mil|volta|pela|metade|luz|Terra|ela|dela|quase|fita|anã)\b|ção|ções|ã[oe]\b/i, textoDe = c=>[c.desig, c.kind].concat((c.quick || []).map(q=>t(q[0]) + ' ' + q[1]), (c.sections || []).flatMap(s=>[t(s.t)].concat(s.rows.map(r=>t(r[0]) + ' ' + r[1]))), c.facts || []);
await tenta('r354', 'as satélites em inglês', async ()=>{
  const s = []; for(const g of SATG){ const F = galDe('an_' + g[0]); [F.name].concat(textoDe(F.card)).forEach(x=>{ if(PT.test(x)) s.push(g[0] + ': ' + x.slice(0, 60)); }); } ok('r354', 'as 66 fichas em inglês', SATG.length === 66 && !s.length, s.slice(0, 4).join(' | ') || 'limpo');
  const c = []; for(const q of CORRENTES) [q.name].concat(textoDe(q.card)).forEach(x=>{ if(PT.test(x)) c.push(q.id + ': ' + x.slice(0, 60)); }); ok('r354', 'as três correntes também', !c.length && CORRENTES[0].name === 'SAGITTARIUS STREAM', c.slice(0, 4).join(' | ') || CORRENTES.map(q=>q.name).join(' · '));
  { const k = galDe('an_sculptor').card; ok('r354', 'os números no formato inglês', /273,800 ly/.test(k.quick[0][1]) && galDe('an_sculptor').name === 'SCULPTOR DWARF' && galDe('an_reticulum3').name === 'RETICULUM III', k.quick.map(q=>q[1]).join(' | ')); }
  const AL = LY_UA*ESCR_UA; VOOLONGE = {nome:'x', ly:1}; CAM.pivot.copy(ACT.galCentro); CAM.dist = 4.2e5*AL; await dorme(900); const r = [...document.querySelectorAll('.lbl')].filter(e=>e.style.display !== 'none' && e.offsetWidth).map(e=>e.textContent); ok('r354', 'os nomes no mapa em inglês', r.length > 6 && r.every(x=>!PT.test(x)) && r.includes('SAGITTARIUS STREAM'), r.join(' | '));
  ACTION('galviz', 'vialactea'); await dorme(600); const pb = document.getElementById('panelbody').textContent; ok('r354', 'as dobras novas da Via Láctea em inglês', /SATELLITE GALAXIES/.test(pb) && /STELLAR STREAMS/.test(pb) && /68 ON THE MAP/.test(pb) && /more than 120 known galaxies/.test(pb), pb.slice(0, 60));
  const n = NOVIDADES.find(q=>q.b === 'r354'); ok('r354', 'a novidade em inglês', n && [n.t].concat(n.ls).every(x=>t(x) !== x && !PT.test(t(x))), n && t(n.t));
});
