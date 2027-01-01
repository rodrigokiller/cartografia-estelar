//@ hash=sistema=sol
//@ lang=en-US
//@ tempo=90
/* O CÉU ATRAVÉS DOS MILÊNIOS EM INGLÊS (r357): a entrada, a barra, os dez marcos, os nomes no céu, a ficha de uma estrela e as portas. */
const bot = id=>document.getElementById(id), PT = /[ãõçáéíóúâêôà]|\b(ANO|ANOS|POLO|ESTRELA|COMO|HOJE|NORTE|SUL|DAQUI|NÃO|DO|DA|CÉU|BRILHO|ANDAR|MAIS|DEPRESSA)\b/, limpo = L=>L.filter(x=>PT.test(x));
await tenta('r357', 'o modo em inglês', async ()=>{
  fechaTudo(); localAbre(-23.55, -46.63); await ate(()=>LOCAL.cat6 === 'ok' && !!LOCAL.p6a, 15000); ok('r357', 'o botão', bot('localmil').textContent === 'MILLENNIA' && /pole star/.test(bot('localmil').title + bot('localmil').dataset.tip), bot('localmil').textContent);
  milAbre({para:true}); await ate(()=>LOCAL.mundo === 'milenios' && MIL.marcos.length === 10, 15000); await dorme(600);
  ok('r357', 'título e botões', bot('localtit').textContent === '◎ THE SKY OF THE MILLENNIA' && !limpo([bot('localtit').textContent, bot('milolha').textContent.replace(/\s+/g, ' ')]).length, bot('milolha').textContent.replace(/\s+/g, ' ').trim()); ok('r357', 'a barra', /98,000 BC/.test(bot('milbar').textContent) && /YEAR 102,000/.test(bot('milbar').textContent) && !limpo([bot('milbar').textContent]).length, bot('miltxt').textContent);
  const M = MIL.marcos.map(m=>t(m[1]) + ' · ' + t(m[2])), T = [...document.querySelectorAll('#miltrilho .tmk')].map(e=>e.dataset.tip); ok('r357', 'os dez marcos, título, texto e balão', !limpo(M.concat(T)).length, limpo(M.concat(T)).join(' | '));
  milMarco(MIL.marcos.findIndex(m=>/THUBAN/.test(m[1]))); await dorme(700); ok('r357', 'Thuban em inglês, com o número no formato certo', /2800 BC · NORTH POLE: THUBAN, 0\.1° AWAY/.test(bot('miltxt').textContent) && /0\.1 degree from the pole/.test(bot('milfrase').textContent) && /GIZA, EGYPT/.test(bot('hint').textContent), bot('miltxt').textContent + ' | ' + bot('hint').textContent);
  { const N = [...document.querySelectorAll('#locallbls .llbl')].filter(e=>e.style.display !== 'none').map(e=>e.textContent); ok('r357', 'os nomes no céu', N.some(x=>/POLE STAR · THUBAN/.test(x)) && N.includes('NORTH CELESTIAL POLE') && !limpo(N).length, limpo(N).join(' | ') || N.slice(0, 5).join(' | ')); }
  milMarco(9); await dorme(700); ok('r357', 'a figura de hoje e o ano', [...document.querySelectorAll('#locallbls .llbl')].some(e=>e.textContent === 'AS IT IS TODAY') && /YEAR 102,000/.test(bot('miltxt').textContent), bot('miltxt').textContent);
  milMarco(8); await dorme(400); localFicha('sirius', 'estrela'); await dorme(200); { const c = bot('localcard').textContent; ok('r357', 'a ficha da estrela', /BRIGHTNESS THAT YEAR/.test(c) && /DISTANCE TODAY/.test(c) && !/BRILHO|DISTÂNCIA/.test(c), c.slice(0, 160)); } localCardFecha();
  ok('r357', 'a informação do lugar', !PT.test(bot('localinfo').textContent), bot('localinfo').textContent); localFecha();
  ok('r357', 'o seletor de data e os balões da barra', /MILLENNIA/.test(bot('dp_mil').textContent) && ![bot('milplay'), bot('milvel')].some(b=>PT.test(b.title + b.dataset.tip)), bot('milplay').dataset.tip + ' ' + bot('milvel').dataset.tip);
  findOpen(); findRender('pole star'); { const r = bot('findlist').textContent; findClose(); ok('r357', 'a busca acha pelo nome inglês', /THE POLE STAR THROUGH TIME/.test(r) && /200 THOUSAND YEARS OF SKY/.test(r), r.slice(0, 90)); }
  const man = [...document.querySelectorAll('#helpcard p')].map(p=>p.textContent); ok('r357', 'o parágrafo do manual', man.some(x=>/The millennia/.test(x) && /BIG DIPPER/.test(x) && !/[ãõç]/.test(x))); ok('r357', 'a conquista', /SKY OF ANOTHER TIME/.test(Object.keys(MISS_ROT || {}).length ? t('OBS-05 · O CÉU DE OUTRO TEMPO') : '') && !/[ãõç]/.test(t(CONQ_DESC.milenios)));
  const n = NOVIDADES.find(q=>q.b === 'r357'); ok('r357', 'a novidade', n && [n.t].concat(n.ls).every(x=>t(x) !== x && !/[ãõç]/.test(t(x))), n && t(n.t));
});
