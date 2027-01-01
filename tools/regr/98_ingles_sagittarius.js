//@ hash=sistema=sol&escala=real
//@ lang=en-US
//@ tempo=60
/* r361 em inglês: o buraco negro, as estrelas em volta dele, os avisos, o manual e a novidade */
const PT = /\b(anos|milhões|terra|estrelas|daqui|há|não|uma|dos|das|com|foi|onde|mais|luz|volta|buraco|negro|dela|dele|ela|perto|passagem|gás|sombra)\b|ção|ções|ã[oe]\b/i, limpa = s=>s.replace(/Sagittarius/gi, '');
await tenta('r361', 'em inglês', async ()=>{
  profAbre('sgra'); await ate(()=>!VOOCEU && SGR.lente, 16000); await dorme(700); const f = ()=>document.getElementById('panel').textContent.replace(/\s+/g, ' '), h = document.getElementById('hint').textContent; ok('r361', 'a ficha do buraco negro', /BLACK HOLE/.test(f()) && /66 million km/.test(f()) && /90 times faster/.test(f()) && !PT.test(f()), (f().match(PT) || [''])[0] + ' · ' + f().slice(0, 160)); ok('r361', 'o aviso da chegada', /66 MILLION KM/.test(h) && !PT.test(h), h);
  for(const s of SGR_S){ const q = sgrFichaEstrela(s[0]).card, x = [q.desig, q.kind].concat(q.quick.map(k=>t(k[0]) + ' ' + k[1]), ...q.sections.map(z=>[t(z.t)].concat(z.rows.map(w=>t(w[0]) + ' ' + w[1]))), q.facts).join(' · '); if(PT.test(x)){ ok('r361', 'a ficha da ' + s[0], false, x.match(PT)[0] + ' · ' + x.slice(0, 200)); break; } if(s === SGR_S[SGR_S.length - 1]) ok('r361', 'as fichas das 36 estrelas', true); }
  ACTION('galviz', 'sg_S2'); await dorme(500); ok('r361', 'a ficha da S2 na tela', /S STAR/.test(f()) && /NEXT PASSAGE/.test(f()) && !PT.test(f()), f().slice(0, 200));
  const man = [...document.querySelectorAll('#helpcard p')].map(p=>p.textContent), n = NOVIDADES.find(q=>q.b === 'r361'); ok('r361', 'o manual', man.some(q=>/the black hole, at its true size/.test(q) && !PT.test(q))); ok('r361', 'a novidade', n && [n.t].concat(n.ls).every(q=>t(q) !== q && !PT.test(t(q))), n && t(n.t)); ok('r361', 'a correção e a conquista', t('EXP-08 · A SOMBRA NO MEIO DA GALÁXIA') !== 'EXP-08 · A SOMBRA NO MEIO DA GALÁXIA' && CORRECOES.slice(0, 5).every(q=>t(q.l) !== q.l && !PT.test(t(q.l))));
});
