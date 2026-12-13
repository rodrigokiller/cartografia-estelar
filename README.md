# Cartografia Estelar

Mapa estelar 3D interativo (171 corpos, 47 sistemas, 8 galáxias) em HTML único + Three.js, sem build.
Feito por [Rodrigo Sanguanini](https://sanguanini.dev), com trilha sonora original de 14 faixas.

**No ar:** https://rodrigokiller.github.io/cartografia-estelar/

**Rodar local:** abra `index.html` no navegador (a pasta `audio/` precisa estar junto para a trilha; sem ela, toca a música generativa).
**Publicar:** `git push` na branch `main`. O GitHub Pages serve a pasta inteira, sem build step.
**Visitas:** o site publicado conta visitas de forma anônima pelo Umami Cloud (sem cookie, sem dado pessoal, só em www.universatlas.com; nada roda em file:// ou localhost). Para não contar o seu navegador, abra o mapa com `?nao-contar=1`; para ver no console o que seria enviado, `?analise=log`. `node tools/sonda_analise.js` confere tudo isso.
**Verificar os dados:** `node tools/verifica.js` confere a integridade do catálogo antes de publicar.
**Medir a travada da primeira visita:** `node tools/trava.js "sistema=sol" pt-BR` abre o app com o cache de shaders frio e mede, por uma segunda aba, quanto o processo de GPU do Chrome fica preso (o que o visitante sente como o navegador inteiro congelado); `TRAVA_QUENTE=1` mede a segunda visita junto e `TRAVA_HTML=<arquivo>` mede outro build para comparar. `TRAVA_ACAO="gotoSystem('sirius');;gotoFocus('terra')"` mede, depois do carregamento, a janela de cada ação (uma troca de cena, abrir o planetário).

**O Sol de hoje:** `node tools/sonda.js "sistema=sol" tools/sonda_sol.js pt-BR 120` confere o gráfico de raios X do card do Sol, os botões que levam o relógio ao pico e o aviso de clima espacial (forçado no modo de teste).
**Continuar com IA:** abra a pasta no VS Code com Claude Code. O `CLAUDE.md` carrega todo o contexto do projeto.

**Modo ao vivo:** na Terra e na Lua, o botão LIVE ao lado do nome mostra o mapa real, a rotação da hora atual e a fase da Lua de agora. Não pede nenhuma permissão.

## Controles
Arraste para girar, pinça ou scroll para aproximar. Toque em um corpo para catalogar, toque de novo para entrar. Afaste o zoom para subir de escala (Corpo, Sistema, Galáxia, Universo).

Teclado: `/` busca · `?` manual · `M` registro de bordo · `T` modo tour · setas trocam de corpo · `P` modo foto · `ESC` volta um nível.
No celular, os mesmos recursos estão nos botões: ⌕ busca, ◈ registro de bordo e ⋯ abre o resto (trilha, foto, tela cheia, manual).

