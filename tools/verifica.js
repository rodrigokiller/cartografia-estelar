/* Teste de integridade dos dados da Cartografia Estelar.
   Uso: node tools/verifica.js
   Extrai os blocos <script> do index.html, executa os dados e confere as
   armadilhas que já nos morderam antes. Sai com código 1 se achar problema. */
const fs = require('fs'), path = require('path'), vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const html = fs.readFileSync(process.env.VERIFICA_INDEX || path.join(RAIZ, 'index.html'), 'utf8');   /* VERIFICA_INDEX: outro index (r311: provar que o gate pega um bug velho) */

const blocos = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if(!blocos.length){ console.error('nenhum bloco <script> encontrado'); process.exit(1); }
const todo = blocos.join('\n');

/* 0. r299 · A SINTAXE DE TUDO. Até aqui o gate só COMPILAVA a fatia de dados
      entre "const SUN" e "const UNIVERSE_CARD", ou seja 22 por cento do JS:
      um erro de sintaxe no motor, na UI ou no boot passava batido e o gate
      imprimia "Tudo íntegro" com código 0, enquanto a Vercel publicava uma
      tela de loading congelada (provado por experimento na auditoria do r298).
      vm.Script COMPILA sem executar, que é exatamente o que se quer aqui.
      NÃO pega TDZ nem colisão de nome entre blocos (r232, r291): isso continua
      sendo trabalho de sonda. O texturas.js fica de fora de propósito: são
      1,9 MB de base64 e nenhuma lógica. */
const fontes = blocos.map((b, i) => ['index.html · bloco ' + (i + 1), b]);
for(const f of ['en.js', 'dados_en.js', 'ceu6.js', 'mov6.js', 'tle_snapshot.js', 'exo.js', 'abertos.js', 'aneis.js'].concat(fs.existsSync(path.join(__dirname, '..', 'efem')) ? fs.readdirSync(path.join(__dirname, '..', 'efem')).filter(x=>/\.js$/.test(x)).map(x=>'efem/' + x) : [])){   /* r316 · as rotas reais também compilam */
  const p = path.join(RAIZ, f);
  if(fs.existsSync(p)) fontes.push([f, fs.readFileSync(p, 'utf8')]);
}
let sintaxe = 0;
for(const [nome, src] of fontes){
  try{ new vm.Script(src, {filename: nome}); }
  catch(e){
    sintaxe++;
    const ln = (e.stack || '').match(/:(\d+)\n/);
    console.error('x SINTAXE em ' + nome + (ln ? ' (linha ' + ln[1] + ' do bloco)' : '') + ': ' + e.message);
  }
}
if(sintaxe){ console.error('\n' + sintaxe + ' bloco(s) que nem compilam: o app não abriria.'); process.exit(1); }

const ini = todo.indexOf('const SUN = {');
const fim = todo.indexOf('const UNIVERSE_CARD');
if(ini < 0 || fim < 0){ console.error('nao achei o bloco de dados'); process.exit(1); }

const erros = [], avisos = [];
let D;
try {
  D = new Function("const coordOf = () => '';\n" + todo.slice(ini, fim) +
    '\nreturn {ALLBODIES, SYS, STARSYS, GALAXIES};')();
} catch(e){
  console.error('os dados nem executam: ' + e.message); process.exit(1);
}
const {ALLBODIES, SYS, STARSYS, GALAXIES} = D;

/* 1. todo corpo citado num sistema precisa estar registrado com reg() */
for(const [sid, S] of Object.entries(SYS)){
  const cita = [S.star, ...(S.bodies||[]), ...(S.belt||[])].filter(Boolean);
  for(const b of cita){
    if(!ALLBODIES[b.id]) erros.push(`corpo "${b.id}" (${b.name}) está em SYS.${sid} mas faltou o reg()`);
    else if(ALLBODIES[b.id] !== b) erros.push(`corpo "${b.id}" está duplicado: o objeto de SYS.${sid} não é o mesmo registrado`);
  }
  if(S.beltId && !ALLBODIES[S.beltId]) erros.push(`SYS.${sid}.beltId aponta para "${S.beltId}", que não existe`);
  if(S.beltId && (S.bodies||[]).some(b => b.id === S.beltId))
    erros.push(`"${S.beltId}" está em SYS.${sid}.bodies E como beltId: vira objeto duplicado (bug do r28)`);
  if(!S.card) erros.push(`SYS.${sid} sem card`);
  if(!S.hint) avisos.push(`SYS.${sid} sem hint`);
}

/* 2. todo sistema precisa de um marcador, e todo marcador de um sistema */
const marc = new Set(STARSYS.map(m => m.id));
for(const sid of Object.keys(SYS)) if(!marc.has(sid)) erros.push(`SYS.${sid} não tem marcador em STARSYS: fica inalcançável pelo mapa`);
for(const m of STARSYS){
  if(m.nav && !SYS[m.id]) erros.push(`marcador "${m.id}" é navegável mas não existe em SYS`);
  const g = m.gal || 'vialactea';
  if(!GALAXIES.find(x => x.id === g)) erros.push(`marcador "${m.id}" aponta para a galáxia "${g}", que não existe`);
}

/* 3. cada corpo registrado precisa de um sistema válido e de ficha decente */
for(const [id, b] of Object.entries(ALLBODIES)){
  if(!SYS[b._sys]) erros.push(`corpo "${id}" tem _sys "${b._sys}", que não existe`);
  if(b._parent && !ALLBODIES[b._parent]) erros.push(`corpo "${id}" tem _parent "${b._parent}", que não existe`);
  if(!b.name) erros.push(`corpo "${id}" sem nome`);
  if(!b.quick || !b.quick.length) erros.push(`corpo "${id}" sem quick facts`);
  if(!b.facts || !b.facts.length) avisos.push(`corpo "${id}" sem curiosidades`);
  if(b.region && !b.field) erros.push(`região "${id}" sem field: a cena de foco não sabe desenhar o campo`);
  if(b.visual && b.visual.mode === 'star' && !b.region && !(b.quick||[]).some(q => /^RAIO/i.test(q[0])))
    avisos.push(`estrela "${id}" sem RAIO no quick: a comparação de tamanho não acha o diâmetro`);
}

/* 4. as convenções de texto do Rodrigo */
const proibido = /[—]|[\u{1F300}-\u{1FAFF}☀-➿]/u;
for(const [id, b] of Object.entries(ALLBODIES)){
  const textos = [];
  for(const f of (b.facts||[])) textos.push(['facts', f]);
  if(b.fict) textos.push(['fict', b.fict]);
  for(const [onde, t] of textos){
    if(proibido.test(t)) erros.push(`"${id}" tem travessão ou emoji em ${onde}`);
    if(/toque|clique|navega[çc][ãa]o liberada|use o bot[ãa]o/i.test(t))
      erros.push(`"${id}" fala do app em ${onde}: curiosidade é sobre o objeto real`);
  }
}

/* 5. todo id que o código procura precisa existir no HTML (erro silencioso
      clássico: $('#algo') devolve null e a função morre sem avisar) */
const corpoHtml = html.slice(html.indexOf('<body'), html.indexOf('</body>'));
const idsHtml = new Set([...corpoHtml.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
const criados = new Set([...todo.matchAll(/id\s*=\s*['"]([\w-]+)['"]/g)].map(m => m[1]));
const usados = new Map();
for(const m of todo.matchAll(/\$\('#([\w-]+)'\)|getElementById\('([\w-]+)'\)/g)){
  const id = m[1] || m[2];
  usados.set(id, (usados.get(id) || 0) + 1);
}
for(const [id] of usados)
  if(!idsHtml.has(id) && !criados.has(id))
    erros.push(`o código procura #${id}, que não existe no HTML`);

/* 6. seletores de id no CSS que não casam com nada (typo silencioso) */
const css = html.slice(html.indexOf('<style'), html.indexOf('</style>'));
const idsCss = new Set([...css.matchAll(/#([\w-]+)/g)].map(m => m[1]));
for(const id of idsCss)
  if(!idsHtml.has(id) && !criados.has(id) && !/^[0-9a-fA-F]{3,8}$/.test(id))
    avisos.push(`o CSS estiliza #${id}, que não existe no HTML`);

/* 7. r299 · OBJETO CADASTRADO DUAS VEZES. A auditoria do r298 achou a galáxia
      SOMBRERO em GALAXIES duas vezes (dois marcadores no universo, dois
      resultados na busca, fichas conflitantes) e a NEBULOSA DA FORMIGA em
      STARSYS e na chave de SYS, o que deixou um corpo REGISTRADO e sem lugar
      nenhum no mapa. É a mesma classe do bug do r28, e o gate não via. */
for(const [nome, lista] of [['GALAXIES', GALAXIES], ['STARSYS', STARSYS]]){
  const vis = new Map();
  for(const o of lista){
    if(vis.has(o.id)) erros.push(`"${o.id}" aparece DUAS vezes em ${nome}: vira dois objetos com a mesma ficha (bug do r28)`);
    vis.set(o.id, 1);
  }
}
/* corpo registrado que nenhum sistema cita: sobra de duplicata, conta no total,
   entra na busca e não existe em mapa nenhum */
const alcancavel = new Set();
for(const S of Object.values(SYS)){
  for(const b of [S.star, ...(S.bodies||[]), ...(S.belt||[])].filter(Boolean)) alcancavel.add(b.id);
  if(S.beltId) alcancavel.add(S.beltId);
}
/* os HUBS de região (cinturão, Kuiper, Oort e as nebulosas) não são citados em
   SYS.bodies de propósito: o motor os desenha a partir dos parâmetros do
   próprio sistema (beltR, kuiperR) ou do beltId. Contam como alcançáveis, e os
   filhos deles entram pela propagação de moons logo abaixo. */
for(const [id, b] of Object.entries(ALLBODIES)) if(b.region) alcancavel.add(id);
for(let mudou = true; mudou; ){
  mudou = false;
  for(const id of [...alcancavel]){
    const b = ALLBODIES[id]; if(!b) continue;
    for(const m of (b.moons||[])) if(m && m.id && !alcancavel.has(m.id)){ alcancavel.add(m.id); mudou = true; }
  }
}
for(const [id, b] of Object.entries(ALLBODIES))
  if(!alcancavel.has(id)) erros.push(`corpo "${id}" (${b.name}) está registrado mas nenhum sistema o cita: inalcançável no mapa`);

/* 8. r311 · CHAMADA SEM DECLARACAO. O recorte por intervalo do r307 apagou o cadCinco (uma
      linha entre duas funcoes reescritas) e a chamada dentro do markVisited ficou: todo link de
      corpo estourava ReferenceError no boot e o loading ficava preso para sempre, por quatro
      builds, porque nenhuma sonda abria o app num #corpo=. O vm.Script do lint 0 compila isso
      sem reclamar (referencia livre e JS valido). Aqui: todo nome chamado como funcao (nome(
      sem ponto antes) precisa de uma declaracao em algum lugar do JS: function, const/let/var
      (declaradores multiplos inclusive), parametro, arrow, atribuicao ou metodo de objeto.
      Strings, templates e comentarios saem antes; o que sobra de regex com parenteses e
      getters vive na lista RESIDUO. Nome novo aqui = olhar antes de acrescentar. */
{
  const limpo = todo
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(^|[^:\\])\/\/[^\n]*/g, '$1')
    .replace(/`(?:\\[\s\S]|\$\{[^}]*\}|[^`\\])*`/g, '``')
    .replace(/'(?:\\.|[^'\\\n])*'/g, "''")
    .replace(/"(?:\\.|[^"\\\n])*"/g, '""');
  const decl = new Set();
  for(const m of limpo.matchAll(/\bfunction\s+([A-Za-z_$][\w$]*)/g)) decl.add(m[1]);
  for(const m of limpo.matchAll(/\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)/g)) decl.add(m[1]);
  for(const m of limpo.matchAll(/\b([A-Za-z_$][\w$]*)\s*=[^=>]/g)) decl.add(m[1]);             /* atribuicao e declaradores multiplos (let a = 1, b = 2) */
  for(const m of limpo.matchAll(/\b(?:const|let|var)\s*[{\[]([^}\]]*)[}\]]/g)) for(const n of m[1].split(',')){ const k = n.split(':').pop().trim().split('=')[0].trim(); if(/^[A-Za-z_$][\w$]*$/.test(k)) decl.add(k); }
  for(const m of limpo.matchAll(/\bfunction\b[^(]*\(([^)]*)\)/g)) for(const n of m[1].split(',')){ const k = n.trim().split('=')[0].trim().replace(/^\.\.\./, ''); if(/^[A-Za-z_$][\w$]*$/.test(k)) decl.add(k); }
  for(const m of limpo.matchAll(/\(([^()]*)\)\s*=>/g)) for(const n of m[1].split(',')){ const k = n.trim().split('=')[0].trim().replace(/^\.\.\./, ''); if(/^[A-Za-z_$][\w$]*$/.test(k)) decl.add(k); }
  for(const m of limpo.matchAll(/\b([A-Za-z_$][\w$]*)\s*=>/g)) decl.add(m[1]);
  for(const m of limpo.matchAll(/^\s*(?:async\s+)?(?:get\s+|set\s+)?([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*\{/gm)) decl.add(m[1]);   /* metodo de objeto */
  const GLOBAIS = new Set(('parseFloat parseInt isFinite isNaN Number String Boolean Array Object Math Date JSON Promise Set Map WeakMap WeakSet Float32Array Float64Array Uint8Array Uint16Array Uint32Array Int32Array Int16Array Int8Array Uint8ClampedArray ArrayBuffer DataView RegExp Error TypeError RangeError Symbol Proxy Reflect Intl BigInt Function eval requestAnimationFrame cancelAnimationFrame setTimeout clearTimeout setInterval clearInterval fetch alert confirm prompt encodeURIComponent decodeURIComponent encodeURI decodeURI escape unescape atob btoa structuredClone queueMicrotask matchMedia getComputedStyle Image Audio AudioContext webkitAudioContext OfflineAudioContext Blob File FileReader URL URLSearchParams AbortController TextEncoder TextDecoder ResizeObserver IntersectionObserver MutationObserver PointerEvent MouseEvent KeyboardEvent TouchEvent CustomEvent Event DOMParser XMLSerializer Worker WebSocket Notification performance THREE satellite localStorage sessionStorage navigator document window location history screen console crypto createImageBitmap OffscreenCanvas ImageData Path2D DeviceOrientationEvent DeviceMotionEvent getSelection open close focus blur print scroll scrollTo scrollBy postMessage').split(' '));
  const RESIDUO = new Set(['RA', 'playing', 'innerHTML', 'set']);   /* regex /^RA(IO|DIUS)/, o evento 'playing' atras de uma regex com aspas, o setter innerHTML, o store.set */
  const PALAVRA = /^(if|for|while|switch|catch|return|function|typeof|new|else|do|await|async|yield|delete|void|throw|in|of|instanceof|class|super|this)$/;
  const semDecl = new Map();
  for(const m of limpo.matchAll(/(^|[^.\w$])([A-Za-z_$][\w$]*)\s*\(/g)){
    const nm = m[2];
    if(PALAVRA.test(nm) || decl.has(nm) || GLOBAIS.has(nm) || RESIDUO.has(nm)) continue;
    semDecl.set(nm, (semDecl.get(nm) || 0) + 1);
  }
  for(const [nm, c] of semDecl) erros.push(`${nm}() e chamado ${c}x mas nao tem declaracao em lugar nenhum do JS: ReferenceError garantido quando rodar (o cadCinco do r307)`);
}

const n = Object.keys(ALLBODIES).length;
console.log(`${n} corpos · ${Object.keys(SYS).length} sistemas · ${STARSYS.length} marcadores · ${GALAXIES.length} galáxias`);
if(avisos.length){ console.log('\nAVISOS'); for(const a of avisos) console.log('  ~ ' + a); }
/* 9. r330 · AS LUAS PELO JPL E O RESTO DO INGLÊS. A tabela LUAS_EL do index.html é colada de tools/luas_el.js (gerado por
      tools/luas.js): as duas têm que ser a mesma, toda lua da tabela precisa existir no atlas com o dono certo, e os
      marcos em inglês (dados_en.js) vão por ÍNDICE por cima dos marcos em português: um marco a mais ou a menos e a
      linha do tempo daquele corpo fica calada em português, sem erro nenhum */
{ const a = todo.indexOf('/*LUAS_EL:ini*/'), b = todo.indexOf('/*LUAS_EL:fim*/');
  if(a < 0 || b < 0) erros.push('as marcas LUAS_EL sumiram do index.html: tools/luas.js não consegue mais colar a tabela');
  else {
    let T = null; try{ T = new Function(todo.slice(a, b) + '\nreturn LUAS_EL;')(); }catch(e){ erros.push('LUAS_EL não executa: ' + e.message); }
    const arqL = path.join(__dirname, 'luas_el.js');
    if(T && fs.existsSync(arqL)){
      const F = require(arqL);
      if(JSON.stringify(T) !== JSON.stringify(F)) erros.push('LUAS_EL do index.html difere de tools/luas_el.js: rode node tools/luas.js --cola');
      for(const id of Object.keys(T)){
        const m = ALLBODIES[id];
        if(!m) erros.push(`LUAS_EL tem "${id}", que não existe no atlas`);
        else if(m._parent !== T[id].p) erros.push(`LUAS_EL.${id} diz que o dono é "${T[id].p}", e no atlas é "${m._parent}"`);
      }
    }
  }
  const arqE = path.join(RAIZ, 'dados_en.js');
  if(fs.existsSync(arqE)){
    const w = {}; try{ new Function('window', fs.readFileSync(arqE, 'utf8'))(w); }catch(e){ erros.push('dados_en.js não executa: ' + e.message); }
    const DE = w.DADOS_EN || {}, MK = DE.__marcos || {};
    for(const [id, b] of Object.entries(ALLBODIES)){
      if(!(b.marcos && b.marcos.length)) continue;
      if(!MK[id]) erros.push(`os marcos de "${id}" não têm tradução em dados_en.js (__marcos)`);
      else if(MK[id].length !== b.marcos.length) erros.push(`"${id}" tem ${b.marcos.length} marcos em português e ${MK[id].length} em inglês: a linha do tempo ficaria em português`);
      else b.marcos.forEach((m, i)=>{ if(!!m[2] !== !!MK[id][i][1]) erros.push(`o marco ${i + 1} de "${id}" tem fala num idioma só`); });
    }
    for(const id of Object.keys(MK)) if(!ALLBODIES[id]) erros.push(`dados_en.js traduz os marcos de "${id}", que não existe`);
    const mC = todo.match(/const CEU_FICHA = \{/);
    if(mC && DE.__ceu){ const ids = [...todo.slice(todo.indexOf('const CEU_FICHA = {'), todo.indexOf('const CEU_FICHA = {') + 200000).matchAll(/^  ([a-z0-9]+):\{desig:/gm)].map(x=>x[1]);
      for(const id of ids) if(!DE.__ceu[id]) erros.push(`a figura do céu "${id}" não tem ficha em inglês (dados_en.js, __ceu)`); }
  }
}

/* 10. r340 · A TRILHA. Todo arquivo de faixa e toda capa citados no ALBUNS do player existem em disco, nenhum
       álbum está vazio e nenhuma faixa aparece duas vezes. Arquivo ausente não dá erro na tela: o player cai
       calado no ambiente gerado, e ninguém percebe até ouvir. */
{ const a = todo.indexOf('const ALBUNS = ['), b = todo.indexOf('let PLAYLIST = ');
  if(a < 0 || b < a) erros.push('o ALBUNS do player sumiu do index.html');
  else { let AL = null; try{ AL = new Function(todo.slice(a, b) + '\nreturn ALBUNS;')(); }catch(e){ erros.push('ALBUNS não executa: ' + e.message); }
    if(AL){ const vistos = new Set(); let nF = 0;
      for(const al of AL){
        if(!al.faixas || !al.faixas.length) erros.push(`o álbum "${al.id}" não tem faixa`);
        if(!al.capa || !fs.existsSync(path.join(RAIZ, al.capa))) erros.push(`a capa do álbum "${al.id}" não existe: ${al.capa}`);
        for(const f of al.faixas || []){ nF++;
          if(vistos.has(f.file)) erros.push(`a faixa ${f.file} aparece duas vezes no ALBUNS`); vistos.add(f.file);
          if(!fs.existsSync(path.join(RAIZ, f.file))) erros.push(`a faixa "${f.title}" aponta para um arquivo que não existe: ${f.file}`);
          else if(fs.statSync(path.join(RAIZ, f.file)).size < 500000) erros.push(`o arquivo da faixa "${f.title}" tem menos de 500 KB: ${f.file}`);
          if(!f.title || f.title !== f.title.toUpperCase()) erros.push(`a faixa ${f.file} está sem título em maiúsculas`); } }
      console.log(AL.length + ' álbuns · ' + nF + ' faixas no player'); } } }

/* 11. r346 · O CÉU ASSADO. Todo sistema da lista CEUVIZ_TEM tem o arquivo ceuviz/<chave>.js, e cada arquivo traz as
       estrelas que diz (cinco bytes cada). Sem o arquivo o pedido falha calado e o céu de lá volta a ficar quase vazio. */
{ const m = todo.match(/const CEUVIZ_TEM = '([^']+)'/);
  if(!m) erros.push('o CEUVIZ_TEM sumiu do index.html');
  else { let nV = 0;
    for(const k of m[1].split(' ')){ const arq = path.join(RAIZ, 'ceuviz', k + '.js');
      if(!fs.existsSync(arq)){ erros.push('o céu assado de "' + k + '" não existe: ceuviz/' + k + '.js (rode node tools/ceuviz.js ' + k + ')'); continue; }
      const w = {}; try{ new Function('window', fs.readFileSync(arq, 'utf8'))(w); }catch(e){ erros.push('ceuviz/' + k + '.js não executa: ' + e.message); continue; }
      const V = w.CEUVIZ && w.CEUVIZ[k];
      if(!V || !(V.n > 500) || Buffer.from(V.d, 'base64').length !== V.n*5) erros.push('ceuviz/' + k + '.js está truncado ou com a conta errada');
      else if(!V.q || Buffer.from(V.q, 'base64').length !== V.n*5 || (()=>{ const b = Buffer.from(V.q, 'base64'); let s = 0; for(let i = 0; i < V.n; i++) if(!b.readUIntBE(i*5 + 2, 3)) s++; return Buffer.from(V.g || '', 'base64').length !== s*8; })()) erros.push('ceuviz/' + k + '.js não diz quem é cada estrela (rode node tools/ceuviz.js ' + k + ')');   /* r350 */
      else nV++; }
    console.log(nV + ' céus de outros sóis assados do Gaia'); } }

/* 12. r350 · AS GALÁXIAS E OS NOMES DAS ESTRELAS. Os dois arquivos baixados sob demanda existem, com a conta certa: o pedido que
       falha é calado (o céu depois de Andrômeda volta a ficar vazio, e a estrela fica sem nome). */
{ const w = {}; for(const f of ['galax.js', 'nomes6.js']){ try{ new Function('window', fs.readFileSync(path.join(RAIZ, f), 'utf8'))(w); }catch(e){ erros.push(f + ' não existe ou não executa (rode node tools/' + f + ')'); } }
  if(w.GALAX && (!(w.GALAX.n > 3000) || Buffer.from(w.GALAX.d, 'base64').length !== w.GALAX.n*7)) erros.push('galax.js está truncado ou com a conta errada');
  if(w.NOMES6 && !(w.NOMES6.split('\n').length > 10000 && /^32349,48915,/m.test(w.NOMES6))) erros.push('nomes6.js está truncado');
  if(w.GALAX && w.NOMES6) console.log(w.GALAX.n + ' galáxias de verdade em volta · ' + w.NOMES6.split('\n').length + ' estrelas com nome ou número'); }

/* 13. r351 · O CÉU PROFUNDO. Os aglomerados globulares têm a linha inteira e sem repetição; cada galáxia famosa tem desenho, não
       repete as do atlas e tem a ficha em inglês; e cada nebulosa desenhada no mapa é um sistema do atlas. Sem o desenho o ENTRAR
       voa até um ponto vazio, e sem a ficha o /en mostra a de português: os dois falham calados. */
{ const pega = (ini, fim)=>{ const i = todo.indexOf(ini); if(i < 0){ erros.push('sumiu do index.html: ' + ini); return ''; } return todo.slice(i + ini.length - 1, todo.indexOf(fim, i) + fim.length - 1); };
  let FAMA = [], GLOB = [], FAT = {};
  try{ FAMA = new Function('return ' + pega('const GAL_FAMA = [', '\n];'))(); GLOB = new Function('return ' + pega('const AGLOB = [', '];'))(); FAT = new Function('return ' + pega('const GLOB_FATOS = {', '\n};'))(); }catch(e){ erros.push('as tabelas do céu profundo não executam: ' + e.message); }
  const w = {}; try{ new Function('window', fs.readFileSync(path.join(RAIZ, 'dados_en.js'), 'utf8'))(w); }catch(e){}
  const DE = w.DADOS_EN || {}, desenho = pega('const PROF_GAL = {', '\n};'), neb = pega('const NEB_CEU = {', '\n};'), ids = new Set();
  for(const g of GLOB){ if(g.length !== 12 || ids.has(g[0]) || !(g[5] > 3000 && g[7] > 0 && g[8] > 0)) erros.push('aglomerado globular com a linha errada ou repetida: ' + g[0]); ids.add(g[0]); }
  if(GLOB.length < 150) erros.push('o AGLOB tem só ' + GLOB.length + ' aglomerados (rode node tools/globulares.js)');
  for(const k of Object.keys(FAT)){ if(!ids.has(k)) erros.push('GLOB_FATOS fala de um aglomerado que não está no AGLOB: ' + k); if(!(DE.__glob && DE.__glob[k])) erros.push('o aglomerado ' + k + ' não tem a ficha em inglês (dados_en.js, __glob)'); }
  const fam = new Set(); for(const g of FAMA){ if(fam.has(g.id) || GALAXIES.some(x=>x.id === g.id)) erros.push('galáxia famosa repetida: ' + g.id); fam.add(g.id);
    if(!g.regiao && !new RegExp('(^|[\\s,{])' + g.id + '\\s*[:(]').test(desenho)) erros.push('a galáxia ' + g.id + ' não tem desenho no PROF_GAL'); if(!(DE.__gal && DE.__gal[g.id])) erros.push('a galáxia ' + g.id + ' não tem a ficha em inglês (dados_en.js, __gal)'); }
  const nebs = [...neb.matchAll(/\n  ([a-z0-9]+):\{R:/g)].map(m=>m[1]); for(const k of nebs) if(!SYS[k]) erros.push('a nebulosa "' + k + '" tem desenho no mapa e não é sistema do atlas');
  if(nebs.length < 15) erros.push('o NEB_CEU tem só ' + nebs.length + ' desenhos');
  console.log(GLOB.length + ' aglomerados globulares · ' + FAMA.length + ' galáxias e regiões famosas · ' + nebs.length + ' nebulosas no tamanho real'); }

/* 14. r352 · O CÉU PROFUNDO DE PERTO. Cada resto de supernova tem desenho, cada aglomerado aberto tem a lista de estrelas no abertos.js
       com a conta de bytes certa, todos têm a ficha e o nome em inglês, e cada parada da rota do tour aponta para algo que existe. */
{ const bloco = (ini, fim)=>{ const i = todo.indexOf(ini); if(i < 0){ erros.push('sumiu do index.html: ' + ini); return '[]'; } return todo.slice(i + ini.length - 1, todo.indexOf(fim, i) + fim.length - 1); };
  let P = [], R = []; try{ P = new Function('return ' + bloco('const CEU_PERTO = [', '\n];'))(); R = new Function('return ' + bloco('const ROTA_FUNDO = [', '\n];'))(); }catch(e){ erros.push('as tabelas do céu profundo de perto não executam: ' + e.message); }
  const w = {}; for(const f of ['dados_en.js', 'en.js', 'abertos.js']){ try{ new Function('window', fs.readFileSync(path.join(RAIZ, f), 'utf8'))(w); }catch(e){ erros.push(f + ' não executa: ' + e.message); } }
  const des = bloco('const PROF_RESTO = {', '\n};'), A = w.ABERTOS || {}, EG = (w.DADOS_EN || {}).__gal || {}, UI = (w.I18N_EN || {}).ui || {}, fama = bloco('const GAL_FAMA = [', '\n];'); let nE = 0;
  for(const o of P){ if(!EG[o.id]) erros.push('sem ficha em inglês: ' + o.id);
    if(o.tipo === 'resto' ? !new RegExp('\\n  ' + o.id + '\\(').test(des) : !A[o.id]) erros.push('sem ' + (o.tipo === 'resto' ? 'desenho no PROF_RESTO' : 'estrelas no abertos.js (rode node tools/abertos.js)') + ': ' + o.id); }
  for(const k in A){ nE += A[k].n; if(!(A[k].n > 100) || Buffer.from(A[k].d, 'base64').length !== A[k].n*8) erros.push('abertos.js está truncado ou com a conta errada: ' + k); }
  for(const p of R){ const s = p.fundo; if(!(SYS[s] || P.some(o=>o.id === s) || GALAXIES.some(g=>g.id === s) || fama.includes("{id:'" + s + "'") || (s.slice(0, 3) === 'gl_' && todo.includes('["' + s.slice(3) + '",')) )) erros.push('a rota do céu profundo para num lugar que não existe: ' + s); if(!UI[p.texto]) erros.push('a fala da parada "' + s + '" não tem inglês'); }
  console.log(P.length + ' restos de supernova e aglomerados abertos · ' + nE + ' estrelas do Gaia neles · ' + R.length + ' paradas na rota do céu profundo'); }

/* 15. r354 e r355 · AS GALÁXIAS SATÉLITES (SATG, da Via Láctea; SATM, de Andrômeda). Cada linha inteira e sem repetição, cada história e cada corrente com a ficha em inglês, e o
       traçado de cada corrente em trios. Tabela colada por ferramenta que sai pela metade não dá erro nenhum no app: só some gente. */
{ const bloco = (ini, fim)=>{ const i = todo.indexOf(ini); if(i < 0){ erros.push('sumiu do index.html: ' + ini); return '[]'; } return todo.slice(i + ini.length - 1, todo.indexOf(fim, i) + fim.length - 1); };
  let S = [], M = [], H = {}, T = {}, C = []; try{ S = new Function('return ' + bloco('const SATG = [', '\n];'))(); M = new Function('return ' + bloco('const SATM = [', '\n];'))(); T = new Function('return ' + bloco('const CORR_TRILHA = {', '\n};'))(); H = new Function('return ' + bloco('const SATG_FATOS = {', '\n};'))(); C = new Function('return ' + bloco('const CORRENTES = [', '\n];'))(); }catch(e){ erros.push('as tabelas das galáxias satélites não executam: ' + e.message); }
  const w = {}; for(const f of ['dados_en.js', 'en.js']){ try{ new Function('window', fs.readFileSync(path.join(RAIZ, f), 'utf8'))(w); }catch(e){} } const DE = w.DADOS_EN || {}, NG = (w.I18N_EN || {}).gal || {}, ids = new Set();
  for(const g of S.concat(M)){ if(g.length !== 16 || ids.has(g[0]) || !g[1] || !g[2] || g.slice(3).some(v=>typeof v !== 'number' || !isFinite(v)) || !(g[5] > 50000 && g[6] > 0)) erros.push('galáxia satélite com a linha errada ou repetida: ' + g[0]); ids.add(g[0]); }
  if(S.length < 60) erros.push('o SATG tem só ' + S.length + ' galáxias (rode node tools/satelites_vl.js)');
  if(M.length < 40 || M.some(g=>!(g[5] > 1.5e6 && g[5] < 4.5e6))) erros.push('o SATM tem ' + M.length + ' galáxias, ou uma fora da vizinhança de Andrômeda (rode node tools/satelites_vl.js)');
  { const X = {}; try{ new Function('window', fs.readFileSync(path.join(RAIZ, 'galax.js'), 'utf8'))(X); }catch(e){} const no = new Set(String((X.GALAX || {}).m || '').split(',')); if(no.size < 100) erros.push('a lista de nomes do galax.js não foi lida'); for(const n of ['M32', 'N221', 'M110', 'N205', 'N147', 'N185', 'IC10', 'I10', 'SCULPTOR', 'FORNAX', 'DRACO']) if(no.has(n)) erros.push('a satélite ' + n + ' também está no fundo de galáxias (rode node tools/galax.js)'); }
  for(const k of Object.keys(H)){ if(!ids.has(k)) erros.push('SATG_FATOS fala de uma galáxia que não está nas tabelas: ' + k); const e = DE.__satg && DE.__satg[k]; if(!e || e.facts.length !== H[k].facts.length || !!e.sec !== !!H[k].sec) erros.push('a satélite ' + k + ' não tem a história inteira em inglês (dados_en.js, __satg)'); }
  for(const c of C){ const p = T[c.trilha]; if(!p || p.length % 3 || p.length < 60) erros.push('a corrente ' + c.id + ' está sem traçado'); if(!(DE.__gal && DE.__gal[c.id]) || !NG[c.id]) erros.push('a corrente ' + c.id + ' não tem ficha ou nome em inglês'); }
  console.log(S.length + ' galáxias satélites da Via Láctea e ' + M.length + ' de Andrômeda · ' + Object.keys(H).length + ' com história · ' + C.length + ' correntes de estrelas'); }

/* 16. r355 e r359 · OS MOMENTOS e as FOTOS de dentro das naves. A nave existe, a hora cai dentro da viagem dela, a foto está no disco e tudo o que
       aparece na tela tem inglês */
{ const bloco = ini=>{ const i = todo.indexOf(ini); return i < 0 ? '[]' : todo.slice(i + ini.length - 1, todo.indexOf('\n];', i) + 2); }; let M = [], F = [];
  try{ M = new Function('return ' + bloco('const MOMENTOS = ['))(); F = new Function('return ' + bloco('const FOTOS = ['))(); }catch(e){ erros.push('os momentos não executam: ' + e.message); }
  const w = {}; try{ new Function('window', fs.readFileSync(path.join(RAIZ, 'en.js'), 'utf8'))(w); }catch(e){} const UI = (w.I18N_EN || {}).ui || {}, ids = new Set();
  if(M.length < 11) erros.push('sumiram momentos: só há ' + M.length); if(F.length < 5) erros.push('sumiram fotos famosas: só há ' + F.length);
  for(const m of M){ const b = ALLBODIES[m.corpo]; if(!b) erros.push('o momento ' + m.id + ' abre uma nave que não existe: ' + m.corpo); if(ids.has(m.id)) erros.push('momento repetido: ' + m.id); ids.add(m.id);
    if(!m.lapso && !((m.pouso || m.sobe > 0) ? m.antes > 0 && m.x > 0 && m.modulo : m.de < m.ate && m.x > 0)) erros.push('o momento ' + m.id + ' está sem hora ou sem passo'); for(const c of [m.nome, m.sub, m.tx]) if(!UI[c] && !/^\d{1,2} [A-Z]{3} \d{4} · /.test(c)) erros.push('o momento ' + m.id + ' tem texto sem inglês: ' + String(c).slice(0, 50)); }
  for(const f of F){ if(!ALLBODIES[f.corpo] || !fs.existsSync(path.join(RAIZ, f.img))) erros.push('a foto ' + f.id + ' está sem nave ou sem arquivo'); for(const c of [f.nome, f.sub, f.tx]) if(!UI[c] && !/^\d{1,2} [A-Z]{3} \d{4} · /.test(c)) erros.push('a foto ' + f.id + ' tem texto sem inglês: ' + String(c).slice(0, 50)); }
  console.log(M.length + ' momentos e ' + F.length + ' fotos famosas vistos de dentro'); }

/* 17. r356 · O RELÓGIO DA GALÁXIA. Cada movimento medido é de uma anã ou de um aglomerado que existe, com quatro números que fazem sentido;
       as órbitas publicadas que a sonda 92 usa são as dos mesmos aglomerados; e cada marco e cada futuro tem inglês */
{ const pega = (ini, fim)=>{ const i = todo.indexOf(ini); return i < 0 ? '' : todo.slice(i + ini.length - 1, todo.indexOf(fim, i) + fim.length - 1); }; let V = {}, G = [], A = [], REF = {};
  try{ V = new Function('return ' + pega('const RG_VEL = {', '\n};'))(); G = new Function('return ' + pega('const AGLOB = [', '];'))(); A = new Function('return ' + pega('const SATG = [', '\n];'))(); REF = JSON.parse(fs.readFileSync(path.join(__dirname, 'regr', 'glob_ref.json'), 'utf8')); }catch(e){ erros.push('o relógio da galáxia não executa: ' + e.message); }
  const ids = new Set(A.map(g=>'an_' + g[0]).concat(G.map(g=>'gl_' + g[0]))), ks = Object.keys(V); if(ks.length < 210) erros.push('RG_VEL tem só ' + ks.length + ' movimentos (rode node tools/relogio.js)');
  for(const k of ks){ if(!ids.has(k)) erros.push('RG_VEL fala de quem não está no mapa: ' + k); const q = V[k]; if(q.length !== 3 || !q.every(Number.isFinite) || Math.hypot(q[0], q[1]) > 30 || Math.abs(q[2]) > 600) erros.push('movimento sem sentido em RG_VEL: ' + k + ' ' + q); }
  for(const k of Object.keys(REF)) if(!V['gl_' + k]) erros.push('glob_ref.json tem um aglomerado sem movimento: ' + k);
  const w = {}; try{ new Function('window', fs.readFileSync(path.join(RAIZ, 'en.js'), 'utf8'))(w); }catch(e){} const UI = (w.I18N_EN || {}).ui || {}, i = todo.indexOf('function rgMarcos('), f = todo.slice(i, todo.indexOf('\n}', i)) + todo.slice(todo.indexOf('function rgFuturo('), todo.indexOf('\n', todo.indexOf("R.mi = R.marcos.reduce("))), T = [...f.matchAll(/'((?:[^'\\]|\\.)*)'/g)].filter(m=>m[1].length >= 12).map(m=>m[1].replace(/\\'/g, "'"));
  if(i < 0 || T.length < 20) erros.push('não achei os marcos do relógio da galáxia (' + T.length + ')'); for(const c of T) if(!UI[c]) erros.push('marco do relógio da galáxia sem inglês: ' + c.slice(0, 60));
  console.log(ks.length + ' anãs e aglomerados com o movimento medido no relógio da galáxia · ' + T.length + ' textos dos marcos'); }

/* 18. r357 · O CÉU ATRAVÉS DOS MILÊNIOS. O mov6.js tem três números para cada estrela do ceu6.js, quase todas com movimento medido; as que
       acendem são estrelas que hoje não se veem; e os dez marcos têm título e texto nos dois idiomas */
{ const w = {}; try{ for(const f of ['ceu6.js', 'mov6.js', 'en.js']) new Function('window', fs.readFileSync(path.join(RAIZ, f), 'utf8'))(w); }catch(e){ erros.push('o céu dos milênios não executa: ' + e.message); }
  const C = w.CEU6 || [], b = Buffer.from(w.MOV6 || '', 'base64'), I = new Int16Array(new Uint8Array(b).buffer.slice(0, b.length - b.length % 2)), X = w.MOV6_X || []; let n = 0; if(b.length !== C.length*6) erros.push('mov6.js tem ' + b.length + ' bytes e o ceu6.js pede ' + C.length*6 + ' (rode node tools/milenios.js)');
  for(let i = 0; i < I.length; i += 3){ if(I[i] || I[i+1] || I[i+2]) n++; if(Math.abs(I[i+2]/20) > 400) erros.push('velocidade sem sentido no mov6.js, estrela ' + i/3); } if(n < C.length*0.995) erros.push('só ' + n + ' estrelas com movimento no mov6.js');
  const hj = new Set(C.map(c=>c[4])); for(const q of X) if(q.length !== 9 || !q.every(Number.isFinite) || q[2] < 5.9 || q[5] <= 0 || hj.has(q[4])) erros.push('linha estranha no MOV6_X: ' + q);
  const UI = (w.I18N_EN || {}).ui || {}, i = todo.indexOf('function milMarcosMonta('), f = todo.slice(i, todo.indexOf('\n}', i)), T = [...f.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(m=>m[1]).filter(x=>x.length >= 12); if(i < 0 || T.length < 19) erros.push('não achei os marcos dos milênios (' + T.length + ')'); for(const c of T) if(!UI[c]) erros.push('marco dos milênios sem inglês: ' + c.slice(0, 60));
  console.log(n + ' estrelas com o movimento medido nos milênios, ' + X.length + ' que vão acender · ' + T.length + ' textos dos marcos'); }

/* 19. r358 · A VIDA DO SOL. A tabela SOL_VIDA (tools/sol.js) só anda para a frente, com brilho, tamanho e massa que fazem sentido, as três
       órbitas só na subida; e os catorze marcos têm título e texto nos dois idiomas */
{ const i = todo.indexOf('/*SOLV:ini*/'), j = todo.indexOf('/*SOLV:fim*/'); let T = null; try{ T = new Function(todo.slice(i, j) + '; return {V:SOL_VIDA, E:SOL_ENGOLE, t:SOL_TOPO, a:SOL_AGB};')(); }catch(e){ erros.push('a vida do Sol não executa: ' + e.message); }
  if(T){ if(T.V.length < 380 || T.E.length !== 3) erros.push('SOL_VIDA incompleta (rode node tools/sol.js --cola)'); T.V.forEach((v, k)=>{ const a = T.V[k-1], orb = v.length === 7; if((v.length !== 4 && !orb) || !v.every(Number.isFinite) || v[1] <= 0 || v[2] <= 0 || v[3] < 0.5 || v[3] > 1 || (a && (v[0] < a[0] || v[3] > a[3] + 1e-4)) || orb !== (k >= 136 && k < 264)) erros.push('linha ' + k + ' da SOL_VIDA: ' + v); }); if(!(T.E[0] < T.E[1] && T.E[1] < T.E[2] && T.E[2] < T.t && T.t < T.a)) erros.push('a ordem dos fatos da vida do Sol'); }
  const w = {}; try{ new Function('window', fs.readFileSync(path.join(RAIZ, 'en.js'), 'utf8'))(w); }catch(e){} const UI = (w.I18N_EN || {}).ui || {}, p = todo.indexOf('function vsMarcos('), f = todo.slice(p, todo.indexOf('\n}', p)), X = [...f.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(m=>m[1]).filter(x=>x.length >= 6); if(p < 0 || X.length < 26) erros.push('não achei os marcos da vida do Sol (' + X.length + ')'); for(const c of X) if(!UI[c]) erros.push('marco da vida do Sol sem inglês: ' + c.slice(0, 60));
  console.log((T ? T.V.length : 0) + ' instantes na vida do Sol · ' + X.length + ' textos dos marcos'); }

/* 20. r360 · A TERRA ATRAVÉS DAS ERAS. O eras.js (tools/eras.js) tem um quadro para cada tempo, a imagem e os giros do tamanho certo, e cada
       marco e cada nome de lugar tem inglês */
{ const X = {}; try{ new Function('window', fs.readFileSync(path.join(RAIZ, 'eras.js'), 'utf8'))(X); }catch(e){ erros.push('o eras.js não executa: ' + e.message); } const Z = X.ERAS || {t:[], img:'', q:'', placas:'', gat:[]};
  if(Z.t.length < 150 || Z.t.some((a, i)=>i && a <= Z.t[i-1]) || Z.t[0] !== -250 || Z.t[Z.t.length - 1] !== 750) erros.push('os tempos do eras.js (rode node tools/eras.js)'); if(Buffer.from(Z.q, 'base64').length !== Z.np*101*3*2) erros.push('os giros do eras.js têm o tamanho errado'); { const r = Buffer.from(Z.placas, 'base64'); let n = 0; for(let i = 0; i < r.length; i += 2){ n += r[i]; if(r[i+1] > Z.np) erros.push('placa fora da lista no eras.js'); } if(n !== 360*180) erros.push('o mapa de placas do eras.js tem ' + n + ' pontos'); } if(Buffer.from(Z.img.slice(0, 16), 'base64').toString('latin1').slice(0, 4) !== 'RIFF' || Z.gat.length !== 271) erros.push('a imagem ou a temperatura do eras.js');
  const w = {}; try{ new Function('window', fs.readFileSync(path.join(RAIZ, 'en.js'), 'utf8'))(w); }catch(e){} const UI = (w.I18N_EN || {}).ui || {}, p = todo.indexOf('const ERA_MARCOS = ['), q = todo.indexOf('\n  [\'ÁFRICA\'', p), X2 = p < 0 ? [] : [...todo.slice(p, todo.indexOf('];', q)).matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(m=>m[1]).filter(x=>x.length > 2 && !/^(EUROPA|HOJE)$/.test(x)); if(X2.length < 50) erros.push('não achei os marcos das eras (' + X2.length + ')'); for(const c of X2) if(!UI[c]) erros.push('marco das eras sem inglês: ' + c.slice(0, 60));
  console.log(Z.t.length + ' mapas da Terra antiga e futura · ' + (Z.np || 0) + ' placas · ' + X2.length + ' textos'); }

/* 21. r368 · A VERSÃO. O versao.txt (o que uma aba antiga consulta para saber se ficou para trás) diz o mesmo build do index.html: diferente,
       toda visita por link recarregaria a página */
{ const b = (todo.match(/const BUILD = '(r\d+)'/) || [])[1], v = fs.existsSync(path.join(RAIZ, 'versao.txt')) ? fs.readFileSync(path.join(RAIZ, 'versao.txt'), 'utf8').trim() : ''; if(b !== v) erros.push('versao.txt diz ' + (v || 'nada') + ' e o index.html diz ' + b); }

/* 22. r368 · AS PÁGINAS LEVES. Toda cidade para a qual o COMPARTILHAR do eclipse manda o link tem página e figura em /eclipse/ (node
       tools/paginas.js), e está no sitemap; e todo vídeo da /vitrine/ existe, com a figura de espera */
{ const pega = (ini, fim)=>{ const i = todo.indexOf(ini); return todo.slice(i, todo.indexOf(fim, i) + fim.length); }; let L = [], ok = ()=>false, slug = x=>x;
  try{ const o = new Function(pega('const LOCAL_CIDADES', '];') + pega('const ECC_FUSO', '};') + pega('function eccFuso(c)', '\n') + pega('const eccPagina', '\n') + 'return {L:LOCAL_CIDADES, ok:eccPagina};')(); L = o.L; ok = o.ok; slug = x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }catch(e){ erros.push('as cidades do eclipse não executam: ' + e.message); }
  const mapa = fs.readFileSync(path.join(RAIZ, 'sitemap.xml'), 'utf8'), C = L.filter(c=>!/^Polo |^Equador/.test(c[0]) && ok(c)); if(C.length < 80) erros.push('só ' + C.length + ' cidades com página do eclipse');
  for(const c of C){ const s = slug(c[0]); if(!fs.existsSync(path.join(RAIZ, 'eclipse', s, 'index.html')) || !fs.existsSync(path.join(RAIZ, 'eclipse', 'img', s + '.jpg'))) erros.push('a cidade ' + c[0] + ' não tem página do eclipse (rode node tools/paginas.js)'); if(!mapa.includes('/eclipse/' + s + '/<')) erros.push('a página do eclipse de ' + c[0] + ' não está no sitemap.xml'); }
  const V = fs.existsSync(path.join(RAIZ, 'vitrine', 'index.html')) ? fs.readFileSync(path.join(RAIZ, 'vitrine', 'index.html'), 'utf8') : '', v = [...new Set([...V.matchAll(/\/vitrine\/(v\/[\w.-]+|capa\.jpg)/g)].map(m=>m[1]).concat([...V.matchAll(/data-(?:largo|alto)="([\w-]+)"/g)].flatMap(m=>['v/' + m[1] + '.mp4', 'v/' + m[1] + '.jpg'])))];
  for(const q of v) if(!fs.existsSync(path.join(RAIZ, 'vitrine', q))) erros.push('a vitrine pede um arquivo que não existe: ' + q); if(V && /[\u2013\u2014]/.test(V)) erros.push('travessão na vitrine');
  for(const s of C.slice(0, 3).map(c=>slug(c[0]))) if(/[\u2013\u2014]/.test(fs.readFileSync(path.join(RAIZ, 'eclipse', s, 'index.html'), 'utf8'))) erros.push('travessão na página do eclipse de ' + s);
  console.log(C.length + ' cidades com página do eclipse · ' + v.length + ' arquivos na vitrine'); }

if(erros.length){ console.log('\nERROS'); for(const e of erros) console.log('  x ' + e); console.log(`\n${erros.length} problema(s).`); process.exit(1); }
console.log('\nTudo íntegro.');
