/* A REGRESSÃO (r325): a bateria que confere, por sonda, o que o TESTES.md pede para testar à mão. Nasceu do pedido
   dele de 26 DEZ 2026 ('passe por tudo que tu pode testar e tente testar você primeiro'): 300 itens acumulados de
   r131 a r324 que só um humano conferia. Cada arquivo de tools/regr/ é uma sonda com dezenas de conferências, cada
   uma marcada com o build do item que ela cobre (r288, r316...). O que só o olho resolve (se ficou bonito, se o
   celular esquentou) continua no TESTES.md; o que é fato verificável mora aqui e roda antes de cada entrega.
   Uso: node tools/regressao.js              roda todas as sondas e resume
        node tools/regressao.js atlas fisica só as sondas com esses nomes
        REGR_JSON=arquivo.json               guarda tudo (para atualizar o TESTES.md)
        REGR_FALHAS=1                        lista só o que falhou
   Cada sonda começa com linhas  //@ hash=...  //@ lang=...  //@ tempo=...  (o endereço, o idioma e o prazo em s).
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
function roda(arq){
  const src = fs.readFileSync(path.join(DIR, arq), 'utf8');
  const cab = k=>{ const m = src.match(new RegExp('^//@ ' + k + '=(.*)$', 'm')); return m ? m[1].trim() : null; };
  const hash = cab('hash') || 'sistema=sol', lang = cab('lang') || 'pt-BR', tempo = cab('tempo') || '150';
  const tmp = path.join(os.tmpdir(), 'universatlas-regr-' + process.pid + '-' + arq);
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
      if(i < 0) return ok({arq, hash, lang, falha:s.trim().slice(0, 500) || 'sem saída'});
      const j = s.lastIndexOf('}');
      try{ const r = JSON.parse(s.slice(i + 5, j + 1)); r.arq = arq; r.hash = hash; r.lang = lang; r.seg = (s.slice(j + 1).match(/([\d.]+)s\s*$/) || [])[1] || ''; ok(r); }
      catch(e){ ok({arq, hash, lang, falha:'JSON: ' + e.message + ' · ' + s.slice(i, i + 300)}); }
    });
  });
}
(async ()=>{
  const filtros = process.argv.slice(2);
  const arqs = fs.readdirSync(DIR).filter(f=>f.endsWith('.js')).sort().filter(f=>!filtros.length || filtros.some(x=>f.includes(x)));
  const tudo = []; let total = 0, ruins = 0, quebradas = 0;
  for(const arq of arqs){
    const r = await roda(arq); tudo.push(r);
    if(r.falha){ quebradas++; console.log('\n✗ ' + arq + ' · ' + r.hash + ' · ' + r.lang + '\n   A SONDA NÃO TERMINOU: ' + r.falha.replace(/\s+/g, ' ').slice(0, 400)); continue; }
    const f = r.c.filter(c=>!c.ok); total += r.c.length; ruins += f.length;
    console.log('\n' + (f.length || r.erros.length ? '✗ ' : '  ') + arq + ' · ' + r.hash + ' · ' + r.lang + ' · ' + r.build + ' · ' + (r.c.length - f.length) + ' de ' + r.c.length + ' ok' + (r.seg ? ' · ' + r.seg + ' s' : '') + (r.erros.length ? ' · ERROS DE CONSOLE: ' + r.erros.slice(0, 3).join(' || ') : ''));
    for(const c of r.c) if(!c.ok || !process.env.REGR_FALHAS) console.log('   ' + (c.ok ? ' ' : '✗') + ' ' + String(c.ref).padEnd(6) + c.nome + (c.det ? ' · ' + c.det : ''));
    for(const n of (r.notas || [])) console.log('     nota: ' + n);
    if(r.erros.length) ruins++;
    await dorme(600);
  }
  console.log('\n' + (total - ruins) + ' de ' + total + ' conferências ok em ' + arqs.length + ' sondas' + (ruins ? ' · ' + ruins + ' FALHAS' : '') + (quebradas ? ' · ' + quebradas + ' sondas que não terminaram' : ''));
  if(process.env.REGR_JSON) fs.writeFileSync(process.env.REGR_JSON, JSON.stringify(tudo, null, 1));
  process.exit(ruins || quebradas ? 1 : 0);
})();
