/* A TRILHA DO VOL. II · grava as faixas no padrão do Vol. I: nome NN-nome.mp3, metadados e capa embutida.

   Os arquivos crus (como vieram do Suno, <clip>.mp3) moram em _audio/vol2/, fora do git e fora do site.
   O áudio NÃO é recodificado (cópia do fluxo): hoje nenhuma faixa tem corte.
   REGRA: o áudio de uma faixa que o Rodrigo escolheu não se mexe (corte, fade, volume) sem ele pedir.

     node tools/trilha.js          grava todas as faixas da tabela
     node tools/trilha.js 5 6      só essas
     node tools/trilha.js --lista  só confere o que está gravado

   Faixa nova: baixar para _audio/vol2/<clip>.mp3, acrescentar a linha na tabela, rodar, e acrescentar a faixa
   no ALBUNS do index.html (o verifica confere que todo arquivo citado lá existe). */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const RAIZ = path.join(__dirname, '..'), CRU = path.join(RAIZ, '_audio', 'vol2'), SAI = path.join(RAIZ, 'audio', 'vol2');
const CAPA = path.join(SAI, 'capa.jpg');
const ALBUM = 'Cartografia Estelar, Vol. II: Noite Orbital', AUTOR = 'Rodrigo Sanguanini', TOTAL = 18;
const GENERO = 'Synth Ambient', NOTA = 'Trilha de bordo do UNIVERSATLAS · universatlas.com', ANO = '2026';

/* [número, nome do arquivo, título, clip do Suno, opções]
   corte: segundos tirados do começo; sobe: a entrada suave (s) depois do corte */
const FAIXAS = [
  [1,  'noite-orbital',        'Noite Orbital',        '237e203d-b0d5-440a-91c5-21f2e8670ae4'],
  [2,  'chuva-de-meteoros',    'Chuva de Meteoros',    '01b38ddb-c9e4-4cd7-93e3-66d671c47cce'],
  [3,  'neon-e-helio',         'Néon e Hélio',         '24f30136-8ef7-4a83-8094-792959f5fe8e'],
  [4,  'lado-oculto',          'Lado Oculto',          '036221d0-1edd-4782-8a2c-f1787976a3df'],
  /* INTEIRA, como veio do Suno: as três notas de entrada têm outro timbre, e o Rodrigo quer a faixa assim (o corte do r340 foi desfeito no r341) */
  [5,  'saudade-da-terra',     'Saudade da Terra',     '04cdbbf4-b4ba-4d55-829a-02147ec9ad24'],
  [6,  'ana-vermelha',         'Anã Vermelha',         '50325640-e73b-431a-b8f2-0c0c956f3988'],   /* a versão calma, de pads */
  [7,  'mar-da-tranquilidade', 'Mar da Tranquilidade', '24b9d6e4-eefa-4329-adbf-145ee9c658c0'],
  [8,  'conjuncao',            'Conjunção',            '15f4fe78-45db-455f-a928-49e8a2c972c2'],
  [9,  'memoria-de-tita',      'Memória de Titã',      '1d264220-0ada-4528-a1c1-d4becc6ac1b4'],
  [10, 'os-aneis',             'Os Anéis',             'a2d34d8f-5311-4c75-8f53-02205dd1d4e8'],
  [11, 'cidade-suspensa',      'Cidade Suspensa',      '1d447962-4144-4eb7-967b-a3fe3cfbfe8a'],
  /* o par do buraco negro, um depois do outro: as duas versões calmas do Horizonte de Eventos */
  [12, 'horizonte-de-eventos', 'Horizonte de Eventos', 'b6e16946-2dd8-4af0-96fb-1eb1c88730df'],
  [13, 'singularidade',        'Singularidade',        '680ee24a-5325-4a04-bc6b-0ad7c5ccacd2'],
  [14, 'oposicao',             'Oposição',             'db342341-d8e5-4de0-97db-c0fda030ff4e'],   /* a segunda versão de Conjunção */
  [15, 'sinal-humano',         'Sinal Humano',         '3b16a434-ae57-4750-bbaa-395c4f1f0c27'],
  /* a irmã da Anã Vermelha (a versão de piano elétrico), longe dela no disco: uma anã vermelha queima por um trilhão de anos */
  [16, 'um-trilhao-de-anos',   'Um Trilhão de Anos',   '2c1a7199-2ab0-4b16-bffd-d5f5a5ef25e4'],
  [17, 'amanhecer-em-orbita',  'Amanhecer em Órbita',  'cdc1ce47-2a4b-4ea8-8c01-bdfd0138417c'],
  [18, 'luz-antiga',           'Luz Antiga',           '02e91d27-395d-4a12-8aca-cce9d7520b5f']
];

const nomeDe = f=>String(f[0]).padStart(2, '0') + '-' + f[1] + '.mp3';
const sonda = (arq, campos)=>execFileSync('ffprobe', ['-v', 'error', '-show_entries', campos, '-of', 'default=nw=1', arq]).toString();

function grava(f){
  const [n, , titulo, clip, op] = f, cru = path.join(CRU, clip + '.mp3'), sai = path.join(SAI, nomeDe(f));
  if(!fs.existsSync(cru)){ console.log('  FALTA o arquivo cru de ' + titulo + ': ' + cru); return false; }
  const a = ['-v', 'error', '-y'];
  if(op && op.corte) a.push('-ss', String(op.corte));
  a.push('-i', cru, '-i', CAPA, '-map', '0:a', '-map', '1:v', '-map_metadata', '-1');
  if(op && op.corte) a.push('-af', 'afade=t=in:st=0:d=' + (op.sobe || 0.05), '-c:a', 'libmp3lame', '-q:a', '0');
  else a.push('-c:a', 'copy');
  a.push('-c:v', 'copy', '-id3v2_version', '3',
    '-metadata', 'title=' + titulo, '-metadata', 'artist=' + AUTOR, '-metadata', 'album_artist=' + AUTOR,
    '-metadata', 'composer=' + AUTOR, '-metadata', 'album=' + ALBUM, '-metadata', 'genre=' + GENERO,
    '-metadata', 'track=' + n + '/' + TOTAL, '-metadata', 'comment=' + NOTA, '-metadata', 'copyright=' + AUTOR,
    '-metadata', 'date=' + ANO, '-metadata:s:v', 'title=Album cover', '-metadata:s:v', 'comment=Cover (front)',
    '-disposition:v:0', 'attached_pic', sai);
  execFileSync('ffmpeg', a, {stdio: ['ignore', 'inherit', 'inherit']});
  return true;
}

function confere(f){
  const sai = path.join(SAI, nomeDe(f));
  if(!fs.existsSync(sai)) return '  ' + nomeDe(f).padEnd(30) + 'NÃO GRAVADA';
  const tx = sonda(sai, 'format=duration:format_tags=title,track,album,artist:stream=codec_name');
  const pega = k=>{ const m = tx.match(new RegExp('^(?:TAG:)?' + k + '=(.*)$', 'm')); return m ? m[1].trim() : ''; };
  const d = +pega('duration'), capa = /codec_name=mjpeg/.test(tx);
  const certo = pega('title') === f[2] && pega('track') === f[0] + '/' + TOTAL && pega('album') === ALBUM && pega('artist') === AUTOR && capa;
  return '  ' + nomeDe(f).padEnd(30) + (Math.floor(d/60) + ':' + String(Math.round(d%60)).padStart(2, '0')).padEnd(6) + (fs.statSync(sai).size/1048576).toFixed(1).padStart(5) + ' MB  ' + pega('track').padEnd(6) + pega('title').padEnd(22) + (certo ? 'ok' : 'METADADOS ERRADOS') + (f[4] && f[4].corte ? ' · sem os primeiros ' + String(f[4].corte).replace('.', ',') + ' s' : '');
}

const args = process.argv.slice(2), soLista = args.includes('--lista'), quais = args.filter(x=>/^\d+$/.test(x)).map(Number);
const lista = FAIXAS.filter(f=>!quais.length || quais.includes(f[0]));
if(!fs.existsSync(CAPA)){ console.log('falta a capa: ' + CAPA); process.exit(1); }
let falhas = 0;
if(!soLista) for(const f of lista){ if(!grava(f)) falhas++; }
console.log(ALBUM + ' · ' + FAIXAS.length + ' faixas na tabela de ' + TOTAL);
let seg = 0;
for(const f of FAIXAS){ const l = confere(f); console.log(l); if(/NÃO GRAVADA|ERRADOS/.test(l)) falhas++; else { const sai = path.join(SAI, nomeDe(f)); seg += +(sonda(sai, 'format=duration').match(/duration=([\d.]+)/) || [0, 0])[1]; } }
console.log('  total: ' + Math.floor(seg/60) + ' min ' + Math.round(seg%60) + ' s');
process.exit(falhas ? 1 : 0);
