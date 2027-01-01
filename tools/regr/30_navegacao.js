//@ hash=sistema=sol
//@ lang=pt-BR
//@ tempo=240
/* A NAVEGAÇÃO E A INTERFACE no mapa cênico: seleção em dois passos, o endereço que acompanha, o ✕ de todo painel, a
   ordem do ESC, os atalhos, os filtros, a busca, o registro, a bancada, o comparar, o cartão, os eventos, o
   relógio, o tour e os links colados numa aba aberta. */
const tecla = k=>window.dispatchEvent(new KeyboardEvent('keydown', {key:k, bubbles:true}));
const aberto = id=>document.getElementById(id).classList.contains('on');
const clica = el=>el && el.dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true}));
const digita = (id, txt)=>{ const e = document.getElementById(id); e.value = txt; e.dispatchEvent(new Event('input', {bubbles:true})); };

/* 1 · dois passos e o endereço */
ACTION('focus', 'marte'); await dorme(450);
ok('r155', 'um toque cataloga (ficha de Marte), não entra', ST.mapCard && ST.mapCard.id === 'marte' && ACT.kind === 'system' && ST.level === 'system');
ok('r172', 'o endereço vira #corpo=marte', /^#corpo=marte\b/.test(location.hash), location.hash);
ok('r75', 'a ficha tem ▶ ENTRAR, ✕, compartilhar e ⧉', !!document.getElementById('navgo') && !!document.getElementById('cardx2') && !!document.getElementById('cardshare') && !!document.querySelector('#cardvista, [id^=cardvista]'), [...document.querySelectorAll('#headmini button, #panel .eyebrow button')].map(b=>b.id).join(' '));
{ const bs = document.getElementById('cardshare'), sv = bs && bs.querySelector('svg.ico'), r = sv ? sv.getBoundingClientRect() : null, rb = bs ? bs.getBoundingClientRect() : null;
  ok('r327', 'o compartilhar é o ícone desenhado (SVG centrado no botão), não a seta ⇪', !!sv && !/⇪/.test(bs.textContent) && r.width >= 10 && Math.abs((r.left + r.width/2) - (rb.left + rb.width/2)) < 1.2 && Math.abs((r.top + r.height/2) - (rb.top + rb.height/2)) < 1.2 && !!bs.getAttribute('aria-label'), sv ? Math.round(r.width) + ' px num botão de ' + Math.round(rb.width) + ' px · ' + sv.querySelectorAll('circle').length + ' pontos' : 'sem svg'); }
{ const ng = document.getElementById('navgo'); ok('r329', 'no desktop o ENTRAR continua no corpo do card, com o rótulo inteiro', !isMobile() && !!ng && !ng.closest('#panelhead') && /TRAVAR LINK/.test(ng.textContent) && !document.querySelector('#headmini .nomelinha'), ng ? ng.textContent.trim() : 'sem botão'); }
fecharFicha(); await dorme(200); ACTION('focus', 'marte'); ACTION('focus', 'marte'); await dorme(500);
ok('r155', 'dois avisos do mesmo gesto (menos de 340 ms) não contam como os dois passos', ACT.kind === 'system' && !DIVE && ST.mapCard && ST.mapCard.id === 'marte');
clica(document.getElementById('cardx2')); await dorme(350);
ok('r172', 'o ✕ fecha a ficha e o endereço volta a #sistema=sol', !ST.mapCard && /^#sistema=sol/.test(location.hash), location.hash);

/* 2 · o ✕ em todo painel */
{ const paineis = [
    ['manual', ()=>clica(document.getElementById('btnhelp')), 'help', '#helpx'],
    ['registro de bordo', ()=>missOpen(), 'mission', '#missx'],
    ['busca', ()=>findOpen(), 'finder', '#findx'],
    ['comparar', ()=>openCompare(ALLBODIES.terra, ALLBODIES.lua), 'cmp', '#cmpx'],
    ['bancada', ()=>abrirHab('terra'), 'habpop', '#habpopx'],
    ['eventos', ()=>clica(document.getElementById('dp_eventos')), 'evtpop', '#evtpopx'],
    ['rotas do tour', ()=>tourToggle(), 'tourpop', '#tourpop .tphead button'],
    ['configurações', ()=>clica(document.getElementById('btncfg')), 'cfgpop', '#cfgpop .fpx'],
    ['camadas', ()=>clica(document.getElementById('btnfilt')), 'filtpop', '#filtpop .fpx'],
    ['velocidade', ()=>clica(document.getElementById('simvel')), 'velpop', '#velpop .fpx'],
    ['trilha sonora', ()=>clica(document.getElementById('btnsnd')), 'player', '#playerx'],
    ['novidades', ()=>novoAbre(), 'novopop', '#novopopx']];
  const res = [];
  for(const [nome, abre, id, sel] of paineis){
    try{ abre(); await dorme(200);
      const x = document.querySelector(sel), p = document.getElementById(id);
      const abriu = aberto(id); let pos = '';
      if(x && abriu){ const rx = x.getBoundingClientRect(), base = (id === 'help' ? document.getElementById('helpcard') : id === 'mission' ? document.getElementById('misscard') : id === 'finder' ? document.getElementById('findbox') : id === 'cmp' ? document.getElementById('cmpcard') : p).getBoundingClientRect();
        const dDir = base.right - rx.right, dTop = rx.top - base.top; pos = Math.round(dDir) + '/' + Math.round(dTop);
        const noCanto = dDir >= 0 && dDir < 44 && dTop >= 0 && dTop < 44;
        clica(x); await dorme(160);
        res.push(nome + (abriu && noCanto && !aberto(id) ? '' : ' ✗(' + (abriu ? '' : 'não abriu ') + (noCanto ? '' : 'fora do canto ' + pos + ' ') + (aberto(id) ? 'não fechou' : '') + ')'));
      } else res.push(nome + ' ✗(' + (abriu ? 'sem ✕' : 'não abriu') + ')');
    }catch(e){ res.push(nome + ' ✗(' + e.message + ')'); }
    fechaTudo(); await dorme(60);
  }
  ok('r312', 'doze painéis: cada um abre, tem o ✕ no canto direito e fecha por ele', !res.some(x=>/✗/.test(x)), res.join(' · ')); }

/* 3 · o ESC na ordem do que está por cima */
clica(document.getElementById('btncfg')); await dorme(120); missOpen(); await dorme(120);
tecla('Escape'); await dorme(120);
ok('r299', 'ESC fecha primeiro o registro (por cima) e deixa as configurações', !aberto('mission') && aberto('cfgpop'));
tecla('Escape'); await dorme(120); ok('r299', 'o segundo ESC fecha as configurações', !aberto('cfgpop'));
clica(document.getElementById('btnhelp')); await dorme(120); novoAbre(); await dorme(120); tecla('Escape'); await dorme(120);
ok('r300', 'ESC fecha as novidades antes do manual', !aberto('novopop') && aberto('help')); tecla('Escape'); await dorme(100);
ok('r290', 'ESC fecha o manual', !aberto('help'));
missOpen(); await dorme(120); tecla('s'); await dorme(200);
ok('r291', 'S fecha o registro e abre a busca', !aberto('mission') && aberto('finder')); fechaTudo();
missOpen(); await dorme(100); tecla('t'); await dorme(200);
ok('r291', 'T fecha o registro e abre as rotas', !aberto('mission') && aberto('tourpop')); fechaTudo();
tecla('p'); await dorme(150); const foto = document.body.classList.contains('photo'); tecla('Escape'); await dorme(150);
ok('geral', 'P entra no modo foto e ESC sai', foto && !document.body.classList.contains('photo'));
tecla('m'); await dorme(150); ok('geral', 'M abre o registro de bordo', aberto('mission')); fechaTudo();
tecla('?'); await dorme(150); ok('geral', '? abre o manual', aberto('help')); fechaTudo();

/* 4 · os filtros numa lista só */
clica(document.getElementById('btnfilt')); await dorme(200);
{ const linhas = [...document.querySelectorAll('#filtpop .ftrow')];
  ok('r316', 'filtro: uma linha por classe, com LINHA e OBJETO', linhas.length === 10 && linhas.filter(l=>l.querySelectorAll('.ftg').length === 2).length >= 9 && linhas.every(l=>l.querySelector('.ftg[data-t=obj]')), linhas.length + ' classes · sem LINHA: ' + linhas.filter(l=>!l.querySelector('.ftg[data-t=lin]')).map(l=>l.dataset.k).join(' '));
  const lc = linhas.find(l=>l.dataset.k === 'cometa'), bl = lc.querySelector('.ftg[data-t=lin]'), bo = lc.querySelector('.ftg[data-t=obj]');
  const o0 = FILTROBJ.cometa, l0 = FILTROS.cometa;
  if(FILTROBJ.cometa){ clica(bo); await dorme(120); }
  clica(bl); await dorme(150);
  ok('r316', 'ligar a LINHA com o objeto desligado liga os dois', FILTROS.cometa === true && FILTROBJ.cometa === true);
  ok('r82', 'com o filtro ligado os cometas aparecem no mapa', (()=>{ const r = (ACT.objs || []).find(o=>o.id === 'halley'); return !!r && r.holder.visible !== false; })());
  clica(bo); await dorme(150);
  ok('r316', 'desligar o OBJETO desliga a linha junto', FILTROBJ.cometa === false && (FILTROS.cometa === false || !!document.querySelector('#filtpop .ftrow[data-k=cometa] .ftg[data-t=lin].trava')));
  FILTROBJ.cometa = o0; FILTROS.cometa = l0; filtGrava(); applySel();
  ok('r134', 'CAMADAS DO MAPA no filtro: constelações, nomes, zona habitável, eclíptica, régua', ['data-ceu', 'data-ceunomes', 'data-hz', 'data-ecl', 'data-regua', 'data-rastro'].every(a=>!!document.querySelector('#filtpop [' + a + ']')), [...document.querySelectorAll('#filtpop .filtrow')].length + ' camadas');
  ok('r310', 'camadas ao vivo no filtro: satélites, terremotos, aurora, lançamentos e exoplanetas', ['data-sismos', 'data-aurora', 'data-lanc', 'data-exo'].every(a=>!!document.querySelector('#filtpop [' + a + ']'))); }
fechaTudo();

/* 5 · a busca */
findOpen(); await dorme(150); digita('findin', 'titã'); await dorme(250);
ok('geral', 'busca acha TITÃ com ou sem acento', document.querySelectorAll('#findlist li').length >= 1 && /TIT/.test(document.getElementById('findlist').textContent), document.querySelectorAll('#findlist li').length + ' resultados');
digita('findin', 'betelgeuse'); await dorme(250);
ok('r143', 'busca acha estrelas do céu e sistemas', /BETELGEUSE/.test(document.getElementById('findlist').textContent));
digita('findin', 'zzzzqq'); await dorme(200); ok('geral', 'busca sem resultado não quebra', document.querySelectorAll('#findlist li').length <= 1);
digita('findin', 'europa'); await dorme(250); tecla('Enter'); document.getElementById('findin').dispatchEvent(new KeyboardEvent('keydown', {key:'Enter', bubbles:true})); await ate(()=>ST.body === 'europa' || (ST.mapCard && ST.mapCard.id === 'europa'), 8000);
ok('geral', 'Enter na busca leva ao corpo (EUROPA)', ST.body === 'europa' || (ST.mapCard && ST.mapCard.id === 'europa'), ST.level + ' ' + ST.body);
await ate(()=>!DIVE, 6000); await dorme(600);
gotoSystem('sol'); await ate(()=>ACT.kind === 'system' && ST.sys === 'sol', 8000); await dorme(900);

/* 6 · o registro de bordo */
missOpen(); await dorme(250);
ok('r114', 'registro: cabeçalho com corpos, sistemas e galáxias', /255/.test(document.getElementById('misscard').textContent) && /58 SISTEMAS/.test(document.getElementById('misscard').textContent) && /7 GAL/.test(document.getElementById('misscard').textContent), (document.getElementById('misscnt') || {}).textContent);
{ const chips = [...document.querySelectorAll('#missfilt button, #misschips button')];
  ok('r307', 'registro: chips de filtro (conquistas, sistemas, onde chegamos...)', chips.length >= 9, chips.map(c=>c.textContent.trim()).join(' | ').slice(0, 200));
  const cq = chips.find(c=>/CONQUISTAS/.test(c.textContent)); clica(cq); await dorme(250);
  ok('r307', 'aba ⬡ CONQUISTAS lista as 41, cada uma com como fazer', document.querySelectorAll('#misslist li').length === 41, document.querySelectorAll('#misslist li').length + ' linhas');
  const ss = chips.find(c=>/SISTEMAS/.test(c.textContent)); clica(ss); await dorme(250);
  ok('r88', 'aba ★ SISTEMAS lista os 57 sistemas do atlas', document.querySelectorAll('#misslist li').length >= 57, document.querySelectorAll('#misslist li').length + ' linhas');
  const tudo = chips.find(c=>/TUDO/.test(c.textContent)); clica(tudo); await dorme(200); digita('missq', 'saturno'); await dorme(250);
  ok('geral', 'busca do registro filtra a lista', /SATURNO/.test(document.getElementById('misslist').textContent) && document.querySelectorAll('#misslist li').length < 40);
  digita('missq', ''); }
fechaTudo();

/* 7 · a bancada */
abrirHab(null, 'sistema'); await dorme(700);
ok('r201', 'bancada SISTEMA SOLAR: dez mundos, sem sobreposição', HAB.sel.length === 10 && document.querySelectorAll('#habinfo .hcol').length === 10, HAB.sel.join(' '));
{ const cols = [...document.querySelectorAll('#habinfo .hcol')].map(c=>c.textContent);
  ok('r205', 'bancada: cada coluna diz quantas Terras cabem', cols.some(c=>/× TERRA/.test(c)), cols.slice(4, 6).join(' | ').slice(0, 120)); }
abrirHab(null, 'estrelas'); await dorme(600);
ok('r219', 'bancada das estrelas fala em × SOL', [...document.querySelectorAll('#habinfo .hcol')].some(c=>/× SOL/.test(c.textContent)));
abrirHab(null, 'estacoes'); await dorme(600);
ok('r209', 'bancada das estações: modelos FORA DE ESCALA', [...document.querySelectorAll('#habinfo .hcol')].filter(c=>/FORA DE ESCALA/.test(c.textContent)).length === 4);
abrirHab(null, 'perso'); await dorme(400); digita('habq', 'titã'); await dorme(250);
ok('r205', 'bancada PERSONALIZADA tem busca para acrescentar corpos', document.querySelectorAll('#habachados button').length >= 1);
ok('r210', 'bancada tem o ⧉ de copiar o link', !!document.getElementById('habcopia') || !!document.querySelector('#habpop [id*=link], #habpop [title*=ink]'), [...document.querySelectorAll('#habpop .tphead button')].map(b=>b.id).join(' '));
clica(document.getElementById('habpopx')); await dorme(150);
ok('r291', 'fechar a bancada para o laço dela', !HAB.rodando);

/* 8 · comparar: um renderizador só */
openCompare(ALLBODIES.terra, ALLBODIES.lua); await dorme(500); const rnd1 = CMP3.rnd; closeCmp(); await dorme(120);
openCompare(ALLBODIES.jupiter, ALLBODIES.saturno); await dorme(500);
ok('r293', 'comparar reaproveita o renderizador (não vaza contexto WebGL)', !!rnd1 && CMP3.rnd === rnd1);
ok('r203', 'comparar mostra os dois globos e a razão em texto', !!document.querySelector('#cmpcard canvas') && /vezes|caberia|cabem/i.test(document.getElementById('cmpcard').textContent), document.getElementById('cmpcard').textContent.replace(/\s+/g, ' ').slice(0, 90));
closeCmp();

/* 9 · o cartão de compartilhar */
/* r340 · os dois álbuns no player */
await tenta('r340', 'os dois álbuns no player', async ()=>{
  fechaTudo(); const alb0 = AUDIO.alb, mudo0 = AUDIO.muted;
  clica(document.getElementById('btnsnd')); await dorme(250);
  const abas = [...document.querySelectorAll('#pl_albs button')], li = ()=>[...document.querySelectorAll('#pl_list li')], capa = document.getElementById('pl_capa'), nomeAlb = ()=>document.getElementById('pl_alb').textContent, tit = ()=>document.getElementById('pl_title').textContent;
  ok('r340', 'o player abre com uma aba por álbum, e a do álbum que toca fica acesa', aberto('player') && abas.length === 2 && abas.length === ALBUNS.length && abas.filter(b=>b.classList.contains('on')).length === 1 && document.querySelector('#pl_albs button.on').dataset.alb === AUDIO.alb, abas.map(b=>b.textContent + (b.classList.contains('on') ? '*' : '')).join(' | '));
  AUDIO.setAlbum('v1'); await dorme(200);
  ok('r340', 'o Vol. I lista as 14 faixas de sempre, com a capa dele', li().length === 14 && ALBUNS[0].faixas.length === 14 && /audio\/capa-mini\.jpg$/.test(capa.getAttribute('src') || '') && /^VOL\. I · /.test(nomeAlb()), li().length + ' faixas · ' + capa.getAttribute('src') + ' · ' + nomeAlb());
  AUDIO.setTrack(3); await dorme(150);
  clica(document.querySelector('#pl_albs button[data-alb="v2"]')); await dorme(300);
  const n2 = ALBUNS[1].faixas.length;
  ok('r340', 'tocar na aba VOL. II troca a lista, o nome, a capa e a escolha guardada', AUDIO.alb === 'v2' && store.get('carto:alb') === 'v2' && n2 >= 14 && li().length === n2 && PLAYLIST === ALBUNS[1].faixas && /vol2\/capa-mini\.jpg$/.test(capa.getAttribute('src') || '') && nomeAlb() === 'VOL. II · NOITE ORBITAL' && document.querySelector('#pl_albs button.on').dataset.alb === 'v2', li().length + ' faixas · ' + nomeAlb());
  ok('r340', 'o título mostrado é o da faixa do álbum novo, e só a linha dela fica marcada', tit() === PLAYLIST[AUDIO.trk].title && li().filter(x=>x.classList.contains('cur')).length === 1 && li()[AUDIO.trk].classList.contains('cur'), tit());
  clica(li()[5]); await dorme(200);
  ok('r340', 'escolher uma faixa do Vol. II guarda a posição dele sem mexer na do Vol. I', AUDIO.trk === 5 && store.get('carto:trk:v2') === '5' && store.get('carto:trk') === '3' && tit() === ALBUNS[1].faixas[5].title, 'v2 ' + store.get('carto:trk:v2') + ' · v1 ' + store.get('carto:trk') + ' · ' + tit());
  await ate(()=>capa.complete && capa.naturalWidth > 0, 6000);
  ok('r340', 'a capa do Vol. II carrega (imagem quadrada, à vista)', capa.naturalWidth >= 120 && capa.naturalWidth === capa.naturalHeight && capa.style.visibility !== 'hidden' && capa.getBoundingClientRect().width > 30, capa.naturalWidth + 'x' + capa.naturalHeight);
  AUDIO.setAlbum('v1'); await dorme(250);
  ok('r340', 'voltar ao Vol. I devolve as 14 faixas e a faixa em que ele tinha parado', AUDIO.alb === 'v1' && li().length === 14 && AUDIO.trk === 3 && tit() === ALBUNS[0].faixas[3].title && store.get('carto:alb') === 'v1', AUDIO.trk + ' · ' + tit());
  AUDIO.setAlbum('nada'); await dorme(100);
  ok('r340', 'álbum que não existe não muda nada', AUDIO.alb === 'v1' && li().length === 14 && tit() === ALBUNS[0].faixas[3].title);
  const todas = ALBUNS.reduce((a, al)=>a.concat(al.faixas), []);
  ok('r340', 'nenhuma faixa repetida entre os álbuns e todo arquivo mora na pasta do álbum dele', new Set(todas.map(f=>f.file)).size === todas.length && ALBUNS[0].faixas.every(f=>/^audio\/\d\d-[a-z0-9-]+\.mp3$/.test(f.file)) && ALBUNS[1].faixas.every(f=>/^audio\/vol2\/\d\d-[a-z0-9-]+\.mp3$/.test(f.file)), todas.length + ' faixas');
  const nv = NOVIDADES.find(x=>x.b === 'r340'); fechaTudo(); await dorme(100); if(nv && nv.ver) nv.ver(); await dorme(300);
  ok('r340', 'o VER da novidade abre o player no Vol. II', !!nv && !!nv.ver && aberto('player') && AUDIO.alb === 'v2' && li().length === n2 && !AUDIO.muted, nomeAlb());
  if(AUDIO.muted !== mudo0) AUDIO.toggle();
  AUDIO.setAlbum(alb0); fechaTudo(); await dorme(150);
});
await tenta('r333', 'o compartilhar em toda ficha', async ()=>{
  fechaTudo(); if(ST.mapCard) fecharFicha(); await dorme(300);
  ok('r333', 'o card da vista (o do sistema, sem nada escolhido) também tem o botão de compartilhar', !ST.mapCard && !!document.getElementById('cardshare'));
  const png = x=>x && typeof x.img === 'string' && /^data:image\/png/.test(x.img) && x.img.length > 60000;
  let c1 = cartaoCompartilhar(null, {retorna:'tudo'});
  ok('r333', 'o cartão do sistema é gerado com a estrela dele e o link do sistema', png(c1) && c1.arte === 'sistema' && c1.chave === 'sol' && /#sistema=sol/.test(c1.link) && /^https?:\/\//.test(c1.link), c1 ? c1.arte + ' · ' + c1.link + ' · ' + Math.round(c1.img.length/1370) + ' KB' : 'vazio');
  ACTION('focus', 'marte'); await dorme(450); c1 = cartaoCompartilhar(null, {retorna:'tudo'});
  ok('r333', 'o de um corpo leva o link dele (#corpo=marte)', png(c1) && c1.arte === 'corpo' && /#corpo=marte/.test(c1.link), c1 ? c1.link : 'vazio');
  ACTION('focus', 'iss'); await dorme(450); c1 = cartaoCompartilhar(null, {retorna:'tudo'});
  ok('r333', 'nave também tem cartão (o modelo dela)', png(c1) && c1.arte === 'corpo' && c1.chave === 'iss' && !!document.getElementById('cardshare'), c1 ? Math.round(c1.img.length/1370) + ' KB' : 'vazio');
  ACTION('focus', 'cinturao'); await dorme(450); c1 = cartaoCompartilhar(null, {retorna:'tudo'});
  ok('r333', 'região (o cinturão) tem cartão com o campo de detritos', png(c1) && c1.arte === 'regiao', c1 ? c1.arte : 'vazio');
  fecharFicha(); ST.mapCard = {type:'constel', id:'orion', act:'constel', t:performance.now()}; uiSync(); await dorme(300); c1 = cartaoCompartilhar(null, {retorna:'tudo'});
  ok('r333', 'constelação tem cartão com as linhas dela', png(c1) && c1.arte === 'constel' && c1.chave === 'orion' && !!document.getElementById('cardshare'), c1 ? c1.arte + ' · ' + Math.round(c1.img.length/1370) + ' KB' : 'vazio');
  ST.mapCard = {type:'estrela', id:'sirius', act:'estrela', t:performance.now()}; uiSync(); await dorme(300); c1 = cartaoCompartilhar(null, {retorna:'tudo'});
  ok('r333', 'estrela do céu tem cartão', png(c1) && c1.arte === 'estrela', c1 ? c1.arte : 'vazio');
  ST.mapCard = {type:'fronteira', id:'heliopausa', act:'fronteira', t:performance.now()}; uiSync(); await dorme(300); c1 = cartaoCompartilhar(null, {retorna:'tudo'});
  ok('r333', 'e o que não tem desenho próprio (uma fronteira) sai com a mira do HUD', png(c1) && c1.arte === 'marca', c1 ? c1.arte : 'vazio');
  ST.mapCard = null; uiSync(); await dorme(200);
  /* o compartilhar de verdade: a imagem com o link na folha do aparelho, e o link copiado */
  const nav0 = {share:navigator.share, canShare:navigator.canShare}; let dado = null, copiado = null;
  try{
    Object.defineProperty(navigator, 'canShare', {value:d=>!!(d && d.files && d.files.length), configurable:true});
    Object.defineProperty(navigator, 'share', {value:d=>{ dado = d; return Promise.resolve(); }, configurable:true});
    const cb = navigator.clipboard; if(cb){ const w0 = cb.writeText; cb.writeText = tx=>{ copiado = tx; return Promise.resolve(); }; setTimeout(()=>{ cb.writeText = w0; }, 4000); }
    ACTION('focus', 'saturno'); await dorme(450); document.getElementById('cardshare').click();
    await ate(()=>!!dado, 6000); await dorme(200);
    ok('r333', 'compartilhar manda a IMAGEM e o LINK juntos', !!dado && dado.files && dado.files.length === 1 && /\.png$/.test(dado.files[0].name) && /#corpo=saturno/.test(dado.url || dado.text || ''), dado ? (dado.files[0].name + ' · ' + (dado.url || dado.text)) : 'a folha não abriu');
    ok('r333', 'e o link fica copiado também', !navigator.clipboard || /#corpo=saturno/.test(copiado || ''), copiado || 'sem área de transferência');
  } finally {
    if(nav0.share) Object.defineProperty(navigator, 'share', {value:nav0.share, configurable:true}); else delete navigator.share;
    if(nav0.canShare) Object.defineProperty(navigator, 'canShare', {value:nav0.canShare, configurable:true}); else delete navigator.canShare;
  }
  fecharFicha(); await dorme(300);
});
await tenta('r246', 'cartão', async ()=>{ const u = await cartaoCompartilhar('saturno', {retorna:true}); ok('r246', 'o cartão-imagem de Saturno é gerado (PNG de 1080 por 1350)', typeof u === 'string' && /^data:image\/png/.test(u) && u.length > 200000, u ? Math.round(u.length/1370) + ' KB' : 'vazio'); });

/* 10 · eventos e relógio */
clica(document.getElementById('dp_eventos')); await dorme(250);
{ const chips = [...document.querySelectorAll('#evttags button')].map(b=>b.textContent);
  ok('r253', 'eventos: chips de tipo, com CHUVAS DE METEOROS e LANÇAMENTOS', chips.some(c=>/CHUVAS/.test(c)) && chips.some(c=>/LANÇAMENTOS/.test(c)), chips.join(' | '));
  digita('evtq', 'eclipse'); await dorme(250);
  const itens = [...document.querySelectorAll('#evtlista .evx')];
  ok('r173', 'eventos: buscar eclipse lista os eclipses futuros', itens.length >= 3 && itens.every(b=>/ECLIPSE/i.test(b.textContent)), itens.length + ' eventos');
  const alvo = itens[0], iso = alvo.dataset.evt; clica(alvo); await dorme(300);
  ok('r173', 'escolher um evento leva o relógio ao instante dele', Math.abs(SIMT.data - new Date(iso).getTime()) < 5000 && SIMT.vel !== 'real', new Date(SIMT.data).toISOString().slice(0, 16)); }
ok('r284', 'o disquinho da Lua no relógio diz a fase e o próximo eclipse', /ECLIPSE/i.test(document.getElementById('simlua').dataset.tip || '') && /%/.test(document.getElementById('simlua').dataset.tip || ''), (document.getElementById('simlua').dataset.tip || '').slice(0, 110));
clica(document.getElementById('simlive') || document.querySelector('#simclock [id*=live]')); await dorme(300);
ok('r134', '● AO VIVO devolve o relógio ao agora', SIMT.vel === 'real' && Math.abs(SIMT.data - Date.now()) < 3000);
ok('r110', 'cinco velocidades no seletor', document.querySelectorAll('#velslider [data-vel], #velpop [data-vel]').length >= 5, document.querySelectorAll('#velpop [data-vel]').length);
/* 10b · r332 · os fenômenos das luas de Júpiter nos eventos */
await tenta('r332', 'as luas de Júpiter nos eventos', async ()=>{
  clica(document.getElementById('dp_eventos')); await dorme(250); digita('evtq', ''); await dorme(150);
  clica(document.querySelector('#evttags button[data-tag=jup]')); await dorme(500);
  let itens = [...document.querySelectorAll('#evtlista .evx')];
  ok('r332', 'eventos: o filtro LUAS DE JÚPITER lista os fenômenos dos próximos oito dias', itens.length >= 20 && itens.every(b=>b.dataset.g === 'jup' && b.dataset.ver), itens.length + ' fenômenos');
  ok('r332', 'com os tipos (na frente, a sombra, o sumiço) e a hora em que cada um acaba', ['NA FRENTE DE JÚPITER', 'A SOMBRA DE', 'SOME'].every(x=>itens.some(b=>b.textContent.indexOf(x) >= 0)) && itens.every(b=>/\d\d:\d\d$/.test(b.textContent.trim())), itens[0] ? itens[0].textContent.slice(0, 90) : '');
  ok('r332', 'o rodapé diz que o horário é o daqui e quanto a luz demora', /luz de Júpiter leva \d+ min/.test(document.getElementById('evtnota').textContent), document.getElementById('evtnota').textContent.slice(0, 80));
  clica(document.querySelector('#evttags button[data-tag=todos]')); await dorme(250);
  ok('r332', 'no filtro TODOS eles não entram (são dezenas por semana) e o rodapé volta', ![...document.querySelectorAll('#evtlista .evx')].some(b=>b.dataset.g === 'jup') && /Escolher um evento/.test(document.getElementById('evtnota').textContent));
  clica(document.querySelector('#evttags button[data-tag=jup]')); await dorme(400);
  const so = [...document.querySelectorAll('#evtlista .evx')].find(b=>/A SOMBRA DE/.test(b.textContent));
  ok('r332', 'há uma sombra de lua na lista', !!so);
  if(so){ const ver = new Date(so.dataset.ver).getTime(), tau = +so.dataset.tau; clica(so); await dorme(300);
    ok('r332', 'escolher a sombra leva o relógio ao meio dela, na hora de lá (a luz ainda não chegou aqui)', Math.abs(SIMT.data - ver) < 5000 && tau > 30 && tau < 56 && !aberto('evtpop') && /LUZ CHEGA/.test(document.getElementById('hint').textContent), new Date(SIMT.data).toISOString().slice(0, 16) + ' · luz ' + tau + ' min');
    ok('r332', 'e a câmera vai a Júpiter (no cênico a luneta abre só até onde a Terra deixa; no 1:1 a sonda 70 mede as 18 vezes)', await ate(()=>ST.mapCard && ST.mapCard.id === 'jupiter' && CAM.tele >= 1 && CAM.tele === CAM.teleAlvo && !CAMTW, 9000), 'luneta ' + CAM.tele.toFixed(1) + ' · campo ' + camera.fov.toFixed(2) + '°');
    { const vJ0 = acharPick('jupiter').getWorldPosition(new THREE.Vector3()), dT0 = acharPick('terra').getWorldPosition(new THREE.Vector3()).distanceTo(vJ0), dC0 = camera.position.distanceTo(vJ0);
      ok('r332', 'no cênico a luneta tem teto: a câmera não passa de 70 por cento do caminho até a Terra', dC0 < dT0*0.75, 'câmera a ' + dC0.toFixed(1) + ' un de Júpiter, a Terra a ' + dT0.toFixed(1)); }
    { const vJ = acharPick('jupiter').getWorldPosition(new THREE.Vector3()), d = acharPick('terra').getWorldPosition(new THREE.Vector3()).sub(vJ).normalize(), c = camera.position.clone().sub(vJ).normalize();
      ok('r332', 'olhando do lado da Terra: a câmera fica na reta entre os dois', c.dot(d) > 0.985, 'cosseno ' + c.dot(d).toFixed(4)); }
    ok('r332', 'e a sombra da lua está desenhada em Júpiter', !!ACT.sombras.jupiter.sombraDe && ACT.sombras.jupiter.mesh.material.uniforms.uSombraOn.value === 1, 'sombra de ' + ACT.sombras.jupiter.sombraDe);
    ACTION('focus', 'terra');
    ok('r332', 'escolher outro corpo desfaz a luneta e devolve o campo de sempre', await ate(()=>CAM.tele === 1 && Math.abs(camera.fov - 55) < 0.01, 6000), 'luneta ' + CAM.tele.toFixed(2) + ' · campo ' + camera.fov.toFixed(1) + '°');
    fecharFicha(); await dorme(300); }
  clica(document.getElementById('simlive') || document.querySelector('#simclock [id*=live]')); await dorme(300);
});
/* 10d · r336 · as conjunções nos eventos */
await tenta('r336', 'as conjunções nos eventos', async ()=>{
  clica(document.getElementById('dp_eventos')); await dorme(250); digita('evtq', ''); await dorme(150);
  ok('r336', 'eventos: o chip CONJUNÇÕES existe', [...document.querySelectorAll('#evttags button')].some(b=>b.dataset.tag === 'conj' && /CONJUNÇÕES/.test(b.textContent)));
  clica(document.querySelector('#evttags button[data-tag=conj]')); await dorme(800);
  let itens = [...document.querySelectorAll('#evtlista .evx')];
  ok('r336', 'o filtro CONJUNÇÕES lista as dos próximos dois anos: planeta com planeta e a Lua com planeta', itens.length >= 10 && itens.every(b=>b.dataset.g === 'conj' && /^[a-z]+,[a-z]+$/.test(b.dataset.conj)) && itens.some(b=>/^lua,/.test(b.dataset.conj)) && itens.some(b=>!/^lua,/.test(b.dataset.conj)), itens.length + ' conjunções');
  ok('r336', 'cada uma diz quem, a distância e se é ao anoitecer ou de madrugada', itens.every(b=>/ E .* LADO A LADO · a \d+,\d+° um do outro, (ao anoitecer|de madrugada|a noite inteira|na primeira metade da noite|na segunda metade da noite)/.test(b.textContent)), itens[0] ? itens[0].textContent.slice(0, 100) : '');
  ok('r336', 'o rodapé avisa que a distância é a do centro da Terra', /centro da Terra/.test(document.getElementById('evtnota').textContent));
  clica(document.querySelector('#evttags button[data-tag=todos]')); await dorme(300);
  { const todos = [...document.querySelectorAll('#evtlista .evx')].filter(b=>b.dataset.conj);
    ok('r336', 'em TODOS entram só as de planeta com planeta (as da Lua são dezenas)', todos.length >= 1 && todos.every(b=>!/^lua,/.test(b.dataset.conj)), todos.length + ' em TODOS'); }
  clica(document.querySelector('#evttags button[data-tag=conj]')); await dorme(400);
  const alvo = [...document.querySelectorAll('#evtlista .evx')].find(b=>!/^lua,/.test(b.dataset.conj));
  if(alvo){ const ms = new Date(alvo.dataset.evt).getTime(), par = alvo.dataset.conj.split(','); clica(alvo);
    ok('r336', 'escolher uma fecha os eventos e abre o planetário da Terra', await ate(()=>LOCAL.on && !aberto('evtpop'), 6000));
    await ate(()=>/um do outro deste lugar|NÃO APARECEM JUNTOS/.test(document.getElementById('hint').textContent), 5000);
    { const tx = document.getElementById('hint').textContent, achou = /um do outro deste lugar/.test(tx), C = localCalc(SIMT.data, LOCAL.lat, LOCAL.lon);
      ok('r336', 'na melhor hora escura do lugar guardado, a no máximo um dia e meio do instante, olhando para o par', achou ? (C.sol.alt < -6*Math.PI/180 && Math.abs(SIMT.data - ms) <= 36.2*3600000 && LOCAL.fov >= 8 && LOCAL.fov <= 40) : /NÃO APARECEM JUNTOS/.test(tx), par.join(' e ') + ' · ' + tx.slice(0, 80)); }
    localFecha(); await dorme(250); }
  clica(document.getElementById('dp_eventos')); await dorme(200); clica(document.querySelector('#evttags button[data-tag=todos]')); await dorme(150); clica(document.getElementById('evtpopx')); await dorme(150);
  clica(document.getElementById('simlive') || document.querySelector('#simclock [id*=live]')); await dorme(300);
});
/* 10c · r335 · as sombras duplas e triplas de Júpiter nos eventos */
await tenta('r335', 'as sombras duplas nos eventos', async ()=>{
  SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2026, 11, 27, 12, 0); await dorme(250);
  clica(document.getElementById('dp_eventos')); await dorme(250); digita('evtq', ''); await dorme(150);
  clica(document.querySelector('#evttags button[data-tag=jup]')); await dorme(600);
  const dup = [...document.querySelectorAll('#evtlista .evx.dup')];
  ok('r335', 'no filtro LUAS DE JÚPITER as sombras duplas vêm marcadas: as da semana e as de mais longe', dup.length >= 8 && dup.every(b=>/DUAS SOMBRAS EM JÚPITER|TRÊS SOMBRAS EM JÚPITER/.test(b.textContent) && b.dataset.ver) && dup.some(b=>new Date(b.dataset.evt).getTime() > SIMT.data + 9*86400000), dup.length + ' marcadas · ' + (dup[0] ? dup[0].textContent.slice(0, 84) : ''));
  ok('r335', 'a de 29 DEZ 2026 às 14:07 UTC é de Io e Europa', dup.some(b=>/^2026-12-29T14:0[78]/.test(b.dataset.evt) && /IO E EUROPA/.test(b.textContent)), dup.filter(b=>/^2026-12-29/.test(b.dataset.evt)).map(b=>b.textContent.slice(0, 70)).join(' | '));
  ok('r335', 'o rodapé diz que depois dos oito dias a lista segue só com as duplas', /sombras duplas e triplas/.test(document.getElementById('evtnota').textContent));
  clica(document.querySelector('#evttags button[data-tag=todos]')); await dorme(250); digita('evtq', 'sombras'); await dorme(350);
  const tri = [...document.querySelectorAll('#evtlista .evx')];
  ok('r335', 'em TODOS, buscar sombras acha as duas triplas de 2032', tri.length === 2 && tri.every(b=>/TRÊS SOMBRAS EM JÚPITER/.test(b.textContent) && b.dataset.ver) && /^2032-03-20/.test(tri[0].dataset.evt), tri.map(b=>b.dataset.evt.slice(0, 10)).join(' · '));
  if(tri[0]){ clica(tri[0]); await dorme(500);
    ok('r335', 'escolher a tripla leva o relógio a 20 MAR 2032 e o mapa mostra as três sombras', Math.abs(SIMT.data - Date.UTC(2032, 2, 20, 11, 12)) < 60000 && await ate(()=>ACT.sombras.jupiter.sombrasDe.length >= 3 && ACT.sombras.jupiter.mesh.material.uniforms.uSombraB.value[1].w === 1, 6000), ACT.sombras.jupiter.sombrasDe.join(' + '));
    await ate(()=>!CAMTW, 9000); ACTION('focus', 'terra'); await ate(()=>CAM.tele === 1, 6000); fecharFicha(); await dorme(300); }
  clica(document.getElementById('dp_eventos')); await dorme(200); digita('evtq', ''); await dorme(150); clica(document.getElementById('evtpopx')); await dorme(150);
  clica(document.getElementById('simlive') || document.querySelector('#simclock [id*=live]')); await dorme(300);
});


/* 11 · o tour */
await tenta('r254', 'tour', async ()=>{
  tourRota('solar', true); tourStart(); await dorme(2500);
  ok('r91', 'o tour começa e mostra a barra com a fala', TOUR.on && getComputedStyle(document.getElementById('tourbar')).display !== 'none' && document.getElementById('tourbar').textContent.replace(/\s+/g, ' ').trim().length > 40, document.getElementById('tourbar').className + ' · ' + document.getElementById('tourbar').textContent.replace(/\s+/g, ' ').trim().slice(-90));
  tourStop(true); await ate(()=>!DIVE, 8000); await dorme(800);
  ok('r92', 'parar o tour devolve o controle', !TOUR.on);
  if(!(ACT.kind === 'system' && ST.sys === 'sol')){ gotoSystem('sol'); await ate(()=>ACT.kind === 'system' && ST.sys === 'sol' && !DIVE, 9000); await dorme(800); }
});

/* 12 · links colados numa aba aberta */
await tenta('links', 'links', async ()=>{
  ACTION('focus', 'saturno'); await dorme(300); CAM.yaw = 1.234; CAM.pitch = 0.4; CAM.dist = 30; applyCam();
  const v = vistaCodifica(); fecharFicha(); CAM.yaw = 0; CAM.dist = 48; applyCam(); await dorme(200);
  location.hash = '#v=' + v; await dorme(1800);
  ok('r305', 'link da vista (⧉) devolve a câmera e o corpo', Math.abs(CAM.yaw - 1.234) < 0.02 && Math.abs(CAM.dist - 30) < 0.5 && ST.mapCard && ST.mapCard.id === 'saturno', 'yaw ' + CAM.yaw.toFixed(3) + ' dist ' + CAM.dist.toFixed(1) + ' ficha ' + (ST.mapCard && ST.mapCard.id) + ' · ' + v.length + ' caracteres');
  fecharFicha(); await dorme(200);
  location.hash = '#bancada=terra,lua,saturno'; await dorme(2400);
  ok('r325', 'link #bancada= colado numa aba aberta abre a bancada com os três', aberto('habpop') && HAB.sel.join() === 'terra,lua,saturno', (aberto('habpop') ? 'aberta' : 'FECHADA') + ' · ' + HAB.sel.join());
  clica(document.getElementById('habpopx')); await dorme(200);
  location.hash = '#corpo=apollo11&traj=1'; await ate(()=>!!TRAJ, 12000); await dorme(600);
  ok('r312', 'link #corpo=apollo11&traj=1 colado numa aba aberta começa a linha do tempo', !!TRAJ && TRAJ.id === 'apollo11');
  if(TRAJ) trajLimpar(); fecharFicha(); await dorme(400);
  location.hash = '#galaxia=andromeda'; await ate(()=>ACT.kind === 'galaxy' && ST.gal === 'andromeda', 9000); await dorme(600);
  ok('geral', 'link #galaxia=andromeda abre a galáxia', ACT.kind === 'galaxy' && ST.gal === 'andromeda');
  location.hash = '#sistema=trappist'; await ate(()=>ACT.kind === 'system' && ST.sys === 'trappist', 9000); await dorme(900);
  ok('geral', 'link #sistema=trappist abre o sistema, com sete planetas', ACT.kind === 'system' && ST.sys === 'trappist' && ACT.pickables.filter(p=>/^t1[b-h]$/.test(p.userData.id)).length === 7);
  ok('r112', 'TRAPPIST-1 tem a zona habitável cadastrada', !!HZ_SIS.trappist);
  location.hash = '#corpo=t1e'; await ate(()=>ACT.kind === 'focus' && ST.body === 't1e', 9000); await dorme(700);
  ok('geral', 'link #corpo=t1e abre o planeta', ST.body === 't1e');
  ok('geral', 'o rastro mostra UNIVERSO › VIA LÁCTEA › TRAPPIST-1 › planeta', /UNIVERSO/.test(document.getElementById('crumbs').textContent) && /TRAPPIST/.test(document.getElementById('crumbs').textContent), document.getElementById('crumbs').textContent.replace(/\s+/g, ' ').slice(0, 90));
  up(); await ate(()=>ACT.kind === 'system', 8000); await dorme(500); up(); await ate(()=>ACT.kind === 'galaxy', 8000); await dorme(500); up(); await ate(()=>ACT.kind === 'universe', 8000); await dorme(600);
  ok('r38', 'subir do planeta ao universo passa por sistema e galáxia sem quebrar', ACT.kind === 'universe' && ST.level === 'universe');
  ok('r299', 'o universo tem sete galáxias', ACT.pickables.filter(p=>p.userData && p.userData.act).length >= 7, ACT.pickables.length + ' alvos');
});

/* r348 · o ✕ sobe um degrau também no mapa cênico: a ficha de uma lua escolhida fecha na do planeta dela */
await tenta('r348', 'no cênico, a ficha da lua fecha na do planeta', async ()=>{
  if(ESCR.on){ ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); }
  gotoSystem('sol'); await ate(()=>ACT.kind === 'system' && ST.sys === 'sol' && !ACT.escr && !FADEIN && !PREP.hold, 30000); await dorme(700);
  ACTION('focus', 'lua'); await dorme(500); fecharFicha(); await dorme(500);
  ok('r348', 'no mapa cênico, fechar a ficha da Lua dá a ficha da Terra', !!ST.mapCard && ST.mapCard.type === 'body' && ST.mapCard.id === 'terra' && !ST.mapCard.entrou && ACT.kind === 'system', ST.mapCard ? ST.mapCard.type + ':' + ST.mapCard.id : 'sem ficha');
  fecharFicha(); await dorme(400);
  ok('r348', 'e a da Terra fecha na ficha do sistema', !ST.mapCard && ACT.kind === 'system' && ST.sys === 'sol');
});
