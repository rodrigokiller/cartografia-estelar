/* tools/gpus.js · A SEGUNDA PLACA (r337).

   Todas as sondas daqui rodam no Chrome do Windows, que desenha pelo Direct3D. O celular, o Mac e o Linux desenham por
   outros caminhos (OpenGL ES, Metal, Vulkan), e uma conta que o GLSL deixa indefinida (uma divisão por zero, um
   smoothstep com as duas bordas iguais) dá um resultado em cada um. Foi assim que o r335 foi ao ar com Vênus, Mercúrio,
   as luas e todo corpo fora do mapa do Sol PRETOS no celular, com a bateria inteira verde: no Direct3D a conta dava
   'sem sombra', no resto dava 'sombra total'.

   Esta ferramenta abre o app três vezes na mesma placa, trocando o motor do Chrome (--use-angle=d3d11, gl e vulkan), mede
   o brilho do centro do disco de uma dúzia de corpos no mapa 1:1 e de seis cenas de foco no cênico, e compara cada motor
   com o Direct3D. Não é uma GPU de celular, mas é outro compilador de shader, e pega essa classe de defeito (com o
   index do r336 ela acusa Vênus e Mercúrio com brilho 4 em 255).

   Uso:  node tools/gpus.js            os três motores, os dois mapas
         GPUS="d3d11 gl" node tools/gpus.js
         SONDA_HTML=<outro index> node tools/gpus.js
   Rodar em toda entrega que mexer em shader. Sai com código 1 se um corpo sair diferente de um motor para o outro */
const { spawn } = require('child_process'), path = require('path');
const SONDA = path.join(__dirname, 'sonda.js'), PROVA = path.join(__dirname, 'sonda_gpus.js');
const MOTORES = (process.env.GPUS || 'd3d11 gl vulkan').split(/\s+/).filter(Boolean);
const MAPAS = [['1:1', 'sistema=sol&escala=real'], ['cênico', 'sistema=sol']];
const roda = async (motor, hash)=>{
  const r = await new Promise(fim=>{ const p = spawn(process.execPath, [SONDA, hash, PROVA, 'pt-BR', '200'], {env:Object.assign({}, process.env, {SONDA_FLAGS:'--use-angle=' + motor, SONDA_SHOT:''})}); const q = {stdout:'', stderr:''}; p.stdout.on('data', d=>q.stdout += d); p.stderr.on('data', d=>q.stderr += d); p.on('close', ()=>fim(q)); });
  const linha = (r.stdout || '').split(/\r?\n/).filter(l=>l.indexOf('{"res"') >= 0).pop();
  if(!linha) return {erro:((r.stdout || '') + (r.stderr || '')).replace(/\s+/g, ' ').slice(-240)};
  try{ const j = JSON.parse(linha.slice(linha.indexOf('{"res"'), linha.lastIndexOf('}') + 1)); return Object.assign(j.res, {err:j.err || []}); }catch(e){ return {erro:'resposta ilegível: ' + linha.slice(0, 200)}; }
};
const entrou = (motor, gpu)=>motor === 'd3d11' ? /Direct3D11/i.test(gpu) : (motor === 'gl' ? /OpenGL/i.test(gpu) : (motor === 'vulkan' ? /Vulkan/i.test(gpu) : true));
let falhas = 0, avisos = 0;
(async ()=>{
/* r355 · três ao mesmo tempo (GPUS_PAR): o que se mede é brilho com o relógio parado, e não tempo */
const TUDO = {}, fila = []; for(const [nome, hash] of MAPAS){ TUDO[nome] = {}; for(const m of MOTORES) fila.push([nome, hash, m]); }
await Promise.all(Array.from({length:Math.max(1, +(process.env.GPUS_PAR || 3))}, async ()=>{ for(let q; (q = fila.shift());){ const r = TUDO[q[0]][q[2]] = await roda(q[2], q[1]); console.log('  ' + q[0] + ' · ' + q[2] + ' ... ' + (r.erro ? 'ERRO ' + r.erro : r.gpu)); } }));
for(const [nome] of MAPAS){
  const R = TUDO[nome];
  const base = R[MOTORES[0]];
  if(!base || base.erro){ console.log('  sem a referência (' + MOTORES[0] + '): nada a comparar'); falhas++; continue; }
  if((base.err || []).length){ console.log('  erros de console em ' + MOTORES[0] + ': ' + JSON.stringify(base.err).slice(0, 200)); falhas++; }
  const ids = Object.keys(base.c);
  console.log('\n  ' + nome + ' · build ' + base.build + '\n  ' + 'corpo'.padEnd(18) + MOTORES.map(m=>m.padStart(8)).join(''));
  for(const id of ids){
    const b = base.c[id]; let ruim = b < 0, linha = '  ' + id.padEnd(18);
    for(const m of MOTORES){
      const r = R[m], v = (r && !r.erro) ? r.c[id] : null; linha += String(v === null || v === undefined ? '?' : v).padStart(8);
      if(m === MOTORES[0] || !r || r.erro || !entrou(m, r.gpu)) continue;
      if(v === undefined || v < 0 || Math.abs(v - b) > Math.max(14, 0.18*Math.max(b, v))) ruim = true;
    }
    if(ruim){ falhas++; linha += '   <<< DIFERENTE'; }
    console.log(linha);
  }
  for(const m of MOTORES){ const r = R[m]; if(m === MOTORES[0]) continue;
    if(!r || r.erro){ console.log('  AVISO: o motor ' + m + ' não rodou nesta máquina'); avisos++; }
    else if(!entrou(m, r.gpu)){ console.log('  AVISO: pedi ' + m + ' e o Chrome usou ' + r.gpu + ': este motor não foi conferido'); avisos++; }
    else if((r.err || []).length){ console.log('  erros de console em ' + m + ': ' + JSON.stringify(r.err).slice(0, 200)); falhas++; } }
  console.log('');
}
console.log(falhas ? falhas + ' DIFERENÇA(S) ENTRE OS MOTORES' : 'Os motores concordam' + (avisos ? ' (' + avisos + ' aviso(s): motor que não rodou não foi conferido)' : '') + '.');
process.exit(falhas ? 1 : 0);
})();
