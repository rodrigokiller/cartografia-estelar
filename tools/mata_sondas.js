/* FECHA OS CHROMES DAS SONDAS QUE FICARAM SEM DONO (r291, refeito no r345: o wmic saiu do Windows 11 e a versão antiga
   não achava nada). Um Chrome de sonda leva na linha de comando o perfil universatlas-sonda-<quem>-<processo>-<relógio>.
   Sem dono = o processo do nome não existe mais. É o único caso que esta ferramenta fecha: o Chrome de uma sonda que
   ainda está rodando (de outra janela, de outra sessão) não é tocado. Depois, tools/perfil.js apaga as pastas.
   node tools/mata_sondas.js           mostra e fecha os sem dono
   node tools/mata_sondas.js --lista   só mostra */
const cp = require('child_process'), P = require('./perfil');
const so = process.argv[2] === '--lista';
const procs = P.processos();
if(!procs){ console.log('não deu para ler os processos'); process.exit(1); }
const vivo = pid=>procs.some(p=>p.pid === pid && /node/i.test(p.nome));
const chromes = procs.filter(p=>/chrome/i.test(p.nome) && /universatlas-sonda-/.test(p.cmd) && !/--type=/.test(p.cmd));
let fechados = 0;
for(const c of chromes){
  const m = /universatlas-sonda-(?:[a-z]+-)?(\d+)/.exec(c.cmd), dono = m ? +m[1] : 0, orfao = !vivo(dono);
  console.log('chrome ' + c.pid + ' · dono ' + dono + (orfao ? ' (não existe mais)' : ' (vivo: não toco)'));
  if(orfao && !so){ try{ cp.execFileSync('taskkill', ['/PID', String(c.pid), '/T', '/F'], {stdio:'ignore'}); fechados++; }catch(e){ console.log('  não consegui fechar ' + c.pid); } }
}
console.log('chromes de sonda: ' + chromes.length + ' · fechados: ' + fechados);
if(!so){ const r = P.varre(); console.log('pastas apagadas: ' + r.saiu.length + ' · ficaram: ' + r.ficou.length); }
