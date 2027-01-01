//@ hash=sistema=sol
//@ lang=pt-BR
//@ tempo=150
//@ win=500,844
/* O CARD NO CELULAR (r329): a folha de três alturas, o ENTRAR no cabeçalho ao lado do nome, o nome comprido que
   corre, e o aviso logo acima da folha. A janela de 500 px é a mais estreita que o Chrome sem tela aceita; o
   desenho de celular vale abaixo de 900 px, e o Chrome sem tela já se apresenta como aparelho de toque. Os três
   tamanhos de tela de verdade (390, 320 e deitado) ficam com o tools/celular.js, que tira print e confere o layout. */
const clica = el=>{ if(el) el.dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true})); return !!el; };
const pn = document.getElementById('panel'), hd = document.getElementById('panelhead'), pb = document.getElementById('panelbody');
const dentro = el=>{ const r = el.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1; };
const raiz = k=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue(k)) || 0;
TUT.v.add('boasvindas'); TUT.v.add('lt_intro'); TUT.v.add('linhadotempo'); TUT.v.add('subsis'); try{ tutFecha(); }catch(e){}
fecharFicha(); await dorme(600);

ok('r329', 'a janela da sonda cai no desenho de celular', isMobile() && document.body.classList.contains('touch'), innerWidth + ' x ' + innerHeight + ' · ' + document.body.className);

/* 1 · a folha nasce recolhida */
ok('r329', 'a folha do card nasce recolhida: só o cabeçalho', folhaNivel() === 0 && Math.abs(pn.offsetHeight - (hd.offsetHeight + 1)) <= 3 && pn.offsetHeight < innerHeight*0.22 && getComputedStyle(pb).visibility === 'hidden', 'folha ' + pn.offsetHeight + ' px, cabeçalho ' + hd.offsetHeight + ' px, tela ' + innerHeight + ' px');
ok('r329', 'a altura recolhida é a medida do cabeçalho (--cardmin) e a altura de agora está em --folha', Math.abs(raiz('--cardmin') - (hd.offsetHeight + 1)) <= 2 && Math.abs(raiz('--folha') - pn.offsetHeight) <= 2, '--cardmin ' + raiz('--cardmin') + ' · --folha ' + raiz('--folha'));

/* 2 · o ENTRAR ao lado do nome */
ACTION('focus', 'terra'); await dorme(600);
{ const ng = document.getElementById('navgo'), r = ng ? ng.getBoundingClientRect() : null, nm = document.querySelector('#headmini h1.bodyname').getBoundingClientRect();
  ok('r329', 'com um corpo catalogado, o ENTRAR mora no cabeçalho, ao lado do nome, e é um só', !!ng && !!ng.closest('#panelhead') && document.querySelectorAll('#navgo').length === 1 && /ENTRAR/.test(ng.textContent) && r.left > nm.left && Math.abs((r.top + r.height/2) - (nm.top + nm.height/2)) < 12, ng ? ng.textContent.trim() + ' · ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' px' : 'sem botão');
  ok('r329', 'o ENTRAR fica inteiro na tela com a folha recolhida, com tamanho de dedo', !!ng && dentro(ng) && r.height >= 30 && r.width >= 60 && folhaNivel() === 0, r ? 'de ' + Math.round(r.top) + ' a ' + Math.round(r.bottom) + ' px numa tela de ' + innerHeight : '');
  ok('r329', 'o FOTO/DESENHO desce para a linha do subtítulo', !!document.querySelector('#headmini .sublinha #btnlive') && !document.querySelector('#headmini h1 #btnlive')); }

/* 3 · as duas alturas (r333: a do meio saiu, ele tinha que puxar duas vezes para ver a ficha) */
{ showHint('TESTE DA SONDA'); await dorme(450); const h = document.getElementById('hint').getBoundingClientRect(), p = pn.getBoundingClientRect();
  ok('r329', 'o aviso aparece logo acima da folha', h.height > 0 && h.bottom <= p.top + 1 && p.top - h.bottom < 70, 'aviso termina em ' + Math.round(h.bottom) + ' px · a folha começa em ' + Math.round(p.top) + ' px'); hideHint(); }
const gesto = async dy=>{ const r = hd.getBoundingClientRect(), x0 = r.left + 44, y0 = r.top + 14, ev = (tp, yy)=>hd.dispatchEvent(new PointerEvent(tp, {bubbles:true, cancelable:true, pointerId:71, pointerType:'touch', isPrimary:true, clientX:x0, clientY:yy}));
  ev('pointerdown', y0); if(dy){ ev('pointermove', y0 + dy*0.5); ev('pointermove', y0 + dy); } ev('pointerup', y0 + dy); await dorme(650); };
await gesto(-90);
ok('r333', 'puxar o cabeçalho para cima abre a ficha inteira de uma vez', folhaNivel() === 2 && pn.offsetHeight > innerHeight*0.55 && getComputedStyle(pb).visibility === 'visible', 'folha ' + pn.offsetHeight + ' px de ' + innerHeight);
await gesto(90);
ok('r333', 'puxar para baixo recolhe', folhaNivel() === 0 && Math.abs(pn.offsetHeight - (hd.offsetHeight + 1)) <= 3, 'folha ' + pn.offsetHeight + ' px');
await gesto(0);
ok('r333', 'tocar no cabeçalho também abre tudo', folhaNivel() === 2);
await gesto(0);
ok('r333', 'e tocar de novo recolhe', folhaNivel() === 0);
ok('r333', 'só existem duas alturas: quem pede a do meio recebe a ficha aberta', (folhaPoe(1), folhaNivel() === 2) && !pn.classList.contains('mid') && (folhaPoe(-3), folhaNivel() === 0));
await dorme(650);

/* 4 · o nome comprido corre */
{ const longo = Object.values(ALLBODIES).filter(b=>b._sys === 'sol' && !b.exo && acharPick(b.id) && !acharPick(b.id).userData.escondido).sort((a, b)=>b.name.length - a.name.length)[0];
  ACTION('focus', longo.id); await dorme(600);
  const jan = document.querySelector('#headmini .nomejan'), tx = jan.firstElementChild, linha = document.querySelector('#headmini .nomelinha');
  const sobra0 = tx.offsetWidth - jan.clientWidth;
  ok('r329', 'nome que não cabe ao lado do botão corre; o que cabe fica parado', (sobra0 > 2) === jan.classList.contains('corre'), longo.name + ' · ' + (sobra0 > 2 ? 'sobram ' + sobra0 + ' px, corre' : 'cabe em ' + innerWidth + ' px'));
  linha.style.width = '230px'; nomeAjusta(); await dorme(120);
  const desl = parseFloat(jan.style.getPropertyValue('--nomedesl')), dur = parseFloat(jan.style.getPropertyValue('--nomedur')), an = getComputedStyle(tx).animationName;
  ok('r329', 'espremido a 230 px o nome corre até o fim dele aparecer, indo e voltando', jan.classList.contains('corre') && an === 'nomecorre' && desl < 0 && Math.abs((tx.offsetWidth + desl) - jan.clientWidth) <= 2 && dur >= 3.4 && getComputedStyle(tx).animationDirection === 'alternate', 'anda ' + Math.round(-desl) + ' px em ' + dur + ' s · ' + an);
  ok('r329', 'mesmo com o nome espremido, o ENTRAR continua inteiro na tela', dentro(document.getElementById('navgo')));
  linha.style.width = ''; nomeAjusta(); }

/* 5 · o ENTRAR do cabeçalho entra, e a cena nova recolhe a folha */
ACTION('focus', 'marte'); await dorme(500); folhaPoe(1); await dorme(300);
clica(document.getElementById('navgo'));
await ate(()=>ST.level === 'focus' && ST.body === 'marte' && !DIVE, 20000); await dorme(900);
ok('r329', 'o ENTRAR do cabeçalho entra no corpo', ST.level === 'focus' && ST.body === 'marte', ST.level + ':' + ST.body);
ok('r329', 'na cena nova a folha volta recolhida e o ENTRAR some (já entrou)', folhaNivel() === 0 && !document.getElementById('navgo') && Math.abs(pn.offsetHeight - (hd.offsetHeight + 1)) <= 3, 'folha ' + pn.offsetHeight + ' px');
ok('r329', 'no celular o corpo focado fica mais centrado (a folha recolhida cobre pouco)', Math.abs(CAM.focusOff.y + 0.5) < 1e-6 && CAM.focusOff.x === 0, 'desvio ' + CAM.focusOff.x + ', ' + CAM.focusOff.y);

/* r345 · A FICHA DO CELULAR EM DOIS JEITOS (configuração de teste, pedido dele): recolhida, ou a meia altura como antes */
await tenta('r345', 'a ficha do celular em dois jeitos', async ()=>{
  const cl = el=>el && el.dispatchEvent(new MouseEvent('click', {bubbles:true, cancelable:true}));
  const p = document.getElementById('panel'), row = document.querySelector('#cfgpop [data-folham]'), H = innerHeight;
  gotoSystem('sol'); await ate(()=>ST.sys === 'sol' && ACT.kind === 'system' && !FADEIN, 25000); await dorme(700);
  ok('r345', 'a configuração de teste existe e aparece no toque', !!row && getComputedStyle(row).display !== 'none' && /RECOLHIDA/.test(row.textContent), row ? row.textContent : 'sem linha');
  const h0 = p.getBoundingClientRect().height;
  cl(row); await dorme(700);
  { const h1 = p.getBoundingClientRect().height;
    ok('r345', 'A MEIA ALTURA: a ficha sobe para um terço da tela e a escolha fica guardada', FOLHAM.meio && p.classList.contains('mid') && h1 > H*0.3 && h1 < H*0.5 && h1 > h0 + 60 && store.get('carto:folhamodo', '') === 'meio' && /MEIA ALTURA/.test(row.textContent), Math.round(h0) + ' -> ' + Math.round(h1) + ' px de ' + H);
    ok('r345', 'nesse jeito o corpo da ficha já aparece, e o corpo focado sobe para não ficar atrás dela', getComputedStyle(document.getElementById('panelbody')).visibility === 'visible' && Math.abs(CAM.focusOff.y + 0.95) < 1e-6, 'desvio ' + CAM.focusOff.y); }
  folhaPoe(2); await dorme(600); ok('r345', 'puxar para cima abre a ficha inteira', folhaNivel() === 2 && p.getBoundingClientRect().height > H*0.6, Math.round(p.getBoundingClientRect().height) + ' px');
  folhaPoe(0); await dorme(600); ok('r345', 'e para baixo ela volta à meia altura, não some', folhaNivel() === 1 && p.classList.contains('mid'));
  gotoSystem('trappist'); await ate(()=>ST.sys === 'trappist' && ACT.kind === 'system' && !FADEIN, 25000); await dorme(600);
  ok('r345', 'numa cena nova ela nasce de novo a meia altura', folhaNivel() === 1, 'nível ' + folhaNivel());
  cl(row); await dorme(700);
  ok('r345', 'de volta ao jeito recolhido, e guardado', !FOLHAM.meio && folhaNivel() === 0 && store.get('carto:folhamodo', '') === 'baixa' && Math.abs(CAM.focusOff.y + 0.5) < 1e-6 && /RECOLHIDA/.test(row.textContent), 'nível ' + folhaNivel() + ' · ' + row.textContent);
  gotoSystem('sol'); await ate(()=>ST.sys === 'sol' && ACT.kind === 'system' && !FADEIN, 25000); await dorme(400);
});
/* r350 · o que ficava em cima do ✕ das fichas no celular: o balão do planetário já fechado e o aviso de clima espacial */
await tenta('r350', 'nada em cima do ✕', async ()=>{
  TUT.v.delete('noite'); TUT.v.add('ceulocal'); localAbre(-23.55, -46.63); await dorme(900); document.getElementById('localnoite').click(); await ate(()=>document.getElementById('tut').classList.contains('on') && TUT.chave === 'noite', 9000);
  ok('r350', 'o ESTA NOITE abre com o balão dele na primeira vez', TUT.chave === 'noite'); localFecha(); await dorme(400);
  ok('r350', 'fechar o planetário leva o balão junto', !document.getElementById('tut').classList.contains('on'));
  ACTION('focus', 'terra'); await dorme(500); folhaPoe(0); await dorme(200); SOLA.teste = true; SOLA.pronto = true; SOLA.tent = 0; solAlertaTenta(); await ate(()=>!!document.getElementById('solalerta') && document.getElementById('solalerta').offsetWidth > 0, 4000); await dorme(300);
  const al = document.getElementById('solalerta'), v0 = al ? getComputedStyle(al).visibility : 'sem'; document.getElementById('panel').classList.add('expanded'); await dorme(300); const v1 = al ? getComputedStyle(al).visibility : 'sem'; document.getElementById('panel').classList.remove('expanded');
  ok('r350', 'o aviso de clima espacial sai da frente da ficha aberta inteira, e volta quando ela desce', v0 === 'visible' && v1 === 'hidden', v0 + ' · ' + v1);
  /* r354 · o aviso que já estava na tela cobria o ✕ do painel aberto depois dele (achado no dia em que o aviso era de verdade) */
  { const v = []; for(const id of ['evtpop', 'mission', 'filtpop', 'cfgpop', 'player']){ const el = document.getElementById(id); el.classList.add('on'); await dorme(120); v.push(id + ' ' + getComputedStyle(al).visibility); el.classList.remove('on'); } await dorme(120); ok('r354', 'com qualquer painel aberto o aviso sai da frente, e volta quando ele fecha', v.every(q=>/hidden$/.test(q)) && getComputedStyle(al).visibility === 'visible', v.join(' · ')); }
  const x = al && al.querySelector('.fpx'); if(x) x.click(); fecharFicha(); await dorme(200);
});

