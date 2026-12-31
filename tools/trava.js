/* O MEDIDOR DE TRAVADA (r323): abre o app num Chrome headless com GPU real e PERFIL LIMPO (cache de
   shaders frio, a primeira visita de verdade) e mede, enquanto o app carrega, o quanto o PROCESSO DE GPU do
   Chrome fica preso. Uma segunda aba faz uma ida e volta a GPU a cada 50 ms (readPixels de 1 pixel): se o
   processo de GPU esta compilando um shader no fio principal, essa ida e volta espera, e e isso que o
   visitante sente como 'o navegador inteiro travou' (trocar de aba, fechar, nada responde).
   Uso: node tools/trava.js ["hash"] [lang] [segundosDepois]
        node tools/trava.js "sistema=sol" pt-BR 12
   TRAVA_HTML=<arquivo>  mede outro index (ex.: um build antigo tirado do git, para comparar)
   TRAVA_QUENTE=1        abre de novo no MESMO perfil (cache quente) e mede a segunda visita
   TRAVA_DETALHE=1       lista cada programa linkado (instante e tamanho dos shaders) e as texturas grandes
   TRAVA_ACAO="js;;js"   (r324) depois do loading, roda cada trecho de JS na pagina do app e mede a janela
                         seguinte (TRAVA_ESPERA s, padrao 7): mede a travada de uma TROCA DE CENA, ex.:
                         TRAVA_ACAO="gotoSystem('trappist');;gotoFocus('t1e');;gotoGalaxy('vialactea')"
   Saida: cena pronta (o loading saiu), a maior espera da GPU vista pela outra aba, a soma das esperas
   acima de 100 ms, os trechos travados, as tarefas longas do proprio app e os programas linkados.
   Sai com codigo 1 se a maior espera da GPU passar de TRAVA_LIMITE ms (padrao 400).               */
const fs = require('fs'), path = require('path'), cp = require('child_process'), http = require('http'), os = require('os');
const HASH = process.argv[2] || 'sistema=sol', LANG = process.argv[3] || 'pt-BR', DEPOIS = +(process.argv[4] || 12);
const LIMITE = +(process.env.TRAVA_LIMITE || 400);
const ACOES = (process.env.TRAVA_ACAO || '').split(';;').map(x=>x.trim()).filter(Boolean), ESPERA = +(process.env.TRAVA_ESPERA || 7);
const RAIZ = path.join(__dirname, '..');
const CHROMES = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'];
const chrome = CHROMES.find(p=>fs.existsSync(p));
if(!chrome){ console.error('nao achei o Chrome'); process.exit(1); }
const html = fs.readFileSync(process.env.TRAVA_HTML || path.join(RAIZ, 'index.html'), 'utf8');
/* o vigia do app: tarefas longas, cada link de programa e cada consulta ao programa que demorou (a espera
   do three r128 pelo link acontece numa consulta: getProgramInfoLog, getProgramParameter, getUniforms) */
const topo = `<script>
window.__tr = {lt:[], links:0, lks:[], tex:[], cv:[], esperas:[], erros:[]};
(function(){ var C = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype; if(!C) return; ['getImageData', 'putImageData', 'createPattern'].forEach(function(nome){ var f = C[nome]; C[nome] = function(){ var t0 = performance.now(); var r = f.apply(this, arguments); var d = performance.now() - t0; if(d > 15) window.__tr.cv.push([Math.round(t0), Math.round(d), nome, this.canvas.width + 'x' + this.canvas.height]); return r; }; }); })();
window.addEventListener('error', function(e){ window.__tr.erros.push(e.message + ' @' + e.lineno); });
try{ new PerformanceObserver(function(l){ l.getEntries().forEach(function(e){ window.__tr.lt.push([Math.round(e.startTime), Math.round(e.duration)]); }); }).observe({type:'longtask', buffered:true}); }catch(e){}
(function(){
  [window.WebGL2RenderingContext, window.WebGLRenderingContext].forEach(function(C){ if(!C) return; var P = C.prototype;
    var ss = P.shaderSource; P.shaderSource = function(sh, src){ try{ sh.__n = src.length; sh.__nome = (src.match(/#define SHADER_NAME ([^\\n]+)/) || [])[1] || ''; }catch(e){} return ss.apply(this, arguments); };
    var at = P.attachShader; P.attachShader = function(p, sh){ try{ (p.__sh = p.__sh || []).push(sh); }catch(e){} return at.apply(this, arguments); };
    var lk = P.linkProgram; P.linkProgram = function(p){ window.__tr.links++; try{ window.__tr.lks.push([Math.round(performance.now()), (p.__sh || []).map(function(s){ return s.__n + (s.__nome ? ':' + s.__nome : ''); }).join('+')]); }catch(e){} return lk.apply(this, arguments); };
    var ti = P.texImage2D; P.texImage2D = function(){ var t0 = performance.now(); var r = ti.apply(this, arguments); var d = performance.now() - t0; var a = arguments[arguments.length - 1]; var w = a && a.width ? a.width + 'x' + a.height : ''; if(w && (a.width * a.height > 1000000 || d > 30)) window.__tr.tex.push([Math.round(t0), Math.round(d), w]); return r; };
    ['getProgramParameter', 'getProgramInfoLog', 'getShaderInfoLog', 'getShaderParameter', 'getActiveUniform', 'getUniformLocation', 'getActiveAttrib', 'getAttribLocation'].forEach(function(nome){
      var f = P[nome]; P[nome] = function(){ var t0 = performance.now(); var r = f.apply(this, arguments); var d = performance.now() - t0; if(d > 50) window.__tr.esperas.push([Math.round(t0), Math.round(d), nome]); return r; }; });
  });
})();
<\/script>\n`;
const iS = html.indexOf('<script');
const pagina = path.join(RAIZ, '_trava.html');
fs.writeFileSync(pagina, html.slice(0, iS) + topo + html.slice(iS));
require('./perfil').guarda();   /* r345 · o que este processo deixar na pasta temporária sai com ele */
const outra = path.join(os.tmpdir(), 'universatlas-trava-outra-' + process.pid + '.html');
fs.writeFileSync(outra, `<!doctype html><body style="background:#123"><canvas id=c width=4 height=4></canvas><script>
const gl = document.getElementById('c').getContext('webgl'); window.amostras = [];
setInterval(function(){ var t0 = performance.now(); gl.clearColor(Math.random(), 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); var px = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); window.amostras.push([performance.timeOrigin + t0, performance.now() - t0]); }, 50);
<\/script>`);
const PORTA = 9633 + Math.floor(Math.random()*200);
class CDP {
  constructor(url){ this.ws = new WebSocket(url); this.id = 0; this.pend = new Map();
    this.pronto = new Promise(ok=>{ this.ws.addEventListener('open', ok); });
    this.ws.addEventListener('message', ev=>{ const m = JSON.parse(ev.data); if(m.id && this.pend.has(m.id)){ const {ok, erro} = this.pend.get(m.id); this.pend.delete(m.id); m.error ? erro(new Error(m.error.message)) : ok(m.result); } }); }
  send(method, params){ const id = ++this.id; return new Promise((ok, erro)=>{ this.pend.set(id, {ok, erro}); this.ws.send(JSON.stringify({id, method, params:params || {}})); }); }
  async eval(expr){ const r = await this.send('Runtime.evaluate', {expression:expr, returnByValue:true, awaitPromise:true}); if(r.exceptionDetails) throw new Error('JS: ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text)); return r.result.value; }
  fecha(){ try{ this.ws.close(); }catch(e){} }
}
const dorme = ms=>new Promise(ok=>setTimeout(ok, ms));
const lista = ()=>new Promise((ok, erro)=>{ http.get('http://127.0.0.1:' + PORTA + '/json', res=>{ let s = ''; res.on('data', d=>s += d); res.on('end', ()=>{ try{ ok(JSON.parse(s)); }catch(e){ erro(e); } }); }).on('error', erro); });
const abre = url=>new Promise(ok=>{ const rq = http.request({host:'127.0.0.1', port:PORTA, path:'/json/new?' + url, method:'PUT'}, res=>{ let s = ''; res.on('data', d=>s += d); res.on('end', ()=>{ try{ ok(JSON.parse(s)); }catch(e){ ok(null); } }); }); rq.on('error', ()=>ok(null)); rq.end(); });
const fecha = id=>new Promise(ok=>{ http.get('http://127.0.0.1:' + PORTA + '/json/close/' + id, res=>{ res.resume(); res.on('end', ok); }).on('error', ok); });
/* r324 · a janela depois de uma acao (troca de cena): as esperas da outra aba e os programas linkados nela */
async function janela(acao, A, B, origem){
  await B.eval('window.amostras = []');
  const n0 = await A.eval('window.__tr.links');
  const tA = await A.eval('(function(){ var t = performance.now(); window.__tr.lks = []; setTimeout(function(){ try{ (0, eval)(' + JSON.stringify(acao) + '); }catch(e){ window.__tr.erros.push("acao: " + e.message); } }, 0); return t; })()');
  await dorme(ESPERA*1000);
  const tr = JSON.parse(await A.eval('JSON.stringify(window.__tr)'));
  const amostras = await B.eval('window.amostras');
  const rel = amostras.map(([abs, d])=>[Math.round(abs - origem - tA), Math.round(d)]).filter(([t])=>t > -100);
  const maior = rel.reduce((m, [, d])=>Math.max(m, d), 0);
  const soma = rel.reduce((s, [, d])=>s + (d > 100 ? d : 0), 0);
  const trechos = rel.filter(([, d])=>d > 150).map(([t, d])=>(t/1000).toFixed(1) + 's:' + d + 'ms');
  const lt = tr.lt.filter(([t, d])=>t >= tA - 50 && d > 200);
  console.log('-- ACAO ' + acao);
  console.log('  GPU: maior espera ' + maior + ' ms · soma > 100 ms: ' + (soma/1000).toFixed(1) + ' s · trechos: ' + (trechos.length ? trechos.slice(0, 16).join(' ') : 'nenhum'));
  console.log('  programas linkados: ' + (tr.links - n0) + (process.env.TRAVA_DETALHE ? ' · ' + tr.lks.map(([t, n])=>((t - tA)/1000).toFixed(2) + 's ' + n).join(' | ') : '') + ' · tarefas longas: ' + (lt.length ? lt.map(([t, d])=>((t - tA)/1000).toFixed(1) + 's:' + d).join(' ') : 'nenhuma'));
  if(process.env.TRAVA_DETALHE){ const tx = tr.tex.filter(([t])=>t >= tA - 50), cv = tr.cv.filter(([t])=>t >= tA - 50);
    if(tx.length) console.log('  texturas grandes: ' + tx.map(([t, d, w])=>((t - tA)/1000).toFixed(2) + 's ' + w + ' ' + d + 'ms').join(' | '));
    if(cv.length) console.log('  canvas lentos: ' + cv.map(([t, d, n, w])=>((t - tA)/1000).toFixed(2) + 's ' + n + ' ' + w + ' ' + d + 'ms').join(' | ')); }
  return {maior};
}
async function mede(rotulo, B){
  const url = 'file:///' + pagina.replace(/\\/g, '/') + '#' + HASH;
  await B.eval('window.amostras = []');
  const alvo = await abre(url);
  if(!alvo || !alvo.webSocketDebuggerUrl) throw new Error('a aba do app nao abriu');
  const A = new CDP(alvo.webSocketDebuggerUrl); await A.pronto;
  require('./tlecache').liga(A).catch(()=>{});   /* r326: os satélites vêm da cópia em disco (tools/tlecache.js), nunca direto do CelesTrak */
  const t0 = Date.now(); let origem = 0, pronta = 0;
  while(Date.now() - t0 < 180000){
    const r = await Promise.race([A.eval('JSON.stringify({o: performance.timeOrigin, off: !!(document.getElementById("boot") && document.getElementById("boot").classList.contains("off")), t: performance.now()})').catch(()=>null), dorme(4000).then(()=>null)]);
    if(r){ const o = JSON.parse(r); origem = o.o; if(o.off){ pronta = o.t; break; } }
    await dorme(100);
  }
  await dorme(DEPOIS*1000);
  const app = JSON.parse(await A.eval('JSON.stringify({tr: window.__tr, rlog: (typeof RLOG !== "undefined" ? RLOG.filter(function(l){ return /crono|^prep/.test(l); }) : []), build: (typeof BUILD !== "undefined" ? BUILD : "?")})'));
  const amostras = await B.eval('window.amostras');
  /* as esperas da outra aba, no relogio do app (0 = a navegacao do app comecou) */
  const rel = amostras.map(([abs, d])=>[Math.round(abs - origem), Math.round(d)]).filter(([t])=>t > -500);
  const maior = rel.reduce((m, [, d])=>Math.max(m, d), 0);
  const soma = rel.reduce((s, [, d])=>s + (d > 100 ? d : 0), 0);
  const trechos = rel.filter(([, d])=>d > 150).map(([t, d])=>(t/1000).toFixed(1) + 's:' + d + 'ms');
  const lt = app.tr.lt.filter(([, d])=>d > 200);
  console.log('== ' + rotulo + ' · ' + app.build + ' · ' + HASH + ' · ' + LANG);
  console.log('  cena pronta (loading saiu): ' + (pronta ? (pronta/1000).toFixed(1) + ' s' : 'NAO SAIU em 180 s'));
  console.log('  GPU vista pela outra aba: maior espera ' + maior + ' ms · soma das esperas > 100 ms: ' + (soma/1000).toFixed(1) + ' s · ' + rel.length + ' amostras');
  console.log('  trechos travados (> 150 ms): ' + (trechos.length ? trechos.slice(0, 24).join(' ') + (trechos.length > 24 ? ' ...' : '') : 'nenhum'));
  console.log('  tarefas longas do app (> 200 ms): ' + lt.length + (lt.length ? ' · maior ' + Math.max(...lt.map(x=>x[1])) + ' ms · ' + lt.slice(0, 12).map(([t, d])=>(t/1000).toFixed(1) + 's:' + d).join(' ') : ''));
  console.log('  programas linkados: ' + app.tr.links + ' · consultas que esperaram o link: ' + app.tr.esperas.length + (app.tr.esperas.length ? ' · ' + app.tr.esperas.slice(0, 10).map(([t, d, n])=>(t/1000).toFixed(1) + 's:' + d + 'ms ' + n).join(' ') : ''));
  if(process.env.TRAVA_DETALHE){ console.log('  links: ' + app.tr.lks.map(([t, n])=>(t/1000).toFixed(2) + 's ' + n).join(' | ')); console.log('  canvas lentos: ' + app.tr.cv.map(([t, d, n, w])=>(t/1000).toFixed(2) + 's ' + n + ' ' + w + ' ' + d + 'ms').join(' | ')); console.log('  texturas grandes: ' + app.tr.tex.map(([t, d, w])=>(t/1000).toFixed(2) + 's ' + w + ' ' + d + 'ms').join(' | ')); }
  if(app.rlog.length) console.log('  ' + app.rlog.join(' · '));
  let maiorAcao = 0;
  for(const ac of ACOES){ const r = await janela(ac, A, B, origem); maiorAcao = Math.max(maiorAcao, r.maior); }
  const errosFim = await A.eval('window.__tr.erros');
  if(ACOES.length){ const rl = await A.eval('(typeof RLOG !== "undefined" ? RLOG.filter(function(l){ return /^prep/.test(l); }) : [])'); if(rl.length) console.log('  guarda: ' + rl.join(' · ')); }
  A.fecha(); await fecha(alvo.id);
  if(errosFim.length) console.log('  ERROS: ' + errosFim.slice(0, 4).join(' || '));
  return {maior:Math.max(maior, maiorAcao), erros:errosFim.length, pronta};
}
let proc = null;
(async ()=>{
  const perfil = require('./perfil').novo('universatlas-sonda-trava-');   /* r344 */
  let falhou = false;
  try{
    proc = require('./perfil').lanca(chrome, ['--headless=new', '--no-sandbox', '--lang=' + LANG, '--hide-scrollbars', '--remote-debugging-port=' + PORTA, '--host-resolver-rules=MAP celestrak.org 127.0.0.1',   /* r345 */
      '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows',
      '--user-data-dir=' + perfil, '--window-size=1000,760', 'file:///' + outra.replace(/\\/g, '/')]);
    let pg = null;
    for(let k = 0; k < 80 && !pg; k++){ try{ pg = (await lista()).find(x=>x.type === 'page' && /trava-outra/.test(x.url)); }catch(e){} if(!pg) await dorme(300); }
    if(!pg) throw new Error('o Chrome nao abriu');
    const B = new CDP(pg.webSocketDebuggerUrl); await B.pronto;
    await dorme(1500);
    const r1 = await mede('PRIMEIRA VISITA (cache de shaders frio)', B);
    falhou = r1.maior > LIMITE || r1.erros > 0 || !r1.pronta;
    if(process.env.TRAVA_QUENTE){ await dorme(1500); await mede('SEGUNDA VISITA (mesmo perfil)', B); }
    B.fecha();
  }catch(e){ console.log('FALHA: ' + e.message); falhou = true; }
  try{ fs.unlinkSync(pagina); }catch(e){}
  try{ fs.unlinkSync(outra); }catch(e){}
  try{ require('./perfil').fecha(proc, perfil); }catch(e){}   /* r345 · a árvore inteira, e o apagar que insiste */
  process.exit(falhou ? 1 : 0);
})();
