/* r344 · O PERFIL DESCARTÁVEL DO CHROME DAS FERRAMENTAS. Cada sonda abre o Chrome num perfil novo na pasta temporária, e o
   nome do perfil era só o número do processo. Dois defeitos, achados numa falha que 'sumiu na rodada seguinte':
   (1) a ferramenta matava o Chrome e apagava a pasta na mesma hora, com os processos filhos ainda segurando os arquivos:
       o apagar falhava calado e a pasta ficava (uns 80 MB cada; em 30 DEZ 2026 havia 688 delas, uns 56 GB);
   (2) o Windows reaproveita os números de processo: a sonda que caía num número já usado abria o perfil VELHO, com o
       localStorage de outra sonda (o carto:escr ligado, por exemplo), e começava no modo errado.
   Agora o nome leva o relógio junto, a árvore inteira do Chrome é morta antes de apagar, o apagar insiste, e cada
   ferramenta varre na partida os perfis com mais de três horas. node tools/perfil.js só varre e diz quantos saíram. */
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
function espera(ms){ try{ Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); }catch(e){} }
function varre(idadeMin){
  let n = 0; const lim = (idadeMin === undefined ? 180 : idadeMin)*60000, agora = Date.now();
  try{ for(const f of fs.readdirSync(os.tmpdir())){ if(!/^universatlas-sonda-/.test(f)) continue; const d = path.join(os.tmpdir(), f);
    try{ if(agora - fs.statSync(d).mtimeMs > lim){ fs.rmSync(d, {recursive:true, force:true}); if(!fs.existsSync(d)) n++; } }catch(e){} } }catch(e){}
  return n;
}
function novo(prefixo){
  if(!process.env.PERFIL_SEM_VARRER) varre();
  const d = path.join(os.tmpdir(), prefixo + process.pid + '-' + Date.now().toString(36));
  try{ fs.rmSync(d, {recursive:true, force:true}); }catch(e){}
  return d;
}
/* mata a árvore do Chrome e apaga o perfil, insistindo enquanto os filhos soltam os arquivos */
function fecha(proc, dir){
  try{ if(process.platform === 'win32' && proc && proc.pid) cp.execSync('taskkill /PID ' + proc.pid + ' /T /F', {stdio:'ignore'}); else if(proc) proc.kill(); }catch(e){ try{ proc.kill(); }catch(e2){} }
  if(!dir) return true;
  for(let i = 0; i < 16; i++){ try{ fs.rmSync(dir, {recursive:true, force:true, maxRetries:2, retryDelay:120}); }catch(e){} if(!fs.existsSync(dir)) return true; espera(250); }
  return !fs.existsSync(dir);
}
module.exports = {novo, fecha, varre};
if(require.main === module){ const t0 = Date.now(), n = varre(+process.argv[2] || undefined); console.log('perfis antigos apagados: ' + n + ' · ' + ((Date.now() - t0)/1000).toFixed(0) + ' s'); }
