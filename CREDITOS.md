# Créditos das imagens

As texturas de superfície dos corpos vivem em `texturas.js`, embutidas em base64
e geradas por `node tools/fototex.js` a partir da pasta `_tex/` (que fica fora do
git). Elas são o mapa que aparece no app; quando alguma falta, o app volta para
o mapa desenhado à mão em canvas, que continua no código.

O motivo de estarem embutidas e não numa pasta `img/`: em `file://` o Chrome
trata cada arquivo como uma origem diferente, e mandar uma imagem dessas para o
WebGL estoura SecurityError. Como o app precisa rodar da pasta ao vivo, um
`data:` URI é a única forma que funciona nos dois lugares.

## Fontes

Todas de domínio público (produção de servidor civil do governo dos Estados
Unidos). Baixadas do espelho FTP público do NOAA Science On a Sphere,
`https://sos.noaa.gov/ftp_mirror/astronomy/`, que guarda o material já em
projeção cilíndrica 2:1.

| Mapa | Missão / autor | Caminho de origem |
|---|---|---|
| `terra` | NASA Earth Observatory · Blue Marble | `eoimages.gsfc.nasa.gov/.../land_shallow_topo_2048.jpg` |
| `terranuvens` | NASA Earth Observatory · Blue Marble | `eoimages.gsfc.nasa.gov/.../cloud_combined_2048.jpg` |
| `terraluzes` | NASA Earth Observatory · Black Marble 2016 | `eoimages.gsfc.nasa.gov/.../BlackMarble_2016_01deg.jpg` |
| `lua` | NASA GSFC · LRO / LROC WAC mosaic | `sos.noaa.gov/.../moon/lroc/LROCwacmosaic.jpg` |
| `marte` | NASA · Viking / Mars Global Surveyor | `sos.noaa.gov/.../mars/original/4096.jpg` |
| `mercurio` | NASA · MESSENGER MDIS (mosaico global, out 2011) | `sos.noaa.gov/.../mercury/oct2011/4096.jpg` |
| `venus` | NASA/JPL · Magellan (radar colorizado) | `sos.noaa.gov/.../venus/original/4096.jpg` |
| `jupiter` | NASA/JPL · Cassini | `sos.noaa.gov/.../jupiter/still/4096.jpg` |
| `saturno` | NASA GSFC | `sos.noaa.gov/.../saturn/color_enhanced/2048.jpg` |
| `netuno` | NASA · Voyager 2 | `sos.noaa.gov/.../neptune/2048.jpg` |

## Ficaram de fora, de propósito

- **Urano**: o único mapa cilíndrico que circula é de terceiro (James
  Hastings-Trew), sem licença clara. Como o planeta é praticamente liso, ele
  segue com o shader procedural, que dá conta.
- **Saturno de Bjorn Jonsson**: é o mais bonito que existe (processamento
  próprio sobre dados Cassini), mas não é domínio público. Usamos o da NASA
  GSFC no lugar.
- **Anéis de Saturno em faixa com transparência**: não há versão de licença
  clara. Os anéis continuam sendo desenhados pelo `RING_FRAG`.

## Duas coisas que morderam

1. **A longitude não é a mesma em todos.** Marte, Lua (LROC) e Mercúrio vêm em
   0..360 °E com o meridiano zero na BORDA ESQUERDA, ou seja centrados em
   180 °E; Vênus e a Terra vêm centrados em 0. Os três primeiros são girados
   meia volta na hora de empacotar (o `hstack` das duas metades trocadas), senão
   o Syrtis Major aparece no lugar errado e a âncora do ponto subsolar de Marte
   sai torta.
2. **O mapa de Júpiter só cobre até uns ±60° de latitude**: acima e abaixo disso
   a imagem é preenchimento chapado, então as calotas dele ficam lisas.

**Regra:** nada de imagem entra sem URL e licença anotadas aqui ANTES do commit.


## As efemérides do JPL (r316, r330, r332)

As trajetórias das sondas, dos cometas, dos visitantes e do Apophis (pasta `efem/`), as missões Artemis e SLIM, e a posição das luas dos outros planetas vêm do **JPL Horizons** (Solar System Dynamics Group, Jet Propulsion Laboratory, NASA; ssd.jpl.nasa.gov/horizons), de uso público. Nada é pedido ao JPL quando o app abre: os dados são assados antes pelas ferramentas (`tools/efem.js`, `tools/lunar.js`, `tools/luas.js`) e viajam junto com o site.

As luas não são a efeméride do JPL ponto a ponto: cada uma é um modelo de Kepler que precessa, ajustado sobre os vetores do Horizons de 1990 a 2060. Conferido em datas fora do ajuste, 47 das 51 ficam a menos de meio grau do JPL; as piores são as capturadas, que o Sol perturba (Febe e Himalia, 2 graus em média), e Epimeteu (1 grau). Fora de 1990 a 2060 a conta continua, com o erro crescendo devagar. Os polos dos planetas são os da IAU (WGCCRE 2015).

O **2024 YR4** (r332) segue a solução do JPL de 28 de julho de 2026 (485 observações, a última do telescópio James Webb em 26 de fevereiro de 2026): passa a 22.937 km do centro da Lua em 22 de dezembro de 2032, com incerteza de uns 2.300 km para cada lado. A ficha conta a história com os números da NASA e da ESA (o pico de 3,1 por cento em fevereiro de 2025, os 4,3 por cento de chance de impacto lunar, o descarte em março de 2026). Se a solução do JPL mudar, `node tools/efem.js yr4` refaz a trajetória.

Os **fenômenos das luas de Júpiter** (r332) e os **trânsitos de Fobos e Deimos** vistos de Marte não são tabelas de ninguém: saem da conta do próprio app, sobre as luas ajustadas ao JPL. Foram conferidos com o Horizons (os códigos de visibilidade dos satélites e as posições vistas de um lugar de Marte): um minuto de diferença nos de Júpiter, segundos nos trânsitos que o Perseverance e o Curiosity fotografaram.

## Satélites ao vivo (r261)

A camada SATÉLITES AO VIVO NA TERRA usa dois terceiros, os dois sem chave:

| O quê | Fonte | Licença |
| --- | --- | --- |
| Elementos orbitais (TLE) dos grupos stations, visual, gps-ops, galileo, glo-ops e science | CelesTrak, `https://celestrak.org/NORAD/elements/gp.php` (Dr. T.S. Kelso) | dados públicos; a fotografia `tle_snapshot.js` é gerada por `node tools/tle.js` |
| Propagador SGP4 (`satellite.js` 5.0.0) | `https://github.com/shashwatak/satellite-js`, carregada do cdnjs só quando a camada liga | MIT |

## Terremotos (r262)

| O quê | Fonte | Licença |
| --- | --- | --- |
| Tremores de magnitude 2,5 ou mais nas últimas 24 horas (GeoJSON) | USGS Earthquake Hazards Program, `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson` | domínio público (governo dos Estados Unidos) |

## O céu de um lugar (r289)

| O quê | Fonte | Licença |
| --- | --- | --- |
| As 5.044 estrelas até magnitude 6 do céu local (`ceu6.js`: RA, DEC, magnitude, B-V e o número HR) | Yale Bright Star Catalogue (BSC5), no recorte `stars.6.json` do d3-celestial de Olaf Frohn, `https://github.com/ofrohn/d3-celestial` | BSD-3-Clause (d3-celestial); o catálogo de Yale é de domínio público |
| Sol e Lua no céu local (fórmulas) | Jean Meeus, Astronomical Algorithms, caps. 25 e 47 (termos principais) | algoritmos publicados |

## Terra em ladrilhos (r295)

Com a opção TERRA EM LADRILHOS ligada, o mapa 1:1 busca, perto da Terra, os
ladrilhos do serviço WMTS do NASA GIBS (Global Imagery Browse Services), parte
do ESDIS: as camadas `VIIRS_SNPP_CorrectedReflectance_TrueColor` (a foto do dia,
250 m por pixel, de 24 NOV 2015 a 2 NOV 2026, quando o GIBS deixou de publicar o
Suomi NPP), `VIIRS_NOAA20_CorrectedReflectance_TrueColor` (desde 5 JAN 2018) e
`VIIRS_NOAA21_CorrectedReflectance_TrueColor` (o mesmo instrumento nos satélites
mais novos; desde o r325 a data escolhe a ordem) e, quando nenhuma existe para a
data, a `BlueMarble_NextGeneration` (500 m). Imagens de domínio público da NASA; o
serviço pede reconhecimento: "We acknowledge the use of imagery provided by
services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth
Science Data and Information System (ESDIS)". Endereço base:
https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/ (CORS aberto, sem chave).
Nada é copiado para o repositório: os ladrilhos são carregados na hora e ficam
só na memória do navegador.

## Clima espacial e aurora (r304)

Com a camada AURORA AO VIVO ligada, o mapa 1:1 busca três coisas no **NOAA Space
Weather Prediction Center** (https://services.swpc.noaa.gov/, CORS aberto, sem
chave): o modelo **OVATION** de probabilidade de aurora numa grade de 1 grau
(`json/ovation_aurora_latest.json`, 65.160 pontos, 920 KB crus e 142 KB
comprimidos), o **índice Kp** minuto a minuto (`json/planetary_k_index_1m.json`)
e as **escalas R/S/G** de agora (`products/noaa-scales.json`). Dados de domínio
público do governo dos Estados Unidos. O verde do mapa é uma ESCALA de
probabilidade, não a cor medida, e o que o modelo entrega é a chance de ver
aurora, não um retrato dela. Nada é copiado para o repositório.

## O censo dos exoplanetas (r310)

A camada EXOPLANETAS CONFIRMADOS usa a tabela `pscomppars` do **NASA Exoplanet
Archive** (IPAC/Caltech, https://exoplanetarchive.ipac.caltech.edu/), uma linha por
planeta confirmado com parâmetros compostos. O TAP do arquivo responde sem CORS,
então o catálogo é pré-assado por `node tools/exo.js` em `exo.js` (compacto: nome
da estrela, RA/Dec, distância, e por planeta raio, massa, período, temperatura de
equilíbrio, ano e método), datado, e carregado sob demanda quando a camada liga.
Reconhecimento pedido pelo arquivo: "This research has made use of the NASA
Exoplanet Archive, which is operated by the California Institute of Technology,
under contract with the National Aeronautics and Space Administration under the
Exoplanet Exploration Program."

## Lua e Marte em ladrilhos (r301)

A mesma opção, agora com a Lua e Marte, usa os mosaicos globais do **NASA Trek**
(https://trek.nasa.gov/tiles/, WMTS equirretangular, CORS aberto, sem chave):

| Corpo | Camada | Resolução no nível máximo |
|---|---|---|
| Lua | `Moon/EQ/LRO_WAC_Mosaic_Global_303ppd_v02` · mosaico global da Wide Angle Camera do Lunar Reconnaissance Orbiter (NASA/GSFC/Arizona State University) | 83 m por pixel (nível 8) |
| Marte | `Mars/EQ/Mars_Viking_MDIM21_ClrMosaic_global_232m` · Mars Digital Image Model 2.1, mosaico colorido das Viking (NASA/JPL/USGS Astrogeology) | 325 m por pixel (nível 7) |

Imagens de domínio público da NASA. Como no GIBS, nada é copiado para o
repositório: os ladrilhos são buscados na hora e ficam só na memória do
navegador, e o app mostra o crédito da fonte na primeira carga de cada corpo.

## Chuvas de meteoros (r335)

Os números das dez chuvas do planetário (a longitude do Sol no pico, o radiante,
a taxa horária no zênite, a velocidade, o índice de população e o período de
atividade) são os da lista de trabalho da **International Meteor Organization**:
*2026 Meteor Shower Calendar*, tabela 5, "Working List of Visual Meteor Showers"
(https://www.imo.net). Os horários de pico de 2026 do mesmo calendário serviram
de conferência: o app os reproduz a uma hora, a partir da longitude do Sol.

A queda da taxa longe do pico usa as inclinações de Peter Jenniskens, "Meteor
stream activity I. The annual streams" (Astronomy and Astrophysics, 1994).

O que o app mostra é uma estimativa: a taxa real varia de ano para ano, e a
conta vale para um céu escuro, longe da cidade. Nada da IMO é copiado além
desses números.

## Cometas, ocultações e eclipses do lugar (r338)

- **JPL Horizons** (NASA/JPL, ssd.jpl.nasa.gov): os periélios dos cometas periódicos em cada volta (elementos osculadores) e as posições de referência com que o app foi conferido (o eclipse de 6 de fevereiro de 2027 visto de São Paulo, quatro ocultações e seis cometas).
- **Brilho dos cometas**: a fórmula de costume, m = H + 5 log Δ + K log r. Para o Halley, o H 5,5 e o K 8 do JPL Small-Body Database; para os outros, valores ajustados ao pico observado na passagem mais conhecida de cada um. É uma estimativa: cometa muda de brilho sem avisar.
- **Sol e Lua**: Jean Meeus, *Astronomical Algorithms* (capítulos 25 e 47), no tempo dinâmico (TT = UTC + 69,184 s).

## O mapa dos eclipses, os cometas de uma passagem e a escala 1:1 de outros sistemas (r343)

- **JPL Small-Body Database e JPL Horizons** (NASA/JPL, ssd.jpl.nasa.gov): os elementos orbitais dos cometas C/2006 P1 (McNaught), C/1996 B2 (Hyakutake), C/2023 A3 (Tsuchinshan-ATLAS), C/2024 G3 (ATLAS) e 3I/ATLAS, e as posições de referência com que a conta do app foi conferida.
- **O brilho dos cometas com o Sol por trás**: a função de espalhamento de Joseph N. Marcus, *Forward-Scattering Enhancement of Comet Brightness* (International Comet Quarterly, 2007). Os valores de H e K de cada cometa foram ajustados ao brilho observado na passagem; brilho de cometa é estimativa.
- **O mapa dos eclipses** é calculado pelo próprio app, pelo método dos elementos de Bessel, com o Sol e a Lua das séries de Jean Meeus (*Astronomical Algorithms*). Nada é copiado de catálogo. A conferência foi feita contra o catálogo de eclipses da NASA (Fred Espenak e Jean Meeus, *Five Millennium Canon of Solar Eclipses* e *of Lunar Eclipses*, eclipse.gsfc.nasa.gov). A Lua do app é a série abreviada: a faixa cai a poucas dezenas de quilômetros da oficial e as horas a menos de um minuto. Para viajar atrás de um eclipse, use o mapa oficial.
- **TRAPPIST-1**: distâncias, raios dos planetas e a estrela de Agol et al. (2021), *Refining the Transit-timing and Photometric Analysis of TRAPPIST-1* (The Planetary Science Journal); as datas e os períodos dos trânsitos de Ducrot et al. (2020), *TRAPPIST-1: Global results of the Spitzer Exploration Science Program Red Worlds* (Astronomy & Astrophysics), e, para os planetas b e c, de Rathcke et al. (2025), observados com o James Webb. Os valores foram lidos do NASA Exoplanet Archive.
- **Alpha Centauri**: a órbita de B em volta de A e os raios das duas de Akeson et al. (2021), *Precision Millimeter Astrometry of the α Centauri AB System* (The Astronomical Journal); a órbita de Proxima de Kervella, Thévenin e Lovis (2017), *Proxima's orbit around α Centauri* (Astronomy & Astrophysics); os planetas de Proxima de Faria et al. (2022), *A candidate short-period sub-Earth orbiting Proxima Centauri* (Astronomy & Astrophysics), pelo NASA Exoplanet Archive. O reconhecimento que o arquivo pede está na seção do censo dos exoplanetas, acima.

## O céu de outro sol, a escala 1:1 do censo e os trânsitos (r344)

- **Hipparcos, a nova redução** (Floor van Leeuwen, 2007, *Astronomy and Astrophysics*; ESA): a paralaxe de cada estrela do catálogo do planetário (ceu6.js), que dá a distância com que o céu é refeito visto de TRAPPIST-1 e de Proxima. Baixada do arquivo da ESA (gea.esac.esa.int, tabela public.hipparcos_newreduction). O número de cada estrela no ceu6.js é o do Hipparcos.
- **JPL Horizons** (NASA/JPL, ssd.jpl.nasa.gov): as posições de Mercúrio, de Vênus e do Sol em volta de cada trânsito, de 2003 a 2125, de onde sai a tabela do app (um polinômio por trânsito), e as posições vistas de Honolulu, Sydney, São Paulo e Lisboa com que os contatos foram conferidos.
- **O catálogo de trânsitos da NASA** (Fred Espenak, eclipse.gsfc.nasa.gov) serviu de conferência dos contatos vistos do centro da Terra. Nada dele é copiado.
- **NASA Exoplanet Archive** (tabela pscomppars): além do que o censo já trazia, o semi-eixo, a excentricidade e a hora do trânsito de cada planeta, com que a cena 1:1 de cada sistema é montada. This research has made use of the NASA Exoplanet Archive, which is operated by the California Institute of Technology, under contract with the National Aeronautics and Space Administration under the Exoplanet Exploration Program.
- **Alpha Centauri vista de Proxima**: a órbita de B em volta de A de Akeson et al. (2021); a distância do par de Kervella et al. (2017), *Proxima's orbit around α Centauri* (Astronomy and Astrophysics); a posição de B conferida contra a efeméride do *Sixth Catalog of Orbits of Visual Binary Stars* (U.S. Naval Observatory e Georgia State University). Os raios dos planetas de Proxima são estimativas pela massa mínima de Faria et al. (2022).
- **O que é escolha do app**: o giro do plano das órbitas de TRAPPIST-1 em volta da nossa visada, o plano e a fase dos planetas de Proxima, a rotação presa pela maré e o céu sem ar. A tela e o manual dizem isso.

## O céu de qualquer sistema, Kepler-16 e as anãs vizinhas (r345)

- **SIMBAD** (Centre de Données astronomiques de Strasbourg; consultado pelo espelho do Harvard-Smithsonian Center for Astrophysics): a lista das estrelas e anãs marrons a menos de 20 anos-luz (paralaxe maior que 163 milésimos de segundo de arco), com a posição, a distância, o tipo espectral e o brilho de cada uma, e quais têm planeta conhecido. This research has made use of the SIMBAD database, operated at CDS, Strasbourg, France.
- **Sixth Catalog of Orbits of Visual Binary Stars** (United States Naval Observatory): os elementos da órbita de Sírius B (Bond et al. 2017, *The Sirius System and Its Astrophysical Puzzles*, The Astrophysical Journal) e de Procyon B (Bond et al. 2015, *Hubble Space Telescope Astrometry of the Procyon System*, The Astrophysical Journal), e a efeméride com que a conta do app foi conferida.
- **Kepler-16**: Doyle et al. (2011), *Kepler-16: A Transiting Circumbinary Planet* (Science, 333, 1602): a órbita das duas estrelas, as massas, os raios e a órbita do planeta. O que o NASA Exoplanet Archive traz dessa tabela (o planeta, a estrela A e a época) foi conferido lá.
- **O que é escolha do app**: o dia de 24 horas dos mundos que não ficam presos pela maré, o posto imaginado em volta das estrelas sem planeta medido (na distância em que a estrela tem no céu o tamanho do nosso Sol), o chão de uma lua imaginada nos gigantes de gás, o céu sem ar e o plano das órbitas de perfil para nós nos sistemas que não transitam. A tela e o manual dizem isso.

## As estrelas de cada céu, as galáxias vizinhas e as estrelas no tamanho real (r346)

- **Gaia DR3** (European Space Agency), pelo arquivo público gea.esac.esa.int: as estrelas do céu visto de 25 sistemas (tools/ceuviz.js). Do catálogo saem a posição, a paralaxe, a magnitude G e a cor BP-RP de 287 mil estrelas do céu inteiro (até G 9,5, paralaxe maior que 0,45 milésimo de segundo de arco) e, em volta de cada sistema, as mais fracas que só brilham de perto. This work has made use of data from the European Space Agency (ESA) mission Gaia (https://www.cosmos.esa.int/gaia), processed by the Gaia Data Processing and Analysis Consortium (DPAC, https://www.cosmos.esa.int/web/gaia/dpac/consortium). Funding for the DPAC has been provided by national institutions, in particular the institutions participating in the Gaia Multilateral Agreement.
- **A conversão de brilho**: a magnitude visual a partir do G e do BP-RP pela relação de Riello et al. (2021, *Gaia Early Data Release 3: Photometric content and validation*). As estrelas brilhantes demais para o Gaia medir bem vêm do catálogo de Yale com a distância do Hipparcos (já citados acima).
- **O que a lista não mede**: a poeira entre as estrelas (o brilho visto de lá supõe a mesma poeira do caminho até aqui, e por isso as listas dos sistemas mais distantes saem menores do que o céu de lá deve ter); e a profundidade de cada estrela tem o erro da paralaxe, que a 1.800 anos-luz chega a 15 ou 30 anos-luz. A lista vale como retrato do céu de lá, não estrela por estrela. A tela diz quantas estrelas o catálogo mostra.
- **Sírius e Procyon**: as massas, os raios e a órbita de Bond et al. (2017 e 2015), já citados na seção do r345; a razão das massas põe cada estrela no seu lado do centro comum.
- **As galáxias vizinhas**: a inclinação e o ângulo de posição de Andrômeda (77 e 38 graus, os valores clássicos de de Vaucouleurs 1958) e os da Grande Nuvem de Magalhães (van der Marel e Cioni 2001, *Magellanic Cloud Structure from Near-Infrared Surveys*, The Astronomical Journal). A posição do evento PA-99-N2 é a de Paulin-Henriksson et al. (2003, Astronomy and Astrophysics, 405, 15); as de 30 Doradus, SN 1987A, NGC 346, do núcleo de M31 e de Mayall II são as de catálogo (SIMBAD).
- **O que é escolha do app**: o desenho das galáxias vizinhas (pontos sorteados num disco, com a barra das Nuvens e o bojo, o anel e os braços de Andrômeda); a profundidade de cada lugar dentro da galáxia dele (a distância que a ficha do atlas diz); as órbitas de planetas do nosso Sol desenhadas em volta das estrelas sozinhas, só para dar a medida (o rótulo diz que são de casa); e o plano da cena de Sírius e de Procyon, que é o da órbita das duas.

## As estrelas com nome, as galáxias de verdade e os discos de poeira (r350)

- **d3-celestial** (Olaf Frohn, licença BSD-3): o nome próprio, a letra grega e o número de Flamsteed de cada estrela (starnames.json), o mesmo projeto de onde vêm as 5 mil estrelas do planetário.
- **Hipparcos e Gaia** (European Space Agency), pelo arquivo público gea.esac.esa.int: o número HD e o tipo espectral de cada estrela (o catálogo Hipparcos original), e a tabela que liga cada estrela do Gaia DR3 ao número dela no Hipparcos. O reconhecimento do Gaia está na seção do r346.
- **As galáxias próximas**: *Updated Nearby Galaxy Catalog* (Karachentsev, Makarov e Kaisina 2013, The Astronomical Journal, 145, 101), 869 galáxias com a distância medida; e o *2MASS Redshift Survey* (Huchra et al. 2012, The Astrophysical Journal Supplement Series, 199, 26), de onde vêm outras 6 mil, com a distância pela velocidade de afastamento. Os dois pelo arquivo HEASARC da NASA (Goddard Space Flight Center). This research has made use of data and/or software provided by the High Energy Astrophysics Science Archive Research Center (HEASARC), which is a service of the Astrophysics Science Division at NASA/GSFC.
- **Triângulo, Redemoinho e Sombrero**: a distância é a que a ficha do atlas dá; a inclinação do Triângulo (54 graus) com o lado noroeste mais perto (Cioni et al. 2008), a do Redemoinho (24 graus) e a do Sombrero (84 graus). A posição de NGC 604, da NGC 5195 e do M51-ULS-1 é a de catálogo.
- **NGC 604**: os números são os das notas da NASA e da ESA sobre as imagens do telescópio James Webb de março de 2024.
- **Vega**: o raio, a forma e a rotação de Monnier et al. (2012), pela tabela de Hurt et al. (2021, *A Decade of Radial-velocity Monitoring of Vega and New Limits on the Presence of Planets*, The Astronomical Journal, 161, 157), que também dá o candidato a planeta; o disco, de Su et al. (2024, *Imaging of the Vega Debris System using JWST/MIRI*, The Astrophysical Journal, 977, 277).
- **Fomalhaut**: o anel de fora de MacGregor et al. (2017, ALMA); o cinturão do meio, a falha e o disco de dentro de Gáspár et al. (2023, *Spatially resolved imaging of the inner Fomalhaut disk using JWST/MIRI*, Nature Astronomy, 7, 790); a posição e o crescimento da nuvem Fomalhaut b de Gáspár e Rieke (2020, *New HST data and modeling reveal a massive planetesimal collision around Fomalhaut*, PNAS, 117, 9712).
- **O que é escolha do app**: o desenho de cada galáxia (pontos sorteados na forma dela); o brilho das faixas de poeira, que segue a descrição dos artigos e não uma fotometria; o rumo da nuvem de Fomalhaut em relação ao anel (aproximado); o raio do candidato a planeta de Vega, que ninguém mediu; e as galáxias dos aglomerados de Virgem, Fornalha, Perseu e Coma, postas na distância do aglomerado.

## As galáxias com nome, o halo de aglomerados e as nebulosas no tamanho real (r351)

- **Os aglomerados globulares**: a base de dados de Holger Baumgardt (Universidade de Queensland, people.smp.uq.edu.au/HolgerBaumgardt/globular): a posição e a distância de Baumgardt e Vasiliev (2021, *Accurate distances to Galactic globular clusters through a combination of Gaia EDR3, HST, and literature data*, Monthly Notices of the Royal Astronomical Society, 505, 5957), a massa, o raio que contém metade da luz e o raio de maré. Os nomes populares e a quantidade de metais são do catálogo de Harris (1996, The Astronomical Journal, 112, 1487; edição de 2010), pelo arquivo HEASARC da NASA.
- **Os nomes das galáxias do fundo**: a coluna de outros nomes do *2MASS Redshift Survey* (Huchra et al. 2012), pelo mesmo arquivo. This research has made use of data and/or software provided by the High Energy Astrophysics Science Archive Research Center (HEASARC), which is a service of the Astrophysics Science Division at NASA/GSFC.
- **As nebulosas**: a distância é a que a ficha de cada uma dá; a largura é a medida no céu (o tamanho aparente de catálogo) levada a essa distância. O anel da SN 1987A tem o raio e a inclinação medidos pelo telescópio Hubble.
- **As galáxias famosas**: a distância, o tamanho, a inclinação e o ângulo de posição são os de catálogo; o comprimento do jato de M87 é o das imagens do Hubble.
- **O que é escolha do app**: o desenho de cada nebulosa, aglomerado e galáxia é feito de pontos sorteados dentro das medidas, não é uma fotografia nem uma reconstrução ponto a ponto; a profundidade de cada nuvem (o que fica na frente e atrás) só é medida em poucas, e nas outras é suposta; as cores seguem a aparência das fotos conhecidas, que também são realçadas; e a distância das galáxias do fundo tirada da velocidade de afastamento erra uns 10 por cento, mais nas próximas.

## As supernovas históricas e os aglomerados abertos (r352)

- **As estrelas dos aglomerados** (Híades, Plêiades, Presépio, Duplo de Perseu e Caixa de Joias): o catálogo Gaia DR3, da European Space Agency, pelo arquivo público gea.esac.esa.int. Quem é de cada aglomerado foi escolhido aqui pela paralaxe e pelo movimento (tools/abertos.js). This work has made use of data from the European Space Agency (ESA) mission Gaia (https://www.cosmos.esa.int/gaia), processed by the Gaia Data Processing and Analysis Consortium (DPAC). Seis estrelas têm a posição de catálogo, porque são brilhantes demais para o Gaia ou duplas que o enganam.
- **A velocidade das Híades no espaço**: Reino et al. (2018, *A Gaia study of the Hyades open cluster*, Monthly Notices of the Royal Astronomical Society, 477, 3197).
- **Cassiopeia A e Tycho**: as distâncias de Reed et al. (1995) e de Neumann et al. (2024, *Echo Location: Distances to Galactic Supernovae From ASAS-SN Light Echoes and 3D Dust Maps*, arXiv 2407.14584); o tipo de cada uma, pelos ecos de luz de Krause et al. (2008).
- **Kepler**: o tamanho, a forma e a distância, da revisão de Vink (2017, *Supernova 1604, Kepler's supernova, and its remnant*, arXiv 1612.06905).
- **SN 1006**: a distância e o brilho máximo de Winkler, Gupta e Long (2003, *The SN 1006 Remnant*, The Astrophysical Journal, 585, 324).
- **Os relatos de quem viu, e os números das fichas dos aglomerados**: os artigos da Wikipédia em inglês sobre cada um, com as referências de lá.
- **O que é escolha do app**: o desenho de cada resto (pontos sorteados na forma dele, com cores parecidas com as das imagens de raios X, que também são falsas); e a profundidade das estrelas do Duplo de Perseu e da Caixa de Joias, sorteada com a largura que os aglomerados têm no céu.

## O modo A BORDO (r353)

- **As quatro fotos** (pasta fotos/), todas da NASA, em domínio público: O nascer da Terra (AS08-14-2383, Apollo 8, William Anders, 24 de dezembro de 1968), A bolinha azul (AS17-148-22727, Apollo 17, 7 de dezembro de 1972), O pálido ponto azul (PIA23645, Voyager 1, 14 de fevereiro de 1990, NASA/JPL-Caltech, na versão reprocessada de 2020) e O pôr da Terra (art002e021278, Artemis II, 6 de abril de 2026). O instante e o lugar de cada uma são os das legendas da NASA.
- **As luzes das cidades de noite**: a camada VIIRS City Lights 2012, pelo mesmo serviço GIBS da NASA das outras fotos de satélite (We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Observing System Data and Information System (EOSDIS)).
- **O lugar das naves**: as mesmas rotas da linha do tempo (JPL Horizons e a integração do tools/lunar.js) e os mesmos elementos de órbita do CelesTrak.
- **O que é escolha do app**: as molduras (janela, cúpula, mira de câmera, escudo) são desenhos inspirados nas naves, não réplicas; o olhar vira sozinho para o assunto, e não segue a atitude histórica da nave; a fase do James Webb no halo em volta de L2 é desenhada.

## O pouso visto do módulo, os momentos e a família de Andrômeda (r355)

- **A descida da Apollo 11**: a tabela 1 de *Apollo Experience Report: Mission Planning for Lunar Module Descent and Ascent* (Floyd V. Bennett, NASA TN D-6846, 1972), em domínio público: a altura e a velocidade do módulo do acendimento do motor ao chão. A Apollo 17 usa a mesma tabela, deslocada para o lugar e a hora dela. As órbitas e as horas são as dos relatórios das missões.
- **O chão**: o mosaico da câmera de grande campo da sonda LRO (NASA, Goddard e Universidade Estadual do Arizona), pelo NASA Trek, com 83 metros por ponto.
- **As galáxias satélites de Andrômeda**: o mesmo Local Volume Database, versão 1.1.3 (Pace 2025, arXiv 2411.07424), em domínio público (CC0).
- **As histórias**: o passado da M32 de D'Souza e Bell (2018, arXiv 1807.08819); a fusão da Andrômeda II de Amorisco, Evans e van de Ven (2014, arXiv 1402.5142); a Andrômeda XXXV de Arias et al. (2025, arXiv 2502.19516); a família torta para o nosso lado de Kanehisa, Pawlowski e Libeskind (2025, arXiv 2504.08047); o plano fino de Ibata et al. (2013, arXiv 1301.0446). As outras vêm dos artigos da Wikipédia em inglês, com as referências de lá.
- **O que é escolha do app**: as crateras com menos de uns 200 metros no chão visto do módulo são calculadas, não fotografadas; a janela é um desenho, não uma réplica; cada momento anda mais depressa do que foi, e o texto diz quanto; as estrelas das galáxias são sorteadas dentro das medidas.

## As galáxias satélites e as correntes de estrelas (r354)

- **As galáxias satélites**: o Local Volume Database, versão 1.1.3 (Pace 2025, *The Local Volume Database: a library of the observed properties of nearby dwarf galaxies and star clusters*, arXiv 2411.07424; github.com/apace7/local_volume_database), em domínio público (CC0): a posição, a distância, o tamanho, a forma, o brilho, os metais, a massa e a velocidade de cada uma, com os artigos originais citados lá.
- **O traçado das correntes**: a biblioteca galstreams (Mateu 2023, *galstreams: A library of Milky Way stellar stream footprints and tracks*, Monthly Notices of the Royal Astronomical Society, 520, 5225; github.com/cmateu/galstreams), licença BSD de 3 cláusulas: Sagitário de Antoja et al. (2020), a Órfã e Chenab de Koposov et al. (2023) e a GD-1 de Ibata et al. (2021). As falhas e o galho da GD-1 são os de Price-Whelan e Bonaca (2018).
- **As histórias**: os artigos da Wikipédia em inglês sobre cada galáxia e cada corrente, com as referências de lá; a dona da Corrente Órfã e a Grou II, do próprio Koposov et al. (2023, *S5: Probing the Milky Way and Magellanic Clouds potentials with the 6-D map of the Orphan-Chenab stream*, arXiv 2211.04495).
- **O que é escolha do app**: as estrelas de cada anã e de cada corrente são sorteadas dentro das medidas; a profundidade de cada anã é suposta igual à largura; o traçado de Sagitário foi puxado até 8 por cento para encostar no corpo da galáxia, que outro artigo mede mais perto; e a quantidade de estrelas ao longo da fita é desenhada.

## O relógio da galáxia (r356)

- **O modelo**: Sawala et al. (2025), *Apocalypse When? No Certainty of a Milky Way - Andromeda Collision* (arXiv 2408.00064): as massas, os halos e o atrito das cinco galáxias, e a conclusão de que a colisão é meio a meio nos próximos 10 bilhões de anos.
- **As medidas de hoje**: o movimento de Andrômeda de Salomon et al. (2021, arXiv 2012.09204), o do Triângulo de van der Marel et al. (2019, arXiv 1805.04079), o das Nuvens de Magalhães de Kallivayalil et al. (2013, arXiv 1301.0832).
- **As anãs**: o Local Volume Database, versão 1.1.3 (Pace 2025, arXiv 2411.07424), em domínio público (CC0).
- **Os aglomerados**: o movimento e as órbitas da tabela de Holger Baumgardt e colegas (people.smp.uq.edu.au/HolgerBaumgardt/globular), com as medidas do satélite Gaia de Vasiliev e Baumgardt (2021, arXiv 2102.09568). A mesma tabela serve de prova: as órbitas calculadas aqui batem com as publicadas lá.
- **A queda da Grande Nuvem**: Cautun et al. (2019, arXiv 1809.09116). **A fusão e o destino do Sol**: van der Marel et al. (2012, arXiv 1205.6865), a simulação com que a fusão daqui foi ajustada. **O Sol gigante**: Schröder e Smith (2008, arXiv 0801.4031).
- **O que é desenho**: os braços das galáxias e o lugar de cada estrela. O movimento de cada uma, a partir da hora em que as galáxias se deformam, é calculado.

## O céu através dos milênios (r357)

- **O giro do eixo da Terra**: Vondrák, Capitaine e Wallace (2011), *New precession expressions, valid for long time intervals*, Astronomy & Astrophysics 534, A22. Os coeficientes são os da biblioteca ERFA (github.com/liberfa/erfa, licença BSD de três cláusulas), derivada com permissão da biblioteca SOFA da União Astronômica Internacional; o código daqui não é da SOFA nem é endossado por ela.
- **O movimento das estrelas**: a nova redução do Hipparcos (van Leeuwen 2007), pelo arquivo da Agência Espacial Europeia. **A velocidade com que vêm ou vão**: o satélite Gaia (DR3, ESA/Gaia/DPAC) e o Bright Star Catalogue, quinta edição (Hoffleit e Warren 1991, Universidade Yale).
- **Alpha Centauri**: o movimento do centro de massa do par, de Kervella, Thévenin e Lovis (2017, arXiv 1611.03495).
- **O encaixe da figura de hoje sobre a de outro tempo**: Horn (1987), *Closed-form solution of absolute orientation using unit quaternions*.

## A vida do Sol (r358)

- **O brilho, o tamanho, a massa e o destino dos planetas**: Schröder e Smith (2008), *Distant future of the Sun and Earth revisited*, Monthly Notices of the Royal Astronomical Society 386, 155 (arXiv 0801.4031), com a perda de massa de Schröder e Cuntz (2005).
- **O caminho entre um ponto e outro**: a trilha de uma massa solar do projeto MIST, versão 1.2 (Dotter 2016; Choi et al. 2016), calculada com o código MESA (Paxton et al. 2011, 2013, 2015).
- **O esfriamento da anã branca**: as tabelas da Universidade de Montréal (Bédard, Bergeron, Brassard e Fontaine 2020).
- **A zona habitável**: os limites de Kasting, Whitmire e Reynolds (1993), levados com a raiz do brilho, como no artigo de Schröder e Smith.

## Mais 23 mundos por dentro, e o eclipse por cidade (r368)

- **Calisto**: Galileo, com a releitura de 2025 dos dados magnéticos (oceano muito provável). **Mimas**: Lainey et al. (Nature, 2024), o oceano jovem. **Dione**: Beuthe et al. (2016). **Reia**: Tortora et al. (2016). **Tétis, Jápeto e Hipérion**: as massas e as formas da Cassini.
- **Ariel, Umbriel, Titânia, Oberon e Miranda**: Castillo-Rogez et al. (2023) e as massas de Jacobson (2014). **Tritão**: Voyager 2. **Caronte**: New Horizons.
- **Ceres e Vesta**: Dawn (Park et al. 2016; Ermakov et al. 2017; para Vesta, também a releitura de 2025, que tira dela o núcleo grande). **Éris**: Nimmo e Brown (2023). **Haumea**: Dunham et al. (2019). **Makemake**: a massa pela lua dele (2025).
- **Fobos e Deimos**: Mars Express e Hope. **Bennu**: Scheeres et al. (2020), OSIRIS-REx. **O cometa 67P**: Pätzold et al. (Nature, 2016), Rosetta.
- **O que é calculado e o que é palpite**: cada mundo diz, na primeira linha da tela, se o corte vem de tremores, de sondas, de conta ou de palpite.
- **O Sol visto de Vênus, de Marte e de Europa**: o tamanho dele sai da mesma tabela da vida do Sol (Schröder e Smith 2008); as paisagens são ilustração, e o oceano antigo de Vênus é uma hipótese (Way e Del Genio 2020).
- **Os horários do eclipse em cada cidade**: a conta é do app, com a Lua presa às posições do JPL Horizons em 38 eclipses solares de 2023 a 2039 (tools/eclipses.js). Conferido com o Sol e a Lua do JPL vistos de cada lugar: em Porto Alegre, Rio de Janeiro, Recife e Manaus o começo, o máximo e o fim ficam a menos de 20 segundos; em Santa Vitória do Palmar, no Chuí e em Punta del Este a duração do anel fica a menos de 3.

## Os anéis de Saturno de perto (r367)

- **A transparência dos anéis, de quilômetro em quilômetro**: a passagem da estrela Beta Centauri por trás deles em 18 de agosto de 2008, medida pelo espectrógrafo ultravioleta da Cassini (UVIS; Colwell et al. 2010), PDS Ring-Moon Systems Node, volume COUVIS_8001. NASA/JPL/University of Colorado.
- **As esteiras de Pã e de Dafne**: a teoria da passagem de Julian e Toomre (1966) e de Showalter et al. (1986), com as massas de Porco et al. (2007) e Weiss et al. (2009). O tamanho das luas: Buratti et al. (2019).
- **O tamanho dos blocos e a espessura do anel**: Zebker, Marouf e Tyler (1985) e Cuzzi et al. (2009).
- **As fotos**: NASA/JPL-Caltech/Space Science Institute, PIA11142, PIA11668, PIA21627, PIA21436 e PIA21056.

## Por dentro dos mundos (r366)

- **Terra**: o modelo PREM (Dziewonski e Anderson 1981). **Lua**: Briaud et al. (2023). **Mercúrio**: Genova et al. (2019), MESSENGER. **Vênus**: os modelos reunidos por Smrekar et al. (2018). **Marte**: a missão InSight, com Khan et al. e Samuel et al. (2023) e o núcleo sólido de Bi et al. (Nature, 2025).
- **Júpiter e Saturno**: os núcleos borrados de Wahl et al. (2017), Juno, e de Mankovich e Fuller (2021), Cassini. **Urano e Netuno**: os modelos reunidos por Helled et al. (2020).
- **Io**: Park et al. (Nature, 2024), Juno. **Europa**: Levin et al. (2025), Juno. **Ganimedes**: Vance et al. (2018). **Titã**: Petricca et al. (Nature, 2025), Cassini. **Encélado**: Thomas et al. (2016) e Postberg et al. (2023). **Plutão**: Nimmo et al. (2016), New Horizons.
- **Sol**: o modelo solar padrão (Bahcall, Serenelli e Basu 2005).

## As descidas em outros mundos (r365)

- **Huygens, em Titã**: a trajetória reconstruída pelo grupo de trajetória da descida (PDS, HPDTWG_0001), a temperatura e a pressão medidas pelo HASI (HPHASI_0001; Fulchignoni et al. 2005) e os mosaicos do chão feitos por Erich Karkoschka com as fotos do DISR (HPDISR_0001; ESA/NASA/JPL/University of Arizona). A foto do chão: PIA07232.
- **Perseverance, em Marte**: a entrada, JPL Horizons; os números da descida, NASA/JPL-Caltech. O chão: o mosaico colorido das Viking (NASA Trek), e os mosaicos CTX e HiRISE que a nave usou para escolher o lugar (USGS Astrogeology, NASA/JPL/MSSS, NASA/JPL/University of Arizona). O recado do paraquedas: NASA/JPL-Caltech. As fotos: PIA24428 e PIA24430.
- **Venera 13, em Vênus**: a atmosfera de referência internacional de Vênus (Seiff et al. 1985); os horários e as medidas do pouso, da literatura da missão. O chão: o radar da Magellan (NASA/JPL/USGS).
- **A sonda da Galileo, em Júpiter**: as tabelas do Atmospheric Structure Instrument (PDS, GP_0001; Seiff et al. 1998).

## O álbum das fotos famosas (r364)

- **As fotos** (NASA, domínio público; uso de imagens da NASA/JPL-Caltech com crédito): a Terra da Apollo 11 (AS11-36-5355, 17 de julho de 1969) e a Lua inteira (AS11-44-6667, 22 de julho de 1969), NASA; a Terra e a Lua juntas, a Voyager 1 em Júpiter com Io e Europa, o adeus a Saturno, o adeus a Urano, e Netuno com Tritão, NASA/JPL-Caltech; Titã na frente de Saturno e O Dia em que a Terra Sorriu, NASA/JPL-Caltech/Space Science Institute; Plutão, NASA/JHUAPL/SwRI; o eclipse visto da Orion, NASA (Artemis II), clareado aqui. O código de cada uma está na legenda dela, no app.
- **O mapa de Plutão**: NASA/JHUAPL/SwRI, PIA11707 (New Horizons, 2015); o sul que a sonda não viu foi preenchido com a cor vizinha.
- **A posição das naves, das luas e dos planetas para medir cada foto**: JPL Horizons.
- **O caminho da câmera nas viagens longas**: van Wijk e Nuij (2003), *Smooth and efficient zooming and panning*.

## A volta da Águia e a Apollo 13 atrás da Lua (r359)

- **A subida da Apollo 11**: as velocidades e as alturas lidas no rádio durante o voo, do *Apollo 11 Lunar Surface Journal*, capítulo *The Return to Orbit* (Eric M. Jones, NASA). **O encontro e a acoplagem**: as horas do *Apollo 11 Flight Journal* (W. David Woods, Ken MacTaggart e Frank O'Brien, NASA).
- **A Apollo 13**: a passagem atrás da Lua, do *Apollo 13 Flight Journal* (W. David Woods, Johannes Kemppanen, Frank O'Brien, Alexander Turhanov e Lennox J. Waugh, NASA).
- **A foto TODOS MENOS UM**: Michael Collins, NASA AS11-44-6642, 21 de julho de 1969, domínio público.
- **O que é escolha do app**: o módulo visto da janela é um desenho com as medidas de verdade; o giro dele foi ajustado para passar pela posição da foto; o olhar abaixo da Terra é o enquadramento de Collins.

## A Terra através das eras (r360)

- **O relevo dos últimos 540 milhões de anos**: Scotese e Wright (2018), *PALEOMAP Paleodigital Elevation Models (PaleoDEMS) for the Phanerozoic*, zenodo.org/records/5460860, licença CC BY 4.0. Os mapas foram reduzidos a um ponto por grau e a um byte por ponto.
- **O giro e o contorno das placas, do passado e do futuro**: Scotese (2016), *PALEOMAP PaleoAtlas for GPlates*, zenodo.org/records/10596610, licença CC BY 4.0.
- **A temperatura média**: Scotese et al. (2021), *Phanerozoic paleotemperatures*, pela cópia do projeto PhanDA (Judd et al. 2024), licença CC BY 4.0.
- **O lugar antigo das cidades, para conferir**: o serviço do GPlates (gws.gplates.org), da Universidade de Sydney.
- **O que é escolha do app**: a cor da terra, o deserto, o verde e a borda do gelo são desenho, com as datas dos estudos. Antes de 540 milhões de anos e no futuro, o relevo é o do mapa mais próximo, levado pelas placas. A próxima Pangeia é uma hipótese entre outras.
- **As fotos Nascer da Terra e Pôr da Terra**: o instante e o enquadramento foram medidos nas próprias imagens (NASA AS08-14-2383 e ART002E021278).

## O zoom até o buraco negro (r361)

- **As órbitas das estrelas S**: Gillessen et al. (2017), *An Update on Monitoring Stellar Orbits in the Galactic Center*, arXiv 1611.09144, tabela 3; e, para S2, S29, S38 e S55, a colaboração GRAVITY (2022), *Mass distribution in the Galactic Center based on interferometric astrometry of multiple stellar orbits*, arXiv 2112.07478, de onde vêm também a massa (4,297 milhões de sóis) e a distância (8.277 parsecs).
- **O giro e a inclinação do gás**: a colaboração GRAVITY (2023), *Polarimetry and astrometry of NIR flares as event horizon scale, dynamical probes for the mass of Sgr A**, arXiv 2307.11821.
- **O tamanho do anel, para conferir, e as cores**: a colaboração Event Horizon Telescope (2022), *First Sagittarius A* Event Horizon Telescope Results. I*, arXiv 2311.08680.
- **O que é escolha do app**: o gás é desenho, e gira 90 vezes mais depressa do que de verdade; o buraco negro da conta não gira; as estrelas do bojo e do aglomerado do meio são sorteadas nas larguras medidas.

## O céu das luas (r362)

- **Os lugares de cada lua** (nome, latitude e longitude): o *Gazetteer of Planetary Nomenclature* da União Astronômica Internacional, mantido pelo USGS Astrogeology Science Center. Domínio público.
- **As posições para conferir**: JPL Horizons, com o observador no chão de cada mundo.
- **O giro dos planetas**: Archinal et al. (2018), *Report of the IAU Working Group on Cartographic Coordinates and Rotational Elements: 2015*.
- **O que é escolha do app**: o chão é desenho, na cor medida de cada mundo; Urano, Plutão e Caronte são pintados; a forma das plumas é desenho, com a altura que as sondas mediram.

## A bolha de rádio (r363)

- **Quantas estrelas existem de verdade**: Gaia Collaboration, Smart et al. (2021), *Gaia Early Data Release 3: The Gaia Catalogue of Nearby Stars* (331.312 objetos até 100 parsecs).
- **Até onde a Terra se ouve**: Sheikh et al. (2025), *Earth Detecting Earth*.
- **As estrelas e os planetas**: Yale Bright Star Catalogue, Hipparcos (van Leeuwen 2007), SIMBAD e NASA Exoplanet Archive, os mesmos do resto do mapa.
- **As datas**: NASA (Apollo 11, Across the Universe), Projeto Diana (US Army Signal Corps, 1946), Observatório de Arecibo (mensagem de 1974), TV Tupi (18 de setembro de 1950).
- **O que é escolha do app**: quais transmissões entram; a cor; e mostrar como bolha tudo o que foi transmitido para todos os lados, mesmo quando o sinal é fraco demais para ser ouvido longe.
