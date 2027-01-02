//@ hash=sistema=sol
//@ lang=en-US
//@ tempo=60
/* r364 em inglês: as fotos, os botões da cortina, o manual, a novidade, as correções e as conquistas */
const PT = /\b(anos|ano|graus|terra|lua|foto|fotos|daqui|há|não|uma|dos|das|com|foi|onde|mais|luz|dias|dia|hoje|para|de|na|no)\b|ção|ções|ã[oe]\b/i, limpo = s=>!PT.test(String(s));
TUT.v.add('boasvindas'); TUT.v.add('linhadotempo');
await tenta('r364', 'em inglês', async ()=>{
  const ruins = FOTOS.flatMap(f=>[f.nome, f.tx]).filter(s=>t(s) === s || !limpo(t(s))); ok('r364', 'o nome e a história das dezesseis', !ruins.length, ruins.slice(0, 3).map(s=>t(s)).join(' | '));
  const b = ['bordofotob', 'bordocortb', 'corta', 'cortf'].map(i=>document.getElementById(i).textContent), d = ['bordofant', 'bordofseg', 'bordofotob', 'bordocortb'].map(i=>{ const e = document.getElementById(i); return e.dataset.tip || e.title; }); ok('r364', 'os botões e os balões', b.concat(d).every(s=>s && limpo(s)) && b[1] === 'COMPARE', b.concat(d).join(' | '));
  MISS.filtro = 'missoes'; missOpen(); await dorme(300); const L = [...document.querySelectorAll('#misslist li[data-gfoto] .minfo')].map(e=>e.innerText.replace(/\n/g, ' ')); ok('r364', 'a lista', L.length === 16 && L.every(limpo), L.filter(s=>!limpo(s)).slice(0, 3).join(' | ')); missClose();
  const n = NOVIDADES.find(q=>q.b === 'r364'); ok('r364', 'o manual, a novidade, as correções e as conquistas', [...document.querySelectorAll('#helpcard p')].some(p=>/sixteen of them/.test(p.textContent)) && [n.t].concat(n.ls).every(q=>t(q) !== q) && CORRECOES.filter(c=>c.d === '2 JAN 2027').slice(-2).every(c=>t(c.l) !== c.l) && MISS_ROT.album === 'EXP-10 · THE WHOLE ALBUM' && /sixteen/.test(CONQ_DESC.album), t(n.t) + ' · ' + MISS_ROT.album);
});
