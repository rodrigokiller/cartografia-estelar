//@ hash=sistema=sol
//@ lang=pt-BR
//@ tempo=120
/* O ATLAS: tudo o que é CONTEÚDO entregue (corpos, luas, fichas, seções, sistemas, rotas, bancadas, eventos,
   conquistas, patentes). Não mexe na cena: confere os dados e o card renderizado. */
const B = id=>ALLBODIES[id];
const sec = (id, re)=>!!(B(id) && (B(id).sections || []).some(s=>re.test(s.t)));
const txt = id=>B(id) ? JSON.stringify([B(id).kind, B(id).quick, B(id).sections, B(id).facts, B(id).fict]) : '';
const lua = (pai, ids)=>ids.every(i=>B(i) && B(i)._parent === pai && (B(pai).moons || []).some(m=>m.id === i));
const ficha = ids=>ids.filter(i=>!(B(i) && B(i).quick && B(i).quick.length >= 3 && (B(i).sections || []).length && (B(i).facts || []).length));

/* luas e corpos novos, build a build */
ok('r288', 'Netuno: Náiade, Talassa e Despina (8 luas)', lua('netuno', ['naiade', 'talassa', 'despina']) && B('netuno').moons.length === 8, B('netuno').moons.length + ' luas');
ok('r288', 'Urano: Bianca, Créssida e Julieta (11 luas)', lua('urano', ['bianca', 'cressida', 'julieta']) && B('urano').moons.length === 11, B('urano').moons.length + ' luas');
ok('r288', 'Talassa conta a dança de esquiva com Náiade', /73:69|esquiva/i.test(txt('talassa') + txt('naiade')));
ok('r285', 'Saturno: Jano, Epimeteu, Telesto e Calipso (16 luas)', lua('saturno', ['jano', 'epimeteu', 'telesto', 'calipso']) && B('saturno').moons.length === 16, B('saturno').moons.length + ' luas');
ok('r285', 'Saturno diz 274 confirmadas e 4 co-orbitais', /274 CONFIRMADAS.*4 CO-ORBITAIS/.test(B('saturno').moonsMeta), B('saturno').moonsMeta);
ok('r282', 'Pons-Brooks e ATLAS G3 no Sistema Solar, com linha do tempo', B('ponsbrooks') && B('atlasg3') && temLinhaDoTempo(B('ponsbrooks')) && temLinhaDoTempo(B('atlasg3')));
ok('r281', 'Fobos tem a seção A MMX', sec('fobos', /MMX/));
ok('r281', 'Terra tem a seção AS CHUVAS DE METEOROS com as dez chuvas', sec('terra', /CHUVAS DE METEOROS/) && (B('terra').sections.find(s=>/CHUVAS/.test(s.t)).rows.length >= 10), (B('terra').sections.find(s=>/CHUVAS/.test(s.t)) || {rows:[]}).rows.length + ' linhas');
ok('r279', 'Wirtanen, Giacobini-Zinner e Tuttle com ficha e linha do tempo', ['wirtanen', 'giacobini', 'tuttle'].every(i=>B(i) && temLinhaDoTempo(B(i))) && !ficha(['wirtanen', 'giacobini', 'tuttle']).length);
ok('r278', 'Queta em Euríbates, Menécio em Pátroclo, Selam em Dinkinesh', lua('eurybates', ['queta']) && lua('patroclus', ['menoetius']) && lua('dinkinesh', ['selam']));
ok('r275', 'Éris tem Disnomia e a seção A PESAGEM', lua('eris', ['disnomia']) && sec('eris', /PESAGEM/));
ok('r274', 'Troianos Euríbates, Heitor e Pátroclo, e a sonda Lucy', ['eurybates', 'hektor', 'patroclus', 'lucy'].every(i=>!!B(i)) && temLinhaDoTempo(B('lucy')));
ok('r273', 'A Parker tem linha do tempo', temLinhaDoTempo(B('parker')));
ok('r271', 'Hígia e Interamnia no cinturão', !!B('higia') && !!B('interamnia') && !ficha(['higia', 'interamnia']).length);
ok('r270', 'JUICE, Europa Clipper e Parker', ['juice', 'clipper', 'parker'].every(i=>!!B(i)) && temLinhaDoTempo(B('juice')) && temLinhaDoTempo(B('clipper')));
ok('r269', 'ISS: seções OS MÓDULOS e A APOSENTADORIA', sec('iss', /MÓDULOS/) && sec('iss', /APOSENTADORIA/));
ok('r268', 'Skylab, Mir e Tiangong', ['skylab', 'mir', 'tiangong'].every(i=>!!B(i)) && B('skylab').morto && B('mir').morto && !B('tiangong').morto);
ok('r267', 'Hyakutake e McNaught com linha do tempo', ['hyakutake', 'mcnaught'].every(i=>B(i) && temLinhaDoTempo(B(i))));
ok('r266', 'Júpiter: Métis e Tebe, e a seção OS ANÉIS', lua('jupiter', ['metis', 'tebe']) && sec('jupiter', /ANÉIS/));
ok('r266', 'os quatro gigantes têm a seção dos anéis', ['jupiter', 'saturno', 'urano', 'netuno'].every(i=>sec(i, /ANÉIS/)));
ok('r263', 'Netuno: Galateia e Larissa, e OS ANÉIS E OS ARCOS', lua('netuno', ['galateia', 'larissa']) && sec('netuno', /ARCOS/));
ok('r258', 'Saturno: Pan, Prometeu e Pandora', lua('saturno', ['pan', 'prometeu', 'pandora']));
ok('r256', 'Urano: Puck, Cordélia e Ofélia', lua('urano', ['puck', 'cordelia', 'ofelia']));
ok('r255', 'Faetonte e Thatcher', !!B('faetonte') && !!B('thatcher') && temLinhaDoTempo(B('thatcher')));
ok('r249', 'Encke e Tempel-Tuttle', ['encke', 'tempeltuttle'].every(i=>B(i) && temLinhaDoTempo(B(i))));
ok('r244', 'Apophis com a passagem de 2029 na ficha', /2029/.test(txt('apophis')));
ok('r241', 'Swift-Tuttle com linha do tempo', temLinhaDoTempo(B('swift')));
ok('r240', 'Bennu e Ryugu com as missões de amostra', /OSIRIS/.test(txt('bennu')) && /Hayabusa/.test(txt('ryugu')));
ok('r237', '3I/ATLAS com linha do tempo', B('atlas3i') && temLinhaDoTempo(B('atlas3i')));
ok('r236', 'Plutão com as cinco luas', lua('plutao', ['caronte', 'estige', 'nix', 'cerbero', 'hidra']));
ok('r235', 'Tsuchinshan-ATLAS com linha do tempo', B('tsuchinshan') && temLinhaDoTempo(B('tsuchinshan')));
ok('r234', 'Amalteia e Himalia em Júpiter, Proteu e Nereida em Netuno', lua('jupiter', ['amalteia', 'himalia']) && lua('netuno', ['proteu', 'nereida']));
ok('r229', 'Hipérion e Febe (retrógrada) em Saturno', lua('saturno', ['hiperion', 'febe']) && !!B('febe').retro);
ok('r160', 'Ariel e Umbriel em Urano, Jápeto em Saturno', lua('urano', ['ariel', 'umbriel']) && lua('saturno', ['japeto']));
ok('r259', 'Halley: linha do tempo desde 1682 e a seção AS PASSAGENS', sec('halley', /PASSAGENS/) && (B('halley').marcos || []).length >= 7 && /1682/.test(JSON.stringify(B('halley').marcos[0])), (B('halley').marcos || []).length + ' marcos');
ok('r316', 'Artemis II como voou (1 a 11 ABR 2026, 406.771 km)', /406\.771/.test(txt('artemis2')) && /Integrity/.test(txt('artemis2')));
ok('r320', 'Sol tem a seção O CICLO SOLAR', sec('sol', /CICLO SOLAR/));
ok('r127', 'Lua tem a seção AS VISITAS', sec('lua', /VISITAS/));
ok('r117', 'Sedna tem a seção da Oort interna', sec('sedna', /OORT/));
{ const sem = ficha(Object.keys(ALLBODIES).filter(i=>!B(i).exo && !B(i).region)); ok('geral', 'todo corpo do atlas tem quick, seções e curiosidades', sem.length === 0, sem.slice(0, 12).join(' ')); }
ok('r299', 'contadores: 255 corpos (com NGC 604 e a nuvem dele, do r350) e 7 galáxias, sem duplicados', atlasTotal() === 255 && GALAXIES.length === 7 && new Set(GALAXIES.map(g=>g.id)).size === 7 && new Set(STARSYS.map(s=>s.id)).size === STARSYS.length, atlasTotal() + ' corpos · ' + GALAXIES.length + ' galáxias · ' + sysTotal() + ' sistemas');

/* sistemas */
ok('r252', 'HD 80606, WASP-76 e PSR J1719 como sistemas', ['hd80606', 'wasp76', 'psrj1719'].every(k=>SYS[k] && SYS[k].bodies.length >= 1 && STARSYS.some(s=>s.id === k)));
ok('r252', 'HD 80606 b tem a órbita de cometa desenhada (elipse)', (()=>{ const b = SYS.hd80606.bodies[0]; return !!(b && b.orbita && b.orbita.afel/b.orbita.peri > 3); })());
ok('r257', 'Procyon (com a anã branca), Altair e Deneb', ['procyon', 'altair', 'deneb'].every(k=>!!SYS[k]) && !!B('procyonb'));
ok('r220', 'Polaris é sistema navegável', !!SYS.polaris);
ok('r215', 'Aldebaran, Rigel e Antares', ['aldebaran', 'rigel', 'antares'].every(k=>!!SYS[k]));
ok('r180', 'Sgr A* com S2, S38 e S62', !!SYS.sgra && SYS.sgra.bodies.length >= 3, SYS.sgra ? SYS.sgra.bodies.map(b=>b.id).join(' ') : '');
ok('geral', 'todo sistema tem marcador na galáxia e card', Object.keys(SYS).every(k=>SYS[k].card && STARSYS.some(s=>s.id === k)));

/* o céu */
ok('r260', '25 figuras no céu, com os dois triângulos', Object.keys(CEU_LINHAS).length === 25 && !!CEU_LINHAS.triverao && !!CEU_LINHAS.triinverno && !!CEU_FICHA.triverao && !!CEU_FICHA.triinverno, Object.keys(CEU_LINHAS).length);
ok('r138', 'toda figura do céu tem ficha', Object.keys(CEU_LINHAS).every(k=>CEU_FICHA[k] && CEU_FICHA[k].sections && CEU_FICHA[k].sections.length >= 2));
ok('r142', 'toda estrela do céu tem nome e distância', ESTRELAS_CEU.every(e=>CEU_NOME[e[0]] && CEU_LY[e[0]] > 0), ESTRELAS_CEU.length + ' estrelas');
{ const f = fichaEstrela('sirius'); ok('r142', 'ficha de Sírius: distância, classe e ENTRAR no sistema', !!(f && f.quick && f.quick.length >= 4), f ? f.quick.map(q=>q[0]).join(', ') : ''); }

/* rotas do tour: todo id existe e toda parada tem fala */
{ const ruins = [];
  for(const k in ROTAS) for(const p of ROTAS[k].lista){
    if(p.corpo && !B(p.corpo)) ruins.push(k + ':corpo ' + p.corpo);
    if(p.sis && !SYS[p.sis]) ruins.push(k + ':sis ' + p.sis);
    if(p.gal && !GALAXIES.some(g=>g.id === p.gal)) ruins.push(k + ':gal ' + p.gal);
    if(p.constel && !CEU_LINHAS[p.constel]) ruins.push(k + ':constel ' + p.constel);
    if(p.fundo && !SYS[p.fundo] && !galDe(p.fundo)) ruins.push(k + ':fundo ' + p.fundo);   /* r352 */
    let fala = ''; try{ fala = tourNarra(p); }catch(e){ fala = ''; }
    if(!fala) ruins.push(k + ':sem fala ' + JSON.stringify(p).slice(0, 40));
  }
  ok('geral', '11 rotas no tour, toda parada com destino válido e fala', Object.keys(ROTAS).length === 11 && !ruins.length, ruins.slice(0, 5).join(' | ') || Object.keys(ROTAS).map(k=>k + ' ' + ROTAS[k].lista.length).join(' · ')); }
ok('r254', 'rota AS CHUVAS DE ESTRELAS com cinco paradas', ROTAS.chuvas && ROTAS.chuvas.lista.length === 5);
ok('r243', 'rota MUNDOS DE ÁGUA com nove oceanos e o fecho', ROTAS.aguas.lista.length === 10 && ['calisto', 'mimas', 'dione', 'tritao', 'ceres'].every(i=>ROTAS.aguas.lista.some(p=>p.corpo === i)));
ok('r237', 'rota AS VIAJANTES passa pelo 3I/ATLAS e pelo Tsuchinshan', ['atlas3i', 'tsuchinshan'].every(i=>ROTAS.viajantes.lista.some(p=>p.corpo === i)));
ok('r128', 'rota A CORRIDA DA LUA com dez paradas, incluindo o SLIM', ROTAS.corrida.lista.length === 10 && ROTAS.corrida.lista.some(p=>p.corpo === 'slim'));

/* bancadas prontas */
{ const g = k=>HAB_GRUPOS.find(x=>x[0] === k), falta = [];
  for(const x of HAB_GRUPOS) if(x[2]) for(const i of x[2]) if(!B(i)) falta.push(x[0] + ':' + i);
  ok('r211', 'bancadas prontas: todo corpo existe', !falta.length, falta.join(' '));
  ok('r257', 'bancada AS ESTRELAS com dez degraus', g('estrelas') && g('estrelas')[2].length === 10);
  ok('r268', 'bancada AS ESTAÇÕES ESPACIAIS com as quatro', g('estacoes') && ['skylab', 'mir', 'iss', 'tiangong'].every(i=>g('estacoes')[2].includes(i)));
  ok('r243', 'bancada MUNDOS OCEÂNICOS com dez corpos', g('oceanos') && g('oceanos')[2].length === 10);
  ok('r211', 'bancadas LUAS DE JÚPITER e TRAPPIST-1', !!g('jupluas') && !!g('trappist')); }

/* tamanhos: a comparação e a bancada precisam do diâmetro */
{ /* seis corpos não têm tamanho MEDIDO e ficam de fora de propósito: o núcleo dos cometas Thatcher, ATLAS G3 e Tsuchinshan nunca foi resolvido, Dagon é uma nuvem de poeira, e as estrelas S38 e S62 não têm raio publicado */
  const SEM_MEDIDA = ['thatcher', 'atlasg3', 'tsuchinshan', 'fomalhautb', 's38estrela', 's62estrela'];
  const sem = Object.values(ALLBODIES).filter(b=>!b.exo && b.visual && !b.sonda && !b.satelite && !b.foguete && !b.nave && !b.region && !parseDia(b)).map(b=>b.id).filter(i=>!SEM_MEDIDA.includes(i));
  ok('r293', 'todo corpo com tamanho medido tem diâmetro legível (comparar e bancada)', sem.length === 0, sem.slice(0, 14).join(' ') || 'só os 6 sem medida ficam de fora'); }
{ const d = id=>{ const p = parseDia(B(id)); return p ? p.km : 0; };
  perto('r293', 'parseDia: Terra', d('terra'), 12742, 20, ' km'); perto('r293', 'parseDia: Hipérion pega o eixo maior', d('hiperion'), 360, 5, ' km'); perto('r293', 'parseDia: Haumea pega o eixo maior', d('haumea'), 2100, 250, ' km'); }

/* eventos do céu */
{ const E = EVENTOS, acha = re=>E.filter(e=>re.test(e.t)), dia = e=>new Date(e.d).toISOString().slice(0, 16);
  const eq = acha(/EQUINÓCIO/).find(e=>/^2026-09/.test(e.d));
  ok('r302', 'equinócio de setembro de 2026 em 23 SET 00:05 UTC', eq && dia(eq) === '2026-09-23T00:05', eq ? dia(eq) : 'não achei');
  const sd = acha(/SOLSTÍCIO/).find(e=>/^2027-12/.test(e.d));
  ok('r302', 'solstício de dezembro de 2027 em 22 DEZ 02:42 UTC', sd && Math.abs(new Date(sd.d) - Date.UTC(2027, 11, 22, 2, 42)) < 4*60000, sd ? dia(sd) : 'não achei');
  const jp = acha(/OPOSIÇÃO DE JÚPITER/).find(e=>/^2027/.test(e.d));
  ok('r290', 'oposição de Júpiter em 11 FEV 2027', jp && /^2027-02-1[01]/.test(jp.d), jp ? jp.d : 'não achei');
  const ap = acha(/APOPHIS/)[0]; ok('r244', 'Apophis em 13 ABR 2029 21:46 UTC', ap && dia(ap) === '2029-04-13T21:46', ap ? dia(ap) : 'não achei');
  ok('r281', 'evento MMX DECOLA PARA FOBOS', acha(/MMX/).length === 1, acha(/MMX/).map(e=>e.d).join());
  ok('r316', 'eventos das sondas: JUICE, Voyager 1 a um dia-luz e Clipper', acha(/JUICE/).length >= 1 && acha(/DIA-LUZ/).length === 1 && acha(/CLIPPER/).length >= 1);
  ok('r253', 'picos das chuvas de meteoros, dez por ano', acha(/./).filter(e=>e.g === 'chuva').length >= 40, acha(/./).filter(e=>e.g === 'chuva').length + ' eventos');
  ok('r255', 'Gemínidas e Líridas catalogam o corpo pai', acha(/GEMÍNIDAS/).every(e=>e.c === 'faetonte') && acha(/LÍRIDAS/).every(e=>e.c === 'thatcher'));
  ok('r279', 'Dracônidas e Ursídeas nos eventos', acha(/DRACÔNIDAS/).length >= 4 && acha(/URSÍDEAS/).length >= 4);
  ok('r111', 'trânsito de Mercúrio de 13 NOV 2032', acha(/TRÂNSITO DE MERCÚRIO/).some(e=>/^2032-11-13/.test(e.d)));
  const p67 = acha(/67P/)[0]; ok('r325', 'periélio do 67P em 9 ABR 2028 (a órbita de hoje, do JPL)', p67 && /^2028-04-09/.test(p67.d), p67 ? p67.d : '');
  const ecl = acha(/ECLIPSE/); ok('r173', 'eclipses no catálogo até 2029, todos com instante', ecl.length >= 8 && ecl.every(e=>/T\d\d:\d\d/.test(e.d)), ecl.length + ' eclipses');
  const invalidos = E.filter(e=>!isFinite(new Date(e.d).getTime()) || (e.c && !B(e.c))); ok('geral', 'todo evento tem data válida e corpo existente', !invalidos.length, invalidos.slice(0, 4).map(e=>e.t).join(' | '));
  const passados = E.filter(e=>e.g !== 'chuva' && e.g !== 'estacao' && new Date(e.d) < Date.now()).length, futuros = E.filter(e=>new Date(e.d) > Date.now()).length;
  ok('geral', 'ainda há eventos FUTUROS no catálogo', futuros >= 25, futuros + ' futuros · ' + passados + ' já passaram (fora chuvas e estações)');
  R.notas.push('próximos eventos: ' + E.filter(e=>new Date(e.d) > Date.now()).sort((a, b)=>new Date(a.d) - new Date(b.d)).slice(0, 5).map(e=>e.d.slice(0, 10) + ' ' + e.t.slice(0, 38)).join(' | ')); }

/* linhas do tempo: marcos com data válida e dentro do intervalo */
{ const ruins = []; let n = 0;
  for(const b of Object.values(ALLBODIES)){ if(!b.marcos || !temLinhaDoTempo(b)) continue; n++;
    for(const m of b.marcos){ const ms = marcoMs(m); if(!isFinite(ms)) ruins.push(b.id + ':' + m[0]); } }
  ok('r316', 'todo marco de linha do tempo tem data legível', !ruins.length, ruins.slice(0, 6).join(' ') || n + ' linhas do tempo'); }
{ const R0 = window.EFEM_RESUMO || {}; const ids = Object.keys(R0);
  ok('r316', 'o resumo das rotas do JPL está carregado', ids.length >= 25, ids.length + ' trajetórias');
  const semArq = Object.values(ALLBODIES).filter(b=>temLinhaDoTempo(b) && !b.foguete && !R0[b.id] && !b.exo).map(b=>b.id);
  R.notas.push('linhas do tempo sem rota do JPL (seguem pelo Kepler do mapa): ' + (semArq.join(' ') || 'nenhuma')); }

/* registro de bordo: conquistas, patentes, onde chegamos */
ok('r307', '38 conquistas, todas com descrição', Object.keys(CONQ_DESC).length === 38 && Object.values(CONQ_DESC).every(d=>d && d.length > 10), Object.keys(CONQ_DESC).length);
ok('r307', '13 patentes, a última no total do catálogo', PATENTES.length === 13 && PATENTES[12].t === 'GUARDIÃO DO CATÁLOGO', PATENTES.length);
ok('r307', 'ONDE CHEGAMOS: 84 corpos, todos existem', ALCANCADOS.size === 84 && [...ALCANCADOS].every(i=>!!B(i)), [...ALCANCADOS].filter(i=>!B(i)).join(' ') || ALCANCADOS.size);
ok('r307', 'promoção compara o degrau, não o nome', typeof patenteIdx === 'function' && patenteIdx(0, 252) === 0 && patenteIdx(100, 252) === 8 && patenteIdx(252, 252) === 13, 'degrau de 100 corpos: ' + patenteIdx(100, 252));

/* novidades, correções e manual */
ok('r300', 'toda novidade tem build, data, título e linhas', NOVIDADES.every(n=>/^r\d+$/.test(n.b) && n.d && n.t && n.ls && n.ls.length), NOVIDADES.length + ' novidades');
ok('r313', 'correções com data e linha, sem número de build no texto', CORRECOES.length >= 13 && CORRECOES.every(c=>c.d && c.l && !/\br\d{3}\b/.test(c.l)), CORRECOES.length);
ok('r312', 'nenhuma novidade fala de boot, lint ou sonda', !NOVIDADES.some(n=>/\bBOOT\b|\blint\b|\bsonda de\b/i.test(n.t)));
{ const ps = [...document.querySelectorAll('#helpcard p')].map(p=>p.textContent);
  ok('r309', 'manual cobre planetário, camadas, bancada, eventos, link, idioma e 1:1', ['Planetário', 'Camadas', 'Bancada', 'evento', 'Compartilhe', 'IDIOMA', 'ESCALA 1:1'].every(k=>ps.some(p=>p.includes(k))), ps.length + ' parágrafos');
  ok('r309', 'manual não promete mais subir de escala no 1:1', ps.some(p=>/No 1:1 não existe subir/.test(p)));
  ok('r325', 'manual tem o parágrafo do Sol de hoje', ps.some(p=>/O Sol de hoje/.test(p)));
  ok('r318', 'manual tem a linha de privacidade', ps.some(p=>/Privacidade/.test(p))); }
ok('r299', 'botão FOTO continua existindo nos oito corpos com mapa', ['terra', 'lua', 'marte', 'mercurio', 'venus', 'jupiter', 'saturno', 'netuno'].every(i=>temMapa(i)) && typeof window.TEXFOTO === 'undefined', 'texturas.js ' + (typeof window.TEXFOTO === 'undefined' ? 'não foi baixado (certo)' : 'JÁ veio no boot'));

/* o card renderizado: a Terra com as fileiras, o Sol com os gráficos */
await tenta('card', 'card da Terra', async ()=>{
  ACTION('focus', 'terra'); await dorme(350);
  const p = document.getElementById('panelbody'), h = p.innerHTML;
  ok('r281', 'card da Terra: fileira AS CHUVAS DE METEOROS com os badges dos cometas pais', /CHUVAS DE METEOROS/.test(p.textContent) && ['swift', 'tuttle', 'giacobini', 'faetonte', 'halley'].every(i=>h.includes('data-go="' + i + '"')));
  ok('r126', 'card da Terra: missões separadas por era', /PROGRAMA LUNA/.test(p.textContent) && /ERA APOLLO/.test(p.textContent) && /NOVA CORRIDA/.test(p.textContent));
  ok('r289', 'card: compartilhar e ⧉ no canto, ao lado do ✕', !!document.getElementById('cardshare') && !!document.querySelector('#headmini .cardx2, #cardx2, [data-x]'));
  ok('r312', 'card da Terra tem ◎ ABRIR O PLANETÁRIO', !!document.getElementById('btnlocal'), (document.getElementById('btnlocal') || {}).textContent);
  ok('r184', 'card da Terra tem ◉ MUNDOS HABITÁVEIS LADO A LADO', !!document.getElementById('btnhab'));
  fecharFicha(); await dorme(150);
  ACTION('focus', 'marte'); await dorme(300);
  ok('r308', 'card de Marte: ◎ O CÉU VISTO DE MARTE', /CÉU VISTO DE MARTE/.test(document.getElementById('panelbody').textContent));
  fecharFicha(); ACTION('focus', 'sol'); await dorme(300);
  ok('r211', 'card de um corpo comum tem ◉ PÔR NA BANCADA', !!document.getElementById('btnhabadd'));
  ok('r322', 'card do Sol: linha AGORA, explosões, ciclo e radar', ['liveinfo', 'solflln', 'solflcv', 'solcicloln', 'solciclocv', 'solradarln', 'solradarcv'].every(i=>!!document.getElementById(i)));
  fecharFicha();
});
