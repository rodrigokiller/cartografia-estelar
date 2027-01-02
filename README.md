# UNIVERSATLAS (Cartografia Estelar)

Mapa estelar 3D interativo (255 corpos, 58 sistemas, 7 galáxias, e um censo de 6.460 exoplanetas) em HTML único + Three.js, sem build.
Feito por [Rodrigo Sanguanini](https://sanguanini.dev), com trilha sonora original em dois álbuns.

**No ar:** https://www.universatlas.com

**Rodar local:** abra `index.html` no navegador (a pasta `audio/` precisa estar junto para a trilha; sem ela, toca a música generativa).
**Publicar:** `git push` na branch `main`. O workflow `.github/workflows/dockstation.yml` avisa a DockStation (dockstation.app), que busca o commit e troca a versão no ar, atrás do Cloudflare. Não há build step.
**Visitas:** o site publicado conta visitas de forma anônima pelo Umami Cloud (sem cookie, sem dado pessoal, só em www.universatlas.com; nada roda em file:// ou localhost). Para não contar o seu navegador, abra o mapa com `?nao-contar=1`; para ver no console o que seria enviado, `?analise=log`. `node tools/sonda_analise.js` confere tudo isso. O painel da DockStation mostra, à parte, as visitas somadas dos logs do servidor.
**Continuar com IA:** abra a pasta no VS Code com Claude Code. O `CLAUDE.md` carrega todo o contexto do projeto.

## Antes de publicar

| O que confere | Comando |
| --- | --- |
| Integridade do catálogo e sintaxe de todos os blocos | `node tools/verifica.js` |
| Os fluxos principais nos quatro modos (cênico, 1:1, link de corpo, inglês) | `node tools/fumacas.js` |
| A bateria de regressão, com quatro sondas ao mesmo tempo: 2356 conferências de conteúdo, física, luas, sombras, Apophis e 2024 YR4 contra o JPL, navegação, toque, planetário (com Fobos e Deimos e os cometas), os eclipses contra o catálogo da NASA, a escala 1:1 de TRAPPIST-1 e Alpha Centauri, as nebulosas, os aglomerados e as galáxias no tamanho real, camadas ao vivo e inglês | `node tools/regressao.js` (ou `node tools/regressao.js fisica camadas` para algumas) |
| As posições do mapa contra o JPL Horizons de agora (planetas, 13 luas, sondas, cometas), a ISS e as fontes | `node tools/aovivo.js` |
| As 30 fontes de dados ao vivo (NOAA, NASA, USGS, CelesTrak, Launch Library...): no ar, com CORS e com dado fresco | `node tools/fontes.js` |
| As 26 missões e rotas (lançamento, pouso, sobrevoos) | `node tools/missoes.js` |
| O layout do celular: 386 telas com print e conferência de botão fora da tela e de ✕ coberto | `node tools/celular.js <pasta> tudo` (os quatro tamanhos de tela) ou `node tools/celular.js <pasta>` (`CEL_W=320 CEL_H=640` para outra tela, `CEL_PRIMEIRA=1` com os tutoriais da primeira vez) |
| A travada da primeira visita (cache de shaders frio) | `node tools/trava.js "sistema=sol" pt-BR` |
| O Sol de hoje (raios X, explosões, aviso de clima espacial) | `node tools/sonda.js "sistema=sol" tools/sonda_sol.js pt-BR 120` |
| As páginas leves (o eclipse por cidade e a vitrine) em cinco larguras: nada fora da tela, a busca, a barra, os links e os vídeos | `node tools/paginas_confere.js` |

`tools/sonda.js` é a base de quase todas: abre o app num Chrome sem tela com GPU real e roda um trecho de JS dentro dele. `TESTES.md` lista o que ainda depende de um humano.

As sondas nunca baixam os satélites direto do CelesTrak, que bloqueia por 2 horas o endereço que pede demais: elas dividem uma cópia em disco (`tools/tlecache.js`), renovada no máximo a cada 2 horas. `node tools/tlecache.js` mostra o estado da cópia.

## Dados que envelhecem

| Arquivo | O que é | Como refazer |
| --- | --- | --- |
| `exo.js` | o censo de exoplanetas do NASA Exoplanet Archive | `node tools/exo.js` (os números antigos de cada estrela são preservados, porque estão em links) |
| `tle_snapshot.js` | a fotografia dos satélites para quando o CelesTrak não responde | `node tools/tle.js` (usa a mesma cópia em disco das sondas) |
| `efem/*.js` | as trajetórias das sondas, dos cometas, do Apophis de 2029 e do 2024 YR4 de 2032, do JPL Horizons | `node tools/efem.js [ids]` e `node tools/efem.js --resumo` |
| `LUAS_EL` (no `index.html`) e `tools/luas_el.js` | os elementos das 51 luas, ajustados sobre o JPL Horizons (valem de 1990 a 2060) | `node tools/luas.js` (ajusta, confere e cola; os vetores ficam guardados em disco) |
| `ceuviz/*.js` | as estrelas do céu visto de 25 sistemas, do catálogo Gaia da ESA (a posição das estrelas não envelhece; refazer só ao acrescentar um sistema) | `node tools/ceuviz.js [chaves]` (a cópia do Gaia fica em `_gaia/`, fora do git; `--prova` confere a conta) |
| `nomes6.js` | o nome, o número HD e o tipo espectral das 18 mil estrelas do planetário (do nosso céu e dos outros) | `node tools/nomes6.js` (sempre depois do `ceuviz.js`) |
| `galax.js` | as 7 mil galáxias de verdade do zoom mais aberto do mapa 1:1, com o nome de catálogo, do arquivo HEASARC da NASA | `node tools/galax.js` |
| `abertos.js` | as 3.140 estrelas de cinco aglomerados abertos, do catálogo Gaia da ESA (as posições não envelhecem) | `node tools/abertos.js` (a cópia do Gaia fica em `_gaia/`) |
| `SOL_VIDA` (no `index.html`) | a vida do Sol: brilho, tamanho e massa de 4,6 bilhões de anos atrás a 13 bilhões à frente, e as órbitas dos planetas engolidos | `node tools/sol.js --cola` (os modelos crus ficam em `_gaia/`) |
| `eras.js` | a Terra de 750 milhões de anos atrás a 250 à frente: 155 mapas de altura, 202 placas e a temperatura | `node tools/eras.js` (os mapas crus ficam em `_gaia/eras/`, fora do git) |
| `AGLOB` (no `index.html`) | os 167 aglomerados globulares da Via Láctea, da base de Baumgardt e do catálogo de Harris | `node tools/globulares.js` (baixa o que faltar em `_gaia/` e cola) |
| `texturas.js` | os mapas dos planetas (NASA, USGS) | `node tools/fototex.js` |
| `ECL_AJUSTE` (no `index.html`) | a correção da Lua em 38 eclipses solares de 2023 a 2039, do JPL Horizons | `node tools/eclipses.js` |
| `eclipse/` e `sitemap.xml` | a página leve do eclipse de 6 FEV 2027 e as 84 das cidades, com a figura da prévia | `node tools/paginas.js` (os números saem do app) |
| `vitrine/` | a página que mostra o mapa em vídeo | `node tools/vitrine.js` (o HTML) e `node tools/clipes.js <cena>` (cada vídeo, filmado no próprio app; precisa do ffmpeg) |
| `versao.txt` | o build no ar, para uma aba antiga saber que ficou para trás | à mão, junto com o BUILD (o `verifica.js` cobra) |

## Controles
Arraste para girar, pinça ou scroll para aproximar. Toque em um corpo para catalogar, toque de novo para entrar. O botão ao lado da marca alterna o MAPA CÊNICO e a ESCALA 1:1; no 1:1 o zoom é contínuo, do chão de um planeta até 100 milhões de anos-luz.

Teclado: `/` ou `S` busca · `?` manual · `M` registro de bordo · `T` modo tour · setas trocam de corpo · `P` modo foto · `ESC` volta um nível.
No celular, os mesmos recursos estão nos botões: ▤ registro de bordo, ⌕ busca, ♪ trilha e ⋯ abre o resto (data, foto, camadas, tela cheia, manual, configurações).
