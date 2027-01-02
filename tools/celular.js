/* PRINTS DO CELULAR (r320): abre o app num Chrome sem tela com a EMULACAO de celular do CDP
   (viewport 390x844, DPR 2, toque ligado: o body.touch do app liga sozinho) e tira um print de
   cada estado para olhar o layout de verdade, sem o iframe de 380 px. Nasceu do pedido dele:
   'alguns botoes nao aparecem corretamente no celular'.
   Uso: node tools/celular.js <pasta-de-saida> [hash] [lang]
   Estados: casa, o menu ⋯ aberto, o card da Terra, o player, o filtro, o manual, o planetario,
   o 1:1 e a linha do tempo. Cada print e <pasta>/<estado>.png.                                   */
const fs = require('fs'), path = require('path'), cp = require('child_process'), http = require('http');
const RAIZ = path.join(__dirname, '..');
if(process.argv[3] === 'tudo'){   /* r350 · os três tamanhos de tela de uma vez */
  const cpT = require('child_process'), fila = [], res = {}; for(const q of [[390, 844], [320, 640], [844, 390], [360, 740]] /* r363 · 360 é a largura de muito Android, e dois ✕ só saíam da tela nela */) for(let p = 1; p <= 3; p++) fila.push([q[0], q[1], p]);
  const t0 = Date.now(), um = ([w, h, p])=>new Promise(ok=>{ const d = path.join(process.argv[2], w + 'x' + h); fs.mkdirSync(d, {recursive:true});
    const f = cpT.spawn(process.execPath, [__filename, d], {env:Object.assign({}, process.env, {CEL_W:String(w), CEL_H:String(h), CEL_PARTE:p + '/3'})}); let o = ''; f.stdout.on('data', x=>o += x); f.stderr.on('data', x=>o += x);
    f.on('close', c=>{ const n = +(o.match(/prints: (\d+)/) || [])[1] || 0, k = w + 'x' + h; res[k] = res[k] || {n:0, ruins:[]}; res[k].n += n; if(c || !n) res[k].ruins.push('parte ' + p + ' (código ' + c + '):\n' + o.split('\n').filter(l=>/^  |FALHA|erro|ACHADO/.test(l) && !/erros de console: \[\]/.test(l)).join('\n')); console.log(k + ' parte ' + p + ': ' + n + ' telas, ' + (c ? 'COM ACHADO' : 'limpa') + ' · ' + Math.round((Date.now() - t0)/1000) + ' s'); ok(); }); });
  Promise.all(Array.from({length:+(process.env.CEL_PAR || 4)}, async (x, k)=>{ await new Promise(r=>setTimeout(r, k*1200)); while(fila.length) await um(fila.shift()); })).then(()=>{ let mal = 0; for(const k in res){ console.log(k + ': ' + res[k].n + ' telas' + (res[k].ruins.length ? '\n' + res[k].ruins.join('\n') : ', layout limpo')); mal += res[k].ruins.length; } process.exit(mal ? 1 : 0); });
} else {
const SAIDA = process.argv[2] || path.join(RAIZ, 'tools', 'telas', 'celular');
const HASH = process.argv[3] || 'sistema=sol', LANG = process.argv[4] || 'pt-BR';
const W = +(process.env.CEL_W || 390), H = +(process.env.CEL_H || 844);
fs.mkdirSync(SAIDA, {recursive:true});
const CHROMES = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'];
const chrome = CHROMES.find(p=>fs.existsSync(p));
if(!chrome){ console.error('nao achei o Chrome'); process.exit(1); }
let PORTA = 0;   /* r350 · pedida ao sistema na hora (três tamanhos de tela rodam ao mesmo tempo) */
const perfil = require('./perfil').novo('universatlas-sonda-cel-');   /* r344 */
const dorme = ms=>new Promise(ok=>setTimeout(ok, ms));
function esperaJson(tent){ return new Promise((ok, erro)=>{ const tenta = ()=>{ http.get('http://127.0.0.1:' + PORTA + '/json', res=>{ let s = ''; res.on('data', d=>s += d); res.on('end', ()=>{ try{ const pg = JSON.parse(s).find(x=>x.type === 'page'); if(pg) return ok(pg); }catch(e){} if(tent-- > 0) setTimeout(tenta, 300); else erro(new Error('sem pagina')); }); }).on('error', ()=>{ if(tent-- > 0) setTimeout(tenta, 300); else erro(new Error('CDP nao respondeu')); }); }; tenta(); }); }
class CDP { constructor(url){ this.ws = new WebSocket(url); this.id = 0; this.pend = new Map(); this.pronto = new Promise(ok=>{ this.ws.addEventListener('open', ok); }); this.ws.addEventListener('message', ev=>{ const m = JSON.parse(ev.data); if(m.id && this.pend.has(m.id)){ const {ok, erro} = this.pend.get(m.id); this.pend.delete(m.id); m.error ? erro(new Error(m.error.message)) : ok(m.result); } }); }
  send(method, params){ const id = ++this.id; return new Promise((ok, erro)=>{ this.pend.set(id, {ok, erro}); this.ws.send(JSON.stringify({id, method, params:params || {}})); }); }
  async eval(expr){ const r = await this.send('Runtime.evaluate', {expression:expr, returnByValue:true, awaitPromise:true}); if(r.exceptionDetails) throw new Error('JS: ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text)); return r.result.value; }
  fecha(){ try{ this.ws.close(); }catch(e){} } }
let codigo = 0;
(async ()=>{
  PORTA = await require('./perfil').porta();
  const proc = require('./perfil').lanca(chrome, ['--headless=new', '--no-sandbox', '--lang=' + LANG, '--hide-scrollbars', '--remote-debugging-port=' + PORTA, '--host-resolver-rules=MAP celestrak.org 127.0.0.1', '--user-data-dir=' + perfil, '--window-size=' + W + ',' + H, 'about:blank']);   /* r345 */
  let cdp = null; const feitos = [], achados = [];
  const AUDITA = `(function(){
    var W = innerWidth, H = innerHeight, out = [];
    var nome = function(e){ if(!e) return '?'; return (e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '')) + ((e.textContent || '').trim() ? ' "' + (e.textContent || '').trim().slice(0, 18) + '"' : ''); };
    var vis = function(e){ var r = e.getBoundingClientRect(); if(r.width < 1 || r.height < 1) return false; for(var p = e; p && p.nodeType === 1; p = p.parentElement){ var s = getComputedStyle(p); if(s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false; } return true; };
    var rola = function(e){ for(var p = e.parentElement; p; p = p.parentElement){ var s = getComputedStyle(p); if(/(auto|scroll)/.test(s.overflowY + ' ' + s.overflowX) && (p.scrollHeight > p.clientHeight + 2 || p.scrollWidth > p.clientWidth + 2)) return true; } return false; };
    if(document.documentElement.scrollWidth > W + 1) out.push('a página rola de lado (' + document.documentElement.scrollWidth + ' px)');
    /* r345 · o aviso (#hint) tem que caber na tela e, com o planetário aberto, ficar abaixo do cabeçalho dele */
    var hi = document.getElementById('hint'); if(hi && hi.classList.contains('on') && vis(hi)){ var rh0 = hi.getBoundingClientRect(); if(rh0.top < -1 || rh0.bottom > H + 1 || rh0.left < -1 || rh0.right > W + 1) out.push('o aviso sai da tela [' + Math.round(rh0.left) + ',' + Math.round(rh0.top) + ' ' + Math.round(rh0.width) + 'x' + Math.round(rh0.height) + ']'); var lp0 = document.getElementById('localpop'), lh0 = (lp0 && lp0.classList.contains('on')) ? lp0.querySelector('.lphead') : null; if(lh0 && rh0.top < lh0.getBoundingClientRect().bottom - 1) out.push('o aviso cai em cima do cabeçalho do planetário'); }
    var els = Array.prototype.slice.call(document.querySelectorAll('button, a[href], input, select, .mbadge, .xbtn')).filter(vis);
    els.forEach(function(e){ if(e.closest('#labels') || rola(e)) return; var r = e.getBoundingClientRect(); if(r.right > W + 2 || r.left < -2 || r.bottom > H + 2 || r.top < -2) out.push('fora da tela: ' + nome(e) + ' [' + Math.round(r.left) + ',' + Math.round(r.top) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ']'); });
    var xs = Array.prototype.slice.call(document.querySelectorAll('.fpx, #cardx2, #localx, #helpx, #missx, #cmpx, #findx, #habpopx, #evtpopx, #novopopx, #playerx, .tphead button, #solalerta .fpx, #bordox')).filter(vis);
    xs.forEach(function(x){ var r = x.getBoundingClientRect(), topo = document.elementFromPoint(r.left + r.width/2, r.top + r.height/2);
      if(!(r.left >= 0 && r.right <= W + 1 && r.top >= 0 && r.bottom <= H + 1)) out.push('✕ fora da tela: ' + nome(x));
      else if(topo !== x && !x.contains(topo) && !x.closest('#solalerta:not(.on)')){    var P = '#help,#cmp,#mission,#finder,#habpop,#evtpop,#eclpop,#satpop,#tourpop,#novopop,#datepop,#cfgpop,#filtpop,#velpop,#player,#localpop,#panel', pa = topo ? topo.closest(P) : null, pb = x.closest(P); if(!(pa && pa !== pb)) out.push('✕ coberto por ' + nome(topo) + ': ' + nome(x)); }
      if(Math.min(r.width, r.height) < 27.5) out.push('✕ pequeno para o dedo (' + Math.round(r.width) + 'x' + Math.round(r.height) + '): ' + nome(x)); });
    /* r353 · a bordo: a faixa de baixo não cai em cima da barra da viagem, e o nome da nave cabe ao lado dos botões */
    var bb = document.getElementById('bordobaixo'), tcb = document.getElementById('trajclock'), bn = document.getElementById('bordonome');
    if(bb && vis(bb)){ var rb = bb.getBoundingClientRect(), rc = tcb && vis(tcb) ? tcb.getBoundingClientRect() : null; if(rc && rb.bottom > rc.top + 1) out.push('os botões de olhar caem na barra da viagem'); if(rb.top < 90) out.push('a faixa de baixo toma a tela inteira'); if(bn && bn.scrollWidth > bn.clientWidth + 2) out.push('o nome da nave não cabe: ' + bn.textContent); var cb = document.getElementById('bordocap').getBoundingClientRect(); if(cb.left < 0 || cb.right > W + 1) out.push('a legenda da mira sai da tela'); }
    /* r329 · o card no celular: o ENTRAR mora no cabeçalho e fica inteiro na tela; o nome que não cabe corre (ou ganha
       reticências); e o cabeçalho inteiro aparece com a folha recolhida */
    var pn = document.getElementById('panel'), hd = document.getElementById('panelhead'), ng = document.getElementById('navgo');
    if(W < 900 && pn && vis(pn)){
      var rp = pn.getBoundingClientRect(), rh = hd.getBoundingClientRect();
      if(rh.bottom > H + 1 || rh.top < rp.top - 1) out.push('o cabeçalho do card não cabe na folha [' + Math.round(rh.top) + ' a ' + Math.round(rh.bottom) + ' de ' + H + ']');
      if(ng){ var rn = ng.getBoundingClientRect(); if(!ng.closest('#panelhead')) out.push('o ENTRAR não está no cabeçalho do card'); else if(rn.left < 0 || rn.right > W + 1 || rn.top < rp.top || rn.bottom > H + 1 || rn.height < 30) out.push('o ENTRAR do cabeçalho está cortado ou pequeno [' + Math.round(rn.left) + ',' + Math.round(rn.top) + ' ' + Math.round(rn.width) + 'x' + Math.round(rn.height) + ']'); }
      var jan = document.querySelector('#headmini .nomejan'); if(jan && jan.firstElementChild.offsetWidth - jan.clientWidth > 2 && !/corre|corta/.test(jan.className)) out.push('o nome do card não cabe e não corre: ' + jan.textContent);
      var sk = document.querySelector('#headmini .subkind'); if(sk && sk.getBoundingClientRect().width < 60 && sk.textContent.length > 8) out.push('o subtítulo do card ficou espremido: ' + sk.textContent);
    }
    return JSON.stringify(out.filter(function(v, i, a){ return a.indexOf(v) === i; }).slice(0, 10));
  })()`;
  try{
    const pg = await esperaJson(60);
    cdp = new CDP(pg.webSocketDebuggerUrl); await cdp.pronto;
    await require('./tlecache').liga(cdp).catch(()=>{});   /* r326: os satélites vêm da cópia em disco (tools/tlecache.js), nunca direto do CelesTrak */
    await cdp.send('Runtime.enable'); await cdp.send('Page.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {width:W, height:H, deviceScaleFactor:2, mobile:true, screenWidth:W, screenHeight:H});
    await cdp.send('Emulation.setTouchEmulationEnabled', {enabled:true, maxTouchPoints:5});
    await cdp.send('Emulation.setUserAgentOverride', {userAgent:'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Mobile Safari/537.36'});
    await cdp.send('Page.navigate', {url:'file:///' + path.join(RAIZ, 'index.html').replace(/\\/g, '/') + '#' + HASH});
    const t0 = Date.now(); let pronto = false;
    while(Date.now() - t0 < 180000){ pronto = await cdp.eval(`(function(){ try{ return typeof ACT !== 'undefined' && !!ACT && !!ACT.scene && document.getElementById('boot').classList.contains('off'); }catch(e){ return false; } })()`).catch(()=>false); if(pronto) break; await dorme(400); }
    if(!pronto) throw new Error('o boot nao fechou');
    await cdp.eval(`(function(){ (${process.env.CEL_PRIMEIRA ? "['boasvindas']" : "['boasvindas','cmpcard','ceulocal','registro','linhadotempo','lt_intro','satvivo','ceuhoje','subsis','sensores','isspass','ladrilhos','busca','comparar']"}).forEach(k=>TUT.v.add(k)); if(typeof tutFecha === 'function') try{ tutFecha(); }catch(e){} return document.body.className; })()`).then(c=>console.log('body: ' + c));
    async function print(nome, prep){
      try{ if(prep) await cdp.eval('(function(){ try{ ' + prep + ' }catch(e){ return "erro: " + e.message; } return "ok"; })()').then(r=>{ if(r !== 'ok') console.log(nome + ': ' + r); }); }catch(e){ console.log(nome + ': ' + e.message); }
      await dorme(1400);
      /* r359 · com o véu de uma troca na frente não há tela para conferir: espera ele sair (até 8 s) */
      for(let i = 0; i < 40; i++){ if(!(await cdp.eval("document.getElementById('fader').classList.contains('on')"))){ if(i) await dorme(700); break; } await dorme(200); }
      const sh = await cdp.send('Page.captureScreenshot', {format:'png'});
      fs.writeFileSync(path.join(SAIDA, nome + '.png'), Buffer.from(sh.data, 'base64'));
      feitos.push(nome);
      /* r325 · A CONFERÊNCIA DO LAYOUT, além do print: a página não pode rolar de lado, nenhum botão visível pode ficar
         fora da tela (salvo dentro de uma área que rola) e o ✕ de todo painel aberto tem que estar na tela, por cima
         de tudo e com pelo menos 28 px para o dedo. Foi assim que o ✕ do planetário ficou sem saída no r299 */
      try{
        const r = JSON.parse(await cdp.eval(AUDITA));
        if(r.length){ achados.push({nome, r}); console.log('  ' + nome + ': ' + r.join(' | ')); }
      }catch(e){ console.log('  ' + nome + ': a conferência falhou · ' + e.message); }
    }
    const FECHA = "['help','cmp','mission','finder','habpop','evtpop','eclpop','satpop','tourpop','novopop','datepop','cfgpop','filtpop','velpop','player'].forEach(function(id){ var e = document.getElementById(id); if(e) e.classList.remove('on'); }); if(typeof HAB !== 'undefined') HAB.rodando = false; if(typeof LOCAL !== 'undefined' && LOCAL.on) localFecha(); if(typeof moreClose === 'function') moreClose();";
    /* r350 · EM PARTES: CEL_PARTE=2/4 roda só a segunda de quatro partes. Cada bloco de telas começa fechando tudo e volta ao mapa
       do Sol no fim, então os blocos não dependem uns dos outros; `node tools/celular.js <pasta> tudo` solta os três tamanhos
       de tela, cada um em três partes, e junta o resumo */
    const PARTE = String(process.env.CEL_PARTE || '1/1').split('/').map(Number), BL = [], bloco = f=>BL.push(f);
    bloco(async ()=>{
    await print('1-casa', '');
    await print('2-menu', "document.getElementById('btnmore').click();");
    await print('3-card-terra', "if(typeof moreClose === 'function') moreClose(); ACTION('focus','terra');");
    await print('4-player', "document.getElementById('btnsnd').click();");
    await print('4b-player-vol2', "document.querySelector('#pl_albs button[data-alb=v2]').click();");   /* r340 · o segundo álbum, com a capa e a lista dele */
    await print('5-filtro', "document.querySelector('#pl_albs button[data-alb=v1]').click(); document.getElementById('btnsnd').click(); document.getElementById('btnfilt').click();");
    await print('6-config', "document.getElementById('filtpop').classList.remove('on'); document.getElementById('btncfg').click();");
    await print('7-manual', "document.getElementById('cfgpop').classList.remove('on'); document.getElementById('btnhelp').click();");
    await print('8-registro', "document.getElementById('help').classList.remove('on'); missOpen();");
    await print('9-planetario', "missClose(); fecharFicha(); localAbre(-23.55,-46.63);");
    await print('10-busca', "localFecha(); findOpen();");
    await print('11-data', "findClose(); document.getElementById('btndata').click();");
    await print('12-eventos', "document.getElementById('dp_eventos').click();");
    await print('13-linha-do-tempo', "document.getElementById('evtpop').classList.remove('on'); document.getElementById('datepop').classList.remove('on'); ACTION('focus','voyager2'); trajStart('voyager2');");
    await dorme(2500); await print('13b-linha-do-tempo', '');
    await print('14-1para1', "trajLimpar(); fecharFicha(); trocaEscala();");
    await dorme(2500); await print('14b-1para1', '');
    await print('15-sol', "trocaEscala(); setTimeout(()=>ACTION('focus','sol'), 1200);");
    await dorme(6000); await print('15b-sol', '');
    await print('16-aviso-clima', "if(typeof tutFecha === 'function') tutFecha(); SOLA.teste = true; SOLA.pronto = true; SOLA.tent = 0; solAlertaTenta();");   /* r324 · o aviso de clima espacial, forçado */
    });
    bloco(async ()=>{
    /* r325 · mais nove telas que só eram vistas à mão */
    await print('17-comparar', "var x = document.querySelector('#solalerta .fpx'); if(x) x.click(); " + FECHA + " fecharFicha(); openCompare(ALLBODIES.terra, ALLBODIES.lua);");
    await print('18-bancada', FECHA + " abrirHab('terra');");
    await print('19-novidades', FECHA + " novoAbre();");
    await print('20-rotas', FECHA + " tourToggle();");
    await print('21-satelites', FECHA + " satCfgAbre();");
    await print('22-planetario-noite', FECHA + " localAbre(-23.55,-46.63); setTimeout(function(){ document.getElementById('localnoite').click(); }, 500);");
    await dorme(2500); await print('22b-planetario-noite', '');
    await print('23-planetario-lua', FECHA + " localAbrirPara('lua', true);");
    await print('24-ficha-saturno', FECHA + " ACTION('focus','saturno');");
    await print('25-foco-terra', "fecharFicha(); gotoFocus('terra');");
    await dorme(3500); await print('25b-foco-terra', '');
    await print('26-tour', "tourStart ? tourStart('solar') : 0;");
    await dorme(2500); await print('26b-tour', '');
    });
    bloco(async ()=>{
    /* r329 · o card recolhido com nome comprido, e as outras duas alturas da folha */
    await print('27-card-nome-comprido', "if(typeof tutFecha === 'function') tutFecha(); if(TOUR.on) tourStop(); " + FECHA + " gotoSystem('sol'); setTimeout(function(){ ACTION('focus','tsuchinshan'); }, 2600);");
    await dorme(3200); await print('27b-card-nome-comprido', '');
    await print('29-card-aberto', "folhaPoe(2);");   /* r333 · a altura do meio saiu */
    await print('30-card-recolhido-sistema', "folhaPoe(0); fecharFicha();");
    });
    bloco(async ()=>{
    /* r332 · os fenômenos das luas de Júpiter nos eventos, e o planetário de Marte com ESTA NOITE e os trânsitos */
    await print('31-eventos-jupiter', FECHA + " document.getElementById('dp_eventos').click(); setTimeout(function(){ document.querySelector('#evttags button[data-tag=jup]').click(); }, 300);");
    await print('32-planetario-marte-noite', "document.getElementById('evtpop').classList.remove('on'); " + FECHA + " localAbrirPara('marte'); setTimeout(function(){ document.getElementById('localnoite').click(); }, 600);");
    await dorme(2200); await print('32b-planetario-marte-transitos', "var sc = document.querySelector('#localcard .popscroll'); if(sc) sc.scrollTop = 99999;");
    await print('33-fecha-marte', "localFecha(); LOCAL.mundo = 'terra';");
    });
    bloco(async ()=>{
    /* r334 · a luneta de Júpiter (Tóquio, no meio de uma sombra de Io) e o card de Júpiter com a porta dela */
    await print('34-jupiter-card', "localAbre(35.68, 139.69); SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2026, 11, 27, 20, 47, 48); setTimeout(function(){ localFicha('jupiter', 'corpo'); }, 500);");
    await print('35-luneta', "localLuneta();");
    await print('36-fecha-luneta', "localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now();");
    });
    bloco(async ()=>{
    /* r335 · a luneta em Saturno, o card ESTA NOITE com a chuva de meteoros e os botões da luneta, e o card da chuva */
    await print('37-luneta-saturno', "localAbre(-23.55, -46.63); SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2027, 9, 10, 3, 0); setTimeout(function(){ localLuneta('saturno'); }, 600);");
    await print('38-noite-chuva', "LOCAL.segue = null; LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix(); SIMT.data = Date.UTC(2026, 11, 13, 22, 0); setTimeout(function(){ localNoiteCard(); }, 500);");
    await print('39-chuva-card', "SIMT.data = Date.UTC(2026, 11, 14, 5, 30); LOCAL.az = 352; LOCAL.alt = 33; setTimeout(function(){ localFicha('geminidas', 'chuva'); }, 500);");
    await print('40-fecha-chuva', "localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now();");
    });
    bloco(async ()=>{
    /* r336 · as conjunções nos eventos, o planetário aberto numa conjunção, Netuno na luneta e os meteoros com o VER CHOVER */
    await print('41-conjuncoes', "document.getElementById('dp_eventos').click(); setTimeout(function(){ document.querySelector('#evttags button[data-tag=conj]').click(); }, 300);");
    await print('42-conj-ver', "document.querySelector('#evttags button[data-tag=todos]').click(); document.getElementById('evtpop').classList.remove('on'); localAbre(-23.55, -46.63); setTimeout(function(){ conjVer('venus', 'marte', Date.UTC(2027, 10, 25, 0, 57)); }, 500);");
    await print('43-luneta-netuno', "SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2027, 9, 1, 2, 0); setTimeout(function(){ localLuneta('netuno'); }, 400);");
    await print('44-chuva-card', "LOCAL.segue = null; LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix(); SIMT.pausado = false; SIMT.data = Date.UTC(2026, 11, 14, 5, 33); LOCAL.az = 352; LOCAL.alt = 33; setTimeout(function(){ localFicha('geminidas', 'chuva'); }, 500);");
    await print('45-chovendo', "document.getElementById('localcardlapso').click(); setTimeout(function(){ var rv = LOCAL.radVis[0], seq = [[0.955, 0.42], [0.99, 0.62], [0.02, 0.35], [0.935, 0.70], [0.01, 0.50]], n = 0, rnd = function(){ var q = seq[Math.floor(n/5) % seq.length], v = [q[0], q[1], 0.9, [0.05, 0.3, 0.6, 0.12, 0.8][Math.floor(n/5) % 5], 0.5][n % 5]; n++; return v; }; for(var k = 0; k < 5; k++) localMeteoro(rv.c, rv.dir, rnd); }, 900);   /* cinco riscos dentro do campo da tela, de brilhos diferentes */");
    await print('46-fecha-r336', "localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now();");
    });
    bloco(async ()=>{
    /* r338 · a agenda do lugar, o ESTA NOITE com a ocultação, a Lua na luneta escondendo Antares e o Hale-Bopp no céu de Lisboa */
    await print('47-agenda', "SIMT.vel = 'seg'; SIMT.pausado = true; SIMT.data = Date.UTC(2026, 11, 28, 15, 0); localAbre(-23.55, -46.63); setTimeout(function(){ LOCAL.tz = -10800; LOCAL.nuvemErro = true; localAgendaCard(); }, 300);");
    await print('48-agenda-pronta', "void 0;");
    await print('49-noite-ocultacao', "SIMT.data = Date.UTC(2027, 1, 27, 23, 0); setTimeout(function(){ localNoiteCard(); }, 300);");
    await print('50-lua-luneta', "ocuVer(Date.UTC(2027, 1, 28, 5, 0, 1), Date.UTC(2027, 1, 28, 5, 46, 4), true, 'ANTARES'); SIMT.pausado = true;");
    await print('51-cometa', "localFecha(); SIMT.data = Date.UTC(1997, 3, 1, 20, 10); localAbre(38.72, -9.14); setTimeout(function(){ LOCAL.tz = 3600; var c = localCalc(SIMT.data, 38.72, -9.14).cometas[0]; LOCAL.az = c.az*180/Math.PI; LOCAL.alt = c.alt*180/Math.PI + 4; LOCAL.fov = 60; LOCAL.cam.fov = 60; LOCAL.cam.updateProjectionMatrix(); LOCAL.ultimo = 0; }, 500);");
    await print('52-cometa-card', "localFicha('halebopp', 'corpo');");
    await print('53-fecha-r338', "localFecha(); SIMT.pausado = false; SIMT.vel = 'real'; SIMT.data = Date.now();");
    });
    bloco(async ()=>{
    /* r339 · trocar de modo de dentro de outro sistema: o cênico no centro da galáxia, e o 1:1 aberto no lugar dele (o botão de verdade) */
    await print('54-outro-sistema', FECHA + " fecharFicha(); VOOLONGE = null; DE11 = null; if(ESCR.on){ ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); } gotoSystem('sgra');");
    await dorme(2500); await print('55-outro-sistema-1para1', "document.getElementById('modebtn').click();");
    await dorme(5000); await print('55b-outro-sistema-1para1', '');
    await print('56-fecha-r339', "fecharFicha(); voltarParaCasa();");
    await dorme(4500);
    });
    bloco(async ()=>{
    /* r343 · o mapa de um eclipse (a lista, o mapa com um lugar marcado, o zoom, o da Lua), TRAPPIST-1 e Alpha Centauri no 1:1 e o botão da passagem de um cometa */
    await print('57-eclipses-lista', FECHA + " EVTF.tag = 'eclipse'; EVTF.tempo = 'fut'; EVTF.q = ''; evtChips(); evtRender(); document.getElementById('evtpop').classList.add('on');");
    await print('58-eclipse-mapa', "emapaAbre(Date.UTC(2026, 7, 12, 17, 46), 42.34, -3.70);");
    await dorme(1500); await print('58b-eclipse-mapa', '');
    await print('59-eclipse-zoom', "emapaZoom(1); emapaZoom(1);");
    await print('60-eclipse-lua', "emapaAbre(Date.UTC(2028, 11, 31, 16, 52), 35.68, 139.69);");
    await dorme(1500); await print('60b-eclipse-lua', '');
    await print('61-trappist-cenico', FECHA + " if(ESCR.on){ ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); } VOOLONGE = null; DE11 = null; gotoSystem('trappist');");
    await dorme(2500); await print('62-trappist-1para1', "document.getElementById('modebtn').click();");
    await dorme(5000); await print('62b-trappist-1para1', '');
    await print('63-trappist-ficha', "ACTION('focus', 't1e');");
    await dorme(600); await print('63b-trappist-entrar', "enterTarget('focus', 't1e');");
    await dorme(3500); await print('63c-trappist-de-perto', '');
    await print('64-alphacen-cenico', "fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); gotoSystem('alphacen');");
    await dorme(2500); await print('64b-alphacen-1para1', "document.getElementById('modebtn').click();");
    await dorme(5000); await print('64c-alphacen-1para1', '');
    await print('65-casa-cenico', "ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(3500); await print('65b-cometa-botao', "ACTION('focus', 'mcnaught'); if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('66-fecha-r343', "fecharFicha();");
    });
    bloco(async ()=>{
    /* r344 · o zoom nos corpos pequenos, o mapa de um trânsito, a luneta no Sol, a cena 1:1 de um sistema do censo e o céu de outro sol */
    await print('67-yr4-1para1', "ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); gotoSystem('sol');");
    await dorme(4500); await print('67b-yr4-voo', "irAoCorpo('yr4');");
    await dorme(6500); await print('67c-yr4-de-perto', '');
    await print('68-transito-lista', "fecharFicha(); EVTF.tag = 'transito'; EVTF.tempo = 'tud'; EVTF.q = ''; evtChips(); evtRender(); document.getElementById('evtpop').classList.add('on');");
    await print('68b-transito-mapa', "emapaAbre(Date.UTC(2032, 10, 13, 8, 54), 30.04, 31.24);");
    await dorme(1200); await print('68c-transito-mapa', '');
    await print('68d-transito-planetario', "document.getElementById('eclplan').click();");
    await dorme(3500); await print('68e-transito-luneta', '');
    await print('69-censo-cenico', FECHA + " SIMT.data = Date.now(); SIMT.vel = 'real'; VOOLONGE = null; DE11 = null; gotoSystem('pegasi51');");
    await dorme(6000); await print('69b-censo-1para1', '');
    await print('69c-censo-planeta', "irAoCorpo('dimidium');");
    await dorme(4500); await print('69d-censo-de-perto', '');
    await print('70-ceu-trappist-ficha', "fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('trappist');");
    await dorme(3500); await print('70b-ceu-botao', "ACTION('focus', 't1e'); if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('70c-ceu-trappist', "document.getElementById('btnlocal').click();");
    await dorme(3500); await print('70d-ceu-estrela', "LOCAL.az = 270; LOCAL.alt = 16; LOCAL.fov = 40; LOCAL.cam.fov = 40; LOCAL.cam.updateProjectionMatrix(); LOCAL.ultimo = 0;");
    await dorme(1200); await print('70e-ceu-proxima', "LOCAL.mundo = 'proximab'; localAbre(0, 72); LOCAL.az = 0; LOCAL.alt = 30; LOCAL.fov = 70; LOCAL.cam.fov = 70; LOCAL.cam.updateProjectionMatrix();");
    await dorme(2500); await print('70f-ceu-proxima', '');
    await print('71-fecha-r344', FECHA + " LOCAL.mundo = 'terra'; fecharFicha(); gotoSystem('sol');");
    });
    bloco(async ()=>{
    /* r345 · Kepler-16 no 1:1, o céu dos dois sóis, o céu de perto de Sírius e as anãs vizinhas no mapa */
    await print('72-k16-1para1', "ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); VOOLONGE = null; DE11 = null; SIMT.vel = 'seg'; SIMT.data = K16_EP + 9*86400000; SIMT.pausado = true; gotoSystem('kepler16');");
    await dorme(5500); await print('72b-k16-planeta', "ACTION('focus', 'kepler16b'); if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('73-k16-ceu', "fecharFicha(); SIMT.data = K16_EP + 6.2*86400000; exoCeuVer('kepler16b');");
    await dorme(3500); await print('73b-k16-dois-sois', "(function(){ var C = localCalcMundo(SIMT.data, LOCAL.lat, LOCAL.lon); LOCAL.az = ((((C.sol.az + C.exo.sol2.az)/2/D2R) % 360) + 360) % 360; LOCAL.alt = 16; LOCAL.fov = 50; LOCAL.cam.fov = 50; LOCAL.cam.updateProjectionMatrix(); LOCAL.ultimo = 0; })();");
    await print('74-sirius-ceu', FECHA + " SIMT.data = Date.UTC(2027, 0, 1, 3); exoCeuVer('siriusa');");
    await dorme(3500); await print('74b-sirius-b', "(function(){ var C = localCalcMundo(SIMT.data, LOCAL.lat, LOCAL.lon), sb = C.exo.ext.find(function(x){ return x.id === 'siriusb'; }); if(sb && sb.alt > 0){ LOCAL.az = (((sb.az/D2R) % 360) + 360) % 360; LOCAL.alt = Math.max(5, sb.alt/D2R - 4); LOCAL.ultimo = 0; } })();");
    await print('75-viz-casa', FECHA + " LOCAL.mundo = 'terra'; SIMT.data = Date.now(); SIMT.pausado = false; SIMT.vel = 'real'; gotoSystem('sol');");
    await dorme(5000); await print('75b-viz-12al', "CEUN.on = true; ACT.labels.forEach(function(l){ if(l.ceuNome) l.off = false; }); ZOOM = null; CAM.dist = 12*LY_UA*ESCR_UA;");
    await dorme(1500); await print('75c-viz-ficha', "ACTION('estrela', 'viz_estreladeteegarden'); if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('76-fecha-r345', FECHA + " fecharFicha(); CEUN.on = false; ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    });
    bloco(async ()=>{
    /* r346 · a ficha da nossa casa pelo nome, Andrômeda no mapa 1:1 com os lugares de dentro, Sírius e Betelgeuse no 1:1 e o céu de Kepler-452b com as estrelas do Gaia */
    await dorme(4500); await print('77-1para1-casa', "ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(5500); await print('77b-casa-ficha', "ZOOM = null; CAMTW = null; CAM.dist = 60*LY_UA*ESCR_UA; ACTION('sys', 'sol');");
    });
    bloco(async ()=>{
    /* r347 · o toque em Andrômeda, de casa, centraliza a galáxia */
    await dorme(1200); await print('77c-andromeda-toque', "fecharFicha(); ZOOM = null; CAMTW = null; CAM.dist = 3.4e6*LY_UA*ESCR_UA; ACTION('galviz', 'andromeda');");
    await dorme(1900); await print('77d-andromeda-centro', "ZOOM = null;");
    await dorme(1200); await print('78-andromeda-voo', "fecharFicha(); voarAteGalaxia('andromeda');");
    await dorme(7000); await print('78b-andromeda-chegada', "ZOOM = null;");
    await print('78c-andromeda-zoom', "ZOOM = null; CAM.dist = 110000*LY_UA*ESCR_UA*1.2;");
    await dorme(1500); await print('78d-nucleo-ficha', "ACTION('sys', 'nucleoM31'); if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('79-sirius-1para1', "fecharFicha(); VOOLONGE = null; DE11 = null; gotoSystem('sirius');");
    await dorme(5500); await print('79b-sirius-b', "ACTION('focus', 'siriusb');");
    await print('80-betelgeuse', "fecharFicha(); gotoSystem('betelgeuse');");
    await dorme(5500); await print('80b-betelgeuse-ficha', "ACTION('focus', SYS.betelgeuse.star.id); if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('81-k452-ceu', FECHA + " fecharFicha(); escrPrepara('kepler452').then(function(){ exoCeuVer('kepler452b'); });");
    await dorme(6000); await print('81b-k452-estrelas', "LOCAL.alt = 42; LOCAL.ultimo = 0;");
    await print('82-fecha-r346', FECHA + " LOCAL.mundo = 'terra'; fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    });
    bloco(async ()=>{
    /* r348 · o ✕ sobe um degrau: fechando a ficha da Lua, a Terra e a Lua ficam na mesma vista */
    await dorme(4500); await print('83-1para1', "ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(5500); await print('83b-lua', "irAoCorpo('lua');");
    await dorme(7000); await print('83c-fecha-lua', "document.getElementById('cardx2').click();");
    await dorme(2600); await print('83d-terra-e-lua', "ZOOM = null;");
    await print('84-fecha-r348', FECHA + " fecharFicha(); fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    });
    bloco(async ()=>{
    /* r350 · as estrelas do planetário com nome, as outras galáxias e os discos de poeira */
    await print('85-estrela-terra', FECHA + " LOCAL.mundo = 'terra'; localAbre(-23.55, -46.63); SIMT.vel = 'seg'; SIMT.data = Date.UTC(2027, 0, 2, 3, 0);");
    await dorme(3000); await print('85b-estrela-ficha', "localFichaPonto({ceu6:1, i:CEU6.findIndex(function(c){ return c[4] === 41312; })});");
    await dorme(900); await print('85c-estrela-censo', "localFichaPonto({ceu6:1, i:CEU6.findIndex(function(c){ return c[4] === 40526; })});");
    await print('86-estrela-k452', FECHA + " escrPrepara('kepler452').then(function(){ exoCeuVer('kepler452b'); });");
    await dorme(6000); await print('86b-estrela-k452-ficha', "LOCAL.alt = 42; LOCAL.ultimo = 0; localToqueNoCeu(LOCAL.W/2, LOCAL.H*0.3); if(!LOCAL.marca) localFichaPonto({lista:1, i:3});");
    await print('87-1para1', FECHA + " LOCAL.mundo = 'terra'; SIMT.vel = 'real'; ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(5500); await print('87b-universo', "ZOOM = null; CAM.dist = 6e7*LY_UA*ESCR_UA;");
    await dorme(1500); await print('87c-redemoinho', "voarAteGalaxia('redemoinho');");
    await dorme(6500); await print('87d-redemoinho-chegada', "ZOOM = null;");
    await print('87e-sombrero', "voarAteGalaxia('sombrero');");
    await dorme(6500); await print('87f-sombrero-chegada', "ZOOM = null;");
    await print('87g-triangulo', "voarAteGalaxia('triangulo');");
    await dorme(6500); await print('87h-ngc604', "ACTION('sys', 'ngc604'); if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('88-vega', "fecharFicha(); VOOLONGE = null; DE11 = null; gotoSystem('vega');");
    await dorme(5500); await print('88b-vega-disco', "ACTION('focus', 'vegadisk'); if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('89-fomalhaut', "fecharFicha(); gotoSystem('fomalhaut');");
    await dorme(5500); await print('89b-fomalhaut-b', "ACTION('focus', 'fomalhautb');");
    await print('89-fecha-r350', FECHA + " fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(3000);
    });
    bloco(async ()=>{
    /* r351 · as nebulosas no tamanho real, os aglomerados globulares e as galáxias famosas */
    await print('90-1para1', FECHA + " SIMT.vel = 'real'; ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(5500); await print('90b-orion-voo', "ACTION('sys', 'orion'); setTimeout(function(){ document.getElementById('navgo').click(); }, 700);");
    await dorme(6500); await print('90c-orion', "ZOOM = null;");
    await print('90d-orion-folha', "if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('90e-anel', "if(typeof folhaPoe === 'function') folhaPoe(0); voarAteNebula('m57');");
    await dorme(6500); await print('90f-anel-chegada', "ZOOM = null;");
    await print('91-halo', "fecharFicha(); VOOLONGE = null; ZOOM = null; CAM.dist = 9e4*LY_UA*ESCR_UA;");
    await dorme(2500); await print('91b-halo-ficha', "ACTION('galviz', 'vialactea'); if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('91c-m13', "if(typeof folhaPoe === 'function') folhaPoe(0); voarAteGalaxia('gl_ngc6205');");
    await dorme(6500); await print('91d-m13-chegada', "ZOOM = null;");
    await print('92-m87', "voarAteGalaxia('m87');");
    await dorme(6500); await print('92b-m87-chegada', "ZOOM = null; if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('92c-virgem', "if(typeof folhaPoe === 'function') folhaPoe(0); voarAteGalaxia('agvirgem');");
    await dorme(6500); await print('92d-virgem-chegada', "ZOOM = null;");
    await print('93-galaxia-do-fundo', "fecharFicha(); ACTION('galviz', 'gf_' + galCampoLe().nomes.indexOf('M106')); if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('93-fecha-r351', FECHA + " fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(3000);
    });
    bloco(async ()=>{
    /* r352 · os restos de supernova, os aglomerados abertos e a rota do céu profundo */
    await print('94-1para1', FECHA + " SIMT.vel = 'real'; ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(5500); await print('94b-cassiopeia', "voarAteGalaxia('cassiopeiaa');");
    await dorme(6500); await print('94c-cassiopeia-chegada', "ZOOM = null;");
    await print('94d-cassiopeia-folha', "if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('94e-hiades', "if(typeof folhaPoe === 'function') folhaPoe(0); voarAteGalaxia('hiades');");
    await dorme(6500); await print('94f-hiades-chegada', "ZOOM = null;");
    await print('95-duplo', "voarAteGalaxia('duplo');");
    await dorme(6500); await print('95b-duplo-chegada', "ZOOM = null;");
    await print('95c-rotas', "fecharFicha(); var bR = document.getElementById('misstour'); if(bR) bR.click();");
    await print('96-tour', "document.getElementById('tourpop').classList.remove('on'); if(typeof missClose === 'function') missClose(); tourRota('fundo', true); tourStart();");
    await dorme(6500); await print('96b-tour-parada', "");
    await print('96c-via-lactea', "tourStop(true); VOOCEU = null; VOOLONGE = null; CAM.pivot.set(0, 0, 0); CAM.dist = 9e4*LY_UA*ESCR_UA; ACTION('galviz', 'vialactea'); if(typeof folhaPoe === 'function') folhaPoe(2); setTimeout(function(){ document.querySelectorAll('#panelbody .mk.dob').forEach(function(e){ e.click(); }); }, 500);");
    await print('96-fecha-r352', FECHA + " fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(3000);
    });
    bloco(async ()=>{
    /* r353 · a bordo: a cápsula, as fotos famosas, a estação, a sonda, o cometa, o Webb e a guia do registro */
    await print('97-abordo-capsula', FECHA + " SIMT.vel = 'real'; aBordo('apollo11');");
    await dorme(6500); await print('97b-capsula-dentro', "TRAJ.pausado = true;");
    await print('97c-foto', "fotoAbre('nascerdaterra');");
    await dorme(9500); await print('97d-foto-aberta', "hideHint();");
    await print('97e-foto-de-verdade', "fotoMostra();");
    await print('97f-foto-artemis', "fotoMostra(); fotoAbre('pordaterra');");
    await print('97f1-foto-artemis-desenho', "document.getElementById('bordopele').click();"); await print('97f2-por-fora-foto', "document.getElementById('bordopele').click(); dentroLiga(false); CAM.dist = 0.02; document.getElementById('trajpele').click();"); await print('97f3-por-fora-desenho', "document.getElementById('trajpele').click();");
    await dorme(7500); await print('97g-artemis', "");
    await print('98-iss', "aBordo('iss');");
    await dorme(6000); await print('98b-iss-sol', "bordoOlha('sol');");
    await print('98c-webb', "aBordo('jwst');");
    await print('98d-voyager', "aBordo('voyager2');");
    await dorme(6500); await print('98e-voyager-saturno', "TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(Date.UTC(1981, 7, 25, 22));");
    await print('98f-halley', "aBordo('halley');");
    await dorme(6000); await print('98g-halley-dentro', "TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(Date.UTC(1986, 1, 9));");
    await print('99-guia', "trajLimpar(); fecharFicha(); MISS.filtro = 'missoes'; missOpen();");
    await print('99b-guia-meio', "document.getElementById('misslist').scrollTop = 520;");
    await print('99c-guia-busca', "document.getElementById('misslist').scrollTop = 0; MISS.q = 'apollo'; missRender();");
    await print('99-fecha-r353', "MISS.q = ''; MISS.filtro = 'tudo'; " + FECHA + " fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(3000);
    });
    bloco(async ()=>{
    /* r354 · as galáxias satélites e as correntes de estrelas */
    await print('99h-1para1', FECHA + " SIMT.vel = 'real'; ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(5500); await print('99i-familia', "VOOLONGE = {nome:'x', ly:1}; CAM.pivot.copy(ACT.galCentro); CAM.dist = 7e5*LY_UA*ESCR_UA;");
    await print('99j-corrente', "profAbre('co_sagittarius');");
    await dorme(6500); await print('99k-corrente-chegada', "ZOOM = null;");
    await print('99l-corrente-folha', "if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('99m-sagitario', "if(typeof folhaPoe === 'function') folhaPoe(0); voarAteGalaxia('an_sagittarius');");
    await dorme(6500); await print('99n-sagitario-chegada', "ZOOM = null;");
    await print('99o-maquina', "voarAteGalaxia('an_antlia2');");
    await dorme(6500); await print('99p-maquina-folha', "if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('99q-via-lactea', "VOOCEU = null; VOOLONGE = null; CAM.pivot.set(0, 0, 0); CAM.dist = 3e5*LY_UA*ESCR_UA; ACTION('galviz', 'vialactea'); if(typeof folhaPoe === 'function') folhaPoe(2); setTimeout(function(){ document.querySelectorAll('#panelbody .mk.dob').forEach(function(e, i){ if(i < 2) e.click(); }); }, 500);");
    await print('99r-busca', "fecharFicha(); findOpen(); document.getElementById('findin').value = 'satelite'; findRender('satelite');");
    await print('99-fecha-r354', FECHA + " if(typeof findClose === 'function') findClose(); fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(3000);
    });
    bloco(async ()=>{
    /* r355 · os momentos, o pouso de dentro do módulo e a rota A BORDO */
    await print('99s-momento', FECHA + " SIMT.vel = 'real'; momentoAbre('pousoaguia');");
    await dorme(6500); await print('99s1-descida', "hideHint(); window.pP = (TRAJ.geo.jd0 + TRAJ.geo.ev.pouso - 2440587.5)*86400000; TRAJ.passo = null; TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(window.pP - 75000);");
    await print('99s2-no-chao', "TRAJ.prog = trajProgDeMs(window.pP);");
    await print('99s3-nasce', "momentoAbre('terranasce');");
    await dorme(6000); await print('99s4-nasce-dentro', "TRAJ.passo = null; TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(Date.UTC(1968, 11, 24, 16, 38));");
    await print('99s5-tour', "dentroLiga(false); trajLimpar(); fecharFicha(); ROTAS.abordo.lista.forEach(function(p){ p.ms = 90000; }); tourRota('abordo', true); tourStart();");
    await dorme(6000); await print('99s6-tour-pouso', "tourAvanca();");
    await dorme(5500); await print('99s7-tour-pouso-dentro', "TRAJ.passo = null; TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(window.pP - 60000);");
    await print('99s8-tour-saturno', "for(var i = TOUR.i; i < 6; i++) tourAvanca();");
    await dorme(6500); await print('99s9-tour-saturno-dentro', "TRAJ.passo = null; TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(Date.UTC(1980, 10, 12, 21));");
    await print('99s10-rotas', "tourStop(true); tourPopAbre();");
    await print('99s11-rotas-fim', "var tl = document.getElementById('tourpoplista'); tl.scrollTop = 9999; if(tl.parentElement) tl.parentElement.scrollTop = 9999;");
    await print('99s12-guia', FECHA + " if(TRAJ) trajLimpar(); fecharFicha(); MISS.filtro = 'missoes'; missOpen(); setTimeout(function(){ var m = document.querySelector('[data-gmom]'); if(m) m.scrollIntoView({block:'start'}); }, 300);");
    await print('99-fecha-r355', "MISS.filtro = 'tudo'; " + FECHA + " fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(3000);
    });
    bloco(async ()=>{
    /* r355 · a família de Andrômeda */
    await print('99t-1para1', FECHA + " SIMT.vel = 'real'; ESCR.on = true; store.set('carto:escr', '1'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(5500); await print('99t1-andromeda', "voarAteGalaxia('andromeda');");
    await dorme(6500); await print('99t2-andromeda-chegada', "ZOOM = null;");
    await print('99t3-andromeda-folha', "if(typeof folhaPoe === 'function') folhaPoe(2); setTimeout(function(){ document.querySelectorAll('#panelbody .mk.dob').forEach(function(e){ e.click(); }); }, 400);");
    await print('99t4-familia', "if(typeof folhaPoe === 'function') folhaPoe(0); ZOOM = null; CAM.dist = 9e5*LY_UA*ESCR_UA;");
    await print('99t5-m32', "voarAteGalaxia('an_m32');");
    await dorme(6500); await print('99t6-m32-chegada', "ZOOM = null;");
    await print('99t7-m32-folha', "if(typeof folhaPoe === 'function') folhaPoe(2);");
    await print('99t8-busca', "fecharFicha(); findOpen(); document.getElementById('findin').value = 'andromeda'; findRender('andromeda');");
    await print('99-fecha-r355b', FECHA + " if(typeof findClose === 'function') findClose(); fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(3000);
    });
    bloco(async ()=>{
    /* r356 · o relógio da galáxia */
    await print('99u-cenico-velocidade', FECHA + " document.getElementById('velpop').classList.add('on');");
    await print('99u1-abre', "document.getElementById('velgal').click();");
    await dorme(6000); await print('99u2-hoje', "RGT.pausado = true;");
    await print('99u3-uma-volta', "rgVai(230, true);");
    await print('99u4-familia', "document.querySelector('[data-rgc=\"familia\"]').click();");
    await dorme(1800); await print('99u5-chega', "document.querySelector('[data-rgc=\"auto\"]').click(); rgVai(4930, true);");
    await dorme(6500); await print('99u6-chega-2', "ZOOM = null;");
    await print('99u7-caudas', "rgVai(5500, true);");
    await dorme(3500); await print('99u8-lactomeda', "rgVai(8600, true);");
    await dorme(4500); await print('99u9-passa', "document.querySelector('[data-rgf=\"1\"]').click();");
    await dorme(5500); await print('99u10-passa-perto', "rgVai(6510, true);");
    await dorme(4500); await print('99u11-dinossauros', "rgVai(-66, true);");
    await print('99u12-ficha', "rgFecha();");
    await print('99u13-ficha-aberta', "if(typeof folhaPoe === 'function') folhaPoe(2); setTimeout(function(){ var b = document.querySelector('#panel [data-relogio]'); if(b) b.scrollIntoView({block:'center'}); }, 500);");
    await print('99u14-manual', "fecharFicha(); document.getElementById('help').classList.add('on'); setTimeout(function(){ [].slice.call(document.querySelectorAll('#helpcard p')).forEach(function(p){ if(/rel.gio da gal/.test(p.textContent)) p.scrollIntoView({block:'center'}); }); }, 300);");
    await print('99-fecha-r356', FECHA + " fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(3000);
    });
    bloco(async ()=>{
    /* r357 · o céu através dos milênios */
    await print('99v-planetario', FECHA + " TUT.v.add('ceulocal'); localAbrirPara('terra', true);");
    await print('99v1-abre', "document.getElementById('localmil').click();");
    await dorme(3500); await print('99v2-hoje', "MIL.pausado = true;");
    await print('99v3-sul-9240', "milMarco(MIL.marcos.findIndex(function(m){ return /SUL GANHA/.test(m[1]); }));");
    await print('99v4-thuban', "milMarco(MIL.marcos.findIndex(function(m){ return /THUBAN/.test(m[1]); }));");
    await print('99v5-ursa', "milMarco(MIL.marcos.length - 1);");
    await print('99v6-cruzeiro', "milMira('cruzeiro', false, null, false); milVai(60000, true);");
    await print('99v7-estrela', "localFicha('sirius', 'estrela');");
    await print('99v8-data', "localCardFecha(); milSai(); document.getElementById('localdata').click();");
    await print('99-fecha-r357', FECHA + " if(LOCAL.on) localFecha(); fecharFicha();");
    await dorme(1500);
    });
    bloco(async ()=>{
    /* r358 · a vida do Sol */
    await print('99w-ficha', FECHA + " ACTION('focus', 'sol'); if(body.touch) folhaPoe(2);".replace('if(body.touch) ', 'if(typeof folhaPoe === "function") '));
    await print('99w1-abre', "document.querySelector('#panelbody [data-vidasol]').click();"); await dorme(2500); await print('99w2-anda', "VSOL.pausado = true;");
    await print('99w3-mercurio', "vsVai(VSOL.marcos[5][4], true); VSOL.chega = 3;"); await print('99w4-topo', "vsVai(VSOL.marcos[8][4], true); VSOL.chega = 3;"); await print('99w5-calmaria', "vsVai(VSOL.marcos[9][4], true); VSOL.chega = 3;"); await print('99w6-casca', "vsVai(VSOL.marcos[11][4], true); VSOL.chega = 3;");
    await print('99w7-sol-gigante', "vsVista('sol'); vsVai(vsP(7575), true); VSOL.chega = 3;"); await print('99w8-sol-ana', "vsVai(VSOL.marcos[12][4], true); VSOL.chega = 3;"); await print('99w9-terra-hoje', "vsVai(VSOL.marcos[1][4], true); vsVista('terra');"); await dorme(300); await print('99x-terra-gigante', "vsVai(vsP(7580), true); vsVista('terra');"); await print('99x1-terra-acabou', "vsVai(VSOL.marcos[9][4], true);");
    await print('99-fecha-r358', "vsFecha(true); " + FECHA + " fecharFicha();");
    await dorme(800);
    });
    bloco(async ()=>{
    /* r359 · a volta da Águia */
    await print('99y-sobe', FECHA + " SIMT.vel = 'real'; momentoAbre('subidaaguia');"); await dorme(7500);
    await print('99y1-subindo', "hideHint(); window.dP = (TRAJ.geo.jd0 + TRAJ.geo.ev.deco - 2440587.5)*86400000; TRAJ.passo = null; TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(window.dP + 150000);"); await dorme(1500);
    await print('99y2-encontro', "TRAJ.pausado = false; momentoAbre('encontro');"); await dorme(7000); await print('99y3-encontro-terra', "TRAJ.passo = null; TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(Date.UTC(1969, 6, 21, 21, 25, 50));");
    await print('99y4-foto', "fotoAbre('todosmenosum');"); await dorme(4500); await print('99y5-foto-de-verdade', "document.getElementById('bordofotob').click();"); await print('99y6-treze', "momentoAbre('trezelua');"); await dorme(8000);
    await print('99y7-treze-terra', "TRAJ.passo = null; TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(Date.UTC(1970, 3, 15, 0, 49, 30));"); await dorme(3500);
    await print('99-fecha-r359', "dentroLiga(false); if(TRAJ) trajLimpar(); " + FECHA + " fecharFicha(); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol');");
    await dorme(3000);
    });
    bloco(async ()=>{
    /* r360 · a Terra através das eras */
    await print('99z-ficha', FECHA + " ACTION('focus', 'terra'); folhaPoe(2); setTimeout(function(){ var b = document.querySelector('#panelbody [data-eras]'); if(b) b.scrollIntoView({block:'center'}); }, 500);");
    await print('99z1-abre', "document.querySelector('#panelbody [data-eras]').click();"); await dorme(2500); await print('99z2-anda', "ERA.pausado = true;");
    await print('99z3-neve', "erVai(erP(700), true);"); await print('99z4-gelo', "erVai(erP(300), true); ERA.chega = 2;"); await print('99z5-pangeia', "erVai(erP(252), true); ERA.chega = 2;"); await print('99z6-separa', "erVai(erP(115), true); ERA.chega = 2;"); await print('99z7-hoje', "erVai(erP(0), true); ERA.chega = 2;"); await print('99z8-futuro', "erVai(erP(-250), true); ERA.chega = 2;");
    await print('99z9-cidades', "document.getElementById('ertroca').click();"); await print('99z10-toque', "erCaixa(false); erVai(erP(200), true); ERA.chega = 2; setTimeout(function(){ erToca(innerWidth*0.6, innerHeight*0.45); }, 300);");
    await print('99-fecha-r360', "erFecha(true); " + FECHA + " fecharFicha();");
    await dorme(800);
    /* r361 · o zoom até o buraco negro: a nossa galáxia com a vez, a chegada, de lado, as órbitas e a ficha de uma estrela */
    await print('99za-vialactea', FECHA + " noMapa11(function(){ ACTION('galviz','vialactea'); CAMTW = null; CAM.pivot.copy(ACT.galCentro); CAM.dist = 9e6*LY_UA*ESCR_UA; ACTION('galviz','co_sagittarius'); CAMTW = null; CAM.pivot.copy(ACT.galCentro); });"); await dorme(1500);
    await print('99za1-toque', "ACTION('galviz','vialactea');"); await print('99za2-miolo', "CAMTW = null; CAM.pivot.copy(ACT.galCentro); CAM.dist = 90*LY_UA*ESCR_UA;");
    await print('99za3-viagem', "profAbre('sgra');"); await dorme(6000); await print('99za4-chegada', "void 0;"); await print('99za5-lado', "CAM.pitch = 0.15; CAM.yaw += 1.5; CAM.dist = 2.2*ESCR_UA;"); await print('99za6-orbitas', "CAM.pitch = 0.5; CAM.dist = 2600*ESCR_UA; ACTION('galviz','sg_S2');"); await print('99za7-ficha', "folhaPoe && folhaPoe(2);");
    await print('99-fecha-r361', FECHA + " fecharFicha(); voltarParaCasa();"); await dorme(5500);
    });
    bloco(async ()=>{
    /* r362 · o céu das luas: a porta, Io, a lista, o eclipse, os anéis de Mimas, os gêiseres, Titã com e sem névoa e o mapa grande */
    await print('99zb-porta', FECHA + " SIMT.vel='seg'; SIMT.data = Date.UTC(2027,0,10,6); ['ceulocal','noite'].forEach(k=>TUT.v.add(k)); ACTION('focus','io'); folhaPoe && folhaPoe(2);");
    await print('99zb1-io', "ceulAbre('io', true);"); await dorme(1500); await print('99zb2-io-foto', "void 0;"); await print('99zb3-oquever', "ceulCard();"); await print('99zb4-eclipse', "document.querySelector('#localcard button[data-cl]').click();");
    await print('99zb5-mimas', "ceulAbre('mimas', true);"); await print('99zb6-geiser', "ceulAbre('encelado', true); localVaiPara(-76.5, 45);"); await print('99zb7-tita', "ceulAbre('tita', true);"); await print('99zb8-tita-sem', "document.getElementById('localnevoa').click();");
    await print('99zb9-mapa', "localMapaGrande(true);"); await print('99-fecha-r362', "localMapaGrande(false); document.getElementById('localnevoa').click(); localFecha(); fecharFicha();");
    });
    bloco(async ()=>{
    /* r363 · a bolha de rádio: a porta, a bolha de hoje, a estrela tocada, a resposta, até onde se ouve, o feixe de Arecibo, o dia em que a pessoa nasceu e 2150 */
    await print('99zc-porta', FECHA + " SIMT.vel='seg'; ACTION('focus','terra'); folhaPoe && folhaPoe(2); { const b = document.querySelector('#panel [data-radio]'); b && b.scrollIntoView({block:'center'}); }");
    await print('99zc1-abre', "rdAbre({ev:'apollo11'});"); await dorme(9500); await print('99zc2-hoje', "void 0;"); await print('99zc3-estrela', "{ const e = RAD.est.find(q=>q.nome === 'VEGA'), v = e.p.clone().project(RAD.camera); rdToca((v.x*0.5 + 0.5)*innerWidth, (-v.y*0.5 + 0.5)*innerHeight); }"); await print('99zc4-resposta', "document.getElementById('rdresp').click();");
    await print('99zc5-ouve', "document.getElementById('rdresp').click(); document.getElementById('rdouve').click();"); await print('99zc6-arecibo', "document.getElementById('rdouve').click(); rdEscolhe('arecibo');"); await print('99zc7-nasci', "document.getElementById('rdnasci').click();");
    await print('99zc8-voce', "document.getElementById('rdd').value = '21'; document.getElementById('rdm').value = '7'; document.getElementById('rda').value = '1985'; document.getElementById('rdver').click();"); await print('99zc9-2150', "rdEscolhe('berlim'); rdVaiMs(Date.UTC(2150, 0, 1), true); RAD.fraseT = 1;"); await print('99-fecha-r363', "rdFecha(); fecharFicha();");
    });
    /* r364 · o álbum: as miniaturas na lista, a foto com a cortina no meio (em pé e com a foto deitada), a foto inteira, a Lua em desenho de perto e Plutão */
    bloco(async ()=>{
      const abre = (id)=>"BPELE.dentro = true; fotoAbre('" + id + "');", meio = "cortinaAbre(); DENTRO.cort.pega = true; DENTRO.cort.x = 0.5;";
      await print('99zd-album', FECHA + " missOpen(); MISS.filtro = 'missoes'; missRender(); document.getElementById('misslist').scrollTop = 0;"); await print('99zd2-jupiter', abre('jupitereluas')); await dorme(5500); await print('99zd3-cortina', meio);
      await print('99zd4-seta', "DENTRO.cort.pega = false; fotoPassa(1);"); await dorme(2000); await print('99zd5-foto', "fotoMostra();"); await print('99zd6-collins', abre('todosmenosum')); await dorme(6000); await print('99zd7-cortina', meio); await print('99zd8-plutao', abre('coracaodeplutao')); await dorme(5500); await print('99zd9-cortina', meio);
      await print('99ze-luadesenho', "cortinaFecha(); BPELE.dentro = false; fotoAbre('nascerdaterra');"); await dorme(6000); await print('99-fecha-r364', "BPELE.dentro = true; dentroLiga(false); trajLimpar(); fecharFicha();");
    });
    /* r365 · as descidas: a porta, a entrada, o paraquedas visto de baixo, o chão de Titã, a foto, Marte, Vênus e Júpiter */
    bloco(async ()=>{
      const abre = (id, t)=>"dsAbre('" + id + "', {refaz:1, para:true, t:" + t + "});";
      await print('99zf-porta', FECHA + " SIMT.vel='seg'; ACTION('focus','tita'); folhaPoe && folhaPoe(2); { const b = document.querySelector('#panel [data-descida]'); b && b.scrollIntoView({block:'center'}); }"); await print('99zf1-fogo', abre('huygens', -62)); await dorme(3500); await print('99zf2-rios', "palVai(dsP(6200), true);"); await print('99zf3-chao', "palVai(1, true);"); await dorme(1500); await print('99zf4-foto', "dsFoto(0);");
      await print('99zf5-marte', "document.getElementById('palfoto').classList.remove('on');" + abre('perseverance', 300)); await dorme(3500); await print('99zf6-cima', "document.querySelector('#palolha [data-pal=\"cima\"]').click();"); await dorme(1500); await print('99zf7-venus', abre('venera13', 3750)); await dorme(3000); await print('99zf8-jupiter', abre('galileo', 420)); await dorme(3000); await print('99-fecha-r365', "palFecha(); fecharFicha();");
    });
    /* r366 · por dentro dos mundos: a porta, a Terra inteira, o meio do caminho, o centro, e os mais diferentes */
    bloco(async ()=>{
      await print('99zg-porta', FECHA + " SIMT.vel='seg'; ACTION('focus','europa'); folhaPoe && folhaPoe(2); { const b = document.querySelector('#panel [data-dentro]'); b && b.scrollIntoView({block:'center'}); }"); await print('99zg1-terra', "ddAbre('terra', {refaz:1, para:true});"); await dorme(2500); await print('99zg2-manto', "palVai(0.35, true);"); await dorme(900); await print('99zg3-centro', "palVai(1, true);"); await dorme(900); await print('99zg4-inteiro', "document.querySelector('#palolha [data-pal=\"inteiro\"]').click();"); await dorme(900);
      for(const id of ['europa', 'jupiter', 'sol']){ await print('99zg5-' + id, "ddAbre('" + id + "', {refaz:1, para:true});"); await dorme(1800); await print('99zg6-' + id + '-meio', "palVai(0.45, true);"); await dorme(600); } await print('99-fecha-r366', "palFecha(); fecharFicha();");
    });
    /* r367 · os anéis de perto: a porta, as oito paradas, o outro lado e a foto */
    bloco(async ()=>{
      await print('99zh-porta', FECHA + " SIMT.vel='seg'; ACTION('focus','saturno'); folhaPoe && folhaPoe(2); { const b = document.querySelector('#panel [data-aneis]'); b && b.scrollIntoView({block:'center'}); }"); await print('99zh1-todos', "anAbre({refaz:1, para:true});"); await dorme(3000); for(const k of ['cassini', 'onda', 'pan', 'dafne', 'grumos', 'blocos', 'dentro']){ await print('99zh2-' + k, "document.querySelector('#palmais [data-pal=\"a:" + k + "\"]').click(); AR.chega = 3;"); await dorme(500); }
      await print('99zh3-contra', "document.querySelector('#palmais [data-pal=\"a:cassini\"]').click(); document.querySelector('#palolha [data-pal=\"contra\"]').click(); AR.chega = 3;"); await dorme(500); await print('99zh4-foto', "document.querySelector('#palolha [data-pal=\"foto\"]').click();"); await print('99-fecha-r367', "palFecha(); fecharFicha();");
    });
    /* r368 · o eclipse na cidade (o máximo, o anel, a lista de cidades), o Sol visto dos outros chãos, as famílias dos cortes e as pedras soltas */
    bloco(async ()=>{
      await print('99zi-eclipse', FECHA + " SIMT.vel='seg'; eccAbre({i:LOCAL_CIDADES.findIndex(c=>c[0]==='São José do Rio Preto')}); ECC.parou = true; palVai(ECC.pm, true);"); await dorme(900); await print('99zi1-anel', "eccTroca({i:LOCAL_CIDADES.findIndex(c=>c[0]==='Santa Vitória do Palmar')}); ECC.parou = true; palVai(ECC.pm, true);"); await print('99zi2-cidades', "document.querySelector('[data-pal=\"busca\"]').click();"); await print('99zi3-lista', "{ const q = document.querySelector('#ercaixa input'); q.value = 'san'; q.dispatchEvent(new Event('input', {bubbles:true})); }");
      await print('99zi4-sol-marte', "document.getElementById('ercaixa').classList.remove('on'); palFecha(true); vsAbre({t:7560, cam:'marte', para:true});"); await dorme(1500); await print('99zi5-sol-venus', "VSOL.cam = 'venus'; vsVai(vsP(-3000), true);"); await print('99zi6-sol-europa', "VSOL.cam = 'europa'; vsVai(vsP(7585), true);");
      await print('99zi7-familias', "vsFecha(); ddAbre('ceres', {refaz:1, para:true});"); await dorme(2200); await print('99zi8-familias', "document.querySelector('#palmais [data-pal=\"g\"]').click();"); for(const id of ['bennu', 'p67', 'miranda', 'calisto']){ await print('99zi9-' + id, "ddAbre('" + id + "', {refaz:1, para:true}); setTimeout(()=>palVai(0.5, true), 900);"); await dorme(1600); } await print('99-fecha-r368', "palFecha(); fecharFicha();");
    });
    /* CEL_SO=texto roda só os blocos que têm esse texto (para olhar uma coisa de cada vez) */
    if(process.env.CEL_SO) for(let i = BL.length - 1; i >= 0; i--) if(!BL[i].toString().includes(process.env.CEL_SO)) BL.splice(i, 1);
    /* a divisão é pelo tempo: cada bloco, do mais longo ao mais curto, vai para a parte mais folgada */
    { const peso = f=>{ const t = f.toString(); return (t.match(/await print\(/g) || []).length*1500 + (t.match(/await dorme\((\d+)\)/g) || []).reduce((n, x)=>n + +x.match(/\d+/)[0], 0); }, carga = new Array(PARTE[1]).fill(0), meus = new Set();
      BL.map((f, i)=>({i, p:peso(f)})).sort((a, b)=>b.p - a.p).forEach(q=>{ const k = carga.indexOf(Math.min(...carga)); carga[k] += q.p; if(k === PARTE[0] - 1) meus.add(q.i); });
      for(let i = 0; i < BL.length; i++) if(meus.has(i)){ await BL[i](); await cdp.eval('(function(){ try{ ' + FECHA + ' if(DENTRO.on) dentroLiga(false); if(typeof TRAJ !== "undefined" && TRAJ) trajLimpar(); }catch(e){} return 1; })()').catch(()=>{}); } }
    await dorme(800);
    const erros = await cdp.eval('JSON.stringify((window.__err || []).slice(0, 5))').catch(()=>'?');
    console.log('prints: ' + feitos.length + ' em ' + SAIDA + ' (' + W + 'x' + H + ')\nerros de console: ' + erros + '\nlayout: ' + (achados.length ? achados.length + ' TELAS COM ACHADO' : 'nenhum botão fora da tela, nenhum ✕ coberto, pequeno ou fora, nenhuma rolagem lateral'));
    codigo = achados.length ? 1 : 0;
  }catch(e){ console.log('FALHA: ' + e.message); }
  if(cdp) cdp.fecha(); require('./perfil').fecha(proc, perfil);   /* r344 */
  await dorme(800);
  try{ fs.rmSync(perfil, {recursive:true, force:true}); }catch(e){}
  process.exitCode = codigo;
})();

}
