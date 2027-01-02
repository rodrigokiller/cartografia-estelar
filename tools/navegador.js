/* O APP ABERTO NUM CHROME SEM TELA, PARA FERRAMENTAS (r368): o que o tools/paginas.js e o tools/clipes.js usam.

   const {cdp, fecha, dorme} = await require('./navegador').abre({hash:'eclipse=sao-paulo', w:360, h:640, dpr:2, celular:true, lang:'pt-BR', relogio:true});
   await cdp.eval('1 + 1');  ...  await fecha();

   celular:true   liga o toque e a tela de celular de verdade (body.touch), no tamanho pedido
   relogio:true   deixa o tempo na mão da ferramenta: depois de __V.liga(), performance.now(), Date.now() e o laço de
                  desenho só andam com __V.passo(ms). É o que faz um vídeo quadro a quadro sair liso em qualquer máquina.
   Os satélites vêm da cópia em disco (tools/tlecache.js) e o perfil descartável sai pelo tools/perfil.js.            */
const fs = require('fs'), path = require('path'), http = require('http');
const PERFIL = require('./perfil'), RAIZ = path.join(__dirname, '..');
const CHROMES = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'];
const dorme = ms=>new Promise(ok=>setTimeout(ok, ms));
const TOPO = `<script>
window.__err = [];
window.addEventListener('error', function(e){ window.__err.push(e.message + ' @linha ' + e.lineno); });
window.addEventListener('unhandledrejection', function(e){ window.__err.push('promise: ' + (e.reason && e.reason.message ? e.reason.message : String(e.reason))); });
(function(){
  var r0 = window.requestAnimationFrame.bind(window), p0 = performance.now.bind(performance), d0 = Date.now.bind(Date), fila = [], V = window.__V = {on:false, t:0, dt:0, n:0};
  V.liga = function(){ if(V.on) return; V.t = p0(); V.dt = d0() - V.t; V.on = true; var px = document.createElement('div'), j = 0; px.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;z-index:99999;pointer-events:none'; document.body.appendChild(px); r0(function gira(){ if(!V.on) return; px.style.background = (j ^= 1) ? '#05070c' : '#06080d'; r0(gira); }); };   /* um ponto que muda a cada quadro de verdade: a captura espera o próximo quadro da tela, e sem nada mudando ele não vinha (1,5 s por foto) */
  V.passo = function(ms){ V.t += ms; var q = fila; fila = []; for(var i = 0; i < q.length; i++){ try{ q[i](V.t); }catch(e){ window.__err.push('quadro: ' + e.message); } } V.n++; return V.n; };
  performance.now = function(){ return V.on ? V.t : p0(); };
  Date.now = function(){ return V.on ? Math.round(V.t + V.dt) : d0(); };
  window.requestAnimationFrame = function(cb){ if(V.on){ fila.push(cb); return 1; } return r0(function(x){ if(V.on) fila.push(cb); else cb(x); }); };
})();
<\/script>\n`;
function esperaJson(porta, tent){
  return new Promise((ok, erro)=>{ const tenta = ()=>{ http.get('http://127.0.0.1:' + porta + '/json', res=>{ let s = ''; res.on('data', d=>s += d); res.on('end', ()=>{
    try{ const pg = JSON.parse(s).find(x=>x.type === 'page'); if(pg) return ok(pg); }catch(e){} if(tent-- > 0) setTimeout(tenta, 300); else erro(new Error('sem página no CDP')); }); })
    .on('error', ()=>{ if(tent-- > 0) setTimeout(tenta, 300); else erro(new Error('o CDP não respondeu')); }); }; tenta(); });
}
class CDP {
  constructor(url){ this.ws = new WebSocket(url); this.id = 0; this.pend = new Map(); this.ouve = {};
    this.pronto = new Promise(ok=>this.ws.addEventListener('open', ok));
    this.ws.addEventListener('message', ev=>{ const m = JSON.parse(ev.data); if(m.id && this.pend.has(m.id)){ const {ok, erro} = this.pend.get(m.id); this.pend.delete(m.id); m.error ? erro(new Error(m.error.message)) : ok(m.result); } else if(m.method && this.ouve[m.method]) this.ouve[m.method](m.params); }); }
  on(metodo, fn){ this.ouve[metodo] = fn; }
  send(method, params){ const id = ++this.id; return new Promise((ok, erro)=>{ this.pend.set(id, {ok, erro}); this.ws.send(JSON.stringify({id, method, params:params || {}})); }); }
  async eval(expr){ const r = await this.send('Runtime.evaluate', {expression:expr, returnByValue:true, awaitPromise:true}); if(r.exceptionDetails) throw new Error('JS: ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text)); return r.result.value; }
  fecha(){ try{ this.ws.close(); }catch(e){} }
}
let nPag = 0;
async function abre(o){
  o = Object.assign({hash:'sistema=sol', w:1280, h:720, dpr:1, celular:false, lang:'pt-BR', relogio:false}, o || {});
  const chrome = CHROMES.find(p=>fs.existsSync(p)); if(!chrome) throw new Error('não achei o Chrome');
  PERFIL.guarda(); const porta = await PERFIL.porta(), perfil = PERFIL.novo('universatlas-sonda-nav-');
  const html = fs.readFileSync(o.arquivo || path.join(RAIZ, 'index.html'), 'utf8'), iS = html.indexOf('<script');
  /* o nome termina no número do processo: é o que a varredura do perfil.js reconhece; com várias abertas, a página é a mesma */
  const pagina = path.join(RAIZ, '_sonda-' + process.pid + '.html'); if(!o.arquivo){ fs.writeFileSync(pagina, html.slice(0, iS) + TOPO + html.slice(iS)); if(!nPag++) process.on('exit', ()=>{ try{ fs.unlinkSync(pagina); }catch(e){} }); }
  const proc = PERFIL.lanca(chrome, ['--headless=new', '--no-sandbox', '--lang=' + o.lang, '--hide-scrollbars', '--force-color-profile=srgb', '--remote-debugging-port=' + porta, '--host-resolver-rules=MAP celestrak.org 127.0.0.1',
    '--user-data-dir=' + perfil, '--window-size=' + o.w + ',' + o.h, 'about:blank']);
  const cdp = new CDP((await esperaJson(porta, 60)).webSocketDebuggerUrl); await cdp.pronto; await cdp.send('Page.enable'); await cdp.send('Runtime.enable');
  await require('./tlecache').liga(cdp).catch(()=>{});
  await cdp.send('Emulation.setDeviceMetricsOverride', {width:o.w, height:o.h, deviceScaleFactor:o.dpr, mobile:!!o.celular, screenWidth:o.w, screenHeight:o.h});
  if(o.celular) await cdp.send('Emulation.setTouchEmulationEnabled', {enabled:true, maxTouchPoints:5});
  await cdp.send('Page.navigate', {url:'file:///' + (o.arquivo || pagina).replace(/\\/g, '/') + (o.hash ? '#' + o.hash : '')});
  if(!o.arquivo) for(let i = 0; ; i++){ if(i > 160) throw new Error('o app não abriu'); const r = await cdp.eval("(typeof ACT !== 'undefined' && ACT && document.querySelector('#boot') && document.querySelector('#boot').classList.contains('off')) ? 1 : 0").catch(()=>0); if(r) break; await dorme(250); }
  return {cdp, dorme, fecha(){ cdp.fecha(); PERFIL.fecha(proc, perfil); }};
}
module.exports = {abre, dorme, RAIZ};
