/* r344 · A DISTÂNCIA DE CADA ESTRELA DO ceu6.js, para o céu visto de outro sol. O quinto número de cada linha do ceu6.js
   é o número HIPPARCOS da estrela (o cabeçalho antigo dizia HR), então a paralaxe sai direto da nova redução do
   Hipparcos (van Leeuwen 2007), baixada do arquivo da ESA:
     https://gea.esac.esa.int/tap-server/tap/sync?REQUEST=doQuery&LANG=ADQL&FORMAT=csv
       &QUERY=SELECT hip,plx,e_plx,hp_mag FROM public.hipparcos_newreduction WHERE hp_mag<7.6
   Uso: node tools/ceu6dist.js <hip2.csv>
   Grava a sexta coluna: a distância em anos-luz (3261,56 / paralaxe em milissegundos de arco), com uma casa até 100
   anos-luz e inteira depois; 0 quando a paralaxe não chega a duas vezes o erro dela (estrela longe demais para medir:
   no céu de outro sol ela fica onde está). */
const fs = require('fs'), path = require('path');
const csv = process.argv[2]; if(!csv){ console.error('uso: node tools/ceu6dist.js <hip2.csv>'); process.exit(2); }
const plx = new Map();
fs.readFileSync(csv, 'utf8').trim().split('\n').slice(1).forEach(l=>{ const c = l.split(','); plx.set(+c[0], [+c[1], +c[2]]); });
const arq = path.join(__dirname, '..', 'ceu6.js'), w = {};
new Function('window', fs.readFileSync(arq, 'utf8'))(w);
let com = 0, sem = 0, fora = 0;
const out = w.CEU6.map(s=>{
  const p = plx.get(s[4]); let ly = 0;
  if(!p) fora++;
  else if(p[0] > 0.5 && p[0] > 2*p[1]){ const d = 3261.56/p[0]; ly = d < 100 ? +d.toFixed(1) : Math.round(d); com++; }
  else sem++;
  return [s[0], s[1], s[2], s[3], s[4], ly];
});
const js = '/* r289 · as 5.044 estrelas ate magnitude 6 do catalogo de Yale (BSC5), via d3-celestial (Olaf Frohn, BSD-3):\n'
  + '   [RA graus, DEC graus, magnitude, B-V, numero Hipparcos, distancia em anos-luz]. A distancia (r344, tools/ceu6dist.js) vem da\n'
  + '   paralaxe da nova reducao do Hipparcos (van Leeuwen 2007, arquivo da ESA); 0 = longe demais para medir.\n'
  + '   Carregado so quando o planetario abre. */\n'
  + 'window.CEU6 = ' + JSON.stringify(out) + ';\n';
fs.writeFileSync(arq, js);
console.log('ceu6.js · ' + out.length + ' estrelas · com distancia: ' + com + ' · paralaxe fraca: ' + sem + ' · fora do Hipparcos: ' + fora + ' · ' + (js.length/1024).toFixed(0) + ' KB');
