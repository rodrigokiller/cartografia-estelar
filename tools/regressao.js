/* A REGRESSÃO (r325): a bateria que confere, por sonda, o que o TESTES.md pede para testar à mão. Nasceu do pedido
   dele de 26 DEZ 2026 ('passe por tudo que tu pode testar e tente testar você primeiro'): 300 itens acumulados de
   r131 a r324 que só um humano conferia. Cada arquivo de tools/regr/ é uma sonda com dezenas de conferências, cada
   uma marcada com o build do item que ela cobre (r288, r316...). O que só o olho resolve (se ficou bonito, se o
   celular esquentou) continua no TESTES.md; o que é fato verificável mora aqui e roda antes de cada entrega.
   Uso: node tools/regressao.js              roda todas as sondas e resume
        node tools/regressao.js atlas fisica só as sondas com esses nomes
        REGR_JSON=arquivo.json               guarda tudo (para atualizar o TESTES.md)
        REGR_FALHAS=1                        lista só o que falhou
        REGR_PAR=1                           uma sonda por vez (o normal são quatro ao mesmo tempo, r350; quem falha numa
                                             rodada em paralelo é repetida sozinha no fim, e vale a repetição)
   Cada sonda começa com linhas  //@ hash=...  //@ lang=...  //@ tempo=...  (o endereço, o idioma e o prazo em s).
   //@ comeco e //@ corte (r350): uma sonda longa roda em partes ao mesmo tempo, cada uma numa página nova. O que vem antes de
   comeco (as funções comuns) entra em todas; cada corte abre uma parte, e o código na linha dele prepara a página.
   //@ dados=NOME:arquivo.json entrega um JSON de tools/regr como constante; //@ win=largura,altura muda a janela.
   Dentro dela valem: ok(ref, nome, condição, detalhe), perto(ref, nome, valor, esperado, tolerância, unidade),
   dorme(ms), ate(função, ms), fechaTudo(), e R (o objeto do resultado). Uma exceção vira uma conferência falha.  */
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const RAIZ = path.join(__dirname, '..'), DIR = path.join(__dirname, 'regr');
const PRELUDIO = `
if(typeof ACT === 'undefined' || !ACT || !ACT.scene || !document.getElementById('boot').classList.contains('off')) return;
if(!window.__run){
  const R = {c:[], notas:[]};
  const dorme = ms=>new Promise(r=>setTimeout(r, ms));
  const ate = async (f, ms)=>{ const t0 = performance.now(); while(performance.now() - t0 < (ms || 8000)){ try{ if(f()) return true; }catch(e){} await dorme(120); } return false; };
  const ok = (ref, nome, cond, det)=>{ R.c.push({ref, nome, ok:!!cond, det:det === undefined ? '' : String(det).slice(0, 220)}); return !!cond; };
  const perto = (ref, nome, v, esp, tol, un)=>ok(ref, nome, isFinite(v) && Math.abs(v - esp) <= tol, (isFinite(v) ? (Math.abs(v) < 100 ? (+v).toFixed(3) : Math.round(v)) : v) + (un || '') + ' (esperado ' + esp + (un || '') + ' ± ' + tol + ')');
  const tenta = async (ref, nome, f)=>{ try{ await f(); }catch(e){ ok(ref, nome + ' [exceção]', false, e && e.message); } };
  const fechaTudo = ()=>{ try{
    ['help', 'cmp', 'mission', 'finder', 'habpop', 'evtpop', 'eclpop', 'satpop', 'tourpop', 'novopop', 'datepop', 'cfgpop', 'filtpop', 'velpop', 'player'].forEach(id=>{ const e = document.getElementById(id); if(e) e.classList.remove('on'); });
    if(typeof LOCAL !== 'undefined' && LOCAL.on) localFecha();
    if(typeof HAB !== 'undefined') HAB.rodando = false;
    if(typeof PAL !== 'undefined' && PAL.on) palFecha(true);
    if(typeof TRAJ !== 'undefined' && TRAJ) trajLimpar();
    if(typeof TOUR !== 'undefined' && TOUR.on) tourStop(true);
    if(document.body.classList.contains('photo')) togglePhoto();
  }catch(e){} };
  try{ ['boasvindas', 'cmpcard', 'ceulocal', 'registro', 'linhadotempo', 'lt_intro', 'satvivo', 'ceuhoje', 'subsis', 'sensores', 'isspass', 'ladrilhos', 'busca', 'comparar'].forEach(k=>TUT.v.add(k)); if($('#tut').classList.contains('on')) tutFecha(); }catch(e){}
  window.__run = (async ()=>{
    try{
      /*CORPO*/
    }catch(e){ ok('geral', 'a sonda chegou ao fim', false, (e && e.stack || String(e)).slice(0, 300)); }
    R.erros = (window.__err || []).slice(0, 8);
    R.build = typeof BUILD !== 'undefined' ? BUILD : '?';
    window.__res = 'REGR ' + JSON.stringify(R);
  })();
}
`;
const dorme = ms=>new Promise(r=>setTimeout(r, ms));
require('./perfil').guarda();   /* r345 · a sonda montada na pasta temporária sai com este processo, também na interrupção */
/* r350 · as partes de uma sonda: [{arq, parte, de, src}] */
function partes(arq){
  const src = fs.readFileSync(path.join(DIR, arq), 'utf8').replace(/\r\n/g, '\n'), i = src.indexOf('\n//@ comeco'); if(i < 0) return [{arq, nome:arq, src}];
  const comum = src.slice(0, i + 1), P = src.slice(src.indexOf('\n', i + 1) + 1).split(/^\/\/@ corte/m);
  return P.map((p, k)=>{ const nl = p.indexOf('\n'), prep = k ? p.slice(0, nl) : '', corpo = k ? p.slice(nl) : p; return {arq, nome:arq.replace('.js', '') + ' (' + (k + 1) + ' de ' + P.length + ')', k, src:comum + prep + '\n' + corpo}; });
}
function roda(Q){
  const arq = Q.arq, src = Q.src;
  const cab = k=>{ const m = src.match(new RegExp('^//@ ' + k + '=(.*)$', 'm')); return m ? m[1].trim() : null; };
  const hash = cab('hash') || 'sistema=sol', lang = cab('lang') || 'pt-BR', tempo = cab('tempo') || '150';
  const tmp = path.join(os.tmpdir(), 'universatlas-regr-' + process.pid + '-' + (Q.k ? Q.k + '-' : '') + arq);
  /* r330 · //@ dados=NOME:arquivo.json põe o JSON de tools/regr na sonda como a constante NOME (a referência do JPL das luas) */
  let corpo = src; const dd = cab('dados');
  if(dd){ const k = dd.indexOf(':'); corpo = 'const ' + dd.slice(0, k) + ' = ' + fs.readFileSync(path.join(DIR, dd.slice(k + 1)), 'utf8') + ';\n' + src; }
  fs.writeFileSync(tmp, PRELUDIO.replace('/*CORPO*/', ()=>corpo));
  return new Promise(ok=>{
    const env = Object.assign({}, process.env); if(cab('win')) env.SONDA_WIN = cab('win');
    const p = cp.spawn(process.execPath, [path.join(__dirname, 'sonda.js'), hash, tmp, lang, tempo], {cwd:RAIZ, env});
    let s = ''; p.stdout.on('data', d=>s += d); p.stderr.on('data', d=>s += d);
    p.on('close', ()=>{
      try{ fs.unlinkSync(tmp); }catch(e){}
      const i = s.indexOf('REGR ');
      if(i < 0) return ok({arq:Q.nome, hash, lang, falha:s.trim().slice(0, 500) || 'sem saída'});
      const j = s.lastIndexOf('}');
      try{ const r = JSON.parse(s.slice(i + 5, j + 1)); r.arq = Q.nome; r.hash = hash; if(Q.k) r.c = r.c.filter(c=>c.ref !== 'geral' || !c.ok); r.lang = lang; r.seg = (s.slice(j + 1).match(/([\d.]+)s\s*$/) || [])[1] || ''; ok(r); }
      catch(e){ ok({arq:Q.nome, hash, lang, falha:'JSON: ' + e.message + ' · ' + s.slice(i, i + 300)}); }
    });
  });
}
(async ()=>{
  const filtros = process.argv.slice(2);
  const nArq = fs.readdirSync(DIR).filter(f=>f.endsWith('.js')).sort().filter(f=>!filtros.length || filtros.some(x=>f.includes(x))), arqs = [].concat(...nArq.map(partes));
  const tudo = []; let total = 0, ruins = 0, quebradas = 0;
  /* r350 · quatro por vez, as mais demoradas primeiro; a que falhar com companhia roda de novo sozinha (a máquina cheia atrasa voo e carga) */
  const PAR = Math.max(1, +(process.env.REGR_PAR || 4)), fila = arqs.slice().sort((a, b)=>b.src.length - a.src.length), feito = {}, t00 = Date.now();
  const ruim = r=>r.falha || r.c.some(c=>!c.ok) || r.erros.length;
  await Promise.all(Array.from({length:Math.min(PAR, fila.length)}, async (x, k)=>{ await dorme(k*1500); while(fila.length){ const Q = fila.shift(), t1 = Date.now(), r = feito[Q.nome] = await roda(Q); console.log('· ' + Q.nome + ' · ' + (r.falha ? 'NÃO TERMINOU' : (r.c.filter(c=>c.ok).length + ' de ' + r.c.length)) + ' · ' + Math.round((Date.now() - t1)/1000) + ' s'); } }));
  const repete = (PAR > 1 && arqs.length > 1) ? arqs.filter(a=>ruim(feito[a.nome])) : [];
  await Promise.all([0, 1].map(async ()=>{ while(repete.length){ const Q = repete.shift(), arq = Q.nome, antes = feito[arq]; feito[arq] = await roda(Q); feito[arq].repetida = antes.falha ? 'não terminou' : antes.c.filter(c=>!c.ok).map(c=>c.nome).concat(antes.erros).slice(0, 4).join(' | '); } }));
  for(const Q of arqs){
    const arq = Q.nome, r = feito[arq]; tudo.push(r);
    if(r.repetida) console.log('\n  (' + arq + ' repetida sozinha; com as outras tinha falhado: ' + r.repetida.slice(0, 300) + ')');
    if(r.falha){ quebradas++; console.log('\n✗ ' + arq + ' · ' + r.hash + ' · ' + r.lang + '\n   A SONDA NÃO TERMINOU: ' + r.falha.replace(/\s+/g, ' ').slice(0, 400)); continue; }
    const f = r.c.filter(c=>!c.ok); total += r.c.length; ruins += f.length;
    console.log('\n' + (f.length || r.erros.length ? '✗ ' : '  ') + arq + ' · ' + r.hash + ' · ' + r.lang + ' · ' + r.build + ' · ' + (r.c.length - f.length) + ' de ' + r.c.length + ' ok' + (r.seg ? ' · ' + r.seg + ' s' : '') + (r.erros.length ? ' · ERROS DE CONSOLE: ' + r.erros.slice(0, 3).join(' || ') : ''));
    for(const c of r.c) if(!c.ok || !process.env.REGR_FALHAS) console.log('   ' + (c.ok ? ' ' : '✗') + ' ' + String(c.ref).padEnd(6) + c.nome + (c.det ? ' · ' + c.det : ''));
    for(const n of (r.notas || [])) console.log('     nota: ' + n);
    if(r.erros.length) ruins++;
  }
  console.log('\n' + (total - ruins) + ' de ' + total + ' conferências ok em ' + nArq.length + ' sondas' + (ruins ? ' · ' + ruins + ' FALHAS' : '') + (quebradas ? ' · ' + quebradas + ' sondas que não terminaram' : '') + ' · ' + Math.round((Date.now() - t00)/1000) + ' s');
  if(process.env.REGR_JSON) fs.writeFileSync(process.env.REGR_JSON, JSON.stringify(tudo, null, 1));
  process.exit(ruins || quebradas ? 1 : 0);
})();
