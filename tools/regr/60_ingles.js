//@ hash=sistema=sol
//@ lang=en-US
//@ tempo=200
/* O INGLÊS: o app aberto num navegador em inglês, varrido atrás de português que sobrou. As fichas dos 252 corpos,
   os cards dos sistemas e das galáxias, o manual, as novidades, as correções, os eventos, as rotas do tour, o
   registro e todo painel aberto de verdade. O detector conta palavras que só existem em português; nome próprio
   com acento não acusa sozinho. Desde o r330 as fichas das figuras do céu e os marcos das linhas do tempo também
   são conferidos (eram a última parte em português). */
const FORTE = /(^|[^A-Za-zÀ-ÿ])(não|uma|dos|das|pela|pelo|são|está|também|você|então|já|até|após|ainda|onde|muito|foi|primeira|primeiro|planeta|estrela|lua|anos|dias|maior|mais|quando|entre|para|com|que|num|numa|aqui|agora|depois|porque|isso|ao|nos|nas|em|do|da|os|um)(?=$|[^A-Za-zÀ-ÿ0-9])/gi;
const SUFIXO = /[A-Za-zÀ-ÿ]{3,}(ção|ções|ões|ão|dade|dades|ância|ência|ível|ável|mente|ário|ários|ória|eiro|eira)(?=$|[^A-Za-zÀ-ÿ])/i;
const UNICA = /(^|[^A-Za-zÀ-ÿ.])(não|você|também|então|já|até|após|ainda|onde|muito|foi|quando|num|numa|aqui|daqui|depois|porque|isso|pela|pelo|dos|das|uma|neste|nesta|sistema|sistemas|visitado|visitados|corpo|corpos|ligado|desligado|voltar|entrar|fechar|abrir|buscar|escolher|hoje|amanhã|ontem|mês|todos|todas|nenhum|galáxia|galáxias|mapa|céu|cênico|órbita|órbitas|distância|diâmetro|gravidade|período|velocidade|satélite|satélites|missões|sondas|cometas|asteroides|cinturão|cinturões|anões|naves|foguetes|linha|linhas|objetos|camadas|trilha|faixa|música|efeitos|idioma|registro|bordo|patente|conquistas|rotas|paradas|próximo|próxima|relógio|semana|segundos|minutos|horas|eventos|chuvas|lançamentos|planeta|planetas|estrela|estrelas|lua|luas|anos|dias|maior|menor|primeira|primeiro|está|estão|visão|tela|aviso|nome|lugar|olhar|norte|sul|leste|oeste|noite|altura|rumo|vezes|vez|maiores|grande|pequeno|perto|longe|dentro|fora|acima|abaixo|sobre|sem|cada|seu|sua|ele|ela|esse|essa|este|esta)(?=$|[^A-Za-zÀ-ÿ0-9])/i;
const NOMES = /#[a-z]+=[a-z0-9_~.,-]+|LANGUAGE · IDIOMA|Noite Orbital|Cartografia Estelar, Vol\. I|Rodrigo Sanguanini|São Paulo|Fortaleza|João|Maranhão|Tritão|Japão|Plutão|Sebastião|Abraão|Simão|Camões|Magalhães|necessariamente/gi;
/* português? duas palavras fortes, ou uma forte num texto curto que não tem nenhuma palavra comum do inglês */
const EN = /\b(the|of|and|to|in|is|it|was|for|on|with|as|at|by|from|this|that|are|its|an|or|be|has|not|you|your|one|two|first|when|where|than|after|before|into|out|up|no|all|see|go|open|close)\b/i;
const ptq = s0=>{ if(typeof s0 !== 'string' || s0.length < 3) return false; const s = s0.replace(NOMES, ''); if(UNICA.test(s)) return true; if(SUFIXO.test(s) && !/\b(ratio|radio|scenario|eira)\b/i.test(s.match(SUFIXO)[0])) return true; const m = s.match(FORTE); const n = m ? m.length : 0; if(n >= 2) return true; if(n === 1 && !EN.test(s) && /[a-zà-ÿ]{3,} [a-zà-ÿ]{2,}/i.test(s)) return true; return false; };
const amostra = (l, n)=>l.slice(0, n || 4).map(x=>String(x).replace(/\s+/g, ' ').slice(0, 70)).join(' || ');
ok('geral', 'num navegador em inglês o app abre em inglês sem pedir', typeof LANG !== 'undefined' && LANG === 'en' && !!I18N && document.documentElement.lang.indexOf('en') === 0, 'LANG ' + LANG + ' · html lang ' + document.documentElement.lang);

/* 1 · as fichas dos corpos */
{ const ruins = [], porCampo = {}; let n = 0;
  for(const id in ALLBODIES){ const b = ALLBODIES[id]; if(b.exo) continue; n++;
    const campos = {name:[b.name], desig:[b.desig], kind:[b.kind], quick:(b.quick || []).map(q=>q.join(' : ')), sections:(b.sections || []).reduce((a, s)=>a.concat([s.t], (s.rows || []).map(r=>[].concat(r).join(' : '))), []), facts:b.facts || [], fict:[b.fict], hint:[b.hint]};
    for(const k in campos){ const pt = campos[k].filter(ptq); if(pt.length){ porCampo[k] = (porCampo[k] || 0) + 1; ruins.push(id + '.' + k + ': ' + pt[0]); } } }
  ok('r248', 'as fichas dos ' + n + ' corpos do atlas estão em inglês (nome, tipo, dados, seções, curiosidades, ficção)', ruins.length === 0, ruins.length ? ruins.length + ' campos em português · ' + JSON.stringify(porCampo) + ' · ' + amostra(ruins, 5) : 'nenhum campo em português'); }
{ const ruins = []; for(const k in SYS){ const s = SYS[k]; if(s.exo) continue; const c = s.card || {}; const tx = [s.name, s.hint, c.kind, c.desig].concat((c.quick || []).map(q=>q.join(' : ')), c.facts || [], [c.fict], (c.sections || []).reduce((a, x)=>a.concat([x.t], (x.rows || []).map(r=>[].concat(r).join(' : '))), [])); const pt = tx.filter(ptq); if(pt.length) ruins.push(k + ': ' + pt[0]); }
  ok('r248', 'os cards e os avisos dos ' + Object.keys(SYS).filter(k=>!SYS[k].exo).length + ' sistemas estão em inglês', ruins.length === 0, ruins.length ? ruins.length + ' sistemas · ' + amostra(ruins, 5) : ''); }
{ const ruins = []; for(const g of GALAXIES){ const c = g.card || {}; const tx = [g.name, c.kind, c.desig].concat((c.quick || []).map(q=>q.join(' : ')), c.facts || [], [c.fict], (c.sections || []).reduce((a, x)=>a.concat([x.t], (x.rows || []).map(r=>[].concat(r).join(' : '))), [])); const pt = tx.filter(ptq); if(pt.length) ruins.push(g.id + ': ' + pt[0]); }
  ok('r248', 'os cards das ' + GALAXIES.length + ' galáxias estão em inglês', ruins.length === 0, amostra(ruins, 5)); }
{ const tudo = JSON.stringify([ALLBODIES.terra.quick, ALLBODIES.terra.sections]); const m = tudo.match(/12[.,]7\d\d km/); ok('r233', 'os números das fichas estão no formato inglês (o diâmetro da Terra com vírgula de milhar)', !!m && /12,7\d\d km/.test(m[0]), m ? m[0] : 'sem diâmetro na ficha'); }

/* 2 · novidades, correções e manual */
{ const tit = NOVIDADES.filter(n=>ptq(t(n.t))), ls = []; NOVIDADES.forEach(n=>n.ls.forEach(l=>{ if(t(l) === l && ptq(l)) ls.push(n.b + ': ' + l); }));
  ok('r300', 'as ' + NOVIDADES.length + ' novidades têm título e texto em inglês', tit.length === 0 && ls.length === 0, (tit.length + ls.length) ? tit.length + ' títulos e ' + ls.length + ' linhas sem chave · ' + amostra(tit.map(n=>n.b + ' ' + n.t).concat(ls), 4) : '');
  const cor = CORRECOES.filter(c=>t(c.l) === c.l && ptq(c.l)), dat = [...new Set(NOVIDADES.map(n=>n.d).concat(CORRECOES.map(c=>c.d)))].filter(d=>/FEV|ABR|MAI|AGO|SET|OUT|DEZ/.test(t(d)));
  ok('r313', 'as ' + CORRECOES.length + ' correções têm texto em inglês', cor.length === 0, cor.length ? cor.length + ' sem chave · ' + amostra(cor.map(c=>c.d + ' ' + c.l), 3) : '');
  ok('r300', 'as datas das novidades e das correções saem com o mês em inglês', dat.length === 0, dat.join(', ')); }
{ document.getElementById('btnhelp').click(); await dorme(300);
  const ps = [...document.querySelectorAll('#helpcard p, #helpcard li, #helpcard h3, #helpcard button')].map(e=>e.textContent.trim()).filter(Boolean), pt = ps.filter(ptq);
  ok('r309', 'o manual abre com os ' + ps.length + ' parágrafos em inglês', ps.length >= 15 && pt.length === 0, pt.length ? pt.length + ' em português · ' + amostra(pt, 3) : '');
  document.getElementById('helpx').click(); await dorme(200); }

/* 3 · os painéis, abertos de verdade e lidos da tela */
/* r340 · os títulos das faixas e os nomes dos álbuns são nomes próprios: ficam em português nos dois idiomas */
const FAIXAS = new Set((typeof ALBUNS !== 'undefined' ? ALBUNS.reduce((a, al)=>a.concat(al.faixas, [{title:al.nome}, {title:al.vol + ' · ' + al.nome}]), []) : (typeof PLAYLIST !== 'undefined' ? PLAYLIST : [])).map(x=>String(x.title || '').toUpperCase()));
const lePainel = sel=>{ const raiz = document.querySelector(sel); if(!raiz) return ['[' + sel + ' não existe]']; const out = [], w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let nd; while((nd = w.nextNode())){ const s = nd.nodeValue.trim(); if(s.length > 2 && nd.parentElement && !/^(SCRIPT|STYLE)$/.test(nd.parentElement.tagName) && !nd.parentElement.closest('[hidden]')) out.push(s); }
  raiz.querySelectorAll('[title],[data-tip],[placeholder],[aria-label]').forEach(e=>e.closest('[hidden]') ||['title', 'data-tip', 'placeholder', 'aria-label'].forEach(a=>{ const v = e.getAttribute(a); if(v) out.push(v); })); return out; };
const painel = async (ref, nome, abre, sel, fecha)=>{ try{ await abre(); await dorme(350); const tx = lePainel(sel), pt = [...new Set(tx.filter(ptq))].filter(s=>!FAIXAS.has(s)); ok(ref, nome + ' em inglês (' + tx.length + ' textos lidos)', tx.length > 0 && pt.length === 0, pt.length ? pt.length + ' em português · ' + amostra(pt, 9) : ''); }catch(e){ ok(ref, nome + ' [exceção]', false, e.message); } try{ if(fecha) await fecha(); else fechaTudo(); }catch(e){} await dorme(150); };
await painel('r232', 'a barra do topo, o rastro e o canto do relógio', async ()=>{}, '#topbar, #topright', async ()=>{});
ok('r232', 'o botão de modo e o rastro falam inglês', /SCENIC MAP|1:1 SCALE/.test(document.getElementById('modebtn').textContent) && /SOLAR SYSTEM/.test(document.getElementById('crumbs') ? document.getElementById('crumbs').textContent : document.getElementById('topbar').textContent), document.getElementById('modebtn').textContent.trim());
await painel('r232', 'as configurações', async ()=>document.getElementById('btncfg').click(), '#cfgpop');
await painel('r232', 'o filtro de camadas', async ()=>document.getElementById('btnfilt').click(), '#filtpop');
await painel('r232', 'o seletor de data', async ()=>document.getElementById('simgo').click(), '#datepop');
await painel('r290', 'a lista de eventos do céu (com as chuvas, os eclipses e as estações)', async ()=>{ document.getElementById('simgo').click(); await dorme(150); document.getElementById('dp_eventos').click(); await dorme(200); EVTF.tempo = 'todos'; evtRender(); }, '#evtpop');
await painel('r232', 'o registro de bordo', async ()=>missOpen(), '#mission');
await painel('r307', 'a aba de conquistas do registro', async ()=>{ missOpen(); await dorme(200); const c = [...document.querySelectorAll('#mission .chip, #mission button')].find(b=>/ACHIEVEMENTS|⬡/.test(b.textContent)); if(c) c.click(); }, '#mission');
await painel('r232', 'a busca com as sugestões', async ()=>findOpen(), '#finder');
await painel('r232', 'a caixinha de rotas do tour', async ()=>tourToggle(), '#tourpop');
await painel('r232', 'a bancada', async ()=>abrirHab('terra'), '#habpop', async ()=>document.getElementById('habpopx').click());
await painel('r232', 'o comparar Terra e Lua', async ()=>openCompare(ALLBODIES.terra, ALLBODIES.lua), '#cmp');
await painel('r300', 'o painel de novidades', async ()=>novoAbre(), '#novopop');
await painel('r232', 'a trilha sonora', async ()=>document.getElementById('btnsnd').click(), '#player');
await painel('r232', 'a ficha da Terra aberta no card', async ()=>{ ACTION('focus', 'terra'); await dorme(300); document.querySelectorAll('#panel .fold, #panel .mk').forEach(e=>{ try{ e.click(); }catch(x){} }); }, '#panel', async ()=>fecharFicha());
await painel('r322', 'a ficha do Sol com o ciclo, as explosões e o radar', async ()=>{ ACTION('focus', 'sol'); await ate(()=>/CYCLE|X-RAY/i.test(document.getElementById('panel').textContent), 12000); }, '#panel', async ()=>fecharFicha());

await painel('r325', 'a ficha de uma estrela do céu (Algol), que é montada do catálogo', async ()=>{ ACTION('estrela', 'algol'); await dorme(450); }, '#panel', async ()=>fecharFicha());
await painel('r325', 'a ficha de uma estrela que é sistema do atlas (Aldebaran)', async ()=>{ ACTION('estrela', 'aldeb'); await dorme(450); }, '#panel', async ()=>fecharFicha());
for(const fk of ['heliopausa', 'zonahab', 'gelo', 'zodiaco', 'centro']) await painel('r325', 'a ficha da fronteira ' + fk, async ()=>{ ST.mapCard = {type:'fronteira', id:fk, act:'fronteira'}; uiSync(); await dorme(300); }, '#panel', async ()=>{ ST.mapCard = null; uiSync(); });
/* 4 · o tour, as conquistas e as tabelas de texto */
{ const ruins = []; for(const k in ROTAS){ const r = ROTAS[k]; const lista = Array.isArray(r) ? r : (r.paradas || r.rota || []); const nome = Array.isArray(r) ? '' : (r.nome || r.t || ''); if(nome && ptq(t(nome))) ruins.push(k + ' (nome): ' + nome);
    for(const p of lista){ let s = ''; try{ s = tourNarra(p) || ''; }catch(e){} if(ptq(s)) ruins.push(k + ': ' + s); } }
  ok('r242', 'as falas das ' + Object.keys(ROTAS).length + ' rotas do tour saem em inglês', ruins.length === 0, ruins.length ? ruins.length + ' falas · ' + amostra(ruins, 4) : ''); }
{ const ruins = Object.keys(CONQ_DESC).filter(k=>ptq(t(CONQ_DESC[k]))); ok('r307', 'as descrições das ' + Object.keys(CONQ_DESC).length + ' conquistas têm inglês', ruins.length === 0, amostra(ruins.map(k=>k + ': ' + CONQ_DESC[k]), 4)); }
{ const ruins = PATENTES.map(p=>p.n || p.nome || p[1] || p).filter(x=>typeof x === 'string' && ptq(t(x))); ok('r307', 'as patentes têm inglês', ruins.length === 0, amostra(ruins, 4)); }
{ const ruins = []; for(const k in FRONTEIRAS){ const f = FRONTEIRAS[k]; const tx = [f.name, f.kind, f.desig].concat((f.quick || []).map(q=>q.join(' : ')), f.facts || [], [f.fict], (f.sections || []).reduce((a, x)=>a.concat([x.t], (x.rows || []).map(r=>[].concat(r).join(' : '))), [])).filter(ptq); if(tx.length) ruins.push(k + ' (' + tx.length + ')'); }
  if(ruins.length) R.notas.push('fichas de fronteira ainda em português no /en: ' + ruins.join(', ')); else ok('r232', 'as fichas das fronteiras (heliopausa, zona habitável, linha de gelo, eclíptica) estão em inglês', true); }
{ const ruins = []; let n = 0; for(const k in CEU_FICHA){ n++; const f = CEU_FICHA[k]; const tx = [f.desig, f.kind, f.fict].concat((f.quick || []).map(q=>q.join(' : ')), f.facts || [], (f.sections || []).reduce((a, x)=>a.concat([x.t], (x.rows || []).map(r=>[].concat(r).join(' : '))), [])); const pt = tx.filter(ptq); if(pt.length) ruins.push(k + ': ' + pt[0]); }
  ok('r330', 'as fichas das ' + n + ' figuras do céu estão em inglês (tipo, dados, seções, curiosidades, ficção)', ruins.length === 0 && n === 25, ruins.length ? ruins.length + ' fichas · ' + amostra(ruins, 5) : ''); }
{ let n = 0; const ruins = []; for(const id in ALLBODIES){ const b = ALLBODIES[id]; for(const m of (b.marcos || [])){ n++; if(ptq(String(m[1]))) ruins.push(id + ': ' + m[1]); if(m[2] && ptq(m[2])) ruins.push(id + ': ' + m[2]); } }
  ok('r330', 'os ' + n + ' marcos das linhas do tempo estão em inglês (o rótulo e a fala)', ruins.length === 0 && n >= 190, ruins.length ? ruins.length + ' textos · ' + amostra(ruins, 5) : '');
  ok('r330', 'as citações históricas voltaram ao original (a Águia pousou)', /The Eagle has landed/.test(ALLBODIES.apollo11.marcos[3][2] || ''), ALLBODIES.apollo11.marcos[3][2]); }

/* 5 · o planetário em inglês */
await tenta('r308', 'planetário em inglês', async ()=>{
  localAbrirPara('terra', true); await ate(()=>LOCAL.on, 8000); await dorme(900);
  const tx = lePainel('#localpop').filter(s=>!/^[A-ZÀ-Ý .'-]{3,}$/.test(s) || !LOCAL_CIDADES.some(c=>c[0].toUpperCase() === s.toUpperCase())), pt = tx.filter(ptq);
  ok('r308', 'o planetário (título, botões, linha de estado, rótulos do céu) está em inglês', /PLANETARIUM/.test(document.getElementById('localtit').textContent) && pt.length === 0, pt.length ? pt.length + ' em português · ' + amostra(pt, 4) : document.getElementById('localtit').textContent);
  document.getElementById('localnoite').click(); await ate(()=>document.getElementById('localcard').classList.contains('on'), 5000); await dorme(2500);
  { const t2 = lePainel('#localcard'), p2 = t2.filter(ptq); ok('r303', 'o card ESTA NOITE (TONIGHT) está em inglês', t2.length > 3 && p2.length === 0, p2.length ? amostra(p2, 4) : t2.length + ' textos'); }
  localFecha();
});
/* 6 · r332 · os fenômenos das luas de Júpiter e os trânsitos de Fobos em inglês */
await tenta('r332', 'o r332 em inglês', async ()=>{
  document.getElementById('dp_eventos').click(); await dorme(250);
  document.querySelector('#evttags button[data-tag=jup]').click(); await dorme(600);
  { const tx = lePainel('#evtpop'), pt = tx.filter(ptq), n = document.querySelectorAll('#evtlista .evx').length;
    ok('r332', 'os ' + n + ' fenômenos das luas de Júpiter e o rodapé estão em inglês', n >= 20 && pt.length === 0 && /IN FRONT OF JUPITER|THE SHADOW OF/.test(document.getElementById('evtlista').textContent), pt.length ? pt.length + ' em português · ' + amostra(pt, 4) : document.querySelector('#evtlista .evx').textContent.slice(0, 80)); }
  document.getElementById('evtpopx').click(); await dorme(200);
  localAbrirPara('marte'); await ate(()=>LOCAL.on, 8000); await dorme(700);
  document.getElementById('localnoite').click(); await ate(()=>document.querySelectorAll('#lctrans button[data-trans]').length >= 1, 9000); await dorme(300);
  { const t2 = lePainel('#localcard'), p2 = t2.filter(ptq); ok('r332', 'o card ESTA NOITE de Marte, com Fobos, Deimos e os trânsitos, está em inglês', /PHOBOS/.test(document.getElementById('localcard').textContent) && p2.length === 0, p2.length ? amostra(p2, 4) : t2.length + ' textos'); }
  localFecha(); LOCAL.mundo = 'terra';
});
/* 7 · r335 · a luneta, o radiante e as sombras duplas em inglês */
await tenta('r335', 'o r335 em inglês', async ()=>{
  SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2026, 11, 14, 5, 30);
  LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await ate(()=>LOCAL.on, 8000); await dorme(900);
  localFicha('geminidas', 'chuva'); await dorme(300);
  { const tx = lePainel('#localcard'), pt = tx.filter(ptq); ok('r335', 'o card da chuva de meteoros está em inglês', /GEMINIDS/.test(document.getElementById('localcard').textContent) && /Dust from PHAETHON/.test(document.getElementById('localcard').textContent) && pt.length === 0, pt.length ? amostra(pt, 4) : tx.length + ' textos'); }
  ok('r335', 'e o nome do radiante no céu também', [...document.querySelectorAll('#locallbls .llbl.rad')].some(e=>e.textContent === 'RADIANT · GEMINIDS'), [...document.querySelectorAll('#locallbls .llbl.rad')].map(e=>e.textContent).join(' | '));
  localNoiteCard(); await dorme(900);
  { const tx = lePainel('#localcard'), pt = tx.filter(ptq); ok('r335', 'o card ESTA NOITE com a chuva e os botões da luneta está em inglês', /METEOR SHOWER TONIGHT/.test(document.getElementById('localcard').textContent) && /► TELESCOPE/.test(document.getElementById('localcard').textContent) && pt.length === 0, pt.length ? amostra(pt, 4) : tx.length + ' textos'); }
  SIMT.data = Date.UTC(2027, 9, 10, 3, 0); await dorme(350); localLuneta('saturno'); await dorme(800);
  { const lg = document.querySelector('#locallbls .llbl.leg'); ok('r335', 'a legenda da luneta em Saturno está em inglês', !!lg && /^SATURNRINGS OPEN 1[234]° · THE SOUTH FACE/.test(lg.textContent) && [...document.querySelectorAll('#locallbls .llbl.pla')].some(e=>e.textContent === 'TITAN'), lg ? lg.textContent : 'sem legenda'); }
  localFecha(); SIMT.data = Date.UTC(2026, 11, 27, 12, 0); await dorme(200);
  document.getElementById('dp_eventos').click(); await dorme(250);
  document.querySelector('#evttags button[data-tag=jup]').click(); await dorme(600);
  { const dup = [...document.querySelectorAll('#evtlista .evx.dup')], tx = lePainel('#evtpop'), pt = tx.filter(ptq);
    ok('r335', 'as sombras duplas dos eventos e o rodapé estão em inglês', dup.length >= 8 && dup.every(b=>/TWO SHADOWS ON JUPITER|THREE SHADOWS ON JUPITER/.test(b.textContent)) && dup.some(b=>/IO AND EUROPA/.test(b.textContent)) && pt.length === 0, pt.length ? amostra(pt, 4) : dup.length + ' duplas'); }
  document.getElementById('evtpopx').click(); await dorme(200);
  SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now();
});
/* 8 · r336 · as conjunções, o VER CHOVER e Netuno na luneta em inglês */
await tenta('r336', 'o r336 em inglês', async ()=>{
  document.getElementById('dp_eventos').click(); await dorme(250);
  document.querySelector('#evttags button[data-tag=conj]').click(); await dorme(800);
  { const it = [...document.querySelectorAll('#evtlista .evx')], tx = lePainel('#evtpop'), pt = tx.filter(ptq);
    ok('r336', 'as conjunções dos eventos e o rodapé estão em inglês', it.length >= 10 && it.every(b=>/ AND .* SIDE BY SIDE · \d+\.\d+° apart, (at dusk|before dawn|all night|in the first half of the night|in the second half of the night)/.test(b.textContent)) && it.some(b=>/^THE MOON AND /.test(b.textContent.replace(b.querySelector('.evd').textContent, '').trim())) && pt.length === 0, pt.length ? amostra(pt, 4) : it.length + ' conjunções'); }
  document.querySelector('#evttags button[data-tag=todos]').click(); await dorme(150); document.getElementById('evtpopx').click(); await dorme(200);
  SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2026, 11, 14, 5, 33);
  LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await ate(()=>LOCAL.on, 8000); await dorme(800);
  localFicha('geminidas', 'chuva'); await dorme(300);
  ok('r336', 'o botão do VER CHOVER está em inglês', /WATCH IT RAIN · 1 s = 1 min/.test((document.getElementById('localcardlapso') || {}).textContent || ''), (document.getElementById('localcardlapso') || {}).textContent);
  localCardFecha(); SIMT.data = Date.UTC(2027, 9, 1, 2, 0); await dorme(400); localLuneta('netuno'); await dorme(800);
  { const lg = document.querySelector('#locallbls .llbl.leg'); ok('r336', 'a legenda da luneta em Netuno e o nome de Tritão estão em inglês', !!lg && /^NEPTUNEDISC OF 2\.4″/.test(lg.textContent) && [...document.querySelectorAll('#locallbls .llbl.pla')].some(e=>e.textContent === 'TRITON'), lg ? lg.textContent : 'sem legenda'); }
  LOCAL.segue = null; LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix(); SIMT.data = Date.UTC(2027, 10, 24, 21, 0); await dorme(350); localNoiteCard(); await dorme(900);
  { const tx = lePainel('#localcard'), pt = tx.filter(ptq), tudo = document.getElementById('localcard').textContent;
    ok('r336', 'o ESTA NOITE com o par lado a lado, Urano e Netuno está em inglês', /SIDE BY SIDE TONIGHT/.test(tudo) && /VENUS AND MARS/.test(tudo) && pt.length === 0, pt.length ? amostra(pt, 4) : tx.length + ' textos'); }
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now();
});
/* 9 · r338 · a agenda, a ocultação e o cometa em inglês */
await tenta('r338', 'o r338 em inglês', async ()=>{
  SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2026, 11, 28, 15, 0);
  LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); await ate(()=>LOCAL.on, 8000); LOCAL.tz = -10800; LOCAL.nuvemErro = true; LOCAL.agCache = null; await dorme(600);
  localNoiteCard(); await dorme(700);
  ok('r338', 'a porta da agenda está em inglês', /CALENDAR · THE NEXT 12 MONTHS FROM HERE/.test((document.getElementById('localcardagenda') || {}).textContent || ''));
  document.getElementById('localcardagenda').click(); await ate(()=>!document.getElementById('lcagcalc') && document.querySelectorAll('#localcard .lc-alvo').length > 5, 20000);
  { const tx = lePainel('#localcard'), pt = tx.filter(ptq), tudo = document.getElementById('localcard').textContent;
    ok('r338', 'a agenda inteira está em inglês: o eclipse, as oposições, a ocultação, as chuvas e os meses', /THE SKY CALENDAR OF THIS PLACE/.test(tudo) && /PARTIAL SOLAR ECLIPSE/.test(tudo) && /the Moon covers 7\d% of the Sun/.test(tudo) && /JUPITER AT OPPOSITION/.test(tudo) && /THE MOON HIDES ANTARES/.test(tudo) && /disappears at 02:00 at the bright limb, reappears at 02:46 at the dark limb/.test(tudo) && /GEMINIDS · PEAK/.test(tudo) && /FEB 2027/.test(tudo) && /VENUS FAR FROM THE SUN/.test(tudo) && pt.length === 0, pt.length ? amostra(pt, 5) : tx.length + ' textos'); }
  localCardFecha(); SIMT.data = Date.UTC(2027, 1, 27, 23, 0); await dorme(300); localNoiteCard(); await dorme(800);
  { const tx = lePainel('#localcard'), pt = tx.filter(ptq), tudo = document.getElementById('localcard').textContent;
    ok('r338', 'o ESTA NOITE com a ocultação está em inglês', /THE MOON HIDES TONIGHT · seen from this place/.test(tudo) && /WATCH IT VANISH IN THE TELESCOPE/.test(tudo) && pt.length === 0, pt.length ? amostra(pt, 4) : tx.length + ' textos'); }
  localFecha(); await dorme(200); SIMT.data = Date.UTC(1997, 3, 1, 17, 0); localAbre(38.72, -9.14); await ate(()=>LOCAL.on, 8000); LOCAL.tz = 3600; LOCAL.nuvemErro = true; await dorme(500); localNoiteCard(); await dorme(800);
  { const tx = lePainel('#localcard'), pt = tx.filter(ptq), tudo = document.getElementById('localcard').textContent;
    ok('r338', 'o ESTA NOITE com o cometa está em inglês', /COMET TONIGHT · the brightness is an estimate/.test(tudo) && /Estimated magnitude -0\.\d\. Naked eye in a dark sky/.test(tudo) && pt.length === 0, pt.length ? amostra(pt, 4) : tx.length + ' textos'); }
  SIMT.data = Date.UTC(1997, 3, 1, 20, 10); localCardFecha(); await dorme(500); localFicha('halebopp', 'corpo'); await dorme(300);
  { const tudo = document.getElementById('localcard').textContent; ok('r338', 'a ficha do cometa no planetário diz o brilho de agora em inglês', /NOW, FROM HERE/.test(tudo) && /estimated magnitude -0\.\d · to the naked eye/.test(tudo) && /4\d° from the Sun · tail of about \d+°/.test(tudo), tudo.replace(/\s+/g, ' ').slice(0, 200)); }
  localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now();
});

/* 10 · r339 · trocar de modo de dentro de outro sistema, em inglês */
await tenta('r339', 'o r339 em inglês', async ()=>{
  const aviso = ()=>document.getElementById('hint').textContent;
  if(ESCR.on){ ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); }
  /* r343 · TRAPPIST-1 ganhou cena 1:1 própria; r344 · os sistemas do censo também; r345 · e Kepler-16: o exemplo de sistema sem ela passa a ser Fomalhaut (o corpo dele é uma nuvem de poeira, sem órbita medida) */
  gotoSystem('m16'); await ate(()=>ST.sys === 'm16' && ACT.kind === 'system' && !FADEIN, 25000); await dorme(700);   /* r350 · Fomalhaut ganhou cena 1:1: agora é a Nebulosa da Águia */
  trocaEscala(); await ate(()=>ESCR.on && ACT.kind === 'system' && ACT.escr && ST.sys === 'sol' && !!VOOLONGE && !FADEIN, 30000); await dorme(900);
  ok('r339', 'o aviso do mapa 1:1 aberto no lugar do sistema está em inglês', /^[A-Z' ]+ · [5-7],\d{3} LIGHT-YEARS FROM HOME · ITS PLACE ON THE 1:1 MAP$/.test(aviso()), aviso());
  document.getElementById('navgo').dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true}));
  await ate(()=>ST.sys === 'm16' && ACT.kind === 'system' && !FADEIN && !VOOCEU, 30000); await dorme(600);
  trocaEscala(); await dorme(700);
  ok('r339', 'dentro do sistema, o aviso do cênico está em inglês', /^SCENIC MAP · THIS SYSTEM IS DRAWN IN BOTH MODES$/.test(aviso()), aviso());
  gotoSystem('m51uls'); await ate(()=>ST.sys === 'm51uls' && ACT.kind === 'system' && !FADEIN, 25000); await dorme(600);
  trocaEscala(); await ate(()=>ESCR.on && ACT.kind === 'system' && ACT.escr && ST.sys === 'sol' && !FADEIN, 30000); await dorme(1500);
  ok('r350', 'o aviso do sistema do Redemoinho, que agora tem lugar no mapa, está em inglês', /^M51-ULS-1 · 28,000,000 LIGHT-YEARS FROM HOME · ITS PLACE ON THE 1:1 MAP$/.test(aviso()), aviso());
  { const linha = (CORRECOES.find(c=>/de dentro de outro sistema/.test(c.l)) || {}).l; ok('r339', 'a linha das correções tem a versão em inglês', !!linha && /from inside another system/.test(t(linha)), linha ? t(linha).slice(0, 80) : 'sem linha'); }
  { const p = [...document.querySelectorAll('#helpcard p')].find(e=>/Two maps/.test(e.textContent)); ok('r339', 'o parágrafo dos dois mapas do manual segue em inglês com a frase nova', !!p && /from inside the others \(nebulae, clusters\), 1:1 opens the map at the place where the system is/.test(p.textContent), p ? p.textContent.slice(0, 90) : 'parágrafo em português ou ausente'); }
  ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null;
  gotoSystem('sol'); await ate(()=>ST.sys === 'sol' && ACT.kind === 'system' && !ACT.escr && !FADEIN, 25000); await dorme(500);
});

/* 11 · r343 · o mapa dos eclipses, a escala 1:1 nos outros sistemas e a passagem dos cometas, em inglês */
await tenta('r343', 'o r343 em inglês', async ()=>{
  const aviso = ()=>document.getElementById('hint').textContent, tx = id=>document.getElementById(id).textContent;
  { const n = NOVIDADES.find(x=>x.b === 'r343'), pt = n ? [n.t].concat(n.ls).map(x=>t(x)).filter(ptq) : ['sem a entrada'];
    ok('r343', 'a novidade do r343 está em inglês', !!n && pt.length === 0 && /THE MAP OF EVERY ECLIPSE/.test(t(n.t)), amostra(pt)); }
  { const l = CORRECOES.find(c=>/Madri, em 12 de agosto/.test(c.l)); ok('r343', 'a linha das correções tem a versão em inglês', !!l && /Madrid, on August 12, 2026/.test(t(l.l))); }
  emapaAbre(Date.UTC(2026, 7, 12, 17, 46), 42.34, -3.70); await ate(()=>!!EMAPA.e && tx('ecllocal').length > 5, 9000); await dorme(200);
  { const cab = document.querySelector('#eclpop .tphead span').textContent, todos = [cab, tx('ecltit'), tx('ecllocal'), tx('eclleg'), tx('eclplan'), tx('eclterra')], pt = todos.filter(ptq);
    ok('r343', 'o mapa do eclipse inteiro em inglês: o título, o lugar, a legenda e os dois botões', pt.length === 0 && /ECLIPSE MAP/.test(cab) && /TOTAL SOLAR ECLIPSE · 12 AUG 2026/.test(todos[1]) && /Maximum at 17:4\d UTC over 65\.\d° N 25\.\d° W/.test(todos[1]) && /TOTAL FROM HERE\. At maximum, at 18:\d\d UTC/.test(todos[2]) && /The darkness lasts about 1 min/.test(todos[2]) && /Bright band/.test(todos[3]) && /SEE IT FROM HERE IN THE PLANETARIUM/.test(todos[4]) && /WATCH THE SHADOW CROSS THE EARTH/.test(todos[5]), amostra(pt) || todos[2].slice(0, 120)); }
  emapaAbre(Date.UTC(2028, 11, 31, 16, 52), -23.55, -46.63); await ate(()=>!!EMAPA.e && !EMAPA.e.solar && tx('ecllocal').length > 5, 9000); await dorme(200);
  { const todos = [tx('ecltit'), tx('ecllocal'), tx('eclleg'), tx('eclterra')], pt = todos.filter(ptq);
    ok('r343', 'o mapa do eclipse da Lua em inglês', pt.length === 0 && /TOTAL LUNAR ECLIPSE · 31 DEC 2028/.test(todos[0]) && /The Moon is overhead at/.test(todos[0]) && /the Moon is below the horizon/.test(todos[1]) && /SEE THE MOON IN THE EARTH.S SHADOW/.test(todos[3]), amostra(pt) || todos[0].slice(0, 120)); }
  emapaFecha();
  EVTF.tag = 'eclipse'; EVTF.tempo = 'tud'; EVTF.q = ''; evtChips(); evtRender(); document.getElementById('evtpop').classList.add('on'); await dorme(200);
  { const linhas = [...document.querySelectorAll('#evtlista .evrow')].map(e=>e.textContent), pt = linhas.filter(ptq).concat(ptq(tx('evtnota')) ? [tx('evtnota')] : []);
    ok('r343', 'a lista dos eclipses calculados e o botão do mapa em inglês (' + linhas.length + ' linhas)', linhas.length > 50 && pt.length === 0 && linhas.some(x=>/HYBRID SOLAR ECLIPSE/.test(x)) && linhas.every(x=>/◐ MAP$/.test(x)) && /2024 to 2039/.test(tx('evtnota')), amostra(pt)); }
  document.getElementById('evtpop').classList.remove('on');
  ACTION('focus', 'mcnaught'); await dorme(500);
  { const b = document.getElementById('cometaver'); ok('r343', 'o botão da passagem do cometa em inglês', !!b && /^◎ SEE THE 2007 PASSAGE IN THE PLANETARIUM$/.test(b.textContent), b ? b.textContent : 'sem botão'); }
  fecharFicha(); await dorme(200);
  if(ESCR.on){ ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); }
  gotoSystem('trappist'); await ate(()=>ST.sys === 'trappist' && ACT.kind === 'system' && !FADEIN, 25000); await dorme(700);
  trocaEscala(); await ate(()=>ESCR.on && ACT.kind === 'system' && !!ACT.escr && ST.sys === 'trappist' && !FADEIN && !PREP.hold, 30000); await dorme(1500);
  { const rt = ACT.labels.filter(L=>L._vis === true).map(L=>L.el.textContent);
    ok('r343', 'TRAPPIST-1 no 1:1 em inglês: o aviso, os nomes 1B a 1H (a letra E sozinha viraria AND) e o rumo do Sol', /^1:1 SCALE · TRAPPIST-1 AT ITS TRUE MEASURES/.test(aviso()) && rt.includes('1E') && !rt.includes('AND') && rt.some(x=>/^TOWARD THE SUN · 40\.7 LIGHT-YEARS/.test(x)), aviso().slice(0, 60) + ' · ' + rt.join('|')); }
  trocaEscala(); await ate(()=>!ESCR.on && ACT.kind === 'system' && !ACT.escr && ST.sys === 'trappist' && !FADEIN, 30000); await dorme(1200);
  ok('r343', 'o aviso da volta ao desenho em inglês', !ptq(aviso()) && aviso().length > 5, aviso());
  { const ps = [...document.querySelectorAll('#helpcard p')].map(e=>e.textContent), a = ps.find(x=>/Two maps/.test(x)), b = ps.find(x=>/Planetarium:/.test(x)), c = ps.find(x=>/System clock/.test(x));
    ok('r343', 'os três parágrafos do manual seguem em inglês com as frases novas', !!a && /TRAPPIST-1, Alpha Centauri, Kepler-16 \(the two stars circling their common center\), Sirius and Procyon \(each with its white dwarf on the measured orbit\), Vega and Fomalhaut \(with their dust disks at the measured size\) and the systems of the exoplanet census also have 1:1 on the inside/.test(a) && !!b && /SEE THE PASSAGE opens the sky of that visit/.test(b) && /each with its MAP/.test(b) && !!c && /the MAP of each one shows the path of the shadow on Earth/.test(c), (a ? 'ok' : 'sem Two maps') + ' · ' + (b ? 'ok' : 'sem Planetarium') + ' · ' + (c ? 'ok' : 'sem System clock')); }
  gotoSystem('sol'); await ate(()=>ST.sys === 'sol' && ACT.kind === 'system' && !ACT.escr && !FADEIN, 25000); await dorme(500);
});

const clicaI = el=>el && el.dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true}));
/* 12 · r344 · o céu de outro sol, a escala 1:1 do censo, o mapa dos trânsitos e o zoom, em inglês */
await tenta('r344', 'o r344 em inglês', async ()=>{
  const aviso = ()=>document.getElementById('hint').textContent, tx = id=>document.getElementById(id).textContent;
  { const n = NOVIDADES.find(x=>x.b === 'r344'), pt = n ? [n.t].concat(n.ls).map(x=>t(x)).filter(ptq) : ['sem a entrada'];
    ok('r344', 'a novidade do r344 está em inglês', !!n && pt.length === 0 && /THE SKY SEEN FROM ANOTHER SUN/.test(t(n.t)), amostra(pt)); }
  { const l = CORRECOES.find(c=>/2024 YR4 nunca passava de um ponto/.test(c.l)); ok('r344', 'a linha das correções (o zoom nos corpos pequenos) tem a versão em inglês', !!l && /a 60-meter rock like 2024 YR4/.test(t(l.l))); }
  { clicaI(document.getElementById('btnhelp')); await dorme(300); const ps = [...document.querySelectorAll('#helpcard p')].map(e=>e.textContent);
    ok('r344', 'os três parágrafos do manual seguem em inglês com as frases novas', ps.some(x=>/systems of the exoplanet census also have 1:1 on the inside/.test(x) && /even a 60-meter rock/.test(x)) && ps.some(x=>/From another sun, the neighboring stars change place/.test(x)) && ps.some(x=>/transits of Mercury and Venus \(with a MAP too/.test(x)), ps.filter(x=>/Two maps|Planetarium:|System clock/.test(x)).map(x=>x.slice(0, 40)).join(' | '));
    document.getElementById('help').classList.remove('on'); }
  /* o mapa de um trânsito */
  emapaAbre(Date.UTC(2032, 10, 13, 8, 54), 30.04, 31.24); await ate(()=>!!EMAPA.e && !!EMAPA.e.trans && tx('ecllocal').length > 5, 9000); await dorme(200);
  { const todos = [tx('eclcab'), tx('ecltit'), tx('ecllocal'), tx('eclleg'), tx('eclplan')], pt = todos.filter(ptq);
    ok('r344', 'o mapa do trânsito inteiro em inglês', pt.length === 0 && /TRANSIT MAP/.test(todos[0]) && /TRANSIT OF MERCURY · 13 NOV 2032/.test(todos[1]) && /touches the edge of the Sun at 06:41 UTC/.test(todos[1]) && /ALL OF IT FROM HERE/.test(todos[2]) && /where the whole transit can be seen/.test(todos[3]), amostra(pt) || todos[2].slice(0, 120)); }
  EMAPA.lat = 35.68; EMAPA.lon = 139.69; emapaLocal();
  ok('r344', 'de Tóquio, só o começo: a frase em inglês', /PART OF IT FROM HERE/.test(tx('ecllocal')) && /\d\d:\d\d to \d\d:\d\d on your clock/.test(tx('ecllocal')) && !ptq(tx('ecllocal')), tx('ecllocal').slice(0, 160));
  emapaFecha();
  EVTF.tag = 'transito'; EVTF.tempo = 'tud'; EVTF.q = ''; evtChips(); evtRender(); document.getElementById('evtpop').classList.add('on'); await dorme(200);
  { const linhas = [...document.querySelectorAll('#evtlista .evrow')].map(e=>e.textContent), pt = linhas.filter(ptq);
    ok('r344', 'a lista dos trânsitos em inglês (' + linhas.length + ' linhas)', linhas.length === 12 && pt.length === 0 && linhas.some(x=>/TRANSIT OF VENUS/.test(x)) && linhas.every(x=>/◐ MAP$/.test(x)), amostra(pt) || linhas[0]); }
  document.getElementById('evtpop').classList.remove('on');
  /* a cena 1:1 de um sistema do censo */
  if(!ESCR.on){ ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); }
  gotoSystem('pegasi51'); await ate(()=>ST.sys === 'pegasi51' && ACT.kind === 'system' && !!ACT.escr && !FADEIN && !PREP.hold, 40000); await dorme(700);
  ok('r344', 'o aviso da cena 1:1 do censo em inglês', /^1:1 SCALE · THE CENSUS MEASUREMENTS · 51 PEGASI · each planet where its measured transit puts it$/.test(aviso()), aviso());
  /* o céu de outro sol */
  ESCR.on = false; store.set('carto:escr', '0'); cfgSync();
  gotoSystem('trappist'); await ate(()=>ST.sys === 'trappist' && ACT.kind === 'system' && !ACT.escr && !FADEIN && !PREP.hold, 40000); await dorme(500);
  ACTION('focus', 't1e'); await dorme(500);
  { const b = document.getElementById('btnlocal'); ok('r344', 'o botão do céu visto de TRAPPIST-1e em inglês', !!b && /^◎ THE SKY SEEN FROM TRAPPIST-1E$/.test(b.textContent), b ? b.textContent : 'sem botão');
    if(b) clicaI(b); else localAbrirPara('t1e'); }
  await ate(()=>LOCAL.on && !!LOCAL.ceuX, 15000); await dorme(1200);
  { LOCAL.az = 270; LOCAL.alt = 18; LOCAL.ultimo = 0; await dorme(700);
    const rot = [...document.querySelectorAll('#locallbls .llbl')].map(x=>x.textContent), todos = [tx('localtit'), tx('localinfo')].concat(rot), pt = todos.filter(ptq);
    ok('r344', 'o planetário de TRAPPIST-1e em inglês: o título, a linha de estado e os nomes', pt.length === 0 && /PLANETARIUM OF TRAPPIST-1E/.test(todos[0]) && /STAR AT 18°/.test(todos[1]) && rot.some(x=>/^TRAPPIST-1/.test(x)), amostra(pt) || todos[1].slice(0, 120));
    clicaI(document.getElementById('localnoite')); await dorme(300);
    ok('r344', 'o aviso do ESTA NOITE num mundo preso pela maré em inglês', /THE SKY DOES NOT TURN HERE/.test(aviso()), aviso()); }
  localFecha(); await dorme(300); fecharFicha();
  gotoSystem('sol'); await ate(()=>ST.sys === 'sol' && ACT.kind === 'system' && !FADEIN, 25000); await dorme(500);
});

/* 13 · r344 · os lugares do planetário em inglês (a varredura que a pergunta dele pediu: 'como estamos no inglês?') */
await tenta('r344', 'os lugares em inglês', async ()=>{
  const sitios = LOCAL_SITIOS.marte.concat(LOCAL_SITIOS.lua, LOCAL_SITIOS.t1e), pt = sitios.map(c=>tLugar(c[0])).filter(ptq);
  ok('r344', 'as cidades com nome próprio em inglês e os sítios de Marte, da Lua e dos mundos presos têm tradução; Natal continua Natal', tLugar('Londres') === 'London' && tLugar('Tóquio') === 'Tokyo' && tLugar('Cidade do Cabo') === 'Cape Town' && tLugar('Natal') === 'Natal' && pt.length === 0, amostra(pt));
  localAbre(-23.55, -46.63); await ate(()=>LOCAL.on, 6000); await dorme(300);
  localMapaGrande(true); await dorme(250);
  { const q = document.getElementById('lmgq'); q.value = 'lond'; q.dispatchEvent(new Event('input', {bubbles:true})); await dorme(250);
    ok('r344', 'a busca do mapa grande acha London (e também por Londres)', /London/.test(document.getElementById('lmglista').textContent), document.getElementById('lmglista').textContent.slice(0, 60));
    q.value = 'toquio'; q.dispatchEvent(new Event('input', {bubbles:true})); await dorme(250);
    ok('r344', 'quem digita o nome em português acha a cidade com o nome em inglês', /Tokyo/.test(document.getElementById('lmglista').textContent), document.getElementById('lmglista').textContent.slice(0, 60)); }
  localMapaGrande(false); localFecha(); await dorme(250);
  emapaAbre(Date.UTC(2032, 10, 13, 8, 54), 38.72, -9.14); await ate(()=>!!EMAPA.e && document.getElementById('ecllocal').textContent.length > 5, 9000); await dorme(150);
  ok('r344', 'o lugar tocado no mapa de um eclipse ou de um trânsito diz Lisbon', /^Lisbon · /.test(document.getElementById('ecllocal').textContent), document.getElementById('ecllocal').textContent.slice(0, 40));
  emapaFecha();
});

/* 14 · r345 · as anãs vizinhas, Kepler-16 e o céu de qualquer sistema, em inglês */
await tenta('r345', 'o r345 em inglês', async ()=>{
  { const ruins = []; for(const v of ANAS_VIZ){ const f = fichaEstrela(v[0]); const tx = [f.name, f.desig, f.kind].concat(f.quick.map(q=>t(q[0]) + ' : ' + q[1]), f.sections[0].rows.map(r=>r.join(' : ')), f.facts); const pt = tx.filter(ptq); if(pt.length) ruins.push(v[0] + ': ' + pt[0]); }
    ok('r345', 'as fichas das 79 anãs vizinhas estão em inglês', ruins.length === 0, ruins.length + ' · ' + amostra(ruins, 4)); }
  { const f = fichaEstrela('viz_estreladeluyten');
    ok('r345', 'a Estrela de Luyten vira Luyten’s Star, uma red dwarf, com a distância em light-years', f.name === 'LUYTEN’S STAR' && /^RED DWARF/.test(f.desig) && /light-years/.test(f.quick[0][1]) && /times fainter than the Sun/.test(f.sections[0].rows.map(r=>r[1]).join(' ')), f.name + ' · ' + f.desig + ' · ' + f.quick[0][1]); }
  ok('r345', 'o aviso da cena 1:1 de Kepler-16 tem tradução', /^1:1 SCALE · KEPLER-16 AT TRUE MEASURE/.test(t(ESCR_SIS.kepler16.hint)), t(ESCR_SIS.kepler16.hint).slice(0, 60));
  localAbrirPara('siriusa', true); await ate(()=>LOCAL.on && LOCAL.mundo === 'siriusa' && !!LOCAL.p6a && !!LOCAL.c6eq, 15000); await dorme(900);
  { const tit = document.getElementById('localtit').textContent, av = document.getElementById('hint').textContent, lb = Array.from(document.querySelectorAll('#localpop .llbl')).map(e=>e.textContent).filter(ptq);
    ok('r345', 'o céu de perto de Sírius em inglês: o título, o aviso de chegada e os nomes do céu', /THE SKY FROM NEAR SIRIUS A/.test(tit) && /FROM NEAR SIRIUS A · 8\.6 LIGHT-YEARS FROM HOME · [\d,]+ OF THE [\d,]+ STARS OF OUR SKY CAN BE SEEN FROM HERE · THE SUN HAS MAGNITUDE 1\.9/.test(av) && lb.length === 0, tit + ' | ' + av.slice(0, 120) + ' | ' + amostra(lb, 3)); }
  localFecha(); await dorme(250);
  ok('r345', 'os lugares dos mundos que giram têm nome em inglês', tLugar('Equador') === 'Equator' && tLugar('Polo sul') === 'South pole');
  ACTION('focus', 'siriusa'); await dorme(400);
  ok('r345', 'a porta do céu na ficha de uma estrela está em inglês', /THE SKY SEEN FROM NEAR/.test((document.getElementById('btnlocal') || {textContent:''}).textContent), (document.getElementById('btnlocal') || {textContent:'sem botão'}).textContent);
  fecharFicha(); await dorme(200);
});

/* r346 · os textos novos em inglês: a cena 1:1 das estrelas, a chegada a uma galáxia vizinha e o céu com o catálogo Gaia */
await tenta('r346', 'os textos do r346 em inglês', async ()=>{
  ok('r346', 'o aviso da cena 1:1 de Sírius tem tradução', /^1:1 SCALE · SIRIUS AT TRUE MEASURE/.test(t(ESCR_SIS.sirius.hint)) && /^1:1 SCALE · PROCYON AT TRUE MEASURE/.test(t(ESCR_SIS.procyon.hint)), t(ESCR_SIS.sirius.hint).slice(0, 60));
  { const h = escrCfg('betelgeuse').hint; ok('r346', 'o aviso de Betelgeuse no tamanho de verdade sai em inglês, com os planetas pelo nome inglês', /^1:1 SCALE · BETELGEUSE AT TRUE SIZE · THE RINGS ARE ORBITS OF PLANETS OF OUR SUN, FOR COMPARISON · THE ORBITS THAT WOULD FIT INSIDE IT: MERCURY, VENUS, EARTH, MARS$/.test(h), h); }
  ok('r346', 'o rótulo do anel de comparação e a explicação dele', t('ÓRBITA DE') === 'ORBIT OF' && t('NO NOSSO SOL') === 'AT OUR SUN' && !ptq(t('ESTE ANEL NÃO EXISTE AQUI: É A ÓRBITA DE UM PLANETA DO NOSSO SISTEMA, DESENHADA EM VOLTA DESTA ESTRELA PARA DAR A MEDIDA')));
  ok('r346', 'a chegada a uma galáxia vizinha e o céu com o catálogo Gaia', !ptq(t('{n} · {d} ANOS-LUZ DE CASA · APROXIME O ZOOM: OS LUGARES DO ATLAS APARECEM PELO NOME · ESC VOLTA PARA O SOL')) && /GAIA CATALOG/.test(t('O CATÁLOGO GAIA MOSTRA {n} ESTRELAS A OLHO NU DAQUI')) && !ptq(t('AS FIGURAS DO NOSSO CÉU NÃO VALEM AQUI')));
  { const n = NOVIDADES.find(x=>x.b === 'r346'); ok('r346', 'a novidade do r346 está em inglês', !!n && !ptq(t(n.t)) && n.ls.every(l=>!ptq(t(l))), n ? t(n.t) : 'sem novidade'); }
});
