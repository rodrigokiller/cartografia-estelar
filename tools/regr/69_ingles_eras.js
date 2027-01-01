//@ hash=sistema=sol
//@ lang=en-US
//@ tempo=60
/* r360 em inglês: a Terra através das eras */
const PT = /\b(anos|milhões|terra|mundo|hoje|daqui|há|não|uma|dos|das|com|foi|onde|mais|gelo|mar|cidade|lugar|abre|ainda|dia|média|perto)\b|ção|ções|ã[oe]\b/i;
await tenta('r360', 'em inglês', async ()=>{
  ok('r360', 'os marcos e os nomes', ERA_MARCOS.every(m=>t(m[1]) !== m[1] && t(m[2]) !== m[2] && !PT.test(t(m[1]) + ' ' + t(m[2]))) && ERA_NOMES.every(n=>!PT.test(t(n[0])) && (t(n[0]) !== n[0] || /^(GONDWANA|CHINA|EUROPA)$/.test(n[0]))), ERA_NOMES.map(n=>t(n[0])).join(', '));
  erAbre({a:250, para:true}); await ate(()=>ERA.on, 12000); await dorme(700); const x = ['#ertop', '#erolha', '#erbar', '#erfrase'].map(s=>document.querySelector(s).textContent.replace(/\s+/g, ' ')).join(' | '); ok('r360', 'a tela inteira', !PT.test(x.replace(/SÃO PAULO/g, '')) && /MILLION YEARS AGO/.test(x) && /HOUR DAY/.test(x) && /FOLLOW THE CITY/.test(x), x.slice(0, 260));
  document.getElementById('ertroca').click(); document.getElementById('erbusca').value = 'lond'; erLista('lond'); ok('r360', 'as cidades', /London/.test(document.getElementById('erlista').textContent) && /CHOOSE THE CITY/.test(document.getElementById('ercaixa').textContent)); erFecha(true);
  const man = [...document.querySelectorAll('#helpcard p')].map(p=>p.textContent); ok('r360', 'o manual', man.some(q=>/Earth through the ages/.test(q) && !PT.test(q))); const n = NOVIDADES.find(q=>q.b === 'r360'); ok('r360', 'a novidade', n && [n.t].concat(n.ls).every(q=>t(q) !== q && !PT.test(t(q).replace(/São Paulo/g, ''))), n && t(n.t)); ok('r360', 'a conquista', t('TIM-13 · UMA VOLTA NA PANGEIA') !== 'TIM-13 · UMA VOLTA NA PANGEIA');
});
