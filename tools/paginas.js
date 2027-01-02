/* AS PÁGINAS DO ECLIPSE (r368): node tools/paginas.js
   Abre o app, pede a ele a conta do eclipse de 6 FEV 2027 em cada cidade (a mesma do ◐ NA SUA CIDADE) e escreve
     eclipse/index.html            a entrada: a tabela de todas as cidades, o mapa e as perguntas
     eclipse/<cidade>/index.html   uma por cidade, com os horários, o desenho e a figura da prévia do WhatsApp
     eclipse/img/<cidade>.jpg      a figura da prévia (1200 x 630), eclipse/img/capa.jpg e mapa.jpg
     sitemap.xml                   com todas
   São páginas leves, sem WebGL: abrem em qualquer celular e dentro do navegador do Instagram. O texto é daqui; os números
   são do app: mudou a conta lá, rodar de novo. O estilo e o pouco de JavaScript moram em eclipse/pagina.css e pagina.js.
   O tools/verifica.js confere que toda cidade para a qual o app manda o link tem a página. */
const fs = require('fs'), path = require('path'), N = require('./navegador'), R = N.RAIZ, DIR = path.join(R, 'eclipse'), SITE = 'https://www.universatlas.com';
const UF = {SP:'São Paulo,Campinas,Santos,São José dos Campos,Ribeirão Preto,Sorocaba,Bauru,Presidente Prudente,São José do Rio Preto', RJ:'Rio de Janeiro,Niterói,Petrópolis,Campos dos Goytacazes,Cabo Frio', DF:'Brasília', BA:'Salvador,Feira de Santana,Ilhéus,Vitória da Conquista,Porto Seguro',
  CE:'Fortaleza,Juazeiro do Norte,Sobral', MG:'Belo Horizonte,Uberlândia,Juiz de Fora,Montes Claros,Ouro Preto', AM:'Manaus', PR:'Curitiba,Londrina,Maringá,Foz do Iguaçu,Ponta Grossa', PE:'Recife,Petrolina,Ilha de Fernando de Noronha',
  RS:'Porto Alegre,Caxias do Sul,Santa Maria,Pelotas,Rio Grande,Bagé,Uruguaiana,Passo Fundo,Santa Vitória do Palmar,Chuí', PA:'Belém,Santarém,Marabá', GO:'Goiânia,Anápolis', SC:'Florianópolis,Joinville,Blumenau,Chapecó,Criciúma', RN:'Natal,Mossoró', MS:'Campo Grande,Dourados',
  MT:'Cuiabá,Rondonópolis,Sinop', RO:'Porto Velho', RR:'Boa Vista', AP:'Macapá', AC:'Rio Branco', PI:'Teresina', MA:'São Luís,Imperatriz', PB:'João Pessoa,Campina Grande', AL:'Maceió', SE:'Aracaju', ES:'Vitória', TO:'Palmas',
  Uruguai:'Montevidéu,Punta del Este', Argentina:'Buenos Aires,Mar del Plata,Rosário,Córdoba,Ushuaia'};
const ufDe = n=>{ for(const k in UF) if(UF[k].split(',').includes(n)) return k; return ''; };
const esc = s=>String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
/* "no Rio de Janeiro", "em São Paulo", "na Ilha de..." */
const NO = {'Rio de Janeiro':'no Rio de Janeiro', 'Recife':'no Recife', 'Chuí':'no Chuí', 'Ilha de Fernando de Noronha':'em Fernando de Noronha'}, em = n=>NO[n] || 'em ' + n, curto = n=>n.replace('Ilha de ', '');
const RUMO = az=>['o norte', 'o nordeste', 'o leste', 'o sudeste', 'o sul', 'o sudoeste', 'o oeste', 'o noroeste'][Math.round(az/45) % 8];
const virg = (x, n)=>x.toFixed(n || 0).replace('.', ',');
const durTx = ms=>{ const s = Math.round(ms/5000)*5, m = Math.floor(s/60), r = s % 60; return (m ? m + (m > 1 ? ' minutos' : ' minuto') : '') + (m && r ? ' e ' : '') + (r ? r + ' segundos' : ''); };

/* roda DENTRO do app */
function noApp(){
  const r = [], I = [], guarda = {i:ECC.i, lat:ECC.lat, lon:ECC.lon, fz:ECC.fz};
  eccLista().forEach(c=>{ const z = eccFuso(c); if(!eccPagina(c)) return; const e = eccAcha(c[1], c[2], ECC_2027); if(!e) return; ECC.fz = z; const P = [], k = 24;
    for(let j = 0; j <= k; j++){ const C = localCalc(e.ini + (e.fim - e.ini)*j/k, c[1], c[2]), q = 1/(C.sol.ang/2); let da = C.lua.az - C.sol.az; while(da > Math.PI) da -= 2*Math.PI; while(da < -Math.PI) da += 2*Math.PI;
      P.push([+(da*Math.cos(C.sol.alt)*q).toFixed(3), +(-(C.lua.alt - C.sol.alt)*q).toFixed(3), +agObscura(C.sol.ang/2, C.lua.ang/2, C.lua.sepSL).toFixed(3), eccHora(e.ini + (e.fim - e.ini)*j/k)]); }
    const M = localCalc(e.max, c[1], c[2]), q = 1/(M.sol.ang/2); let da = M.lua.az - M.sol.az; while(da > Math.PI) da -= 2*Math.PI; while(da < -Math.PI) da += 2*Math.PI;
    /* o próximo que se vê dali, com mais de 2 por cento do Sol */
    let prox = null; for(let a = 0; a < 9 && !prox; a++){ const i0 = e.fim + 86400000 + a*365*86400000, x = agEclipses(i0, i0 + 365*86400000, c[1], c[2]).find(y=>y.solar && y.cob > 0.02); if(x){ const y = eccAfina(Object.assign({}, x), c[1], c[2]); prox = {ms:y.max, cob:y.cob, cl:y.cl, dur:y.dur, h:eccHora(y.max)}; } }
    r.push({n:c[0], s:eccSlug(c[0]), lat:c[1], lon:c[2], z, p:eccPct(e.cob), cl:e.cl, dur:e.dur, ini:eccHora(e.ini), max:eccHora(e.max), fim:eccHora(e.fim), ms:[e.ini, e.max, e.fim], f:(e.max - e.ini)/(e.fim - e.ini), alt:M.sol.alt*180/Math.PI, az:((M.sol.az*180/Math.PI) % 360 + 360) % 360, P, m:[+(da*Math.cos(M.sol.alt)*q).toFixed(3), +(-(M.lua.alt - M.sol.alt)*q).toFixed(3)], rl:+(M.lua.ang/2*q).toFixed(4), prox}); });
  Object.assign(ECC, guarda); return JSON.stringify(r);
}
function figura(c, capa){   /* a prévia, desenhada pelo mesmo eccSol do app */
  const W = 1200, H = 630, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'), mono = "'Share Tech Mono', monospace", ch = "'Chakra Petch', sans-serif"; g.fillStyle = '#05070c'; g.fillRect(0, 0, W, H);
  eccSol(g, 318, 315, 208, localCalc(c.ms[1], c.lat, c.lon), '#05070c'); g.textAlign = 'left'; const x = 610; g.fillStyle = '#7dc4ff'; g.font = '400 27px ' + mono; g.fillText('ECLIPSE DO SOL · SÁBADO, 6 FEV 2027', x, 118, 550);
  if(capa){ g.fillStyle = '#ffffff'; g.font = '700 76px ' + ch; g.fillText('O Sol vai virar', x, 236, 550); g.fillText('um anel no', x, 318, 550); g.fillText('Carnaval', x, 400, 550); g.fillStyle = '#ffb454'; g.font = '400 30px ' + mono; g.fillText('A hora e quanto some na sua cidade', x, 468, 550); }
  else { g.fillStyle = '#ffffff'; let t1 = 84; g.font = '700 ' + t1 + 'px ' + ch; while(g.measureText(c.nome).width > 550 && t1 > 34){ t1 -= 2; g.font = '700 ' + t1 + 'px ' + ch; } g.fillText(c.nome, x, 218); g.font = '400 176px ' + mono; g.fillText(c.p + '%', x - 6, 388); g.fillStyle = '#ffb454'; g.font = '400 32px ' + mono; g.fillText(c.dur > 0 ? 'do Sol some, e sobra um anel' : 'do Sol vai sumir, às ' + c.max, x, 446, 550); if(c.dur > 0) g.fillText('às ' + c.max, x, 490); }
  g.fillStyle = 'rgba(125,196,255,.35)'; g.fillRect(x, 528, 550, 1.5); g.font = '300 26px ' + ch; g.fillStyle = '#7dc4ff'; g.fillText('UNIVERS', x, 572); const w = g.measureText('UNIVERS').width; g.fillStyle = '#ffffff'; g.font = '700 26px ' + ch; g.fillText('ATLAS', x + w + 2, 572); return cv.toDataURL('image/jpeg', 0.84);
}

async function mapaFaixa(cids){   /* o mapa do app (emapaDesenha), enquadrado na América do Sul, com a hora de Brasília e as cidades */
  emapaAbre(ECC_2027, -33.69, -53.45); await new Promise(r=>setTimeout(r, 2500)); const V = {x0:-92, y1:9, sx:112, sy:56}, c = document.getElementById('eclcv'), vi = emapaVista, E0 = EMAPA.e; c.style.width = '600px'; c.style.maxWidth = 'none';
  window.emapaVista = ()=>V; EMAPA.z = 3; EMAPA.lat = 85; EMAPA.lon = 170; EMAPA.e = Object.assign({}, E0, {ge:null, P:E0.P.filter(p=>p.anel.length === 24).map(p=>Object.assign({}, p, {t:p.t - 3*3600000}))});   /* as horas da faixa no relógio de Brasília */ emapaDesenha(); window.emapaVista = vi; EMAPA.e = E0;
  const g = c.getContext('2d'), W = c.width, H = c.height, k = W/1200; g.font = (19*k) + "px 'Share Tech Mono', monospace"; g.textAlign = 'left';
  for(const [n, la, lo, p] of cids){ const x = (lo - V.x0)/V.sx*W, y = (V.y1 - la)/V.sy*H, tx = n === 'Chuí' ? 'Chuí: o anel' : n + ' ' + p + '%', w = g.measureText(tx).width, dir = n === 'Chuí' || n === 'Belém', dy = (n === 'Rio de Janeiro' ? -17 : n === 'São Paulo' ? 11 : n === 'Chuí' ? 30 : 0)*k, bx = dir ? x + (n === 'Chuí' ? 26 : 9)*k : x - 9*k - w; g.fillStyle = 'rgba(4,8,18,.78)'; g.fillRect(bx - 4*k, y + dy - 13*k, w + 8*k, 24*k); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 4*k, 0, 7); g.fill(); g.fillText(tx, bx, y + dy + 6*k); }
  const u = c.toDataURL('image/jpeg', 0.86); emapaFecha(); return u;
}

const sol = (c, j, px, cls)=>{ const q = j === 'm' ? [c.m[0], c.m[1]] : c.P[j]; const id = 'g' + (cls || 's') + (j === 'm' ? 'm' : j); const v = cls === 'grande' ? 1.3 : 1.72; return `<svg class="sol ${cls || ''}" viewBox="${-v} ${-v} ${2*v} ${2*v}" width="${px}" height="${px}" role="img" aria-label="O Sol ${j === 'm' ? 'no máximo do eclipse' : 'às ' + c.P[j][3]}"><defs><radialGradient id="${id}"><stop offset="0" stop-color="#ffd98a"/><stop offset=".62" stop-color="#ffb347"/><stop offset=".92" stop-color="#f88a1f"/><stop offset="1" stop-color="#e06a10"/></radialGradient><radialGradient id="${id}h"><stop offset=".55" stop-color="#ff8c28" stop-opacity=".34"/><stop offset=".72" stop-color="#ff781e" stop-opacity=".1"/><stop offset="1" stop-color="#ff6e14" stop-opacity="0"/></radialGradient><clipPath id="${id}c"><circle r="1.02"/></clipPath></defs><circle r="1.72" fill="url(#${id}h)"/><circle r="1" fill="url(#${id})"/><g clip-path="url(#${id}c)"><circle class="lua" cx="${q[0]}" cy="${q[1]}" r="${c.rl}" fill="#05070c"/></g></svg>`; };
const cabeca = o=>`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.titulo)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${SITE}${o.url}">
<meta name="theme-color" content="#05070c">
<meta property="og:type" content="article">
<meta property="og:site_name" content="UNIVERSATLAS">
<meta property="og:title" content="${esc(o.og || o.titulo)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${SITE}${o.url}">
<meta property="og:image" content="${SITE}/eclipse/img/${o.img}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='14' fill='%233f8cff'/%3E%3Cellipse cx='32' cy='32' rx='27' ry='8' fill='none' stroke='%237dc4ff' stroke-width='3' transform='rotate(-18 32 32)'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap">
<link rel="stylesheet" href="/eclipse/pagina.css">
<script src="/eclipse/pagina.js" defer></script>
<script>if(location.protocol === 'file:') document.write('<link rel="stylesheet" href="${o.hub ? '' : '../'}pagina.css"><script defer src="${o.hub ? '' : '../'}pagina.js"><\\/script>');</script>
</head>
<body>
<header class="topo"><a class="marca" href="/">UNIVERS<b>ATLAS</b></a><nav>${o.hub ? '' : '<a href="/eclipse/">Todas as cidades</a>'}<a class="mapa3d" href="/">O mapa do universo</a></nav></header>
<main>`;
const pe = `</main>
<footer><p><a class="marca" href="/">UNIVERS<b>ATLAS</b></a></p><p>Um mapa do universo em 3D, de graça e sem cadastro. Os horários destas páginas saem da conta do próprio mapa, com a Lua conferida pelas posições do JPL, da NASA.</p></footer>
</body>
</html>
`;
const SEGURO = `<section id="olhar"><h2>Como olhar sem machucar os olhos</h2>
<p class="aviso">Em nenhum momento deste eclipse dá para olhar o Sol a olho nu. Nem quando sobra só o anel.</p>
<ul class="lista"><li><b>Óculos de eclipse</b> com a norma ISO 12312-2, sem risco nem furo. Óculos escuros comuns não protegem.</li><li><b>Nada de improviso:</b> chapa de raio X, filme velado, vidro fumê, CD e reflexo na água deixam passar a luz que queima a retina, e ela não dói na hora.</li><li><b>Celular, binóculo e telescópio</b> só com filtro próprio para o Sol na frente da lente.</li><li><b>Sem óculos nenhum:</b> faça um furo de alfinete num papelão e deixe a luz passar por ele até uma folha branca. O furo desenha o Sol mordido. A sombra de uma árvore faz a mesma coisa sozinha, com dezenas de sóis no chão.</li></ul></section>`;

function paginaCidade(c, todas){
  const uf = ufDe(c.n), nome = curto(c.n), lugar = nome + (uf.length === 2 ? ' (' + uf + ')' : uf ? ', ' + uf : ''), anel = c.dur > 0, url = '/eclipse/' + c.s + '/';
  const titulo = `Eclipse ${em(c.n)}: ${anel ? 'o anel às ' + c.max : c.p + '% do Sol às ' + c.max}, 6 de fevereiro de 2027`, desc = `${em(c.n)[0].toUpperCase() + em(c.n).slice(1)} o eclipse do Sol começa às ${c.ini}, chega ao máximo às ${c.max}, com ${c.p}% do Sol coberto${anel ? ' e um anel de fogo por ' + durTx(c.dur) : ''}, e termina às ${c.fim}. Veja o desenho minuto a minuto e como olhar sem perigo.`;
  const perto = todas.filter(x=>x !== c).map(x=>[Math.hypot(x.lat - c.lat, (x.lon - c.lon)*Math.cos(c.lat*Math.PI/180)), x]).sort((a, b)=>a[0] - b[0]).slice(0, 6).map(x=>x[1]);
  const oque = anel ? `Às ${c.max} a Lua entra inteira na frente do Sol. Como ela está longe demais para tapar tudo, sobra uma volta fina de luz: o anel de fogo, por ${durTx(c.dur)}. No Brasil, a faixa do anel só passa pelo Chuí e por Santa Vitória do Palmar.`
    : c.p >= 75 ? `Às ${c.max} sobra só uma foice do Sol, com ${c.p}% dele coberto. A luz fica mais fraca e mais fria, as sombras ganham contorno afiado e o calor diminui. Não escurece: mesmo um pedaço pequeno do Sol ainda faz dia.`
    : c.p >= 45 ? `Às ${c.max} a Lua cobre ${c.p}% do Sol. Com óculos próprios é uma mordida enorme. Sem eles quase ninguém percebe: a luz baixa devagar, e o olho se acostuma.`
    : c.p >= 10 ? `Às ${c.max} a Lua tira um pedaço do Sol: ${c.p}% dele. O dia segue claro, e só quem olhar com óculos próprios vai ver a mordida.`
    : `${em(c.n)[0].toUpperCase() + em(c.n).slice(1)} o eclipse passa de raspão: no máximo, às ${c.max}, a Lua cobre ${c.p}% do Sol. Só dá para ver com óculos próprios, e é preciso procurar a mordida na beirada.`;
  const alto = c.alt > 80 ? 'quase em cima da sua cabeça' : c.alt > 62 ? `bem alto, a ${Math.round(c.alt)} graus do horizonte, virado para ${RUMO(c.az)}` : `a ${Math.round(c.alt)} graus do horizonte, virado para ${RUMO(c.az)}`;
  const dP = c.prox && new Date(c.prox.ms), MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], kM = 'm';
  const fases = [[0, 'Começa', c.ini], [Math.round(c.f*12), '', ''], [kM, 'Máximo', c.max], [24 - Math.round((1 - c.f)*12), '', ''], [24, 'Termina', c.fim]];
  return cabeca({titulo, desc, url, img:c.s, og:`Eclipse ${em(c.n)}: ${c.p}% do Sol vai sumir às ${c.max}`}) + `
<section class="heroi" data-sol='${JSON.stringify({P:c.P, f:+c.f.toFixed(4), m:c.m, p:c.p, h:c.max})}'>
<div class="disco">${sol(c, 'm', 420, 'grande')}</div>
<div class="dizer">
<p class="olho">Sábado de Carnaval, 6 de fevereiro de 2027</p>
<h1>O eclipse ${esc(em(c.n))}</h1>
<p class="pct"><b id="pct">${c.p}%</b><span>do Sol coberto às <span id="hora">${c.max}</span></span></p>
<label class="barra"><span>Passe o dedo para andar no tempo</span><input id="anda" type="range" min="0" max="1000" value="${Math.round(c.f*1000)}" aria-label="Hora do eclipse"></label>
<dl class="horas"><div><dt>Começa</dt><dd>${c.ini}</dd></div>${anel ? `<div><dt>O anel</dt><dd>${durTx(c.dur).replace(' minutos', ' min').replace(' segundos', ' s').replace(' e ', ' ')}</dd></div>` : ''}<div class="sim"><dt>Máximo</dt><dd>${c.max}</dd></div><div><dt>Termina</dt><dd>${c.fim}</dd></div></dl>
<p class="fuso">Horário ${esc(em(c.n).replace(/^em /, 'de ').replace(/^no /, 'do '))}${uf === 'SP' || c.z === 'America/Sao_Paulo' ? ', que é o de Brasília' : ''}.</p>
</div>
</section>
<section class="acoes"><a class="botao cheio" href="/#eclipse=${c.s}">Ver o Sol sumir no céu ${esc(em(c.n).replace(/^em /, 'de ').replace(/^no /, 'do '))}</a><button class="botao" id="manda" data-tx="${esc(c.p + '% do Sol vai sumir ' + em(c.n) + ' no sábado de Carnaval, às ' + c.max + '. Olha só:')}">Mandar para alguém</button></section>
<section><h2>O que vai dar para ver</h2><p class="grande">${esc(oque)}</p>
<div class="fases">${fases.map(f=>`<figure>${sol(c, f[0], 96, 'f')}<figcaption>${f[1] ? `<b>${f[1]}</b> ` : ''}${f[2] || c.P[f[0]][3]}</figcaption></figure>`).join('')}</div>
<p>Na hora do máximo o Sol está ${alto}. ${c.alt > 62 ? 'Procure um lugar com sombra por perto e prepare o pescoço.' : 'Confira antes se não há prédio nem morro nessa direção.'}</p></section>
${SEGURO}
${c.prox ? `<section><h2>E se chover?</h2><p>O próximo eclipse do Sol que se vê ${esc(em(c.n))} é em ${dP.getUTCDate()} de ${MES[dP.getUTCMonth()]} de ${dP.getUTCFullYear()}, com ${Math.max(1, Math.round(c.prox.cob*100))}% do Sol coberto às ${c.prox.h}${c.prox.dur > 0 ? (c.prox.cl === 'TOTAL' ? ', e é total' : ', e com o anel inteiro por ' + durTx(c.prox.dur)) : ''}.</p></section>` : ''}
<section><h2>Perto daqui</h2><p class="perto">${perto.map(x=>`<a href="/eclipse/${x.s}/">${esc(curto(x.n))} <b>${x.p}%</b></a>`).join('')}<a href="/eclipse/">Todas as cidades</a></p></section>
` + pe;
}
function paginaHub(L){
  const br = L.filter(c=>ufDe(c.n).length === 2).sort((a, b)=>b.p - a.p || b.dur - a.dur || a.n.localeCompare(b.n)), fora = L.filter(c=>ufDe(c.n).length > 2).sort((a, b)=>b.p - a.p), chui = L.find(c=>c.s === 'chui'), sv = L.find(c=>c.s === 'santa-vitoria-do-palmar');
  const linha = c=>`<tr><th scope="row"><a href="/eclipse/${c.s}/">${esc(curto(c.n))}</a> <i>${ufDe(c.n)}</i></th><td class="n"><span class="medida" style="--p:${c.p}"></span>${c.p}%${c.dur > 0 ? ' <em>anel</em>' : ''}</td><td>${c.ini}</td><td><b>${c.max}</b></td><td>${c.fim}</td></tr>`;
  return cabeca({hub:1, titulo:'Eclipse do Sol de 6 de fevereiro de 2027: horário em cada cidade do Brasil', og:'O Sol vai virar um anel no sábado de Carnaval', desc:`O horário e quanto do Sol some em ${br.length} cidades do Brasil no eclipse de 6 de fevereiro de 2027. O anel de fogo passa pelo Chuí; em São Paulo são ${L.find(c=>c.s === 'sao-paulo').p}%, no Rio ${L.find(c=>c.s === 'rio-de-janeiro').p}%.`, url:'/eclipse/', img:'capa'}) + `
<section class="heroi" data-sol='${JSON.stringify({P:chui.P, f:+chui.f.toFixed(4), m:chui.m, p:chui.p, h:chui.max})}'>
<div class="disco">${sol(chui, 'm', 420, 'grande')}</div>
<div class="dizer">
<p class="olho">Sábado de Carnaval, 6 de fevereiro de 2027</p>
<h1>O Sol vai virar um anel. Veja a hora na sua cidade.</h1>
<p class="grande">No Chuí, no extremo sul, a Lua entra inteira na frente do Sol e deixa só um anel de fogo. No resto do Brasil ela leva um pedaço: de ${br[br.length - 1].p}% a ${br.find(c=>!c.dur).p}%.</p>
<label class="busca"><span>A sua cidade</span><input id="acha" type="search" placeholder="São Paulo, Recife, Manaus..." autocomplete="off"></label>
<p class="perto" id="achados">${['sao-paulo', 'rio-de-janeiro', 'porto-alegre', 'belo-horizonte', 'salvador', 'brasilia'].map(s=>L.find(c=>c.s === s)).map(x=>`<a href="/eclipse/${x.s}/">${esc(x.n)} <b>${x.p}%</b></a>`).join('')}</p>
</div>
</section>
<section class="acoes"><a class="botao cheio" href="/#eclipse=chui">Ver o eclipse no mapa 3D</a><button class="botao" id="manda" data-tx="O Sol vai virar um anel no sábado de Carnaval. Dá para ver a hora na sua cidade:">Mandar para alguém</button></section>
<section><h2>Por onde o anel passa</h2><figure class="mapa"><img src="/eclipse/img/mapa.jpg" width="1200" height="600" loading="lazy" alt="Mapa da América do Sul e do Atlântico com a faixa do anel: Chile, Argentina, Uruguai e o Chuí, e as linhas de 20, 40, 60 e 80 por cento sobre o Brasil"></figure>
<p>A faixa clara é onde se vê o anel: sai do Pacífico, cruza o sul do Chile, a Argentina, a ponta do Uruguai e o extremo sul do Rio Grande do Sul, atravessa o Atlântico e termina no oeste da África. As outras linhas dizem quanto do Sol some, e as horas na faixa são as de Brasília.</p>
<p>No Brasil o anel aparece no Chuí, por ${durTx(chui.dur)}, e em Santa Vitória do Palmar, por ${durTx(sv.dur)}. Um pouco mais para o norte ele já não fecha.</p></section>
<section id="cidades"><h2>As cidades, da mais coberta para a menos</h2><p>Os horários são os de cada cidade. Toque no nome para ver o desenho.</p>
<div class="rola"><table><thead><tr><th scope="col">Cidade</th><th scope="col">Do Sol</th><th scope="col">Começa</th><th scope="col">Máximo</th><th scope="col">Termina</th></tr></thead><tbody>${br.map(linha).join('\n')}</tbody><tbody><tr class="div"><th colspan="5">Logo ali do lado</th></tr>${fora.map(linha).join('\n')}</tbody></table></div></section>
${SEGURO}
<section><h2>Perguntas de todo mundo</h2>
<details open><summary>Vai escurecer?</summary><p>Não. Mesmo no Chuí, com ${chui.p}% do Sol coberto, continua dia. A luz fica mais fraca e meio prateada, e a temperatura cai um pouco. Noite no meio do dia só acontece em eclipse total.</p></details>
<details><summary>Por que um anel, e não o Sol inteiro tapado?</summary><p>A órbita da Lua é um pouco oval. Nesse dia ela está mais longe da Terra, parece menor que o Sol no céu e não consegue cobrir tudo. Sobra a beirada.</p></details>
<details><summary>A minha cidade não está na lista. E agora?</summary><p>O horário muda pouco de uma cidade para a vizinha: de dois a três minutos a cada cem quilômetros. E no mapa 3D o botão ONDE EU ESTOU faz a conta para o lugar exato do seu celular.</p></details>
<details><summary>E se estiver nublado?</summary><p>Com nuvem fina ainda dá para ver, e os óculos continuam sendo obrigatórios. Com o céu fechado, o mapa 3D mostra o eclipse de qualquer cidade, na hora que você quiser.</p></details>
<details><summary>Quando tem outro?</summary><p>O anel volta em 26 de janeiro de 2028, por sete minutos em Manaus, e em 12 de setembro de 2034 passa por Santa Maria e Porto Alegre. Noite no meio do dia, com o Sol inteiro tapado, as cidades desta lista só veem em 12 de agosto de 2045: Belém, São Luís, João Pessoa e Recife.</p></details></section>
` + pe;
}

(async ()=>{
  const a = await N.abre({hash:'eclipse=sao-paulo', w:1200, h:800, dpr:2}); try{
    await N.dorme(1200); await a.cdp.eval('document.fonts.load("700 80px \\"Chakra Petch\\"").then(()=>document.fonts.load("300 26px \\"Chakra Petch\\"")).then(()=>document.fonts.load("400 80px \\"Share Tech Mono\\"")).then(()=>1)');
    const L = JSON.parse(await a.cdp.eval('(' + noApp + ')()')); console.log(L.length + ' cidades');
    for(const c of L) if(!ufDe(c.n)) throw new Error('falta o estado de ' + c.n + ' na tabela UF');
    fs.mkdirSync(path.join(DIR, 'img'), {recursive:true}); const salva = (nome, url)=>fs.writeFileSync(path.join(DIR, 'img', nome + '.jpg'), Buffer.from(url.split(',')[1], 'base64'));
    await a.cdp.eval('window.__fig = ' + figura + '; 1'); for(const c of L) salva(c.s, await a.cdp.eval('__fig(' + JSON.stringify({nome:curto(c.n), lat:c.lat, lon:c.lon, ms:c.ms, p:c.p, dur:c.dur, max:c.max}) + ')'));
    const chui = L.find(c=>c.s === 'chui'); salva('capa', await a.cdp.eval('__fig(' + JSON.stringify({nome:'Chuí', lat:chui.lat, lon:chui.lon, ms:chui.ms, p:chui.p, dur:chui.dur, max:chui.max}) + ', true)'));
    if(process.argv[2] !== '--sem-mapa') salva('mapa', await a.cdp.eval('(' + mapaFaixa + ')(' + JSON.stringify(['chui', 'porto-alegre', 'sao-paulo', 'rio-de-janeiro', 'salvador', 'recife', 'brasilia', 'fortaleza', 'manaus', 'belem', 'buenos-aires'].map(s=>L.find(c=>c.s === s)).map(c=>[c.n, c.lat, c.lon, c.p])) + ')'));
    const erros = await a.cdp.eval('JSON.stringify(__err)'); if(erros !== '[]') console.log('erros no app: ' + erros);
    for(const c of L){ fs.mkdirSync(path.join(DIR, c.s), {recursive:true}); fs.writeFileSync(path.join(DIR, c.s, 'index.html'), paginaCidade(c, L)); }
    fs.writeFileSync(path.join(DIR, 'index.html'), paginaHub(L));
    const hoje = new Date().toISOString().slice(0, 10), un = (u, p, f)=>`  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${hoje}</lastmod>\n    <changefreq>${f || 'weekly'}</changefreq>\n    <priority>${p}</priority>\n  </url>\n`;
    fs.writeFileSync(path.join(R, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + un('/', '1.0') + un('/en', '0.8') + (fs.existsSync(path.join(R, 'vitrine', 'index.html')) ? un('/vitrine/', '0.9') : '') + un('/eclipse/', '0.9') + L.map(c=>un('/eclipse/' + c.s + '/', '0.6')).join('') + '</urlset>\n');
    console.log('feito: ' + L.length + ' páginas de cidade, a entrada e o sitemap');
  }finally{ a.fecha(); } process.exit(0);
})().catch(e=>{ console.error('FALHA: ' + e.message); process.exit(1); });
