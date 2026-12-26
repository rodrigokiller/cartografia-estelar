/* O CACHE DOS TLE DAS FERRAMENTAS (r326): o CelesTrak só refaz os arquivos de órbita de 2 em 2 horas e BLOQUEIA
   por 2 horas o endereço de rede que baixa mais do que isso (403 'excessive downloads', medido em 26 DEZ 2026 depois
   de um dia de sondas: cada abertura do app com os satélites ou o planetário baixava os seis grupos, e cada sonda
   abre o app num perfil novo, sem o cache do navegador). Pedir DURANTE o bloqueio prolonga o bloqueio.
   Então as ferramentas dividem UMA cópia em disco:
     garante()   devolve a cópia; só vai à rede se ela tem mais de 2 h E a última tentativa (boa ou recusada) foi há
                 mais de 2 h 10 min. origem: 'rede' (baixou agora), 'guardado' (cópia em dia), 'velho' (a fonte
                 recusou, vale a cópia antiga) ou 'nada' (recusou e não há cópia: o app cai na fotografia dele).
     liga(cdp)   põe a cópia na frente do navegador da sonda: todo pedido a celestrak.org é respondido do disco
                 (com o cabeçalho de CORS), ou falha se não há cópia. O caminho do app (fetch, leitura, reserva)
                 continua sendo o de verdade; só a rede é que não é tocada.
   O arquivo mora na pasta temporária do sistema (TLE_CACHE aponta para outro). Quem usa: sonda.js, celular.js,
   trava.js, sonda_analise.js, fontes.js e tle.js.                                                              */
const fs = require('fs'), path = require('path'), os = require('os');
const GRUPOS = ['stations', 'visual', 'gps-ops', 'galileo', 'glo-ops', 'science'];
const ARQ = process.env.TLE_CACHE || path.join(os.tmpdir(), 'universatlas-tle-cache.json');
const DUAS_H = 2*3600e3, FOLGA = 10*60e3;
const dorme = ms=>new Promise(ok=>setTimeout(ok, ms));
const endereco = g=>'https://celestrak.org/NORAD/elements/gp.php?GROUP=' + g + '&FORMAT=tle';
function le(){ try{ return JSON.parse(fs.readFileSync(ARQ, 'utf8')) || {}; }catch(e){ return {}; } }
function grava(c){ try{ fs.writeFileSync(ARQ, JSON.stringify(c)); }catch(e){} }
const inteiro = c=>!!c.g && GRUPOS.every(g=>typeof c.g[g] === 'string' && c.g[g].length > 100);
function estado(c, origem){
  return {origem, g:inteiro(c) ? c.g : null, t:c.t || 0, cors:c.cors || '', erro:c.erro || '', tent:c.tent || 0, proxima:(c.tent || 0) + DUAS_H + FOLGA};
}
async function garante(){
  const c = le(), agora = Date.now();
  if(inteiro(c) && agora - c.t < DUAS_H) return estado(c, 'guardado');
  if(c.tent && agora - c.tent < DUAS_H + FOLGA) return estado(c, inteiro(c) ? 'velho' : 'nada');
  c.tent = agora; c.erro = ''; grava(c);   /* marca ANTES de pedir: duas sondas em paralelo não baixam as duas */
  try{
    const g = {}; let cors = '';
    for(const k of GRUPOS){
      const r = await fetch(endereco(k), {headers:{Origin:'https://www.universatlas.com', 'User-Agent':'Mozilla/5.0'}});
      if(!r.ok) throw new Error('HTTP ' + r.status);
      cors = r.headers.get('access-control-allow-origin') || '';
      g[k] = (await r.text()).replace(/\r/g, '');
      if(g[k].split('\n').filter(l=>l[0] === '1').length < 5) throw new Error(k + ': resposta sem TLE');
      await dorme(400);
    }
    c.g = g; c.t = Date.now(); c.cors = cors; grava(c);
    return estado(c, 'rede');
  }catch(e){ c.erro = e.message; grava(c); return estado(c, inteiro(c) ? 'velho' : 'nada'); }
}
/* cdp: qualquer objeto com .ws (o WebSocket do alvo) e .send(metodo, parametros), o molde das sondas */
async function liga(cdp){
  const pronta = garante();   /* a interceptação liga JÁ; o pedido que chegar antes da cópia espera por ela */
  cdp.ws.addEventListener('message', async ev=>{
    let m; try{ m = JSON.parse(ev.data); }catch(x){ return; }
    if(m.method !== 'Fetch.requestPaused') return;
    const e = await pronta;
    const p = m.params, grupo = (p.request.url.match(/[?&]GROUP=([^&]+)/) || [])[1];
    const corpo = e.g && grupo && e.g[grupo];
    if(corpo) cdp.send('Fetch.fulfillRequest', {requestId:p.requestId, responseCode:200, responseHeaders:[{name:'Access-Control-Allow-Origin', value:'*'}, {name:'Content-Type', value:'text/plain; charset=utf-8'}], body:Buffer.from(corpo, 'utf8').toString('base64')}).catch(()=>{});
    else cdp.send('Fetch.failRequest', {requestId:p.requestId, errorReason:'Failed'}).catch(()=>{});
  });
  await cdp.send('Fetch.enable', {patterns:[{urlPattern:'*celestrak.org/*'}]});
  return pronta;
}
/* registra uma recusa vista por fora (um curl, o navegador): as ferramentas esperam as 2 h a partir dela */
function recusa(motivo){ const c = le(); c.tent = Date.now(); c.erro = motivo || 'recusado'; grava(c); return estado(c, inteiro(c) ? 'velho' : 'nada'); }
module.exports = {GRUPOS, ARQ, garante, liga, recusa, le};
if(require.main === module){
  (async ()=>{
    const e = process.argv[2] === 'recusa' ? recusa(process.argv[3]) : await garante();
    const hm = ms=>new Date(ms).toTimeString().slice(0, 5);
    console.log('origem ' + e.origem + (e.t ? ' · cópia das ' + hm(e.t) : ' · sem cópia') + (e.erro ? ' · última tentativa às ' + hm(e.tent) + ': ' + e.erro + ' · próxima depois das ' + hm(e.proxima) : '') + ' · ' + ARQ);
  })();
}
