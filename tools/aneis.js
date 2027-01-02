/* OS ANÉIS DE SATURNO DE PERTO (r367): monta aneis.js, o perfil medido dos anéis, baixado só quando a tela abre.
   Uso: node tools/aneis.js   (o cru, de 9 MB, fica em _gaia/aneis, fora do git)
   DE ONDE: em 18 AGO 2008 a Cassini viu a estrela Beta Centauri passar por trás dos anéis, e o espectrógrafo ultravioleta (UVIS, o fotômetro rápido)
   contou a luz que atravessava. O arquivo do PDS (COUVIS_8001, UVIS_HSP_2008_231_BETCEN_I_TAU01KM) traz a profundidade óptica de um em um quilômetro.
   SAI: window.ANEIS = {r0, n, d}: n bytes em base64, um por quilômetro a partir de r0 (km do centro de Saturno): a raiz da profundidade óptica, de 0 a 8 */
const fs = require('fs'), path = require('path'), cp = require('child_process'), RAIZ = path.join(__dirname, '..'), CRU = path.join(RAIZ, '_gaia', 'aneis'), NOME = '2008_231_BETCEN_I';
fs.mkdirSync(CRU, {recursive:true}); const f = path.join(CRU, NOME + '.tab');
if(!fs.existsSync(f)) cp.execFileSync('curl', ['-s', '-f', '-L', '-A', 'curl', '--max-time', '300', '-o', f, 'https://pds-rings.seti.org/holdings/volumes/COUVIS_8xxx/COUVIS_8001/data/UVIS_HSP_' + NOME + '_TAU01KM.TAB']);
const L = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/).map(l=>l.split(',').map(Number)), R0 = 74000, R1 = 141000, n = R1 - R0, T = new Float64Array(n).fill(-1);
for(const l of L){ const k = Math.round(l[0]) - R0; if(k >= 0 && k < n && l[5] > 0) T[k] = Math.max(0, Math.min(8, l[4])); } let furo = 0; for(let k = 0; k < n; k++) if(T[k] < 0){ furo++; T[k] = k ? T[k-1] : 0; }
const b = Buffer.alloc(n); for(let k = 0; k < n; k++) b[k] = Math.round(Math.sqrt(T[k]/8)*255);
fs.writeFileSync(path.join(RAIZ, 'aneis.js'), '/* gerado por tools/aneis.js (r367): a transparência dos anéis de Saturno, medida pela Cassini (NASA/JPL/University of Colorado, PDS Ring-Moon Systems Node, COUVIS_8001) */\nwindow.ANEIS = {r0:' + R0 + ', n:' + n + ', d:"' + b.toString('base64') + '"};\n');
const me = (a, c)=>{ const q = [...T.slice(a - R0, c - R0)].sort((x, y)=>x - y); return q[q.length >> 1]; };
console.log(n + ' km, ' + furo + ' sem medida, ' + Math.round(fs.statSync(path.join(RAIZ, 'aneis.js')).size/1024) + ' KB · C ' + me(80000, 84000).toFixed(2) + ' · B ' + me(107000, 110000).toFixed(2) + ' · Cassini ' + me(120200, 121800).toFixed(2) + ' · A ' + me(124000, 130000).toFixed(2));
/* as beiradas que se conhecem: onde o anel começa e acaba, e as duas falhas com lua */
{ const borda = (a, c, lim, sobe)=>{ for(let r = a; r !== c; r += Math.sign(c - a)) if((T[r - R0] > lim) === sobe) return r; }; console.log('beirada de fora do anel B', borda(117900, 117000, 0.5, true), '(117.570) · falha de Encke', borda(133589, 133300, 0.25, true), 'a', borda(133589, 133900, 0.25, true), '(133.423 a 133.745) · falha de Keeler', borda(136505, 136400, 0.25, true), 'a', borda(136505, 136600, 0.25, true), '(136.485 a 136.522) · fim do anel A', borda(137000, 136600, 0.25, true), '(136.770)'); }
