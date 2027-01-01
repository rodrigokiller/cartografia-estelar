/* O QUE AS FERRAMENTAS DEIXAM NA PASTA TEMPORÁRIA, E QUEM APAGA (r344, refeito no r345).

   Cada sonda abre o Chrome num perfil descartável na pasta temporária do sistema. Três defeitos, todos medidos:
   (1) até o r343 a ferramenta matava o Chrome e apagava a pasta na mesma hora, com os processos filhos ainda segurando
       os arquivos (uns 0,9 s): o apagar falhava com EBUSY dentro de um try/catch vazio e a pasta ficava, toda vez
       (4 de 4 rodadas na prova; em 30 DEZ 2026 havia 688 delas, uns 56 GB);
   (2) o nome era só o número do processo, e o Windows reaproveita os números: a sonda que caía num número já usado abria
       o perfil VELHO, com o localStorage de outra sonda, e começava no modo errado;
   (3) a ferramenta morta no meio (tempo limite, tecla de parar) não roda linha nenhuma de limpeza: o Chrome morre com
       ela (no Windows o Node fecha os filhos junto), mas a pasta fica sem ninguém para apagá-la.

   COMO FICOU. Todo item descartável leva no NOME o número do processo que o criou:
       universatlas-sonda-<proc>-<relógio>          perfil do Chrome (sonda.js)
       universatlas-sonda-<quem>-<proc>-<relógio>   perfil do Chrome (cel, anl, trava, telas)
       universatlas-video-<proc>                    quadros e perfis do tools/video.js
       universatlas-regr-<proc>-<sonda>.js          a sonda montada pelo tools/regressao.js
       universatlas-trava-outra-<proc>.html         a segunda aba do tools/trava.js
   e sai por quatro caminhos:
   a) no fim normal: fecha(proc, dir) mata a ÁRVORE do Chrome (taskkill /T) e apaga insistindo;
   b) na saída do processo por qualquer motivo que o Node enxerga (erro não tratado, process.exit, Ctrl+C): guarda()
      registra a limpeza de tudo o que leva o número deste processo;
   c) na morte sem aviso (TerminateProcess): um VIGIA, processo à parte e minúsculo, espera o dono sumir e apaga o que
      era dele; não mata processo nenhum e sai sozinho em seguida;
   d) na partida de qualquer ferramenta: varre() apaga o que tem dono morto E nenhum processo vivo apontando para o item.
      Item com processo vivo e sem dono não é tocado: é só avisado.

   NÃO SÃO DESCARTÁVEIS e nada aqui toca neles: universatlas-luas (os vetores do JPL das 51 luas, 553 pedidos) e
   universatlas-tle-cache.json (a cópia dos satélites, que evita o bloqueio do CelesTrak).

   O PERFIL NASCE MENOR: FLAGS desliga o que o Chrome baixa sozinho num perfil novo (extensões padrão, 33 MB; modelos do
   guia de otimização, 41 MB; listas de navegação segura, 19 MB). Medido em 25 s de sonda: 95,5 MB sem, 17,6 MB com.
   PERFIL_GORDO=1 volta ao Chrome de fábrica.

   node tools/perfil.js            varre e diz o que saiu e o que ficou
   node tools/perfil.js --lista    só mostra, não apaga */
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const TMP = os.tmpdir();
const DONO = /^universatlas-(?:sonda-(?:[a-z]+-)?|regr-|trava-outra-|video-)(\d+)(?:[-.]|$)/;
const FLAGS = process.env.PERFIL_GORDO ? [] : ['--no-first-run', '--no-default-browser-check', '--disable-default-apps', '--disable-extensions', '--disable-component-update',
  '--disable-background-networking', '--disable-sync', '--disable-client-side-phishing-detection', '--disable-breakpad', '--metrics-recording-only',
  '--disable-features=OptimizationHints,OptimizationHintsFetching,OptimizationGuideModelDownloading,OptimizationTargetPrediction,MediaRouter,Translate'];
/* r350 · uma porta livre para a depuração do Chrome, dada pelo sistema */
function porta(){ return new Promise((ok, erro)=>{ const s = require('net').createServer(); s.on('error', erro); s.listen(0, '127.0.0.1', ()=>{ const p = s.address().port; s.close(()=>ok(p)); }); }); }
/* r350 · a página que cada sonda monta na raiz do repositório (_sonda-<processo>.html, fora do git): sai quando o dono morreu */
function varrePaginas(){ const R = path.join(__dirname, '..'); let n = 0; try{ for(const f of fs.readdirSync(R)){ const m = /^_sonda-(\d+)\.html$/.exec(f); if(m && !vivo(+m[1])){ try{ fs.unlinkSync(path.join(R, f)); n++; }catch(e){} } } }catch(e){} return n; }
function espera(ms){ try{ Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); }catch(e){} }
function vivo(pid){ try{ process.kill(pid, 0); return true; }catch(e){ return e.code === 'EPERM'; } }
/* os itens descartáveis desta casa na pasta temporária, cada um com o processo que o criou */
function itens(){
  const l = []; let nomes = []; try{ nomes = fs.readdirSync(TMP); }catch(e){}
  for(const f of nomes){ const m = DONO.exec(f); if(!m) continue; const p = path.join(TMP, f); let st; try{ st = fs.statSync(p); }catch(e){ continue; }
    l.push({nome:f, caminho:p, dono:+m[1], dir:st.isDirectory(), nasc:st.birthtimeMs || st.mtimeMs, mexido:st.mtimeMs}); }
  return l;
}
function tamanho(p){ let n = 0; try{ const st = fs.statSync(p); if(!st.isDirectory()) return st.size; for(const f of fs.readdirSync(p)) n += tamanho(path.join(p, f)); }catch(e){} return n; }
function remove(x){
  try{ if(x.dir) fs.rmSync(x.caminho, {recursive:true, force:true, maxRetries:2, retryDelay:120}); else fs.unlinkSync(x.caminho); }catch(e){}
  return !fs.existsSync(x.caminho);
}
/* todos os processos da máquina com a linha de comando (só leitura); null se não deu para ler */
function processos(){
  if(process.platform !== 'win32') return null;
  try{
    const s = cp.execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command',
      "Get-CimInstance Win32_Process | ForEach-Object { $c = 0; if($_.CreationDate){ $c = ([DateTimeOffset]$_.CreationDate).ToUnixTimeMilliseconds() }; '{0}|{1}|{2}|{3}' -f $_.ProcessId, $_.Name, $c, $_.CommandLine }"],
      {encoding:'utf8', maxBuffer:1 << 27, windowsHide:true, stdio:['ignore', 'pipe', 'ignore']});
    return s.split(/\r?\n/).map(x=>{ const a = x.split('|'); return a.length < 4 ? null : {pid:+a[0], nome:a[1], criado:+a[2], cmd:a.slice(3).join('|')}; }).filter(Boolean);
  }catch(e){ return null; }
}
/* a varredura da partida: sai o que tem dono morto e nenhum processo vivo apontando para o item.
   opt.so = só olha; opt.dono = só os itens desse processo. Devolve {saiu:[...], ficou:[...]} */
function varre(opt){
  opt = opt || {};
  const R = {saiu:[], ficou:[], bytes:0}; let procs;
  for(const x of itens()){
    if(x.dono === process.pid && !opt.meus) continue;
    if(opt.dono && x.dono !== opt.dono) continue;
    const idade = Date.now() - x.nasc;
    let donoVivo = vivo(x.dono);
    if(donoVivo && idade < 45*60000){ R.ficou.push({nome:x.nome, porque:'em uso: o processo ' + x.dono + ' que o criou está vivo'}); continue; }
    if(procs === undefined) procs = processos();
    if(donoVivo && procs){ const d = procs.find(p=>p.pid === x.dono);   /* o número pode ter sido reaproveitado por outro programa */
      if(d && d.criado && d.criado <= x.nasc + 5000 && /node/i.test(d.nome)){ R.ficou.push({nome:x.nome, porque:'em uso há ' + Math.round(idade/60000) + ' min pelo processo ' + x.dono}); continue; }
      donoVivo = false; }
    if(donoVivo){ R.ficou.push({nome:x.nome, porque:'não deu para ler os processos; o número ' + x.dono + ' está vivo'}); continue; }
    if(procs){ const usa = procs.filter(p=>p.cmd.indexOf(x.nome) >= 0 && !/powershell|pwsh/i.test(p.nome));
      if(usa.length){ R.ficou.push({nome:x.nome, porque:'sem dono, mas com processo vivo apontando para ele: ' + usa.slice(0, 3).map(p=>p.nome + ' ' + p.pid).join(', '), orfao:usa.map(p=>p.pid)}); continue; } }
    else if(idade < 3*3600000){ R.ficou.push({nome:x.nome, porque:'não deu para ler os processos e o item tem menos de 3 h'}); continue; }
    if(opt.so){ R.saiu.push(x.nome); continue; }
    const b = opt.mede ? tamanho(x.caminho) : 0;
    if(remove(x)){ R.saiu.push(x.nome); R.bytes += b; } else R.ficou.push({nome:x.nome, porque:'o apagar falhou (arquivo preso); a próxima partida tenta de novo'});
  }
  return R;
}
/* ---- o que é DESTE processo ---- */
const meusProcs = new Set(); let armado = false;
function limpaMeus(){
  for(const p of meusProcs){ try{ if(p.exitCode === null && p.pid) cp.execFileSync('taskkill', ['/PID', String(p.pid), '/T', '/F'], {stdio:'ignore', windowsHide:true}); }catch(e){ try{ p.kill(); }catch(e2){} } }
  meusProcs.clear();
  for(let i = 0; i < 24; i++){ const l = itens().filter(x=>x.dono === process.pid); if(!l.length) return true; for(const x of l) remove(x); if(!itens().some(x=>x.dono === process.pid)) return true; espera(250); }
  return false;
}
/* registra a limpeza na saída e solta o vigia. Toda ferramenta que cria item temporário chama (novo e lanca já chamam). */
function guarda(){
  if(armado) return; armado = true;
  process.on('exit', limpaMeus);
  for(const s of ['SIGINT', 'SIGTERM', 'SIGBREAK', 'SIGHUP']){ try{ process.on(s, ()=>process.exit(130)); }catch(e){} }
  if(process.env.PERFIL_SEM_VIGIA) return;
  /* o vigia nasce por um lançador que sai na hora: assim não é filho de ninguém vivo e sobrevive à morte da árvore do dono */
  try{ cp.spawn(process.execPath, [__filename, '--lanca-vigia', String(process.pid)], {detached:true, stdio:'ignore', windowsHide:true}).unref(); }catch(e){}
}
function novo(prefixo){
  varrePaginas();
  if(!process.env.PERFIL_SEM_VARRER){ try{ const r = varre(); for(const f of r.ficou) if(f.orfao) console.error('[perfil] ' + f.nome + ': ' + f.porque + ' (node tools/perfil.js mostra)'); }catch(e){} }
  guarda();
  const d = path.join(TMP, prefixo + process.pid + '-' + Date.now().toString(36));
  try{ fs.rmSync(d, {recursive:true, force:true}); }catch(e){}
  return d;
}
/* abre o Chrome com o perfil enxuto e guarda o processo, para a limpeza da saída conseguir fechá-lo */
function lanca(chrome, args, opt){
  guarda();
  const proc = cp.spawn(chrome, FLAGS.concat(args), Object.assign({stdio:'ignore'}, opt || {}));
  meusProcs.add(proc); proc.on('exit', ()=>meusProcs.delete(proc));
  return proc;
}
/* o fim normal: mata a árvore do Chrome e apaga o perfil, insistindo enquanto os filhos soltam os arquivos */
function fecha(proc, dir){
  try{ if(process.platform === 'win32' && proc && proc.pid && proc.exitCode === null) cp.execFileSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], {stdio:'ignore', windowsHide:true}); else if(proc) proc.kill(); }catch(e){ try{ proc.kill(); }catch(e2){} }
  if(proc) meusProcs.delete(proc);
  if(!dir) return true;
  for(let i = 0; i < 24; i++){ try{ fs.rmSync(dir, {recursive:true, force:true, maxRetries:2, retryDelay:120}); }catch(e){} if(!fs.existsSync(dir)) return true; espera(250); }
  return !fs.existsSync(dir);
}
module.exports = {novo, lanca, fecha, guarda, varre, varrePaginas, porta, itens, processos, FLAGS, TMP};

if(require.main === module){
  const a = process.argv.slice(2);
  if(a[0] === '--lanca-vigia'){ try{ cp.spawn(process.execPath, [__filename, '--vigia', a[1]], {detached:true, stdio:'ignore', windowsHide:true}).unref(); }catch(e){} process.exit(0); }
  else if(a[0] === '--vigia'){
    /* espera o dono sumir; aí apaga o que levava o número dele (os filhos do Chrome soltam os arquivos em ~1 s) e sai.
       Não mata processo nenhum: o Chrome de um dono morto já morreu com ele. */
    const dono = +a[1], t0 = Date.now(); let tent = 0;
    const apaga = ()=>{ for(const x of itens().filter(x=>x.dono === dono)) remove(x); if(!itens().some(x=>x.dono === dono) || ++tent > 60) process.exit(0); setTimeout(apaga, 500); };
    const tique = ()=>{ if(!dono || Date.now() - t0 > 12*3600000) process.exit(0); if(vivo(dono)) return setTimeout(tique, 700); setTimeout(apaga, 400); };
    tique();
  }
  else {
    const so = a[0] === '--lista', t0 = Date.now(), r = varre({so, mede:true});
    console.log((so ? 'sairiam: ' : 'apagados: ') + r.saiu.length + (so ? '' : ' · ' + (r.bytes/1048576).toFixed(1) + ' MB') + ' · ' + ((Date.now() - t0)/1000).toFixed(1) + ' s');
    for(const n of r.saiu) console.log('  - ' + n);
    console.log('ficaram: ' + r.ficou.length); for(const f of r.ficou) console.log('  = ' + f.nome + ' · ' + f.porque);
    console.log('não descartáveis (ninguém apaga): ' + (fs.readdirSync(TMP).filter(f=>/^universatlas-/.test(f) && !DONO.test(f)).join(', ') || 'nenhum'));
  }
}
