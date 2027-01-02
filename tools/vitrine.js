/* A VITRINE (r368): node tools/vitrine.js escreve vitrine/index.html, a página que mostra o mapa em vídeo.
   Os vídeos são os de vitrine/v/, filmados pelo tools/clipes.js no próprio app (um no computador, um no celular).
   Cena nova: um clipe no clipes.js, filmar, e uma linha aqui. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), SITE = 'https://www.universatlas.com';
const CENAS = [
  ['eclipse', 'O eclipse de Carnaval, na sua cidade', 'No sábado, 6 de fevereiro de 2027, a Lua passa na frente do Sol e quase todo o Brasil vê. Escolha a cidade: aparecem a hora e o tamanho da mordida.', '/eclipse/', 'Ver a minha cidade'],
  ['aneis', 'Os anéis de Saturno, até ficar entre o gelo', 'Começa com o planeta inteiro e termina no meio dos blocos, sem corte no caminho. As falhas e as ondas são as que a sonda Cassini mediu, de quilômetro em quilômetro.', '/#aneis', 'Mergulhar nos anéis'],
  ['dentro', 'A Terra aberta ao meio', 'A barra desce da crosta ao centro e diz a temperatura, a pressão e quanto você pesaria em cada fundura. Dá para abrir 39 mundos: planetas, luas, asteroides e até um cometa.', '/#dentro=terra', 'Descer até o centro'],
  ['sol', 'O dia em que o Sol toma o céu', 'Daqui a sete bilhões e meio de anos ele incha até ocupar quase tudo. Assista do chão da Terra, de Vênus, de Marte e de uma lua de Júpiter.', '/#vidadosol=7582~terra', 'Ver o fim do Sol'],
  ['eras', 'A Pangeia se parte e vira o mapa de hoje', 'De 750 milhões de anos atrás até 250 milhões no futuro. Escolha uma cidade e siga por onde ela andou.', '/#eras=250', 'Girar o globo antigo'],
  ['descida', 'Da janela da sonda, até o chão de Titã', 'A Huygens levou duas horas e meia para descer numa lua de Saturno. A altura, a velocidade e o frio são os de cada segundo, e o chão é o das fotos que ela tirou. Marte, Vênus e Júpiter também têm a sua descida.', '/#descida=huygens', 'Descer em Titã'],
  ['lua', 'O nascer da Terra, de dentro da Apollo 8', '24 de dezembro de 1968, na hora certa e do lugar certo. Dá para embarcar também na Apollo 11, 13 e 17, na Artemis II e nas sondas que foram mais longe.', '/#momento=terranasce', 'Olhar pela janela'],
  ['foto', 'A foto de verdade por cima da cena', 'O mapa põe você na mesma nave, no mesmo minuto, virado para o mesmo lado. Arraste a cortina e compare com a foto da NASA. São dezesseis.', '/#foto=adeussaturno', 'Comparar'],
  ['io', 'Júpiter no céu de Io', 'Fique em pé no chão de 21 luas. O planeta mora parado lá em cima, enorme, e muda de fase enquanto as outras luas passam.', '/#planetario=io', 'Ficar em pé em Io'],
  ['radio', 'Até onde chegou a nossa voz', 'Cada transmissão famosa é uma bolha que cresce um ano-luz por ano entre as estrelas de verdade. Ponha a data em que você nasceu e veja quem já pode estar ouvindo.', '/#radio=berlim', 'Abrir a bolha'],
  ['andromeda', 'Andrômeda chega', 'A galáxia vizinha vem na nossa direção, e com as medidas de hoje é meio a meio: ou ela bate, ou passa. Os dois futuros estão no relógio da galáxia.', '/#relogio=3600~acerta', 'Adiantar o relógio'],
  ['mapa', 'E o Sistema Solar inteiro, na data que você quiser', 'Planetas, luas, cometas e sondas, cada um no lugar daquele dia. Toque em qualquer um para abrir a ficha e entrar.', '/#sistema=sol', 'Abrir o mapa']
];
const AULA = [
  ['EF06CI11', '6º ano', 'As camadas da Terra, da crosta ao núcleo', '/#dentro=terra'],
  ['EF07CI16', '7º ano', 'Por que a costa do Brasil encaixa na da África', '/#eras=130'],
  ['EF08CI12', '8º ano', 'As fases da Lua e os eclipses', '/eclipse/'],
  ['EF09CI14', '9º ano', 'O Sistema Solar, e o lugar dele na galáxia', '/#sistema=sol&escala=real'],
  ['EF09CI17', '9º ano', 'O nascimento, a vida e a morte do Sol', '/#vidadosol=0~terra']
];
const esc = s=>String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const video = (id, tela, tx)=>`<div class="tela ${tela}"><video muted loop playsinline preload="none" poster="/vitrine/v/${id}-${tela}.jpg" data-src="/vitrine/v/${id}-${tela}.mp4" aria-label="${esc(tx)}, ${tela === 'pc' ? 'no computador' : 'no celular'}"></video></div>`;
const cena = ([id, h, p, url, bt], i)=>`<section class="cena${i % 2 ? ' vira' : ''}" id="${id}">
<div class="telas">${video(id, 'pc', h)}${video(id, 'celular', h)}</div>
<div class="fala"><h2>${esc(h)}</h2><div><p>${esc(p)}</p><a class="ir" href="${url}">${esc(bt)}</a></div></div>
</section>`;
const T = 'UNIVERSATLAS em vídeo: o universo que abre no navegador', D = 'Do chão de Titã ao buraco negro da nossa galáxia, a Terra aberta ao meio, a Pangeia e o eclipse de fevereiro na sua cidade. De graça, no celular e no computador, sem instalar nada.';
fs.writeFileSync(path.join(R, 'vitrine', 'index.html'), `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T}</title>
<meta name="description" content="${D}">
<link rel="canonical" href="${SITE}/vitrine/">
<meta name="theme-color" content="#04060b">
<meta property="og:type" content="website">
<meta property="og:site_name" content="UNIVERSATLAS">
<meta property="og:title" content="O universo inteiro, no navegador">
<meta property="og:description" content="${D}">
<meta property="og:url" content="${SITE}/vitrine/">
<meta property="og:image" content="${SITE}/vitrine/capa.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='14' fill='%233f8cff'/%3E%3Cellipse cx='32' cy='32' rx='27' ry='8' fill='none' stroke='%237dc4ff' stroke-width='3' transform='rotate(-18 32 32)'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap">
<link rel="stylesheet" href="/vitrine/vitrine.css">
<script src="/eclipse/pagina.js" defer></script>
<script src="/vitrine/vitrine.js" defer></script>
<script>if(location.protocol === 'file:') document.write('<link rel="stylesheet" href="vitrine.css"><script defer src="../eclipse/pagina.js"><\\/script><script defer src="vitrine.js"><\\/script>');</script>
</head>
<body>
<header class="topo"><a class="marca" href="/">UNIVERS<b>ATLAS</b></a><a class="ir" href="/">Abrir o mapa</a></header>
<main>
<section class="abre">
<div class="fundo"><video muted loop playsinline preload="none" data-largo="abertura-pc" data-alto="abertura-celular" aria-label="Da Terra ao buraco negro no centro da galáxia, num zoom só"></video></div>
<div class="dizer"><h1>Da Terra ao buraco negro, num zoom só</h1>
<p>Um mapa do universo em 3D que abre no navegador, no celular e no computador. É de graça, não pede cadastro e não instala nada.</p>
<p class="botoes"><a class="botao cheio" href="/">Abrir o mapa</a><button class="botao" id="manda" data-tx="Olha isso: dá para ir da Terra ao buraco negro da galáxia, no navegador e de graça.">Mandar para alguém</button></p></div>
</section>
${CENAS.map(cena).join('\n')}
<section class="aula" id="escola"><h2>Na sala de aula</h2><p>Cada link abre direto na cena, no projetor ou no celular de cada aluno. Ao lado, a habilidade da BNCC que ela ajuda a mostrar.</p>
<ul>${AULA.map(a=>`<li><a href="${a[3]}">${esc(a[2])}</a><span>${a[1]}, ${a[0]}</span></li>`).join('')}</ul></section>
<section class="verdade" id="fontes"><h2>De onde vêm os números</h2><p>As posições dos planetas, das luas e das sondas são conferidas com as do JPL, da NASA. As estrelas vêm dos catálogos Gaia e Hipparcos, da ESA; os planetas de outras estrelas, do arquivo da NASA; os continentes antigos, do modelo PALEOMAP. Onde é desenho ou estimativa, a ficha diz. <a href="/CREDITOS.md">Ver todas as fontes</a></p></section>
</main>
<footer><p><a class="marca" href="/">UNIVERS<b>ATLAS</b></a></p><p>Feito no Brasil por Rodrigo Sanguanini. Também em <a href="/en">inglês</a>.</p></footer>
</body>
</html>
`); console.log('vitrine/index.html · ' + CENAS.length + ' cenas');
