/* UNIVERSATLAS · fichas em INGLÊS (r233, r238 e r239: o Sistema Solar inteiro).
   Carregado só quando LANG === 'en' (document.write no bloco 1). Cada chave é
   o id do corpo; os campos presentes SUBSTITUEM os da ficha em português
   (kind, quick, sections, facts, fict, exLuas, moonsMeta). Números no formato
   inglês (ponto decimal, vírgula de milhar). Sem emoji, sem travessão. */
window.DADOS_EN = {
sol: {
  kind: 'Yellow dwarf',
  quick: [['TYPE','G2V'],['RADIUS','1 R☉'],['SURF. TEMP.','5,505 °C'],['ROTATION','25 to 35 d'],['AGE','4.6 billion years'],['PLANETS','8']],
  sections: [
    {t:'STRUCTURE', rows:[['Diameter','1.39 million km (109 Earths)'],['Mass','1.99 × 10³⁰ kg'],['Density','1.41 g/cm³'],['Gravity','28 g'],['Core temp.','15 million °C']]},
    {t:'ROTATION', rows:[['Type','Differential (prograde)'],['Equator','~25 days'],['Poles','~35 days'],['Lap around the galaxy','~230 million years']]},
    {t:'RECORD', rows:[['Composition','73% H · 25% He'],['Consumption','4 million t of mass per second'],['Remaining life','~5 billion years'],['Population','0 (we hope)']]},
    {t:'THE SOLAR CYCLE', rows:[['The rhythm','Activity rises and falls every ~11 years: Schwabe noticed it in 1843 by counting sunspots. The magnetic field flips every cycle, so the full cycle is 22 years (the Hale cycle)'],['The number','The Wolf number, since 1749: 10 per group plus 1 per spot, the longest continuous series in science'],['Cycle 25','Began in December 2019; the maximum came in 2024, well above the 115 predicted in 2019; the next minimum is expected around 2030'],['Maximum and minimum','At maximum, dozens of groups, X-class flares and auroras at low latitudes (in May 2024 they reached southern Brazil); at minimum, weeks without a single spot'],['The Maunder Minimum','From 1645 to 1715 there were almost no sunspots, in the middle of the Little Ice Age; the link to climate is still debated'],['Carrington','The largest recorded storm, September 1859, near the maximum of cycle 10: auroras in the Caribbean and telegraphs shorting out']]}
  ],
  facts: ['It holds 99.86% of all the mass in the Solar System.', 'Light made in the core takes up to 100,000 years to escape to the surface, and only 8.3 min to reach Earth.', 'In ~5 billion years it becomes a red giant and swallows Mercury and Venus.'],
  fict: 'Star Trek: "Sol III" is what Starfleet calls Earth.'
},
mercurio: {
  kind: 'Rocky',
  quick: [['GRAVITY','0.38 g'],['MEAN TEMP.','167 °C'],['SOLAR DAY','176 d'],['YEAR','88 d'],['MOONS','0'],['WATER','polar ice']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the Sun','57.9 million km (0.39 AU)'],['Year','88 Earth days'],['Sidereal day','58.6 days'],['Solar day','176 days'],['Rotation type','Prograde · 3:2 resonance'],['Orbital speed','47.4 km/s'],['Axial tilt','0.03°'],['Seasons','Practically none']]},
    {t:'STRUCTURE', rows:[['Diameter','4,879 km'],['Mass','3.30 × 10²³ kg'],['Density','5.43 g/cm³'],['Area','74.8 million km²'],['Core','Iron · ~85% of the radius']]},
    {t:'CLIMATE & ATMOSPHERE', rows:[['Day temp.','up to 430 °C'],['Night temp.','down to −180 °C'],['Atmosphere','Thin exosphere (O₂, Na, H)'],['Pressure','~0 atm'],['Water','Ice in polar craters']]},
    {t:'RECORD', rows:[['Discovered','Antiquity (naked eye)'],['Missions','Mariner 10 · MESSENGER · BepiColombo (arrives in 2026)'],['Population','0']]},
    {t:'LINK & TRAVEL', rows:[['Sunlight to here','3.2 min'],['Probe from Earth','~7 years (BepiColombo)']]}
  ],
  facts: ['The largest temperature swing in the system: 610 °C between day and night.', 'A solar day (176 d) lasts longer than the year (88 d): you can watch the Sun rise, "go back" and rise again.', 'Even being the closest to the Sun, it is not the hottest planet. Venus is.'],
  fict: null
},
venus: {
  kind: 'Rocky',
  quick: [['GRAVITY','0.90 g'],['MEAN TEMP.','464 °C'],['SOLAR DAY','117 d'],['YEAR','225 d'],['MOONS','0'],['WATER','no']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the Sun','108.2 million km (0.72 AU)'],['Year','225 days'],['Sidereal day','243 days'],['Solar day','117 days'],['Rotation type','RETROGRADE, the Sun rises in the west'],['Orbital speed','35.0 km/s'],['Axial tilt','177° (upside down)'],['Seasons','No']]},
    {t:'STRUCTURE', rows:[['Diameter','12,104 km'],['Mass','4.87 × 10²⁴ kg'],['Density','5.24 g/cm³'],['Area','460.2 million km²'],['Terrain','Volcanoes and lava plains']]},
    {t:'CLIMATE & ATMOSPHERE', rows:[['Day temp. ≈ night','~464 °C (greenhouse effect)'],['Atmosphere','96.5% CO₂ · 3.5% N₂'],['Clouds','Sulfuric acid'],['Pressure','92 atm (900 m under the sea)'],['Water','Traces of vapor']]},
    {t:'THE VENERA PROBES', rows:[['The challenge','Landing somewhere with 464 °C and 92 atmospheres, which crushes and cooks anything'],['Venera 3 (1966)','First human object to touch another planet, even though it crashed'],['Venera 7 (1970)','First successful landing on another planet. It transmitted for 23 minutes, lying on its side.'],['Venera 9 (1975)','Sent the first photo ever taken from the surface of another planet: flat rocks and an orange sky'],['Venera 13 (1982)','Color photos and sound. It survived 127 minutes when it was designed to last 32.'],['The price','Each probe melted in little more than an hour, and the Soviets sent more than a dozen']]},
    {t:'RECORD', rows:[['Discovered','Known since Antiquity, and called a star for a long time'],['The historic mistake','Because of the clouds, many people imagined a tropical, swampy world underneath'],['Magellan (1990)','Mapped 98% of the surface with radar, through the clouds'],['Akatsuki','The Japanese probe that missed its orbit insertion in 2010 and managed to enter orbit five years later'],['The future','NASA\'s VERITAS and DAVINCI, and Europe\'s EnVision, go back there in the 2030s']]},
    {t:'LINK & TRAVEL', rows:[['Sunlight to here','6.0 min'],['Probe from Earth','~4 months']]}
  ],
  facts: ['The Venera probes took color photos of the surface of another planet in 1982, and melted little more than an hour later.', 'The first image ever made of the ground of another planet came from here, in 1975.', 'The hottest planet in the system, hot enough to melt lead.', 'It spins so slowly that the sidereal day (243 d) is longer than the year (225 d).', 'After the Sun and the Moon, it is the brightest object in our sky (the "Morning Star").'],
  fict: 'The Expanse: the "Arboghast incident" happens in orbit around Venus.'
},
terra: {
  kind: 'Rocky · habitable',
  quick: [['GRAVITY','1 g'],['MEAN TEMP.','15 °C'],['DAY','24 h'],['YEAR','365.25 d'],['MOONS','1'],['WATER','71%']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the Sun','149.6 million km (1 AU)'],['Year','365.25 days'],['Sidereal day','23 h 56 min'],['Solar day','24 h'],['Rotation type','Prograde'],['Orbital speed','29.8 km/s'],['Axial tilt','23.4°'],['Seasons','Yes, 4, caused by the tilt']]},
    {t:'STRUCTURE', rows:[['Diameter','12,742 km'],['Mass','5.97 × 10²⁴ kg'],['Density','5.51 g/cm³ (the highest in the system)'],['Area','510 million km²'],['Plate tectonics','Yes, the only confirmed case']]},
    {t:'CLIMATE & ATMOSPHERE', rows:[['Lowest temp. recorded','−89 °C (Antarctica)'],['Highest temp. recorded','57 °C'],['Atmosphere','78% N₂ · 21% O₂ · 1% Ar'],['Pressure','1 atm'],['Water','71% of the surface · liquid']]},
    {t:'RECORD', rows:[['Discovered','·'],['Life','The only planet known to have life'],['Population','8.1 billion humans'],['Artificial satellites','~10,000 active']]},
    {t:'LINK & TRAVEL', rows:[['Sunlight to here','8.3 min'],['You are here','☉']]},
    {t:'THE METEOR SHOWERS', rows:[['What it is','Every shooting star of a shower is a grain of comet (or asteroid) burning 80 km up: Earth crosses the same stream of dust every year, on the same date'],['Quadrantids · JAN 3','Short and intense, up to 120 per hour; the parent is asteroid 2003 EH1, probably an extinct comet'],['Lyrids · APR 22','The oldest recorded shower (687 BC); dust of comet Thatcher, which only returns in 2276'],['Eta Aquariids · MAY 6','The grains of Halley, fast (66 km/s), best from the southern hemisphere before dawn'],['Perseids · AUG 12','The most famous: some 100 per hour, dust of Swift-Tuttle, the Tears of Saint Lawrence'],['Draconids · OCT 8','Slow and treacherous: almost nothing most years, storms in 1933 and 1946; dust of Giacobini-Zinner'],['Orionids · OCT 21','The second visit of Halley in the year, out of the raised arm of Orion'],['Taurids · NOV 12','Few, but with slow fireballs: the wide stream of Encke'],['Leonids · NOV 17','Storms every 33 years (1833, 1966, 1999): fresh dust of Tempel-Tuttle'],['Geminids · DEC 14','The richest, some 120 per hour and colorful; the parent is asteroid Phaethon, the rock comet'],['Ursids · DEC 22','The last of the year, discreet, near the north celestial pole: dust of Tuttle']]}
  ],
  facts: ['It is not a perfect sphere: the radius at the equator is 21 km larger than at the poles.', 'The Moon moves away from us 3.8 cm per year.', 'Seen from afar it is a "pale blue dot": the Voyager 1 photo was taken from 6 billion km away.'],
  fict: 'Star Trek: home of Starfleet (San Francisco, 23rd century). The Expanse: governed by the UN.',
  exLuas: 'The Big Splat hypothesis (2011) suggests a second, smaller moon in the past, which gently collided with the Moon and would have become the highlands of the far side.'
},
lua: {
  kind: 'Rocky moon',
  quick: [['DIAMETER','3,474 km'],['GRAVITY','0.166 g'],['ORBIT','27.3 d'],['ROTATION','synchronous'],['DISCOVERED','·'],['WATER','polar ice']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from Earth','384,400 km'],['Orbital period','27.3 days'],['Rotation','Synchronous, it always shows the same face'],['Phases','29.5 days (lunar month)']]},
    {t:'THE VISITS', rows:[['1966','Luna 9 lands softly: the ground holds weight'],['1968 to 1972','The Apollo era: 9 crewed missions, 12 people walked here'],['1970 to 1976','The Luna robots bring samples back by themselves'],['2019 to 2024','The new race: Chang\'e on the far side, SLIM with precision'],['The future','Artemis III promises the return with people']]},
    {t:'STRUCTURE', rows:[['Diameter','3,474 km'],['Density','3.34 g/cm³'],['Day/night temp.','127 °C / −173 °C'],['Origin','Giant impact (Theia, 4.5 billion years ago)']]},
    {t:'RECORD', rows:[['First visit','Apollo 11 · 07/20/1969'],['Humans who walked here','12'],['Current program','Artemis (NASA)']]}
  ],
  facts: ['It is responsible for the tides, and for stabilizing Earth\'s tilt.', 'It drifts away 3.8 cm per year; in the distant past the Earth day was shorter because of it.'],
  fict: '2001: A Space Odyssey: the monolith is found in the Tycho crater.'
},
marte: {
  kind: 'Rocky',
  quick: [['GRAVITY','0.38 g'],['MEAN TEMP.','−63 °C'],['DAY','24 h 37'],['YEAR','687 d'],['MOONS','2'],['WATER','ice']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the Sun','227.9 million km (1.52 AU)'],['Year','687 Earth days'],['Day ("sol")','24 h 37 min'],['Rotation type','Prograde'],['Orbital speed','24.1 km/s'],['Axial tilt','25.2°'],['Seasons','Yes, similar to ours, twice as long']]},
    {t:'STRUCTURE', rows:[['Diameter','6,779 km'],['Mass','6.42 × 10²³ kg'],['Density','3.93 g/cm³'],['Area','144.8 million km² (≈ Earth\'s land area)'],['Terrain','Olympus Mons: 21.9 km · Valles Marineris: 4,000 km']]},
    {t:'CLIMATE & ATMOSPHERE', rows:[['Day temp.','up to 20 °C (equator, summer)'],['Night temp.','down to −140 °C'],['Atmosphere','95% CO₂ · thin'],['Pressure','0.006 atm'],['Water','Ice at the poles and underground · ancient rivers']]},
    {t:'RECORD', rows:[['Discovered','Antiquity'],['Active missions','Perseverance · Curiosity · orbiters'],['Population','0 (for now)']]},
    {t:'LINK & TRAVEL', rows:[['Sunlight to here','12.7 min'],['Probe from Earth','~7 months']]}
  ],
  facts: ['It has the largest volcano in the Solar System: Olympus Mons, 2.5 times Everest.', 'The Martian sunset is BLUE: the dust scatters light the opposite way from Earth.', 'Phobos orbits so fast that it rises in the west and crosses the sky twice a day.'],
  fict: 'The Expanse: the Martian Congressional Republic (MCRN). Total Recall · The Martian.',
  exLuas: 'Models suggest Mars once had a much larger moon, torn apart by tides: Phobos and Deimos would be the remains, and Phobos repeats that fate in ~50 million years.'
},
jupiter: {
  kind: 'Gas giant',
  quick: [['GRAVITY','2.53 g'],['CLOUD-TOP TEMP.','−110 °C'],['DAY','9 h 56'],['YEAR','11.9 years'],['MOONS','95'],['RINGS','faint']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the Sun','778.5 million km (5.2 AU)'],['Year','11.86 years'],['Day','9 h 56 min, the fastest'],['Rotation type','Prograde'],['Orbital speed','13.1 km/s'],['Axial tilt','3.1°'],['Seasons','Minimal']]},
    {t:'STRUCTURE', rows:[['Diameter','139,820 km (11 Earths)'],['Mass','1.90 × 10²⁷ kg (318 Earths)'],['Density','1.33 g/cm³'],['Area','61.4 billion km² (121 × Earth)'],['Surface','None, gas all the way down to metallic H']]},
    {t:'CLIMATE & ATMOSPHERE', rows:[['Cloud-top temp.','−110 °C'],['Atmosphere','90% H₂ · 10% He'],['Great Red Spot','A storm bigger than Earth, active for centuries'],['Winds','~600 km/h'],['Water','Vapor in the deep layers']]},
    {t:'THE RINGS', rows:[['1979','Voyager 1 found them in a single overexposed photo, in March: nobody expected rings at Jupiter'],['What they are','Dust, not ice: four faint, dark rings, almost invisible from here'],['The parts','The thin main ring, the halo puffed up inside it, and the two gossamer rings, of Amalthea and of Thebe, outside'],['Where it comes from','From the dust knocked off the small moons by micrometeoroids: Metis and Adrastea feed the main ring, Amalthea and Thebe the gossamer rings'],['Juno','In 2016 it photographed the rings from INSIDE, looking outward, with the stars of Orion behind']]},
    {t:'RECORD', rows:[['Discovered','Antiquity'],['Galilean moons','1610 · Galileo Galilei'],['Active mission','Juno (NASA) · Europa Clipper on its way'],['Population','0']]},
    {t:'LINK & TRAVEL', rows:[['Sunlight to here','43.3 min'],['Probe from Earth','~5 years (Juno)']]}
  ],
  facts: ['It has 2.5 times the mass of all the other planets combined.', 'It works as the system\'s "vacuum cleaner": its gravity deflects comets and asteroids.', 'Galileo\'s 4 moons (1610) were the first proof that not everything orbits the Earth.'],
  fict: '2001: A Space Odyssey: destination of the Discovery One.',
  moonsMeta: '95 CONFIRMED · 6 MAIN · 2 INNER'
},
saturno: {
  kind: 'Gas giant · ringed',
  quick: [['GRAVITY','1.06 g'],['CLOUD-TOP TEMP.','−139 °C'],['DAY','10 h 33'],['YEAR','29.4 years'],['MOONS','274'],['RINGS','YES']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the Sun','1.43 billion km (9.5 AU)'],['Year','29.4 years'],['Day','10 h 33 min'],['Rotation type','Prograde'],['Orbital speed','9.7 km/s'],['Axial tilt','26.7°'],['Seasons','Yes, ~7 years each']]},
    {t:'STRUCTURE', rows:[['Diameter','116,460 km'],['Mass','5.68 × 10²⁶ kg (95 Earths)'],['Density','0.69 g/cm³, it would float on water'],['Area','42.7 billion km²'],['Rings','282,000 km wide · ~10 m to 1 km thick']]},
    {t:'CLIMATE & ATMOSPHERE', rows:[['Mean temp.','−139 °C'],['Atmosphere','96% H₂ · 3% He'],['Winds','up to 1,800 km/h'],['Polar hexagon','A six-sided storm at the north pole'],['Water','Ice, the rings are 99% water ice']]},
    {t:'THE RINGS', rows:[['The age','Cassini weighed the rings in the 2017 Grand Finale: too light to be ancient, some 100 to 400 million years, the dinosaurs already existed when they formed'],['Ring rain','Tonnes of ice fall into Saturn every second, guided by the magnetic field: in some 300 million years the rings will be gone'],['The parts','C, B and A from the inside out, the Cassini Division between B and A, the thin F ring outside and the E ring, made of the geysers of Enceladus'],['The shepherds','Pan opens the Encke Gap inside the A ring; Prometheus sculpts the F ring, with Pandora outside'],['The thickness','280,000 km wide and only tens of meters thick: a sheet of paper the size of a football field']]},
    {t:'RECORD', rows:[['Discovered','Antiquity'],['Rings identified','1655 · Christiaan Huygens'],['Mission','Cassini (2004 to 2017) · final plunge into the planet'],['Population','0']]},
    {t:'LINK & TRAVEL', rows:[['Sunlight to here','79.7 min'],['Probe from Earth','~7 years (Cassini)']]}
  ],
  facts: ['It is the only planet less dense than water.', 'The rings are young (maybe ~100 million years) and will vanish in the distant future: it "rains" ring onto the planet.', 'In 2025 the count of confirmed moons jumped to 274, the record of the system.'],
  fict: 'Interstellar: the wormhole appears in orbit around Saturn.',
  moonsMeta: '274 CONFIRMED · 9 MAIN · 3 SHEPHERDS · 4 CO-ORBITAL'
},
urano: {
  kind: 'Ice giant',
  quick: [['GRAVITY','0.89 g'],['MEAN TEMP.','−195 °C'],['DAY','17 h 14'],['YEAR','84 years'],['MOONS','28'],['RINGS','13']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the Sun','2.87 billion km (19.2 AU)'],['Year','84 years'],['Day','17 h 14 min'],['Rotation type','RETROGRADE · it spins "lying down"'],['Orbital speed','6.8 km/s'],['Axial tilt','98°'],['Seasons','Extreme: 21 years of day, 21 of night at the poles']]},
    {t:'STRUCTURE', rows:[['Diameter','50,724 km'],['Mass','8.68 × 10²⁵ kg (14.5 Earths)'],['Density','1.27 g/cm³'],['Area','8.1 billion km²'],['Interior','"Ices" of water, ammonia and methane']]},
    {t:'CLIMATE & ATMOSPHERE', rows:[['Lowest temp.','−224 °C, the record of the system'],['Atmosphere','83% H₂ · 15% He · 2% CH₄'],['Color','Methane absorbs the red → cyan'],['Water','Superheated ice mantle']]},
    {t:'THE RINGS', rows:[['1977','Discovered by accident: a star blinked five times before and after Uranus passed in front of it, seen from the Kuiper Airborne Observatory (Elliot, Dunham and Mink)'],['What they are','13 thin rings as dark as coal; the widest, epsilon, is 20 to 100 km across'],['The shepherds','Cordelia on the inside and Ophelia on the outside hold the epsilon ring in place'],['Voyager 2','It counted 11 in 1986; Hubble found two more, far out, in 2005'],['JWST','In 2023 it photographed the rings with the planet glowing in infrared']]},
    {t:'RECORD', rows:[['Discovered','03/13/1781 · William Herschel'],['Milestone','1st planet discovered with a telescope'],['Only visit','Voyager 2 · 1986'],['Moons','Named after Shakespeare and Pope'],['Population','0']]},
    {t:'LINK & TRAVEL', rows:[['Sunlight to here','2.7 h'],['Probe from Earth','~8.5 years (Voyager 2)']]}
  ],
  facts: ['It rolls on its side: it probably took a colossal impact in the past.', 'Even closer to the Sun than Neptune, it is the COLDEST planet.', 'The atmosphere has hydrogen sulfide: the planet literally smells like rotten eggs.', 'Herschel wanted to call it "Georgium Sidus", after King George III. It did not stick.'],
  fict: 'It was visited only once, in 1986, and the next proposed mission is the number one priority of the decade in American astronomy.',
  moonsMeta: '28 CONFIRMED · 5 MAIN · 6 SMALL'
},
netuno: {
  kind: 'Ice giant',
  quick: [['GRAVITY','1.14 g'],['MEAN TEMP.','−201 °C'],['DAY','16 h 06'],['YEAR','165 years'],['MOONS','16'],['WINDS','2,100 km/h']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the Sun','4.50 billion km (30 AU)'],['Year','165 years'],['Day','16 h 06 min'],['Rotation type','Prograde'],['Orbital speed','5.4 km/s'],['Axial tilt','28.3°'],['Seasons','Yes, ~40 years each']]},
    {t:'STRUCTURE', rows:[['Diameter','49,244 km'],['Mass','1.02 × 10²⁶ kg (17 Earths)'],['Density','1.64 g/cm³'],['Area','7.6 billion km²'],['Interior','Possible "diamond rain"']]},
    {t:'CLIMATE & ATMOSPHERE', rows:[['Mean temp.','−201 °C'],['Atmosphere','80% H₂ · 19% He · 1.5% CH₄'],['Winds','Up to 2,100 km/h, the strongest in the system'],['Great Dark Spot','Storms that appear and vanish'],['Water','Ice mantle']]},
    {t:'THE RINGS AND THE ARCS', rows:[['1984','Stellar occultations showed incomplete rings: pieces that blinked on one side and not on the other'],['1989','Voyager 2 saw the five whole rings, faint and dark as dust: Galle, Le Verrier, Lassell, Arago and Adams'],['The arcs','The Adams ring has four denser stretches, Liberté, Égalité, Fraternité and Courage, held in place by the moon Galatea'],['What is changing','The arcs have been fading since 1989, and Liberté has almost vanished: nobody knows why yet'],['The names','Astronomers who hunted Neptune: Galle found it, Le Verrier predicted it, Adams predicted it too']]},
    {t:'RECORD', rows:[['Discovered','09/23/1846 · Galle & Le Verrier'],['Milestone','Predicted by MATHEMATICS before it was seen'],['Only visit','Voyager 2 · 1989'],['1 Neptunian year','Completed its 1st orbit since discovery in 2011'],['Population','0']]},
    {t:'LINK & TRAVEL', rows:[['Sunlight to here','4.2 h'],['Probe from Earth','~12 years (Voyager 2)']]}
  ],
  facts: ['It was discovered "on paper": Le Verrier calculated where it should be from the perturbations on Uranus.', 'Since its discovery (1846), it has completed only 1 lap around the Sun.', 'It gets 900 times less sunlight than Earth, and still has the most violent winds.', 'Deep inside, the pressure probably makes it rain real DIAMONDS.'],
  fict: 'Ad Astra: the final station of the journey orbits Neptune.',
  moonsMeta: '16 CONFIRMED · 3 MAIN · 5 INNER'
},
plutao: {
  kind: 'Dwarf planet',
  quick: [['GRAVITY','0.06 g'],['MEAN TEMP.','−229 °C'],['DAY','6.4 d'],['YEAR','248 years'],['MOONS','5'],['HEART','yes, Tombaugh Regio']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the Sun','5.9 billion km (39.5 AU, average)'],['Orbit','Eccentric, sometimes closer than Neptune'],['Year','248 years'],['Day','6.4 days'],['Rotation type','Retrograde · synchronous with Charon'],['Axial tilt','120°'],['Seasons','Yes, extreme']]},
    {t:'STRUCTURE', rows:[['Diameter','2,377 km (smaller than the Moon)'],['Mass','1.31 × 10²² kg'],['Density','1.85 g/cm³'],['Area','17.7 million km² (≈ Russia)'],['Tombaugh Regio','The heart-shaped plain of N₂ ice']]},
    {t:'CLIMATE & ATMOSPHERE', rows:[['Mean temp.','−229 °C'],['Atmosphere','N₂, CH₄, CO, thin'],['Detail','The atmosphere FREEZES and falls when it moves away from the Sun'],['Water','Ice, and maybe an inner ocean']]},
    {t:'RECORD', rows:[['Discovered','02/18/1930 · Clyde Tombaugh'],['Reclassification','2006 · dwarf planet (IAU)'],['Visit','New Horizons · 07/14/2015'],['Population','0']]},
    {t:'LINK & TRAVEL', rows:[['Sunlight to here','5.5 h'],['Probe from Earth','9.5 years (New Horizons)']]}
  ],
  facts: ['Pluto and Charon spin locked facing each other: a "double planet".', 'From 1930 to 2006 it was the 9th planet. The reclassification still hurts on the internet.', 'The ashes of Clyde Tombaugh, its discoverer, travel aboard New Horizons.'],
  fict: null,
  moonsMeta: '5 CONFIRMED · 1 MAIN'
},
/* ---- fase 2, parte 2 (r238): as luas do Sistema Solar e as missoes lunares ---- */
fobos: {
  kind: 'The doomed moon',
  quick: [['DIMENSIONS','27 × 22 × 18 km'],['ORBIT','7 h 39 min'],['DISCOVERED','1877'],['ALTITUDE','6,000 km, the lowest'],['FATE','a ring in ~50 million years'],['MISSION','MMX (JAXA) on its way']],
  sections: [
    {t:'THE DOOMED ONE', rows:[['The fall','It drops ~1.8 m per century: the tides of Mars pull it inward'],['The end','In ~50 million years it crosses the Roche limit and becomes a RING around Mars'],['The grooves','The long furrows on the surface may be the beginning of the breakup'],['Stickney','The 9 km crater: the impact nearly split the moon in half']]},
    {t:'RECORD', rows:[['Discovered','1877 · Asaph Hall, six days after Deimos'],['The name','Phobos, Fear, son of Ares'],['The Martian sky','It rises in the WEST and crosses the sky twice per Martian day'],['The mission','JAXA\'s MMX will land on it and bring a sample back']]},
    {t:'MMX', rows:[['The mission','Martian Moons eXploration, by JAXA: the first probe to LAND on Phobos and bring a sample back, with the IDEFIX rover (France and Germany) and a NASA spectrometer aboard'],['The launch','Planned for late 2026 on an H3 rocket, from Tanegashima; it reaches Mars in 2027 and spends three years in a quasi-synchronous orbit with Phobos, a few tens of km above the surface'],['The sampling','Two short landings, a few hours each, with a corer that digs 2 cm and collects at least 10 g; the 25 kg IDEFIX rover is dropped beforehand to see the ground up close'],['The question','Is Phobos a captured asteroid or a piece of Mars blasted off by an impact? The sample answers: ice and carbon say asteroid, Martian minerals say impact'],['The return','Deimos flybys on the way and the capsule landing on Earth in 2031: the second sample of a moon, after our own'],['The bonus','An 8K camera (with NHK) and three years watching the weather of Mars from above: the wind, the dust and the clouds']]}
  ],
  facts: ['It orbits faster than Mars spins: it rises in the west and crosses the sky twice per Martian day.', 'It drops 1.8 meters per century: in some 50 million years it becomes a ring around Mars.'],
  fict: 'Phobos is the setting of the first Doom (1993): the UAC base where everything starts sits right on it.'
},
deimos: {
  kind: 'The little moon that is saying goodbye',
  quick: [['DIMENSIONS','15 × 12 × 11 km'],['ORBIT','30.3 h'],['DISCOVERED','1877'],['SURFACE','smooth, dust-covered'],['HEADING','slowly drifting away'],['TEMP.','−40 to −112 °C']],
  sections: [
    {t:'THE ONE SAYING GOODBYE', rows:[['The heading','Unlike Phobos, it orbits beyond the balance point: it slowly DRIFTS AWAY'],['The surface','A blanket of fine dust filled almost every crater: the smoothest moon known'],['Seen from Mars','A bright dot that takes 2.7 days to cross the sky'],['The origin','Maybe a captured asteroid, maybe leftovers of a giant impact on Mars']]},
    {t:'RECORD', rows:[['Discovered','1877 · Asaph Hall, in the same week as Phobos'],['The name','Deimos, Dread, twin brother of Fear'],['The size','15 km: jumping hard, you would almost reach orbit'],['The gravity','0.0003 g: a person would weigh less than an orange']]}
  ],
  facts: ['While Phobos falls, Deimos flees: it orbits beyond the balance point and slowly drifts away from Mars.', 'Fine dust filled almost every crater: it is the smoothest moon known.'],
  fict: 'Deimos is the second episode of Doom (1993): in the game the whole moon vanishes and reappears floating over hell.'
},
io: {
  kind: 'The most volcanic place in the Solar System',
  quick: [['DIAMETER','3,643 km'],['GRAVITY','0.18 g'],['ORBIT','1.77 d'],['VOLCANOES','400+'],['CRATERS','none'],['JUNO','flew by at 1,500 km']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from Jupiter','421,000 km'],['Year','1.77 days'],['Rotation','Synchronous'],['The engine','Caught in a tug of war between Jupiter, Europa and Ganymede, it is kneaded nonstop']]},
    {t:'STRUCTURE', rows:[['Surface','Sulfur and frozen sulfur dioxide, hence the yellow, orange and white'],['No craters','Lava covers everything so fast that no impact scar survives'],['Loki Patera','A 200 km lava lake that brightens and dims in cycles'],['Mountains','Peaks up to 17 km, taller than Everest, pushed up by compression'],['The trail','It leaves a ring of plasma around Jupiter, fed by the volcanoes']]},
    {t:'RECORD', rows:[['Discovered','1610 · Galileo, one of the four that proved not everything orbits the Earth'],['1979','Voyager 1 catches a plume on the horizon: the first eruption seen beyond Earth'],['Juno (2023 and 2024)','Two passes at 1,500 km, the closest in twenty years, with true-color photos'],['What Juno saw','Lava lakes with shores of rock as smooth as glass and a peak named Steeple Mountain'],['The conclusion','Each volcano seems to have its own pocket of magma, with no global ocean of lava']]}
  ],
  facts: ['Some volcanoes throw plumes 500 km high, twice the altitude of the Space Station.', 'Not one impact crater: the whole surface is remade every million years.', 'Every second a tonne of material leaves Io and becomes a ring of plasma around Jupiter.'],
  fict: 'It is the classic mining colony of science fiction, from Outland (1981), the "western in space", to The Expanse.'
},
europa: {
  kind: 'Ice moon',
  quick: [['DIAMETER','3,122 km'],['ORBIT','3.6 d'],['DISCOVERED','1610'],['OCEAN','yes']],
  sections: [
    {t:'THE OCEAN', rows:[['The size','A global ocean ~100 km deep: twice all the water on Earth'],['The shell','About 29 km of ice on top where Juno measured it, give or take 10; cracked by Jupiter\'s tides'],['The heating','The tide kneads the whole moon and warms the interior: liquid water for billions of years'],['The plumes','Hubble caught possible jets of water escaping through the ice']]},
    {t:'EUROPA CLIPPER', rows:[['The mission','Launched in 2024, arriving in 2030: the largest planetary probe NASA has ever built'],['The plan','49 low flybys measuring the ice with radar, without landing'],['The question','It does not look for life directly: it asks whether the ocean is HABITABLE'],['The plate','It carries the word water engraved in 103 languages, and a poem by Ada Limón']]},
    {t:'RECORD', rows:[['Discovered','1610 · Galileo'],['Surface','The smoothest in the system: almost no craters, young and renewed ice'],['Habitability','With water, energy and chemistry, one of the best candidates for life beyond Earth']]}
  ],
  facts: ['Its ocean holds twice the water of all the seas on Earth, under a shell of ice.', 'The cracks are faults in the ice over the ocean, opened by Jupiter\'s tides.', 'Europa Clipper carries the word water engraved in 103 languages.'],
  fict: '2010 (Arthur C. Clarke): "ALL THESE WORLDS ARE YOURS EXCEPT EUROPA. ATTEMPT NO LANDING THERE."'
},
ganimedes: {
  kind: 'The largest moon in the Solar System',
  quick: [['DIAMETER','5,268 km'],['GRAVITY','0.15 g'],['ORBIT','7.15 d'],['OCEAN','under 150 km of ice'],['MAGNETIC FIELD','its own, unique'],['JUICE','arrives in 2031']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from Jupiter','1.07 million km'],['Year','7.15 days'],['Rotation','Synchronous'],['The dance','In a 1:2:4 resonance with Europa and Io: for each of its laps, Europa does two and Io does four']]},
    {t:'STRUCTURE', rows:[['Size','Larger than Mercury, and larger than Pluto by far'],['The ocean','Salt water under 150 km of ice, possibly holding more water than all the oceans on Earth'],['The core','Liquid iron in motion, and that is what makes the magnetic field'],['The surface','Half dark and cratered, half bright and grooved by ancient faults']]},
    {t:'RECORD', rows:[['1610','Galileo discovers it with the other three, and the sky stops revolving only around the Earth'],['The name','Ganymede, the youth Zeus abducted to serve as cupbearer of the gods'],['1996','Hubble detects a thin oxygen atmosphere'],['2015','The wobble of its auroras confirms the underground ocean: only salt water would explain the pattern'],['2023','Juno passed at 1,000 km and photographed the surface in high resolution'],['JUICE','The European probe launched in 2023 will enter orbit around it in 2034, the first spacecraft to orbit the moon of another planet']]}
  ],
  facts: ['It is the only moon in the Solar System with a magnetic field of its own, and so it has auroras.', 'If it orbited the Sun instead of Jupiter, it would be classified as a planet without argument.', 'The hidden ocean may hold more liquid water than the entire surface of the Earth.', 'It is larger than Mercury, and still almost nobody knows its name.'],
  fict: 'The Expanse: it is the farming breadbasket of the outer planets, and the fight over it drives much of the story.'
},
calisto: {
  kind: 'The most cratered moon, and the most habitable one around Jupiter',
  quick: [['DIAMETER','4,821 km'],['GRAVITY','0.13 g'],['ORBIT','16.7 d'],['CRATERS','record of the system'],['RADIATION','low, outside the belt'],['OCEAN','likely']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from Jupiter','1.88 million km, the farthest of the four big ones'],['Year','16.7 days'],['Rotation','Synchronous'],['Out of the dance','It is the only one of the four outside the resonance, so it is not kneaded by tides']]},
    {t:'STRUCTURE', rows:[['The surface','The most cratered in the whole Solar System: there is no room left for new craters'],['The age','About 4 billion years with practically no change'],['Valhalla','An impact scar with concentric rings spreading over 3,800 km'],['Inside','Rock and ice barely separated, and probably a salty ocean some 150 km down']]},
    {t:'RECORD', rows:[['1610','Discovered by Galileo, the fourth of the Galilean moons'],['The name','Callisto, the nymph Zeus turned into a bear'],['The advantage','It is far enough to escape Jupiter\'s lethal radiation belt'],['The NASA study','A 2003 project pointed to it as the best place for a human base in the Jupiter system'],['JUICE','The European probe will fly by it 21 times from 2031']]}
  ],
  facts: ['It is the most cratered body we know: the surface is saturated, every new impact erases an old one.', 'Unlike its sisters, it escaped the gravitational tug of war and so it stayed geologically still.', 'NASA has studied it as the best address for a crewed base at Jupiter, because the radiation there is bearable.', 'To look at it is to look at a surface practically untouched since the formation of the Solar System.'],
  fict: 'It is the destination of the mission in 2010: The Year We Make Contact, and a recurring base in fiction that takes humans to Jupiter.'
},
amalteia: {
  kind: 'The red potato inside the orbit of Io',
  quick: [['DIMENSIONS','250 × 146 × 128 km'],['GRAVITY','0.002 g'],['ORBIT','11 h 57 min'],['DISCOVERED','1892'],['DISTANCE','181,000 km'],['COLOR','the reddest in the system']],
  sections: [
    {t:'THE LAST BY EYE', rows:[['1892','Discovered by Edward Barnard at the Lick telescope: the last moon found by looking through the eyepiece, without photography'],['After it','Every new moon in the system came from photographic plates or digital cameras'],['The name','The goat (or nymph) who nursed Zeus in Greek mythology']]},
    {t:'THE RED POTATO', rows:[['The color','The reddest object in the Solar System: sulfur spat out by the volcanoes of Io settles on it'],['The density','0.86 g/cm³, less than water: a porous pile of rubble, not a single rock'],['The shape','Elongated and covered in craters, with the long end always pointing at Jupiter']]},
    {t:'RECORD', rows:[['The visit','Galileo passed at 160 km in 2002, in the last maneuver before its final plunge'],['The ring','The dust leaving it forms the faint Amalthea Gossamer ring'],['Where it is','Inside the orbit of Io, in a place of brutal radiation']]}
  ],
  facts: ['It was the last moon in the Solar System discovered by eye, through the telescope eyepiece: after 1892, only photography.', 'It is the reddest known object in the Solar System, painted by the sulfur of Io\'s volcanoes.'],
  fict: 'Arthur C. Clarke set an expedition on it in Jupiter Five (1953), and the Strugatsky brothers wrote The Way to Amalthea (1960).'
},
himalia: {
  kind: 'The largest of Jupiter\'s irregular moons',
  quick: [['DIAMETER','~170 km'],['GRAVITY','0.006 g'],['ORBIT','250.6 d'],['DISCOVERED','1904'],['DISTANCE','11.5 million km'],['TILT','27.5°']],
  sections: [
    {t:'THE CAPTURED ONE', rows:[['Where it came from','Probably a C-type asteroid, dark and gray, captured by Jupiter early in the system'],['The family','It leads the Himalia group: five moons with similar orbits, remains of one shattered body'],['The orbit','Tilted 27.5 degrees and far: 60 times farther than Io']]},
    {t:'THE LARGEST IRREGULAR', rows:[['The size','About 170 km: Jupiter\'s sixth moon by size and the largest outside the four Galileans'],['The surface','Dark, reflecting only 6 percent of the light, like coal'],['The day','It spins in 7.8 hours, unlocked from its orbit, like the rocks of the belt']]},
    {t:'RECORD', rows:[['1904','Discovered by Charles Perrine at Lick Observatory, by photography'],['The visits','Cassini photographed it from afar in 2000, New Horizons in 2007: just an elongated dot'],['The name','A nymph of Rhodes who had three sons with Zeus']]}
  ],
  facts: ['It is the largest moon of Jupiter outside the four Galileans, and probably a captured asteroid.', 'It names a whole family of moons with similar orbits: the pieces of one shattered body.'],
  fict: null
},
tita: {
  kind: 'The other world with rain, rivers and seas',
  quick: [['DIAMETER','5,150 km'],['GRAVITY','0.14 g'],['ORBIT','15.9 d'],['ATMOSPHERE','N₂ · 1.5 atm'],['SEAS','liquid methane'],['DRONE','Dragonfly · 2028']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from Saturn','1.22 million km'],['Year','15.9 days'],['Rotation','Synchronous'],['Temperature','−179 °C, cold enough to freeze chemistry itself']]},
    {t:'STRUCTURE', rows:[['Size','Larger than Mercury, the 2nd largest moon in the Solar System'],['Atmosphere','Dense nitrogen at 1.5 atm, the only moon with a real atmosphere'],['Methane cycle','It evaporates, forms clouds, rains and fills rivers, just like water here'],['Seas','Kraken, Ligeia and Punga Mare, of liquid methane and ethane'],['Underneath','For decades it was said to be an ocean. The 2025 analysis points to slushy ice with pockets of water: still debated']]},
    {t:'RECORD', rows:[['Discovered','1655 · Christiaan Huygens'],['The landing','2005: the Huygens probe parachuted down and photographed pebbles rounded by liquid'],['Dragonfly','A nuclear-powered drone with eight rotors that will FLY from dune to dune, hop by hop'],['Launch','July 2028, arrival in 2034, landing in the dunes of Shangri-La'],['Why fly','The atmosphere is dense and the gravity is low: flying there is easier than on Earth']]}
  ],
  facts: ['With the right pressure and low gravity, a human with wings strapped to the arms could fly on Titan.', 'It is the only other known place with stable liquid on the surface, except it is methane, not water.', 'Dragonfly will be the first aircraft to explore another world by hopping from place to place.'],
  fict: 'Gattaca: Vincent\'s dream destination is a mission to Titan. It is also the moon colonized in Titan (2018) and a recurring refuge in science fiction.'
},
reia: {
  kind: 'Saturn\'s second, the one with the thin air',
  quick: [['DIAMETER','1,528 km'],['GRAVITY','0.027 g'],['ORBIT','4.5 d'],['DISCOVERED','1672'],['ATMOSPHERE','O₂ and CO₂, extremely thin'],['TEMP.','−174 °C']],
  sections: [
    {t:'THE THIN AIR', rows:[['The discovery','In 2010 Cassini detected an exosphere of oxygen and carbon dioxide'],['The origin','Saturn\'s radiation breaks the surface ice and frees the O₂'],['The measure','Trillions of times thinner than our air, but it IS an atmosphere'],['The milestone','It was the first time O₂ was detected on an icy world like this']]},
    {t:'RECORD', rows:[['Discovered','1672 · Giovanni Cassini himself'],['The name','Rhea, the titaness mother of Zeus'],['The surface','Dirty, cratered ice, with the bright streaks of ice cliffs'],['The ring mystery','In 2008 Rhea was suspected of having RINGS of its own; Cassini later did not confirm it']]}
  ],
  facts: ['It has an extremely thin oxygen atmosphere, torn from its own ice by Saturn\'s radiation.', 'It was once suspected of having rings of its own, which would make it the only known ringed moon.'],
  fict: 'The suspicion of Rhea\'s rings made headlines about "the moon with rings" before Cassini denied it.'
},
encelado: {
  kind: 'The moon that spits its ocean into space',
  quick: [['DIAMETER','504 km'],['GRAVITY','0.011 g'],['ORBIT','1.37 d'],['GEYSERS','101 jets'],['OCEAN','global, ~35 km'],['ALBEDO','0.81 · record']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from Saturn','238,000 km'],['Year','1.37 days'],['Rotation','Synchronous'],['The engine','Saturn\'s tide kneads and stretches the moon, and that friction melts the ice inside']]},
    {t:'STRUCTURE', rows:[['Diameter','504 km, it would fit between London and Paris'],['Ocean','Global, ~35 km deep under about 24 km of ice, and only about 5 at the south pole'],['Tiger stripes','Four fissures at the south pole, where the jets come out'],['Temperature','−201 °C on the surface, liquid water below']]},
    {t:'RECORD', rows:[['Discovered','1789 · William Herschel'],['The revelation','2005: Cassini caught plumes of vapor leaving the south pole'],['The plunge','2015: the probe flew THROUGH a jet, 49 km above the surface, and proved the water'],['What it found','Salt, silica from hydrothermal vents, methane and complex organic molecules'],['2023','James Webb saw a plume 10,000 km long, larger than the moon itself'],['Phosphate','2023: phosphorus detected, the last of the six ingredients of life that was missing']]}
  ],
  facts: ['Cassini proved there is an ocean of warm salt water down there, with hydrothermal activity like the vents where life may have started on Earth.', 'The geysers feed Saturn\'s E ring: this moon is literally painting one of the planet\'s rings.', 'It is the most reflective body in the Solar System, returning 81% of the light it receives.', 'A future mission would not even need to land: just fly through the plume and collect the ocean for free.'],
  fict: 'Star Trek: Enterprise makes Enceladus a water refueling stop. In 2017 NASA announced the hydrogen finding with the line that became a meme: "it is food for microbes".'
},
dione: {
  kind: 'The one with the ice cliffs',
  quick: [['DIAMETER','1,123 km'],['GRAVITY','0.024 g'],['ORBIT','2.7 d'],['DISCOVERED','1684'],['ATMOSPHERE','O₂, extremely thin'],['TEMP.','−186 °C']],
  sections: [
    {t:'THE CLIFFS', rows:[['The bright streaks','The bright stripes seen from afar are ice cliffs hundreds of meters tall'],['The origin','Tectonic fractures: Dione\'s crust cracked and exposed clean ice'],['The surprise','Cassini showed that the "dead" moon had active geology'],['The ocean','The gravity field suggests an inner ocean under tens of km of ice']]},
    {t:'RECORD', rows:[['Discovered','1684 · Giovanni Cassini, his fourth at Saturn'],['The name','Dione, titaness mother of Aphrodite'],['The thin air','In 2010 Cassini detected an oxygen exosphere, like Rhea\'s'],['The companions','It shares its orbit with two tiny trojan moons, Helene and Polydeuces']]}
  ],
  facts: ['The bright streaks that puzzled astronomers are ice cliffs exposed by fractures in the crust.', 'It shares its own orbit with two trojan moons, Helene and Polydeuces, one ahead and one behind.'],
  fict: null
},
tetis: {
  kind: 'The almost pure ball of ice',
  quick: [['DIAMETER','1,062 km'],['GRAVITY','0.015 g'],['ORBIT','1.9 d'],['DISCOVERED','1684'],['DENSITY','0.98, almost pure ice'],['TEMP.','−187 °C']],
  sections: [
    {t:'ITHACA CHASMA', rows:[['The canyon','2,000 km long, 100 wide, up to 4 deep'],['The lap','It runs three quarters of the way around the moon'],['The origin','Perhaps the crust cracked when the ancient inner ocean froze and expanded']]},
    {t:'RECORD', rows:[['Discovered','1684 · Giovanni Cassini, in the same year as Dione'],['The Odysseus crater','450 km across, two fifths of the moon\'s diameter'],['The composition','Density 0.98: practically a ball of nearly pure water ice'],['The companions','It shares its orbit with the trojans Telesto and Calypso']]}
  ],
  facts: ['A density of 0.98 makes it practically a ball of nearly pure water ice, lighter than liquid water.', 'The Ithaca Chasma canyon runs three quarters of the way around the moon.'],
  fict: null
},
mimas: {
  kind: 'The small one that looks like the Death Star',
  quick: [['DIAMETER','396 km'],['GRAVITY','0.006 g'],['ORBIT','0.942 d'],['DISCOVERED','1789'],['CRATER','Herschel, 130 km'],['TEMP.','−200 °C']],
  sections: [
    {t:'THE HERSCHEL CRATER', rows:[['The size','130 km across on a 396 km moon: a third of the diameter'],['The impact','A little harder and it would have split Mimas in half; the fractures on the opposite side tell the story'],['The central peak','6 km tall, almost an Everest, in the middle of the scar'],['The famous face','When Voyager 1 showed the crater in 1980, the whole world thought of the same thing']]},
    {t:'THE HIDDEN OCEAN', rows:[['The 2024 surprise','The wobble of its orbit, measured in Cassini data, revealed an inner ocean'],['The depth','The water starts some 20 to 30 km below the ice'],['The youth','The ocean is less than 25 million years old, a newborn on cosmic scales'],['The disguise','The heavily cratered surface shows NO sign of it, which is why nobody suspected']]},
    {t:'RECORD', rows:[['Discovered','1789 · William Herschel'],['The name','Mimas, one of the giants of Greek mythology'],['The composition','Almost pure water ice, density 1.15'],['The neighbor of the rings','It is the large moon closest to the rings, and the Cassini Division is the work of its gravity']]}
  ],
  facts: ['The wobble measured by Cassini revealed in 2024 a young inner ocean, hidden under a surface that shows no sign of it.', 'The Cassini Division, the dark gap in Saturn\'s rings, is opened by the gravity of Mimas.'],
  fict: 'When Voyager 1 photographed the Herschel crater in 1980, three years after Star Wars, the comparison with the Death Star was inevitable and Mimas never shook off the nickname.'
},
hiperion: {
  kind: 'The sponge that spins at random',
  quick: [['DIMENSIONS','360 × 266 × 205 km'],['GRAVITY','0.002 g'],['ORBIT','21.3 d'],['DISCOVERED','1848'],['ROTATION','chaotic'],['DENSITY','0.54 g/cm³']],
  sections: [
    {t:'THE SPONGE', rows:[['The look','Deep craters with thin walls, packed against each other: it looks like a sea sponge'],['Why','Half of the volume is EMPTY: a pile of poorly compacted ice rubble'],['The impact','What hits it sinks in instead of splashing: the craters swallow their own debris']]},
    {t:'THE CHAOTIC SPIN', rows:[['The chaos','It is the only large body known to spin with NO fixed axis or period: every day is different from the last'],['The cause','The potato shape plus the pull of Titan in the 4:3 resonance'],['In practice','It is impossible to predict which side will face Saturn a month from now']]},
    {t:'RECORD', rows:[['Discovered','1848 · Bond, Bond and Lassell'],['The visit','Cassini passed at 500 km in 2005 and took the photos of the sponge'],['Electric charge','In 2005 Cassini took a jolt of electrons coming from it: the first electrostatic moon detected']]}
  ],
  facts: ['Half of Hyperion is empty space: if it fit in a giant ocean, it would float.', 'It is the only large body in the system with CHAOTIC rotation: there is no predicting tomorrow\'s day there.'],
  fict: null
},
japeto: {
  kind: 'The two-faced moon',
  quick: [['DIAMETER','1,469 km'],['GRAVITY','0.023 g'],['ORBIT','79.3 d'],['DISCOVERED','1671'],['ALBEDO','0.04 on the dark side, 0.6 on the bright'],['TEMP.','−143 to −173 °C']],
  sections: [
    {t:'THE TWO FACES', rows:[['The contrast','One hemisphere as dark as coal, the other as bright as snow: the largest brightness contrast in the Solar System'],['The cause','Dark dust from the moon Phoebe falls on the leading side of the orbit'],['The snowball','The darker, the warmer: the ice evaporates and migrates to the bright side, darkening the other even more'],['The solution','The 300-year mystery was closed by Cassini in the 2007 flyby']]},
    {t:'THE EQUATORIAL RIDGE', rows:[['The wall','A mountain range up to 13 km tall running EXACTLY along the equator'],['The extent','1,300 km, a third of the way around the moon'],['The shape','Seen from afar, the ridge gives Iapetus the shape of a walnut'],['The enigma','Nobody knows its origin: maybe an ancient ring that collapsed onto the surface']]},
    {t:'RECORD', rows:[['Discovered','1671 · Giovanni Cassini'],['The vanishing','Cassini noticed the moon disappeared on one side of its orbit: only the dark hemisphere faced us'],['The name','Iapetus, the titan father of Prometheus and Atlas'],['The orbit','79 days, far and tilted: it is the only large moon from which the rings would be seen wide open']]}
  ],
  facts: ['Dust falling on one side and ice migrating to the other make Iapetus the most two-toned world known.', 'A 13 km tall mountain range runs exactly along the equator, and one hypothesis is that it is an ancient ring that collapsed.'],
  fict: 'In the book 2001: A Space Odyssey, by Arthur C. Clarke, the monolith TMA-2 awaits the Discovery on Iapetus; the film moved the destination to Jupiter.'
},
febe: {
  kind: 'The outsider that orbits backwards',
  quick: [['DIAMETER','213 km'],['GRAVITY','0.004 g'],['ORBIT','550.3 d · RETROGRADE'],['DISCOVERED','1899'],['DISTANCE','12.9 million km'],['ALBEDO','0.06']],
  sections: [
    {t:'THE OUTSIDER', rows:[['Where it came from','Almost certainly from the Kuiper belt: a centaur captured by Saturn early in the system'],['The proof','It orbits BACKWARDS relative to everything, tilted, at 12.9 million km: a moon born there would not do that'],['The composition','As dark as coal, with water ice and carbon dioxide of a distant world']]},
    {t:'THE PHOEBE RING', rows:[['The discovery','In 2009 the Spitzer telescope found a GIANT, invisible ring along its orbit'],['The size','Saturn\'s largest ring: it would swallow hundreds of Saturns side by side'],['The link','It is ITS dust that falls on Iapetus and paints the dark hemisphere: the two-face mystery starts here']]},
    {t:'RECORD', rows:[['Discovered','1899 · William Pickering, the first moon found by photography'],['The visit','Cassini passed it on ARRIVAL, in 2004: 2,000 km, before all the others'],['Rotation','9.3 h, unlocked from its orbit: it is not even tidally locked like the real moons']]}
  ],
  facts: ['Phoebe orbits backwards relative to everything at Saturn: it is a captured world from the Kuiper belt.', 'Its dust paints the dark side of Iapetus: the two cards explain each other.'],
  fict: null
},
miranda: {
  kind: '"Frankenstein" moon',
  quick: [['DIAMETER','472 km'],['ORBIT','1.4 d'],['DISCOVERED','1948'],['CLIFF','20 km'],['TEMP.','−187 °C'],['VISIT','Voyager 2, 1986']],
  sections: [
    {t:'THE JIGSAW', rows:[['The look','Terrains that do not match, stitched together like a patchwork quilt'],['The old theory','It would have been shattered by an impact and reassembled wrong'],['The current theory','Partial tidal melting reshaped only some regions'],['Coronae','Three giant oval scars, unique in the solar system']]},
    {t:'VERONA RUPES', rows:[['What it is','A cliff ~20 km tall, the highest in the solar system'],['Comparison','Ten times the Grand Canyon, two Everests stacked'],['The jump','In the weak gravity, the free fall would last some 12 minutes'],['The landing','With a simple airbag you could survive: the fall only builds up to ~200 km/h']]},
    {t:'RECORD', rows:[['Discovered','1948 · Gerard Kuiper'],['Name','Prospero\'s daughter in Shakespeare\'s The Tempest'],['Only visit','Voyager 2, January 1986, at 29,000 km']]}
  ],
  facts: ['Verona Rupes is 20 km tall: jumping from it, the fall would last 12 minutes.', 'It looks reassembled from pieces that do not match, and nobody knows for sure why.'],
  fict: 'Verona Rupes is always cited as the best place in the solar system for a base jump, a classic of science outreach.'
},
ariel: {
  kind: 'The youngest and brightest of the five',
  quick: [['DIAMETER','1,158 km'],['GRAVITY','0.027 g'],['ORBIT','2.52 d'],['DISCOVERED','1851'],['THE VALLEY','Kachina Chasma'],['TEMP.','−213 °C']],
  sections: [
    {t:'THE YOUNGEST FACE OF URANUS', rows:[['What stands out','It is the most reflective of the five large moons: the surface was remade relatively recently'],['The few craters','Almost no large craters: something erased the old ones'],['The valleys','Huge cracks with smooth floors, which look filled by ice that flowed'],['The engine','The tides of Uranus probably heated the interior and melted part of it']]},
    {t:'RECORD', rows:[['Discovered','1851 · William Lassell, on the same night as Umbriel'],['The name','The spirit of the air in Shakespeare\'s The Tempest, like almost every moon of Uranus'],['Only visit','Voyager 2, in January 1986: half of it has never been photographed'],['The climate','One of the coldest places in the solar system, at 213 degrees below zero']]}
  ],
  facts: ['It is the brightest moon of Uranus, with the youngest surface: something erased its old craters.', 'Half of it has never been seen: Voyager 2 only photographed the sunlit hemisphere in 1986.'],
  fict: 'Ariel is the spirit of the air who serves Prospero in The Tempest, and also names a Disney mermaid who has nothing to do with the moon.'
},
umbriel: {
  kind: 'The darkest one, with an unexplained bright ring',
  quick: [['DIAMETER','1,169 km'],['GRAVITY','0.023 g'],['ORBIT','4.14 d'],['DISCOVERED','1851'],['THE MYSTERY','the Wunda crater'],['TEMP.','−214 °C']],
  sections: [
    {t:'THE DARKEST MOON', rows:[['The contrast','It reflects half the light of Ariel while being practically the same size'],['The surface','Covered in ancient craters: nothing erased its past'],['The question','Why did two sister moons, neighbors of the same size, turn out so different?'],['The clue','Maybe it was never tidally heated like Ariel was']]},
    {t:'THE WUNDA RING', rows:[['What it is','A white ring 130 km across on the floor of a crater, near the equator'],['The nickname','It became known as the eye of Umbriel in the only good photo that exists'],['The explanation','Nobody knows: it may be exposed ice or a deposit of bright material'],['The problem','There is only ONE decent image of it, from Voyager 2 in 1986']]}
  ],
  facts: ['It is the darkest moon of Uranus, and nobody knows why it and Ariel, practically twins, turned out so different.', 'It has a white ring 130 km across on the floor of a crater that has never been explained, seen only once in 1986.'],
  fict: 'The name comes from the melancholy spirit in the poem The Rape of the Lock: the somber moon, named to match.'
},
titania: {
  kind: 'The queen of the ice canyons',
  quick: [['DIAMETER','1,578 km'],['GRAVITY','0.037 g'],['ORBIT','8.7 d'],['DISCOVERED','1787'],['CANYON','Messina, 1,500 km'],['TEMP.','−203 °C']],
  sections: [
    {t:'THE CANYONS', rows:[['Messina Chasma','A 1,500 km rift, three times the length of the Grand Canyon'],['The origin','The moon froze from the outside in: the water expanded and cracked the whole shell'],['The CO₂','Dry ice detected on the surface, maybe an extremely thin seasonal atmosphere']]},
    {t:'RECORD', rows:[['Discovered','1787 · William Herschel, in the same year as Oberon'],['The name','The queen of the fairies in A Midsummer Night\'s Dream'],['The tradition','The moons of Uranus are named after Shakespeare and Pope, the only ones outside mythology'],['Only visit','Voyager 2, January 1986']]}
  ],
  facts: ['The largest moon of Uranus froze from the outside in, and the expanding water cracked its shell into 1,500 km canyons.', 'The moons of Uranus are the only ones named outside mythology: the names come from Shakespeare and Alexander Pope.'],
  fict: 'Titania is the queen of the fairies in Shakespeare\'s A Midsummer Night\'s Dream, married to Oberon: the couple names the two largest moons of Uranus.'
},
oberon: {
  kind: 'The old, cratered king',
  quick: [['DIAMETER','1,523 km'],['GRAVITY','0.035 g'],['ORBIT','13.5 d'],['DISCOVERED','1787'],['COLOR','reddish'],['TEMP.','−203 °C']],
  sections: [
    {t:'THE ANCIENT SURFACE', rows:[['The craters','The most battered face among the large moons of Uranus, almost untouched since formation'],['The dark material','The floors of several craters hold a dark material of unknown origin'],['The mountain','A peak of some 6 km stuck out at the edge of the disk in the only close-up photo'],['The color','Reddened by radiation, which has been cooking the ice for billions of years']]},
    {t:'RECORD', rows:[['Discovered','1787 · William Herschel'],['The name','The king of the fairies in A Midsummer Night\'s Dream'],['The farthest','The outermost of the five large ones: 13.5 days per lap'],['Only visit','Voyager 2, January 1986, and never again']]}
  ],
  facts: ['It has the oldest, most cratered face among the large moons of Uranus, almost untouched since the formation of the system.', 'In the only close-up photo, from Voyager 2, a 6 km peak stuck out at the edge of the disk.'],
  fict: 'Oberon is the king of the fairies in Shakespeare\'s A Midsummer Night\'s Dream, husband of Titania: the couple reigns over the two largest moons of Uranus.'
},
pan: {
  kind: 'The ravioli that opens the Encke Gap',
  quick: [['DIMENSIONS','35 × 35 × 23 km'],['ORBIT','0.575 d'],['DISCOVERED','1990'],['DISTANCE','133,584 km'],['WHERE','inside the A ring'],['SHAPE','ravioli']],
  sections: [
    {t:'THE INNER SHEPHERD', rows:[['The role','It orbits INSIDE the A ring and sweeps a 325 km lane, the Encke Gap: where it passes, no ice is left'],['The prediction','In 1985 the waves at the edge of the gap gave away an unseen moon; in 1990 Mark Showalter found it in the old Voyager 2 photos'],['The shape','Cassini passed 24,000 km away in March 2017: a ravioli, with a skirt at the equator made of the ring material it collects']]},
    {t:'RECORD', rows:[['Discovered','1990, in the Voyager 2 images of 1981'],['The name','Pan, the god of shepherds: fitting for the moon that shepherds the ring'],['The orbit','One lap every 13.8 hours, in the middle of the gap it opens itself']]}
  ],
  facts: ['It opens the Encke Gap, a 325 km void in the A ring, just by passing: the ice that enters its orbit is thrown out.', 'It has a skirt at the equator made of ring material, and the 2017 Cassini photo looks like a ravioli.'],
  fict: 'The 2017 ravioli photo became a worldwide meme: the internet spent a week debating whether it was a ravioli, an empanada or a flying saucer.'
},
prometeu: {
  kind: 'The shepherd that steals ice from the F ring',
  quick: [['DIMENSIONS','136 × 79 × 59 km'],['ORBIT','0.613 d'],['DISCOVERED','1980'],['DISTANCE','139,380 km'],['WHERE','inside the F ring'],['EVERY','14.7 h, a tug']],
  sections: [
    {t:'THE THIEF', rows:[['The role','It orbits just inside the F ring, the narrowest and strangest ring of Saturn, and every 14.7 hours it comes close to it'],['What it does','On each approach it tears a strand of ice from the ring and leaves a channel: Cassini filmed the streamers and knots it sculpts'],['The F ring','A thread a few hundred km wide with braids, knots and clumps, the most dynamic ring known']]},
    {t:'RECORD', rows:[['Discovered','October 1980, in the Voyager 1 photos'],['The name','Prometheus, the titan who stole fire from the gods: here it steals ice from the ring'],['The shape','An elongated 136 km potato, full of grooves']]}
  ],
  facts: ['Every 14.7 hours it comes close to the F ring and tears a strand of ice from it: Cassini filmed the streamers it leaves.', 'The F ring is the narrowest and oddest of Saturn, and it is this moon that sculpts it.'],
  fict: null
},
pandora: {
  kind: 'The outer shepherd of the F ring, less of a shepherd than it seemed',
  quick: [['DIMENSIONS','104 × 81 × 64 km'],['ORBIT','0.629 d'],['DISCOVERED','1980'],['DISTANCE','141,720 km'],['WHERE','outside the F ring'],['PHOTO','Cassini, 2016']],
  sections: [
    {t:'THE OUTER SHEPHERD', rows:[['The role','It orbits just outside the F ring, and for decades it was described as the outer shepherd holding the ring with Prometheus'],['The revision','Cassini studies showed that Prometheus is the one in charge of the F ring; Pandora disturbs it less than was thought'],['The photo','In December 2016 Cassini passed 40,000 km away: a crater-filled potato, coated with fine dust from the ring']]},
    {t:'RECORD', rows:[['Discovered','October 1980, in the Voyager 1 photos, together with Prometheus'],['The name','Pandora, of the box: the small moons of Saturn follow the mythology of the titans and giants'],['The orbit','One lap every 15.1 hours, a little slower than Prometheus']]}
  ],
  facts: ['For decades it was called the outer shepherd of the F ring, but Cassini showed that Prometheus is the one sculpting the ring.', 'Its surface is smooth because of the fine ring dust that settles on it.'],
  fict: null
},
puck: {
  kind: 'The dark sprite, the largest of the small ones',
  quick: [['DIAMETER','162 km'],['ORBIT','0.76 d'],['DISCOVERED','1985'],['DISTANCE','86,004 km'],['ALBEDO','0.11 · dark'],['PHOTO','Voyager 2, 1986']],
  sections: [
    {t:'THE LARGEST OF THE SMALL ONES', rows:[['What it is','The largest of the inner moons of Uranus, a dark cratered ball of 162 km between the rings and Miranda'],['The photo','Voyager 2 changed its program in a hurry to photograph it in January 1986: the only close-up image that exists'],['The craters','Three with names: Bogle, Butz and Lob, all sprites of British folklore'],['The color','As dark as coal, with an albedo of 0.11: the same color as the rings, probably the same material']]},
    {t:'RECORD', rows:[['Discovered','DEC 30, 1985, by Voyager 2, on the way to Uranus'],['The name','Puck, the mischievous sprite of A Midsummer Night\'s Dream'],['The neighborhood','One lap every 18 hours, outside the rings and inside Miranda']]}
  ],
  facts: ['Voyager 2 changed its plan in a hurry to photograph it: it is the only small moon of Uranus with a close-up photo.', 'It is as dark as coal, the same color as the rings of the planet.'],
  fict: 'Puck, Shakespeare\'s sprite, is the one who closes the play with the famous: if we shadows have offended.'
},
cordelia: {
  kind: 'The inner shepherd of the epsilon ring',
  quick: [['DIAMETER','~40 km'],['ORBIT','0.335 d'],['DISCOVERED','1986'],['DISTANCE','49,770 km'],['ROLE','inner shepherd'],['FATE','slowly falling']],
  sections: [
    {t:'THE SHEPHERD', rows:[['The role','It orbits just inside the epsilon ring and, with Ophelia outside, holds its edge in place by gravity'],['The proof','The rings of Uranus are as thin as threads because the shepherds sweep up what escapes: without them the ring would spread out'],['The innermost','It is the closest known moon to Uranus: one lap every 8 hours']]},
    {t:'RECORD', rows:[['Discovered','January 1986, in the images of Voyager 2'],['The name','Cordelia, the faithful daughter of King Lear'],['The future','It orbits faster than Uranus spins: the tide pulls it slowly down, toward the planet']]}
  ],
  facts: ['It and Ophelia hold the epsilon ring the way sheepdogs hold the flock: one inside, one outside.', 'It orbits faster than Uranus spins, so it is slowly falling toward the planet.'],
  fict: null
},
ofelia: {
  kind: 'The outer shepherd of the epsilon ring',
  quick: [['DIAMETER','~43 km'],['ORBIT','0.376 d'],['DISCOVERED','1986'],['DISTANCE','53,790 km'],['ROLE','outer shepherd'],['RING','epsilon']],
  sections: [
    {t:'THE SHEPHERD', rows:[['The role','It orbits just outside the epsilon ring, the brightest and widest of Uranus, and holds its outer edge'],['The ring','Epsilon is 20 to 100 km wide and the densest: without the shepherds it would disperse in a short time'],['The pair','Cordelia inside, Ophelia outside: the first pair of shepherds confirmed after those of Saturn']]},
    {t:'RECORD', rows:[['Discovered','January 1986, in the images of Voyager 2'],['The name','Ophelia, from Hamlet'],['The orbit','One lap every 9 hours, between the epsilon ring and the other small moons']]}
  ],
  facts: ['It holds the outer edge of the epsilon ring, the brightest of Uranus, while Cordelia holds the inner one.', 'It was discovered in the images of Voyager 2, in January 1986, days before the flyby.'],
  fict: null
},
galateia: {
  kind: 'The shepherd of the arcs of the Adams ring',
  quick: [['DIMENSIONS','176 × 174 × 160 km'],['ORBIT','0.429 d'],['DISCOVERED','1989'],['DISTANCE','61,953 km'],['ROLE','shepherd of the arcs'],['RESONANCE','42:43 with the ring']],
  sections: [
    {t:'THE ARCS', rows:[['The puzzle','The Adams ring has four denser stretches, the arcs Liberté, Égalité, Fraternité and Courage, which by physics should spread out within a few years'],['The shepherd','Galatea orbits just inside and the 42:43 resonance with the ring holds the material in the arcs'],['What is changing','The arcs are fading: Liberté has almost vanished since Voyager 2, and nobody knows why']]},
    {t:'RECORD', rows:[['Discovered','July 1989, in the Voyager 2 images, weeks before the flyby'],['The name','Galatea, the nereid loved by the cyclops Polyphemus'],['The orbit','One lap every 10.3 hours, faster than the day of Neptune: the tide pulls it slowly down']]}
  ],
  facts: ['It holds the arcs of the Adams ring through the 42:43 resonance: without it the material would spread around the whole ring within a few years.', 'It orbits faster than Neptune spins, so it is slowly falling toward the planet.'],
  fict: null
},
larissa: {
  kind: 'The moon found by a star that blinked',
  quick: [['DIMENSIONS','216 × 204 × 168 km'],['ORBIT','0.555 d'],['DISCOVERED','1981'],['DISTANCE','73,548 km'],['SHAPE','irregular, cratered'],['PHOTO','Voyager 2, 1989']],
  sections: [
    {t:'THE STAR THAT BLINKED', rows:[['1981','A star vanished for a few seconds behind something near Neptune, seen by Reitsema and team: the first clue, without knowing what it was'],['1989','Voyager 2 confirms: it was a moon, the fourth largest of Neptune, and photographs a dark, crater-filled potato'],['The color','Dark, reflecting some 9 percent of the light, like the other inner moons']]},
    {t:'RECORD', rows:[['The name','Larissa, a nymph and lover of Poseidon'],['The orbit','One lap every 13.3 hours, between Galatea and Proteus'],['The future','Like Galatea, it orbits faster than the day of Neptune and slowly descends']]}
  ],
  facts: ['It was discovered in 1981 when a star blinked behind it for seconds, eight years before Voyager 2 confirmed it.', 'It is the fourth largest moon of Neptune, and still only a dark 200 km potato.'],
  fict: null
},
metis: {
  kind: 'The innermost, inside the main ring',
  quick: [['DIMENSIONS','60 × 40 × 34 km'],['ORBIT','0.295 d'],['DISCOVERED','1979'],['DISTANCE','128,000 km'],['WHERE','at the edge of the main ring'],['FATE','slowly falling']],
  sections: [
    {t:'THE INNERMOST', rows:[['What it is','The closest moon to Jupiter: one lap every 7 hours, faster than the day of the planet'],['The ring','It orbits at the outer edge of the main ring and is one of its sources: the dust knocked off it by micrometeoroids'],['The future','Because it orbits faster than Jupiter spins, the tide pulls it down: one day it falls into the planet']]},
    {t:'RECORD', rows:[['Discovered','March 1979, by Stephen Synnott in the Voyager 1 images'],['The name','Metis, the first wife of Zeus, goddess of prudence'],['The visit','Galileo photographed it in the 1990s: a 60 km potato, one of the most elongated shapes among moons']]}
  ],
  facts: ['It is the closest moon to Jupiter and laps it in 7 hours, faster than the planet itself spins.', 'The dust that leaves it is one of the sources of the main ring of Jupiter.'],
  fict: null
},
tebe: {
  kind: 'The source of the outer gossamer ring',
  quick: [['DIMENSIONS','116 × 98 × 84 km'],['ORBIT','0.675 d'],['DISCOVERED','1979'],['DISTANCE','221,900 km'],['CRATER','Zethus, 40 km'],['RING','Thebe gossamer']],
  sections: [
    {t:'THE SOURCE OF THE RING', rows:[['The role','The dust knocked off it by impacts spreads into a faint ring, the Thebe gossamer, which reaches out to its orbit'],['The crater','Zethus, 40 km across, almost half the moon: it barely survived'],['The neighbor','Amalthea does the same with the inner gossamer: the two rings are the two moons slowly coming apart']]},
    {t:'RECORD', rows:[['Discovered','March 1979, by Stephen Synnott in the Voyager 1 images'],['The name','Thebe, a nymph and lover of Zeus; the crater is named after their son'],['The visit','Galileo passed close in the year 2000 and took the only close-up photos']]}
  ],
  facts: ['The dust that leaves it forms a whole ring of Jupiter, the Thebe gossamer.', 'The Zethus crater is 40 km across on a 100 km moon: the impact nearly split it.'],
  fict: null
},
disnomia: {
  desig: 'ERIS-I · MOON',
  kind: 'The moon that weighed Eris and demoted Pluto',
  quick: [['DIAMETER','~615 km'],['ORBIT','15.8 d'],['DISCOVERED','2005'],['DISTANCE','37,273 km'],['COLOR','very dark'],['ROTATION','locked, probably']],
  sections: [
    {t:'THE SCALE', rows:[['The trick','A moon is a scale: from the period and the distance of its orbit, Kepler\'s law gives the mass of the planet'],['2007','Mike Brown and Emily Schaller measured the orbit of Dysnomia with Hubble and Keck: Eris has 27 percent more mass than Pluto'],['The effect','It was the proof that Pluto was not the largest of the dwarfs: the 2006 IAU decision got the number it was missing']]},
    {t:'RECORD', rows:[['Discovered','September 10, 2005, at Keck, with adaptive optics, months after Eris'],['The name','Dysnomia, the goddess of lawlessness, daughter of Eris'],['The joke','The nickname of Eris was Xena; the moon became Gabrielle, the companion from the TV series, before the official name'],['The size','Some 615 km, a quarter of Eris: one of the largest moons of a dwarf planet']]}
  ],
  facts: ['It was by measuring its orbit that Eris was weighed: 27 percent more mass than Pluto.', 'Before the official names, Eris and the moon were nicknamed Xena and Gabrielle, after the TV series.'],
  fict: 'The nickname Xena, from the TV warrior, was the working name of Eris for two years, and the moon was Gabrielle: the IAU swapped them for the Greek names in 2006.'
},
tritao: {
  kind: 'Captured moon',
  quick: [['DIAMETER','2,707 km'],['ORBIT','5.9 d'],['DISCOVERED','1846'],['DIRECTION','retrograde'],['TEMP.','−235 °C'],['GEYSERS','active']],
  sections: [
    {t:'THE CAPTURE', rows:[['The clue','RETROGRADE orbit: it goes against Neptune\'s rotation, the only large moon like that'],['The origin','It was born in the Kuiper Belt, a direct cousin of Pluto, and was captured'],['The price','The capture probably destroyed Neptune\'s original moons'],['Discovered','1846 · William Lassell, 17 days after Neptune itself']]},
    {t:'AN ACTIVE WORLD', rows:[['Geysers','Nitrogen jets 8 km tall, seen by Voyager 2 in 1989'],['The surface','Nitrogen ice with a cantaloupe-skin texture, young and renewed'],['Temperature','−235 °C: colder than Pluto, one of the coldest places in the system'],['Atmosphere','Thin, of nitrogen, with clouds and winds']]},
    {t:'THE FATE', rows:[['The spiral','The retrograde orbit shrinks by tides: it slowly falls inward'],['The end','In ~3.6 billion years it crosses the Roche limit and is torn apart'],['The legacy','Neptune will get a giant ring, maybe more spectacular than Saturn\'s']]}
  ],
  facts: ['A Kuiper Belt world "kidnapped" by Neptune, a cousin of Pluto.', 'It is colder than Pluto, and still has active nitrogen geysers.', 'One day it will be torn apart by tides and become a giant ring around Neptune.'],
  fict: 'The only large moon that orbits backwards fascinates writers: it appears from Arthur C. Clarke to games like Destiny.'
},
proteu: {
  kind: 'The dark box that almost became a ball',
  quick: [['DIMENSIONS','424 × 390 × 396 km'],['GRAVITY','0.007 g'],['ORBIT','1.12 d'],['DISCOVERED','1989'],['DISTANCE','118,000 km'],['ALBEDO','0.10']],
  sections: [
    {t:'NEPTUNE\'S SECOND', rows:[['The size','About 420 km: the second largest moon of Neptune, and nobody knew about it until Voyager 2 arrived'],['The shape','A box with rounded corners: it is close to the largest size a body can have without gravity rounding it'],['The darkness','It reflects only 10 percent of the light: one of the darkest objects in the system']]},
    {t:'THE ORBIT', rows:[['Where it is','At 118,000 km, inside the orbit of Triton, going around in 27 hours'],['The rotation','Synchronous: it always shows the same face to Neptune'],['The origin','It probably re-formed from the debris that Triton\'s capture scattered']]},
    {t:'RECORD', rows:[['1989','Discovered in the images of Voyager 2, the only probe that ever passed Neptune'],['Pharos','The 230 km crater, more than half the moon\'s diameter'],['The name','The shape-shifting sea god, shepherd of Poseidon\'s seals']]}
  ],
  facts: ['It is the second largest moon of Neptune and stayed hidden until 1989, because it is as dark as coal and glued to the planet\'s glare.', 'It has nearly the largest size a body can have without its own gravity rounding it.'],
  fict: null
},
nereida: {
  kind: 'The moon with the most eccentric orbit known',
  quick: [['DIAMETER','~340 km'],['GRAVITY','0.007 g'],['ORBIT','360.1 d'],['DISCOVERED','1949'],['DISTANCE','1.4 to 9.7 million km'],['ECCENTRICITY','0.75']],
  sections: [
    {t:'THE WILD ORBIT', rows:[['The eccentricity','0.75: the most eccentric of all known moons, almost a comet'],['The back and forth','It comes within 1.4 million km of Neptune and swings out to 9.7 million, every 360-day lap'],['The cause','Triton\'s capture probably shook its orbit into this shape']]},
    {t:'NEPTUNE\'S THIRD', rows:[['The size','About 340 km, Neptune\'s third moon by size'],['The surface','Neutral gray, with water ice; the brightness varies and nobody knows the rotation period for sure'],['The visit','Voyager 2 passed 4.7 million km away in 1989: only a blur of a few pixels']]},
    {t:'RECORD', rows:[['1949','Discovered by Gerard Kuiper by photography, 103 years after Triton'],['Until 1989','It was Neptune\'s second and last known moon for four decades'],['The name','The Nereids, the fifty sea nymphs of Greek mythology']]}
  ],
  facts: ['It has the most eccentric orbit of all known moons: its distance to Neptune varies sevenfold in a single lap.', 'For forty years, from 1949 to 1989, Neptune had only two known moons: Triton and this one.'],
  fict: null
},
caronte: {
  kind: 'Binary moon',
  quick: [['DIAMETER','1,212 km'],['ORBIT','6.4 d'],['DISCOVERED','1978'],['SYSTEM','binary']],
  sections: [
    {t:'RECORD', rows:[['Discovered','1978 · James Christy'],['Proportion','Half the diameter of Pluto'],['Rotation','Mutually synchronous, each always faces the other'],['Mordor Macula','The dark reddish patch at the north pole']]}
  ],
  facts: ['The center of mass lies OUTSIDE Pluto: technically the two orbit a point in space.'],
  fict: null
},
estige: {
  kind: 'The smallest and innermost of the little ones',
  quick: [['DIMENSIONS','16 × 9 × 8 km'],['ORBIT','20.2 d'],['DISCOVERED','2012'],['DISTANCE','42,656 km'],['ROTATION','chaotic'],['PHOTO','New Horizons, 2015']],
  sections: [
    {t:'THE LAST ONE FOUND', rows:[['2012','Discovered by Hubble in the survey preparing for New Horizons\' arrival: the team was looking for moons that could be a collision hazard'],['The size','Some 16 km on its longest side, the smallest known moon of Pluto'],['The orbit','The innermost of the little ones, at 42,000 km, going around in 20 days']]},
    {t:'THE FOUR LITTLE ONES', rows:[['The dance','Styx, Nix, Kerberos and Hydra spin CHAOTICALLY: the double pull of Pluto and Charon prevents a regular day'],['The resonance','The orbits of the four fall into near-integer ratios with Charon\'s (3, 4, 5 and 6 laps)'],['The origin','Probably the debris of the giant impact that formed Charon']]},
    {t:'RECORD', rows:[['The name','The river that separated the world of the living from Hades, keeping Pluto\'s underworld theme'],['The visit','New Horizons photographed it in July 2015: an elongated grain a few pixels wide']]}
  ],
  facts: ['It is the smallest known moon of Pluto, some 16 km, found only in 2012 while Hubble looked for hazards to New Horizons.', 'It spins chaotically: with two large bodies pulling, none of the four little moons has a regular day.'],
  fict: null
},
nix: {
  kind: 'The little one with the red spot',
  quick: [['DIMENSIONS','50 × 33 × 31 km'],['ORBIT','24.9 d'],['DISCOVERED','2005'],['DISTANCE','48,694 km'],['ROTATION','chaotic'],['SPOT','red, a crater']],
  sections: [
    {t:'THE DISCOVERY', rows:[['2005','Found by Hubble together with Hydra, by the team preparing New Horizons'],['The name','Nyx, the Greek goddess of the night and mother of Charon; spelled with an i to avoid confusion with asteroid 3908 Nyx'],['The pair','It and Hydra were the first new moons of Pluto since Charon, in 1978']]},
    {t:'THE SPOT', rows:[['The color','Light gray, with a large REDDISH spot that is an impact crater'],['The size','Some 50 km on its longest side, the second of the little ones'],['The rotation','Chaotic: in 2015 it measured a 43-hour day, but that changes all the time']]},
    {t:'RECORD', rows:[['The visit','New Horizons passed 23,000 km away in 2015 and showed the elongated shape and the spot'],['The surface','Relatively clean water ice, reflecting light well']]}
  ],
  facts: ['It has a large reddish spot, a crater, on a world of light gray ice.', 'Like all of Pluto\'s little moons, it spins chaotically: there is no predicting which side will face the planet.'],
  fict: null
},
cerbero: {
  kind: 'The two-lobed watchdog',
  quick: [['DIMENSIONS','19 × 10 × 9 km'],['ORBIT','32.2 d'],['DISCOVERED','2011'],['DISTANCE','57,783 km'],['ROTATION','chaotic'],['SHAPE','two lobes']],
  sections: [
    {t:'THE SURPRISE', rows:[['The prediction','Before New Horizons, it was thought to be a large, very dark moon, given how little light it reflected'],['The reality','It is small and BRIGHT: 19 km, with two lobes stuck together, like two snowballs glued'],['The lesson','Reflecting little light in total could mean big and dark or small and bright; small won']]},
    {t:'THE ORBIT', rows:[['Where it is','Between Nix and Hydra, at 58,000 km, in 32 days'],['The dance','Chaotic rotation, like its little sisters, because of the Pluto-Charon pair']]},
    {t:'RECORD', rows:[['2011','Discovered by Hubble, in the safety survey for the probe\'s arrival'],['The name','The three-headed dog that guards the entrance to the underworld']]}
  ],
  facts: ['Everyone expected a large, dark moon; New Horizons showed a small, bright, two-lobed one.', 'It was found in 2011 by Hubble while the team searched for hazards on New Horizons\' path.'],
  fict: null
},
hidra: {
  kind: 'The outermost and brightest of the little ones',
  quick: [['DIMENSIONS','51 × 36 × 31 km'],['ORBIT','38.2 d'],['DISCOVERED','2005'],['DISTANCE','64,738 km'],['ROTATION','chaotic · 10 h'],['SURFACE','clean water ice']],
  sections: [
    {t:'THE BRIGHTEST', rows:[['The surface','Almost pure water ice, reflecting more light than any other of the little ones'],['The size','Some 51 km on its longest side, tied with Nix as the largest of the four'],['The rotation','The fastest in the Pluto system: a day of about 10 hours, and chaotic']]},
    {t:'THE ORBIT', rows:[['Where it is','The outermost of the five moons, at 65,000 km, in 38 days'],['The resonance','Nearly 6 laps of Charon for each of its own']]},
    {t:'RECORD', rows:[['2005','Discovered by Hubble together with Nix'],['The name','The many-headed serpent, guardian of Hades, keeping the underworld theme'],['The visit','New Horizons photographed it in 2015 from 230,000 km, showing the bean shape']]}
  ],
  facts: ['It is Pluto\'s brightest moon: almost pure water ice, like fresh snow.', 'It spins in about 10 hours, the fastest day in the whole Pluto system, and chaotic on top of that.'],
  fict: null
},
apollo8: {
  kind: 'The first humans to leave the Earth',
  quick: [['LAUNCH','12/21/1968'],['CREW','Borman · Lovell · Anders'],['LUNAR ORBITS','10, on Christmas Eve'],['FIRST TIME','humans beyond Earth orbit'],['THE PHOTO','Earthrise, 12/24/1968'],['RETURN','12/27/1968']],
  sections: [
    {t:'THE MISSION', rows:[['The boldness','The lunar module was not ready, and NASA decided to go anyway: straight to lunar orbit'],['The first','Borman, Lovell and Anders: the first humans to leave Earth\'s gravity'],['The far side','The first human EYES to see the side the Earth never sees'],['Christmas','Ten laps around the Moon on Christmas Eve 1968']]},
    {t:'EARTHRISE', rows:[['The moment','On the 4th lap, Anders saw the Earth rising over the lunar horizon and scrambled for the color film'],['The photo','The blue Earth, small and whole, floating over a dead gray ground'],['The effect','It is cited as the portrait that helped found the environmental movement'],['The irony','They went to the Moon and the discovery was the Earth']]},
    {t:'RECORD', rows:[['The reading','On Christmas Eve the crew read from Genesis live to the largest audience in history until then'],['The telegram','After a year of wars and assassinations, an anonymous person wrote to NASA: you saved 1968'],['The path','The route and the lunar insertion of Apollo 8 opened the door to the Apollo 11 landing']]}
  ],
  facts: ['They were the first humans to leave Earth\'s gravity and to see the far side of the Moon with their own eyes.', 'The Earthrise photo, taken on the fourth orbit, is cited as the portrait that helped found the environmental movement.', 'The Genesis reading on Christmas Eve was the most watched broadcast in history up to that moment.'],
  fict: '1968 had been so hard that an anonymous person sent NASA a telegram: thank you, Apollo 8, you saved 1968.'
},
apollo11: {
  kind: 'The Saturn V that took humanity to the Moon',
  quick: [['LAUNCH','7/16/1969'],['SIZE','110 m, the Saturn V'],['CREW','Armstrong · Aldrin · Collins'],['LANDING','7/20/1969, Sea of Tranquility'],['ON THE SURFACE','21 h 36 min'],['RETURN','7/24/1969']],
  sections: [
    {t:'THE MISSION, DAY BY DAY', rows:[['7/16','Launch from Kennedy at 9:32; three hours later, translunar injection'],['7/17 to 7/18','Outbound cruise with a single course correction'],['7/19','Entry into lunar orbit, 30 laps begin'],['7/20','The Eagle descends: "Houston, the Eagle has landed". The step comes at night'],['7/21','Liftoff from the Moon and rendezvous with Collins in the Columbia'],['7/22 to 7/23','The way back, with TV broadcasts to the world'],['7/24','Reentry and splashdown in the Pacific, 8 days later']]},
    {t:'THE SATURN V', rows:[['The size','110 meters, a 36-story building rising whole'],['The power','The most powerful rocket ever launched until Starship, half a century later'],['The engines','Five F-1s burning 13 tonnes of fuel PER SECOND'],['Position here','Symbolic: the real route was Earth, lunar orbit, Sea of Tranquility']]},
    {t:'THE LANDING', rows:[['The Eagle','Armstrong took manual control with alarms sounding and boulders on the target'],['The fuel','It landed with about 25 seconds of margin in the tank'],['The line','"One small step for a man, one giant leap for mankind"'],['The audience','600 million people watching live, the absolute record of the time']]},
    {t:'RECORD', rows:[['The computer','Less memory than a pocket calculator, and it was enough'],['The flag','It fell with the blast of the Eagle\'s liftoff; Aldrin saw it through the window'],['The return','Splashdown in the Pacific and a 21-day quarantine against "lunar germs"']]}
  ],
  facts: ['The onboard computer had 72 kB: your microwave has more.', 'Armstrong landed manually with 25 seconds of fuel to spare.', '600 million people stopped to watch, almost a quarter of humanity in 1969.'],
  fict: 'From 2001 to First Man, it is the most filmed event of the space age, and the conspiracy theories about it became a cultural joke.'
},
apollo13: {
  kind: 'The most successful failure in history',
  quick: [['LAUNCH','4/11/1970'],['THE EXPLOSION','4/13, O₂ tank'],['CREW','Lovell · Swigert · Haise'],['THE ROUTE','free return around the Moon'],['SPLASHDOWN','4/17/1970'],['OUTCOME','everyone alive']],
  sections: [
    {t:'THE MISSION, DAY BY DAY', rows:[['4/11','Launch at 13:13; an engine shuts down early, but the route holds'],['4/13','The O₂ tank explodes 330,000 km out: "Houston, we\'ve had a problem"'],['4/14','The crew moves into the lunar module and swings around the Moon'],['4/15 to 4/16','Cold of 4 °C, rationed water and the CO₂ filter improvisation'],['4/17','A 6-minute silent reentry and splashdown: everyone alive']]},
    {t:'HOUSTON, WE\'VE HAD A PROBLEM', rows:[['4/13/1970','An oxygen tank explodes 330,000 km from Earth'],['The real line','"Houston, we\'ve had a problem", in the past tense; Lovell corrected everyone'],['The decision','No fuel to turn around: the route was to swing AROUND the Moon'],['The lifeboat','The crew moved into the lunar module, designed for 2 people for 2 days']]},
    {t:'THE IMPROVISATION', rows:[['The CO₂','Square filters in round sockets: duct tape, a sock and the cover of a manual'],['The cold','4 °C, sweating walls, almost no water or power'],['The return','Course corrections by eye, aiming at the Earth through the window'],['4/17','Perfect splashdown in the Pacific: the whole world breathed']]}
  ],
  facts: ['The explosion happened 330,000 km from home, and still everyone came back alive.', 'The CO₂ filter fix used duct tape, a sock and the cover of a manual.', 'They hold the record for distance from Earth: 400,171 km, swinging around the Moon.'],
  fict: 'The 1995 film with Tom Hanks immortalized the line in the present tense, "Houston, we have a problem", and Lovell kept correcting: it was in the past tense.'
},
apollo17: {
  kind: 'The farewell to the Moon',
  quick: [['LAUNCH','12/7/1972, the only night launch'],['CREW','Cernan · Evans · Schmitt'],['ON THE SURFACE','3 days and 3 moonwalks'],['THE SCIENTIST','Schmitt, the first geologist on the Moon'],['THE ROVER','35.7 km driven'],['RETURN','12/19/1972']],
  sections: [
    {t:'THE FAREWELL', rows:[['The mission','The longest and most scientific: 3 days in the Taurus-Littrow valley'],['The geologist','Harrison Schmitt, the first and only scientist to walk on the Moon'],['The rover','35.7 km on the rover, the lunar driving record to this day'],['The last step','Gene Cernan climbed the ladder last on 12/14/1972: nobody has gone back since']]},
    {t:'BLUE MARBLE', rows:[['The photo','On the way to the Moon, the crew photographed the WHOLE Earth fully lit'],['The portrait','The Blue Marble became one of the most reproduced images in history'],['The pair','Earthrise (1968) opened the era; Blue Marble (1972) closed it']]},
    {t:'RECORD', rows:[['The line','Cernan: we leave as we came and, God willing, as we shall return, with peace and hope for all mankind'],['The samples','110 kg of rocks, including the orange soil that puzzled the geologists'],['The legacy','The end of the program: Artemis is the attempt to reopen the door']]}
  ],
  facts: ['Gene Cernan was the last human being to walk on the Moon, in December 1972: nobody has gone back since.', 'The Blue Marble photo, the whole Earth fully lit, was taken on the way to the Moon on this mission.', 'Harrison Schmitt was the first and only scientist, a geologist, to walk on the Moon.'],
  fict: 'Cernan\'s farewell line still closes documentaries today, and the orange soil of Taurus-Littrow became legend among geologists.'
},
artemis1: {
  kind: 'The return of the road to the Moon, with nobody aboard',
  quick: [['LAUNCH','11/16/2022'],['ROCKET','SLS Block 1, 98 m'],['CAPSULE','Orion'],['CREW','mannequins Campos, Helga and Zohar'],['DURATION','25.5 days'],['RECORD','432,000 km from Earth']],
  sections: [
    {t:'THE MISSION', rows:[['The test','The first flight of the SLS with Orion: everything new, nobody aboard'],['The route','A distant RETROGRADE orbit around the Moon: wide, stable and economical'],['The record','432,000 km from Earth: no spacecraft built for people has gone so far'],['The return','Reentry at 40,000 km/h testing the heat shield, splashdown in the Pacific']]},
    {t:'RECORD', rows:[['The commander','The mannequin Moonikin Campos, a tribute to Arturo Campos, the engineer who helped save Apollo 13'],['The passengers','Helga and Zohar, torsos that measured radiation for future crews'],['The legacy','It opened the way: Artemis II takes people down the same corridor']]}
  ],
  facts: ['The capsule went farther than any spacecraft built for humans: 432,000 km from Earth.', 'The commander was a mannequin named after the engineer who helped save Apollo 13.'],
  fict: 'The plush Snoopy floating in the cabin served as the official zero-gravity indicator.'
},
artemis2: {
  desig: 'CREWED MISSION · 2026',
  kind: 'The first humans back to the Moon since 1972',
  quick: [['LAUNCH','4/1/2026 · 22:35 UTC'],['CREW','Wiseman · Glover · Koch · Hansen'],['CAPSULE','Orion Integrity'],['PROFILE','free-return flyby'],['DURATION','9 d 1 h 32 min'],['RECORD','406,771 km from Earth']],
  sections: [
    {t:'THE MISSION', rows:[['The flight','Launched on April 1, 2026 from pad 39B, Orion Integrity swung around the Moon and splashed down in the Pacific on April 11'],['The crew','Reid Wiseman (commander), Victor Glover (pilot), Christina Koch and Jeremy Hansen'],['The firsts','Koch: the first woman to go to the Moon; Hansen: the first non-American; Glover: the first Black astronaut'],['What it tested','Orion with people aboard, life support and the path for Artemis III']]},
    {t:'THE ROUTE', rows:[['The high orbit','On day one, a 185 by 70,000 km orbit to test the ship close to home'],['The injection','On day two, six minutes of the Orion engine (388 m/s) sent it to the Moon'],['The swing-by','On April 6 it passed 6,545 km above the far side, on a free return: the same safety route that saved Apollo 13'],['The record','406,771 km from Earth: the farthest point human beings have ever reached, 6,600 km beyond Apollo 13']]},
    {t:'RECORD', rows:[['The timeline here','The MEASURED trajectory of Orion (JPL Horizons, -1024), from the end of day one to reentry'],['The return','Reentry at 122 km of altitude and splashdown off Baja California, 9 days 1 h 32 min after launch']]}
  ],
  facts: ['It was the first crewed mission to the Moon since Apollo 17, in 1972.', 'The four reached 406,771 km from Earth: no human being had ever gone that far.'],
  fict: 'The four became celebrities at the 2023 announcement: the first lunar cast presented to the world in half a century.'
},
luna9: {
  kind: 'The first soft landing on another world',
  quick: [['LAUNCH','1/31/1966'],['COUNTRY','Soviet Union'],['LANDING','2/3/1966, the FIRST soft one'],['MASS','99 kg on the ground'],['THE PHOTOS','the first FROM the surface'],['TRANSMISSIONS','3 days of panoramas']],
  sections: [
    {t:'THE PROOF', rows:[['The fear','Until then, it was feared the lunar soil was a treacherous dust that would swallow any craft'],['The answer','Luna 9 landed, did NOT sink, and proved you can stand on the Moon'],['The technique','An ejected capsule that bounced like a ball and opened up in petals'],['The feat','Humanity\'s first soft landing on ANOTHER WORLD']]},
    {t:'RECORD', rows:[['The photos','The first images taken FROM the surface of another celestial body'],['The leak','England\'s Jodrell Bank observatory intercepted the signal and the newspapers published the photos BEFORE the Soviets'],['The context','Three years before Apollo 11: the race was fierce'],['The route here','Direct descent, no orbit: the mission ENDS on the lunar ground']]}
  ],
  facts: ['It was humanity\'s first soft landing on another world, and it proved the lunar soil holds weight.', 'Jodrell Bank observatory intercepted the signal and the British newspapers published the photos before the Soviet Union itself.'],
  fict: 'The Daily Express splashed the stolen photos of the Moon on its front page, and the USSR learned from the press that the world had already seen them.'
},
luna16: {
  kind: 'The Moon delivered by a robot',
  quick: [['LAUNCH','9/12/1970'],['COUNTRY','Soviet Union'],['SAMPLE','101 g of lunar soil'],['THE FIRST','automatic sample return in history'],['DRILLING','35 cm in the Sea of Fertility'],['RETURN','9/24/1970']],
  sections: [
    {t:'THE ROBOT THAT BROUGHT THE MOON', rows:[['The feat','It landed, drilled, stored 101 grams and BROUGHT them back, all without people'],['The context','One year after Apollo 11: the Soviet answer was to prove the robotic path'],['The drill','35 cm of drilling in the Sea of Fertility'],['The return','The capsule parachuted down onto the Kazakh steppe']]},
    {t:'RECORD', rows:[['The legacy','The robotic path of Luna 16 is the same one China retraced with the Chang\'e missions'],['The exchange','Years later, the USSR and NASA swapped samples: grams from Luna for grams from Apollo'],['The route here','Orbit, landing, liftoff of the ascent stage only, and the trip back']]}
  ],
  facts: ['The first mission in history to land on another world and BRING a sample back with no crew at all.', 'The USSR and NASA ended up swapping samples: grams from Luna 16 for grams from the Apollo missions.'],
  fict: 'The 101 grams became stamps, museum pieces and even auctions: in 2018 three tiny grains from Luna 16 sold for 855,000 dollars.'
},
change4: {
  kind: 'The first landing on the far side',
  quick: [['LAUNCH','12/8/2018'],['COUNTRY','China'],['LANDING','1/3/2019, the first on the FAR SIDE'],['ROVER','Yutu-2, the longest-lived on the Moon'],['THE BRIDGE','the Queqiao satellite, behind the Moon'],['THE SPROUT','the first plant to sprout on the Moon']],
  sections: [
    {t:'THE FAR SIDE', rows:[['The problem','The far side does NOT see the Earth: no radio signal reaches it directly'],['The bridge','The Queqiao satellite, hovering BEHIND the Moon, relays every message'],['The place','Von Kármán crater, inside the South Pole-Aitken basin: the largest impact basin in the system'],['The wait','Weeks in orbit waiting for the SUN to rise on the far side to land in daylight']]},
    {t:'RECORD', rows:[['The rover','Yutu-2, the Jade Rabbit: it became the longest-lived rover in lunar history'],['The sprout','A cotton seed SPROUTED aboard: the first living thing to be born on another world (the lunar night took it)'],['The names','Chang\'e is the goddess of the Moon; Yutu, the rabbit who lives with her'],['The trio of eras','Luna opened the way, Apollo took people, Chang\'e landed where nobody could see']]}
  ],
  facts: ['It was the first landing in history on the far side of the Moon, possible only with a relay satellite hovering behind it.', 'A cotton seed sprouted aboard: the first living thing to be born on another world.', 'The Yutu-2 rover became the longest-lived in lunar history.'],
  fict: 'Chang\'e is the goddess who lives on the Moon with the rabbit Yutu in Chinese mythology: the mission took both back home.'
},
slim: {
  kind: 'The sharpshooter that landed on its feet... almost',
  quick: [['LAUNCH','9/7/2023'],['COUNTRY','Japan (JAXA)'],['PRECISION','landed 55 m from the target'],['THE TUMBLE','nose down, and it worked'],['SURVIVED','3 lunar nights'],['ROVERS','LEV-1 and the spherical SORA-Q']],
  sections: [
    {t:'THE SHARPSHOOTER', rows:[['The goal','To land within 100 m of the target, when missing by kilometers was normal'],['The result','55 meters: the era of surgical landings began'],['The tumble','An engine failed at the end and it stopped NOSE down on the ground, and still worked'],['The route','4 months on a fuel-saving trajectory to lunar orbit']]},
    {t:'RECORD', rows:[['The survival','Designed for ONE lunar night, it endured three, at −170 °C'],['The robots','The hopping LEV-1 and SORA-Q, a sphere that opens into a rover'],['The toy','SORA-Q was made with Takara Tomy, the maker of Transformers'],['The club','Japan became the 5th country to soft-land on the Moon']]}
  ],
  facts: ['It landed 55 meters from the target, when missing by kilometers was normal: the first precision landing on the Moon.', 'An engine failed, it stopped upside down, and still it completed its mission and survived three lunar nights.'],
  fict: 'The spherical rover SORA-Q was created with Takara Tomy, the maker of Transformers: a real toy exploring the Moon.'
},
/* ---- fase 2, parte 3 (r239): sondas, satelites, cometas, visitantes e regioes ---- */
viking1: {
  kind: 'The first photo of the ground of Mars',
  quick: [['LAUNCH','8/20/1975'],['LANDING','7/20/1976, 7 years after Apollo 11'],['THE FIRST','photo of the Martian surface'],['THE SEARCH','4 life experiments aboard'],['LASTED','6 years on the ground (plan: 90 days)'],['THE PAIR','Viking 2 landed 6 weeks later']],
  sections: [
    {t:'THE PIONEER', rows:[['The feat','The first American landing on Mars, and the first PHOTO of the Martian ground'],['The date','July 20, 1976: exactly seven years after the Apollo 11 landing'],['The duo','An orbiter mapping from above and the lander working on the ground'],['The lifetime','Planned for 90 days, it transmitted for SIX YEARS']]},
    {t:'THE SEARCH FOR LIFE', rows:[['The experiments','Four biological tests, the first ever run on another planet'],['The result','One of them came back POSITIVE, the others did not: the debate lasts to this day'],['The lesson','Mars does not give easy answers: that is why the rovers keep going'],['The legacy','Every modern Mars mission descends from Viking']]}
  ],
  facts: ['It took the first photo of the surface of Mars, exactly seven years after the Apollo 11 landing.', 'One of the four life experiments came back positive, and the scientific debate lasts to this day.', 'Planned for 90 days, it worked for six years on the ground.'],
  fict: 'The ambiguous result of the life experiment has fed books for half a century: what if it found it, and nobody believed?'
},
eurybates: {
  kind: 'The Trojan that Lucy visits in 2027',
  quick: [['DIAMETER','64 km'],['WHERE','L4 point, 60° ahead of Jupiter'],['YEAR','11.9 years'],['MOON','Queta, ~1 km'],['DISCOVERED','1973'],['VISIT','Lucy · AUG 2027']],
  sections: [
    {t:'THE TROJANS', rows:[['What they are','Asteroids trapped at the L4 and L5 Lagrange points of Jupiter, 60 degrees ahead of and behind it in the same orbit: more than 10,000 cataloged, maybe as many as the main belt'],['The two camps','The leading one (L4) carries names of Greeks from the Iliad, the trailing one (L5) of Trojans; Hektor and Patroclus ended up on the wrong side because they were named before the rule'],['The origin','Probably captured from the Kuiper belt when the giants migrated, 4 billion years ago: fossils of the young system']]},
    {t:'RECORD', rows:[['What it is','The largest of a family of collision shards, the darkest of Lucy\'s targets'],['Queta','A 1 km moon discovered by Hubble in 2020, in the preparation of the mission'],['Discovered','September 19, 1973, by C. J. van Houten and Tom Gehrels, on the Palomar plates'],['Here on the map','JPL elements at the epoch of June 9, 2026: on the scenic map it sits on the orbit of Jupiter, 60 degrees ahead']]}
  ],
  facts: ['It is trapped 60 degrees ahead of Jupiter, at the L4 point, with thousands of companions: the fossils of the migration of the giants.', 'Lucy passes by it in August 2027, and by the 1 km moon Queta.'],
  fict: 'Eurybates was the herald of Odysseus in the Iliad; the L4 Trojans are the Greek camp.'
},
hektor: {
  kind: 'The largest of the Trojans, a double peanut',
  quick: [['DIMENSIONS','~370 × 200 km'],['WHERE','L4 point'],['YEAR','12.1 years'],['SHAPE','two lobes, contact binary'],['MOON','Skamandrios, 12 km'],['DISCOVERED','1907']],
  sections: [
    {t:'THE GIANT', rows:[['The size','The largest known Trojan: some 250 km in mean diameter, but elongated like a 370 km peanut'],['The shape','Two lobes touching, probably two bodies that came together slowly'],['The moon','Skamandrios, 12 km, discovered at Keck in 2006, orbits in 3 days'],['The wrong side','Hektor was a Trojan, but sits in the Greek camp (L4): it was named in 1907, before the rule of the two camps']]},
    {t:'RECORD', rows:[['Discovered','February 10, 1907, by August Kopff, in Heidelberg'],['Inclination','18 degrees above the plane: one of the most inclined Trojans'],['Here on the map','JPL elements at the epoch of June 9, 2026']]}
  ],
  facts: ['It is the largest Trojan of Jupiter and is shaped like a peanut: two lobes of rock touching.', 'Hektor was a Trojan, but sits in the Greek camp: it was named before the rule that separates the two swarms.'],
  fict: null
},
patroclus: {
  kind: 'The binary pair that closes the journey of Lucy',
  quick: [['DIAMETER','113 km + 104 km'],['WHERE','L5 point, 60° behind Jupiter'],['YEAR','11.9 years'],['THE PAIR','Menoetius, 680 km away'],['DISCOVERED','1906'],['VISIT','Lucy · MAR 2033']],
  sections: [
    {t:'THE PAIR', rows:[['What it is','Two nearly equal bodies, Patroclus and Menoetius, circling each other every 4.3 days, 680 km apart: a true binary, not a moon'],['The density','Less than that of water: they are loose balls of ice and rock, similar to the objects of the Kuiper belt'],['The wrong side','Patroclus was a Greek, but sits in the Trojan camp (L5): named in 1906, before the rule']]},
    {t:'RECORD', rows:[['Discovered','October 17, 1906, by August Kopff: the second Trojan found, after Achilles'],['The visit','Lucy closes the mission at it, in March 2033, after an Earth slingshot in 2030'],['Here on the map','JPL elements at the epoch of June 9, 2026: on the scenic map it sits on the orbit of Jupiter, 60 degrees behind']]}
  ],
  facts: ['It is a binary of two nearly equal bodies circling each other every 4.3 days.', 'It is the last target of Lucy, in 2033, on the trailing side of Jupiter.'],
  fict: 'Patroclus, the friend of Achilles; Menoetius, his father: the pair carries the genealogy of the Iliad.'
},
lucy: {
  kind: 'The fossil hunter: twelve years among the Trojans of Jupiter',
  quick: [['LAUNCH','10/16/2021 · Atlas V'],['TARGETS','8 asteroids in 12 years'],['FIRST TROJAN','Eurybates · AUG 2027'],['THE END','Patroclus and Menoetius · MAR 2033'],['THE NAME','the 3.2-million-year-old fossil'],['AGENCY','NASA']],
  sections: [
    {t:'THE MISSION', rows:[['The name','Lucy, the 3.2-million-year-old Australopithecus fossil that rewrote human origins: the Trojans are the fossils of the Solar System'],['The itinerary','Twelve years, two Earth slingshots, two warm-up asteroids in the belt, five Trojans in the L4 camp and the Patroclus-Menoetius pair in L5: no probe has visited so many worlds'],['The surprise','Dinkinesh, the first target, had a moon made of two touching pieces, the first contact-binary moon ever seen'],['The power','The largest solar panels ever used so far from the Sun, 7 meters across each']]},
    {t:'RECORD', rows:[['Where it is now','On the way to the L4 camp of Jupiter, some 5 AU from the Sun in September 2026'],['The plaque','It carries a plaque with messages from Carl Sagan, the Beatles (the song that named the fossil) and poets'],['Here on the map','The real JPL route up to today; the timeline follows the planned route to Patroclus, in 2033']]}
  ],
  facts: ['It will visit eight asteroids in twelve years, the record for any probe.', 'The name comes from the Lucy fossil, which in turn comes from the Beatles song playing at the camp in 1974.', 'The first target, Dinkinesh, had a moon made of two touching pieces: nobody had seen one like it.'],
  fict: 'The Lucy plaque carries the lyrics of Lucy in the Sky with Diamonds: the probe, the fossil and the Beatles song in the same name.'
},
juice: {
  kind: 'On its way to the icy moons of Jupiter',
  quick: [['LAUNCH','4/14/2023 · Ariane 5'],['ARRIVAL','July 2031, at Jupiter'],['THE TARGET','Ganymede, Callisto and Europa'],['THE END','in orbit around Ganymede, 2034-35'],['SLINGSHOTS','Moon-Earth, Venus, Earth, Earth'],['AGENCY','ESA']],
  sections: [
    {t:'THE MISSION', rows:[['The name','JUpiter ICy moons Explorer: the first European mission to the outer system'],['The target','The hidden oceans of Ganymede, Callisto and Europa: 35 flybys, and at the end the first ORBIT around a moon of another planet, Ganymede'],['The path','Eight years and four gravity assists: without them the rocket could not send 6 tonnes to Jupiter'],['The panels','85 m² of solar panels, the largest ever sent to the outer system: at Jupiter the Sun shines 25 times fainter']]},
    {t:'RECORD', rows:[['Where it is now','Arriving at Earth for the slingshot of September 28, 2026, 15,000 km from the center of the planet'],['The radar','It will measure the thickness of the ice of Ganymede with a radar that sees 9 km down'],['The pair','It arrives in 2031, a year after NASA\'s Europa Clipper: the two will work together'],['Here on the map','The real JPL route up to today; the timeline follows the planned route, with the slingshots, to Jupiter in July 2031']]}
  ],
  facts: ['It will be the first probe to orbit a moon of another planet: Ganymede, in 2034.', 'It needs four gravity assists over eight years to reach Jupiter.', 'It carries the largest solar panels ever sent to the outer system: 85 square meters.'],
  fict: 'JUICE carries a plaque with the pages of the book in which Galileo announced the moons of Jupiter, in 1610.'
},
clipper: {
  kind: 'The hunter of the ocean of Europa',
  quick: [['LAUNCH','10/14/2024 · Falcon Heavy'],['ARRIVAL','April 2030, at Jupiter'],['THE TARGET','Europa, 49 flybys'],['CLOSEST','25 km from the surface'],['SIZE','30 m with the panels open'],['AGENCY','NASA']],
  sections: [
    {t:'THE MISSION', rows:[['The target','The ocean of Europa, with twice the water of the Earth under some 30 km of ice'],['The tactic','It does not orbit Europa: the radiation of Jupiter would fry the probe in weeks; it orbits Jupiter and passes Europa 49 times, getting within 25 km'],['What it looks for','Whether the ocean has the ingredients of life: thin ice, plumes, surface chemistry'],['The size','The largest planetary probe of NASA: 30 meters end to end with the panels open']]},
    {t:'RECORD', rows:[['Where it is now','On the way back to Earth for the slingshot of December 3, 2026, about 0.9 AU from the Sun'],['The scare','In 2024 its transistors turned out sensitive to radiation; NASA tested them and decided to launch anyway'],['The plaque','It carries a poem by Ada Limón and 2.6 million names etched on a chip'],['Here on the map','The real JPL route up to today; the timeline follows the planned route to Jupiter, in April 2030']]}
  ],
  facts: ['It is the largest planetary probe NASA has ever built: 30 meters with the panels open.', 'It will pass Europa 49 times, as close as 25 km from the surface, without ever orbiting it: the radiation does not allow it.', 'It reaches Jupiter in 2030, a year before the European JUICE.'],
  fict: 'It carries the poem In Praise of Mystery by Ada Limón, with a line in the first person plural: we, too, are made of water.'
},
parker: {
  desig: 'SOLAR PROBE · 2018',
  kind: 'The fastest machine in history, diving into the Sun',
  quick: [['LAUNCH','8/12/2018 · Delta IV Heavy'],['PERIHELION','6.1 million km · 12/24/2024'],['SPEED','692,000 km/h · record'],['SHIELD','1,400 °C · 11 cm of carbon'],['ORBIT','88 days'],['SLINGSHOTS','7 at Venus']],
  sections: [
    {t:'THE DIVE', rows:[['The record','On December 24, 2024 it passed 6.1 million km from the surface of the Sun, inside the corona, at 692,000 km/h: the fastest object humanity has ever built'],['The shield','An 11 cm carbon plate holds 1,400 °C on the Sun side while the instruments stay at room temperature in the shade'],['How it got there','Seven slingshots at Venus, each shrinking the orbit, from 2018 to 2024'],['What it found','The folds of the solar wind (switchbacks), the dust-free zone near the Sun and the origin of the fast wind']]},
    {t:'RECORD', rows:[['The name','Eugene Parker, the physicist who predicted the solar wind in 1958: the first NASA probe named after a living person, and he watched the launch'],['The ride','A chip with 1.1 million names from the public'],['The orbit','Since 2024 one lap every 88 days, between 0.046 and 0.73 AU'],['Here on the map','The ellipse is the final orbit, in its real plane; the timeline replays the eight JPL years, with the seven Venus slingshots shrinking the orbit']]}
  ],
  facts: ['It is the fastest object ever built by humanity: 692,000 km/h at perihelion.', 'It passed inside the corona of the Sun, 6.1 million km from the surface, and survived.', 'It was named after a living scientist, Eugene Parker, who watched the launch at 91.'],
  fict: 'The idea of touching the Sun comes from the myth of Icarus; NASA sold the mission with exactly that motto, and this time the wings held.'
},
cassini: {
  kind: 'The queen of Saturn and the final plunge',
  quick: [['LAUNCH','10/15/1997'],['ARRIVAL','7/1/2004, 7 years of travel'],['AT SATURN','13 years and 294 orbits'],['THE PASSENGER','ESA\'s Huygens probe'],['DISCOVERIES','Enceladus geysers, Titan seas'],['THE END','9/15/2017, deliberate plunge']],
  sections: [
    {t:'THE QUEEN OF SATURN', rows:[['The trip','7 years and two swings past Venus to gain speed'],['The reign','13 years orbiting Saturn: rings, storms and 6 new moons'],['The passenger','It carried Huygens, which parachuted down onto TITAN in 2005'],['The jewels','The geysers of Enceladus and the methane seas of Titan are hers']]},
    {t:'THE GRAND FINALE', rows:[['The decision','Out of fuel, it could not risk falling onto Enceladus or Titan and contaminating them'],['The plunge','22 orbits INSIDE the rings and the final dive into the atmosphere'],['The end','9/15/2017: Cassini became part of the planet it studied'],['The photo','In 2013 it photographed the Earth through the rings: the Day the Earth Smiled']]}
  ],
  facts: ['It spent 13 years at Saturn and discovered the geysers of Enceladus and the methane seas of Titan.', 'The final plunge was an act of planetary protection: it could not contaminate the ocean moons.', 'In 2013 it photographed the Earth through the rings while the world waved: the Day the Earth Smiled.'],
  fict: 'The Grand Finale gave the world a collective mourning for a robot: the farewell went around the planet in 2017.'
},
pathfinder: {
  kind: 'The first rover on Mars',
  quick: [['LAUNCH','12/4/1996'],['LANDING','7/4/1997, Ares Vallis'],['THE TRICK','airbags: it bounced 15 times'],['THE ROVER','Sojourner, 10.6 kg'],['DURATION','83 days (plan: 7)'],['SPEED','40,000 km/h in cruise']],
  sections: [
    {t:'THE CHEAP MISSION', rows:[['The bet','To prove you could land on Mars SPENDING LITTLE: it cost 1/15 of the Vikings'],['The airbags','No retrorockets to the end: the craft bounced 15 times wrapped in air bags'],['The rover','Sojourner, the size of a microwave oven, the FIRST to roll on another planet'],['The place','Ares Vallis, an ancient flood plain full of varied rocks']]},
    {t:'RECORD', rows:[['The internet','The photos crashed NASA\'s servers: it was the first big space event of the web'],['The names','The base became the Carl Sagan Memorial Station; the rocks got cartoon names'],['The duration','Planned for 7 days, it lasted 83'],['The legacy','It opened the road for the rovers: Spirit, Opportunity, Curiosity and Perseverance']]}
  ],
  facts: ['It landed bouncing 15 times inside airbags, with no retrorocket at all in the final contact.', 'The 10.6 kg Sojourner was the first rover to roll on another planet.', 'The photos crashed NASA\'s servers in 1997: the first space event of the internet age.'],
  fict: 'In The Martian, Watney digs up Pathfinder to talk to Earth: the probe became a movie character.'
},
voyager1: {
  kind: 'The most distant human-made object',
  quick: [['LAUNCH','9/5/1977'],['DISTANCE','~172 AU'],['SPEED','61,000 km/h'],['WHERE','interstellar space'],['POWER','until ~2030'],['SIZE','3.7 m antenna']],
  sections: [
    {t:'WHERE IT IS', rows:[['Distance','About 172 AU from the Sun in September 2026, growing 3.6 AU per year'],['The signal','It takes more than 23 hours to reach us, and another 23 to go back'],['The power','Its radio reaches here with less energy than a digital watch'],['Here on the map','The real JPL route: Jupiter, Saturn and the Titan detour that threw it north of the plane of the planets']]},
    {t:'THE JOURNEY', rows:[['1979','Flies by Jupiter and discovers the volcanoes of Io'],['1980','Passes Saturn and Titan, which threw it out of the plane of the planets'],['1990','Turns its camera and photographs the Pale Blue Dot, at Carl Sagan\'s request'],['2012','Crosses the heliopause and becomes the first human object in interstellar space'],['~2030','The nuclear batteries fade and it sails on, silent forever']]},
    {t:'THE GOLDEN RECORD', rows:[['What it is','A gold-plated copper disc with sounds and images of Earth'],['The content','Greetings in 55 languages, rain, a heartbeat, Bach, Chuck Berry and a Navajo chant'],['Brazil','It has a greeting in Portuguese, "Tchau, pessoal" (bye, everyone)'],['The shelf life','The record was made to last a billion years'],['The odds','It will not get close to any star for 40,000 years']]}
  ],
  facts: ['It is the most distant object humanity has ever built, and it keeps moving away at 61,000 km/h.', 'Its signal takes more than 23 hours to get here, traveling at the speed of light.', 'It carries a golden record with sounds of Earth, made to last a billion years.', 'It took the Pale Blue Dot photo, with the Earth taking up less than a pixel.'],
  fict: 'The Golden Record became a cultural symbol, and the probe appears from Star Trek to countless stories about what to say to an alien.'
},
voyager2: {
  kind: 'The only one to visit all four giants',
  quick: [['LAUNCH','8/20/1977'],['DISTANCE','~144 AU'],['SPEED','55,000 km/h'],['WHERE','interstellar space'],['RECORD','4 giants'],['POWER','until ~2030']],
  sections: [
    {t:'WHERE IT IS', rows:[['Distance','About 144 AU, heading south of the plane of the planets: a very different direction from its sister'],['2018','It crossed the heliopause, six years after Voyager 1'],['Here on the map','The real JPL route, with the four giants in a row']]},
    {t:'THE GRAND TOUR', rows:[['The alignment','An arrangement of the planets that happens every 175 years allowed visiting four in a single flight'],['1979 and 1981','Jupiter and Saturn'],['1986','Uranus, and to this day it is the only spacecraft that has been there'],['1989','Neptune, and it discovered the geysers of Triton'],['The legacy','Almost everything we know about Uranus and Neptune up close came from these few hours of flyby']]}
  ],
  facts: ['It is the only spacecraft that has visited Uranus and Neptune, and it will probably remain so for decades.', 'The planetary alignment that made its trip possible only repeats every 175 years.', 'It also carries a Golden Record, identical to its sister\'s.'],
  fict: 'Its mission is the classic example of seizing an astronomical window: whoever missed it waited two centuries.'
},
newhorizons: {
  kind: 'The one that finally showed Pluto',
  quick: [['LAUNCH','1/19/2006'],['DISTANCE','~66 AU'],['SPEED','52,000 km/h'],['PLUTO','7/14/2015'],['ARROKOTH','1/1/2019'],['POWER','until ~2040']],
  sections: [
    {t:'THE JOURNEY', rows:[['The start','It left Earth at 58,000 km/h, the fastest launch in history'],['2015','It passed 12,500 km from Pluto after nine and a half years of travel'],['What it found','Mountains of water ice, a heart-shaped nitrogen plain and a blue atmosphere'],['2019','It flew by Arrokoth, the most distant object ever visited up close'],['Today','It keeps sending data from the Kuiper belt']]},
    {t:'THE HUMAN DETAIL', rows:[['Aboard','It carries part of the ashes of Clyde Tombaugh, who discovered Pluto in 1930'],['The irony','He died in 1997, before Pluto was demoted, and before anyone finally saw it up close'],['The time','The full flyby imagery took 15 months to transmit to Earth']]}
  ],
  facts: ['It carries the ashes of the man who discovered Pluto, who died without ever seeing the planet up close.', 'Before it, Pluto was just a blur of a few pixels, even in Hubble.', 'It took fifteen months to send back all the photos of that single flyby day.'],
  fict: 'The nitrogen heart of Pluto that it photographed became one of the most recognizable planetary images of the century.'
},
pioneer10: {
  kind: 'The first to cross the belt',
  quick: [['LAUNCH','3/2/1972'],['DISTANCE','~142 AU'],['LAST SIGNAL','1/23/2003'],['MILESTONE','1st at Jupiter'],['PLAQUE','yes'],['HEADING','Aldebaran']],
  sections: [
    {t:'THE JOURNEY', rows:[['1972','The first spacecraft to cross the asteroid belt, which many feared was impassable'],['1973','The first to reach Jupiter, and to measure the lethal radiation around it'],['2003','The last faint signal was received, 12 billion km away'],['Today','It sails on silently toward Aldebaran, arriving in 2 million years']]},
    {t:'THE PLAQUE', rows:[['What it is','A gold-anodized aluminum plaque with a man, a woman and a map to Earth'],['Who made it','Carl Sagan, Frank Drake and Linda Salzman Sagan, in three weeks'],['The map','The position of the Sun relative to 14 pulsars, an address that works for millions of years'],['The controversy','The nudity of the drawings drew complaints in American newspapers at the time']]}
  ],
  facts: ['It proved the asteroid belt can be crossed, opening the way for everything that came after.', 'The plaque aboard gives the position of Earth using pulsars, an address valid for millions of years.', 'Its last signal arrived in 2003, so faint it could barely be told from the noise.'],
  fict: 'The Pioneer plaque is probably the most reproduced image of space exploration after the photo of the Earth.'
},
iss: {
  kind: 'Humanity\'s home in orbit',
  quick: [['LAUNCH','11/20/1998'],['ALTITUDE','~420 km'],['SPEED','28,000 km/h'],['ONE LAP','92 min'],['SIZE','109 m, a football field'],['INHABITED SINCE','11/2/2000']],
  sections: [
    {t:'THE HOME', rows:[['Construction','More than 40 launches over 13 years, assembled piece by piece in orbit'],['Who built it','15 countries, with the United States and Russia sharing the backbone'],['The routine','16 laps around the Earth per day: a sunrise every 45 minutes'],['Position here','Symbolic: at real scale it would almost touch the surface']]},
    {t:'THE MODULES', rows:[['Zarya (1998)','The first: the Russian cargo and power block, launched on a Proton, which kicked off the assembly'],['Unity (1998)','The American node that joined the two sides, brought by the shuttle Endeavour two weeks later'],['Zvezda (2000)','The Russian service module: quarters, engines and the control of the station; it is what allowed the first crew'],['Destiny (2001)','The American laboratory, the scientific heart of the western side'],['Kibo (2008-09)','The Japanese laboratory, the largest module of the station, with the porch exposed to vacuum'],['Columbus (2008)','The European laboratory, brought by Atlantis'],['The Cupola (2010)','The seven windows where almost every photo of the Earth taken from there comes from'],['Nauka (2021)','The last large Russian module, 14 years late, and the European robotic arm']]},
    {t:'THE RETIREMENT', rows:[['The date','NASA and the partners keep the station until 2030; Russia has confirmed until 2028'],['How it ends','A SpaceX deorbit vehicle, contracted in 2024 for 843 million dollars, will push it into a controlled reentry over the South Pacific, far from everything, at Point Nemo'],['What comes next','Commercial stations (Axiom, Vast, Starlab) and the Lunar Gateway around the Moon'],['The legacy','More than 3,000 experiments and 280 people from 23 countries in a quarter century']]},
    {t:'RECORD', rows:[['Continuous habitation','Since November 2, 2000 there has always been someone living there'],['Visible to the naked eye','Yes: it looks like a fast star crossing the sky at dusk'],['Science','Thousands of microgravity experiments, from crystals to artificial hearts'],['Future','Retirement planned for around 2030, with a guided reentry over the Pacific']]}
  ],
  facts: ['It is the most expensive structure ever built: more than 150 billion dollars.', 'Since November 2000 humanity has never again been entirely on the planet: there is always someone up there.', 'It goes all the way around the Earth in 92 minutes, at 28,000 km/h.'],
  fict: 'The setting of Gravity and countless films, and its NASA live stream is one of the most watched broadcasts on the internet.'
},
hubble: {
  kind: 'The eye that redefined the cosmos',
  quick: [['LAUNCH','4/24/1990'],['ALTITUDE','~520 km'],['MIRROR','2.4 m'],['ONE LAP','95 min'],['REPAIRS IN ORBIT','5 missions'],['STATUS','active']],
  sections: [
    {t:'THE DRAMA', rows:[['1990','It reaches space and the mirror turns out to have a manufacturing flaw'],['1993','Astronauts install the correction in orbit: the telescope got glasses'],['Afterwards','Five shuttle missions kept it new for decades'],['Position here','Symbolic: it flies a few kilometers above the ISS']]},
    {t:'RECORD', rows:[['Deep Field','It stared for 10 days at an "empty" patch of sky and found 3,000 galaxies'],['Output','More than 1.5 million observations and tens of thousands of papers'],['Pillars of Creation','The most famous photo in astronomy is his, from 1995'],['Today','Still active, working in tandem with James Webb']]}
  ],
  facts: ['It was born nearsighted by a polishing error of 2 thousandths of a millimeter, and was fixed in space.', 'The Deep Field showed that even the "nothing" of the sky holds thousands of galaxies.', 'Its photos defined the look of the cosmos for a whole generation.'],
  fict: 'The Pillars of Creation and the Deep Field became bedroom posters, album covers and wallpapers around the world.'
},
sputnik: {
  kind: 'The first human-made object in orbit',
  quick: [['LAUNCH','10/4/1957'],['SIZE','58 cm'],['MASS','83.6 kg'],['ONE LAP','96 min'],['SIGNAL','21 days of beeps'],['REENTRY','1/4/1958']],
  sections: [
    {t:'THE DAY THAT CHANGED EVERYTHING', rows:[['10/4/1957','The Soviet Union puts a polished aluminum sphere with four antennas into orbit'],['The beep','It transmitted on a frequency any ham radio could pick up: the whole world HEARD it'],['The shock','In the United States, the scare led to the creation of NASA the following year'],['Position here','Symbolic and posthumous: the original reentered and burned up in January 1958']]},
    {t:'RECORD', rows:[['The race','It was the starting gun of the space race that would reach the Moon in 12 years'],['Its life','21 days of signal, 1,400 orbits, 3 months in space'],['The name','Sputnik means "fellow traveler" in Russian']]}
  ],
  facts: ['It was just a 58 cm sphere with a radio, and it changed the history of the 20th century in 21 days of beeps.', 'Any ham radio operator on the planet could tune in to its signal: perfect propaganda.', 'Three months after launch it reentered and became a meteor over the Atlantic.'],
  fict: '"Sputnik moment" became an expression for any technological scare, and its beep opens countless Cold War films.'
},
skylab: {
  kind: 'The first American station, the one that fell on Australia',
  quick: [['LAUNCH','5/14/1973 · Saturn V'],['MASS','77 t'],['CREWS','3 · 171 days'],['ALTITUDE','435 km'],['REENTRY','7/11/1979'],['WHERE IT FELL','Western Australia']],
  sections: [
    {t:'THE IMPROVISED STATION', rows:[['What it was','The third stage of a Saturn V turned into a home: 350 m³, the largest habitable volume until the ISS'],['The launch','The last Saturn V to fly; a minute in, the micrometeoroid shield tore off and took one of the two solar wings'],['The repair','The first crew opened an emergency parasol and freed the remaining wing: the repair saved the station'],['The crews','Three, of 28, 59 and 84 days: the 84-day record stood until Salyut 6']]},
    {t:'THE FALL', rows:[['The problem','The Space Shuttle that was to boost it was late, and solar activity puffed up the atmosphere: the orbit decayed early'],['JUL 11, 1979','It reentered over the Indian Ocean and Western Australia: pieces fell near Esperance'],['The fine','The Shire of Esperance fined NASA 400 dollars for littering; it was paid 30 years later by an American DJ']]},
    {t:'RECORD', rows:[['The science','The Apollo Telescope Mount solar observatory: the first X-ray images of the Sun taken by people'],['The Earth','Photos and experiments of the surface: the beginning of crewed remote sensing']]}
  ],
  facts: ['It was the third stage of a Saturn V with the home built inside.', 'It lost a solar wing at launch and was saved by a parasol improvised by the first crew.', 'It fell on Australia in 1979 and NASA got a 400-dollar littering fine.'],
  fict: 'The fall of Skylab became a pop event in 1979: end-of-the-world parties, T-shirts and newspaper prizes for whoever found a piece.'
},
mir: {
  kind: 'The first modular station, 15 years in orbit',
  quick: [['LAUNCH','2/20/1986'],['MASS','~130 t'],['MODULES','7'],['ALTITUDE','~370 km'],['VISITORS','125 people'],['REENTRY','3/23/2001']],
  sections: [
    {t:'THE FIRST MODULAR ONE', rows:[['What it was','The first station assembled from modules launched separately, the model the ISS would follow'],['The records','Valeri Polyakov spent 437 consecutive days aboard (1994-95), still the record'],['Mir-Shuttle','From 1995 to 1998 the American Space Shuttle docked nine times: the dress rehearsal for the ISS'],['The end','Deorbited on purpose on March 23, 2001, falling into the South Pacific']]},
    {t:'THE SCARES', rows:[['1997','A fire aboard in February, and in June a Progress cargo ship collided with the Spektr module, which depressurized'],['The age','Designed for 5 years, it lasted 15: in the last years the cosmonauts spent more time repairing than researching']]},
    {t:'RECORD', rows:[['1986','The core module launched, in February'],['Visitors','125 people from 12 countries'],['The name','Mir: peace, and also world, in Russian']]}
  ],
  facts: ['It was the first station assembled from modules, the model for the ISS.', 'Valeri Polyakov spent 437 consecutive days on it: the record for time in space to this day.', 'Designed for 5 years, it lasted 15, with a fire and a collision on its résumé.'],
  fict: 'Mir appears in Armageddon (1998) exploding rather unrealistically, and in countless documentaries as the station that would not die.'
},
tiangong: {
  kind: 'The heavenly palace, the station of China',
  quick: [['LAUNCH','4/29/2021 · Tianhe'],['MASS','~100 t'],['MODULES','3'],['ALTITUDE','~390 km'],['CREW','3 (rotates every 6 months)'],['ONE LAP','~92 min']],
  sections: [
    {t:'THE HEAVENLY PALACE', rows:[['What it is','The space station of China, T-shaped: the core module Tianhe and the laboratories Wentian and Mengtian'],['The assembly','Tianhe in April 2021, Wentian in July 2022, Mengtian in October 2022: complete in 18 months'],['The crew','Three taikonauts in six-month shifts since 2022, occupied without interruption'],['The size','A fifth of the mass of the ISS, but the same kind of life aboard: experiments, spacewalks, lessons for schools']]},
    {t:'RECORD', rows:[['Why its own','China was kept out of the ISS by a decision of the American Congress in 2011, and built its own'],['The telescope','Xuntian, a Hubble-class telescope, is to orbit alongside and dock for maintenance'],['Here on the map','With live satellites on, it appears in its real position from the CelesTrak TLE']]}
  ],
  facts: ['It was assembled in 18 months with three launches, in a T shape.', 'It has been occupied without interruption since 2022, with three people aboard in six-month shifts.'],
  fict: 'Tiangong means heavenly palace; the movie version appeared in Gravity (2013), as the station that saves Sandra Bullock\'s character.'
},
jwst: {
  kind: 'The golden mirror at the L2 point',
  quick: [['LAUNCH','12/25/2021'],['ORBIT','180 d, around L2, 1.5 million km away'],['MIRROR','6.5 m, 18 hexagons'],['SUNSHIELD','a tennis court'],['SEES','infrared'],['1ST IMAGE','7/12/2022']],
  sections: [
    {t:'THE MACHINE', rows:[['The mirror','6.5 meters across in 18 GOLD-coated hexagons, folded to fit in the rocket'],['The sunshield','Five layers the size of a tennis court, keeping the cold side at −230 °C'],['No repairs','At 1.5 million km, too far for any servicing mission: it had to work the first time'],['Position here','At the L2 point, four times farther than the Moon: in line with the Sun, on the outer side of Earth. It does not orbit Earth, it circles that point every six months']]},
    {t:'RECORD', rows:[['The deployment','344 single points of failure in the first weeks, all of them worked'],['7/12/2022','The first batch of images, with the Cosmic Cliffs of Carina'],['What it sees','In infrared: the first galaxies of the universe and the atmospheres of exoplanets'],['Duo','It works together with Hubble, each in its own band of light']]}
  ],
  facts: ['The mirror is coated in real gold: 48 grams, less than a golf ball.', 'It is sensitive enough to detect the heat of a bumblebee at the distance of the Moon.', 'It was launched folded like origami and unfolded itself on the way to L2.'],
  fict: 'Its first image was revealed live by the President of the United States, a planet-wide TV event.'
},
sedna: {
  kind: 'The loneliest world known',
  quick: [['DIAMETER','~1,000 km'],['YEAR','~11,400 years'],['DISTANCE','76 to 900 AU'],['COLOR','the reddest in the system'],['DISCOVERED','2003'],['PERIHELION','~2076']],
  sections: [
    {t:'THE IMPOSSIBLE ORBIT', rows:[['Eccentricity','From 76 to 900 AU: one lap takes 11,400 years, longer than all of written civilization'],['The mystery','Nothing known explains how it got there: not the planets, not the Kuiper belt'],['The hypotheses','A star that passed close in the Sun\'s cradle, or Planet Nine, still unseen'],['Position here','Approaching the perihelion of ~2076: its only visit in our era. Distances follow the compressed scale of the scene']]},
    {t:'INNER OORT CLOUD, OR WHAT?', rows:[['The new crowd','Sedna started a class of its own: the SEDNOIDS, today with 2012 VP113 and Leleakuhonua'],['The modern reading','Many astronomers call it an INNER OORT CLOUD object: its perihelion does not even touch the Kuiper belt'],['What it is, then','Officially a dwarf planet candidate; in practice, the ambassador of the outer reaches'],['Why it matters','Each new sednoid tightens the net: either a star stirred the Sun\'s cradle, or there is a planet hiding out there']]},
    {t:'RECORD', rows:[['Discovered','2003 · Mike Brown, him again'],['Name','The Inuit goddess of the frozen sea, who lives at the bottom of the Arctic'],['Color','Reddish like almost nothing in the system, maybe tholins billions of years old'],['Temperature','Never above −240 °C']]}
  ],
  facts: ['The last time Sedna came near the Sun, humanity had not yet invented writing.', 'Its orbit is so stretched that no known explanation accounts for it: something threw it there.', 'It is one of the reddest objects ever observed, and nobody knows exactly why.', 'It is the first of the sednoid family, the likely residents of the inner edge of the Oort Cloud.'],
  fict: 'Sedna is the muse of the Planet Nine theories: every simulation of the ninth planet starts by trying to explain its orbit.'
},
eris: {
  kind: 'The one that dethroned Pluto',
  quick: [['DIAMETER','2,326 km'],['YEAR','558 years'],['DISTANCE','38 to 98 AU'],['TEMP','−243 °C'],['MOON','Dysnomia'],['DISCOVERED','2005']],
  sections: [
    {t:'THE WILD ORBIT', rows:[['Eccentricity','From 38 to 98 AU: at perihelion it gets closer than Pluto at aphelion'],['Tilt','44 degrees out of the plane of the planets, the largest among the big dwarfs'],['Today','Near aphelion: the Sun seen from there is just a very bright star'],['Position here','The ellipse is real in shape; distances follow the compressed scale of the scene']]},
    {t:'THE WEIGHING', rows:[['2005','Discovered by Mike Brown, Chad Trujillo and David Rabinowitz in photos from 2003: larger than Pluto, for the first time'],['The crisis','Either Eris became the tenth planet or Pluto stopped being the ninth: the IAU decided in August 2006, and the class of dwarf planets was born'],['2007','The orbit of the moon Dysnomia gave the mass: 27 percent more than Pluto'],['2010','A stellar occultation showed it is slightly SMALLER than Pluto in diameter, but much denser']]},
    {t:'RECORD', rows:[['Discovered','2005 · Mike Brown, nicknamed "Xena"'],['The chaos','It is 27% more massive than Pluto, and forced the definition of "planet" in 2006'],['Name','The Greek goddess of discord. Perfect.'],['Surface','Almost pure methane ice, one of the most reflective objects in the system']]}
  ],
  facts: ['Mike Brown, the discoverer, proudly uses the title "the man who killed Pluto".', 'At aphelion, the Sun seen from there is just a very bright star.', 'Its orbit is so tilted and stretched that it took decades for anyone to notice the point of light.'],
  fict: 'The name of the goddess of discord was chosen for the astronomical fight it caused: the trivia is the story itself.'
},
p67: {
  kind: 'Rosetta\'s rubber duck',
  quick: [['NUCLEUS','4.3 × 4.1 km, two lobes'],['PERIOD','6.43 years'],['DISTANCE','1.21 to 5.71 AU'],['VISIT','Rosetta, 2014-2016'],['LANDING','Philae, 11/12/2014'],['NEXT PERIHELION','April 9, 2028']],
  sections: [
    {t:'THE ROSETTA MISSION', rows:[['10 years of travel','The European probe chased the comet for a decade before catching it in 2014'],['The landing','The Philae lander bounced TWICE and stopped on its side in a crevice, but it worked'],['Two years together','Rosetta orbited the comet through the whole perihelion, watching the jets wake up'],['The end','In 2016 it descended for good and stayed: it is resting on the comet to this day']]},
    {t:'THE RUBBER DUCK', rows:[['The shape','Two lobes stuck together: either two comets that met, or one that was carved'],['The song','The magnetometer picked up oscillations that became the famous "song" of 67P'],['Different water','Its water does not match the oceans: our water may not come from comets like this']]}
  ],
  facts: ['Philae bounced twice on landing and still sent back science from inside a crevice.', 'Rosetta is resting on it to this day, going around the Sun every 6.43 years.', 'The comet\'s "song", magnetic oscillations turned into sound, became a YouTube hit.'],
  fict: 'The rubber-duck shape and the mysterious song made 67P the internet\'s favorite comet.'
},
halebopp: {
  kind: 'The Great Comet of 1997',
  quick: [['NUCLEUS','~60 km, a giant'],['PERIOD','~2,530 years'],['PERIHELION','APR 1, 1997'],['DISCOVERED','JUL 23, 1995'],['NAKED EYE','18 months, a record'],['APHELION','~370 AU']],
  sections: [
    {t:'THE GREAT COMET', rows:[['The show','It stayed visible to the naked eye for 18 MONTHS, the record of all recorded history'],['The two tails','The white dust tail and the blue ion tail, split across the sky: the classic 1997 photo'],['The nucleus','About 60 km, four times Halley\'s: one of the largest ever measured'],['The discovery','Alan Hale and Thomas Bopp, on the SAME night in 1995, neither knowing about the other']]},
    {t:'THE JOURNEY', rows:[['Where it comes from','From the edge of the Oort Cloud: its aphelion lies at ~370 AU'],['The upright orbit','Tilted almost 90 degrees: it pierces the plane of the planets from top to bottom'],['Where it is now','Already past the orbit of Neptune, heading for the deep ice'],['The return','It only comes back around the year 4500']]}
  ],
  facts: ['It stayed visible to the naked eye for eighteen months, the record of any comet in recorded history.', 'Its orbit is almost perpendicular to the plane of the planets: it pierces the Solar System from top to bottom.'],
  fict: 'The Great Comet of 1997 hung over a generation: it got into family photos, record covers and the memory of everyone who looked up that year.'
},
halley: {
  kind: 'The comet of every generation',
  quick: [['NUCLEUS','15 × 8 km'],['PERIOD','75 to 76 years'],['LAST VISIT','1986'],['NEXT','2061'],['SPEED','up to 254,000 km/h'],['RECORDS','since 240 BC']],
  sections: [
    {t:'THE PASSAGES', rows:[['240 BC','The oldest certain record, in the Chinese chronicles; Babylon noted the passage of 164 BC on clay tablets'],['1066','It passes months before the Battle of Hastings and the Bayeux Tapestry embroiders it as an omen, with the caption isti mirant stella'],['1301','Giotto sees it and paints it as the Star of Bethlehem in the Adoration of the Magi at the Scrovegni Chapel, in Padua'],['1682','Edmond Halley observes it and in 1705 proves it is the same comet as 1531 and 1607: the return predicted for 1758 comes true, and the comet takes his name'],['1910','The Earth crosses the tail; the press talks of poisonous cyanogen and anti-comet pills and masks are sold; Mark Twain, born at the 1835 passage, dies one day after perihelion'],['1986','The most studied passage and the least pretty to the naked eye: five probes visit it, and Giotto photographs the peanut-shaped nucleus from 600 km']]},
    {t:'ORBIT & ROTATION', rows:[['Period','75 to 76 years, a VERY eccentric real orbit (symbolic here)'],['Reach','From inside the orbit of Venus to beyond Neptune'],['Direction','Retrograde, against the flow of the planets']]},
    {t:'RECORD', rows:[['Edmond Halley','Predicted in 1705 the return of 1758; he did not live to see it, but got the name'],['1066','Embroidered on the Bayeux Tapestry as an omen'],['1986','The Giotto probe photographed the nucleus up close'],['Heritage','The Orionid and Eta Aquariid meteor showers are its dust']]}
  ],
  facts: ['Mark Twain was born and died with Halley in the sky (1835 and 1910), as he himself predicted.', 'In 1910 people sold "anti-comet pills" against the gas of the tail. They worked: nobody died.'],
  fict: 'Practically every almanac, novel and cartoon of the 20th century has Halley, from Tintin to The Simpsons.'
},
hyakutake: {
  kind: 'The great comet of 1996, the one with the longest tail ever measured',
  quick: [['NUCLEUS','~4 km'],['PERIHELION','MAY 1, 1996 · 0.23 AU'],['CLOSEST TO EARTH','MAR 25, 1996 · 15 million km'],['DISCOVERED','JAN 30, 1996'],['TAIL','570 million km'],['INCLINATION','125° · retrograde']],
  sections: [
    {t:'THE GREAT COMET OF 1996', rows:[['The surprise','Discovered two months before it passed: a Japanese amateur, with binoculars, saw what the surveys had not'],['The pass','March 25, 1996, 0.1 AU from Earth: the blue ion tail stretched more than 100 degrees, from horizon to horizon'],['The brightness','Magnitude zero, visible from any city, blue-green to the naked eye'],['X-rays','ROSAT saw the comet in X-rays, a first for a comet: the solar wind stripping electrons from its gas']]},
    {t:'THE TAIL', rows:[['The record','The Ulysses probe, by chance, crossed its ion tail 3.8 AU from the nucleus: 570 million km, the longest tail ever measured'],['How we know','The solar wind changed suddenly in the instruments, and the math led back to the comet: the discovery came in 2000, four years later']]},
    {t:'THE JOURNEY', rows:[['The orbit','Almost upright and backwards: 125 degrees above the plane of the planets'],['The period','It came in with some 17,000 years; the pass by the planets stretched it to some 70,000'],['Where it is now','Some 55 AU out, beyond the Kuiper belt, invisible'],['Here on the map','JPL elements from the 1996 passage; today the distance comes from the near-parabolic calculation']]}
  ],
  facts: ['Its tail, measured by the Ulysses probe, was 570 million km long: almost four times the Earth-Sun distance.', 'It passed 15 million km from the Earth: the closest approach of a bright comet in two centuries.', 'It was the first comet seen in X-rays.'],
  fict: 'The great comet of 1996 took the world by surprise a year before Hale-Bopp: two great comets in a row, something that had not happened in a century.'
},
mcnaught: {
  kind: 'The great comet of 2007, seen in broad daylight',
  quick: [['NUCLEUS','~20 km (est.)'],['PERIHELION','JAN 12, 2007 · 0.17 AU'],['BRIGHTNESS','magnitude −5.5'],['DISCOVERED','AUG 7, 2006'],['TAIL','35-degree fan'],['ORBIT','hyperbolic: never returns']],
  sections: [
    {t:'THE GREAT COMET OF 2007', rows:[['The brightness','Magnitude −5.5 at perihelion: brighter than Venus, and people saw it by day by blocking the Sun with a hand'],['The fan','The dust tail, curved and striped, opened 35 degrees over Chile, Australia and South Africa in mid-January'],['The brightest','The brightest comet in 40 years, since Ikeya-Seki in 1965'],['Ulysses again','The same probe that crossed the tail of Hyakutake went through this one in 2007, 1.6 AU from the nucleus']]},
    {t:'THE JOURNEY', rows:[['The orbit','Hyperbolic, 78 degrees above the plane: it came from the Oort cloud and the push of the Sun threw it out'],['The perihelion','0.17 AU, inside the orbit of Mercury'],['Where it is now','Some 41 AU out, beyond Neptune, headed for interstellar space'],['Here on the map','JPL elements; today the distance comes from the parabolic calculation']]},
    {t:'RECORD', rows:[['AUG 7, 2006','Discovered by Robert McNaught, the most prolific living comet discoverer, in the Siding Spring survey'],['SOHO','The satellite that watches the Sun filmed it crossing its field of view in the days of perihelion']]}
  ],
  facts: ['It was visible in broad daylight, next to the Sun, at magnitude −5.5: the brightest comet in four decades.', 'The tail fanned out 35 degrees over the southern hemisphere: anyone in Brazil or Chile saw the show for free.', 'The orbit is hyperbolic: that was its only visit to the Sun.'],
  fict: 'The photos of the fan over the Pacific and Patagonia are among the most reproduced comet images in history.'
},
tsuchinshan: {
  kind: 'The great comet of 2024',
  quick: [['NUCLEUS','a few km'],['PERIHELION','SEP 27, 2024 · 0.39 AU'],['CLOSEST TO EARTH','OCT 12, 2024 · 70 million km'],['DISCOVERED','JAN 9, 2023'],['BRIGHTNESS','up to magnitude −4'],['TILT','139° · retrograde']],
  sections: [
    {t:'THE GREAT COMET OF 2024', rows:[['The show','Visible to the naked eye for weeks: first at dawn in late September, then at dusk in October, with a tail over 20 degrees long'],['The peak','Around October 9 and 10 it reached close to magnitude −4, shining like Venus, helped by sunlight scattering forward through the dust of the tail'],['The anti-tail','In mid-October a spike appeared pointing TOWARD the Sun: dust in the orbital plane seen edge-on, the signature of the great comets'],['From the south','The best southern-hemisphere window was late September, at sunrise; in October it moved into everyone\'s evening sky']]},
    {t:'THE JOURNEY', rows:[['Where it comes from','From the Oort Cloud, on a lap of about 80,000 years'],['The upright, backwards orbit','Tilted 139 degrees: it crosses the plane of the planets from top to bottom and in the opposite direction'],['The perihelion','September 27, 2024, at 0.39 AU, inside the orbit of Mercury'],['The exit','The pass by the Sun left the trajectory slightly hyperbolic: most likely it will never come back'],['Where it is now','On its way to the orbit of Saturn, faded, heading for the deep ice']]},
    {t:'RECORD', rows:[['JAN 9, 2023','Discovered at the Purple Mountain Observatory (Tsuchinshan), in China, and independently by the ATLAS survey, in South Africa, in February: hence the double name'],['The scare','In July 2024 a study predicted it would disintegrate before perihelion; it survived whole'],['The legacy','Probably the most photographed comet in history: millions of phone photos at dusk in October 2024']]}
  ],
  facts: ['It was the brightest comet in decades for the northern hemisphere, and the most photographed by phone in history.', 'The orbit is retrograde and almost upright, and the pass by the Sun left it hyperbolic: it will probably never return.', 'A study predicted it would break apart before reaching the Sun. It passed whole and put on the show.'],
  fict: null
},
atlas3i: {
  kind: 'The third messenger from another star',
  quick: [['NUCLEUS','less than 5.6 km'],['SPEED','58 km/s, from outside'],['ECCENTRICITY','6.1 · record'],['PERIHELION','OCT 29, 2025 · 1.36 AU'],['DISCOVERED','JUL 1, 2025 · ATLAS'],['CAME FROM','Sagittarius, the galactic center']],
  sections: [
    {t:'THE THIRD VISITOR', rows:[['The lineage','After ʻOumuamua (2017) and comet Borisov (2019), the third confirmed object from another star'],['The proof','Eccentricity of 6.1, the most open hyperbola ever measured: ʻOumuamua\'s was 1.2. Nothing bound to the Sun moves like that'],['The speed','It arrived at 58 km/s relative to the Sun, the fastest of the three visitors'],['Where it came from','From the direction of Sagittarius, the galactic center, skimming the plane of the planets in the opposite direction (175 degrees)']]},
    {t:'A REAL COMET', rows:[['The coma','Unlike ʻOumuamua, it showed a coma and tail from discovery: ice boiling off like a homegrown comet'],['James Webb','Measured a coma dominated by carbon dioxide, with far more CO₂ than water: a chemistry unlike our own comets'],['The nickel','Telescopes in Hawaii saw nickel vapor without iron, a strange pattern that Borisov also showed'],['The nucleus','Hubble limited its size to less than 5.6 km; probably much smaller than that']]},
    {t:'THE AGE', rows:[['The hypothesis','The trajectory suggests an origin in the THICK disk of the galaxy, a population of old stars'],['The number','It may be some 7 billion years old: older than the Solar System itself'],['What that is worth','It would be the oldest piece of another planetary system we have ever seen up close']]},
    {t:'RECORD', rows:[['JUL 1, 2025','Discovered by the ATLAS telescope in Río Hurtado, Chile; earlier photos from June were later found in the archives'],['OCT 3, 2025','It passed 0.19 AU from Mars, and the probes in Martian orbit took the closest photos'],['OCT 29, 2025','Perihelion at 1.36 AU, on the far side of the Sun from Earth'],['DEC 19, 2025','Closest approach to Earth, at 1.8 AU: no risk at all'],['The exit','Already heading for the ice, near the orbit of Saturn, never to return']]}
  ],
  facts: ['It is the third confirmed interstellar object, and the fastest and most hyperbolic of the three: eccentricity 6.1.', 'It may be older than the Solar System: the trajectory points to the thick disk of the galaxy, of stars 7 billion years old.', 'The probes in orbit around Mars took the closest photos of it, in October 2025.'],
  fict: 'As with ʻOumuamua, Avi Loeb raised the alien-ship hypothesis; the answer came in spectra: CO₂ ice, dust and nickel, a comet from another star.'
},
oumuamua: {
  kind: 'The first messenger from another star',
  quick: [['SIZE','~100 to 400 m'],['SHAPE','cigar or pancake, 10:1'],['ORIGIN','another star system'],['SPEED','87 km/s'],['DETECTION','2017 · Pan-STARRS'],['STATUS','already gone']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Trajectory','Hyperbolic: it came in, curved around the Sun and left forever (position here symbolic)'],['Rotation','Tumbling, every ~7.3 h'],['Came from','Roughly the direction of Vega, in Lyra']]},
    {t:'RECORD', rows:[['Name','"Scout" or "messenger from afar" in Hawaiian'],['The mystery','It accelerated on the way out with no visible comet tail'],['Hypotheses','A hydrogen iceberg? A pancake-shaped fragment? An alien light sail (Avi Loeb)?'],['Legacy','It opened the category "interstellar object"; Borisov came in 2019']]}
  ],
  facts: ['A cigar shape with a ~10:1 ratio, nothing like it in our system.', 'Project Lyra studies a probe to reach it. There is still time.'],
  fict: 'Rendezvous with Rama, by Arthur C. Clarke (1973), foresaw the scene: an interstellar cylinder crossing the system. Loeb wrote Extraterrestrial defending the artificial hypothesis.'
},
cinturao: {
  kind: 'A ring of rubble between Mars and Jupiter',
  quick: [['EXTENT','2.1 to 3.3 AU'],['BODIES','>1 million'],['TOTAL MASS','4% of the Moon'],['LARGEST','Ceres'],['MEAN DISTANCE','~1 million km between rocks'],['ORIGIN','a planet that never formed']],
  sections: [
    {t:'RECORD', rows:[['What it is','Leftovers of planet formation that Jupiter never let become a planet'],['Real density','Probes cross it without even aiming; the movies exaggerate'],['Composition','Rock, metal and ice · Ceres even has water'],['Visitors','Dawn (Ceres/Vesta) · NEAR (Eros) · Lucy en route']]}
  ],
  facts: ['Adding it all up, the whole belt amounts to only 4% of the mass of the Moon.', 'The movies lie: the rocks are so far apart that a probe crosses the belt without dodging anything.'],
  fict: 'The Expanse: this is where the Belter culture is born. "Beltalowda!"',
  moonsMeta: 'MAIN BODIES'
},
ceres: {
  kind: 'Dwarf planet',
  quick: [['DIAMETER','940 km'],['GRAVITY','0.029 g'],['DAY','9 h'],['YEAR','4.6 years'],['WATER','~25% of the mass'],['DAWN','2015 to 2018']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Region','Main belt, between Mars and Jupiter'],['Distance from the Sun','414 million km (2.8 AU)'],['Year','4.6 years'],['Day','9 hours']]},
    {t:'STRUCTURE', rows:[['Diameter','940 km, a third of the mass of the whole belt'],['Water','Up to 25% of the mass, more fresh water than all of Earth'],['Occator','The crater of the bright spots, 92 km across'],['Ahuna Mons','A 4 km cryovolcano that erupted salty mud, not lava'],['Underneath','A reservoir of brine still liquid, fed by salt and pressure']]},
    {t:'RECORD', rows:[['January 1, 1801','Giuseppe Piazzi finds the first asteroid in history'],['The confusion','It was called a planet for 50 years, became an asteroid, and in 2006 a dwarf planet'],['Dawn (2015 to 2018)','The first spacecraft to orbit a dwarf planet, and the first to orbit two different worlds'],['The bright spots','Sodium carbonate: salt that rose from underground and dried on the surface, still today'],['Organics','Dawn found carbon compounds near Ernutet, raw material of life'],['The probe today','It ran out of fuel in 2018 and remains in orbit, silent, so as not to contaminate the surface']]}
  ],
  facts: ['In its first years it was classified as the 8th planet.', 'The "headlights" of the Occator crater puzzled the world until Dawn revealed them: salt deposits from an ancient ocean.'],
  fict: 'The Expanse: Ceres station is the heart of the Belt, home of detective Miller. "Beltalowda!"'
},
vesta: {
  kind: 'The planet that stopped halfway',
  quick: [['DIAMETER','525 km'],['GRAVITY','0.026 g'],['DAY','5.3 h'],['YEAR','3.6 years'],['DAWN','2011 to 2012'],['NAKED EYE','yes, almost']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','Not quite an asteroid: it has an iron core, a mantle and a crust, like an unfinished planet'],['Rheasilvia','A 500 km crater at the south pole, almost the size of the body itself'],['The central peak','22 km tall, rivaling Olympus Mons on Mars for the title of tallest in the system'],['The blow','The impact tore off 1% of Vesta\'s volume and changed its rotation']]},
    {t:'RECORD', rows:[['1807','Discovered by Heinrich Olbers, the fourth asteroid found'],['Dawn (2011 to 2012)','It spent 14 months in orbit mapping everything before moving on to Ceres'],['The meteorites','About 6% of all the meteorites that fall on Earth came from here'],['How we know','Dawn compared the mineral signature and it matched the rocks in our museums'],['What it taught','It is a time capsule of the first few million years of the Solar System']]}
  ],
  facts: ['It is the brightest asteroid in the sky: in ideal conditions you can see it with the naked eye.', 'You have probably already seen a piece of Vesta: they are in meteorite collections around the world.', 'The Rheasilvia impact scattered a whole family of fragments that still orbit nearby.'],
  fict: null
},
palas: {
  kind: 'Giant asteroid',
  quick: [['DIAMETER','512 km'],['ORBIT','tilted 34°'],['YEAR','4.6 years'],['DISCOVERED','1802']],
  sections: [
    {t:'RECORD', rows:[['Discovered','1802 · Heinrich Olbers'],['Orbit','Tilted 34°, it crosses the belt "from above"'],['Surface','It looks like a golf ball, it is so cratered']]}
  ],
  facts: ['Its crooked orbit makes any mission to it extremely expensive in fuel.'],
  fict: null
},
eros: {
  kind: 'Near-Earth asteroid',
  quick: [['SIZE','34 × 11 km'],['DAY','5.3 h'],['CLASS','NEA'],['DISCOVERED','1898']],
  sections: [
    {t:'RECORD', rows:[['Discovered','1898 · Carl Gustav Witt'],['Class','NEA, its real orbit crosses the neighborhood of Earth (marked here for convenience)'],['Milestone','1st asteroid to receive a LANDING: NEAR Shoemaker, 2001'],['Shape','A 34 km "peanut"']]}
  ],
  facts: ['NEAR Shoemaker was not designed to land, and it landed anyway, still working.'],
  fict: 'The Expanse: Eros is where it all begins. No spoilers, kopeng.'
},
kuiper: {
  kind: 'The third realm of the Solar System',
  quick: [['EXTENT','30 to 55 AU'],['OBJECTS','>100,000 (>100 km)'],['KING','Pluto'],['MASS','~2% of Earth'],['VISITED','New Horizons'],['AGE','original material, 4.6 billion years']],
  sections: [
    {t:'RECORD', rows:[['What it is','A ring of frozen worlds beyond Neptune, intact leftovers of the system\'s formation'],['Predicted','By Gerard Kuiper (1951), confirmed only in 1992'],['Notable residents','Pluto, Eris, Makemake, Haumea, Arrokoth'],['Comets','It is the cradle of short-period comets, like Halley'],['Beyond it','The Oort Cloud, up to 1 light-year away']]}
  ],
  facts: ['It was the discovery of Eris, here, that demoted Pluto to dwarf planet in 2006.', 'It is untouched material from the formation of the Solar System, frozen in place for 4.6 billion years.'],
  fict: 'The Expanse: beyond the Belt, the territory where Earth and Mars do not rule. In the Star Trek universe, the region becomes a smuggling route.',
  moonsMeta: 'DWARF WORLDS & RELICS'
},
makemake: {
  kind: 'The Easter world',
  quick: [['DIAMETER','1,430 km'],['YEAR','306 years'],['DAY','22.8 h'],['TEMP','−239 °C'],['MOON','MK2'],['DISCOVERED','2005']],
  sections: [
    {t:'RECORD', rows:[['Name','Creator god of the Rapa Nui people; it was discovered days after Easter 2005'],['Color','Reddened by tholins, organic molecules cooked by radiation'],['Atmosphere','None detectable, the surprise of 2011'],['Moon','MK2, as dark as coal, found in 2016']]}
  ],
  facts: ['It is the second brightest object in the Kuiper belt after Pluto.'],
  fict: null
},
haumea: {
  kind: 'The spinning egg with a ring',
  quick: [['DIMENSIONS','2,100 × 1,680 × 1,100 km'],['DAY','3.9 h (!)'],['YEAR','284 years'],['MOONS','2'],['RING','yes'],['DISCOVERED','2004']],
  sections: [
    {t:'RECORD', rows:[['Shape','It spins so fast (3.9 h) that it became an ellipsoid, like an American football'],['Ring','Discovered in 2017, the first ring around a dwarf planet'],['Moons','Hiʻiaka and Namaka, Hawaiian goddesses, daughters of Haumea'],['Origin','An ancient collision scattered the family of fragments that orbits along with it']]}
  ],
  facts: ['A day lasts less than a work shift: 3.9 hours.', 'The sphere here is symbolic; the real thing is a flattened egg.'],
  fict: null
},
arrokoth: {
  kind: 'The primordial snowman',
  quick: [['SIZE','36 × 20 km'],['SHAPE','two lobes stuck together'],['YEAR','298 years'],['VISIT','New Horizons · 2019'],['NAME','"sky" in Powhatan'],['AGE','untouched for 4.6 billion years']],
  sections: [
    {t:'RECORD', rows:[['Record','The most distant object ever visited by a spacecraft (6.4 billion km)'],['Flyby','January 1, 2019, New Horizons, after Pluto'],['Shape','Two bodies that touched gently and stayed together forever'],['Why it matters','It is an intact sample of the material that formed the planets']]}
  ],
  facts: ['Before its official name, it was "Ultima Thule".', 'The collision that formed it was so gentle that you could walk faster than it.'],
  fict: null
},
oort: {
  kind: 'The shell of ice that wraps the system',
  quick: [['EXTENT','2,000 to 100,000 AU'],['REACH','almost 1 light-year'],['NUCLEI','trillions'],['ORIGIN','long-period comets'],['SEEN','never, only inferred'],['VOYAGER 1','arrives in ~300 years']],
  sections: [
    {t:'RECORD', rows:[['What it is','A spherical shell of trillions of icy nuclei, predicted by Jan Oort in 1950'],['Scale','The outer edge lies almost 1 light-year away, a quarter of the way to Alpha Centauri'],['Function','The pantry of long-period comets, like Hale-Bopp'],['Voyager 1','It enters the cloud in ~300 years... and takes 30,000 years to cross it'],['Proof','Nobody has ever seen it; we know of it from the orbits of the comets it sends us']]}
  ],
  facts: ['If the Solar System were a coin, the Oort Cloud would be a stadium around it.', 'Technically this is where the Sun "ends" and true interstellar space begins.'],
  fict: 'In The Three-Body Problem the Trisolaran probes cross the Oort Cloud, and every science fiction author uses it as the exit gate from home.'
},
/* ---- r240 e r241: Bennu, Ryugu e Swift-Tuttle ---- */
bennu: {
  kind: 'The rock that came to Earth in a capsule',
  quick: [['DIAMETER','490 m'],['DAY','4.3 h'],['YEAR','437 d'],['DISCOVERED','1999'],['SAMPLE','121.6 g · SEP 24, 2023'],['RISK','1 in 2,700 · year 2182']],
  sections: [
    {t:'OSIRIS-REX, THERE AND BACK', rows:[['2016','Launched on September 8, 2016; two years later it was circling the rock a few km away'],['The surprise','Bennu was spitting pebbles into space: an ACTIVE asteroid, nobody expected that'],['OCT 20, 2020','The touch: the arm sank half a meter into ground that looked solid and was loose sand; the lid jammed on rocks and the sample was leaking'],['SEP 24, 2023','The capsule parachuted into the Utah desert with 121.6 grams, the record asteroid sample'],['What comes next','The probe became OSIRIS-APEX and will meet Apophis on its close pass of 2029']]},
    {t:'WHAT CAME INSIDE', rows:[['Water','Clays that only form with water: Bennu was once part of a body with liquid water'],['Carbon','Almost 5 percent carbon, with organic molecules of every kind'],['The letters of life','Amino acids and all five bases of DNA and RNA, found in 2025'],['The salt','Phosphates and salts from an ancient salty ocean: the chemistry of a primordial soup, frozen']]},
    {t:'RECORD', rows:[['1999','Discovered by the LINEAR survey, in New Mexico'],['The name','Chosen in a contest by a 9-year-old boy: the sacred heron of Egypt, linked to rebirth'],['The shape','A 490-meter spinning top, a rubble pile so loose that the surface behaves like a ball pit'],['The risk','A 1 in 2,700 chance of hitting the Earth on September 24, 2182: the most closely watched asteroid in the sky']]}
  ],
  facts: ['OSIRIS-REx brought 121.6 grams of it to Earth in 2023: the largest asteroid sample ever collected.', 'The sample had amino acids and all five letters of DNA and RNA: the ingredients of life came ready-made from space.', 'The probe\'s arm sank half a meter on touchdown: the surface that looked like rock was loose sand held by almost no gravity.'],
  fict: 'The name came from a school contest in 2013: Michael Puzio, age 9, thought the probe\'s arm looked like the neck of a heron, the Egyptian sacred bird of rebirth.'
},
ryugu: {
  kind: 'The dragon palace that Hayabusa2 brought home in its pocket',
  quick: [['DIAMETER','900 m'],['DAY','7.6 h'],['YEAR','475 d'],['DISCOVERED','1999'],['SAMPLE','5.4 g · DEC 6, 2020'],['ALBEDO','0.04 · coal']],
  sections: [
    {t:'HAYABUSA2, THERE AND BACK', rows:[['2014','Launched on December 3, 2014 by JAXA, it arrived in June 2018'],['The robots','It dropped the MINERVA-II hoppers and the European MASCOT, which hopped across the surface for 17 hours'],['FEB 21, 2019','The first touch: a projectile fired into the ground and the raised dust collected, in seconds'],['APR 5, 2019','It fired a 2 kg copper bullet and opened a 15-meter artificial crater: to get material from below, never touched by the Sun'],['JUL 11, 2019','The second touch, inside the new crater: the subsurface of an asteroid, for the first time'],['DEC 6, 2020','The capsule landed at Woomera, Australia, with 5.4 grams; the probe went on to another asteroid, 1998 KY26, in 2031']]},
    {t:'WHAT CAME INSIDE', rows:[['The age','Material more primitive than any meteorite in the museums: the Earth never altered it'],['The chemistry','23 kinds of amino acids, uracil (a letter of RNA) and niacin, vitamin B3'],['The water','Hydrated minerals: the parent body had liquid water early in the Solar System'],['The color','One of the darkest objects known: it reflects only 4 percent of the light']]},
    {t:'RECORD', rows:[['1999','Discovered by the LINEAR survey'],['The name','Ryugu-jo, the palace of the Dragon King at the bottom of the sea, from the tale of Urashima Taro'],['The shape','A 900-meter spinning top, loose rubble spinning in 7.6 hours'],['The pair','Bennu and Ryugu are near twins: same top shape, same darkness, same chemistry of water and carbon']]}
  ],
  facts: ['Hayabusa2 opened an artificial crater with a copper bullet and collected subsurface material never touched by the Sun.', 'The 5.4 grams that came back held uracil, one of the letters of RNA, and vitamin B3.', 'It reflects only 4 percent of the light: darker than coal.'],
  fict: 'In the tale of Urashima Taro, the fisherman visits the dragon palace at the bottom of the sea and returns with a box he must not open: Hayabusa2 came back from Ryugu with the box, and opened it.'
},
swift: {
  kind: 'The father of the Perseids',
  quick: [['NUCLEUS','26 km'],['PERIOD','133 years'],['LAST VISIT','DEC 1992'],['NEXT','2126'],['THE SHOWER','Perseids, August 12'],['RECORDS','since 69 BC']],
  sections: [
    {t:'THE PERSEIDS', rows:[['The shower','Every lap it leaves dust along its path; the Earth crosses that trail in August and the sky rains stars: the Perseids'],['The peak','Around August 12, up to 100 meteors an hour under a dark sky, the most famous shower of the year'],['The trail','The grains burning tonight left the comet centuries ago, on earlier laps'],['The speed','Each grain comes in at 59 km/s: that is why the Perseids are fast and leave trails']]},
    {t:'THE WATCHED GIANT', rows:[['The nucleus','26 km: the largest known object that repeatedly approaches the Earth, twice the one that killed the dinosaurs'],['The scare','In 1973 a calculation suggested it could HIT the Earth in 2126; the 1992 return redid the orbit and the risk dropped to zero'],['2126','It passes 23 million km away, 60 times the distance of the Moon: a spectacle, not a threat'],['The long run','In 4479 it comes within 4 million km: its orbit and ours truly cross']]},
    {t:'RECORD', rows:[['1862','Discovered by Lewis Swift and Horace Tuttle, three days apart, in the United States'],['1866','Schiaparelli realizes its orbit is that of the Perseids: the first comet linked to a meteor shower'],['Ancient history','Chinese records from 69 BC and 188 AD match its returns'],['1992','Recovered by Tsuruhiko Kiuchi, a Japanese amateur astronomer, on the return that confirmed the 133-year period']]}
  ],
  facts: ['It is the father of the Perseids: the dust it leaves behind becomes the August meteor shower.', 'The nucleus is 26 km, twice the asteroid that killed the dinosaurs, and its orbit crosses ours: the largest watched object in the sky.', 'It was the first comet linked to a meteor shower, by Schiaparelli in 1866.'],
  fict: 'In Catholic tradition the Perseids are the Tears of Saint Lawrence, martyred on August 10, 258: the shower arrives every year on the saint\'s day.'
},
/* ---- fase 3, parte 1 (r242): TRAPPIST-1, Alpha Centauri, Sirius, Kepler-452, as estrelas famosas, Sgr A*, M16 e Orion ---- */
trappist1: {
  kind: 'Ultracool red dwarf',
  quick: [['TYPE','M8V'],['SURF. TEMP.','2,290 °C'],['MASS','0.09 Sun'],['RADIUS','~Jupiter'],['PLANETS','7'],['DISTANCE','40.7 ly']],
  sections: [
    {t:'STRUCTURE', rows:[['Type','Ultracool red dwarf (M8V)'],['Radius','Slightly larger than Jupiter'],['Mass','9% of the mass of the Sun'],['Temperature','2,290 °C'],['Lifetime','Trillions of years, it will outlive the Sun']]},
    {t:'RECORD', rows:[['Distance','40.7 light-years'],['Constellation','Aquarius'],['Planets','7, all rocky, discovered in 2016 and 2017'],['James Webb','Has already taken the temperature of b and c: they look like worlds without atmosphere'],['Next in line','e, f and g: the habitable zone is still on trial']]}
  ],
  facts: ['All 7 planets would fit INSIDE the orbit of Mercury.', 'Seen from one of them, the neighbors would look larger in the sky than our Moon.'],
  fict: null
},
t1b: {
  kind: 'Rocky · tidally locked',
  quick: [['RADIUS','1.12 R⊕'],['GRAVITY','~1.1 g'],['YEAR','1.5 d'],['EQ. TEMP.','~120 °C'],['MOONS','0'],['WATER','unlikely']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the star','0.012 AU'],['Year','1.51 days'],['Zone','Too hot'],['Rotation type','Synchronous, one side in eternal day, the other in eternal night'],['Seasons','No (no relevant tilt)']]},
    {t:'RECORD', rows:[['Discovered','2016 to 2017 · TRAPPIST telescope + Spitzer'],['Method','Transit (shadow on the star)'],['Water','Possible on the ones in the habitable zone'],['Population','?']]}
  ],
  facts: ['A year here lasts 36 hours. New Year\'s Eve every week... more than once.', 'JWST (2023): dayside at ~230 °C. Bare rock, no detectable atmosphere; a thin veil of CO₂ is still debated.']
},
t1c: {
  kind: 'Rocky · tidally locked',
  quick: [['RADIUS','1.10 R⊕'],['GRAVITY','~1.1 g'],['YEAR','2.4 d'],['EQ. TEMP.','~70 °C'],['MOONS','0'],['WATER','unlikely']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the star','0.016 AU'],['Year','2.42 days'],['Zone','Hot'],['Rotation type','Synchronous, one side in eternal day, the other in eternal night'],['Seasons','No (no relevant tilt)']]},
    {t:'RECORD', rows:[['Discovered','2016 to 2017 · TRAPPIST telescope + Spitzer'],['Method','Transit (shadow on the star)'],['Water','Possible on the ones in the habitable zone'],['Population','?']]}
  ],
  facts: ['JWST (2023) measured the dayside: ~110 °C. A dense Venus was ruled out; if there is an atmosphere, it is thin.']
},
t1d: {
  kind: 'Rocky · tidally locked',
  quick: [['RADIUS','0.79 R⊕'],['GRAVITY','~0.6 g'],['YEAR','4.0 d'],['EQ. TEMP.','~15 °C'],['MOONS','0'],['WATER','possible']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the star','0.022 AU'],['Year','4.05 days'],['Zone','Hot edge of the habitable zone'],['Rotation type','Synchronous, one side in eternal day, the other in eternal night'],['Seasons','No (no relevant tilt)']]},
    {t:'RECORD', rows:[['Discovered','2016 to 2017 · TRAPPIST telescope + Spitzer'],['Method','Transit (shadow on the star)'],['Water','Possible on the ones in the habitable zone'],['Population','?']]}
  ],
  facts: ['An equilibrium temperature similar to Earth\'s, but everything depends on the atmosphere.']
},
t1e: {
  kind: 'Rocky · tidally locked',
  quick: [['RADIUS','0.92 R⊕'],['GRAVITY','~0.8 g'],['YEAR','6.1 d'],['EQ. TEMP.','~−22 °C'],['MOONS','0'],['WATER','likely']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the star','0.029 AU'],['Year','6.10 days'],['Zone','HABITABLE ZONE, the favorite'],['Rotation type','Synchronous, one side in eternal day, the other in eternal night'],['Seasons','No (no relevant tilt)']]},
    {t:'RECORD', rows:[['Discovered','2016 to 2017 · TRAPPIST telescope + Spitzer'],['Method','Transit (shadow on the star)'],['Water','Possible on the ones in the habitable zone'],['Population','?']]}
  ],
  facts: ['The best candidate in the system: a density similar to Earth\'s, a possible ocean.', 'If it has an atmosphere, the side of "eternal dusk" would have a perpetually mild climate.', 'Next in James Webb\'s line: after the dry verdict on b and c, it is the one carrying the hope.']
},
t1f: {
  kind: 'Rocky · tidally locked',
  quick: [['RADIUS','1.04 R⊕'],['GRAVITY','~1.0 g'],['YEAR','9.2 d'],['EQ. TEMP.','~−54 °C'],['MOONS','0'],['WATER','possible (ice)']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the star','0.038 AU'],['Year','9.21 days'],['Zone','Habitable zone (cold)'],['Rotation type','Synchronous, one side in eternal day, the other in eternal night'],['Seasons','No (no relevant tilt)']]},
    {t:'RECORD', rows:[['Discovered','2016 to 2017 · TRAPPIST telescope + Spitzer'],['Method','Transit (shadow on the star)'],['Water','Possible on the ones in the habitable zone'],['Population','?']]}
  ],
  facts: ['A low density suggests A LOT of water, maybe a frozen ocean world.']
},
t1g: {
  kind: 'Rocky · tidally locked',
  quick: [['RADIUS','1.13 R⊕'],['GRAVITY','~1.0 g'],['YEAR','12.4 d'],['EQ. TEMP.','~−74 °C'],['MOONS','0'],['WATER','possible (ice)']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the star','0.047 AU'],['Year','12.35 days'],['Zone','Cold edge of the habitable zone'],['Rotation type','Synchronous, one side in eternal day, the other in eternal night'],['Seasons','No (no relevant tilt)']]},
    {t:'RECORD', rows:[['Discovered','2016 to 2017 · TRAPPIST telescope + Spitzer'],['Method','Transit (shadow on the star)'],['Water','Possible on the ones in the habitable zone'],['Population','?']]}
  ],
  facts: ['The largest of the seven. A plausible "Hoth": ice outside, maybe an ocean underneath.']
},
t1h: {
  kind: 'Rocky · tidally locked',
  quick: [['RADIUS','0.76 R⊕'],['GRAVITY','~0.6 g'],['YEAR','18.8 d'],['EQ. TEMP.','~−103 °C'],['MOONS','0'],['WATER','ice']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the star','0.062 AU'],['Year','18.77 days'],['Zone','Cold, beyond the habitable zone'],['Rotation type','Synchronous, one side in eternal day, the other in eternal night'],['Seasons','No (no relevant tilt)']]},
    {t:'RECORD', rows:[['Discovered','2016 to 2017 · TRAPPIST telescope + Spitzer'],['Method','Transit (shadow on the star)'],['Water','Possible on the ones in the habitable zone'],['Population','?']]}
  ],
  facts: ['The farthest one, and still 10 times closer to its star than Mercury is to the Sun.']
},
acena: {
  kind: 'Twin of the Sun',
  quick: [['TYPE','G2V'],['RADIUS','1.22 R☉'],['SURF. TEMP.','5,500 °C'],['MASS','1.1 Sun'],['AGE','~5.3 billion years'],['DISTANCE','4.37 ly']],
  sections: [
    {t:'STRUCTURE', rows:[['Type','G2V, the same class as the Sun'],['Mass','1.1 solar masses'],['Radius','1.22 R☉'],['Temperature','5,500 °C'],['Luminosity','1.5 × the Sun']]},
    {t:'RECORD', rows:[['Distance','4.37 light-years, the nearest system'],['Constellation','Centaurus'],['System','Triple: A + B + Proxima'],['Orbit A-B','79.9 years · 11 to 36 AU'],['Trivia','The brightest "star" in the sky of Mars']]}
  ],
  facts: ['From here, the Sun would be just a star in the constellation Cassiopeia.', 'With today\'s probe technology, the trip would take ~70,000 years.'],
  fict: 'Avatar: Pandora is a fictional moon of this system. Starfleet places one of its first shipyards here.'
},
acenb: {
  kind: 'Orange dwarf (K1V)',
  quick: [['TYPE','K1V'],['SURF. TEMP.','5,000 °C'],['MASS','0.9 Sun'],['RADIUS','0.86 R☉'],['ORBIT','79.9 years'],['SEPARATION','11 to 36 AU']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Orbit around A','79.9 years'],['Distance from A','11 to 36 AU (elliptical)'],['Seen from a planet of A','It would shine like hundreds of full moons']]},
    {t:'RECORD', rows:[['Type','K1V, an orange dwarf, a bit smaller than the Sun'],['Temperature','~5,000 °C'],['Planets','None confirmed to date'],['Note','A planet was once announced here (αCen Bb), later refuted']]}
  ],
  facts: ['A and B get as close as Sun-Saturn, and as far as Sun-Pluto.'],
  fict: null
},
proxima: {
  kind: 'Red dwarf (M5.5Ve) · flare star',
  quick: [['TYPE','M5.5Ve'],['SURF. TEMP.','2,700 °C'],['MASS','0.12 Sun'],['RADIUS','0.15 R☉'],['DISTANCE','4.24 ly'],['PLANETS','2 confirmed']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Orbit around the A and B pair','~550,000 years'],['Real distance from the pair','~13,000 AU (0.2 ly). Out of scale here.'],['Rotation','~83 days, slow for a red dwarf']]},
    {t:'THE TEMPER', rows:[['Flare star','It doubles in brightness within minutes, and goes back to normal as if nothing happened'],['The 2019 superflare','It became 14,000 times brighter in ultraviolet, for seven seconds'],['What that does','A burst like that strips the atmosphere of a nearby planet, layer by layer'],['The frequency','Not a rare event: it happens all the time, and has for billions of years'],['The verdict','It has probably sterilized its own planets long before we existed']]},
    {t:'RECORD', rows:[['Distance','4.24 light-years, the nearest star to the Sun, and it will stay so for millennia'],['Discovered','1915, by Robert Innes, of the Johannesburg Observatory'],['Lifetime','About 4 trillion years: it will shine long after all the others go out'],['The family','Proxima b (2016), d (2022) and c still a candidate']]}
  ],
  facts: ['It is the nearest star to the Sun and still invisible to the naked eye: you need a telescope to see our next-door neighbor.', 'In 2019 it let out a flash 14,000 times brighter than normal, and it has probably done that millions of times.', 'It will keep shining for 4 trillion years, long enough for the universe to become unrecognizable.', 'The light leaving it today reaches us four years and three months from now.'],
  fict: 'Project Breakthrough Starshot: light sails at 20% of the speed of light would get here in ~20 years.'
},
proximab: {
  kind: 'Rocky · habitable zone',
  quick: [['RADIUS','~1.03 R⊕'],['MASS','≥1.07 M⊕'],['YEAR','11.2 d'],['EQ. TEMP.','−39 °C'],['ZONE','habitable'],['WATER','possible']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','11.19 days'],['Distance from the star','0.0485 AU, or 5% of the distance between the Sun and the Earth'],['Rotation','Probably synchronous, with one side in eternal day'],['The terminator','The band of eternal dusk between the hot side and the frozen one is where life would stand a chance'],['Seasons','There are none']]},
    {t:'RECORD', rows:[['2016','Discovered by ESO in the Pale Red Dot campaign, which watched the star night after night'],['The light','It receives 65% of the energy the Earth gets, but almost all of it in red and infrared'],['The problem','The star\'s bursts have probably stripped any atmosphere it ever had'],['The hope','If it has a strong magnetic field, or if the atmosphere rebuilds itself, there is still a chance'],['The check','It does not transit in front of the star as seen from here, which makes studying its atmosphere very hard']]}
  ],
  facts: ['It is the nearest potentially habitable exoplanet there is, and probably always will be.', 'The sky there would be reddish orange, with the star looking three times larger than our Sun.', 'Since it does not pass in front of its star as seen from Earth, not even James Webb can properly analyze its atmosphere.', 'It is the target of Breakthrough Starshot: light sails that would arrive in twenty years, against the seventy thousand years of an ordinary probe.'],
  fict: 'It is the favorite interstellar address of fiction: it appears in Aurora, by Kim Stanley Robinson, and in practically every story of a first crewed trip to another star.'
},
proximad: {
  kind: 'Hot sub-Earth',
  quick: [['RADIUS','~0.81 R⊕'],['MASS','~0.26 M⊕'],['YEAR','5.1 d'],['EQ. TEMP.','~90 °C'],['ZONE','too hot'],['WATER','no']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','5.12 days'],['Distance from the star','0.029 AU'],['Rotation','Probably synchronous']]},
    {t:'RECORD', rows:[['Discovered','2022 · ESPRESSO spectrograph (VLT)'],['Mass','A quarter of Earth\'s, one of the smallest ever detected by radial velocity'],['Surface','Hot rock, with no relevant atmosphere']]}
  ],
  facts: ['Detecting it required measuring the star "wobbling" at just 40 cm/s, walking speed.'],
  fict: null
},
siriusa: {
  kind: 'The brightest star of the night sky',
  quick: [['TYPE','A1V'],['SURF. TEMP.','9,940 °C'],['MASS','2.06 Sun'],['RADIUS','1.71 R☉'],['DISTANCE','8.6 ly'],['LUMINOSITY','25 Suns']],
  sections: [
    {t:'STRUCTURE', rows:[['Type','A1V, white, hot and young'],['Mass','2.06 solar masses'],['Temperature','9,940 °C'],['Age','~240 million years'],['Luminosity','25 × the Sun']]},
    {t:'RECORD', rows:[['Distance','8.6 light-years'],['Constellation','Canis Major'],['Name','From the Greek seirios, "scorching"'],['Companion','Sirius B, the white dwarf (tap the orbit)'],['In ancient Egypt','Its heliacal rising announced the flooding of the Nile']]}
  ],
  facts: ['It shines twice as bright as the second brightest (Canopus).', 'It is approaching: in 60,000 years it will shine even brighter.'],
  fict: 'Harry Potter: Sirius Black, the animagus in dog form, honors the star of Canis Major.'
},
siriusb: {
  kind: 'A stellar corpse the size of the Earth',
  quick: [['TYPE','DA2 (white dwarf)'],['MASS','1.02 Sun'],['RADIUS','0.0084 R☉ (≈ Earth)'],['SURF. TEMP.','25,000 °C'],['ORBIT','50.1 years'],['DENSITY','~1 t/cm³']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Orbit around A','50.1 years'],['Separation','8 to 31 AU'],['Surface gravity','~350,000 times Earth\'s']]},
    {t:'RECORD', rows:[['Discovered','1862 · Alvan Clark, testing a new telescope'],['Origin','It was a 5 M☉ star, became a giant and collapsed ~120 million years ago'],['Density','A teaspoon would weigh ~5 tonnes'],['The Sun\'s future','Billions of years from now, the Sun becomes something like this']]}
  ],
  facts: ['The mass of the Sun squeezed into the size of the Earth.', 'It was predicted by mathematics (the "wobble" of Sirius A) 18 years before it was seen.'],
  fict: null
},
kepler452s: {
  kind: 'An older Sun',
  quick: [['TYPE','G2'],['RADIUS','1.11 R☉'],['SURF. TEMP.','5,500 °C'],['MASS','1.04 Sun'],['AGE','6 billion years'],['DISTANCE','~1,800 ly']],
  sections: [
    {t:'STRUCTURE', rows:[['Type','G2, like the Sun, 1.5 billion years older'],['Mass','1.04 solar masses'],['Luminosity','20% brighter than the Sun']]},
    {t:'RECORD', rows:[['Distance','~1,800 light-years'],['Constellation','Cygnus'],['System discovered','2015 · Kepler space telescope'],['Why it matters','It shows what our system may look like in the future']]}
  ],
  facts: ['The light we see from it left when the Earth was living through the Iron Age.'],
  fict: null
},
kepler452b: {
  kind: 'Super-Earth · "Earth 2.0"',
  quick: [['RADIUS','1.63 R⊕'],['YEAR','385 d'],['EQ. TEMP.','−8 °C'],['ZONE','habitable'],['INSOLATION','110% of Earth'],['WATER','possible']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','384.8 days, almost the same as ours'],['Distance from the star','1.05 AU'],['Zone','Habitable for 6 billion years']]},
    {t:'RECORD', rows:[['Discovered','2015 · NASA/Kepler, nicknamed "Earth 2.0"'],['Size','60% larger than Earth'],['Gravity','~2 × ours (if rocky)'],['The risk','With the star warming up, it may be entering a runaway greenhouse'],['Water','If it exists, oceans are possible']]}
  ],
  facts: ['A year there lasts 385 days: you would hardly need to change your calendar.', 'If the Earth has a "future", it may look like this one: 1.5 billion years older.'],
  fict: 'In the world press of 2015: "Earth\'s older cousin".'
},
betelgeuses: {
  kind: 'Red supergiant at the end of its life',
  quick: [['TYPE','M1-2 Ia'],['RADIUS','~760 R☉'],['MASS','16 to 19 Suns'],['SURF. TEMP.','3,300 °C'],['AGE','~8 to 10 million years'],['DISTANCE','~550 ly']],
  sections: [
    {t:'STRUCTURE', rows:[['Radius','~760 solar radii. In the Sun\'s place, its surface would reach past the orbit of Mars and the asteroid belt, two thirds of the way to Jupiter'],['Mass','16 to 19 solar masses, but spread over a gigantic volume'],['Density','The "gas" of the surface is thinner than the best vacuum made in a laboratory'],['Temperature','3,300 °C, cool for a star, and that is why it is red'],['Mass loss','It blows off the equivalent of one Earth per year, and wraps itself in its own dust']]},
    {t:'ROTATION & PULSE', rows:[['Rotation','It spins too fast for its size, and nobody has properly explained why'],['The heartbeat','It swells and shrinks in a ~400-day cycle, changing brightness to the naked eye'],['The long cycle','There is a second cycle of ~2,100 days, and it is the key to the recent mystery']]},
    {t:'THE GREAT DIMMING', rows:[['December 2019','The brightness dropped by half and the world thought it was about to explode'],['The investigation','Telescopes around the planet turned to the shoulder of Orion'],['The answer','It ejected a bubble of gas that cooled into dust, blocking part of its own light'],['The anticlimax','In 2020 the brightness went back to normal. It was not the end, it was a sneeze.']]},
    {t:'THE COMPANION', rows:[['The guess','In 2024 it was proposed that the long cycle was caused by a companion star'],['The nickname','Astronomers started calling the hypothesis Betelbuddy'],['2025','It was detected: a small star orbiting inside the atmosphere of the giant'],['Its fate','Betelgeuse will end up swallowing the companion']]},
    {t:'THE END', rows:[['When','Astronomically soon: within the next tens of thousands of years'],['What it will be like','It will shine like the full Moon, visible by day, and last months in the sky'],['Danger','None. At 550 light-years, it is too far to harm us'],['What remains','A neutron star and a new nebula in place of Orion\'s shoulder']]}
  ],
  facts: ['If it were in the Sun\'s place, the Earth would be inside it.', 'The surface is so thin that it is emptier than the best vacuum we can make here.', 'The Great Dimming of 2019 was not the omen of the explosion: it was a cloud of dust it blew out itself.', 'It may have already exploded. The light of the event would take some 550 years to get here.', 'When it explodes, it will be the brightest object in the night sky and you could read by its light.'],
  fict: 'Beetlejuice (1988): the film\'s title is a pun on the star. In The Hitchhiker\'s Guide, Ford Prefect comes "from the vicinity of Betelgeuse".'
},
polariss: {
  kind: 'The North Star (for now)',
  quick: [['TYPE','F7 Ib, supergiant'],['RADIUS','~37 R☉'],['MASS','~5 Suns'],['SURF. TEMP.','5,700 °C'],['DISTANCE','~433 ly'],['BRIGHTNESS','~1,260 Suns']],
  sections: [
    {t:'THE NORTH STAR', rows:[['Why it','The Earth\'s axis points almost exactly at it: the whole sky turns around Polaris'],['Navigation','Centuries of sailors found north (and their own latitude) just by looking at its height'],['How to find it','The two front stars of the Big Dipper point straight at it']]},
    {t:'FOR NOW', rows:[['Precession','The Earth\'s axis wobbles like a spinning top, one turn every 26,000 years'],['The past','For the Egyptians of the pyramids, the north star was THUBAN, in Draco'],['The future','In ~12,000 years the post passes to VEGA'],['Today','We live in the best era: Polaris has never been so well aligned']]},
    {t:'THE CEPHEID', rows:[['What it is','The nearest classical Cepheid: it PULSES, and its brightness rises and falls in 4 days'],['Why it matters','Cepheids are the rulers of the universe: the pulse reveals the true brightness, and the brightness reveals the distance'],['The family','It is triple: a dwarf close by (Ab) and a looser companion (B)']]}
  ],
  facts: ['The whole sky turns around it: in a long-exposure photo, Polaris is the still point at the center of the trails.'],
  fict: 'From Shakespeare to Interstellar, pointing at the North Star became synonymous with having a heading.'
},
procyons: {
  kind: 'The neighbor that is starting to swell',
  quick: [['TYPE','F5 IV-V, subgiant'],['RADIUS','2.05 R☉'],['MASS','1.5 Sun'],['SURF. TEMP.','6,300 °C'],['DISTANCE','11.5 ly'],['BRIGHTNESS','~7 Suns']],
  sections: [
    {t:'THE NEIGHBOR', rows:[['What it is','A star a bit larger and hotter than the Sun, 11.5 light-years away: one of the closest'],['The beginning of the end','It is running out of hydrogen in the core and starting to swell: in a few hundred million years it becomes a giant'],['In the sky','The eighth brightest star; the whole of Canis Minor comes down to it and Gomeisa']]},
    {t:'THE WHITE DWARF', rows:[['1844','Friedrich Bessel noticed that Procyon wobbled and predicted an invisible companion, as he did with Sirius'],['1896','John Schaeberle sees it through the Lick telescope: a faint white dwarf, 15,000 times dimmer'],['The pair','The two orbit each other every 40.8 years, some 15 AU apart']]},
    {t:'RECORD', rows:[['The name','From the Greek, "before the dog": it rises a little before Sirius, the Great Dog'],['The Winter Triangle','With Sirius and Betelgeuse it forms the triangle of the northern winter sky'],['The trip','Its light takes 11.5 years to arrive; Voyager 1 would take some 200,000']]}
  ],
  facts: ['The name means "before the dog": Procyon rises shortly before Sirius in the sky.', 'The white dwarf companion was predicted in 1844 from the wobble and only seen in 1896.'],
  fict: 'Procyon appears as a destination star in Star Trek, Babylon 5 and dozens of games: close and bright, it is an easy address.'
},
procyonb: {
  kind: 'The companion Bessel predicted',
  quick: [['TYPE','DQZ (white dwarf)'],['MASS','0.6 Sun'],['RADIUS','0.012 R☉ (≈ Earth)'],['SURF. TEMP.','7,700 °C'],['ORBIT','40.8 years'],['DISTANCE','~15 AU from Procyon A']],
  sections: [
    {t:'THE CORPSE', rows:[['What it is','The core of a star that has already died: 0.6 solar masses in a globe the size of the Earth'],['The story','It was the larger of the two and so it died first: it swelled, lost its layers and the core remained'],['The temperature','About 7,700 °C, cooling slowly for more than a billion years']]},
    {t:'RECORD', rows:[['1844','Predicted by Bessel from the wobble of Procyon A'],['1896','Seen by John Schaeberle in the 36-inch Lick refractor'],['The difficulty','It sits less than 5 arcseconds from the primary, which is 15,000 times brighter: a firefly next to a lighthouse']]}
  ],
  facts: ['It was predicted by mathematics 52 years before anyone managed to see it.', 'It is the size of the Earth with 60 percent of the mass of the Sun: a teaspoon would weigh tonnes.'],
  fict: null
},
altairs: {
  kind: 'The star flattened by its own spin',
  quick: [['TYPE','A7 V'],['RADIUS','1.6 to 2.0 R☉'],['MASS','1.8 Sun'],['SURF. TEMP.','7,500 °C'],['DISTANCE','16.7 ly'],['DAY','~9 h']],
  sections: [
    {t:'THE SPINNING TOP', rows:[['The spin','One turn in about 9 hours: the equator runs at some 290 km/s, more than 100 times the Sun\'s'],['The shape','That is why it is oval: the radius at the equator is 25 percent larger than at the poles'],['The poles','Hotter and brighter than the equator, gravity darkening, predicted by theory and seen on it']]},
    {t:'THE PHOTO', rows:[['2007','The CHARA interferometer in California combined six telescopes and made the first image of the surface of an ordinary star: this one'],['What was seen','A flattened disk, with bright poles and a dark equator, exactly as the rotation predicted']]},
    {t:'RECORD', rows:[['In the sky','The brightest star of Aquila and the southern tip of the Summer Triangle, with Vega and Deneb'],['The name','From the Arabic, "the flying eagle"'],['Tanabata','In Japan it is Hikoboshi, the herdsman separated from Orihime (Vega) by the river of the Milky Way, and the two meet only on July 7']]}
  ],
  facts: ['It spins so fast that it is oval: the equator is 25 percent wider than the poles.', 'It was the first ordinary star to have its surface photographed as a disk, in 2007.'],
  fict: 'In the Japanese Tanabata, Altair is Hikoboshi, the lovesick herdsman, and Vega is Orihime: the Milky Way is the river that keeps them apart until July 7.'
},
denebs: {
  kind: 'The white supergiant seen from afar',
  quick: [['TYPE','A2 Ia, supergiant'],['RADIUS','~200 R☉'],['MASS','~19 Suns'],['SURF. TEMP.','8,500 °C'],['DISTANCE','~2,600 ly'],['BRIGHTNESS','~200,000 Suns']],
  sections: [
    {t:'THE DISTANT ONE', rows:[['What it is','One of the most luminous stars visible to the naked eye: some 200,000 times the Sun'],['The distance','So far that the measurement is uncertain: between 1,500 and 2,600 light-years, a hundred times farther than Vega'],['The size','Some 200 solar radii: in the place of the Sun, it would reach near the orbit of the Earth']]},
    {t:'THE FUTURE', rows:[['The fate','With 19 solar masses it will explode as a supernova within a few million years'],['The pole','Through precession, around the year 9800 Deneb will be the north pole star']]},
    {t:'RECORD', rows:[['In the sky','The tail of the Swan and the top of the Northern Cross; the northeastern tip of the Summer Triangle'],['The name','From the Arabic, "tail"'],['The light','The light we see today left it around the time of ancient Rome']]}
  ],
  facts: ['It is some 100 times farther than Vega and shines almost as bright in the sky: the most luminous of the nearby stars.', 'Around the year 9800 it will be the pole star.'],
  fict: 'Deneb is the beacon of the Summer Triangle and appears as a destination in countless science fiction stories, from Star Trek to the Elite games.'
},
aldebarans: {
  kind: 'The orange eye of the Bull',
  quick: [['TYPE','K5 III, giant'],['RADIUS','~44 R☉'],['MASS','~1.2 Sun'],['SURF. TEMP.','3,600 °C'],['DISTANCE','65 ly'],['BRIGHTNESS','~440 Suns']],
  sections: [
    {t:'THE GIANT', rows:[['What it is','A Sun-like star that has ALREADY aged: it exhausted the hydrogen in its core and swelled 44 times'],['The warning','It is a portrait of the Sun\'s future some 5 billion years from now'],['The color','Orange because the surface cooled as it swelled: 3,600 °C']]},
    {t:'THE EYE OF THE BULL', rows:[['In the sky','It is the brightest star of Taurus, the red eye of the drawing'],['The Hyades','It seems to belong to the V-shaped cluster, but that is an illusion: it lies HALFWAY there'],['Occultations','The Moon passes in front of it several times a year: you can watch the star blink out and back at the lunar edge']]},
    {t:'THE VISIT', rows:[['Pioneer 10','The first probe to leave the inner system is traveling TOWARD Aldebaran'],['The arrival','Some 2 million years from now, if nothing deflects it'],['The planet','A giant planet candidate (Aldebaran b) was proposed and remains under debate']]}
  ],
  facts: ['The Moon occults Aldebaran several times a year: it is the easiest bright star to watch vanish behind it.'],
  fict: 'Pioneer 10, with humanity\'s golden plaque aboard, reaches its neighborhood in ~2 million years.'
},
rigels: {
  kind: 'The blue supergiant at the foot of Orion',
  quick: [['TYPE','B8 Ia, supergiant'],['RADIUS','~75 R☉'],['MASS','~21 Suns'],['SURF. TEMP.','12,000 °C'],['DISTANCE','~860 ly'],['BRIGHTNESS','~120,000 Suns']],
  sections: [
    {t:'THE POWER', rows:[['Brightness','~120,000 times the Sun: even at 860 light-years it is the 7th brightest star in the sky'],['The color','Blue because the surface boils at 12,000 °C'],['The short life','A star like this burns its fuel in a few million years and dies as a supernova']]},
    {t:'THE FOOT OF ORION', rows:[['In the drawing','It is the hunter\'s left foot, opposite the red shoulder of Betelgeuse'],['The contrast','Orion carries both: the young, furious blue one below, the old, swollen red one above'],['The Witch','Rigel\'s light illuminates the Witch Head Nebula, which shines by reflecting it']]},
    {t:'THE FAMILY', rows:[['System','Rigel is not alone: at least FOUR stars dance together'],['Rigel B','A tight blue pair orbiting the giant at some 2,200 AU'],['The future','When it explodes, it will shine brighter than the full Moon in the sky of Earth']]}
  ],
  facts: ['Rigel is ~120,000 times more luminous than the Sun: if it were where Sirius is, it would cast shadows at night.'],
  fict: 'In Star Trek, the planets of Rigel appear from the very first pilot of the original series.'
},
antaress: {
  kind: 'The red heart of the Scorpion',
  quick: [['TYPE','M1.5 Iab, supergiant'],['RADIUS','~680 R☉'],['MASS','~12 Suns'],['SURF. TEMP.','3,200 °C'],['DISTANCE','~550 ly'],['BRIGHTNESS','~75,000 Suns']],
  sections: [
    {t:'THE RIVAL OF MARS', rows:[['The name','Anti-Ares, the rival of Mars: so red that the Greeks set it to compete with the planet'],['The duel','Mars passes near it in the sky every two years, and you can compare the two with the naked eye'],['The heart','It is the heart of the Scorpion, set in the middle of the drawing']]},
    {t:'THE MONSTER', rows:[['Radius','~680 solar radii: in the Sun\'s place it would swallow Mars and come close to Jupiter'],['The surface','So thin and turbulent that telescopes see giant cells of gas rising and sinking'],['The end','It will explode as a supernova within the next few hundred thousand years']]},
    {t:'THE COMPANION', rows:[['Antares B','A hot blue star orbiting the giant at ~550 AU'],['The impossible color','Next to the orange glare, it looks GREEN in the telescope: one of the rare "green" stars of the sky, by contrast'],['The eclipse','It only shows well when the Moon hides the giant for a few seconds']]}
  ],
  facts: ['Antares is so large that, in the Sun\'s place, its surface would reach past the asteroid belt.'],
  fict: 'The name means RIVAL OF MARS: the ancients thought the star and the planet competed over which was redder.'
},
sgra: {
  kind: 'The center of our galaxy',
  quick: [['MASS','4.3 million Suns'],['RADIUS','~17 R☉ (horizon)'],['DISTANCE','26,000 ly'],['DIAMETER','~24 million km'],['PHOTO','EHT · 2022'],['NOBEL','2020']],
  sections: [
    {t:'STRUCTURE', rows:[['Mass','4.3 million suns squeezed into a point'],['The horizon','About 24 million km across, it would fit inside the orbit of Mercury'],['The glow','Surprisingly faint: it is on a diet, swallowing very little matter'],['Comparison','The black hole of M87, the other one photographed, is a thousand times more massive']]},
    {t:'HOW WE KNOW', rows:[['The stars','Decades following stars that orbit an invisible point at the center of the galaxy'],['S2','One of them passes at 3% of the speed of light at its closest point, and completes a lap in 16 years'],['The math','From their orbits, the central mass can only be a black hole'],['Nobel 2020','Reinhard Genzel and Andrea Ghez took the prize for that discovery'],['The photo','In 2022 the Event Horizon Telescope showed the ring of light around the shadow']]},
    {t:'RECORD', rows:[['Where','In the direction of Sagittarius, 26,000 light-years away, behind clouds of dust'],['Why we cannot see it','The dust of the galactic disk blocks visible light: only radio and infrared get through'],['The 2019 flare','It swallowed something and shone 75 times brighter for a few hours'],['Scale note','Symbolic scene: the S stars orbit at distances of light-hours']]}
  ],
  facts: ['Everything on this map that lies in the Milky Way, including you, is orbiting this point.', 'The Sun takes 230 million years to go once around it.', 'The 2022 photo does not show the black hole: it shows its shadow against the hot gas behind.', 'It is so "clean" that if it were feeding with appetite, the night sky of Earth would look different.'],
  fict: 'It is the final destination of half of the science fiction involving black holes, from Interstellar to Cowboy Bebop.'
},
s2estrela: {
  kind: 'The star that proved the black hole',
  quick: [['TYPE','B, ~14 Suns'],['RADIUS','~6 R☉'],['YEAR','16 years'],['SPEED','3% of light'],['CLOSEST','120 AU'],['DISCOVERED','1990s']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','16 Earth years to complete a lap'],['At periastron','It comes within 120 AU of the black hole, racing at 3% of the speed of light'],['The curve','Its orbit is so elliptical that it serves as a relativity laboratory'],['Position here','Symbolic: the real orbit is much more elongated']]},
    {t:'RECORD', rows:[['The role','It was by following this star, lap after lap, that what lies at the center was proven'],['2018','Its pass confirmed the redshift predicted by Einstein'],['2020','The orbit showed the Schwarzschild precession, another prediction of relativity confirmed'],['The feat','A generation of astronomers spent their careers measuring the motion of a point of light']]}
  ],
  facts: ['Astronomers followed a full lap of this star: sixteen years of patience.', 'At its closest point it travels at more than 7,000 kilometers per second.', 'It is the most direct proof that there is a black hole at the center of our galaxy.'],
  fict: 'It is the star that earned a Nobel, and almost nobody outside astronomy knows its name.'
},
s38estrela: {
  kind: 'The second witness of the black hole',
  quick: [['TYPE','K, old'],['YEAR','19 years'],['CLOSEST','~170 AU'],['DISCOVERED','2000s'],['ORBIT','nearly perpendicular to S2\'s'],['ROLE','checks the central mass']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','19 Earth years per lap'],['The plane','Nearly perpendicular to S2\'s: together, the two pin down the central mass'],['Position here','Symbolic: the real orbits are extremely tight ellipses']]},
    {t:'RECORD', rows:[['The role','With two stars in different planes, the 4.3 million solar masses have nowhere to hide'],['The difficulty','It is faint and the field is crowded: adaptive optics were needed to separate it']]}
  ],
  facts: ['It is the second best measured orbit around the black hole, after S2.'],
  fict: null
},
s62estrela: {
  desig: 'S0-62 · THE FASTEST',
  kind: 'The fastest star known',
  quick: [['TYPE','~6 Suns'],['YEAR','~10 years'],['CLOSEST','~16 AU'],['SPEED','~8% of light'],['ANNOUNCED','2020'],['STATUS','awaiting confirmation']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','Some 10 years per lap, the shortest known'],['At periastron','It comes within ~16 AU of the horizon, closer than Uranus is to the Sun'],['The speed','On the plunge, ~8 percent of the speed of light'],['Position here','Symbolic, like the whole scene']]},
    {t:'RECORD', rows:[['The announcement','2020, by the group that has followed the galactic center for decades'],['The caveat','Measuring in such a crowded field is hard: some of its data is still debated'],['If confirmed','It is the best relativity laboratory a star can offer']]}
  ],
  facts: ['At the deepest point of its plunge, it covers the Earth-Moon distance in about 16 seconds.'],
  fict: null
},
ngc6611: {
  kind: 'The stars that carve the Pillars',
  quick: [['TYPE','open cluster'],['RADIUS','~9 R☉ (the largest)'],['AGE','1 to 2 million years'],['STARS','~460'],['DISTANCE','6,500 ly'],['HIGHLIGHT','O5V giants']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','A nursery with hundreds of young stars, some 80 times more massive than the Sun'],['The age','One to two million years, newborns on cosmic scales'],['The tool','Their ultraviolet radiation evaporates the surrounding gas and carves the columns'],['The fate','The largest ones will explode as supernovae before they turn 10 million years old']]},
    {t:'RECORD', rows:[['Nebula','Messier 16, the Eagle Nebula, in the constellation Serpens'],['Distance','About 6,500 light-years'],['Scale note','This system is shown symbolically: the Pillars are light-years tall and do not orbit anything']]}
  ],
  facts: ['The light of these stars left when the last ice age was still underway on Earth.'],
  fict: null
},
pilares: {
  desig: 'M16 · STAR-FORMING REGION',
  kind: 'The most famous photograph of the universe',
  quick: [['HEIGHT','4 to 5 light-years'],['DISTANCE','6,500 ly'],['MATERIAL','hydrogen and dust'],['PHOTO','Hubble · 1995'],['REDONE','JWST · 2022'],['INSIDE','stars being born']],
  sections: [
    {t:'SCALE', rows:[['Height','About 4 to 5 light-years, the tallest pillar'],['In perspective','The distance from the Sun to Alpha Centauri would fit inside one of them'],['Comparison','The whole Solar System out to the Oort Cloud is a grain next to this'],['Position here','Symbolic: they do not orbit the star, they are immersed in the nebula']]},
    {t:'RECORD', rows:[['1995','Hubble photographs the columns and the image becomes the face of modern astronomy'],['What they are','Columns of cold gas and dust resisting the radiation of the neighboring young stars'],['Inside them','Dense globules where new stars are forming right now'],['2014','Hubble redid the photo in high definition, 20 years later'],['2022','James Webb pierced the dust in infrared and revealed the hidden stars'],['Already gone?','One hypothesis suggests a supernova has already destroyed them, and the news only arrives in a thousand years']]}
  ],
  facts: ['The 1995 image is probably the most reproduced astronomical photograph in history.', 'The name came from a sermon: the columns where creation happens.', 'If the supernova really erased them, we are still seeing ghosts of light for another thousand years.'],
  fict: 'It became a record cover, a bedroom poster and a recurring science fiction backdrop. Star Trek Voyager used the image, and it even appears on postage stamps.'
},
trapezio: {
  kind: 'The four stars that light up Orion',
  quick: [['TYPE','young cluster'],['RADIUS','~10 R☉ (θ¹C)'],['AGE','~300,000 years'],['STARS','4 main'],['DISTANCE','1,344 ly'],['BRIGHTNESS','200,000 Suns']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','Four giant stars so young that they are still wrapped in the gas that made them'],['θ¹ Orionis C','The brightest, 40 times the mass of the Sun, with an extremely violent stellar wind'],['The light','It is their radiation that makes the whole nebula glow'],['Age','Three hundred thousand years, a blink: the first humans already walked the Earth']]},
    {t:'RECORD', rows:[['Where','In the middle of Orion\'s sword, visible to the naked eye as a fuzzy patch'],['Neighborhood','About 3,000 stars being born in the same cloud'],['Scale note','The scene here is symbolic: the nebula is 24 light-years across']]}
  ],
  facts: ['If θ¹ Orionis C were where the Sun is, the Earth would be sterilized in minutes.'],
  fict: null
},
nebulosaorion: {
  kind: 'The nebula you can see with the naked eye',
  quick: [['DISTANCE','1,344 ly'],['WIDTH','24 light-years'],['MASS','2,000 Suns'],['STARS','~3,000 being born'],['NAKED EYE','yes ✓'],['CATALOG','M42']],
  sections: [
    {t:'SCALE', rows:[['Width','24 light-years, five times the distance to Alpha Centauri'],['Distance','1,344 light-years, the nearest star-forming region'],['Mass','Enough gas to make 2,000 suns'],['Position here','Symbolic: the nebula surrounds the cluster, it does not orbit anything']]},
    {t:'RECORD', rows:[['Naked eye','The fuzzy patch in the middle of Orion\'s sword. You have seen it without knowing.'],['1610','Peiresc makes the first telescopic record'],['Proplyds','Hubble caught hundreds of protoplanetary disks: solar systems under construction'],['JWST (2023)','Found complex carbon molecules and pairs of free-floating planets, the JuMBOs'],['The future','In a few million years the radiation will scatter it all, leaving a bare cluster']]}
  ],
  facts: ['It is the nearest place where you can watch stars and planets being born right now.', 'It is in everyone\'s sky: point at Orion\'s belt and go down a little.', 'Hubble showed that most of the young stars there have a disk of dust, that is, planets under construction.'],
  fict: 'A must-see in every documentary and on astronomy book covers. In Blade Runner, Roy Batty says he saw attack ships on fire "off the shoulder of Orion".'
},
higia: {
  kind: 'The fourth largest rock of the belt, round like a dwarf planet',
  quick: [['DIAMETER','434 km'],['DAY','13.8 h'],['YEAR','5.6 years'],['DISCOVERED','1849'],['SHAPE','nearly spherical'],['TYPE','C · dark, carbon-rich']],
  sections: [
    {t:'THE ROUND ONE', rows:[['What it is','The fourth largest rock of the belt, after Ceres, Vesta and Pallas: 434 km, as dark as coal'],['2019','The VLT of ESO photographed it in detail: it is almost a sphere, which led astronomers to propose it as a dwarf planet, like Ceres'],['The origin','It probably shattered and came back together 2 billion years ago, in an impact that left it round'],['The family','It leads a family of more than 7,000 asteroids, the shards of the same impact']]},
    {t:'RECORD', rows:[['Discovered','April 12, 1849, by Annibale de Gasparis, in Naples'],['The name','Hygieia, the Greek goddess of health, daughter of Asclepius'],['Here on the map','JPL elements at the epoch of June 9, 2026: the ellipse from 2.81 to 3.49 AU, in the outer belt']]}
  ],
  facts: ['It is the fourth largest rock of the belt and almost a sphere: it may be the smallest dwarf planet of the Solar System.', 'It leads a family of 7,000 asteroids, the shards of an impact 2 billion years ago.'],
  fict: null
},
interamnia: {
  kind: 'The fifth largest, the most massive after the big four',
  quick: [['DIAMETER','332 km'],['DAY','8.7 h'],['YEAR','5.3 years'],['DISCOVERED','1910'],['INCLINATION','17°'],['ALBEDO','0.07 · very dark']],
  sections: [
    {t:'THE DARK ONE', rows:[['What it is','The fifth largest rock of the belt, 332 km, and the most massive after Ceres, Vesta, Pallas and Hygiea'],['Why so little known','It reflects only 7 percent of the light and has never had a visitor: not Dawn, not any other probe'],['The orbit','Inclined 17 degrees, one of the largest bodies out of the plane of the belt'],['The shape','In 2020 the VLT showed an ellipsoid nearly in equilibrium, like Hygiea: maybe another dwarf planet candidate']]},
    {t:'RECORD', rows:[['Discovered','October 2, 1910, by Vincenzo Cerulli, in Teramo, Italy'],['The name','Interamnia, the Latin name of Teramo, the city of the observatory'],['Here on the map','JPL elements at the epoch of June 9, 2026: the ellipse from 2.58 to 3.53 AU, inclined 17 degrees']]}
  ],
  facts: ['It is the fifth largest rock of the belt and one of the darkest: it reflects only 7 percent of the light.', 'No probe has passed by it, and the orbit inclined 17 degrees takes it out of the plane of the others.'],
  fict: null
},
faetonte: {
  kind: 'The asteroid that acts like a comet, father of the Geminids',
  quick: [['DIAMETER','5.8 km'],['DAY','3.6 h'],['YEAR','524 d'],['PERIHELION','0.14 AU'],['DISCOVERED','1983'],['SHOWER','Geminids · DEC 14']],
  sections: [
    {t:'THE ROCK COMET', rows:[['The puzzle','It feeds the strongest meteor shower of the year, but it has no ice: it is rock, and comets are made of ice'],['The perihelion','It passes 0.14 AU from the Sun, closer than Mercury: the surface reaches 750 °C'],['The tail','Near the Sun it sheds a short tail, probably of sodium boiling out of the rock, not of ice'],['The color','Bluish, rare among asteroids: maybe rock baked by the extreme heat']]},
    {t:'THE GEMINIDS', rows:[['The link','In 1983, right after the discovery, Fred Whipple noticed that the orbit was that of the December shower'],['The shower','Up to 120 meteors per hour at the peak, December 14, the richest of the year'],['The mystery','The amount of dust in the shower is far larger than what it sheds today: an ancient breakup is the hypothesis'],['The first','It was the first asteroid linked to a meteor shower: until then only comets did that']]},
    {t:'RECORD', rows:[['1983','Discovered by the IRAS infrared satellite, the first asteroid found by a satellite'],['The name','Phaethon, the son of Helios who took the chariot of the Sun and nearly burned the Earth: fitting for something that passes so close'],['2017','It passed 10 million km from the Earth, and the Arecibo radar measured the 5.8 km'],['DESTINY+','The Japanese probe is to fly by it late in the decade to see the dust up close'],['Here on the map','JPL orbital elements at the epoch of June 9, 2026: the ellipse from 0.14 to 2.40 AU crosses the orbit of the Earth']]}
  ],
  facts: ['It is the father of the Geminids, the richest meteor shower of the year, and it is not a comet: it is a 5.8 km rock.', 'It gets within 0.14 AU of the Sun, closer than Mercury, and the surface passes 700 degrees.', 'It was the first asteroid discovered by a satellite, IRAS, in 1983.'],
  fict: 'The name comes from the myth of Phaethon, who lost control of the chariot of the Sun and set the Earth on fire: Zeus struck him down with a thunderbolt.'
},
apophis: {
  kind: 'The close flyby of 2029',
  quick: [['DIAMETER','~340 m'],['DAY','30.6 h'],['YEAR','324 d'],['DISCOVERED','2004'],['THE FLYBY','APR 13, 2029 · 32,000 km'],['RISK','zero for 100 years']],
  sections: [
    {t:'APRIL 13, 2029', rows:[['The flyby','At 21:46 UTC it passes 32,000 km above the surface of the Earth: closer than the TV satellites, a tenth of the distance to the Moon'],['Naked eye','A point of magnitude 3 crossing the sky of Europe and Africa in a few hours, visible without a telescope: never has an asteroid this size passed so close with advance notice'],['What the Earth does to it','The Earth\'s tide will shake it, change its spin and maybe rearrange the rocks on its surface: a natural experiment, live'],['Afterwards','The flyby changes its orbit: it leaves the Aten class and becomes an Apollo, and the risk stays at zero for at least a century']]},
    {t:'THE VISITS', rows:[['OSIRIS-APEX','The same probe that brought the Bennu sample arrives weeks after the flyby and will orbit it for 18 months, watching what the Earth did'],['Ramses','The European mission planned to arrive BEFORE, in February 2029, and follow the flyby up close'],['The laboratory','An asteroid passing at that distance is a once-in-thousands-of-years event: science will not waste it']]},
    {t:'RECORD', rows:[['2004','Discovered in June at Kitt Peak; in December the chance of impact in 2029 reached 2.7 percent, the highest ever calculated until then (2024 YR4 would go past it in 2025)'],['The alarm','It was the only object ever to reach level 4 on the Torino scale; old photos knocked the 2029 risk down within days'],['2021','The Goldstone radar refined the orbit and ruled out impacts for at least a hundred years'],['The name','Apophis, the serpent of chaos in Egyptian mythology, who tries to swallow the Sun every night']]}
  ],
  facts: ['On April 13, 2029 it passes 32,000 km from the Earth, closer than the geostationary satellites, and it can be seen with the naked eye.', 'In 2004 it reached a 2.7 percent chance of impact, the biggest alarm until 2024 YR4, in 2025; today the risk is zero for a century.', 'OSIRIS-APEX, the probe that brought the Bennu sample, will orbit it right after the flyby to see what the Earth\'s tide did to it.'],
  fict: 'The discoverers were fans of Stargate SG-1, and named the rock after the show\'s villain, who in turn comes from the Egyptian serpent of chaos.'
},
/* r332 · o 2024 YR4 */
yr4: {"kind":"The scare of 2025 and the close shave past the Moon in 2032","quick":[["DIAMETER","~60 m"],["DAY","~20 min"],["YEAR","4.0 years"],["DISCOVERED","2024"],["THE FLYBY","DEC 22, 2032 · 21,000 km from the Moon"],["RISK","ruled out, Earth and Moon"]],"sections":[{"t":"THE SCARE OF 2025","rows":[["The discovery","December 27, 2024, by the ATLAS telescope at Río Hurtado, Chile, two days after it passed 829,000 km from the Earth"],["The numbers","Within weeks the chance of hitting the Earth on December 22, 2032 climbed to 3.1 percent, on February 18, 2025: the highest ever calculated for an asteroid this size, above the 2.7 percent of Apophis in 2004"],["The alert","It reached level 3 on the Torino scale and triggered, for the first time, the international planetary defense protocols"],["The corridor","The risk strip ran from the Pacific to southern Asia, across northern South America, the Atlantic and Africa"],["The relief","A week after the peak, with more nights of observation, the chance fell to nearly zero: the Earth was out"]]},{"t":"THE MOON IN THE CROSSHAIRS","rows":[["What was left","With the Earth out, the uncertainty came to cover the Moon: the chance of a lunar impact rose to 1.7, then 3.8 and, in June 2025, 4.3 percent"],["Webb","Only the James Webb could see it that far away: it measured the size in the infrared (53 to 67 m) and, on February 18 and 26, 2026, the position that was missing"],["The verdict","March 2026: the impact on the Moon is ruled out. It passes 21,200 km above the lunar surface"],["If it had hit","It would have dug a crater about a kilometer wide, with a flash visible from Earth, and some of the debris could have reached the satellites"]]},{"t":"DECEMBER 22, 2032","rows":[["Past the Earth","At 08:21 UTC, 278,000 km from the center of the Earth: inside the orbit of the Moon, at 13 km per second"],["Past the Moon","At 14:56 UTC, 22,937 km from the center of the Moon, on the far side: the Moon will be near apogee, 404,000 km from us"],["The orbit afterwards","The flyby shortens its year from 4.01 to 3.80 years"],["The margin","The JPL solution of July 2026 has an uncertainty of about 2,300 km either way in the distance to the Moon: none of the cases touches it"]]},{"t":"RECORD","rows":[["The size","About 60 m, a 20-story building: the size of the Tunguska body, which flattened 2,000 km² of forest in Siberia in 1908"],["The energy","On Earth it would release close to 8 megatons: the destruction of a city, not of a planet"],["The spin","One turn roughly every 20 minutes"],["The laps","A 4-year orbit, from 0.86 to 4.2 AU: it comes back to the neighborhood of the Earth in December 2028, at 8 million km, and in 2032"],["Here on the map","The integrated trajectory from JPL Horizons around 2032, tied to the drawn Earth and Moon; outside it, the orbital elements of June 2032 and, after the flyby, those of June 2033"]]}],"facts":["In February 2025 it reached a 3.1 percent chance of hitting the Earth in 2032, the biggest alarm ever recorded for an asteroid this size.","With the Earth ruled out, the Moon was left: a 4.3 percent chance of impact, until the James Webb telescope settled it in 2026.","On December 22, 2032 it passes 21,200 km above the surface of the Moon, eighteen times closer than the Moon is to the Earth."],"fict":"The newspapers called it the city killer. Astronomers preferred another record: it was the first time the asteroid warning system worked from start to finish, in public, with the numbers changing night by night."},
/* ---- fase 3, parte 2 (r245): os exoticos (Vega, Fomalhaut, Barnard, Cygnus X-1, Kepler-16, o pulsar e os exoplanetas famosos) ---- */
vegastar: {
  kind: 'The standard star of the sky',
  quick: [['TYPE','A0V'],['MASS','2.1 Sun'],['RADIUS','2.4 to 2.7 R☉'],['SURF. TEMP.','9,300 °C'],['DISTANCE','25 ly'],['DAY','17 h (!)']],
  sections: [
    {t:'STRUCTURE', rows:[['Rotation','It spins in 17 hours; the Sun, much smaller, takes 25 days'],['Shape','Flattened by the spin: 2.73 solar radii at the equator and 2.42 at the poles, a 13% difference'],['Seen from here','We look almost straight down at its pole'],['Brightness','40 × the luminosity of the Sun']]},
    {t:'RECORD', rows:[['The ruler','For decades it was the definition of magnitude 0, the brightness standard of the sky'],['1850','The first star ever photographed (daguerreotype, Harvard)'],['North Star','It was the north in 12,000 BC and will be again around 13,700 AD'],['Vega b?','A planet candidate (2021) remains unconfirmed: it is there in the orbit']]}
  ],
  facts: ['In 1983, IRAS discovered here the first dust disk outside the Solar System.', 'The first star to be photographed and the first to have its spectrum recorded.'],
  fict: 'Contact (Carl Sagan): the alien signal comes from Vega, and Ellie travels there. · In the Japanese Tanabata, Vega is the weaver Orihime, separated from the herder Altair by the river of the Milky Way.'
},
vegab: {
  desig: 'CANDIDATE · UNCONFIRMED',
  kind: 'The planet that may exist',
  quick: [['STATUS','candidate (2021)'],['MASS','~20 M⊕ (if real)'],['RADIUS','~4 R⊕ (est.)'],['YEAR','2.43 d'],['TEMP','~2,700 °C'],['METHOD','radial velocity']],
  sections: [
    {t:'RECORD', rows:[['The signal','A 2.43-day wobble in the light of Vega, in ten years of measurements (Whipple Observatory, 2021)'],['The place','At 0.046 AU: eight times closer to the star than Mercury is to the Sun'],['If it is real','A grazing "hot Neptune", with rock evaporating at ~2,700 °C'],['The difficulty','Vega spins so fast that the star itself mimics planet signals'],['Verdict','Candidate. The jury (and James Webb) is still out']]}
  ],
  facts: ['If confirmed, it will be one of the hottest planets ever seen, around the star of Contact.'],
  fict: 'The "maybe-planet" of the most famous star in science fiction.'
},
vegadisk: {
  kind: 'The first ring of dust seen beyond the Sun',
  quick: [['EXTENT','80 to 170 AU'],['DISCOVERED','1983 · IRAS'],['MATERIAL','dust and planetesimals'],['TEMP','−190 °C'],['NICKNAME','the "Vega phenomenon"'],['PORTRAIT','JWST · 2024']],
  sections: [
    {t:'RECORD', rows:[['1983','The IRAS satellite noticed too much heat coming from Vega: warm dust, the 1st debris disk of another star'],['What it is','A belt of rubble like our Kuiper belt, seen face-on'],['JWST (2024)','Photographed the disk: smooth and round, with a single shallow gap at 60 AU. A Saturn-sized planet beyond 10 AU would have left a mark'],['Further in','Warm dust continues to within 3 to 5 AU of the star, and a faint halo reaches 250 AU'],['Legacy','The "Vega phenomenon" became the classic method for catching systems in formation']]}
  ],
  facts: ['It was the first evidence that other stars also build planetary systems.'],
  fict: null
},
fomalhautA: {
  kind: 'The Eye of Sauron',
  quick: [['TYPE','A3V'],['RADIUS','1.84 R☉'],['MASS','1.9 Sun'],['BRIGHTNESS','16 × the Sun'],['SURF. TEMP.','8,300 °C'],['DISTANCE','25 ly']],
  sections: [
    {t:'STRUCTURE', rows:[['Type','A young white star, almost twice the mass of the Sun'],['Age','440 million years, a baby next to the Sun\'s 4.6 billion'],['Companions','It has two, 0.9 and 2.5 light-years away, the most spread-out triple system known']]},
    {t:'RECORD', rows:[['The photo','2008: the image of the ring with a bright dot went around the world as "the Eye of Sauron"'],['The ring','A sharp, eccentric belt of dust, with its inner edge swept by something'],['JWST (2023)','Revealed not one but THREE nested rings, plus a cloud nicknamed "the great dust cloud"'],['Constellation','Piscis Austrinus, the brightest star of the southern spring sky']]}
  ],
  facts: ['The image of the dust ring with the blinded star at the center is one of the most famous photos of modern astronomy.', 'The inner edge of the ring is too sharp to be natural: something with gravity is sweeping that space.'],
  fict: 'The nickname stuck so well that NASA used "Eye of Sauron" in its own press release. Lord of the Rings, literally.'
},
fomalhautb: {
  kind: 'The planet that became a cloud of dust',
  quick: [['STATUS','probably does not exist'],['ANNOUNCED','2008 · Hubble'],['VANISHED','2020'],['ORBIT','~1,700 years'],['HYPOTHESIS','asteroid collision'],['NAME','Dagon']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Orbit','Very eccentric, crossing the dust ring'],['Year','~1,700 Earth years'],['Its course','Escaping the star: 123 AU in 2004 and 130 in 2013, the last time it was seen'],['Position here','On the scenic map, symbolic; on the 1:1 scale, where it was in May 2013']]},
    {t:'RECORD', rows:[['2008','Hubble announced the FIRST photo of an exoplanet in visible light. World headlines.'],['The nuisance','It shone too much for a planet and did not show up in infrared, where planets shine'],['2020','Reanalysis: the dot kept growing and fading until it disappeared'],['The verdict','It was not a planet, it was the debris cloud of two ~200 km rocks that collided around 2004'],['The name','It was even named Dagon by the IAU before it evaporated']]}
  ],
  facts: ['We photographed the moment right after a collision between asteroids 25 light-years away. Odds of catching that: nearly zero.', 'It was the first exoplanet photographed in visible light, and also the first to be un-photographed.'],
  fict: 'Dagon is Lovecraft\'s sea deity. A cosmic-horror name for a planet that dissolved into dust.'
},
fomdisk: {
  kind: 'The Eye of Sauron up close',
  quick: [['RADIUS','~140 AU'],['WIDTH','~14 AU'],['RINGS','3 nested'],['EDGE','too sharp'],['DISCOVERED','1998 · sub-mm'],['PORTRAIT','JWST · 2023']],
  sections: [
    {t:'RECORD', rows:[['The shape','An eccentric ring, offset from the center, as if something were pulling it'],['The edge','So sharp that it demands a gravitational "shepherd" sweeping the inside'],['JWST (2023)','Found a tilted belt between 83 and 104 AU, a disk starting about 10 AU from the star and a great dust cloud inside the ring'],['What it means','A planetary system under construction, with collisions happening now']]}
  ],
  facts: ['The 2008 photo of this ring, with the star masked at the center, is one of the most reproduced images in astronomy.'],
  fict: null
},
barnardstar: {
  kind: 'The runaway star',
  quick: [['TYPE','M4V red dwarf'],['RADIUS','0.19 R☉'],['MASS','0.16 Sun'],['DISTANCE','5.96 ly'],['AGE','~10 billion years'],['PLANETS','4 confirmed']],
  sections: [
    {t:'STRUCTURE', rows:[['Type','A small, cool red dwarf, 0.4% of the light of the Sun'],['Age','About 10 billion years, more than twice the Sun'],['Lifetime','It will shine for more than a trillion years'],['Temper','Old and quiet, but it still lets out occasional flares']]},
    {t:'RECORD', rows:[['The race','It crosses the sky at 10.4 arcseconds per year, the largest proper motion known'],['In perspective','It covers the diameter of the full Moon every 180 years'],['Neighborhood','The 4th nearest star, behind only the Alpha Centauri trio'],['Approaching','It is coming our way: in 11,800 AD it will be 3.75 light-years away, closer than Proxima'],['The soap opera','Van de Kamp spent decades swearing he had found planets here; it was a telescope defect'],['The redemption','2024: the VLT confirmed Barnard b. In 2025, three more siblings']]}
  ],
  facts: ['It is the nearest single star to the Sun and still invisible to the naked eye.', 'After a century of false alarms, the star finally delivered real planets.'],
  fict: 'Project Daedalus (1978): the British Interplanetary Society designed a nuclear probe to get here in 50 years. It is also a recurring destination in fiction, from Alan Dean Foster to Anderson\'s Barnard\'s Star.'
},
barnardb: {
  kind: 'A world of molten rock',
  quick: [['MASS','0.37 M⊕'],['RADIUS','~0.75 R⊕ (est.)'],['YEAR','3.15 d'],['TEMP','~125 °C'],['DISCOVERED','2024 · VLT'],['ZONE','too hot']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Distance from the star','0.023 AU'],['Year','3.15 days'],['Rotation','Probably synchronous'],['Zone','Twenty times closer than the habitable zone']]},
    {t:'RECORD', rows:[['2024','Confirmed by the ESPRESSO instrument, at the VLT in Chile'],['The feat','Detecting a wobble of 0.9 meters per second, the pace of a tortoise 6 light-years away'],['The company','In 2025 came c, d and e, all smaller than the Earth'],['Why it matters','It closes a century of ghosts: Barnard\'s Star HAS planets']]}
  ],
  facts: ['The most famous star of the false alarms now has four confirmed planets.', 'All of them fit inside an orbit smaller than Mercury\'s.'],
  fict: 'After 60 years of imaginary planets here, the real one showed up.'
},
cygx1: {
  desig: 'STELLAR BLACK HOLE',
  kind: 'The first black hole humanity accepted',
  quick: [['MASS','21 Suns'],['RADIUS','~0.09 R☉ (horizon)'],['DISTANCE','7,200 ly'],['DISCOVERED','1964'],['COMPANION','blue supergiant'],['SPIN','~95% of the limit']],
  sections: [
    {t:'STRUCTURE', rows:[['Mass','21 times the Sun\'s, in an object some 60 km across'],['The pair','It orbits a 40-solar-mass blue supergiant every 5.6 days'],['The disk','It tears matter from the companion, and the falling gas heats to millions of degrees'],['The spin','It rotates at almost the theoretical limit: more than 800 turns per second']]},
    {t:'THE BET', rows:[['1964','Detected as one of the strongest X-ray sources in the sky'],['1974','Stephen Hawking bets Kip Thorne that it is NOT a black hole'],['Why bet against','Hawking said it was an insurance policy: if he was wrong about black holes, at least he would win the bet'],['1990','Hawking concedes and pays: a magazine subscription for Thorne'],['The detail','The magazine was Penthouse, to the annoyance of Thorne\'s wife']]},
    {t:'RECORD', rows:[['The importance','It was the first object widely accepted as a black hole, and it opened the way for all the rest'],['2021','New measurements raised its mass from 15 to 21 suns'],['The future','The companion will also collapse, and the pair may become a source of gravitational waves']]}
  ],
  facts: ['It was the first black hole science truly accepted, and Hawking bet against it for sixteen years.', 'It spins so fast that it drags space itself around, almost at the limit physics allows.', 'It sits in the constellation Cygnus and is one of the brightest X-ray sources in our sky.'],
  fict: 'The band Rush wrote two songs about it, Cygnus X-1 Book I and II, and the name became synonymous with black hole in pop culture.'
},
hde226868: {
  kind: 'The star being devoured',
  quick: [['TYPE','O9.7 Iab'],['RADIUS','~22 R☉'],['MASS','40 Suns'],['SURF. TEMP.','31,000 °C'],['ORBIT','5.6 d'],['FATE','supernova']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','5.6 days around the black hole'],['Distance from the star','About 0.2 AU, half the distance from Mercury to the Sun'],['What happens','Its stellar wind is sucked in and forms the disk that shines in X-rays']]},
    {t:'RECORD', rows:[['The clue','It was its wobble that gave away the invisible mass next to it'],['The fate','It will itself explode as a supernova in a few million years'],['Afterwards','The system may become a pair of spiraling black holes, the kind LIGO detects']]}
  ],
  facts: ['It continuously loses mass to its invisible neighbor, and that falling matter is what we see in X-rays.', 'Without it nobody would have found the black hole: its motion gave the ghost away.'],
  fict: null
},
k16a: {
  kind: 'Half of the double sunset',
  quick: [['TYPE','K5V'],['RADIUS','0.65 R☉'],['MASS','0.69 Sun'],['PAIR','Kepler-16 B (M4V)'],['DANCE','41 days'],['DISTANCE','245 ly']],
  sections: [
    {t:'RECORD', rows:[['The pair','A and B orbit their common center every 41 days'],['The prize','A planet that circles BOTH, Kepler-16b'],['Discovered','2011, Kepler telescope']]}
  ],
  facts: ['The two stars eclipse each other as seen from Earth, and that is how Kepler found the planet that orbits both.'],
  fict: 'Star Wars: the system that made NASA draw Tatooine in an official release.'
},
k16b_star: {
  kind: 'The second light of the evening',
  quick: [['TYPE','M4V'],['RADIUS','0.23 R☉'],['MASS','0.20 Sun'],['ORBIT','41 d'],['COLOR','reddish orange'],['ROLE','the 2nd sun of Tatooine']],
  sections: [
    {t:'RECORD', rows:[['Dance','A and B circle their common center every 41 days'],['Seen from the planet','Two disks of different sizes and colors in the same sky'],['Eclipses','The two eclipse each other; that is how Kepler caught it all']]}
  ],
  facts: ['Red dwarfs like this one live for trillions of years.'],
  fict: null
},
kepler16b: {
  desig: 'CIRCUMBINARY · “TATOOINE”',
  kind: 'The planet of the two suns',
  quick: [['RADIUS','0.75 R♃'],['YEAR','229 d'],['ORBITS','both stars'],['TEMP','−73 °C'],['TYPE','gaseous (a cold Saturn)'],['DISCOVERED','2011']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','229 days around the PAIR of stars'],['Stability','It proved that circumbinary orbits work'],['Sky','Two sunsets a day, in different colors']]},
    {t:'RECORD', rows:[['Discovered','2011, the 1st confirmed circumbinary planet'],['The paper','Signed even by John Knoll, of Industrial Light & Magic'],['Nature','A cold giant like Saturn; a real Tatooine would be a moon of it'],['After it','Kepler found a whole family of "Tatooines"']]}
  ],
  facts: ['The scene of Luke watching the two suns exists; only the rocky moon to watch it from is missing.', 'NASA announced it with official artwork of a double sunset.'],
  fict: 'Star Wars, obviously: NASA\'s release cited Tatooine in the title.'
},
lich: {
  kind: 'Lighthouse of the dead',
  quick: [['TYPE','millisecond pulsar'],['ROTATION','161 × per second'],['RADIUS','~10 km'],['MASS','1.4 Sun'],['DISTANCE','2,300 ly'],['PLANETS','3']],
  sections: [
    {t:'RECORD', rows:[['What it is','A neutron star: a city\'s worth of space holding a solar mass, spinning 161 times per second'],['The clock','The pulses are so precise that tiny planets show up in the delay'],['1992','Wolszczan & Frail: the FIRST confirmed exoplanets, before any around a normal star'],['Name','Lich: the undead who commands other dead']]}
  ],
  facts: ['The gravity at the surface is 200 billion times that of Earth.'],
  fict: 'The IAU embraced the theme: the whole system is named after the undead of folklore and role-playing games.'
},
draugr: {
  kind: 'The smallest known exoplanet',
  quick: [['MASS','0.02 M⊕ (2 Moons!)'],['YEAR','25 d'],['RADIATION','lethal'],['DISCOVERED','1994'],['NAME','Norse zombie'],['RADIUS','~0.3 R⊕ (est.)']],
  sections: [
    {t:'RECORD', rows:[['Record','The smallest known exoplanet, the mass of two Moons'],['Environment','Bathed in the pulsar\'s radiation, forever'],['Name','Draugr: the dead who guards treasures in the Norse sagas']]}
  ],
  facts: ['Probably formed AFTER the supernova: planets 2.0, from the wreckage.'],
  fict: null
},
poltergeist: {
  kind: 'Noisy ghost',
  quick: [['MASS','4.3 M⊕'],['YEAR','66 d'],['PAIR','resonance with Phobetor'],['DISCOVERED','1992'],['RADIUS','~1.5 R⊕ (est.)'],['STATUS','1st in history']],
  sections: [
    {t:'RECORD', rows:[['History','One of the first two exoplanets ever confirmed (1992)'],['The dance','A 3:2 resonance with Phobetor gave the discovery away'],['Sky','Permanent auroras of radiation, if there is an atmosphere']]}
  ],
  facts: ['Finding planets around a pulsar was so unexpected that many doubted it.'],
  fict: null
},
phobetor: {
  kind: 'The nightmare',
  quick: [['MASS','3.9 M⊕'],['YEAR','98 d'],['DISCOVERED','1992'],['NAME','god of nightmares'],['RADIUS','~1.4 R⊕ (est.)'],['CLIMATE','eternal radiation']],
  sections: [
    {t:'RECORD', rows:[['Christening','Phobetor, the Greek god who makes nightmares'],['Pair','Discovered together with Poltergeist in 1992'],['Importance','It proved that planets form even in the worst places in the universe']]}
  ],
  facts: ['If planets are born here, they are born anywhere: that was the lesson of 1992.'],
  fict: null
},
wasp12s: {
  kind: 'The devourer',
  quick: [['TYPE','F (yellow-white)'],['RADIUS','1.66 R☉'],['SURF. TEMP.','6,000 °C'],['PLANETS','1'],['DISTANCE','~1,400 ly'],['MEAL','in progress']],
  sections: [
    {t:'RECORD', rows:[['Crime scene','The planet orbits so close that the star tears its atmosphere away'],['Proof','The transit comes earlier every year: the orbit is shrinking']]}
  ],
  facts: ['Astronomers measured the death spiral: ~3 million years left.'],
  fict: null
},
wasp12b: {
  desig: 'HOT JUPITER · DOOMED',
  kind: 'The planet spiraling to its death',
  quick: [['RADIUS','1.9 R♃ (puffed up)'],['YEAR','1.09 d'],['TEMP','2,200 °C'],['ALBEDO','darker than asphalt'],['SHAPE','egg (tides)'],['LEFT','~3 million years']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','1.09 days, grazing the photosphere'],['Decay','The orbit shrinks ~29 ms per year, measured!'],['Shape','Stretched into an egg by the star\'s tide']]},
    {t:'RECORD', rows:[['The banquet','The star sucks its atmosphere through a funnel of gas'],['Darkness','It absorbs 94% of the light, one of the blackest planets known'],['The end','The final plunge in ~3 million years, a cosmic blink']]}
  ],
  facts: ['It is so dark that, without the glow of its heat, it would be almost invisible.', 'Its "death spiral" was the first ever confirmed by clock.'],
  fict: 'Every list of "hell planets" opens with it.'
},
cnc55a: {
  kind: 'Host of five worlds',
  quick: [['TYPE','G8V'],['RADIUS','0.94 R☉'],['SURF. TEMP.','5,100 °C'],['PLANETS','5'],['DISTANCE','41 ly'],['COMPANION','distant red dwarf']],
  sections: [
    {t:'RECORD', rows:[['Name','Named Copernicus in 2015 (IAU)'],['The system','5 planets, from super-Earth to giants'],['Visible','To the naked eye, in the constellation Cancer']]}
  ],
  facts: ['We model here the most famous planet; the other 4 remain in the real catalog.'],
  fict: null
},
cnc55e: {
  kind: 'The "diamond planet"',
  quick: [['RADIUS','1.88 R⊕'],['MASS','8 M⊕'],['YEAR','17.7 HOURS'],['DAY TEMP.','~2,400 °C'],['SURFACE','ocean of lava'],['DISCOVERED','2004']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','17.7 hours, a "year" fits in a work shift'],['Distance from the star','0.015 AU, 65 × closer than the Earth to the Sun'],['Rotation','Synchronous: a hemisphere of eternal lava']]},
    {t:'RECORD', rows:[['The diamond hypothesis','2012: if it is rich in carbon, the interior may be diamond; still debated'],['JWST','2024: signs of a CO/CO₂ atmosphere over the magma'],['Official name','Janssen, the maker of the first telescopes']]}
  ],
  facts: ['The dayside is an ocean of lava; the nightside, "cool" rock at 1,100 °C.', 'If the diamond hypothesis holds, it is the most expensive jewel in the catalog.'],
  fict: '"The diamond planet" made headlines around the world, and became a Doctor Who episode by association (Midnight is another one, but every fan remembers).'
},
hd189a: {
  kind: 'Active orange dwarf',
  quick: [['TYPE','K1-K2V'],['RADIUS','0.76 R☉'],['SURF. TEMP.','4,700 °C'],['PLANETS','1 conf.'],['DISTANCE','64.5 ly'],['ACTIVITY','strong flares']],
  sections: [
    {t:'RECORD', rows:[['Where','The constellation Vulpecula, the little fox'],['Temper','Active, it bombards the planet with X-rays'],['Fame','It hosts one of the most studied exoplanets in history']]}
  ],
  facts: ['In the sky, it sits next to the Dumbbell Nebula (M27).'],
  fict: null
},
hd189b: {
  desig: 'HOT JUPITER · COBALT BLUE',
  kind: 'Where it rains glass sideways',
  quick: [['RADIUS','1.13 R♃ (~80,000 km)'],['YEAR','2.2 d'],['TEMP','~930 °C'],['WINDS','8,700 km/h'],['COLOR','cobalt blue (measured!)'],['DISCOVERED','2005']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','2.2 days, practically grazing the star'],['Rotation','Synchronous'],['Transit','It passes in front of the star every lap, which is why we know so much']]},
    {t:'RECORD', rows:[['The color','Hubble measured the albedo in 2013: deep blue, but it is not an ocean'],['The blue','Silicate clouds, vaporized sand'],['The weather','With 8,700 km/h winds, the glass "rain" falls sideways'],['X-ray','It was the 1st exoplanet detected in X-rays (Chandra)']]}
  ],
  facts: ['The local forecast: 930 °C, winds at 7 times the speed of sound, sideways glass.', 'The blue of the Earth comes from the ocean; its blue, from molten sand flying.'],
  fict: 'A staple of the "worst planets to visit" lists, the beautiful and lethal blue of the 2013 headlines.'
},
toi700s: {
  kind: 'The well-behaved red dwarf',
  quick: [['TYPE','M2V'],['RADIUS','0.42 R☉'],['SURF. TEMP.','3,200 °C'],['PLANETS','4'],['DISTANCE','101 ly'],['FLARES','rare (!)']],
  sections: [
    {t:'RECORD', rows:[['The difference','Red dwarfs usually fry planets with flares; this one is calm'],['The family','4 planets, with d and e in the habitable zone'],['Constellation','Dorado, in the southern sky']]}
  ],
  facts: ['Stars like this will live for trillions of years, plenty of time for life to try.'],
  fict: null
},
toi700d: {
  kind: 'Earth-sized, in the right zone',
  quick: [['RADIUS','1.07 R⊕'],['YEAR','37.4 d'],['INSOLATION','86% of Earth'],['ZONE','habitable'],['DISCOVERED','2020 · TESS'],['WATER','possible']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','37.4 days'],['Rotation','Probably synchronous, eternal twilight at the terminator'],['Light','86% of what the Earth receives']]},
    {t:'RECORD', rows:[['Milestone','TESS\'s 1st Earth-sized planet in a habitable zone (2020)'],['Confirmation','Spitzer validated it, a grand farewell for the telescope'],['The sibling','TOI-700 e (2023), also in the zone']]}
  ],
  facts: ['With a calm star, it is one of the best targets to look for an atmosphere.'],
  fict: 'A star of NASA climate simulations: it has already "rained" in models of it.'
},
gl581s: {
  kind: 'The dwarf of the soap opera',
  quick: [['TYPE','M3V'],['RADIUS','0.30 R☉'],['SURF. TEMP.','3,200 °C'],['PLANETS','3 conf.'],['DISTANCE','20 ly'],['FAME','the ghost 581g']],
  sections: [
    {t:'RECORD', rows:[['The saga','581g "Zarmina" (2010): announced, celebrated... and undone by reanalysis'],['The line','"Chance of life: 100%", Steven Vogt, about a planet that may not exist'],['Confirmed','581e, b and c still stand'],['Cosmic mail','501 messages from Earth (2008) arrive in 2029']]}
  ],
  facts: ['The 581g case became a lesson: a signal of stellar activity can pretend to be a planet.'],
  fict: 'Zarmina, the Schrödinger exoplanet: too famous to die, too weak to exist.'
},
gl581c: {
  kind: 'Super-Earth at the edge of the oven',
  quick: [['MASS','5.5 M⊕'],['RADIUS','~1.5 R⊕ (est.)'],['YEAR','13 d'],['ZONE','hot edge'],['DISCOVERED','2007'],['RISK','Venus effect']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','13 days'],['Rotation','Probably synchronous'],['Position','At the inner edge of the habitable zone']]},
    {t:'RECORD', rows:[['2007','The first super-Earth announced as "possibly habitable"'],['Today','Consensus: a likely runaway greenhouse, a cousin of Venus'],['Legacy','It opened the era of hunting habitable worlds around red dwarfs']]}
  ],
  facts: ['It made front pages as "the new Earth"; science later toned it down.'],
  fict: null
},
helvetios: {
  kind: 'The star where it all began',
  quick: [['TYPE','G2IV'],['MASS','1.1 Sun'],['RADIUS','1.24 R☉'],['SURF. TEMP.','5,500 °C'],['DISTANCE','50.5 ly'],['AGE','~7 billion years']],
  sections: [
    {t:'RECORD', rows:[['10/6/1995','Mayor & Queloz announce: there is a planet around 51 Pegasi, the 1st around a Sun-like star'],['The star','A near twin of the Sun, older, already retiring its hydrogen'],['Nobel','The discovery earned the 2019 Nobel Prize in Physics'],['Name','Helvetios, "the Swiss", named by public vote (IAU, 2015)']]}
  ],
  facts: ['Visible to the naked eye under a dark sky, in the Square of Pegasus: point and say "the era of exoplanets began there".'],
  fict: null
},
dimidium: {
  desig: '51 PEGASI b · HOT JUPITER',
  kind: 'The prototype of the hot Jupiters',
  quick: [['MASS','≥ 0.46 M♃'],['RADIUS','~1.2 R♃ (est.)'],['YEAR','4.23 d'],['ORBIT','0.05 AU'],['TEMP','~1,000 °C'],['DISCOVERED','1995 · Nobel']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','4.23 days, almost 8 × closer to its star than Mercury to the Sun'],['Rotation','Probably synchronous'],['Climate','~1,000 °C, hot enough for silicate clouds']]},
    {t:'RECORD', rows:[['The shock','A gas giant GLUED to its star. Theory said it was impossible'],['Method','Radial velocity: the star\'s wobble gave the planet away'],['The avalanche','Confirmed within a week (Marcy & Butler), unlocking thousands of discoveries'],['Names','Bellerophon (1995 nickname) → Dimidium, "half" in Latin (IAU, 2015)']]}
  ],
  facts: ['Before it, "planet" was a Solar System topic. After it, the whole sky became a catalog.', 'The official name means "half": the minimum mass is half a Jupiter.'],
  fict: 'Bellerophon, its christening nickname, lives on in Firefly: it is the resort planet of the episode "Trash".'
},
lhs1140: {
  kind: 'The best-behaved red dwarf in the neighborhood',
  quick: [['TYPE','M4.5V'],['RADIUS','0.21 R☉'],['MASS','0.18 Sun'],['SURF. TEMP.','3,100 °C'],['DISTANCE','48.5 ly'],['AGE','~5 billion years']],
  sections: [
    {t:'STRUCTURE', rows:[['Type','A small red dwarf, with 18% of the mass of the Sun'],['The difference','It spins slowly and hardly ever flares, unlike most red dwarfs'],['Why it matters','A calm star gives a planet a real chance to keep its atmosphere']]},
    {t:'RECORD', rows:[['Discovered','The system was identified in 2017, in the constellation Cetus'],['The family','Two confirmed planets, b and c'],['The target','LHS 1140 b became a top priority of James Webb']]}
  ],
  facts: ['Red dwarfs usually fry their planets with explosions. This one is a well-behaved exception.'],
  fict: null
},
lhs1140b: {
  kind: 'The best candidate for a world with water',
  quick: [['RADIUS','1.73 R⊕'],['MASS','5.6 M⊕'],['YEAR','24.7 d'],['EST. TEMP.','−43 °C to 20 °C'],['ZONE','habitable'],['JWST','2024 and 2025']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','24.7 days'],['Distance from the star','0.095 AU'],['Light received','About 40% of what the Earth receives'],['Rotation','Probably synchronous, with one side always in daylight']]},
    {t:'STRUCTURE', rows:[['Size','1.73 times the radius of the Earth and 5.6 times the mass'],['The density','Too low to be only rock: between 10% and 20% of the mass may be water'],['The hypothesis','Either an ice-covered ocean world, or a liquid ocean on the sunlit side'],['The eye of ice','If it is frozen, the dayside may have an "eye" of liquid water in the middle']]},
    {t:'RECORD', rows:[['2024','James Webb found a hint of a nitrogen-rich atmosphere, like Earth\'s'],['2025','New observations strengthened the signal, but confirmation has not come yet'],['Why this one','A calm star, a planet in the habitable zone and a favorable transit: the ideal combination'],['What is missing','More telescope hours. It is the most contested target in the hunt for habitable worlds.']]}
  ],
  facts: ['It is today the best known candidate for a planet with liquid water on its surface outside the Solar System.', 'If the nitrogen atmosphere is confirmed, it will be the first atmosphere like ours found on another world.', 'By its density, between a tenth and a fifth of its mass may be water. The Earth has 0.02%.'],
  fict: 'Whenever the news says "Earth-like planet", this is the name astronomers hope to see.'
},
k218estrela: {
  kind: 'The red dwarf of the headlines',
  quick: [['TYPE','M2.5V'],['RADIUS','0.45 R☉'],['MASS','0.36 Sun'],['SURF. TEMP.','3,500 °C'],['DISTANCE','124 ly'],['PLANETS','2']],
  sections: [
    {t:'STRUCTURE', rows:[['Type','An ordinary red dwarf, with a third of the mass of the Sun'],['The habitable zone','Sits very close to it, because of its faint glow'],['Behavior','Relatively calm, which helps preserve atmospheres']]},
    {t:'RECORD', rows:[['Discovered','The system came from the K2 mission, the second life of the Kepler telescope'],['The family','K2-18 b, the famous super-Earth, and K2-18 c, farther in'],['Where','In the constellation Leo, 124 light-years away']]}
  ],
  facts: ['An absolutely ordinary star that made world headlines because of one of its planets.'],
  fict: null
},
k218b: {
  kind: 'The ocean world that divided science',
  quick: [['RADIUS','2.6 R⊕'],['MASS','8.6 M⊕'],['YEAR','33 d'],['ZONE','habitable'],['WATER','vapor confirmed'],['JWST','2023 and 2025']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','33 days'],['Distance from the star','0.14 AU, inside the habitable zone of that red dwarf'],['Rotation','Probably synchronous'],['The type','Too big to be rocky, too small to be a gas giant']]},
    {t:'STRUCTURE', rows:[['The hycean hypothesis','A global ocean of liquid water under a thick hydrogen atmosphere'],['The alternative','A mini-Neptune with no surface at all, where what looks like an ocean is just ever denser gas'],['What is known','Methane and carbon dioxide confirmed in the atmosphere. That is solid.'],['What is debated','Practically everything else']]},
    {t:'THE CONTROVERSY', rows:[['2019','Water vapor detected, and the world announces the first habitable planet with water'],['2023','James Webb finds methane and CO₂, and a weak signal of dimethyl sulfide'],['Why it matters','On Earth that gas is produced almost only by marine life'],['2025','A new study raises the confidence in the signal and the headline comes back strong'],['The counterattack','Independent reanalyses show the signal vanishing depending on the method used'],['Where we stand','No consensus. It is the clearest example of how hard a biosignature is to prove.']]}
  ],
  facts: ['It is the planet that brought the phrase possible sign of life to the headlines, twice, six years apart.', 'The gas in question, on Earth, is produced mainly by marine phytoplankton.', 'It is also the perfect example of why science demands repetition: the same data, analyzed another way, gives another result.', 'Nobody even knows whether it has a surface: it may be a giant ocean or just gas all the way down.'],
  fict: 'It became the face of the hunt for life beyond Earth, and every new analysis of it makes headlines around the world.'
},
kepler186: {
  kind: 'A red dwarf with five planets',
  quick: [['TYPE','M1V'],['RADIUS','0.47 R☉'],['MASS','0.54 Sun'],['SURF. TEMP.','3,800 °C'],['DISTANCE','580 ly'],['PLANETS','5']],
  sections: [
    {t:'STRUCTURE', rows:[['Type','A red dwarf with half the mass of the Sun'],['Brightness','About 4% of the light of the Sun'],['Lifetime','Tens of billions of years: it will shine long after the Sun dies']]},
    {t:'RECORD', rows:[['The family','Five known planets, four of them hugging the star'],['The prize','Only the fifth, f, falls in the habitable zone'],['Constellation','Cygnus, 580 light-years away']]}
  ],
  facts: ['Red dwarfs like this are the most common kind of star in the universe: three out of every four.'],
  fict: null
},
kepler186f: {
  kind: 'The first Earth-sized planet in the right zone',
  quick: [['RADIUS','1.11 R⊕'],['YEAR','130 d'],['LIGHT','32% of Earth'],['ZONE','habitable (edge)'],['DISCOVERED','2014'],['DISTANCE','580 ly']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','130 days'],['Distance from the star','0.43 AU'],['Light received','A third of what the Earth gets: noon there would be our late afternoon'],['Rotation','Probably not synchronous, since it is far enough away']]},
    {t:'RECORD', rows:[['2014','Announced as the first Earth-sized planet in the habitable zone of another star'],['The size','Only 11% larger than the Earth, almost certainly rocky'],['The caveat','It sits at the cold edge of the zone: it would need a lot of greenhouse effect to have liquid water'],['The color','If it has plants, they might be dark to make use of the star\'s red light'],['Verification','Too far to measure the mass, so the composition remains an estimate']]}
  ],
  facts: ['It was the first Earth-sized planet found where water could be liquid.', 'The sky there would have a redder, larger sun, and the whole day would look like dusk.', 'If there were vegetation, it would probably be dark, almost black, to absorb the red light.'],
  fict: 'NASA made a space-travel poster of it with the slogan "Where the grass is always redder on the other side".'
},
/* ---- fase 3, parte 3 (r248): nebulosas, aglomerados, Andromeda e o Redemoinho: o atlas inteiro ---- */
pulsarcaranguejo: {
  desig: 'PSR B0531+21 · NEUTRON STAR',
  kind: 'The heart left over from the explosion',
  quick: [['TYPE','young pulsar'],['RADIUS','~10 km'],['MASS','1.4 Sun'],['ROTATION','30 × per second'],['BIRTH','the year 1054'],['DISTANCE','6,500 ly']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','The collapsed core of the star that exploded, a city\'s worth of space holding a solar mass'],['Rotation','30 spins per second, and slowing down ever so slightly'],['The engine','It pumps energy into the whole nebula: without it, the Crab would have faded already'],['Magnetic field','A trillion times the Earth\'s']]},
    {t:'RECORD', rows:[['1054','The original star explodes and the world sees it'],['1968','The pulsar is discovered, confirming that supernovae leave neutron stars'],['The beam','It sweeps the Earth 30 times per second, from radio to gamma rays'],['Age','One of the youngest pulsars known, less than a thousand years old']]}
  ],
  facts: ['It is such a precise clock that it has been used as an astronomical time standard.'],
  fict: null
},
caranguejo: {
  kind: 'The explosion humanity watched happen',
  quick: [['DISTANCE','6,500 ly'],['WIDTH','11 light-years'],['EXPLOSION','the year 1054'],['EXPANSION','1,500 km/s'],['CATALOG','M1'],['HEART','30 Hz pulsar']],
  sections: [
    {t:'SCALE', rows:[['Width','11 light-years and growing 1,500 km every second'],['Distance','6,500 light-years, in Taurus'],['Position here','Symbolic: the filaments surround the pulsar in every direction']]},
    {t:'RECORD', rows:[['July 4, 1054','Chinese astronomers note a "guest star" so bright it was visible by day for 23 days'],['Other records','Japanese, Arab and possibly rock paintings in New Mexico marked the same night'],['1731','John Bevis rediscovers it with a telescope'],['1758','Messier catalogs it as number 1, and it is what makes him start the list'],['The name','It came from an 1844 drawing by Lord Rosse that looked like a crab'],['The link','Only in 1928 did Hubble suggest the nebula was the remains of the star of 1054']]}
  ],
  facts: ['It is the only supernova in our galaxy whose explosion was recorded by human witnesses, with a date.', 'The light of the explosion left there around 4400 BC and arrived here in 1054.', 'The object that started the Messier catalog: he was hunting comets and wanted a list of what was NOT a comet.'],
  fict: 'It is the most drawn nebula in science fiction and became the symbol of "cosmic explosion" on covers, in games and cartoons.'
},
m57centro: {
  kind: 'The core left over from a Sun-like star',
  quick: [['TYPE','white dwarf'],['RADIUS','~0.01 R☉'],['SURF. TEMP.','120,000 °C'],['MASS','0.6 Sun'],['DISTANCE','2,600 ly'],['FUTURE','cooling for ages']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','The exposed core of a Sun-like star, squeezed to the size of the Earth'],['Temperature','120,000 °C, one of the hottest surfaces known'],['The light','It is that ultraviolet radiation that makes the whole ring glow'],['Fate','It will cool slowly for billions of years until it becomes a dark remnant']]},
    {t:'RECORD', rows:[['The event','Some 20,000 years ago, the star shed its outer layers and became this point'],['Wrong name','It is called a "planetary nebula", but it has nothing to do with planets: the name stuck in the 18th century'],['Our case','The Sun will go through this some 5 billion years from now']]}
  ],
  facts: ['A teaspoon of this matter would weigh tonnes on Earth.'],
  fict: null
},
anel: {
  kind: 'A portrait of the Sun\'s future',
  quick: [['DISTANCE','2,600 ly'],['WIDTH','~1 light-year'],['AGE','~20,000 years'],['EXPANSION','20 km/s'],['CATALOG','M57'],['IN LYRA','near Vega']],
  sections: [
    {t:'SCALE', rows:[['Width','About one light-year, almost 2,000 times the orbit of Neptune'],['Shape','It looks like a ring, but it is a barrel of gas seen almost end-on'],['Expansion','It grows 20 km every second, and will dissolve into space in some 10,000 years']]},
    {t:'RECORD', rows:[['1779','Discovered by Darquier, cataloged by Messier the same year'],['What it is','The outer layers of a dying star, lit by the hot core'],['The colors','Hydrogen in red, oxygen in blue-green, all excited by the white dwarf'],['JWST (2023)','Revealed spikes and arcs in the outer ring, a sign of an invisible companion'],['Where to look','In the constellation Lyra, between two stars, reachable with a small telescope']]}
  ],
  facts: ['It is literally a preview of what will remain of the Solar System: a ring of gas and a white core in the middle.', 'A favorite of amateur telescope owners: it appears as a little ring of smoke.', 'The gas that forms the ring was once the body of the star, and will now become raw material for other stars.'],
  fict: 'It is the "generic nebula" most drawn in comics and games whenever someone needs a cosmic ring in the background.'
},
sigmaori: {
  kind: 'The light that reveals the horse',
  quick: [['TYPE','O9.5V + companions'],['RADIUS','~5.6 R☉'],['MASS','18 Suns'],['SURF. TEMP.','33,000 °C'],['DISTANCE','1,150 ly'],['STARS','5']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','A system of five hot stars in Orion\'s belt'],['The role','Its ultraviolet radiation lights the gas behind the Horsehead'],['Without it','Without that lit background there would be no silhouette: the horse is a shadow']]},
    {t:'RECORD', rows:[['Where','Just below Alnitak, the leftmost star of Orion\'s belt'],['Neighborhood','The whole Orion molecular cloud, the same one that forms M42'],['Scale note','Symbolic scene: the nebula is light-years across and orbits nothing']]}
  ],
  facts: ['The Horsehead only exists as an image because there is light behind it.'],
  fict: null
},
cabecacavalo: {
  desig: 'BARNARD 33 · DARK NEBULA',
  kind: 'The most famous silhouette in the sky',
  quick: [['DISTANCE','1,375 ly'],['HEIGHT','~3.5 light-years'],['TYPE','dark nebula'],['DISCOVERED','1888'],['CATALOG','Barnard 33'],['LIFESPAN','~5 million years']],
  sections: [
    {t:'SCALE', rows:[['Height','About 3.5 light-years from the "muzzle" to the base'],['What it is','Dust too cold and dense for light to cross: you see the hole, not the cloud'],['Position here','Symbolic: it is a cutout inside a much larger cloud']]},
    {t:'RECORD', rows:[['1888','Williamina Fleming finds it on a photographic plate at Harvard'],['The credit','For decades the find was attributed to male colleagues before being corrected'],['Why it is dark','The dust blocks the light of the nebula IC 434, which glows behind it'],['Inside','In infrared it almost disappears and stars forming inside show up'],['The deadline','The neighboring radiation will dissolve the shape in some 5 million years']]}
  ],
  facts: ['You are not seeing the nebula: you are seeing its shadow against a lit background.', 'It was discovered by Williamina Fleming, a former housemaid who became an astronomer at Harvard.', 'It is probably the second most reproduced astronomical image in the world, behind the Pillars.'],
  fict: 'Bedroom poster, notebook cover and eternal logo: when someone draws "space", half the time they draw this silhouette.'
},
pa99lente: {
  desig: 'M31 · ANONYMOUS STAR',
  kind: 'A star of Andromeda that blinked once',
  quick: [['TYPE','star in M31'],['RADIUS','~1 R☉ (est.)'],['MASS','0.02 to 3.6 Sun'],['DISTANCE','2.5 million ly'],['EVENT','microlensing, 1999'],['REPEATS','never']],
  sections: [
    {t:'STRUCTURE', rows:[['What we know','Almost nothing: it has never been seen directly, only the effect of its gravity'],['How it appeared','It passed in front of a more distant star and worked as a magnifying lens'],['The clue','The light curve had an extra bump, and that gives away a small companion']]},
    {t:'RECORD', rows:[['1999','The POINT-AGAPE project records the event PA-99-N2 toward Andromeda'],['2009','The reanalysis concludes: the best fit requires a star WITH a planet'],['The problem','Microlensing events do not repeat, so confirmation is impossible with the current technique'],['Distance','2.5 million light-years: the light left there before Homo habilis existed']]}
  ],
  facts: ['It is the only cataloged star on this map that lies in another galaxy.'],
  fict: null
},
pa99n2b: {
  kind: 'The first planet candidate outside our galaxy',
  quick: [['MASS','~6.3 M♃'],['RADIUS','~1.1 R♃ (est.)'],['DISTANCE','2.5 million ly'],['METHOD','microlensing'],['DETECTED','1999'],['STATUS','eternal candidate']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['About the orbit','Unknown: the event lasted days and does not repeat'],['Position here','Fully symbolic, just so you can visit it'],['Mass','About six Jupiters, if the interpretation is right']]},
    {t:'RECORD', rows:[['The feat','If it is real, it is the first planet detected in another galaxy'],['How','Gravitational microlensing: the gravity of the star and the planet magnified the light of a star behind'],['The limit','It will never be confirmed by this method, and no other reaches that far'],['Company','In 2021 another extragalactic candidate appeared, this one in the Whirlpool galaxy']]}
  ],
  facts: ['The light carrying this information left Andromeda 2.5 million years ago.', 'It is the most distant object you can "visit" on this map short of whole galaxies.', 'No existing or planned telescope can confirm this planet.'],
  fict: 'Andromeda is a recurring destination in fiction, from Mass Effect to Star Trek. This is the only real address we have out there.'
},
gatocentro: {
  kind: 'The star that blew eleven shells',
  quick: [['TYPE','hot white dwarf'],['RADIUS','~0.01 R☉'],['SURF. TEMP.','80,000 °C'],['MASS','~1 Sun'],['DISTANCE','3,300 ly'],['SHELLS','11 rings']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','The exposed core of a Sun-like star, at the end of its life'],['The pulse','It shed shell after shell at intervals of about 1,500 years'],['The rings','Hubble counted eleven concentric shells, like the layers of an onion'],['The suspicion','Such a regular pattern suggests a companion star governing the process']]},
    {t:'RECORD', rows:[['1786','Discovered by William Herschel'],['1864','It was the first object of its kind to have its spectrum analyzed, proving that nebulae are gas, not stars'],['The nickname','The crossed loops at the center recall a cat\'s pupil']]}
  ],
  facts: ['It was by analyzing this nebula that humanity discovered that nebulae are made of gas.'],
  fict: null
},
olhodegato: {
  kind: 'The most complex nebula we know',
  quick: [['DISTANCE','3,300 ly'],['WIDTH','~0.5 light-year'],['AGE','~1,000 years'],['SHELLS','11 rings'],['CATALOG','NGC 6543'],['HALO','3 light-years']],
  sections: [
    {t:'SCALE', rows:[['The center','About half a light-year across'],['The halo','The oldest gas spreads over 3 light-years, shed long before'],['The age','The bright core is only a thousand years old: on cosmic scales, it happened yesterday']]},
    {t:'RECORD', rows:[['The shape','Jets, bubbles, loops and eleven concentric shells, all in the same object'],['Why so complex','There are probably two stars at the center, and the dance of the two sculpts the gas'],['1864','William Huggins analyzed its light and proved that nebulae are clouds of gas'],['Hubble','Its image is one of the most reproduced of the telescope'],['Our future','The Sun will end like this, though probably in a much simpler way']]}
  ],
  facts: ['It is considered the most complex planetary nebula ever observed, and nobody has fully explained its shape.', 'It was the one that proved, in 1864, that nebulae are gas and not clusters of distant stars.', 'The eleven shells were blown at regular intervals of fifteen hundred years, like a clock.'],
  fict: 'The Hubble image became a poster, a book cover and an icon: when someone draws a cosmic eye, they are copying it.'
},
bajamar: {
  desig: 'NORTH AMERICA · THE IONIZER',
  kind: 'The hidden star that lights a continent',
  quick: [['TYPE','O3.5, extremely rare'],['RADIUS','~10 R☉'],['MASS','~60 Suns'],['DISTANCE','~2,600 ly'],['FOUND IN','2004'],['NAME','Bajamar, 2020']],
  sections: [
    {t:'THE HIDDEN ONE', rows:[['The enigma','For decades nobody knew WHO lit the nebula: the star was behind the dust'],['2004','They found the culprit hidden in the dark lane of the "Gulf of Mexico"'],['The monster','An O3.5 class: among the hottest and rarest stars in the galaxy'],['The name','Bajamar, "low tide": the old name of the Bahamas, a tribute to the map it lights up']]}
  ],
  facts: ['The star that lights the nebula stayed hidden behind the dust until 2004.', 'It is an O3.5 class, among the hottest stars there are: 60 solar masses.'],
  fict: 'It got the official name Bajamar in 2020, a reference to the old name of the Bahamas, inside the map it lights up itself.'
},
namneb: {
  kind: 'The continent of gas in Cygnus',
  quick: [['DISTANCE','~2,590 ly'],['CATALOG','NGC 7000'],['SIZE','4 × the full Moon'],['CONSTELLATION','Cygnus'],['SHAPE','North America'],['NEIGHBOR','Pelican Nebula']],
  sections: [
    {t:'THE CONTINENT', rows:[['The shape','The dust cutout draws North America, complete with the Gulf of Mexico'],['The size','In the sky it covers four full Moons, but it only shows up in long-exposure photos'],['The neighbor','Across the dark lane lies the Pelican Nebula: the same gas, two names'],['Position here','Symbolic: the cloud surrounds the ionizing star']]},
    {t:'RECORD', rows:[['Discovered','1786 · William Herschel, him again'],['The distance','Only Gaia nailed it: 2,590 light-years, much closer than once thought'],['Address','In the wing of Cygnus, right next to Deneb in the sky']]}
  ],
  facts: ['The dust draws the map of North America so well that even the Gulf of Mexico is there.', 'It covers four full Moons in the sky and almost nobody has seen it: it takes a long-exposure photo.', 'The star that lights it was only found in 2004, hidden in its own dust.'],
  fict: 'It is the favorite nebula of backyard astrophotographers: every astrophotography gallery has a North America.'
},
formiganeb: {
  kind: 'The ant-shaped cocoon of a dying star',
  quick: [['DISTANCE','~4,500 ly'],['CATALOG','Menzel 3'],['SHAPE','two lobes, an ant\'s body'],['EXPANSION','>1,000 km/s'],['CONSTELLATION','Norma, the Square'],['TYPE','planetary nebula']],
  sections: [
    {t:'THE ANT', rows:[['Head and thorax','The two lobes of bright gas that give the nickname'],['Width','About 1.6 light-years from tip to tip'],['The sculptor','Something squeezes the waist: maybe a second star, maybe magnetic fields'],['Planetary','The name is historical and has nothing to do with planets: in old telescopes they looked like disks'],['Position here','Symbolic: the cloud surrounds the central star']]},
    {t:'RECORD', rows:[['1922','Cataloged by Donald Menzel, hence the name Menzel 3'],['The laser','In 2018 natural laser emission was detected coming from the core, something very rare: it betrays a dense disk of gas hidden there'],['The distance','Measurements range from 3,000 to 8,000 light-years depending on the method: the number here is the middle ground'],['Short life','Nebulae like this last only a few tens of thousands of years and dissipate'],['The Sun\'s future','This is how our system ends: a colorful puff and a white dwarf'],['Study','Hubble photographed it in detail in 1997 and 2001']]}
  ],
  facts: ['It is a Sun-like star dying NOW: the portrait of the end of our own system.', 'The gas escapes at 1,000 km/s, but something squeezes its waist and draws the ant.','Its core emits natural laser light, a phenomenon detected in very few places in the universe.', 'A planetary nebula has no planet at all: the name is a historical mistake that stuck.'],
  fict: 'One of the most reproduced Hubble photos: the cosmic ant four thousand light-years away.'
},
mz3star: {
  kind: 'A sun at the end of its life, blowing its own cocoon',
  quick: [['TYPE','giant in agony'],['RADIUS','~1 R☉ (core being exposed)'],['DISTANCE','~4,500 ly'],['DISCOVERED','1922 · Donald Menzel'],['JETS','>1,000 km/s'],['FATE','white dwarf']],
  sections: [
    {t:'THE AGONY', rows:[['What is happening','A Sun-like star has run out of fuel and is shedding its outer layers'],['The jets','Gas escaping at more than 1,000 km/s, sculpted into two symmetric lobes'],['The suspicion','A hidden companion, or magnetic fields, shaping the ant\'s body'],['What remains','The bare core becomes a white dwarf the size of the Earth']]},
    {t:'RECORD', rows:[['Discovered','1922, by Donald Menzel, hence the name Mz 3'],['Family notice','It is a portrait of our Sun\'s future, some 5 billion years from now']]}
  ],
  facts: ['It is dying the way the Sun will die: shedding its own layers until only the core is left.', 'Its jets run at more than 1,000 km/s, and still they draw a perfect ant.'],
  fict: 'The 2001 Hubble photo became an instant classic: a giant ant glowing in the middle of nowhere.'
},
alcyone: {
  kind: 'The brightest of the Seven Sisters',
  quick: [['TYPE','B7 IIIe'],['RADIUS','~10 R☉'],['MASS','6 Suns'],['SURF. TEMP.','12,300 °C'],['DISTANCE','440 ly'],['BRIGHTNESS','2,400 Suns']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','A blue giant spinning so fast that it throws gas out at the equator'],['The disk','That gas forms a ring around it, hence the "e" in the classification'],['The brightness','About 2,400 times the luminosity of the Sun']]},
    {t:'RECORD', rows:[['The name','One of the seven daughters of Atlas in Greek mythology'],['The position','The brightest star of the Pleiades cluster'],['Scale note','Symbolic scene: the cluster is some 15 light-years across']]}
  ],
  facts: ['It spins so fast that it is literally unraveling at the equator.'],
  fict: null
},
pleiades: {
  kind: 'The Seven Sisters, everybody\'s cluster',
  quick: [['DISTANCE','444 light-years'],['STARS','~1,000'],['DIAMETER','~15 light-years'],['AGE','~100 million years'],['NAKED EYE','6 to 7 stars'],['CATALOG','M45']],
  sections: [
    {t:'SCALE', rows:[['Size','About 15 light-years for some thousand stars'],['In the sky','It covers four times the full Moon, and most people see six points'],['Age','100 million years: they were born when dinosaurs ruled the Earth'],['Position here','Symbolic: you are in the middle of the cluster']]},
    {t:'RECORD', rows:[['The blue veil','The dust around the stars is not theirs: the cluster is crossing a cloud on its way'],['Greece','The seven daughters of Atlas, chased by Orion, who still follows them across the sky'],['Japan','They call it Subaru, and yes, that is the design on the carmaker\'s badge'],['Brazil','For several indigenous peoples, their rising marks the start of the rains and the new year'],['New Zealand','Matariki, the Maori new year, is marked by their reappearance in the sky'],['The fate','In some 250 million years the gravity of the galaxy will scatter the group']]}
  ],
  facts: ['Almost every ancient culture that looked at the sky named this cluster, and many counted seven sisters.', 'The Subaru badge is the Pleiades: subaru is their Japanese name.', 'In Brazil, the rising of the Pleiades marked the start of the year and the rains for several indigenous peoples.', 'The blue haze around them is not the cradle where they were born: it is a cloud they are merely passing through.'],
  fict: 'From the Odyssey to the Bible, from Sailor Moon to Star Trek, it is the most cited cluster in human culture.'
},
alnitak: {
  kind: 'The tip of Orion\'s belt',
  quick: [['TYPE','O9.5 Ib'],['RADIUS','~20 R☉'],['MASS','33 Suns'],['SURF. TEMP.','29,500 °C'],['DISTANCE','1,260 ly'],['BRIGHTNESS','250,000 Suns']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','The easternmost star of Orion\'s belt, and a triple system'],['The job','Its radiation strips electrons from the hydrogen of the neighboring cloud, and that is what lights the Flame'],['The brightness','About 250,000 times the luminosity of the Sun']]},
    {t:'RECORD', rows:[['Where','The left tip of Orion\'s belt, one of the most recognizable stars in the sky'],['Neighborhood','The Horsehead sits right next door, in the same molecular cloud']]}
  ],
  facts: ['You have already looked at it: it is one of the three stars in a row that everyone learns to recognize.'],
  fict: null
},
chama: {
  kind: 'The bonfire next to Orion\'s belt',
  quick: [['DISTANCE','1,400 ly'],['WIDTH','~12 light-years'],['CATALOG','NGC 2024'],['STARS','~800 young'],['AGE','~1 million years'],['NEIGHBOR','Horsehead']],
  sections: [
    {t:'SCALE', rows:[['Size','About 12 light-years'],['The black band','A trail of cold dust in front, which splits the flame in half'],['Position here','Symbolic: the cloud sits next to Alnitak, not in orbit']]},
    {t:'RECORD', rows:[['What lights it','The radiation of Alnitak ionizes the hydrogen, and the gas glows as it recombines'],['Inside','A cluster of some 800 young stars, hidden by the dust'],['Infrared','Only at that wavelength can you see the nursery in there'],['The neighbor','It sits in the same field as the Horsehead: the two usually come out in the same photo']]}
  ],
  facts: ['It looks like a bonfire because a band of dark dust cuts the lit gas right down the middle.', 'It is a few arcminutes from the Horsehead: a single photo catches both.', 'The star cluster it hides was only seen when we pointed infrared telescopes at it.'],
  fict: 'It is the poster companion of the Horsehead: whoever has one on the wall almost always has the other.'
},
tuc47core: {
  kind: 'One of the most crowded places in the galaxy',
  quick: [['TYPE','globular cluster'],['RADIUS','~8 R☉ (the largest)'],['STARS','~1 million'],['AGE','13 billion years'],['DISTANCE','14,700 ly'],['PULSARS','25 known']],
  sections: [
    {t:'STRUCTURE', rows:[['Density','At the center, stars pass so close that they swap partners and collide'],['Blue stragglers','Stars that look far too young: they were born from mergers between old stars'],['Pulsars','Twenty-five millisecond pulsars, the second largest set known'],['Age','13 billion years: almost the age of the universe']]},
    {t:'RECORD', rows:[['The rank','The second brightest globular cluster in the sky, behind only Omega Centauri'],['Where','In the constellation Tucana, right next to the Small Magellanic Cloud in the sky'],['The illusion','It seems to sit in the Small Cloud, but it is fifteen times closer: it belongs to our galaxy']]}
  ],
  facts: ['Stars there collide and merge, creating bodies that look younger than they could be.'],
  fict: null
},
tuc47: {
  kind: 'A million stars 13 billion years old',
  quick: [['STARS','~1 million'],['DIAMETER','~120 light-years'],['DISTANCE','14,700 ly'],['AGE','13 billion years'],['NAKED EYE','yes ✓'],['CATALOG','NGC 104']],
  sections: [
    {t:'SCALE', rows:[['Diameter','About 120 light-years for a million stars'],['In the sky','The size of the full Moon, visible to the naked eye as a fuzzy star'],['Position here','Symbolic: you are inside the swarm']]},
    {t:'RECORD', rows:[['1751','Nicolas Lacaille catalogs it from the Cape of Good Hope'],['The name','The 47 came from an old catalog that listed it as if it were a star of Tucana'],['The false neighborhood','In the sky it touches the Small Magellanic Cloud, but it is much closer'],['Life','Planet searches there found nothing: the density probably hampers formation']]}
  ],
  facts: ['It touches the Small Magellanic Cloud in the sky, but it is fifteen times closer to us.', 'It is as old as the universe itself, with an error margin of less than a billion years.', 'They searched for planets there and found none: maybe the crowding does not let systems form.'],
  fict: null
},
ngc604: {
  desig: 'TRIANGULUM · CLUSTER',
  kind: 'The largest nursery in the Triangulum galaxy',
  quick: [['TYPE','young cluster'],['RADIUS','~12 R☉ (the largest)'],['STARS','more than 200 hot giants'],['AGE','~3.5 million years'],['DISTANCE','2.73 million ly'],['GALAXY','Triangulum']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','More than 200 of the hottest and most massive stars there are, of types O and B, born almost together'],['The rare part','There is no similar region in the Milky Way: so many of them in one place is hard to find nearby'],['The age','About 3.5 million years: when they lit up, our ancestors were already walking upright']]},
    {t:'RECORD', rows:[['1784','William Herschel found the patch while sweeping the sky, and it got its own number inside another galaxy'],['JWST (2024)','Two infrared images showed empty bubbles blown by the stellar winds and filaments of dust between them'],['The fate','The largest ones here explode in a few million years'],['Scale note','Symbolic scene: the region is more than a thousand light-years across']]}
  ],
  facts: ['It is one of the few stellar nurseries in another galaxy that can be seen with a backyard telescope.'],
  fict: null
},
nuvem604: {
  desig: 'TRIANGULUM · HII REGION',
  kind: 'More than a thousand light-years of glowing gas',
  quick: [['DISTANCE','2.73 million ly'],['WIDTH','~1,300 light-years'],['GALAXY','Triangulum'],['GAS','ionized hydrogen'],['BUBBLES','blown by the wind'],['PORTRAIT','JWST · 2024']],
  sections: [
    {t:'SCALE', rows:[['Size','About 1,300 light-years: in the place of the Orion Nebula, it would cover a good part of our sky'],['Comparison','Orion is about 24 light-years across; this one is more than fifty times wider'],['Position here','Symbolic: the cloud surrounds the cluster']]},
    {t:'RECORD', rows:[['The glow','The ultraviolet light of the stars strips the electrons from the hydrogen, and the gas lights up'],['The caverns','The stellar winds push the gas and leave voids hundreds of light-years wide, visible in the Hubble and Webb images'],['The neighborhood','In the Local Group, only the Tarantula Nebula, in the Large Magellanic Cloud, is more active']]}
  ],
  facts: ['Put in the place of the Orion Nebula, it would span about 50 degrees of the sky: a hundred full Moons in a row.', 'Its caverns were dug by the wind of a few hundred stars.'],
  fict: null
},
ngc346: {
  kind: 'A nursery in a neighboring galaxy',
  quick: [['TYPE','young cluster'],['RADIUS','~15 R☉ (the largest)'],['STARS','~2,500'],['AGE','~3 million years'],['DISTANCE','200,000 ly'],['GALAXY','Small Cloud']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','The largest star-forming region of the Small Magellanic Cloud'],['Why it matters','The Small Cloud is poor in heavy elements, like the galaxies of the young universe'],['The lesson','Studying here is the closest we get to seeing how the first stars formed']]},
    {t:'RECORD', rows:[['JWST (2023 and 2024)','Found dust and protoplanetary disks where theory said there should be none'],['The surprise','Even with few metals, planets seem able to form there'],['Scale note','Symbolic scene: the region is hundreds of light-years across']]}
  ],
  facts: ['It is our nearest window into understanding how stars were born in the young universe.'],
  fict: null
},
nuvem346: {
  kind: 'Metal-poor gas making stars',
  quick: [['DISTANCE','200,000 ly'],['WIDTH','~200 light-years'],['GALAXY','Small Cloud'],['METALS','1/5 of the Sun'],['DISKS','found by JWST'],['AGE','~3 million years']],
  sections: [
    {t:'SCALE', rows:[['Size','About 200 light-years of gas and dust'],['The chemistry','A fifth of the heavy elements the Sun has'],['Position here','Symbolic: the cloud surrounds the cluster']]},
    {t:'RECORD', rows:[['The laboratory','The first galaxies were like this: almost only hydrogen and helium'],['JWST (2023)','Found dust and disks around young stars, against expectations'],['2024','Confirmed that even small stars there have disks, so planets can be born there'],['What it changes','If planets form with so few metals, they may be far older than once thought']]}
  ],
  facts: ['If planets can be born here, then they already existed when the universe was very young.', 'It is the most studied star-forming region outside our galaxy and the Large Cloud.'],
  fict: null
},
r136: {
  kind: 'The most massive stars known',
  quick: [['TYPE','young cluster'],['RADIUS','~30 R☉ (R136a1)'],['MASS','up to 200 Suns'],['AGE','~1.5 million years'],['DISTANCE','160,000 ly'],['GALAXY','Magellanic Cloud']],
  sections: [
    {t:'STRUCTURE', rows:[['R136a1','The most massive star ever weighed: about 200 times the mass of the Sun'],['The brightness','It alone emits more light than 4 million suns'],['The life','Stars like this live only some two million years and explode'],['The density','Dozens of giant stars in a handful of light-years']]},
    {t:'RECORD', rows:[['Where','In the heart of the Tarantula Nebula, in the Large Magellanic Cloud'],['The limit','R136a1 forced astronomers to revise the ceiling of mass a star can have'],['Scale note','Symbolic scene: the cluster is a few light-years across, the nebula a thousand']]}
  ],
  facts: ['If R136a1 replaced the Sun, it would outshine the full Moon as much as the Sun outshines the stars.'],
  fict: null
},
tarantula: {
  desig: '30 DORADUS · GIANT NURSERY',
  kind: 'The largest star factory in the neighborhood',
  quick: [['DISTANCE','160,000 ly'],['WIDTH','~1,000 light-years'],['STARS','~800,000'],['GALAXY','Magellanic'],['NAKED EYE','yes ✓'],['CATALOG','30 Doradus']],
  sections: [
    {t:'SCALE', rows:[['Size','About a thousand light-years: forty times the Orion Nebula'],['If it were close','At Orion\'s distance, it would cover a quarter of the sky and cast shadows at night'],['Stars','Nearly 800,000 stars and protostars forming inside'],['Position here','Symbolic: you are inside the cloud']]},
    {t:'RECORD', rows:[['The name','The filaments of gas around it look like the legs of a spider'],['SN 1987A','The nearest supernova in four centuries exploded at the edge of this nebula'],['R136','At the center lives the cluster with the most massive stars known'],['JWST (2022)','Revealed thousands of young stars the dust was hiding'],['Where to look','In the Large Magellanic Cloud, visible to the naked eye from the southern hemisphere']]}
  ],
  facts: ['It is the largest star-forming region in the whole Local Group of galaxies.', 'If it were where Orion is, it would cast shadows here on Earth at night.', 'It sits in a whole galaxy that anyone in the southern hemisphere can see without a telescope.'],
  fict: 'It appears as a backdrop whenever fiction needs a sky absurdly crowded with giant stars.'
},
sn1987a: {
  kind: 'The explosion a generation watched live',
  quick: [['TYPE','type II supernova'],['RADIUS','~50 R☉ (the star)'],['EXPLODED','02/23/1987'],['DISTANCE','168,000 ly'],['NEUTRINOS','24 detected'],['REMNANT','neutron star']],
  sections: [
    {t:'STRUCTURE', rows:[['The star','Sanduleak -69 202, a blue supergiant of some 20 solar masses'],['The surprise','Nobody expected a BLUE supergiant to explode: the models predicted red ones'],['The rings','Three rings of gas shed thousands of years before the explosion, now lit by the shock'],['The core','In 2024 James Webb confirmed the neutron star hidden in the central dust']]},
    {t:'RECORD', rows:[['February 23, 1987','The light reaches the Earth and the supernova is visible to the naked eye for months'],['The neutrinos','Three detectors around the world caught 24 neutrinos hours BEFORE the light: neutrino astronomy was born'],['Why before','Neutrinos escape the core directly; the light takes hours to cross the star'],['The proximity','The nearest supernova since Kepler\'s, in 1604'],['Today','It is still studied every year: the living laboratory of how stars die']]}
  ],
  facts: ['It is the only supernova whose neutrinos humanity has managed to detect.', 'Its light left before there were cities on Earth and arrived just in time for us to have telescopes to see it.', 'People alive today saw, with the naked eye, a star explode in another galaxy.'],
  fict: 'It made magazine covers around the world in 1987 and is the supernova that appears in every textbook.'
},
ngc2244: {
  kind: 'The stars that opened the hole in the flower',
  quick: [['TYPE','open cluster'],['RADIUS','~12 R☉ (the largest)'],['AGE','~2 million years'],['STARS','~2,000'],['DISTANCE','5,200 ly'],['CONSTELLATION','Monoceros']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','A young cluster born inside the nebula itself'],['The blow','Their stellar wind swept the central gas and opened the hole that gives the flower its shape'],['The giants','Some stars there have more than 50,000 times the luminosity of the Sun']]},
    {t:'RECORD', rows:[['The hole','About 30 light-years across and still growing'],['Scale note','Symbolic scene: the nebula is 130 light-years across']]}
  ],
  facts: ['The stars that light the Rosette were born from it: it is the flower that lit its own light.'],
  fict: null
},
roseta: {
  kind: 'The flower of gas of the winter sky',
  quick: [['DISTANCE','5,200 ly'],['WIDTH','~130 light-years'],['MASS','10,000 Suns'],['HOLE','~30 ly'],['IN THE SKY','5 full Moons'],['CATALOG','NGC 2237']],
  sections: [
    {t:'SCALE', rows:[['Size','About 130 light-years, and it covers five full Moons in the sky'],['Mass','Enough gas to form ten thousand suns'],['The shape','The central hole is not empty: it is gas pushed away by the stars in the middle'],['Position here','Symbolic: the cluster sits inside the nebula']]},
    {t:'RECORD', rows:[['The name','It came from the shape: a rose seen face-on, with petals of gas'],['The stars','The cluster NGC 2244 formed here some two million years ago'],['Globules','Dark cocoons of dust where new stars are still being born'],['Where to look','In Monoceros, next to Orion, but too faint for the eye: it is a photo target'],['True color','The intense red of the photos comes from hydrogen, and the human eye does not see it well']]}
  ],
  facts: ['The hole in the middle of the flower was carved by the wind of the stars born inside it.', 'It is one of the favorite targets of astrophotography, and almost invisible at the eyepiece.', 'It sits in the same region of the sky as Orion, but almost nobody knows it is there.'],
  fict: 'It became wallpaper, album cover and science fiction illustration whenever someone wants a flower-shaped nebula.'
},
olhostar: {
  kind: 'The star that blows rings every 1,500 years',
  quick: [['TYPE','O7, nearly a white dwarf'],['RADIUS','~0.65 R☉'],['TEMPERATURE','~80,000 °C'],['DISTANCE','~3,300 ly'],['BRIGHTNESS','10,000 Suns'],['PULSES','every ~1,500 years']],
  sections: [
    {t:'THE PULSES', rows:[['The rhythm','Every ~1,500 years it sheds a shell of gas, like smoke rings'],['The record','At least eleven concentric shells counted in deep photos'],['Today','Tiny and fiercely hot, on its way to becoming a white dwarf']]},
    {t:'RECORD', rows:[['Discovered','1786 · William Herschel'],['1864','William Huggins pointed a spectroscope here and proved that nebulae are GAS'],['The milestone','It was the first planetary nebula studied by spectrum: astrophysics was born there']]}
  ],
  facts: ['In 1864 this nebula proved that the deep sky is made of gas: Huggins\'s spectroscope saw the lines.', 'It lets out a cosmic smoke ring every 1,500 years, punctual as a clock.'],
  fict: 'The Cat\'s Eye is one of Hubble\'s most famous images, and the internet swears it is the Eye of Sauron.'
},
olhoneb: {
  kind: 'Circles within circles, the eye that stares back',
  quick: [['DISTANCE','~3,300 ly'],['CATALOG','NGC 6543'],['CONSTELLATION','Draco'],['SHELLS','11 concentric'],['AGE','~1,000 years (core)'],['TYPE','planetary nebula']],
  sections: [
    {t:'THE EYE', rows:[['The core','Shells, jets and knots of gas in a complexity nobody fully explains'],['The irises','Eleven concentric rings: a puff from the star every 1,500 years'],['The nickname','In the photos, the whole thing stares back like a cat\'s eye'],['Position here','Symbolic: the shell surrounds the central star']]},
    {t:'RECORD', rows:[['Discovered','1786 · William Herschel'],['The milestone of 1864','Huggins proved here that nebulae are glowing gas, not swarms of stars'],['Address','In the constellation Draco, near the north celestial pole']]}
  ],
  facts: ['Each ring of the eye is a puff from the central star, one every 1,500 years: you can count eleven.', 'It was here, in 1864, that humanity discovered that nebulae are gas: the spectrum does not lie.', 'The core is so complex that what sculpts the jets and knots is still debated today.'],
  fict: 'It competes with the Pillars of Creation for the title of Hubble\'s most famous photo, and has drawn Eye of Sauron comparisons since 2004.'
},
etacarinae: {
  kind: 'The star that almost exploded and may finish the job',
  quick: [['TYPE','LBV + O, binary'],['RADIUS','~240 R☉'],['MASS','~90 + 30 Suns'],['BRIGHTNESS','5 million Suns'],['DISTANCE','7,500 ly'],['FATE','supernova, maybe soon']],
  sections: [
    {t:'THE GREAT ERUPTION', rows:[['1843','It shed 10 solar masses at once and became the second brightest star in the sky'],['What remained','The Homunculus: two lobes of expanding gas that surround it to this day'],['The mystery','Surviving an explosion like that is extremely rare, and nobody quite knows how it held up'],['Today','It remains unstable, shedding material, watched as a supernova candidate']]},
    {t:'RECORD', rows:[['The pair','Two giant stars that graze each other every 5.5 years in an eccentric orbit'],['When it explodes','It will shine brighter than Venus, visible by day, and it is far enough not to hurt us']]}
  ],
  facts: ['In 1843 it almost died, shed ten suns of mass, and still it lives on.', 'It may explode tomorrow or in a hundred thousand years, and astronomers monitor it every year.'],
  fict: 'It is the favorite candidate for the next naked-eye supernova, a constant presence in documentaries.'
},
carinaneb: {
  desig: 'NGC 3372 · GIANT NURSERY',
  kind: 'The largest bright nebula in the sky',
  quick: [['DISTANCE','7,500 ly'],['WIDTH','~300 light-years'],['CATALOG','NGC 3372'],['NAKED EYE','yes, from the south'],['SIZE','4 × Orion'],['JWST','first image, 2022']],
  sections: [
    {t:'SCALE', rows:[['Size','Some 300 light-years: four times the Orion Nebula, and brighter'],['Where to look','In the southern sky, visible to the naked eye from the southern hemisphere, in the constellation Carina'],['Position here','Symbolic: the cloud surrounds the star, it orbits nothing']]},
    {t:'RECORD', rows:[['Mystic Mountain','The pillar of dust Hubble photographed for its 20th anniversary, in 2010'],['Cosmic Cliffs','The first batch of James Webb images, in July 2022, came from the edge of this region'],['Inside','Dozens of stars with more than 50 solar masses, the largest known concentration'],['Eta Carinae','The most famous resident, wrapped in the Homunculus it shed itself']]}
  ],
  facts: ['It is the largest and brightest nebula in the sky, and the southern hemisphere sees it with the naked eye: Orion gets the fame.', 'Mystic Mountain is a three-light-year column of dust being eaten by radiation from every side.'],
  fict: 'JWST\'s Cosmic Cliffs became the most used space wallpaper in the world in 2022.'
},
omegacore: {
  kind: 'The heart of the largest cluster in the sky',
  quick: [['TYPE','globular cluster'],['RADIUS','~10 R☉ (the largest)'],['STARS','~10 million'],['AGE','12 billion years'],['DISTANCE','17,700 ly'],['SUSPECT','mid-sized black hole']],
  sections: [
    {t:'STRUCTURE', rows:[['Density','In the core, stars sit 0.1 light-year from each other'],['The sky there','Hundreds of stars brighter than Sirius, all at once'],['The anomaly','Unlike a normal globular, here there are stars of different ages and compositions'],['2024 and 2025','Stars moving too fast at the center point to a black hole of ~8,000 solar masses']]},
    {t:'RECORD', rows:[['The clue','That mix of generations does not fit a cluster: it fits a galaxy'],['The theory','It is probably the surviving core of a dwarf galaxy the Milky Way devoured'],['Scale note','Symbolic scene: the cluster is 150 light-years across']]}
  ],
  facts: ['If it really is the core of a swallowed galaxy, we are looking at the corpse of a neighbor.'],
  fict: null
},
omegacentauri: {
  kind: 'Ten million suns to the naked eye',
  quick: [['STARS','~10 million'],['DIAMETER','~150 light-years'],['DISTANCE','17,700 ly'],['AGE','12 billion years'],['NAKED EYE','yes ✓'],['CATALOG','NGC 5139']],
  sections: [
    {t:'SCALE', rows:[['Diameter','About 150 light-years, the largest cluster in the Milky Way'],['Mass','Four million times the mass of the Sun'],['In the sky','The size of the full Moon, and from the southern hemisphere it rides high in the autumn sky'],['Position here','Symbolic: you are inside the swarm']]},
    {t:'RECORD', rows:[['Ptolemy','Cataloged as a star around the year 150, hence the star name, Omega of Centaurus'],['1677','Halley realizes it is not a star, it is a cloud'],['1830','John Herschel, from the Cape of Good Hope, resolves the individual stars'],['The suspicion','Different stellar generations indicate it was once the core of a dwarf galaxy'],['Where to look','In Centaurus, visible to the naked eye as a fuzzy star, and spectacular in binoculars']]}
  ],
  facts: ['It is the only globular cluster that anyone in the southern hemisphere can see with the naked eye on a dark night.', 'It spent almost two thousand years cataloged as if it were an ordinary star.', 'At its center, the night sky would be a thousand times brighter than ours, never truly dark.'],
  fict: 'It appears as a destination in science fiction whenever someone needs an impossible sky, full of suns.'
},
progenitorveu: {
  kind: 'The ghost of a supergiant',
  quick: [['WAS','supergiant'],['RADIUS','~40 R☉ (was)'],['MASS','~15 Suns'],['EXPLODED','~15,000 years ago'],['DISTANCE','2,400 ly'],['REMAINS','nothing visible']],
  sections: [
    {t:'STRUCTURE', rows:[['What it was','A star of some fifteen solar masses, which burned its fuel in a few million years'],['The end','The core collapsed and the outer layers were flung out at thousands of km/s'],['What remained','No compact object has been confirmed: only the shock wave, still traveling']]},
    {t:'RECORD', rows:[['When','Between 10,000 and 20,000 years ago, with humans already hunting on Earth'],['What it would have looked like','Brighter than Venus in the sky, visible by day for weeks'],['Today','The explosion became a ring of gas that covers six full Moons in the sky']]}
  ],
  facts: ['Somebody saw this star explode. No record survived, but there were people here looking up.'],
  fict: null
},
veu: {
  kind: 'The shock wave that has not stopped yet',
  quick: [['DISTANCE','2,400 ly'],['WIDTH','~110 light-years'],['EXPLOSION','~15,000 years ago'],['EXPANSION','1,500 km/s'],['IN THE SKY','6 full Moons'],['CONSTELLATION','Cygnus']],
  sections: [
    {t:'SCALE', rows:[['Size','About 110 light-years across, and growing'],['In the sky','It covers three degrees, six times the diameter of the full Moon'],['The irony','It is huge and bright, but so diffuse that you cannot see it with the naked eye'],['Position here','Symbolic: it is a bubble of gas, and we would be inside it']]},
    {t:'RECORD', rows:[['1784','William Herschel discovers the first filaments'],['The nicknames','The parts got names of their own: Witch\'s Broom, Pickering\'s Triangle, Network Nebula'],['The colors','Hydrogen red and oxygen blue-green, separated by the temperature of the shock'],['The filaments','They look like thin threads because we see the shell of the bubble edge-on'],['Hubble and JWST','The images show a lace of gas with details a few light-years wide']]}
  ],
  facts: ['The filaments look like silk threads, but each one is light-years thick: it is the edge of a bubble seen in profile.', 'The shock wave still runs at 1,500 kilometers per second, fifteen thousand years later.', 'It is one of the most photographed objects by astrophotographers, and one of the hardest to see by eye at the telescope.'],
  fict: 'The Witch\'s Broom, one of the pieces of the Veil, is a guaranteed presence on astronomical Halloween posters.'
},
herschel36: {
  kind: 'The spotlight that lights the Lagoon',
  quick: [['TYPE','O7V multiple'],['RADIUS','~9 R☉'],['MASS','~30 Suns'],['SURF. TEMP.','40,000 °C'],['DISTANCE','4,100 ly'],['AGE','~1 million years']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','A system of young giant stars, the light source of the nebula'],['The force','Its stellar wind carves the channel that gives the Lagoon its name'],['Company','At least three stars, and the largest has 30 times the mass of the Sun']]},
    {t:'RECORD', rows:[['Where','In the heart of M8, in the constellation Sagittarius'],['Hourglass','Right next to it lies the Hourglass Nebula, a knot of swirling gas'],['Scale note','Symbolic scene: the nebula is more than 100 light-years across']]}
  ],
  facts: ['A single star like this lights a cloud that would take you more than a century to cross at the speed of light.'],
  fict: null
},
lagoa: {
  kind: 'The nebula you can see from the backyard',
  quick: [['DISTANCE','4,100 ly'],['WIDTH','~110 light-years'],['CATALOG','M8'],['CONSTELLATION','Sagittarius'],['BINOCULARS','yes ✓'],['DISCOVERED','1654']],
  sections: [
    {t:'SCALE', rows:[['Size','About 110 by 50 light-years, three times the full Moon in the sky'],['Distance','4,100 light-years, in the Sagittarius arm'],['The channel','The dark band that cuts the nebula is what earned it the lagoon nickname'],['Position here','Symbolic: the cloud surrounds the stars, it orbits nothing']]},
    {t:'RECORD', rows:[['1654','Giovanni Hodierna records it for the first time'],['What it is','Hydrogen lit by newborn stars, with a young cluster in the middle'],['Hourglass','A central region where the gas spirals, sculpted by Herschel 36'],['Bok globules','Dark cocoons of dust where new stars are forming now'],['Where to look','From the southern hemisphere it rides high in the winter sky: in binoculars, an elongated patch']]}
  ],
  facts: ['It is one of the very few emission nebulae visible to the naked eye, and from the southern hemisphere it rides high.', 'The nickname came from the dark band of dust that crosses it and looks like a lagoon seen from above.', 'It lies toward the center of our galaxy: to look at it is to look at the core of the Milky Way.'],
  fict: 'A mandatory target for anyone who buys a first telescope, and one of the most attempted photos in amateur astrophotography.'
},
hd164492: {
  kind: 'The stars that tear the Trifid apart',
  quick: [['TYPE','O7.5 multiple'],['RADIUS','~8 R☉'],['MASS','~20 Suns'],['SURF. TEMP.','35,000 °C'],['DISTANCE','4,100 ly'],['AGE','~300,000 years']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','A system with at least seven stars, at the center of the nebula'],['The role','Their radiation lights the red gas and pushes the dust']]},
    {t:'RECORD', rows:[['Age','Three hundred thousand years: on cosmic scales, they were born yesterday'],['Neighborhood','The Trifid sits less than two degrees from the Lagoon in the sky']]}
  ],
  facts: ['They are so young that they are still clearing the cradle they were born in.'],
  fict: null
},
trifida: {
  kind: 'Three nebulae in one',
  quick: [['DISTANCE','4,100 ly'],['WIDTH','~42 light-years'],['CATALOG','M20'],['PARTS','3 types in one'],['AGE','~300,000 years'],['DISCOVERED','1764']],
  sections: [
    {t:'SCALE', rows:[['Size','About 42 light-years across'],['Distance','4,100 light-years, almost touching the Lagoon'],['The name','Trifid means split in three, for the lanes of dust that cut it']]},
    {t:'RECORD', rows:[['1764','Charles Messier catalogs it as M20'],['Three in one','It is rare for joining the three types: emission in red, reflection in blue and dark dust'],['The red','Hydrogen lit by the central stars'],['The blue','Dust reflecting the light of a neighboring star, like fog in a headlight'],['The black','Lanes of dense dust that divide the nebula and give it its name'],['Hubble','Photographed a 0.75-light-year jet coming out of a forming star inside']]}
  ],
  facts: ['It is the only famous nebula that shows all three types at once: emission, reflection and dark nebula.', 'It sits so close to the Lagoon in the sky that binoculars show both in the same field of view.', 'The dark lanes that divide it are not holes: they are dense dust in front of the light.'],
  fict: 'It was the nebula chosen as one of Hubble\'s first test targets, and became a postcard for posters and covers.'
},
g1nucleo: {
  kind: 'Half a million stars in a handful of light-years',
  quick: [['TYPE','globular cluster'],['RADIUS','~9 R☉ (the largest)'],['STARS','~10 million'],['AGE','12 billion years'],['DISTANCE','2.5 million ly'],['SUSPECT','20,000-sun black hole']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','The center of the brightest cluster in the whole Local Group'],['Density','In the core, stars sit light-weeks apart, not light-years'],['Age','About 12 billion years: stars almost as old as the universe'],['The mystery','The speed of the central stars suggests a mid-sized black hole, extremely rare']]},
    {t:'RECORD', rows:[['Where','Orbiting Andromeda, 130,000 light-years from its center'],['The doubt','Is it a giant globular or the core of a dwarf galaxy devoured by M31?'],['The sky there','A planet there would have thousands of stars brighter than Venus, and almost never night']]}
  ],
  facts: ['It is the brightest globular cluster in the entire Local Group, outshining any in the Milky Way.'],
  fict: null
},
g1enxame: {
  kind: 'Ten million suns packed into a ball',
  quick: [['STARS','~10 million'],['DIAMETER','~90 light-years'],['MASS','7 million Suns'],['AGE','12 billion years'],['DISTANCE','2.5 million ly'],['DISCOVERED','1953']],
  sections: [
    {t:'SCALE', rows:[['Diameter','About 90 light-years for ten million stars'],['Comparison','In that same space, the Sun\'s neighborhood has a few dozen stars'],['Position here','Symbolic: you are inside the swarm, looking around']]},
    {t:'RECORD', rows:[['1953','Nicholas Mayall and Olin Eggen catalog it as the second object on their list'],['The nickname','G1, for globular number 1, the brightest on the Andromeda list'],['Hubble (1994)','Resolved individual stars in it, 2.5 million light-years away'],['The finding','Motion measurements suggest an intermediate-mass black hole at the center']]}
  ],
  facts: ['If the Earth were here, the night sky would have thousands of stars brighter than Venus.', 'It is almost as old as the universe itself: these stars formed before most galaxies got organized.', 'It may not be a cluster: maybe it is the surviving heart of a dwarf galaxy Andromeda swallowed.'],
  fict: null
},
p2buraco: {
  desig: 'P2 · CORE OF ANDROMEDA',
  kind: 'Fifty times the black hole of our galaxy',
  quick: [['TYPE','supermassive black hole'],['MASS','~140 million Suns'],['RADIUS','~1.2 R☉ (horizon)'],['DISTANCE','2.5 million ly'],['NUCLEUS','double (P1 and P2)'],['COMPARISON','50 × Sgr A*']],
  sections: [
    {t:'STRUCTURE', rows:[['Mass','About 140 million suns, against 4.1 million for the Milky Way\'s black hole'],['The disk','A ring of young blue stars dives very close to the horizon'],['The enigma','Nobody knows how stars manage to form under such a gravitational tide']]},
    {t:'RECORD', rows:[['The double nucleus','Hubble saw two cores of light, P1 and P2, where there should be one'],['The explanation','They are not two nuclei: it is a disk of stars in elongated orbits, piling up on one side'],['P2','The spot where the real black hole lives'],['If the galaxies collide','It and Sagittarius A* will circle each other until they become one']]}
  ],
  facts: ['If Andromeda and the Milky Way join, the two central black holes end up becoming one.', 'The ring of young stars around it should not exist: gravity should tear any cloud apart before it becomes a star.'],
  fict: 'It is the galactic center that science fiction most often adopts as a destination, from Mass Effect to countless space operas.'
},
p1disco: {
  desig: 'M31 · ECCENTRIC DISK',
  kind: 'The false second nucleus of Andromeda',
  quick: [['WHAT IT IS','a disk of stars'],['RADIUS','~5 light-years'],['STARS','millions'],['ORBIT','elongated'],['SPEED','1,000 km/s'],['REVEALED','Hubble, 1993']],
  sections: [
    {t:'SCALE', rows:[['Size','A few light-years across, with millions of stars inside'],['Speed','Near the black hole, stars pass at more than a thousand kilometers per second'],['Position here','Symbolic: the disk surrounds the black hole, it does not orbit at a distance']]},
    {t:'RECORD', rows:[['The enigma of 1993','Hubble showed two cores of light in the nucleus, named P1 and P2'],['The solution','Tremaine proposed in 1995: it is a single disk, with elongated orbits'],['Why it looks double','The stars move slower at the farthest point, so they pile up there and form the false second nucleus'],['P2','The smaller core is where the real black hole lives']]}
  ],
  facts: ['Andromeda\'s "second nucleus" is an illusion of perspective: stars piling up in the slow part of the orbit.', 'It is the same effect that makes a comet race past the Sun and linger for centuries at the far point.'],
  fict: null
},
m51uls1: {
  kind: 'A stellar corpse devouring a giant',
  quick: [['TYPE','neutron star or black hole'],['RADIUS','~10 km'],['COMPANION','20-Sun supergiant'],['DISTANCE','28 million ly'],['GALAXY','Whirlpool · M51'],['BRIGHTNESS','ultraluminous in X-rays']],
  sections: [
    {t:'STRUCTURE', rows:[['What it is','A compact object sucking matter from a neighboring giant star'],['The light','The falling gas heats so much that it emits X-rays, and that is what we see from here'],['The trick','The X-ray source is small, so a planet can block it completely']]},
    {t:'RECORD', rows:[['2021','Di Stefano and team detect a 3-hour transit in Chandra\'s X-rays'],['Why it matters','It was the first time anyone searched for planets in X-rays, and it worked'],['The galaxy','It sits in the Whirlpool, the same M51 you can visit at the universe scale']]}
  ],
  facts: ['The idea of hunting planets in X-rays lets us see farther than any other method.'],
  fict: null
},
m51ulsb: {
  kind: 'The planet that survived a supernova',
  quick: [['SIZE','~Saturn'],['RADIUS','~0.84 R♃'],['DISTANCE','28 million ly'],['METHOD','X-ray transit'],['DETECTED','2021'],['LOCAL YEAR','~70 years']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','About 70 years, if the estimated orbit is right'],['The transit','It lasted 3 hours and blacked out the X-rays completely'],['Next chance','Only decades from now, which blocks confirmation']]},
    {t:'RECORD', rows:[['2021','The first planet candidate detected by an X-ray transit'],['The story','If it exists, it was already there when the companion star went supernova, and it survived'],['The distance','28 million light-years, a thousand times farther than any known exoplanet'],['The verdict','Candidate. Science has to wait for the next transit.']]}
  ],
  facts: ['It is the most distant individual object on this map: 28 million light-years.', 'It survived the supernova that created the stellar corpse it orbits today.', 'The light we see left there when the first primates appeared on Earth.'],
  fict: 'A planet orbiting the remains of a dead star in another galaxy: science fiction has not reached that address yet.'
},
/* as galáxias (o card da ficha galviz e da cena de galáxia) */
/* r351 · o que há de especial em alguns aglomerados globulares */
__glob: {"ngc6205":{"kind":"The addressee of our letter","facts":["In 1974 the Arecibo radio telescope sent a message here on behalf of humankind. It arrives some 24,000 years from now, and by then the cluster will have moved out of the way.","Edmond Halley, the one with the comet, found it in 1714."],"fict":"The message was written by Frank Drake with help from Carl Sagan, who later imagined the answer in Contact."},"ngc6656":{"kind":"The brightest after the two giants of the south","facts":["It was one of the first globular clusters seen through a telescope, in 1665.","There is a planetary nebula inside it, a great rarity in a swarm like this."]},"ngc6121":{"kind":"The globular cluster closest to us","facts":["One of the oldest known planets lives here, nicknamed Methuselah: some 12.7 billion years old, orbiting a pulsar and a white dwarf.","In our sky it sits right next to Antares, in Scorpius."]},"ngc5272":{"kind":"Half a million stars, hundreds of them pulsating","facts":["It has more known variable stars than almost any other: over 270.","It was the first object Charles Messier discovered on his own, in 1764."]},"ngc5904":{"kind":"One of the oldest and largest","facts":["Gottfried Kirch found it in 1702 while looking for a comet.","On a dark night, people with good eyesight find it with no instrument at all."]},"ngc7078":{"kind":"One of the tightest cores known","facts":["Its center has already collapsed: few places in the galaxy hold so many stars so close together.","The first planetary nebula inside a cluster was found in it, Pease 1, in 1928."]},"ngc6341":{"kind":"Made almost without metals","facts":["Its stars were born with two hundred times less metal than the Sun: the universe had not yet had time to make more."]},"ngc6093":{"kind":"Full of stars that grew young again","facts":["In May 1860 a star here went nova and for a few days outshone the whole cluster.","It is so crowded that stars merge and turn blue and young again."]},"ngc6715":{"kind":"It came from another galaxy","facts":["It is not ours: it is the heart of the Sagittarius dwarf galaxy, which the Milky Way is swallowing.","Messier cataloged it in 1778 without knowing it was the first cluster of another galaxy ever seen."]},"ngc6397":{"kind":"The second closest, with a collapsed center","facts":["Here Hubble saw the end of the line: the faintest stars that still manage to light up.","Instead of one big black hole, its center holds a swarm of small remnants."]},"ngc2419":{"kind":"The intergalactic wanderer","facts":["It is farther away than the Magellanic Clouds, and for a long time it was thought not to belong to our galaxy at all.","One lap around the Milky Way takes it some three billion years."]},"pal5":{"kind":"It is coming apart","facts":["Two tails of stars torn from it stretch over more than 20 degrees of sky.","The math calls for more than a hundred black holes hidden inside it, hastening the end."]},"ter5":{"kind":"The pulsar nest","facts":["It holds dozens of pulsars, among them the fastest known: 716 turns per second.","It has stars of very different ages: perhaps it is a leftover piece from the making of the galaxy’s bulge."]},"ngc3201":{"kind":"Where a black hole was caught in silence","facts":["In 2018 a star here was seen swaying around nothing: a quiet black hole, the first found this way in a cluster.","It orbits the galaxy the opposite way to most."]},"ngc2808":{"kind":"Three generations in one swarm","facts":["All the stars of a cluster were supposed to be born together. Here Hubble found three different batches, and the idea fell."]}},
__satg: {"sagittarius":{"kind":"Being swallowed right now","sec":{"t":"THE FALL","rows":[["The trail","The tide of the Milky Way has already pulled out a ribbon of its stars that wraps around the whole galaxy: the Sagittarius Stream"],["The orbit","It passes almost over the poles of our galaxy, and has crossed the disk a few times already"],["The end","It should be gone within a billion years. Its stars will stay here, mixed with ours"]]},"facts":["It was only found in 1994, by Rodrigo Ibata, Mike Irwin and Gerry Gilmore: it sits on the far side of the galactic center, hidden behind the bulge.","Its last passage still echoes around here: in 2018 Gaia saw stars near the Sun swaying from a push hundreds of millions of years old.","The cluster M54 lives in its heart. Messier cataloged it in 1778 without knowing he was looking at another galaxy."]},"sculptor":{"kind":"The first dwarf found around our own","facts":["Harlow Shapley found it in 1937, on a plate taken in South Africa. No catalog had a galaxy like that one: small, round, without gas and with hardly any light.","It holds the most metal-poor star ever seen outside the Milky Way, AS0039: it must have been born from the remains of one of the first stars in the universe."]},"fornax":{"kind":"A dwarf with clusters of its own","facts":["It has six globular clusters of its own, far too many for its size. The largest, NGC 1049, was discovered before the galaxy itself.","It has young generations among the old ones: it was one of the last dwarfs around here to stop making stars."]},"draco":{"kind":"Almost nothing but dark matter","facts":["Its stars move too fast for the little light they give. To keep them from flying apart there must be far more matter than we see.","In 1961 Walter Baade and Henrietta Swope found more than 260 variable stars here, and used them to measure the distance."]},"ursaminor":{"kind":"Did it all in one go","facts":["Almost all of its stars were born in a single batch, at the beginning of the universe. After that, nothing more.","It was discovered in 1955, on the plates of the great Palomar sky survey."]},"carina":{"kind":"Born in three batches","facts":["It made stars in waves, with billions of years of rest in between: some 13, 7 and 3 billion years ago.","It was found in 1977 and is losing stars to the tide of the Milky Way."]},"sextans":{"kind":"Large, thin and almost invisible","facts":["It was the eighth known satellite, in 1990, and only showed up when machines began counting the stars on photographic plates: no eye had noticed it.","It is wider than the Sculptor Dwarf and gives some seven times less light."]},"leo1":{"kind":"Hidden in the glare of Regulus","facts":["In the sky it sits right next to Regulus, the brightest star in Leo, and so it was only seen by eye, through a telescope, in the 1990s.","Most of its stars were born between 6 and 2 billion years ago: young, for a dwarf of this kind."]},"leo2":{"kind":"The one that got away, so far","facts":["In two nights the Subaru telescope counted 82,000 stars in it.","Almost all of them are old and in place: the Milky Way has not managed to pull it apart yet."]},"canesvenatici1":{"kind":"It opened the season of discoveries","facts":["It came in 2006, from the Sloan digital sky survey. Within a few years the list of satellites of our galaxy had doubled.","One in twenty of its stars is only 1 or 2 billion years old, and all of those are in the core."]},"crater2":{"kind":"Huge and almost transparent","facts":["In the sky it is twice as wide as the Moon, and even so it was only found in 2016: its light is too thin.","Its stars move more slowly than almost any others, and that still has no settled explanation."]},"antlia2":{"kind":"The size of the Large Cloud, with a ten-thousandth of its light","facts":["It was found in 2018 with Gaia, behind the disk of our galaxy. It was the most diffuse galaxy ever seen.","Its size gives away the ending: the tide of the Milky Way is stretching it, and it will become one more stellar stream."]},"segue1":{"kind":"A galaxy with the light of 300 Suns","facts":["A single red giant can outshine this entire galaxy.","Its stars have some 300 times less metal than the Sun: they were born when the universe had almost no metal at all."]},"willman1":{"kind":"Named after the person who found it","facts":["Besides the Magellanic Clouds, it is the only satellite named after a person: Beth Willman, who found it in 2005.","It was the faintest galaxy known, and for years people argued whether it was a galaxy at all or just a cluster."]},"reticulum2":{"kind":"The galaxy of gold","facts":["Seven in every ten of its stars have extra gold and europium. A single collision of two neutron stars may have seeded the whole galaxy.","It hitched a ride here: it was a satellite of the Large Magellanic Cloud."]},"eridanus2":{"kind":"The most distant of them all","facts":["It is the smallest known galaxy with a star cluster of its own, and the cluster sits very close to its center.","It is so far away that people still debate how many times it has come by."]},"tucana3":{"kind":"Being unraveled","facts":["Two tails of stars come out of it, one on each side: the tide of our galaxy pulling apart one of the smallest neighbors."]},"bootes1":{"kind":"A galaxy fainter than a star","facts":["Rigel, the foot of Orion, alone outshines this entire galaxy."]},"triangulum2":{"kind":"A thousand stars or so, and nothing else","facts":["It was found in 2015, in images from the Pan-STARRS telescope in Hawaii. It is hard to tell apart from a handful of loose stars."]},"hercules1":{"kind":"Long as a cigar","facts":["It is about three times longer than it is wide. The suspect is the tide of the Milky Way, but the measurements do not agree yet.","Almost all of its stars are more than 12 billion years old."]},"bootes3":{"kind":"The ghost of a galaxy","facts":["It may no longer be a galaxy: its stars are drifting apart from one another.","The Styx stream, a thread of stars crossing the halo, is probably its own."]},"m32":{"kind":"The core of what used to be a large galaxy","facts":["According to a 2018 calculation, it was the third largest galaxy in the neighborhood. Andromeda swallowed it about 2 billion years ago, and this is the core that was left.","In every photo of Andromeda it is the bright little ball stuck to the disk. Guillaume Le Gentil saw it in 1749.","At its center the stars are packed so tightly that 30 million Suns would fit in a cube three light-years across."]},"ngc205":{"kind":"The last number in Messier's catalog","facts":["Messier drew it next to Andromeda in 1773 and left it off his list. It only became M110 in 1967.","Caroline Herschel found it on her own in 1783, unaware of Messier's drawing.","It is one of the few that sit behind Andromeda. Almost all the others are on our side."]},"ngc185":{"kind":"It was making stars until recently","facts":["It has clusters of young stars, which is rare in a galaxy of this type.","Its center glows a little like that of an active galaxy. If it really is one, it is the closest to Earth."]},"ngc147":{"kind":"The sky neighbor of NGC 185","facts":["In the sky the two are one degree apart, and for a long time they were thought to be a pair.","It has no gas left: its last large batch of stars was born some 3 billion years ago."]},"ic10":{"kind":"The star factory of the neighborhood","facts":["It is the only galaxy in the Local Group having a starburst: it makes stars much faster than normal for its size.","It hides behind the disk of the Milky Way. Until 1996 nobody was sure it really was a neighbor."]},"andromeda1":{"kind":"The first dwarf found around Andromeda","facts":["Sidney van den Bergh found it on plates taken in 1970 at Mount Palomar, and soon after that, II and III.","Hubble found a globular cluster of its own in it."]},"andromeda2":{"kind":"Two galaxies that became one","facts":["In 2014 a river of stars turned up inside it that has only one explanation: two dwarfs collided and blended.","Because of the collision it spins around its long axis, like a pencil rolling on a table."]},"andromeda7":{"kind":"The brightest dwarf of its type over there","facts":["The Karachentsevs, a married couple, found it in 1998. It also goes by Cassiopeia Dwarf.","In the sky it is close to the disk of the Milky Way, and the dust here makes it look redder."]},"andromeda12":{"kind":"Arriving for the first time","facts":["It falls toward Andromeda so fast that this is probably its first visit to the Local Group."]},"andromeda14":{"kind":"Maybe just passing through","facts":["Its speed is right at the limit of what Andromeda can hold on to. It may pass by and leave."]},"andromeda18":{"kind":"Alone, far behind Andromeda","facts":["It stopped making stars even though it lives in isolation, which is odd. One idea is that it once grazed Andromeda and was thrown far away."]},"andromeda19":{"kind":"The most spread-out dwarf known","facts":["It spreads the light of a million Suns over more space than galaxies a thousand times brighter.","Nine out of ten of its stars were born more than 9 billion years ago."]},"andromeda35":{"kind":"The faintest of all Andromeda's satellites","facts":["It was found in 2025 in a sky survey and confirmed with Hubble.","Its stars were not all born together. In dwarfs this size around our galaxy, they were."]},"pegasus5":{"kind":"Found by an amateur","facts":["The Italian Giuseppe Donatiello spotted it in 2022 while looking through public images of a sky survey.","It has almost no metal: it may be a leftover from the first galaxies in the universe."]},"andromeda36":{"kind":"The newest on the list","facts":["It was published in June 2026. It was found by Giuseppe Donatiello, an amateur astronomer, looking through public images.","In the sky it is almost a perfect circle."]},"pisces7":{"kind":"A satellite's satellite","facts":["It probably circles Triangulum, which in turn probably circles Andromeda.","In 2020 it was the first Local Group galaxy discovered by an amateur astronomer, Giuseppe Donatiello."]},"andromeda22":{"kind":"Named after Andromeda, belongs to Triangulum","facts":["In the sky and in the calculations it is much closer to Triangulum than to Andromeda: it was the first satellite found there."]},"lgs3":{"kind":"Halfway between two types","facts":["It still has some gas and young stars, but it has almost stopped: it looks like an irregular galaxy turning into an old dwarf."]}},   /* r354 · as galáxias satélites */
__gal: {
  co_sagittarius: {"desig":"STELLAR STREAM · AROUND THE GALAXY","kind":"The trail of a galaxy being swallowed","quick":[["WHOSE IT IS","Sagittarius Dwarf"],["IT WRAPS","the whole galaxy"],["FARTHEST HERE","~170,000 ly"],["FOUND IN","2002 and 2003"]],"sections":[{"t":"THE TRAIL","rows":[["Where it comes from","At each passage the tide of the Milky Way pulls stars out of the dwarf. They keep to the same orbit, some ahead and some behind, and become a ribbon"],["Upright","The ribbon passes almost over both poles of the galaxy, side-on to the disk"],["The end","Within a billion years there will be no galaxy left, only the ribbon"]]},{"t":"THE DRAWING","rows":[["The path","The one measured across the whole sky with the Gaia satellite"],["The stars","Drawn at random around the path, with the width of the ribbon: some 100,000 real ones have been counted"],["What is missing","The trailing arm goes on to some 300,000 light-years from the Sun, along a stretch this path does not cover"]]}],"facts":["Donald Lynden-Bell predicted the stream in 1995, just by looking at where some globular clusters were.","The leading arm splits into two ribbons side by side, and the reason is not clear yet."]},
  co_orfa: {"desig":"STELLAR STREAM · IN THE HALO","kind":"A trail without an owner","quick":[["WHOSE IT IS","nobody knows"],["MEASURED STRETCH","some 320,000 ly"],["CLOSEST","~53,000 ly"],["OTHER NAME","Orphan-Chenab"]],"sections":[{"t":"THE TRAIL","rows":[["The name","When it was found, in 2006, there was no galaxy at the end of it. There still is not"],["Two became one","In 2018 the Chenab stream showed up in the south. It was the same ribbon, only bent"],["What bent it","The pull of the Large Magellanic Cloud, which passed nearby. The bend became a scale: it was used to weigh the Cloud"]]}],"facts":["Adding up the light of the whole ribbon, the owner was a galaxy much like the Draco Dwarf. Nothing else of it is left in sight.","Grus II travels the same path. By the orbit calculations it must have arrived together with the owner, and was orphaned too."]},
  co_gd1: {"desig":"STELLAR STREAM · NEAR THE SUN","kind":"A thread of stars with gaps","quick":[["WHOSE IT IS","a cluster that is gone"],["IN THE SKY","some 100 degrees"],["CLOSEST","~25,000 ly"],["FOUND IN","2006"]],"sections":[{"t":"THE THREAD","rows":[["What it was","A globular cluster that the tide of the galaxy took apart completely: not even the core is left"],["The gaps","The thread has holes and a spur coming out of its side, as if something heavy had passed through it"],["The suspect","Nothing visible nearby explains it. It may have been a clump of dark matter"]]}],"facts":["It is one of the thinnest streams known, and that turned it into a detector: anything that passes nearby leaves a mark.","It runs against the rotation of the rest of the galaxy."]},
  cassiopeiaa: {"desig":"SUPERNOVA REMNANT · 11,000 LY","kind":"The explosion nobody watched","quick":[["DISTANCE","~11,000 ly"],["WIDTH","~16 ly"],["AGE","~350 years"],["IT WAS","a giant star"]],"sections":[{"t":"WHO SAW IT","rows":[["Almost no one","The light got here around 1670 and there is no sure record of it: the dust on the way must have dimmed the show"],["A clue","In August 1680 John Flamsteed noted a faint star almost in this spot. It was never found again"],["The echo","The light of the blast bounced off dust clouds and arrived late. Three centuries later it told what kind of supernova it was"]]},{"t":"WHAT IS LEFT","rows":[["The shell","It grows at about 5,000 km per second: photos from different years show the change"],["The jets","Two jets on opposite sides carry the fastest pieces, at up to 14,000 km per second"],["At the center","A neutron star, found in 1999"]]}],"facts":["It was the first official image of the Chandra space telescope, in 1999, and the neutron star showed up right there.","In radio it is one of the brightest things in the whole sky, and to the naked eye there is nothing to see."]},
  tycho: {"desig":"SUPERNOVA REMNANT · 10,400 LY","kind":"The star that broke Aristotle’s sky","quick":[["DISTANCE","~10,400 ly"],["WIDTH","~24 ly"],["EXPLODED","November 1572"],["BRIGHTNESS","−4, like Venus"]],"sections":[{"t":"WHO SAW IT","rows":[["Tycho Brahe","On November 11, 1572 he saw in Cassiopeia a star that did not exist. He says he asked passers-by whether they saw it too"],["The heresy","The sky of the stars had been unchangeable since Aristotle. Tycho measured it and showed it was farther than the Moon"],["How long it lasted","It shone like Venus and faded from naked-eye view only in early 1574"]]},{"t":"WHAT IS LEFT","rows":[["The cause","A white dwarf that grew too heavy and blew up whole: nothing was left at the center"],["The shell","The shock wave moves at some 4,000 to 5,000 km per second"],["The proof","In 2008 the light of the blast, reflected off a cloud, arrived again and confirmed its type"]]}],"facts":["Tycho’s book was called De nova stella, on the new star: that is where the word nova comes from, and supernova after it.","Tycho was 25, and this star made up his mind to spend his life measuring the sky."],"fict":"Some see in it the star Bernardo points to in the first scene of Hamlet, and Edgar Allan Poe put it in the poem Al Aaraaf."},
  kepler: {"desig":"SUPERNOVA REMNANT · 16,000 LY","kind":"The last one anybody saw in our galaxy","quick":[["DISTANCE","~16,000 ly"],["WIDTH","~17 ly"],["EXPLODED","October 1604"],["BRIGHTNESS","−2.5, like Jupiter"]],"sections":[{"t":"WHO SAW IT","rows":[["October 9, 1604","In Italy someone notices a new star in Ophiuchus, right where Mars, Jupiter and Saturn stood together"],["Kepler","Clouds over Prague hold him back until the 17th. Then he follows it for a year and writes a book about it"],["How long it lasted","About 18 months to the naked eye, and over three weeks visible even by day"]]},{"t":"WHAT IS LEFT","rows":[["The bright side","To the northwest the shell hits gas that was already there and shines more"],["The ears","Two tips stick out of the shell on opposite sides, and nobody is sure why"],["The distance","Poorly known: the measurements run from 10,000 to over 20,000 light-years"]]}],"facts":["It is the latest supernova in the Milky Way seen with the naked eye beyond any doubt: more than four centuries of waiting so far.","The next one humankind saw without a telescope was in 1987, and in another galaxy."]},
  sn1006: {"desig":"SUPERNOVA REMNANT · 7,100 LY","kind":"The brightest star ever recorded","quick":[["DISTANCE","7,100 ly"],["WIDTH","~62 ly"],["EXPLODED","May 1, 1006"],["BRIGHTNESS","−7.5: 16 times Venus"]],"sections":[{"t":"WHO SAW IT","rows":[["In Egypt","Ali ibn Ridwan describes it as round, two and a half to three times the size of Venus, low in the south"],["In China","The records say that at night one could see things on the ground by its light"],["In Switzerland","The monks of St. Gallen note it for three months, skimming the horizon"],["In Brazil","Here it passed high in the sky. If anyone told the story, it did not reach us"]]},{"t":"WHAT IS LEFT","rows":[["The size","In the sky it covers as much as the full Moon, but it is too faint for the eye"],["The two arcs","Northeast and southwest glow because of electrons sped up almost to the speed of light"],["Found again","Only in 1965 did the Parkes radio telescope, in Australia, recognize what was left of it"]]}],"facts":["No other star in written history has shone so bright in Earth’s sky.","There are reports that it was visible by day and cast shadows at night."]},
  hiades: {"desig":"OPEN CLUSTER · 153 LY","kind":"The V of the Bull’s face, the cluster closest to us","quick":[["DISTANCE","153 ly"],["STARS","a few hundred"],["AGE","~625 million years"],["NAKED EYE","yes ✓"]],"sections":[{"t":"STAR BY STAR","rows":[["What you see","464 stars from the Gaia catalog, each at its measured position, with its true depth. Turn around it"],["Who gets in","Only those that move together: the speed through space is the same for all"],["Aldebaran","It looks like part of the V, but it stands in front, 65 light-years away"]]},{"t":"RECORD","rows":[["The yardstick","Being the closest, it was the first rung of the ladder used to measure the universe"],["Falling apart","A third of its stars are already too far out for the group to hold"],["The planet","Ain, one of the Bull’s eyes, has a gas giant around it: the first one found in an open cluster"]]}],"facts":["In mythology they are the daughters of Atlas weeping for their brother Hyas, and their return to the sky announced the rain.","Homer puts them on the shield of Achilles, beside the Pleiades and Orion."],"fict":"In The King in Yellow, by Robert Chambers, Cassilda’s song tells of the songs that the Hyades shall sing."},
  presepio: {"desig":"OPEN CLUSTER · 600 LY","kind":"The smudge Galileo broke into stars","quick":[["DISTANCE","~600 ly"],["STARS","over a thousand"],["AGE","~650 million years"],["NAKED EYE","a mist ✓"]],"sections":[{"t":"STAR BY STAR","rows":[["What you see","647 stars from the Gaia catalog at their measured positions. The depth of each one is less certain than in the Hyades"],["Who gets in","Only those that move together across the sky"],["The red ones","The few orange ones are giants: stars already near the end"]]},{"t":"RECORD","rows":[["1609","Galileo points his telescope and the mist becomes forty stars"],["Before him","Aratus called it a little mist, three centuries before Christ, and Hipparchus a little cloud"],["The sisters","It shares the age and the motion of the Hyades: maybe both were born from the same cloud"],["The planets","In 2012 the first two planets of Sun-like stars ever found in a cluster came from here"]]}],"facts":["Praesepe means manger: the two stars beside it are the little donkeys eating from it."]},
  duplo: {"desig":"OPEN CLUSTER · 7,500 LY","kind":"Two young clusters side by side","quick":[["DISTANCE","~7,500 ly"],["AGE","~14 million years"],["BLUE STARS","over 300 in each"],["NAKED EYE","two smudges ✓"]],"sections":[{"t":"STAR BY STAR","rows":[["What you see","The 827 brightest stars of the two, from the Gaia catalog, at their measured place in the sky"],["The depth","It is drawn at random: at this distance not even Gaia can tell who is in front of whom"],["Between the two","About 60 light-years as seen from here. How far one is behind the other is not really known"]]},{"t":"RECORD","rows":[["The two","NGC 869 and NGC 884, with 4,700 and 3,700 times the mass of the Sun"],["Coming our way","Both approach us at almost 40 km per second"],["Hipparchus","He noted the smudge around 130 BC"],["From Brazil","It shows up low on the northern horizon at the end of the year"]]}],"facts":["When these stars were born, the dinosaurs had been gone for some 50 million years.","Messier left them out of his famous list and never said why."]},
  joias: {"desig":"OPEN CLUSTER · 6,500 LY","kind":"The gemstones beside the Southern Cross","quick":[["DISTANCE","~6,500 ly"],["AGE","~14 million years"],["STARS","over a thousand"],["NAKED EYE","yes, from the south ✓"]],"sections":[{"t":"STAR BY STAR","rows":[["What you see","The 260 brightest stars, from the Gaia catalog, at their measured place in the sky"],["The red stone","Among the blue ones, a red supergiant: DU Crucis"],["The depth","It is drawn at random: at this distance not even Gaia can tell who is in front of whom"]]},{"t":"RECORD","rows":[["How to find it","One degree from Mimosa, an arm of the Southern Cross: to the naked eye it looks like a single star"],["1751","Lacaille, in Cape Town, is the first to see that the star is a heap of them"],["The name","In the next century John Herschel compared it to a piece of jewellery"],["The catalog","NGC 4755, or the Kappa Crucis cluster"]]}],"facts":["The Greek letter kappa of the Southern Cross was given to the whole group: to the naked eye it looks like a single star."]},
  /* r351 · as galáxias famosas e os aglomerados de galáxias que só existem no mapa 1:1 */
  m81: {"desig":"GALAXY · 11.8 MILLION LY","kind":"The perfect spiral next to the Big Dipper","quick":[["DISTANCE","11.8 million ly"],["DIAMETER","~90,000 ly"],["BLACK HOLE","70 million Suns"],["NEIGHBOR","M82"]],"sections":[{"t":"RECORD","rows":[["1774","Johann Bode finds two smudges on the same night in Berlin: this one and M82"],["The design","Thin, unbroken arms from the center to the edge: this is the spiral textbooks like to show"],["The group","It leads a group of more than 30 galaxies, next door to our Local Group"],["The supernova","SN 1993J, one of the brightest of the century seen from the northern hemisphere, went off here"]]}],"facts":["Its pull on M82 was so strong that it lit the whole neighbor up with new stars.","People with exceptional eyesight, under very dark skies, swear they have seen it without a telescope: that would make it the most distant object ever seen with the naked eye."]},
  m82: {"desig":"GALAXY · 11.5 MILLION LY","kind":"The galaxy that is on fire","quick":[["DISTANCE","11.5 million ly"],["DIAMETER","~40,000 ly"],["NEW STARS","10× faster than here"],["NEIGHBOR","M81"]],"sections":[{"t":"THE SUPERWIND","rows":[["The blaze","Its center makes stars about ten times faster than the whole Milky Way"],["The wind","So many stars exploding together blow the gas out in two red jets of hydrogen, standing upright on the disk"],["The cause","A close brush with M81, a few hundred million years ago"],["The price","At this rate the fuel runs out within a few tens of millions of years"]]}],"facts":["On January 21, 2014 a class of students in London, in a ten-minute lesson with clouds closing in, found SN 2014J here, the closest supernova of its kind in decades.","Seen from the side it looks like a cigar: hence the nickname."]},
  centaurusa: {"desig":"GALAXY · 12.4 MILLION LY","kind":"The galaxy that swallowed another","quick":[["DISTANCE","12.4 million ly"],["DIAMETER","~90,000 ly"],["BLACK HOLE","55 million Suns"],["BINOCULARS","yes, from Brazil ✓"]],"sections":[{"t":"WHAT HAPPENED","rows":[["The band","The dark strip across it is what is left of a swallowed spiral"],["The monster","The black hole at the center is eating those leftovers and spits out two jets at nearly the speed of light"],["The lobes","In radio, the jets swell into clouds more than a million light-years long: in our sky they would span some fifteen full Moons side by side"]]},{"t":"RECORD","rows":[["1826","James Dunlop discovers it from Parramatta, Australia"],["1949","It is one of the first radio sources in the sky tied to a galaxy"],["2021","The same telescope that photographed the shadow of a black hole shows the root of its jet"]]}],"facts":["It is the nearest galaxy to us with an active black hole.","From Brazil it passes almost overhead, and binoculars under a dark sky already show the smudge."]},
  m83: {"desig":"GALAXY · 15 MILLION LY","kind":"The barred one seen face on","quick":[["DISTANCE","15 million ly"],["DIAMETER","~55,000 ly"],["SUPERNOVAE","6 in one century"],["CONSTELLATION","Hydra"]],"sections":[{"t":"RECORD","rows":[["1752","Nicolas de Lacaille finds it from the Cape of Good Hope: the first galaxy discovered outside our Local Group"],["The bar","A bar of stars in the middle channels gas to the center, which never goes dark"],["The explosions","Six supernovae between 1923 and 1983: few galaxies have put on such a show"],["The mirror","Our galaxy, seen from above, should look like it, at twice the size"]]}],"facts":["It is half as wide as the Milky Way and makes stars even faster."]},
  m101: {"desig":"GALAXY · 21 MILLION LY","kind":"A giant, lopsided spiral","quick":[["DISTANCE","21 million ly"],["DIAMETER","~170,000 ly"],["STARS","~1 trillion"],["CONSTELLATION","Ursa Major"]],"sections":[{"t":"RECORD","rows":[["1781","Pierre Méchain finds it, and Messier puts it in his catalog at the last minute"],["Lopsided","The center is off center: passing neighbors pulled the disk to one side"],["The nurseries","Gas clouds so large that they earned their own numbers in the NGC catalog"],["2011","SN 2011fe is caught a few hours after exploding: it became the yardstick for supernovae of its kind"],["2023","SN 2023ixf, found by the Japanese amateur Koichi Itagaki, was seen through backyard telescopes around the world"]]}],"facts":["Almost two Milky Ways would fit side by side across its disk."]},
  ngc253: {"desig":"GALAXY · 11.4 MILLION LY","kind":"The silver coin of the southern sky","quick":[["DISTANCE","11.4 million ly"],["DIAMETER","~90,000 ly"],["BINOCULARS","yes, from Brazil ✓"],["CENTER","in a burst of new stars"]],"sections":[{"t":"RECORD","rows":[["1783","Caroline Herschel comes across it while hunting comets"],["On its side","Tilted by 78 degrees, it looks like a coin almost edge on, sprinkled with dust"],["The burst","The core makes stars nonstop and blows gas outward, like M82’s"],["The group","It is the largest in the Sculptor Group, one of the closest to ours"]]}],"facts":["After the Magellanic Clouds it is one of the easiest galaxies to find from Brazil: it rides high in the spring sky."]},
  m87: {"desig":"GALAXY · 54 MILLION LY","kind":"Home of the black hole in the photograph","quick":[["DISTANCE","54 million ly"],["DIAMETER","~120,000 ly"],["BLACK HOLE","6.5 billion Suns"],["THE JET","5,000 ly"]],"sections":[{"t":"THE PHOTOGRAPH","rows":[["April 10, 2019","The first image of the shadow of a black hole is the one at the center of this galaxy, taken by eight observatories linked as a telescope the size of the Earth"],["The size","The shadow is larger than the whole Solar System out past Pluto"],["The jet","A blue thread 5,000 light-years long leaves the center at nearly the speed of light. Heber Curtis saw it in 1918 and could not explain it"],["The swarms","More than 12,000 globular clusters around it; the Milky Way has about 170"]]},{"t":"RECORD","rows":[["1781","Charles Messier logs it while looking for comets"],["Address","The heart of the Virgo cluster"],["The shape","A giant elliptical: a ball of old stars with almost no gas"]]}],"facts":["It weighs trillions of Suns, and almost none of that shines.","The 2019 image was built from about five petabytes of data, which traveled by plane on hard drives."],"fict":"The story goes that the hero Ultraman comes from Nebula M78 by mistake: the 1966 script said M87 and the printers swapped the digits. In 2022 the theme song of Shin Ultraman was called M87, to set things right."},
  ngc1365: {"desig":"GALAXY · 60 MILLION LY","kind":"A letter Z of stars, 200,000 light-years wide","quick":[["DISTANCE","60 million ly"],["DIAMETER","~200,000 ly"],["BLACK HOLE","spins near the limit"],["ADDRESS","Fornax"]],"sections":[{"t":"RECORD","rows":[["The bar","A straight bridge of stars crosses the center, and an arm leaves from each end"],["The spin","In 2013 two X-ray telescopes measured the spin of its black hole: almost as fast as physics allows"],["The nursery","JWST photographed the ring of very young clusters around the center"],["Address","One of the big ones in the Fornax cluster, in the southern sky"]]}],"facts":["It is twice as wide as the Milky Way, which is barred too."]},
  ngc4565: {"desig":"GALAXY · 39 MILLION LY","kind":"A galaxy seen exactly edge on","quick":[["DISTANCE","39 million ly"],["DIAMETER","~170,000 ly"],["TILT","87°"],["CONSTELLATION","Coma Berenices"]],"sections":[{"t":"RECORD","rows":[["1785","William Herschel discovers it"],["The profile","A disk as thin as a needle, with a lump in the middle and a line of dust along it"],["The mirror","This is how the Milky Way should look from the side"],["The lump","The boxy bulge gives away a hidden bar, like ours"]]}],"facts":["If its disk were one meter wide, it would be as thick as a finger."]},
  antenas: {"desig":"COLLIDING GALAXIES · 65 MILLION LY","kind":"Our future, seen from outside","quick":[["DISTANCE","~65 million ly"],["END TO END","~380,000 ly"],["GALAXIES","2, becoming 1"],["CONSTELLATION","Corvus"]],"sections":[{"t":"THE CRASH","rows":[["The two","NGC 4038 and NGC 4039 were separate spirals more than a billion years ago"],["The antennae","As they passed, gravity tore off two tails of stars, long and curved like the feelers of an insect"],["The swarms","Where the gas of the two collides, more than a thousand star clusters were born"],["The end","In a few hundred million years the two centers become one, and what is left is an elliptical"]]}],"facts":["It is a rehearsal of what awaits the Milky Way and Andromeda.","Even in a crash like this almost no star touches another: the space between them is too vast."]},
  quinteto: {"desig":"GALAXY GROUP · 290 MILLION LY","kind":"Five galaxies, and one is a gatecrasher","quick":[["DISTANCE","290 million ly"],["GALAXIES","4 real ones, 1 in front"],["THE SHOCK","3 million km/h"],["PORTRAIT","JWST · 2022"]],"sections":[{"t":"THE TRICK","rows":[["The gatecrasher","NGC 7320, the bluest of the five in the photos, is about 40 million light-years away: seven times closer. Here, in the real place, only the other four exist"],["The four","They have been passing through each other for hundreds of millions of years, and the tails of stars count each passage"],["The shock","One of them is entering the group at 3 million km/h, and the blow to the gas lights up a wall larger than the Milky Way"]]},{"t":"RECORD","rows":[["1877","Édouard Stephan discovers them from Marseille: the first compact group known"],["2022","Their mosaic was among the first images from JWST, at 150 million pixels"]]}],"facts":["The light we see left there before the dinosaurs."],"fict":"In It’s a Wonderful Life, from 1946, the angels talking in the sky at the opening of the film are the galaxies of the quintet, blinking."},
  cartwheel: {"desig":"GALAXY · 500 MILLION LY","kind":"The target after the shot","quick":[["DISTANCE","500 million ly"],["DIAMETER","~150,000 ly"],["THE HIT","~400 million years ago"],["CONSTELLATION","Sculptor"]],"sections":[{"t":"BULLSEYE","rows":[["What happened","A smaller galaxy went right through the middle of this one"],["The rim","The blow opened a wave, like a stone in water: a ring of new stars that is still growing"],["The spokes","Between the rim and the hub are the lines that give it its name, the spiral arms coming back"],["The culprit","It is probably one of the neighbors that show up beside it"]]},{"t":"RECORD","rows":[["1941","Fritz Zwicky discovers it"],["2022","JWST sees through its dust"]]}],"facts":["The rim is one and a half times as wide as the Milky Way."]},
  agvirgem: {"desig":"GALAXY CLUSTER · 54 MILLION LY","kind":"The capital of our region of the universe","quick":[["DISTANCE","54 million ly"],["GALAXIES","more than 1,300"],["WIDTH","~11 million ly"],["IN THE MIDDLE","M87"]],"sections":[{"t":"WHAT IT IS","rows":[["The place","The largest gathering of galaxies near us, and the center of our supercluster"],["What you see","Each point around is a real galaxy at its measured position. Those of Virgo are placed at the distance of the cluster, spread over its width"],["The pull","The whole Local Group, Milky Way included, is slowed down in the expansion of the universe because of it"],["The gas","Between the galaxies there is more hot gas, at millions of degrees, than matter in all of their stars"]]}],"facts":["From home it spreads over some ten degrees of sky: your closed fist at arm’s length.","Sixteen objects in Messier’s catalog are galaxies from here."]},
  agfornalha: {"desig":"GALAXY CLUSTER · 62 MILLION LY","kind":"The small, dense one of the southern sky","quick":[["DISTANCE","62 million ly"],["GALAXIES","~60 large"],["WIDTH","~5 million ly"],["RESIDENT","NGC 1365"]],"sections":[{"t":"WHAT IT IS","rows":[["The place","The second richest cluster within 100 million light-years, after Virgo"],["The age","Compact and quiet: its galaxies have already settled, while Virgo’s are still arriving"],["From Brazil","It sits in the southern sky and rides high on summer nights"]]}],"facts":["A second group, around NGC 1316, is falling into it right now."]},
  agperseu: {"desig":"GALAXY CLUSTER · 240 MILLION LY","kind":"Where a black hole sings","quick":[["DISTANCE","240 million ly"],["GALAXIES","more than a thousand"],["IN THE MIDDLE","NGC 1275"],["THE NOTE","B flat"]],"sections":[{"t":"THE LOWEST NOTE","rows":[["The sound","The black hole of the central galaxy pushes the gas of the cluster in waves: they are real sound waves"],["The note","A B flat 57 octaves below middle C. Each wave takes some ten million years to go by"],["2003","The Chandra X-ray telescope sees the waves"],["2022","NASA raises the sound to human hearing, and the recording goes around the world"]]}],"facts":["It is the brightest galaxy cluster in the sky in X-rays."]},
  agcoma: {"desig":"GALAXY CLUSTER · 321 MILLION LY","kind":"Where dark matter was discovered","quick":[["DISTANCE","321 million ly"],["GALAXIES","more than a thousand"],["WIDTH","~16 million ly"],["DARK MATTER","~90%"]],"sections":[{"t":"THE SUM THAT DID NOT ADD UP","rows":[["1933","Fritz Zwicky measures the speed of the galaxies here: far too fast. With the weight of what shines, the cluster should have come apart long ago"],["The name","He concludes that matter is missing and calls it dark matter. For forty years nobody takes him seriously"],["Today","The sum still stands: some nine tenths of its mass shines in no light at all"]]}],"facts":["Almost all the large galaxies here are ellipticals: the collisions have already used up everybody’s gas."]},
  atrator: {"desig":"REGION · ~220 MILLION LY","kind":"What we are all falling towards","quick":[["DISTANCE","150 to 250 million ly"],["OUR SPEED","~600 km/s"],["IN THE MIDDLE","Norma cluster"],["HIDDEN","behind the Milky Way"]],"sections":[{"t":"THE PULL","rows":[["The discovery","In the 1980s a group of seven astronomers noticed that the galaxies around us, ours included, all stream the same way"],["The problem","The target sits right behind the disk of the Milky Way, where dust blocks the view"],["The hole in the map","Look: along the directions of our disk there are almost no galaxies on this map. They exist; it is our own galaxy that keeps us from counting them"],["Laniakea","In 2014 the flows were mapped: we are part of a supercluster 500 million light-years wide, named with the Hawaiian words for immense heaven"]]}],"facts":["It is not an object: it is the bottom of the valley of gravity our region streams into.","Farther out, in the same direction, there is an even stronger pull: the Shapley supercluster."]},
  vialactea: { desig: 'GALAXY · HOME', kind: 'Barred spiral (SBbc)',
    quick: [['DIAMETER','~100,000 ly'],['STARS','100 to 400 billion'],['AGE','13.6 billion years'],['BLACK HOLE','Sgr A*']],
    sections: [{t:'RECORD', rows:[['Center','Sagittarius A*: a black hole of 4.1 million solar masses'],['Our position','Orion Arm, 26,000 ly from the center'],['Galactic year','The Sun takes ~230 million years to go around once'],['Neighborhood','Local Group, more than 120 known galaxies'],['Around it','68 small galaxies on the 1:1 map, the Magellanic Clouds in front, and the trails of those it has already torn apart']]}],
    facts: ['Since the Sun\'s last lap around the galaxy, the dinosaurs came and went.'] },
  sombrero: { desig: 'GALAXY · 31 MILLION LY', kind: 'The most photogenic hat in the sky',
    quick: [['DISTANCE','31 million ly'],['DIAMETER','~50,000 ly'],['BLACK HOLE','1 billion Suns'],['CLUSTERS','~2,000 globulars']],
    sections: [{t:'RECORD', rows:[['The shape','Seen almost edge-on: a giant bulge cut by the dust lane, the hat'],['The monster','One of the largest black holes in the neighborhood: 1 billion solar masses'],['The swarms','About 2,000 globular clusters, ten times more than the Milky Way'],['Address','Toward Virgo, at the edge of the cluster']]}],
    facts: ['Its bulge is so large that astronomers debate whether it is a spiral or an elliptical: maybe both.', 'The 2003 Hubble photo is one of the most reproduced astronomical images of all time.'] },
  andromeda: { desig: 'GALAXY · 2.5 MILLION LY', kind: 'Giant spiral',
    quick: [['DISTANCE','2.5 million ly'],['DIAMETER','~220,000 ly'],['STARS','~1 trillion'],['HEADING','maybe a collision']],
    sections: [{t:'RECORD', rows:[['Approach','It comes toward us at 110 km/s'],['Collision','Fifty-fifty over the next 10 billion years: it depends on a sideways motion we can barely measure'],['What is born','If the two join, a single galaxy with no arms. It already has a name: Milkomeda'],['Naked eye','The most distant object visible without a telescope'],['Real address','It has a navigable system here: PA-99-N2, the 1st planet candidate outside the Milky Way']]}],
    facts: ['Even if it goes through the Milky Way, almost no stars will hit each other: there is too much room between them.'] },
  triangulo: { desig: 'GALAXY · 2.7 MILLION LY', kind: 'Spiral',
    quick: [['DISTANCE','2.73 million ly'],['DIAMETER','~60,000 ly'],['STARS','~40 billion'],['RANK','3rd in the Local Group']],
    sections: [{t:'RECORD', rows:[['Local Group','The 3rd largest, behind Andromeda and the Milky Way'],['Highlight','NGC 604: a stellar nursery more than fifty times wider than the Orion Nebula, and you can enter it']]}],
    facts: ['It may be a giant "moon" of Andromeda: the two seem gravitationally bound.'] },
  magalhaes: { desig: 'SATELLITE GALAXY · 160,000 LY', kind: 'Irregular dwarf spiral',
    quick: [['DISTANCE','160,000 ly'],['DIAMETER','~32,000 ly'],['STARS','~20 billion'],['VISIBLE','from the south ✓']],
    sections: [{t:'RECORD', rows:[['Satellite','It orbits the Milky Way'],['Southern hemisphere','Visible to the naked eye under a dark sky'],['SN 1987A','Stage of the most studied supernova in history'],['Real addresses','Two navigable systems here: the Tarantula Nebula and SN 1987A itself']]}],
    facts: ['It was named after the navigators of Ferdinand Magellan, who used it as a reference.'] },
  pnm: { desig: 'SATELLITE GALAXY · 200,000 LY', kind: 'The smaller sister, also to the naked eye',
    quick: [['DISTANCE','200,000 ly'],['DIAMETER','~7,000 ly'],['STARS','~3 billion'],['VISIBLE','from the south ✓']],
    sections: [{t:'RECORD', rows:[['The pair','Together with the Large Cloud, it forms the pair of satellites the southern hemisphere sees without a telescope'],['The bridge','A river of gas links the two, torn out by the tide of the Milky Way'],['Henrietta Leavitt','Studying variable stars here, she discovered how to measure distances in the universe'],['The future','It will be torn apart and absorbed by the Milky Way']]}],
    facts: ['It was by looking at this galaxy that humanity learned to measure the size of the universe.'] },
  redemoinho: { desig: 'GALAXY · ~28 MILLION LY', kind: 'Interacting spiral',
    quick: [['DISTANCE','~28 million ly'],['DIAMETER','~76,000 ly'],['COMPANION','NGC 5195'],['ARMS','textbook']],
    sections: [{t:'RECORD', rows:[['Pair','It is "pulling" the dwarf NGC 5195; the interaction lights up the arms'],['History','The 1st galaxy where spiral structure was seen (1845)'],['Real address','It has a navigable system here: M51-ULS-1, the most distant planet candidate ever detected']]}],
    facts: ['The gravity of the companion works as an accelerator of stellar nurseries.'] }
},
queta: {
  desig: 'EURYBATES-I · MOON',
  kind: 'The one-kilometer moon that Lucy will hunt',
  quick: [['DIAMETER','~1.2 km'],['ORBIT','82.5 d'],['DISCOVERED','2020'],['DISTANCE','~2,350 km'],['THE OWNER','Eurybates, 64 km'],['VISIT','Lucy · AUG 2027']],
  sections: [
    {t:'THE HUNT', rows:[['The discovery','Found in Hubble images from September 2018 and confirmed in January 2020, when Lucy was already built: a speck six thousand times fainter than its owner'],['The size','Some 1.2 km, against 64 km for Eurybates: one of the smallest moons ever seen around an asteroid'],['The orbit','It circles at some 2,350 km in 82 days, slowly, which reveals the mass and density of Eurybates'],['Lucy','The probe flies past the pair in August 2027 and will measure both: the orbit of the moon gives the weight of the owner']]},
    {t:'RECORD', rows:[['2018','The first images, on Hubble, while the Lucy targets were being prepared'],['2020','Confirmed and announced by the team of Keith Noll; Lucy gained one more target without leaving its path'],['The name','Queta, the nickname of Enriqueta Basilio, the Mexican athlete who lit the Olympic cauldron in 1968: satellites of Trojans carry the names of Olympic athletes']]}
  ],
  facts: ['It is only a kilometer across and orbits a 64 km asteroid: Hubble found it in 2020, when the Lucy probe was already ready.', 'The name honors Enriqueta Basilio, the first woman to light the Olympic cauldron, in 1968.'],
  fict: 'Satellites of Trojans get the names of Olympic athletes, an IAU rule: Queta was the first, after the athlete who lit the 1968 cauldron in Mexico City.'
},
menoetius: {
  desig: 'PATROCLUS-I · MOON',
  kind: 'Half of the pair: two nearly equal Trojans circling each other',
  quick: [['DIAMETER','104 km'],['ORBIT','4.3 d'],['DISCOVERED','2001'],['DISTANCE','680 km'],['THE OWNER','Patroclus, 113 km'],['VISIT','Lucy · MAR 2033']],
  sections: [
    {t:'THE PAIR', rows:[['Two equals','113 km and 104 km, 680 km apart, circling their common center every 4.3 days: a true binary, not a planet with a moon'],['The density','Some 0.9 g/cm3, less than water: lots of ice and lots of void, the portrait of a body born far out, in the Kuiper belt, and captured at L5'],['The clue','That is why Lucy goes there: an icy pair among the Trojans is living proof that the giant planets migrated and scattered the Solar System'],['The tides','The two spin locked, always showing the same face to each other']]},
    {t:'RECORD', rows:[['2001','Discovered on September 22 at Gemini North, with adaptive optics, by William Merline and team: the first binary among the Trojans'],['2006','Named Menoetius, the father of Patroclus in the Iliad'],['2033','Lucy flies past both on March 2, 2033, the last stop of the voyage, and will see them eclipsing each other']]}
  ],
  facts: ['Patroclus and Menoetius are a nearly equal pair, 113 and 104 km, circling each other every 4.3 days.', 'A density below water says the pair was born in the Kuiper belt and captured by the Trojans.'],
  fict: 'In the Iliad, Menoetius is the father of Patroclus, the friend of Achilles: the moon got the name of the father because the pair is almost a family of equal sizes.'
},
dinkinesh: {
  kind: 'The first stop of Lucy, with the double moon nobody expected',
  quick: [['DIAMETER','790 m'],['DAY','3.7 h'],['YEAR','3.2 years'],['DISCOVERED','1999'],['MOON','Selam, 220 m'],['VISIT','Lucy · NOV 1, 2023']],
  sections: [
    {t:'NOVEMBER 1, 2023', rows:[['The test','Lucy passed 430 km from it at 16,000 km/h to test the system that tracks the target on its own: the smallest rock the probe has visited, chosen in January 2023 for being on the way'],['The surprise','The photos showed a moon, and the moon was DOUBLE: two pieces touching, the first contact binary seen orbiting another asteroid'],['The shape','A ridge at the equator and a trough: signs that it spun fast, shed material, and the dust formed the moon'],['The size','790 m, the size of a stadium; the moon is 220 m and orbits at 3.1 km, every 53 hours']]},
    {t:'RECORD', rows:[['1999','Discovered on November 4 by LINEAR, in New Mexico, as 1999 VD57'],['The name','Dinkinesh, "you are marvelous" in Amharic: the Ethiopian name of the Lucy fossil, which named the probe'],['The moon','Selam, "peace" in Amharic, the name of the fossil of a child found near Lucy'],['Here on the map','JPL elements at the epoch of June 9, 2026; in the inner belt, at 2.2 AU']]}
  ],
  facts: ['It was the first stop of the Lucy probe, on November 1, 2023, and revealed a moon made of two pieces touching.', 'The name is that of the Lucy fossil in Amharic: "you are marvelous".', 'It is 790 meters across: the smallest main-belt asteroid ever visited by a probe.'],
  fict: null
},
selam: {
  desig: 'DINKINESH-I · MOON',
  kind: 'The moon made of two pieces touching',
  quick: [['DIAMETER','220 m, two lobes'],['ORBIT','52.7 h'],['DISCOVERED','2023'],['DISTANCE','3.1 km'],['SHAPE','contact binary'],['THE OWNER','Dinkinesh, 790 m']],
  sections: [
    {t:'THE DOUBLE MOON', rows:[['The reveal','In the first Lucy photos it looked like an ordinary moon; in the next ones, taken from another angle, two lobes of 210 and 230 m appeared touching'],['The first','Contact binaries are common among comets and asteroids (Arrokoth is one), but none had ever been seen orbiting another asteroid'],['The origin','Dust shed by the ridge of Dinkinesh formed two bodies that drifted together slowly until they touched, without breaking'],['The orbit','It circles 3.1 km from its owner every 52.7 hours, locked, always with the same side facing it']]},
    {t:'RECORD', rows:[['NOV 1, 2023','Discovered during the Lucy flyby, announced the same day'],['The name','Selam, "peace" in Amharic, the fossil of a 3-year-old girl found in 2000 in Ethiopia, nicknamed the baby of Lucy']]}
  ],
  facts: ['It is a moon made of two pieces touching, the first contact binary seen around another asteroid.', 'It circles Dinkinesh every 53 hours, only 3 km away.'],
  fict: 'Selam is the fossil of a girl nicknamed the baby of Lucy: the Lucy probe found the moon of Dinkinesh, and the name closed the family.'
},
wirtanen: {
  kind: 'The Christmas comet of 2018, which Rosetta almost visited',
  quick: [['NUCLEUS','1.2 km'],['PERIOD','5.4 years'],['LAST VISIT','MAY 2024'],['NEXT','NOV 2029'],['THE PASS','DEC 16, 2018 · 11.6 million km'],['DISCOVERED','1948']],
  sections: [
    {t:'CHRISTMAS 2018', rows:[['The pass','On December 16, 2018 it passed 11.6 million km from Earth, 30 times the distance of the Moon: one of the ten closest approaches of a comet since measurements began'],['Naked eye','It reached magnitude 4, a diffuse green ball the size of the full Moon near the Pleiades, with no visible tail: the whole coma pointed away and Earth saw it head-on'],['The green','The color comes from diatomic carbon glowing in the coma, as in almost every comet seen up close'],['Hyperactive','For a 1.2 km nucleus it sheds far too much water: one of the most active surfaces known, with jets that telescopes saw change from night to night']]},
    {t:'THE ROSETTA TARGET', rows:[['The plan','It was the original destination of the Rosetta mission, the one that would land on a comet; the probe was designed for it'],['The switch','The January 2003 launch slipped after an Ariane 5 failure and the window closed: ESA switched to 67P, and Philae landed there in 2014'],['What was not','Had it gone, Philae would have dropped onto a nucleus four times smaller and far more active']]},
    {t:'RECORD', rows:[['1948','Discovered on January 17 by Carl Wirtanen, on plates from Lick Observatory, in California'],['1972 and 1984','Two passes near Jupiter cut the period from 6.7 to 5.4 years and pulled the perihelion inward'],['2018','The worldwide observing campaign: Hubble, ALMA, Arecibo and the amateurs measured the nucleus, the 9-hour spin and the water'],['Here on the map','JPL elements at the epoch of December 2018; the scenic map compresses the ellipse']]}
  ],
  facts: ['In December 2018 it passed 11.6 million km from Earth, one of the ten closest approaches of a comet ever measured, visible to the naked eye.', 'It was the original target of Rosetta: a launch delay sent the probe to 67P instead.', 'For a nucleus of only 1.2 km, it is one of the most active comets there are: it sheds water like a much bigger comet.'],
  fict: 'It earned the nickname Christmas comet in 2018: a green ball near the Pleiades on December nights, photographed by half the world.'
},
giacobini: {
  kind: 'Father of the Draconids and the first comet visited by a probe',
  quick: [['NUCLEUS','~2 km'],['PERIOD','6.6 years'],['LAST VISIT','MAR 25, 2025'],['NEXT','2031'],['THE SHOWER','Draconids · OCT 8'],['DISCOVERED','1900']],
  sections: [
    {t:'THE DRACONIDS', rows:[['The shower','October 8 and 9, with the radiant in the head of the Dragon: the slowest meteors of the calendar, 20 km/s, and the only major shower that is best in the early evening'],['The storms','In 1933 and in 1946 the sky over Europe reached thousands of meteors per hour, when Earth crossed the fresh dust of the passage of the comet'],['The outbursts','2011 (some 600 per hour over Europe) and 2018 (a hundred, days after perihelion); in the other years, almost nothing'],['The rule','The shower only explodes when the comet passes close in the same year: the dust has not spread yet']]},
    {t:'THE FIRST VISIT', rows:[['ICE','On September 11, 1985 the ICE probe (the former ISEE-3, redirected) crossed its tail 7,800 km from the nucleus: the first probe to pass a comet, six months before the Halley armada'],['What it saw','It measured the plasma of the tail and the magnetic field folding around the comet, with no camera: the photo was left to Giotto, at Halley'],['The maneuver','ISEE-3 was watching the solar wind; to reach the comet it made five lunar passes, one of them at 120 km, the orbital acrobatics of Robert Farquhar']]},
    {t:'RECORD', rows:[['1900','Discovered on December 20 by Michel Giacobini, in Nice'],['1913','Recovered by Ernst Zinner, in Bamberg, when the expected return was 1907: the two passages linked, the double name'],['The chemistry','It is the prototype of the carbon-chain depleted comets: a chemical family apart, formed in another corner of the disk'],['Here on the map','JPL elements at the epoch of September 2018; the scenic map compresses the ellipse']]}
  ],
  facts: ['It was the first comet visited by a probe: ICE crossed its tail in September 1985, before Halley.', 'It is the father of the Draconids, the October 8 shower that in 1933 and 1946 became a storm of thousands of meteors per hour.', 'Its meteors are the slowest of the year, 20 km/s, and the shower is best in the early evening, unlike the others.'],
  fict: 'The Draconids of 1933 fell over Europe like snow: accounts tell of people stopping in the street to watch the streaked sky, unaware it was the fresh dust of a comet that had passed four months earlier.'
},
tuttle: {
  kind: 'Father of the Ursids, a nucleus in two pieces',
  quick: [['NUCLEUS','5.7 + 3.6 km'],['PERIOD','13.6 years'],['LAST VISIT','AUG 27, 2021'],['NEXT','2035'],['THE SHOWER','Ursids · DEC 22'],['DISCOVERED','1790']],
  sections: [
    {t:'TWO PIECES', rows:[['The radar','In January 2008, with the comet 37 million km away, the Arecibo radar showed the nucleus: two bodies touching, 5.7 and 3.6 km, a contact binary'],['The clue','It was the first time a radar saw the shape of the nucleus of a comet: the technique that later drew 67P and Arrokoth'],['The orbit','Nearly upright, 55 degrees above the plane, from inside the orbit of Earth to beyond Saturn in 13.6 years'],['The color','It showed a green coma, like Wirtanen, at the turn of the year 2008']]},
    {t:'THE URSIDS', rows:[['The shower','The last of the year: peak on December 22, radiant near Kochab, in Ursa Minor, some 10 meteors per hour, almost always ignored'],['The outbursts','1945 and 1986 gave more than 100 per hour, and the odd thing is that the comet was near APHELION both times: the old dust, trapped in resonance with Jupiter, arrives late'],['Who sees it','Only the northern hemisphere, and in the cold: the radiant sits near the celestial pole']]},
    {t:'RECORD', rows:[['1790','Seen by Pierre Méchain on January 9, the same comet hunter as Encke'],['1858','Horace Tuttle recovers it and links the two apparitions: 68 years and five laps later'],['The surname','Tuttle has three famous comets: this one, Swift-Tuttle of the Perseids and Tempel-Tuttle of the Leonids'],['Here on the map','JPL elements at the epoch of January 2008; the scenic map compresses the ellipse']]}
  ],
  facts: ['The Arecibo radar showed in 2008 that its nucleus is two pieces touching, 5.7 and 3.6 km.', 'It is the father of the Ursids, the last shower of the year, at the December solstice.', 'Horace Tuttle signs three famous comets: this one, Swift-Tuttle of the Perseids and Tempel-Tuttle of the Leonids.'],
  fict: 'Horace Tuttle was a war hero, a comet hunter and later a deserter accused of embezzlement in the Navy: even so, three meteor showers carry his name.'
},
ponsbrooks: {
  kind: 'The devil comet of 2024, the one with the horns',
  quick: [['NUCLEUS','~30 km'],['PERIOD','71 years'],['LAST VISIT','APR 21, 2024'],['NEXT','2095'],['INCLINATION','74 degrees'],['DISCOVERED','1812']],
  sections: [
    {t:'THE DEVIL COMET', rows:[['The outbursts','On July 20, 2023, at 3.9 AU from the Sun, the brightness rose a hundredfold in one night and the coma opened into two horns: the photo went around the world as the devil comet (or the Millennium Falcon)'],['The cause','Cryovolcanism: pockets of ice under pressure that burst and throw out gas and dust; the shadow of the nucleus itself on the cloud draws the horns'],['The repeat','More outbursts in October, November and December 2023, each one redrawing the horns for a few days'],['An old acquaintance','In 1883 it also erupted several times on approach: that is its way']]},
    {t:'THE RETURN OF 2024', rows:[['The perihelion','April 21, 2024, at 0.78 AU from the Sun, between the orbits of Venus and Earth'],['The eclipse','On April 8, 2024, during the total eclipse over the United States and Mexico, it sat 25 degrees from the hidden Sun and showed up in the photos of totality'],['The brightness','It reached about magnitude 4, low in the northwest twilight in March and April, with the blue ion tail'],['The south','After perihelion it dived into the southern sky, closest to Earth on June 2, at 1.55 AU']]},
    {t:'RECORD', rows:[['1812','Discovered on July 12 by Jean-Louis Pons, in Marseille, the greatest comet hunter in history, with 37 discoveries'],['1883','Recovered by William Brooks, in New York, when nobody expected it: the two passages linked by calculation, and the double name'],['The type','A Halley-type comet: 71-year period, an upright orbit (74 degrees) and one of the largest known nuclei, some 30 km'],['Here on the map','JPL elements at the epoch of 2024; the scenic map compresses the ellipse']]}
  ],
  facts: ['In July 2023 it erupted and grew two horns of gas: it became the devil comet of the photos.', 'It returns every 71 years on an upright orbit; the last passage was in April 2024, next to the eclipsed Sun.', 'Jean-Louis Pons, who found it in 1812, discovered 37 comets: the all-time naked-eye record.'],
  fict: 'The nickname devil comet came from the two horns of the coma; the internet preferred to call it the Millennium Falcon, and both photos are the same outburst.'
},
atlasg3: {
  kind: 'The brightest of 2025: seen in daylight, undone on the way out',
  quick: [['NUCLEUS','small, disintegrated'],['PERIHELION','JAN 13, 2025 · 0.094 AU'],['BRIGHTNESS','magnitude −3.5, in daylight'],['DISCOVERED','APR 5, 2024'],['INCLINATION','117° · retrograde'],['PREVIOUS VISIT','~160,000 years ago']],
  sections: [
    {t:'THE GREAT COMET OF 2025', rows:[['The perihelion','January 13, 2025, at 0.094 AU from the Sun, closer than Mercury: the surface of the nucleus passed 400 degrees'],['In daylight','It reached magnitude −3.5, brighter than Jupiter: in the days around perihelion it could be seen in daylight, a few degrees from the Sun, with a hand covering the disk'],['SOHO','The coronagraph of the SOHO satellite filmed it crossing the field with the whole tail, as only happens with sungrazers'],['The southern hemisphere','From the second half of January the southern twilight (Chile, Australia, Brazil) got a dust tail of more than 20 degrees, fanned out, streaked by the synchrones of each dust outburst']]},
    {t:'THE END', rows:[['The death','Around January 19 and 20, 2025 the central condensation vanished and the head grew elongated: the nucleus fell apart on the way out, cooked by the grazing passage'],['The ghost','The tail stayed visible for weeks, headless: a comet without a comet, like Lovejoy in 2011'],['The orbit','Inclined 117 degrees, retrograde; the previous visit was some 160,000 years ago, and the exit came out slightly hyperbolic: what is left will not return'],['From the ISS','Astronaut Don Pettit photographed the tail rising over the limb of the Earth, from the Space Station, in January 2025']]},
    {t:'RECORD', rows:[['APR 5, 2024','Discovered by ATLAS (Asteroid Terrestrial-impact Last Alert System) at Rio Hurtado, Chile, 4.4 AU from the Sun'],['The bet','A sungrazer with perihelion at 0.09 AU: either it shines a lot or it falls apart; it did both'],['Here on the map','The hyperbola with the real perihelion; the position of today by the parabolic calculation']]}
  ],
  facts: ['On January 13, 2025 it passed 14 million km from the Sun and reached magnitude −3.5: it could be seen in daylight.', 'The nucleus fell apart a week after perihelion, and the tail went on alone across the southern sky, a ghost comet.', 'It was photographed from the Space Station by Don Pettit, rising over the limb of the Earth.'],
  fict: 'A sungrazer that is not from the Kreutz family: the previous visit was 160,000 years ago, when Homo sapiens still lived only in Africa.'
},
jano: {
  kind: 'The one that swaps orbits with Epimetheus every four years',
  quick: [['DIMENSIONS','203 × 185 × 153 km'],['ORBIT','0.695 d'],['DISCOVERED','1966'],['DISTANCE','151,460 km'],['THE PAIR','Epimetheus, 50 km closer in'],['THE SWAP','every 4 years (2026, 2030)']],
  sections: [
    {t:'THE DANCE', rows:[['One orbit for two','Janus and Epimetheus travel the SAME orbit, 151,000 km from Saturn, with 50 km of difference in radius; the inner one is slightly faster and catches up with the outer every four years'],['The swap','Coming within some 10,000 km of each other, gravity pulls: the inner one gains energy and rises, the outer loses it and drops; they trade lanes without ever crossing and go on for another four years'],['The horseshoe','Seen from one of the two, the other draws a horseshoe: it comes, almost arrives, and turns back. It is the only such pair in the Solar System'],['When','The swaps happened in 2006, 2010, 2014, 2018, 2022 and early 2026; the next one is around 2030']]},
    {t:'RECORD', rows:[['Discovered','December 15, 1966, by Audouin Dollfus, at Pic du Midi; for years astronomers confused the two as a single moon, and Voyager 1 split the pair in 1980'],['The name','Janus, the Roman god of doors, with two faces: a moon with two names and two orbits fits the myth'],['The ring','The two shed dust that forms a thin ring along the shared orbit, seen by Cassini in 2006'],['The face','A low-density rubble pile (0.63), full of craters, with the ground covered in fine dust from the rings']]}
  ],
  facts: ['It shares the same orbit with Epimetheus and the two swap places every four years, without ever crossing.', 'For 14 years it was counted as a single moon with Epimetheus: Voyager 1 split the pair in 1980.'],
  fict: 'Janus, the two-faced god of doors, named a moon that spent years being mistaken for its sister: the name turned out perfect by accident.'
},
epimeteu: {
  kind: 'The smaller half of the pair that swaps orbits',
  quick: [['DIMENSIONS','129 × 114 × 106 km'],['ORBIT','0.694 d'],['DISCOVERED','1966'],['DISTANCE','151,410 km'],['THE PAIR','Janus, 50 km farther out'],['THE SWAP','every 4 years']],
  sections: [
    {t:'THE PAIR', rows:[['The swap','Every four years it catches up with Janus (or is caught), the two trade lanes and the 50 km difference flips sign; nobody overtakes anybody'],['The shape','A 116 km potato with large craters (Hilairea and Pollux) and valleys that suggest a body broken and reassembled'],['Cassini','Photographed up close in 2007 and 2015: the smooth dusty surface, like that of the other ring moons']]},
    {t:'RECORD', rows:[['Discovered','December 18, 1966, by Richard Walker, three days after Janus, and for years taken for the same object'],['The name','Epimetheus, the brother of Prometheus: the one who thinks AFTERWARD (Prometheus thinks ahead); the moon confused for 14 years got the right name'],['1980','Voyager 1 showed they were two moons on a single orbit, the first known co-orbital pair']]}
  ],
  facts: ['It was discovered three days after Janus and spent 14 years being taken for the same moon.', 'The name is that of the brother of Prometheus, the one who thinks afterward: fitting for a moon only understood in 1980.'],
  fict: null
},
telesto: {
  kind: 'The Trojan that runs 60 degrees ahead of Tethys',
  quick: [['DIMENSIONS','33 × 24 × 20 km'],['ORBIT','1.888 d'],['DISCOVERED','1980'],['DISTANCE','294,619 km'],['WHERE','L4 point of Tethys'],['PHOTO','Cassini, 2005']],
  sections: [
    {t:'THE TROJAN', rows:[['The point','It orbits at the L4 point of Tethys, 60 degrees ahead, on the same orbit: like the Trojans of Jupiter, but inside a system of moons'],['The pair','Calypso does the same 60 degrees behind (L5): Tethys carries both as an escort, the only known case of a moon with Trojans on both sides, together with Dione'],['The face','Cassini passed 14,000 km away in 2005: almost no craters, covered by a smooth blanket of fine dust from the E ring, as if it had been sanded']]},
    {t:'RECORD', rows:[['Discovered','April 8, 1980, from the ground, by Smith, Reitsema, Larson and Fountain, taking advantage of the ring plane seen edge-on'],['The name','Telesto, one of the Oceanids, daughter of Oceanus and Tethys']]}
  ],
  facts: ['It always runs 60 degrees ahead of Tethys, at the Lagrange point L4: a Trojan inside the system of Saturn.', 'The surface is as smooth as if it had been sanded: the dust of the E ring covers everything.'],
  fict: null
},
calipso: {
  kind: 'The Trojan that trails 60 degrees behind Tethys, the whitest object in the system',
  quick: [['DIMENSIONS','30 × 23 × 14 km'],['ORBIT','1.888 d'],['DISCOVERED','1980'],['DISTANCE','294,619 km'],['WHERE','L5 point of Tethys'],['ALBEDO','1.3 · the highest known']],
  sections: [
    {t:'THE WHITEST', rows:[['The record','It reflects more light than it receives head-on (geometric albedo 1.3, the highest in the Solar System): the surface is fresh ice and dust from the E ring, which Enceladus throws out'],['The point','It orbits at the L5 of Tethys, 60 degrees behind, mirroring Telesto on the other side'],['The face','Cassini saw in 2010 an elongated, smooth body, with very few craters, covered in fine material sliding down the slopes']]},
    {t:'RECORD', rows:[['Discovered','March 13, 1980, by Pascu, Seidelmann, Baum and Currie, also from the ground, with the rings edge-on'],['The name','Calypso, the nymph who kept Odysseus seven years on the island of Ogygia']]}
  ],
  facts: ['It is the most reflective object known in the Solar System: the fresh ice of the E ring, spread by Enceladus, covers the surface.', 'It always trails 60 degrees behind Tethys, at the L5 point, mirroring Telesto.'],
  fict: 'Calypso, the nymph who held Odysseus for seven years: the moon is held forever at 60 degrees from Tethys.'
},
naiade: {
  desig: 'NEPTUNE-III · INNER',
  kind: 'The innermost moon of Neptune, in the dance of avoidance with Thalassa',
  quick: [['DIAMETER','~60 km'],['ORBIT','0.294 d'],['DISCOVERED','1989'],['DISTANCE','48,227 km'],['THE DANCE','with Thalassa, 73:69'],['INCLINATION','4.7 degrees']],
  sections: [
    {t:'THE DANCE OF AVOIDANCE', rows:[['The pair','Naiad and Thalassa orbit only 1,850 km apart in radius, closer than any other known pair of moons'],['The trick','The orbit of Naiad is tilted 4.7 degrees: at each pass it crosses that of Thalassa now above, now below, in a resonance of 73 laps to 69, and the two never come within 3,500 km'],['The discovery','Mark Showalter and team found the choreography in 2019, in Hubble images: a zigzag no other moon does'],['The fall','It orbits faster than Neptune spins: the tides pull it inward; one day it breaks up into the rings']]},
    {t:'RECORD', rows:[['Discovered','September 1989, in Voyager 2 images, the last moon found by the probe'],['The name','The naiads, nymphs of springs and rivers, daughters of Neptune in mythology'],['Where','Inside the Galle ring, 48,000 km from the center']]}
  ],
  facts: ['It crosses the orbit of Thalassa now above, now below, in a 73:69 resonance: the dance of avoidance found by Hubble in 2019.', 'It is the innermost moon of Neptune and will one day fall into it, pulled by the tides.'],
  fict: null
},
talassa: {
  desig: 'NEPTUNE-IV · INNER',
  kind: 'The partner of Naiad in the dance of avoidance',
  quick: [['DIAMETER','~82 km'],['ORBIT','0.311 d'],['DISCOVERED','1989'],['DISTANCE','50,075 km'],['THE DANCE','with Naiad, 73:69'],['SHAPE','a flattened disk']],
  sections: [
    {t:'THE PARTNER', rows:[['The pair','It runs 1,850 km outside Naiad, in the plane of the equator of Neptune; it is the inner one that tilts and dodges'],['The shape','A flattened disk, from being so close to the planet: the tides stretch it along the equator'],['The ring','It orbits between the Galle and Le Verrier rings, and the dust it sheds helps feed the ring'],['The end','Like Naiad, it orbits faster than Neptune spins and slowly descends']]},
    {t:'RECORD', rows:[['Discovered','September 1989, by Voyager 2'],['The name','Thalassa, the Greek personification of the sea, daughter of Aether and Hemera']]}
  ],
  facts: ['With Naiad it forms the closest known pair of moons: 1,850 km of difference in radius, never touching.', 'It is flattened like a disk: the tides of Neptune stretch it along the equator.'],
  fict: null
},
despina: {
  desig: 'NEPTUNE-V · INNER',
  kind: 'The inner shepherd of the Le Verrier ring',
  quick: [['DIAMETER','~150 km'],['ORBIT','0.335 d'],['DISCOVERED','1989'],['DISTANCE','52,526 km'],['WHERE','just inside the Le Verrier ring'],['THE ROLE','ring shepherd']],
  sections: [
    {t:'THE SHEPHERD', rows:[['The ring','It orbits a few hundred km inside the Le Verrier ring and holds its inner edge, like the shepherds of Saturn'],['The face','Irregular, dark and full of craters; no probe passed close enough to see detail'],['The fall','It too orbits faster than Neptune spins: the fate is the same as that of its inner sisters']]},
    {t:'RECORD', rows:[['Discovered','July 1989, by Voyager 2, weeks before the encounter'],['The name','Despina, daughter of Neptune and Demeter in Greek mythology']]}
  ],
  facts: ['It holds the inner edge of the Le Verrier ring, like a shepherd of Saturn.', 'It was found by Voyager 2 in July 1989, still on the way to Neptune.'],
  fict: null
},
bianca: {
  kind: 'The smallest of the Portia swarm',
  quick: [['DIAMETER','~51 km'],['ORBIT','0.435 d'],['DISCOVERED','1986'],['DISTANCE','59,166 km'],['THE GROUP','Portia swarm'],['PHOTO','Voyager 2, 1986']],
  sections: [
    {t:'THE SWARM', rows:[['The group','Between Ophelia and Puck, nine small moons crowd into 20,000 km: the Portia swarm, the most crowded system of moons known'],['The instability','The orbits disturb each other so much that the calculations give collisions within a few million years: Cressida and Desdemona are first in line'],['The face','Dark like the rings, coated in material blackened by radiation; elongated, from being so close to the planet']]},
    {t:'RECORD', rows:[['Discovered','January 23, 1986, by Voyager 2, a day before the flyby'],['The name','Bianca, the sister of Katherina in The Taming of the Shrew: the moons of Uranus carry names from Shakespeare and Pope']]}
  ],
  facts: ['It is part of the Portia swarm: nine moons packed into 20,000 km, the most crowded system known.', 'The orbits of the swarm are unstable: calculations predict collisions within a few million years.'],
  fict: 'Bianca, the gentle sister in The Taming of the Shrew, the one every suitor wants: Uranus has the moons of Shakespeare.'
},
cressida: {
  kind: 'The one that will hit Desdemona',
  quick: [['DIAMETER','~80 km'],['ORBIT','0.464 d'],['DISCOVERED','1986'],['DISTANCE','61,767 km'],['THE GROUP','Portia swarm'],['THE FUTURE','collision in ~1 million years']],
  sections: [
    {t:'THE ANNOUNCED COLLISION', rows:[['The neighbor','Desdemona orbits only 900 km farther out; the two disturb each other at every approach'],['The calculation','Models give the collision between them in something like a million years, a blink of an eye for the Solar System'],['The clue in the ring','Cressida makes a ripple in the eta ring of Uranus, and through it its mass was measured: a ball of ice of density 0.86']]},
    {t:'RECORD', rows:[['Discovered','January 9, 1986, by Voyager 2'],['The name','Cressida, the Trojan woman of Troilus and Cressida, by Shakespeare']]}
  ],
  facts: ['It will collide with Desdemona, its neighbor 900 km away, in something like a million years.', 'Its mass was weighed by the ripple it makes in the eta ring of Uranus.'],
  fict: null
},
julieta: {
  kind: 'The largest of the Portia swarm after Portia itself',
  quick: [['DIAMETER','~94 km'],['ORBIT','0.493 d'],['DISCOVERED','1986'],['DISTANCE','64,358 km'],['THE GROUP','Portia swarm'],['SHAPE','elongated, 150 × 74 km']],
  sections: [
    {t:'THE ELONGATED ONE', rows:[['The shape','Some 150 km long by 74 wide, stretched by the tides of Uranus: the most elongated moon of the swarm'],['The group','Second largest of the Portia swarm, behind only Portia (135 km); the two dominate the perturbations of the group'],['The face','Dark like the others: the same blackened material of the rings']]},
    {t:'RECORD', rows:[['Discovered','January 3, 1986, by Voyager 2, one of the first found on approach'],['The name','Juliet, of Romeo and Juliet']]}
  ],
  facts: ['It is stretched like a cigar, 150 by 74 km: the tides of Uranus elongate it.', 'The second largest of the Portia swarm, the crowded, unstable group between Ophelia and Puck.'],
  fict: 'Juliet next to Bianca and Cressida: the Portia swarm is a Shakespeare cast in orbit.'
},
encke: {
  kind: 'The comet in the biggest hurry, father of the Taurids',
  quick: [['NUCLEUS','4.8 km'],['PERIOD','3.3 years, the shortest'],['LAST VISIT','OCT 22, 2023'],['NEXT','FEB 2027'],['THE SHOWER','Taurids, Oct. and Nov.'],['DISCOVERED','1786']],
  sections: [
    {t:'THE ONE IN A HURRY', rows:[['The period','3.3 years, the shortest of all known comets: it laps the Sun while Mars does less than two'],['The reach','From inside the orbit of Mercury to the middle of the asteroid belt, never beyond Jupiter'],['The fatigue','After thousands of close passes, little ice is left: it is an old comet, with a short tail and a dark nucleus'],['The name','Johann Encke computed the orbit in 1819 and predicted the return: it is the second comet named after the mathematician, not the discoverer, like Halley']]},
    {t:'THE TAURIDS', rows:[['The shower','October and November: the Southern and Northern Taurids, slow, with fireballs, nicknamed the Halloween fireworks'],['The complex','Its dust is so spread out that it forms a wide stream, which the Earth crosses for weeks'],['The hypothesis','Fred Whipple suggested the Tunguska object (1908) may have been a fragment of the Encke family; still debated'],['The swarm','Every few years the Earth crosses a denser stretch and the fireballs multiply, as in 2015 and 2022']]},
    {t:'RECORD', rows:[['1786','Seen by Pierre Méchain; then by Caroline Herschel (1795) and Jean-Louis Pons (1805 and 1818), with nobody realizing it was the same one'],['1819','Encke links the four apparitions and nails the return of 1822'],['2013','MESSENGER, in orbit around Mercury, photographed its pass right by the planet'],['The old mystery','The period shortened a little each lap: it was the first clue that evaporating ice works like a rocket']]}
  ],
  facts: ['It has the shortest period of all known comets: 3.3 years, more than sixty observed laps.', 'It is the father of the Taurids, the fireball shower of October and November.', 'It was the first comet to show that evaporating ice pushes the nucleus and changes the orbit, the rocket effect.'],
  fict: 'An old hypothesis, by Fred Whipple, links the Tunguska explosion (1908) to a fragment of its family: nobody proved it, but the idea crossed the century.'
},
thatcher: {
  kind: 'The comet of the Lyrids, back only in the 23rd century',
  quick: [['PERIOD','~415 years'],['PERIHELION','0.92 AU · 1861'],['APHELION','~110 AU'],['INCLINATION','80 degrees'],['NEXT','~2276'],['SHOWER','Lyrids · APR 22']],
  sections: [
    {t:'THE LYRIDS', rows:[['The shower','Every April 22 the Earth crosses its dust: some 18 meteors per hour, with rare outbursts of 100'],['The oldest','Chinese records from 687 BC describe stars falling like rain on the same date: it is the oldest documented shower'],['1803','In Richmond, Virginia, the sky rained meteors: one of the outbursts the shower gives now and then'],['The link','The connection to the comet was made in 1867, by Edmund Weiss and Johann Galle']]},
    {t:'THE JOURNEY', rows:[['The orbit','Almost upright, 80 degrees above the plane of the planets, and stretched to some 110 AU'],['The period','About 415 years: the last visit was in 1861 and the next only around 2276'],['Where it is now','Near aphelion, beyond the Kuiper belt, invisible to any telescope'],['Here on the map','JPL elements from the 1861 passage; the scenic map compresses the ellipse to fit']]},
    {t:'RECORD', rows:[['APR 5, 1861','Discovered by A. E. Thatcher, an amateur astronomer in New York'],['May 1861','It reached magnitude 2.5, visible to the naked eye for weeks'],['The dust','The grains of the Lyrids enter the atmosphere at 49 km/s']]}
  ],
  facts: ['Its shower, the Lyrids, is the oldest on record: the Chinese noted it in 687 BC.', 'It only returns around 2276: nobody alive today will see the comet, only the dust it left behind.', 'The orbit stands almost upright, 80 degrees above the plane of the planets.'],
  fict: 'The Lyrids of 1803 frightened Richmond: the newspapers of the time tell of people woken by the rain of fire in the middle of the night.'
},
tempeltuttle: {
  kind: 'Father of the Leonids and the storms of falling stars',
  quick: [['NUCLEUS','3.6 km'],['PERIOD','33.2 years'],['LAST VISIT','FEB 28, 1998'],['NEXT','MAY 2031'],['THE SHOWER','Leonids, November 17'],['DIRECTION','retrograde · 162°']],
  sections: [
    {t:'THE LEONIDS', rows:[['The shower','Around November 17 the Earth crosses its trail: the Leonids, coming from Leo'],['The speed','It orbits AGAINST the planets (162 degrees), so the dust hits head-on: 71 km/s, the fastest meteors there are'],['The storm of 1833','On the night of November 12 to 13 tens of thousands of meteors per hour fell over North America: the night the stars fell, the birth of meteor science'],['1966','In Arizona they counted 40 meteors per SECOND for a few minutes: the greatest storm of the 20th century'],['1999 to 2002','The returns after the 1998 perihelion brought storms of thousands per hour, seen in Europe and the Middle East']]},
    {t:'THE 33-YEAR CYCLE', rows:[['The pattern','The storms come in waves, right after each pass of the comet, every 33 years'],['Why','Fresh dust stays concentrated near the comet: the Earth only crosses the dense cloud when it has just passed'],['The future','After 2031 the forecasts point to strong Leonids around 2034 and 2035, and the next great storm only in 2099']]},
    {t:'RECORD', rows:[['1865 and 1866','Discovered by Ernst Tempel, in Marseille, and independently by Horace Tuttle, at Harvard, weeks later'],['1867','Schiaparelli, Le Verrier and Peters link its orbit to the Leonids, the same year Swift-Tuttle was linked to the Perseids'],['The old returns','Records from 1366 and 1699 match its passes'],['1998','Recovered in 1997 and observed at the perihelion of February 28, 1998']]}
  ],
  facts: ['It is the father of the Leonids, the shower of storms: in 1833 tens of thousands of meteors per hour fell, the night the stars fell.', 'It orbits against the planets, so its dust hits the Earth head-on at 71 km/s: the fastest meteors in the sky.', 'The storms come in 33-year waves, right after each pass; the next great one only in 2099.'],
  fict: 'The storm of 1833 entered American culture: the song Stars Fell on Alabama (1934) and the saying that the stars fell on Alabama come from that night.'
},
/* ---- r252: os recordistas (HD 80606 b, WASP-76b, PSR J1719-1438 b) ---- */
hd80606s: {
  kind: 'The owner of the comet-planet',
  quick: [['TYPE','G5V (yellow)'],['RADIUS','1.04 R☉'],['SURF. TEMP.','5,300 °C'],['PLANETS','1'],['DISTANCE','~217 ly'],['COMPANION','HD 80607, ~1,200 AU away']],
  sections: [{t:'RECORD', rows:[['What it is','A near twin of the Sun, a bit richer in metals, in Ursa Major'],['The pair','It forms a pair with HD 80607: the two were born together and orbit each other 1,200 AU apart'],['The suspect','The companion, through the Kozai effect, is what stretched the planet\'s orbit over billions of years']]}],
  facts: ['Without the companion star, its planet would probably have an ordinary orbit.'], fict: null
},
hd80606b: {
  desig: 'GAS GIANT · ECCENTRIC',
  kind: 'The planet with the six-hour summer',
  quick: [['MASS','4.1 M♃'],['RADIUS','~1.0 R♃'],['YEAR','111.4 d'],['ECCENTRICITY','0.93'],['PERIASTRON','0.03 AU'],['APOASTRON','0.88 AU']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','111.4 days'],['Eccentricity','0.93: from 0.03 to 0.88 AU, the orbit of a comet'],['Periastron','It passes 4.5 million km from the star, six times closer than Mercury to the Sun'],['Rotation','Pseudo-synchronized with the close pass, about 36 hours'],['Here on the map','The ellipse is compressed to fit the scene; the shape is the idea, not the measure']]},
    {t:'RECORD', rows:[['2001','Discovered by radial velocity (Naef and team, Geneva)'],['2009','Spitzer measured the temperature climbing from 500 to 1,200 °C in SIX HOURS during the pass'],['The transit','Discovered in 2009: it lasts 12 hours, one of the longest known'],['The storm','Models predict 5 km/s winds sweeping the planet after the pass'],['The cause','The companion HD 80607 stretched the orbit through the Kozai effect']]}
  ],
  facts: ['Every 111 days it dives close to the star and the whole atmosphere heats up 700 degrees in a single morning.', 'It has the most elongated orbit of any known planet around a normal star.', 'At its farthest point it is almost at the Earth-Sun distance; at its closest, a tenth of Mercury\'s orbit.'],
  fict: 'It is the favorite example in exoplanet books when they want to show that a comet\'s orbit also works for a planet.'
},
wasp76s: {
  kind: 'The forge',
  quick: [['TYPE','F7V (yellow-white)'],['RADIUS','1.73 R☉'],['SURF. TEMP.','6,000 °C'],['PLANETS','1'],['DISTANCE','~640 ly'],['CONSTELLATION','Pisces']],
  sections: [{t:'RECORD', rows:[['What it is','A star hotter and larger than the Sun, in the constellation Pisces'],['The role','It heats one side of the planet past 2,400 °C, enough to vaporize iron'],['Company','It has a faint companion a few hundred AU away']]}],
  facts: ['Its light crossing the atmosphere of the planet is what revealed the iron rain.'], fict: null
},
wasp76b: {
  desig: 'ULTRA-HOT JUPITER · IRON RAIN',
  kind: 'The world where it rains iron',
  quick: [['RADIUS','1.83 R♃'],['MASS','0.92 M♃'],['YEAR','1.81 d'],['DAY','2,400 °C'],['NIGHT','~1,300 °C'],['RAIN','liquid iron']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','1.81 days'],['Rotation','Tidally locked: one side always in daylight, the other always in night'],['Distance','0.033 AU, some 4.9 million km from the star']]},
    {t:'RECORD', rows:[['The day','Above 2,400 °C: hot enough for iron to become gas'],['The wind','It carries the iron vapor from the day side to the border with the night'],['The night','It cools to about 1,300 °C, the iron condenses and falls: rain of liquid iron'],['2020','ESPRESSO, at the VLT in Chile (Ehrenreich and team), saw the iron signature only on the evening side'],['Discovery','2013, by the WASP survey'],['The balloon','1.8 times the radius of Jupiter with less mass than it: puffed up by the heat']]}
  ],
  facts: ['The thermometer on the day side passes 2,400 degrees: iron turns to gas and leaves with the wind.', 'The iron rain only falls on the night side, where it cools enough for the metal to condense.', 'It is puffed up like a balloon: nearly twice the radius of Jupiter with less mass than it.'],
  fict: 'It made headlines around the world in 2020: the planet where it rains iron. It appears in every recent documentary about extreme worlds.'
},
psrj1719s: {
  desig: 'MILLISECOND PULSAR',
  kind: 'The lighthouse that kept the core of its companion',
  quick: [['TYPE','millisecond pulsar'],['ROTATION','175 × per second'],['RADIUS','~10 km'],['MASS','1.4 Sun'],['DISTANCE','~4,000 ly'],['CONSTELLATION','Serpens']],
  sections: [{t:'RECORD', rows:[['What it is','A neutron star spinning 175 times per second'],['How it spun up','By sucking matter from a companion for millions of years, until it was reduced to its core'],['2011','Bailes and team, with the Parkes radio telescope (Australia), find the planet-mass companion through the delay of the pulses'],['Where','About 4,000 light-years away, in Serpens']]}],
  facts: ['The companion that spun up the pulsar is what orbits it today as a diamond planet.'], fict: null
},
psrj1719b: {
  desig: 'DIAMOND PLANET · CORE OF A STAR',
  kind: 'The diamond planet',
  quick: [['MASS','~1 M♃'],['RADIUS','< 0.4 R♃ (~28,000 km)'],['YEAR','2 h 10 min'],['DISTANCE','600,000 km from the pulsar'],['DENSITY','> 23 g/cm³'],['COMPOSITION','carbon and oxygen']],
  sections: [
    {t:'ORBIT & ROTATION', rows:[['Year','2 hours and 10 minutes'],['Distance','600,000 km: the whole orbit would fit inside the Sun'],['Rotation','Tidally locked, most likely']]},
    {t:'RECORD', rows:[['What it is','Probably what is left of a white dwarf that lost 99.9 percent of its mass to the pulsar'],['The density','At least 23 g/cm³, more than twice that of lead: carbon at that pressure becomes crystal'],['The name','Diamond planet: the press coined it, and the authors did not object'],['Discovery','2011, through the delay of the pulsar\'s pulses, with the Parkes radio telescope'],['Here on the map','Size and distance are symbolic: in reality it orbits 600,000 km from a 20-km point']]}
  ],
  facts: ['It has the mass of Jupiter in less than half its size: hence the absurd density.', 'A year there lasts 2 hours and 10 minutes.', 'It probably was not born a planet: it was a star, and it was devoured until only the core remained.'],
  fict: 'The diamond planet headline went around the world in 2011, and it became the classic example that nature does not respect our categories.'
},
/* o card do próprio sistema */
__sys: {
  hd80606: { hint: 'THE MOST ELONGATED ORBIT: A PLANET THAT LIVES LIKE A COMET', card: { desig: 'STAR SYSTEM', kind: 'The six-hour summer',
    quick: [['STAR','G5, almost a Sun'],['PLANETS','1 (eccentric)'],['DISTANCE','~217 ly'],['ECCENTRICITY','0.93']],
    sections: [{t:'RECORD', rows:[['The orbit','From 0.03 to 0.88 AU every 111 days: dive and retreat'],['The heat','700 degrees more in six hours during the pass, measured by Spitzer in 2009']]}],
    facts: ['A planet with the orbit of a comet, measured in mid-pass.'] } },
  wasp76: { hint: 'THE PLANET WHERE IT RAINS IRON', card: { desig: 'STAR SYSTEM', kind: 'The forge and the iron rain',
    quick: [['STAR','hot F7'],['PLANETS','1 (ultra-hot)'],['DISTANCE','~640 ly'],['DAY','2,400 °C']],
    sections: [{t:'RECORD', rows:[['The cycle','Iron vaporizes by day, travels with the wind and falls as rain in the night'],['The proof','ESPRESSO saw the iron signature on one side only, in 2020']]}],
    facts: ['The only known place where the weather forecast includes iron rain.'] } },
  psrj1719: { hint: 'THE DIAMOND PLANET: A TWO-HOUR YEAR AROUND A PULSAR', card: { desig: 'SYSTEM · PULSAR', kind: 'The diamond planet',
    quick: [['STAR','millisecond pulsar'],['PLANETS','1'],['DISTANCE','~4,000 ly'],['YEAR','2 h 10 min']],
    sections: [{t:'RECORD', rows:[['The planet','The mass of Jupiter in less than half the size: crystallized carbon'],['The origin','The core of a white dwarf devoured by the pulsar']]}],
    facts: ['Probably a planet that once was a star.'] } },
  caranguejo: { hint: 'THE EXPLOSION OF 1054, RECORDED BY HUMAN WITNESSES', card: { desig: 'SUPERNOVA REMNANT · TAURUS', kind: 'The explosion with a date',
    quick: [['DISTANCE','6,500 ly'],['CATALOG','M1'],['EXPLOSION','1054'],['HEART','30 Hz pulsar'],['EXPANSION','1,500 km/s'],['WIDTH','11 ly']],
    sections: [{t:'RECORD', rows:[['1054','The Chinese record a new star visible by day for 23 days'],['What remained','Expanding filaments and, at the center, a pulsar spinning 30 times per second'],['Messier 1','The object that started the Messier catalog']]}],
    facts: ['The only supernova in our galaxy with a date recorded by witnesses.'] } },
  m57: { hint: 'THE FUTURE OF THE SUN: A RING OF GAS WITH A WHITE CORE IN THE MIDDLE', card: { desig: 'PLANETARY NEBULA · LYRA', kind: 'A preview of the end of the Solar System',
    quick: [['DISTANCE','2,600 ly'],['CATALOG','M57'],['WIDTH','~1 ly'],['AGE','20,000 years'],['CORE','white dwarf'],['NEAR','Vega']],
    sections: [{t:'RECORD', rows:[['What it is','The layers shed by a Sun-like star, lit by the remaining core'],['5 billion years from now','The Sun will do exactly this'],['Where to look','In Lyra, next to Vega, visible in a small telescope']]}],
    facts: ['One of the favorite objects of anyone with a telescope at home.'] } },
  cavalo: { hint: 'YOU DO NOT SEE THE NEBULA: YOU SEE ITS SHADOW AGAINST THE LIGHT', card: { desig: 'DARK NEBULA · ORION', kind: 'The most famous silhouette in the sky',
    quick: [['DISTANCE','1,375 ly'],['CATALOG','Barnard 33'],['HEIGHT','3.5 ly'],['DISCOVERED','1888'],['TYPE','dark nebula'],['DEADLINE','~5 million years']],
    sections: [{t:'RECORD', rows:[['How it works','Dense dust blocking the light of a lit nebula behind it'],['Who found it','Williamina Fleming, on a photographic plate at Harvard'],['Where','In Orion\'s belt, below Alnitak']]}],
    facts: ['The most reproduced poster image after the Pillars of Creation.'] } },
  pa99: { hint: 'THE FIRST PLANET CANDIDATE OUTSIDE OUR GALAXY', card: { desig: 'SYSTEM · ANDROMEDA', kind: 'An address in another galaxy',
    quick: [['GALAXY','Andromeda · M31'],['DISTANCE','2.5 million ly'],['PLANETS','1 candidate'],['METHOD','microlensing'],['DETECTED','1999'],['CONFIRM','impossible']],
    sections: [{t:'RECORD', rows:[['The event','In 1999 a star of Andromeda magnified the light of another and gave away a companion'],['The planet','About 6 Jupiters, the first extragalactic candidate in history'],['The limit','Microlensing happens only once: nobody will be able to check']]}],
    facts: ['The only cataloged address on this map outside the Milky Way, together with the one in the Whirlpool.'] } },
  gato: { hint: 'ELEVEN SHELLS OF GAS, BLOWN EVERY FIFTEEN HUNDRED YEARS', card: { desig: 'PLANETARY NEBULA · DRACO', kind: 'The most complex we know',
    quick: [['DISTANCE','3,300 ly'],['CATALOG','NGC 6543'],['WIDTH','~0.5 ly'],['SHELLS','11 rings'],['AGE','~1,000 years'],['HALO','3 ly']],
    sections: [{t:'RECORD', rows:[['The shape','Jets, bubbles and eleven concentric shells in the same object'],['1864','It was the one that proved nebulae are made of gas'],['The Sun\'s future','It will end like this, only much simpler']]}],
    facts: ['Nobody has fully explained how a star produces such a complex shape.'] } },
  norteamerica: { hint: 'THE CONTINENT OF GAS IN THE WING OF CYGNUS', card: { desig: 'NGC 7000 · NEBULA', kind: 'North America drawn in gas',
    quick: [['DISTANCE','~2,590 ly'],['CATALOG','NGC 7000'],['SIZE','4 × the full Moon'],['CONSTELLATION','Cygnus']],
    sections: [{t:'RECORD', rows:[['What it is','A cloud of gas with the outline of a continent'],['The ionizer','The star Bajamar, hidden until 2004'],['The neighbor','The Pelican Nebula, across the dust']]}],
    facts: ['The Gulf of Mexico exists in the nebula too: it is the dark lane of dust.'] } },
  formiga: { hint: 'A SUN-LIKE STAR, DYING IN THE SHAPE OF AN ANT', card: { desig: 'MZ 3 · PLANETARY', kind: 'The Sun\'s future, live',
    quick: [['DISTANCE','~4,500 ly'],['CATALOG','Menzel 3'],['JETS','>1,000 km/s'],['CONSTELLATION','Norma']],
    sections: [{t:'RECORD', rows:[['What it is','A Sun-like star shedding its final layers'],['The shape','Two lobes with a pinched waist: an ant'],['The notice','This is how our system ends']]}],
    facts: ['The portrait of the end of the Sun, 5 billion years from now.'] } },
  pleiades: { hint: 'THE CLUSTER EVERY CULTURE ON EARTH HAS NAMED', card: { desig: 'OPEN CLUSTER · TAURUS', kind: 'The Seven Sisters',
    quick: [['DISTANCE','444 ly'],['STARS','~1,000'],['DIAMETER','~15 ly'],['AGE','~100 million years'],['NAKED EYE','6 to 7'],['CATALOG','M45']],
    sections: [{t:'RECORD', rows:[['In the sky','It covers four full Moons, and almost everyone sees six dots'],['The names','Seven Sisters in Greece, Subaru in Japan, Matariki in New Zealand'],['In Brazil','For several indigenous peoples, their rising marks the new year and the rains']]}],
    facts: ['The Subaru badge is them: it is the Japanese name of the cluster.'] } },
  chama: { hint: 'THE BONFIRE STUCK TO THE TIP OF ORION\'S BELT', card: { desig: 'EMISSION NEBULA · ORION', kind: 'The poster neighbor of the Horsehead',
    quick: [['DISTANCE','1,400 ly'],['CATALOG','NGC 2024'],['WIDTH','~12 ly'],['LIT BY','Alnitak'],['STARS','~800 young'],['NEIGHBOR','Horsehead']],
    sections: [{t:'RECORD', rows:[['What lights it','The radiation of Alnitak, the tip of Orion\'s belt'],['The shape','A lane of dark dust cuts the gas in half and creates the bonfire effect'],['Inside','A cluster of 800 young stars, visible only in infrared']]}],
    facts: ['It sits so close to the Horsehead that both fit in the same photo.'] } },
  tuc47: { hint: 'A MILLION STARS ALMOST AS OLD AS THE UNIVERSE', card: { desig: 'GLOBULAR CLUSTER · TUCANA', kind: 'The second brightest in the sky',
    quick: [['DISTANCE','14,700 ly'],['STARS','~1 million'],['DIAMETER','~120 ly'],['AGE','13 billion years'],['NAKED EYE','yes'],['PULSARS','25']],
    sections: [{t:'RECORD', rows:[['The rank','Behind only Omega Centauri in brightness'],['The illusion','It seems to sit inside the Small Magellanic Cloud, but it is much closer'],['The crowding','Stars collide and merge at the center']]}],
    facts: ['Almost as old as the universe, and visible to the naked eye from the southern hemisphere.'] } },
  ngc604: { hint: 'THE LARGEST NURSERY IN TRIANGULUM, 2.7 MILLION LIGHT-YEARS AWAY', card: { desig: 'GIANT NURSERY · TRIANGULUM', kind: 'Fifty times wider than the Orion Nebula',
    quick: [['GALAXY','Triangulum'],['DISTANCE','2.73 million ly'],['WIDTH','~1,300 ly'],['AGE','~3.5 million years'],['GIANTS','more than 200'],['JWST','2024']],
    sections: [{t:'RECORD', rows:[['What it is','One of the largest star-forming regions of the Local Group'],['The center','More than 200 stars of types O and B, the hottest there are'],['The bubbles','Their wind opened caverns in the gas, photographed by Hubble and James Webb']]}],
    facts: ['In the Local Group, only the Tarantula is more active.'] } },
  ngc346: { hint: 'HOW STARS WERE BORN IN THE YOUNG UNIVERSE', card: { desig: 'NURSERY · SMALL CLOUD', kind: 'The window onto the young universe',
    quick: [['GALAXY','Small Cloud'],['DISTANCE','200,000 ly'],['STARS','~2,500'],['AGE','~3 million years'],['METALS','few'],['JWST','2023 and 2024']],
    sections: [{t:'RECORD', rows:[['Why it matters','The galaxy is poor in heavy elements, like those of the young universe'],['The surprise','James Webb found protoplanetary disks where theory did not predict them'],['The conclusion','Planets may form in far harsher conditions than once thought']]}],
    facts: ['It is the closest we get to seeing how the first stars of the universe formed.'] } },
  tarantula: { hint: 'THE LARGEST STAR FACTORY IN THE LOCAL GROUP, IN A NEIGHBORING GALAXY', card: { desig: 'GIANT NURSERY · MAGELLANIC', kind: 'Forty times the Orion Nebula',
    quick: [['GALAXY','Magellanic'],['DISTANCE','160,000 ly'],['WIDTH','~1,000 ly'],['STARS','~800,000'],['CENTER','R136'],['NAKED EYE','the galaxy, yes']],
    sections: [{t:'RECORD', rows:[['What it is','The largest star-forming region in the whole Local Group'],['R136','At the center, the cluster with the most massive stars known'],['If it were close','At Orion\'s distance, it would cast shadows here on Earth at night']]}],
    facts: ['It sits in a galaxy that anyone in the southern hemisphere sees with the naked eye on a dark night.'] } },
  sn1987a: { hint: 'THE ONLY SUPERNOVA WHOSE NEUTRINOS HUMANITY DETECTED', card: { desig: 'SUPERNOVA · MAGELLANIC', kind: 'The explosion a generation watched live',
    quick: [['GALAXY','Magellanic'],['EXPLODED','02/23/1987'],['DISTANCE','168,000 ly'],['NEUTRINOS','24 detected'],['NAKED EYE','it was, for months'],['REMNANT','neutron star']],
    sections: [{t:'RECORD', rows:[['1987','The nearest supernova since 1604, visible to the naked eye from the southern hemisphere'],['The neutrinos','They arrived hours before the light and founded neutrino astronomy'],['2024','James Webb confirmed the neutron star hidden in the dust']]}],
    facts: ['Many people alive today saw, with the naked eye, a star exploding in another galaxy.'] } },
  roseta: { hint: 'A 130-LIGHT-YEAR FLOWER OF GAS, NEXT TO ORION', card: { desig: 'EMISSION NEBULA · MONOCEROS', kind: 'The flower of the winter sky',
    quick: [['DISTANCE','5,200 ly'],['WIDTH','~130 ly'],['CATALOG','NGC 2237'],['IN THE SKY','5 full Moons'],['HOLE','~30 ly'],['AGE','~2 million years']],
    sections: [{t:'RECORD', rows:[['The shape','The central hole was carved by the wind of the stars born there'],['The cluster','NGC 2244, some two million years old, lives inside it'],['Where to look','Next to Orion, but too faint for the eye: it is a photography target']]}],
    facts: ['It sits in the most famous region of the sky and almost nobody knows it is there.'] } },
  olhodegato: { hint: 'ELEVEN RINGS, A PUFF EVERY 1,500 YEARS', card: { desig: 'NGC 6543 · PLANETARY', kind: 'The eye that stares back',
    quick: [['DISTANCE','~3,300 ly'],['CATALOG','NGC 6543'],['SHELLS','11'],['CONSTELLATION','Draco']],
    sections: [{t:'RECORD', rows:[['What it is','A planetary nebula of concentric shells'],['The milestone','Here Huggins proved in 1864 that a nebula is gas'],['The nickname','The cat\'s eye the internet calls Sauron']]}],
    facts: ['Astrophysics was born here, in an 1864 spectroscope.'] } },
  carina: { hint: 'THE LARGEST NEBULA IN THE SKY, VISIBLE TO THE NAKED EYE FROM THE SOUTH', card: { desig: 'GIANT NURSERY · CARINA', kind: 'Four times Orion, with the bomb star',
    quick: [['DISTANCE','7,500 ly'],['CATALOG','NGC 3372'],['WIDTH','~300 ly'],['NAKED EYE','yes'],['RESIDENT','Eta Carinae'],['JWST','1st image, 2022']],
    sections: [{t:'RECORD', rows:[['What it is','The largest stellar nursery visible from Earth'],['Eta Carinae','The binary that almost exploded in 1843 and may finish the job'],['JWST','The Cosmic Cliffs of 2022 came from the edge of here']]}],
    facts: ['The southern hemisphere sees the largest nebula in the sky with the naked eye, and almost nobody knows.'] } },
  omega: { hint: 'TEN MILLION STARS, VISIBLE TO THE NAKED EYE FROM THE SOUTH', card: { desig: 'GLOBULAR CLUSTER · CENTAURUS', kind: 'The largest in the sky, and visible without a telescope',
    quick: [['DISTANCE','17,700 ly'],['STARS','~10 million'],['DIAMETER','~150 ly'],['AGE','12 billion years'],['NAKED EYE','yes'],['IN THE SKY','1 full Moon']],
    sections: [{t:'RECORD', rows:[['The mistake','Ptolemy cataloged it as a star, and the star name stuck'],['The suspicion','Stars of different generations suggest it was once a dwarf galaxy'],['Where to look','In Centaurus, high in the southern autumn sky']]}],
    facts: ['The only globular that anyone in the southern hemisphere can see with the naked eye on a dark night.'] } },
  veu: { hint: 'AN EXPLOSION FROM 15,000 YEARS AGO, STILL SPREADING', card: { desig: 'SUPERNOVA REMNANT · CYGNUS', kind: 'The shock wave that did not stop',
    quick: [['DISTANCE','2,400 ly'],['WIDTH','~110 ly'],['EXPLOSION','~15,000 years ago'],['IN THE SKY','6 full Moons'],['EXPANSION','1,500 km/s'],['CATALOG','Cygnus Loop']],
    sections: [{t:'RECORD', rows:[['What it is','The gas flung out by a supergiant that exploded with humans already on Earth'],['The nicknames','Witch\'s Broom, Pickering\'s Triangle, Network Nebula'],['The paradox','It covers six full Moons in the sky and still is invisible to the naked eye']]}],
    facts: ['Somebody here on Earth saw that star explode, shining brighter than Venus.'] } },
  lagoa: { hint: 'VISIBLE FROM THE BACKYARD, WITH BINOCULARS, IN THE WINTER SKY', card: { desig: 'EMISSION NEBULA · SAGITTARIUS', kind: 'The backyard nebula',
    quick: [['DISTANCE','4,100 ly'],['CATALOG','M8'],['WIDTH','~110 ly'],['BINOCULARS','yes'],['DISCOVERED','1654'],['IN THE SKY','3 full Moons']],
    sections: [{t:'RECORD', rows:[['What it is','A huge cloud of hydrogen lit by young stars'],['The nickname','It comes from the dark lane of dust that cuts it in half'],['Where to look','High in the southern winter sky, toward the center of the galaxy']]}],
    facts: ['One of the rare emission nebulae you can see without a telescope.'] } },
  trifida: { hint: 'THREE KINDS OF NEBULA IN A SINGLE OBJECT', card: { desig: 'TRIPLE NEBULA · SAGITTARIUS', kind: 'Red, blue and black at the same time',
    quick: [['DISTANCE','4,100 ly'],['CATALOG','M20'],['WIDTH','~42 ly'],['AGE','~300,000 years'],['PARTS','3 types'],['NEIGHBOR','the Lagoon']],
    sections: [{t:'RECORD', rows:[['Three in one','Emission in red, reflection in blue and lanes of dark dust'],['The name','Trifid: split in three by the trails of dust'],['Neighborhood','It sits in the same binocular field as the Lagoon']]}],
    facts: ['It is the only famous nebula that shows all three types at once.'] } },
  mayall2: { hint: 'TEN MILLION STARS IN A 90-LIGHT-YEAR BALL', card: { desig: 'GLOBULAR CLUSTER · ANDROMEDA', kind: 'The brightest in the Local Group',
    quick: [['GALAXY','Andromeda · M31'],['STARS','~10 million'],['AGE','12 billion years'],['DIAMETER','~90 ly'],['DISTANCE','2.5 million ly'],['SUSPECT','mid-sized black hole']],
    sections: [{t:'RECORD', rows:[['What it is','An ancient ball of stars orbiting Andromeda'],['The record','Brighter than any globular in the Milky Way'],['The doubt','It may be the core of a dwarf galaxy M31 devoured']]}],
    facts: ['The sky seen from inside it would have thousands of stars brighter than Venus.'] } },
  nucleoM31: { hint: 'A BLACK HOLE 50 TIMES LARGER THAN OUR GALAXY\'S', card: { desig: 'GALACTIC NUCLEUS · M31', kind: 'The heart of Andromeda',
    quick: [['GALAXY','Andromeda · M31'],['MASS','~140 million Suns'],['NUCLEUS','double, P1 and P2'],['DISTANCE','2.5 million ly'],['COMPARISON','50 × Sgr A*'],['FATE','merger with ours']],
    sections: [{t:'RECORD', rows:[['The double nucleus','Hubble saw two cores where there should be one: it is a misaligned disk of stars'],['The black hole','It sits at P2, with about 140 million solar masses'],['The meeting','If the two galaxies join, several billion years from now, it and the Milky Way\'s black hole become one']]}],
    facts: ['It has a ring of young stars that, by theory, should not be able to form there.'] } },
  m51uls: { hint: '28 MILLION LIGHT-YEARS: THE MOST DISTANT PLANET EVER SUSPECTED', card: { desig: 'X-RAY BINARY · M51', kind: 'Hunting planets in another galaxy',
    quick: [['GALAXY','Whirlpool · M51'],['DISTANCE','28 million ly'],['PLANETS','1 candidate'],['METHOD','X-ray transit'],['DETECTED','2021'],['LOCAL YEAR','~70 years']],
    sections: [{t:'RECORD', rows:[['2021','A 3-hour transit blacked out the binary\'s X-rays'],['The candidate','The size of Saturn, orbiting the remains of a dead star'],['Why it matters','It proved you can search for planets in other galaxies']]}],
    facts: ['A thousand times farther than any confirmed exoplanet.'] } },
  vega: { hint: 'THE STAR OF "CONTACT", OWNER OF THE 1ST DUST DISK EVER SEEN', card: { desig: 'STAR SYSTEM · LYRA', kind: 'The standard star',
    quick: [['STAR','A0V blue-white'],['DISTANCE','25 ly'],['DISK','yes, the 1st discovered'],['PLANETS','1 candidate'],['ROTATION','17 h'],['FUTURE','North Star in 13,700 AD']],
    sections: [{t:'RECORD', rows:[['The ruler of the sky','It defined magnitude 0: every stellar brightness has been measured against it'],['The disk','IRAS (1983) found here the 1st debris belt beyond the Sun'],['JWST (2024)','Photographed the disk too smooth: maybe there are no giant planets']]}],
    facts: ['The first star photographed (1850) and the first with a recorded spectrum.'],
    fict: 'Contact (Carl Sagan): the signal comes from here. · In Tanabata, she is the weaver Orihime.' } },
  fomalhaut: { hint: 'THE EYE OF SAURON: A RING OF DUST WITH A GHOST INSIDE', card: { desig: 'STAR SYSTEM · PISCIS AUSTRINUS', kind: 'The most photographed ring in the sky',
    quick: [['STAR','A3V, white and young'],['DISTANCE','25 ly'],['RINGS','3, seen by JWST'],['PLANETS','0 confirmed'],['AGE','440 million years'],['FAME','the 2008 photo']],
    sections: [{t:'RECORD', rows:[['The image','The dust ring with the blinded center became astronomy\'s "Eye of Sauron"'],['The ghost','Fomalhaut b was announced as a planet in 2008 and vanished in 2020'],['JWST','In 2023 it revealed three nested rings, a sign of planets we have not seen yet']]}],
    facts: ['A system under construction: here you can see planets being built, and debris colliding.'] } },
  barnard: { hint: 'THE FASTEST STAR IN THE SKY, AND THE 4TH NEAREST', card: { desig: 'STAR SYSTEM · OPHIUCHUS', kind: 'The runaway, finally with planets',
    quick: [['STAR','M4V red dwarf'],['DISTANCE','5.96 ly'],['PLANETS','4 (2024 and 2025)'],['AGE','~10 billion years'],['RECORD','proper motion'],['HEADING','it is approaching']],
    sections: [{t:'RECORD', rows:[['The record','No star crosses the sky so fast as seen from Earth'],['The soap opera','Decades of planets announced and denied, all instrument defects'],['The turn','2024: ESPRESSO confirmed Barnard b. In 2025, three more.'],['Future','In 11,800 AD it will be the nearest star to the Sun']]}],
    facts: ['A classic target of the first serious proposals for an interstellar probe.'] } },
  cygx1: { hint: 'THE FIRST BLACK HOLE SCIENCE ACCEPTED, AND HAWKING BET AGAINST IT', card: { desig: 'BLACK HOLE · CYGNUS', kind: 'The object of Hawking\'s bet',
    quick: [['MASS','21 Suns'],['DISTANCE','7,200 ly'],['DISCOVERED','1964'],['COMPANION','supergiant'],['ORBIT','5.6 d'],['BET','paid in 1990']],
    sections: [{t:'RECORD', rows:[['The importance','The first object widely accepted as a black hole'],['The bet','Hawking bet Thorne it was not one, and lost in 1990'],['How we see it','The gas torn from the companion shines in X-rays as it falls']]}],
    facts: ['Hawking paid the bet with a magazine subscription, to the annoyance of Thorne\'s wife.'] } },
  kepler16: { hint: 'THE SYSTEM OF THE DOUBLE SUNSET', card: { desig: 'STAR SYSTEM · CYGNUS', kind: 'Tatooine confirmed by telescope',
    quick: [['STARS','2 (K5V + M4V)'],['PLANETS','1 circumbinary'],['DISTANCE','245 ly'],['DANCE','41 days'],['PLANET\'S YEAR','229 d'],['DISCOVERED','2011']],
    sections: [{t:'RECORD', rows:[['The feat','The first confirmed planet orbiting two stars'],['The scene','Two suns setting, one orange and one red']]}],
    facts: ['ILM signed the paper. Seriously.'] } },
  psr1257: { hint: 'THE FIRST EXOPLANETS IN HISTORY · AROUND A PULSAR', card: { desig: 'PULSAR SYSTEM', kind: 'The unlikely cradle',
    quick: [['STAR','161 Hz pulsar'],['PLANETS','3'],['DISCOVERED','1992'],['THEME','the undead']],
    sections: [{t:'RECORD', rows:[['1992','Before 51 Peg, before everything: the first exoplanets were found HERE'],['How','The pulsar is a perfect clock; planets delay the pulses'],['Names','Lich, Draugr, Poltergeist, Phobetor: the IAU had fun']]}],
    facts: ['Even if life is impossible here, the discovery was revolutionary all the same.'] } },
  wasp12: { hint: 'WATCH: A STAR DEVOURING A PLANET', card: { desig: 'STAR SYSTEM', kind: 'The banquet in slow motion',
    quick: [['STAR','hot F'],['PLANETS','1 (doomed)'],['DISTANCE','~1,400 ly'],['LEFT','~3 million years']],
    sections: [{t:'RECORD', rows:[['The event','A shrinking orbit, an atmosphere being sucked away, all measured'],['The planet','Egg-shaped, darker than asphalt']]}],
    facts: ['The rare spectacle of the end of a world with a scheduled time.'] } },
  cnc55: { hint: 'A YEAR HERE LASTS 17.7 HOURS', card: { desig: 'STAR SYSTEM · CANCER', kind: 'Home of the diamond planet',
    quick: [['STAR','Copernicus (G8V)'],['PLANETS','5 (1 modeled)'],['DISTANCE','41 ly'],['HIGHLIGHT','55 Cnc e'],['VISIBLE','to the naked eye'],['DISCOVERED','2004']],
    sections: [{t:'RECORD', rows:[['The famous one','55 Cnc e, a super-Earth of lava, maybe of diamond'],['The others','4 more confirmed planets in the real catalog']]}],
    facts: ['Tap the planet for the details of the diamond hypothesis.'] } },
  hd189: { hint: 'HERE IT RAINS GLASS · SIDEWAYS', card: { desig: 'STAR SYSTEM · VULPECULA', kind: 'The most hostile blue in the galaxy',
    quick: [['STAR','active K dwarf'],['PLANETS','1'],['DISTANCE','64.5 ly'],['COLOR','cobalt blue, measured'],['WINDS','8,700 km/h'],['DISCOVERED','2005']],
    sections: [{t:'RECORD', rows:[['The planet','A hot Jupiter glued to its star'],['Why it matters','One of the most studied exoplanets: color, weather and even X-rays']]}],
    facts: ['Beautiful from afar. Up close, glass at 7 times the speed of sound.'] } },
  toi700: { hint: 'THE CALM RED DWARF WITH AN EARTH-SIZED WORLD', card: { desig: 'STAR SYSTEM · DORADO', kind: 'The TESS bet',
    quick: [['STAR','calm M2V'],['PLANETS','4'],['DISTANCE','101 ly'],['IN THE ZONE','d and e']],
    sections: [{t:'RECORD', rows:[['TOI-700 d','Earth-sized in the habitable zone, found by TESS in 2020'],['The advantage','Without flares, atmospheres can survive']]}],
    facts: ['One of the most promising addresses in the catalog.'] } },
  gliese581: { hint: 'THE SYSTEM OF THE PLANET THAT MAY NEVER HAVE EXISTED', card: { desig: 'STAR SYSTEM · LIBRA', kind: 'Science, hype and a ghost',
    quick: [['STAR','M3V'],['PLANETS','3 conf.'],['DISTANCE','20 ly'],['GHOST','581g "Zarmina"']],
    sections: [{t:'RECORD', rows:[['The soap opera','The "first habitable world" of 2010 evaporated in the reanalysis'],['Confirmed','581c, the super-Earth that became a lesson in humility'],['2029','The 501 messages Earth sent in 2008 arrive']]}],
    facts: ['Mark your calendar: our "hello" arrives in 2029.'] } },
  pegasi51: { hint: '1995: THE FIRST EXOPLANET AROUND A SUN-LIKE STAR', card: { desig: 'STAR SYSTEM · PEGASUS', kind: 'Ground zero of the exoplanets',
    quick: [['STAR','Helvetios (G2IV)'],['PLANETS','1 confirmed'],['DISTANCE','50.5 ly'],['DISCOVERED','1995'],['NOBEL','Physics 2019'],['CLASS','hot Jupiter number 1']],
    sections: [{t:'RECORD', rows:[['The feat','Mayor & Queloz caught Dimidium through the star\'s wobble'],['The impact','A gas giant with a 4-day year rewrote the theory of planet formation'],['The prize','The 2019 Nobel Prize in Physics, 24 years later']]}],
    facts: ['Everything this map shows beyond the Solar System descends from this discovery.'] } },
  lhs1140: { hint: 'THE BEST KNOWN CANDIDATE FOR A WORLD WITH LIQUID WATER', card: { desig: 'STAR SYSTEM · CETUS', kind: 'The most contested target of James Webb',
    quick: [['STAR','calm M4.5V'],['DISTANCE','48.5 ly'],['PLANETS','2'],['IN THE ZONE','b'],['WATER','10 to 20% of the mass'],['JWST','2024 and 2025']],
    sections: [{t:'RECORD', rows:[['The planet','LHS 1140 b is a super-Earth in the habitable zone, with the density of an ocean world'],['2024','A hint of a nitrogen atmosphere, like Earth\'s'],['The advantage','The star is calm, so an atmosphere would have a chance to survive']]}],
    facts: ['If liquid water is ever confirmed outside the Solar System, it will probably be here.'] } },
  k218: { hint: 'THE PLANET THAT MADE ALIEN-LIFE HEADLINES, TWICE', card: { desig: 'STAR SYSTEM · LEO', kind: 'The most famous controversy in astrobiology',
    quick: [['STAR','M2.5V red dwarf'],['DISTANCE','124 ly'],['PLANETS','2'],['IN THE ZONE','b'],['WATER','vapor confirmed'],['JWST','2023 and 2025']],
    sections: [{t:'RECORD', rows:[['2019','Water vapor detected, and the first-habitable-planet headline goes around the world'],['2023 and 2025','A weak signal of a gas that on Earth comes from marine life'],['The counterpoint','Independent reanalyses show the signal vanishing depending on the method']]}],
    facts: ['It is the clearest example of how hard it is to truly prove a biosignature.'] } },
  kepler186: { hint: 'THE FIRST EARTH-SIZED PLANET FOUND IN THE HABITABLE ZONE', card: { desig: 'STAR SYSTEM · CYGNUS', kind: 'Where the grass would be red',
    quick: [['STAR','M1V red dwarf'],['PLANETS','5'],['DISTANCE','580 ly'],['IN THE ZONE','f'],['DISCOVERED','2014'],['SIZE OF f','1.11 R⊕']],
    sections: [{t:'RECORD', rows:[['The milestone','Kepler-186f was the first Earth-sized planet in the habitable zone of another star'],['The light','It receives a third of the light the Earth gets, and red'],['The caveat','It sits at the cold edge of the zone: liquid water depends on a greenhouse']]}],
    facts: ['NASA made a travel poster with the slogan "where the grass is always redder".'] } },
  trappist: { hint: '7 WORLDS IN LESS SPACE THAN THE ORBIT OF MERCURY', card: { desig: 'STAR SYSTEM · AQUARIUS', kind: 'Seven compact worlds',
    quick: [['STAR','1 (M8V)'],['PLANETS','7 rocky'],['HABITABLE ZONE','3 of them'],['DISTANCE','40.7 ly'],['DISCOVERED','2016 to 2017'],['SCALE','fits inside the orbit of Mercury']],
    sections: [{t:'RECORD', rows:[['The star','An ultracool red dwarf, slightly larger than Jupiter'],['The prize','e, f and g in the habitable zone, and e is the favorite'],['James Webb','Partial verdict: b (~230 °C) and c (~110 °C) look like bare rock'],['The bet','If one of the habitable-zone planets has an atmosphere, it will be the headline of the decade']]}],
    facts: ['Seen from one planet, the neighbors would look larger than our Moon in the sky.'] } },
  alphacen: { hint: 'TRIPLE SYSTEM · PROXIMA KEEPS TWO PLANETS', card: { desig: 'STAR SYSTEM · CENTAURUS', kind: 'The next-door neighbors',
    quick: [['STARS','3 (A, B and Proxima)'],['PLANETS','2 confirmed'],['DISTANCE','4.24 to 4.37 ly'],['ORBIT A-B','79.9 years'],['HABITABLE ZONE','Proxima b'],['TRIP (today)','~70,000 years']],
    sections: [{t:'RECORD', rows:[['A and B','A Sun-like pair dancing at 11 to 36 AU'],['Proxima','A red dwarf 0.2 ly from the pair, out of scale HERE'],['Why it matters','The nearest system, target number 1 for interstellar probes']]}],
    facts: ['Breakthrough Starshot: light sails would arrive in ~20 years.'] } },
  sirius: { hint: 'THE WHITE DWARF SIRIUS B ORBITS EVERY 50 YEARS', card: { desig: 'STAR SYSTEM · CANIS MAJOR', kind: 'The brightest one + a stellar corpse',
    quick: [['STARS','2 (A1V + white dwarf)'],['DISTANCE','8.6 ly'],['ORBIT','50.1 years'],['BRIGHTNESS','the brightest in the sky'],['PLANETS','none known'],['AGE','~240 million years']],
    sections: [{t:'RECORD', rows:[['Sirius A','White, 25 × the light of the Sun'],['Sirius B','The mass of the Sun in the size of the Earth'],['History','B was predicted by mathematics 18 years before it was seen']]}],
    facts: ['In ancient Egypt, its rising announced the flooding of the Nile.'] } },
  kepler452: { hint: 'HOME OF "EARTH 2.0" · TAP TO VISIT', card: { desig: 'STAR SYSTEM · CYGNUS', kind: 'A glimpse of our future',
    quick: [['STAR','1 (G2, 6 billion years)'],['PLANETS','1 confirmed'],['DISTANCE','~1,800 ly'],['DISCOVERED','2015 · Kepler'],['NICKNAME','Earth 2.0'],['LOCAL YEAR','385 days']],
    sections: [{t:'RECORD', rows:[['The star','Like the Sun, 1.5 billion years older'],['The planet','A super-Earth in the habitable zone for 6 billion years'],['The lesson','It shows how our system may age']]}],
    facts: ['The light we see left there in the Iron Age.'] } },
  betelgeuse: { hint: 'NO PLANET CATALOGED · SUPERGIANT AT THE END OF ITS LIFE', card: { desig: 'STAR SYSTEM · ORION', kind: 'A magnificent time bomb',
    quick: [['STAR','1 supergiant'],['RADIUS','~760 R☉'],['PLANETS','none cataloged'],['DISTANCE','~550 ly'],['AGE','~10 million years'],['FATE','supernova']],
    sections: [{t:'RECORD', rows:[['Scale','In the Sun\'s place, it would swallow everything out to Mars and the asteroid belt'],['2019 to 2020','The Great Dimming: dust knocked the brightness down'],['When it explodes','It will shine like the full Moon, visible by day']]}],
    facts: ['It may have already exploded; the light would take ~550 years to tell us.'] } },
  polaris: { hint: 'THE NORTH STAR · THE EARTH\'S AXIS POINTS HERE', card: { desig: 'STAR SYSTEM · URSA MINOR', kind: 'The still point of the sky',
    quick: [['STAR','triple Cepheid'],['RADIUS','~37 R☉'],['DISTANCE','~433 ly'],['PULSE','4 days'],['NORTH UNTIL','~12,000 years (then Vega)']],
    sections: [{t:'RECORD', rows:[['The post','The Earth\'s axis points almost exactly at it'],['Precession','Thuban was once the north; Vega will be'],['The ruler','A Cepheid: its pulse measures distances across the universe']]}],
    facts: ['In a long-exposure photo of the sky, it is the center of the star trails.'] } },
  procyon: { hint: 'THE WHITE DWARF PROCYON B ORBITS EVERY 40.8 YEARS', card: { desig: 'STAR SYSTEM · CANIS MINOR', kind: 'The neighbor and the hidden white dwarf',
    quick: [['STARS','2 (F5 + white dwarf)'],['DISTANCE','11.5 ly'],['RADIUS','2.05 R☉'],['ORBIT OF THE PAIR','40.8 years']],
    sections: [{t:'RECORD', rows:[['The neighborhood','One of the closest stars to the Sun, the eighth brightest in the sky'],['The white dwarf','Predicted in 1844 from the wobble and seen only in 1896'],['The name','Before the dog: it rises shortly before Sirius']]}],
    facts: ['Like Sirius, it has a white dwarf beside it: the two brightest neighbors of the Sun both keep a stellar corpse.'] } },
  altair: { hint: 'THE OVAL STAR · ONE TURN IN 9 HOURS', card: { desig: 'STAR SYSTEM · AQUILA', kind: 'The flattened spinning top',
    quick: [['STAR','1 (A7 V)'],['DISTANCE','16.7 ly'],['RADIUS','1.6 to 2.0 R☉'],['DAY','~9 hours']],
    sections: [{t:'RECORD', rows:[['The spin','The equator runs at 290 km/s and the star becomes oval'],['The photo','The first ordinary star with its surface photographed, in 2007'],['In the sky','The southern tip of the Summer Triangle']]}],
    facts: ['It spins so fast that it is 25 percent wider at the equator than at the poles.'] } },
  deneb: { hint: 'WHITE SUPERGIANT · 200,000 SUNS', card: { desig: 'STAR SYSTEM · CYGNUS', kind: 'The tail of the Swan, a distant beacon',
    quick: [['STAR','1 supergiant'],['DISTANCE','~2,600 ly'],['RADIUS','~200 R☉'],['BRIGHTNESS','~200,000 Suns'],['FATE','supernova']],
    sections: [{t:'RECORD', rows:[['Scale','200 solar radii: it would reach near the orbit of the Earth'],['The light','It left the star around the time of ancient Rome'],['The future','Pole star around the year 9800']]}],
    facts: ['The most distant of the first-magnitude stars in the sky.'] } },
  aldebaran: { hint: 'ORANGE GIANT · THE FUTURE OF THE SUN', card: { desig: 'STAR SYSTEM · TAURUS', kind: 'The eye of the Bull, an aged Sun',
    quick: [['STAR','1 orange giant'],['RADIUS','~44 R☉'],['PLANETS','1 candidate under debate'],['DISTANCE','65 ly'],['HEADING','Pioneer 10 is traveling here']],
    sections: [{t:'RECORD', rows:[['Scale','44 times the radius of the Sun: it would swallow Mercury with room to spare'],['The Hyades','The V of Taurus lies in the background, at TWICE the distance'],['Occultations','The Moon passes in front of it several times a year']]}],
    facts: ['It is a portrait of the Sun\'s future: a similar star that has already swelled.'] } },
  rigel: { hint: 'BLUE SUPERGIANT · 120,000 SUNS', card: { desig: 'STAR SYSTEM · ORION', kind: 'The blue foot of the hunter',
    quick: [['STAR','blue supergiant (system of 4)'],['RADIUS','~75 R☉'],['BRIGHTNESS','~120,000 Suns'],['DISTANCE','~860 ly'],['FATE','supernova']],
    sections: [{t:'RECORD', rows:[['The contrast','Orion has both: blue Rigel at the foot, red Betelgeuse at the shoulder'],['The Witch','Its light lights up the Witch Head Nebula'],['Family','At least four stars in the system']]}],
    facts: ['The 7th brightest star in the sky, even at 860 light-years.'] } },
  antares: { hint: 'THE RIVAL OF MARS · HEART OF THE SCORPION', card: { desig: 'STAR SYSTEM · SCORPIUS', kind: 'The red rival of Mars',
    quick: [['STAR','supergiant + blue companion'],['RADIUS','~680 R☉'],['MASS','~12 Suns'],['DISTANCE','~550 ly'],['FATE','supernova']],
    sections: [{t:'RECORD', rows:[['Scale','In the Sun\'s place, the surface would reach past the asteroid belt'],['The name','Anti-Ares: the rival of Mars in the sky'],['Antares B','The companion that looks green by contrast']]}],
    facts: ['Every two years Mars passes near it in the sky and the duel of reds happens again.'] } },
  sgra: { hint: 'THE CENTER OF THE MILKY WAY: EVERYTHING HERE ORBITS THIS POINT', card: { desig: 'BLACK HOLE · GALACTIC CENTER', kind: 'Our central address',
    quick: [['MASS','4.3 million Suns'],['DISTANCE','26,000 ly'],['PHOTO','EHT · 2022'],['NOBEL','2020'],['WITNESS','the star S2'],['SUN\'S LAP','230 million years']],
    sections: [{t:'RECORD', rows:[['How we know','Decades measuring stars that orbit an invisible point'],['S2','It passes at 3% of the speed of light and completes a lap in 16 years'],['2022','The Event Horizon Telescope photographed its shadow']]}],
    facts: ['Everything that exists in the Milky Way, including you, is orbiting this point.'] } },
  m16: { hint: 'THE PILLARS OF CREATION: EACH COLUMN IS LIGHT-YEARS TALL', card: { desig: 'STELLAR NURSERY · SERPENS', kind: 'Where stars are born',
    quick: [['DISTANCE','6,500 ly'],['CATALOG','Messier 16'],['AGE','1 to 2 million years'],['PILLARS','4 to 5 ly tall'],['PHOTO','Hubble 1995'],['REVISITED','JWST 2022']],
    sections: [{t:'RECORD', rows:[['The nebula','A giant cloud of hydrogen where hundreds of stars have formed'],['The Pillars','Columns of gas resisting the radiation, with stars being born inside'],['Scale','Each column is taller than the distance from the Sun to Alpha Centauri'],['Warning','The scene here is symbolic: nebulae have no orbits']]}],
    facts: ['The first object on this map that is neither a star nor a planet: it is the cradle of both.'] } },
  orion: { hint: 'YOU HAVE ALREADY SEEN THIS NEBULA WITH THE NAKED EYE, IN THE SWORD OF ORION', card: { desig: 'STELLAR NURSERY · ORION', kind: 'The nearest star factory',
    quick: [['DISTANCE','1,344 ly'],['CATALOG','M42'],['WIDTH','24 ly'],['BEING BORN','~3,000 stars'],['NAKED EYE','yes'],['DISKS','hundreds']],
    sections: [{t:'RECORD', rows:[['What it is','A giant cloud lit by four young stars, the Trapezium'],['Why it matters','It is where we see solar systems forming in real time'],['JWST','Found organic molecules and free-floating planets in pairs, the JuMBOs']]}],
    facts: ['The fuzzy patch in the sword of Orion, which everyone has seen without knowing what it was.'] } },
  sol: {
    hint: 'TAP A PLANET TO LOCK THE LINK',
    card: {
      desig: 'STAR SYSTEM · ORION ARM', kind: 'Home',
      quick: [['STAR','1 (G2V)'],['PLANETS','8'],['MOONS','290+'],['AGE','4.6 billion years'],['INHABITED','1 confirmed'],['PROBES OUTSIDE','5']],
      sections: [{t:'RECORD', rows:[['Address','Orion Arm, ~26,000 ly from the galactic center'],['Lap around the galaxy','~230 million years'],['Frontier','The heliopause, Voyager 1 and 2 have already crossed it'],['Nearest neighbor','Alpha Centauri, 4.37 ly away']]}],
      facts: ['Tap the star or a planet to see its data; tap again to enter.']
    }
  }
},
/* r325 · as fichas das fronteiras e das marcas do céu (heliopausa, eclíptica, centro da galáxia, linha de gelo, zona habitável) */
__front: {
  heliopausa: { desig: 'FRONTIER · ~120 AU', kind: 'Where the wind from the Sun stops blowing',
    quick: [['DISTANCE','~120 AU from the Sun'],['WHAT IT IS','the end of the solar wind bubble'],['WHO CROSSED IT','Voyager 1 in 2012'],['THE SECOND','Voyager 2 in 2018'],['THICKNESS','~1 AU of transition'],['SHAPE','flattened, like the bow of a boat']],
    sections: [
      {t:'WHAT HAPPENS HERE', rows:[['The bubble','The Sun blows particles in every direction and carves a bubble in the gas of the galaxy'],['The limit','Here the pressure of the solar wind equals that of the interstellar medium, and it stops'],['Not the end','The gravity of the Sun goes on far beyond: the Oort Cloud reaches almost a light-year'],['The shape','It is not a sphere: the Sun moves through the galaxy and the bubble has a bow and a tail']]},
      {t:'THE CROSSING', rows:[['2012','Voyager 1 recorded the drop in particles from the Sun and the rise in cosmic rays'],['2018','Voyager 2 crossed at another point and confirmed that the frontier is thin'],['The silence','Both keep transmitting from the outside, fainter every year'],['New Horizons','It is still inside, and should cross in the 2040s']]}],
    facts: ['Voyager 1 crossed this frontier in 2012 and became the first human object in interstellar space.','It is not the end of the Solar System: the gravity of the Sun rules the Oort Cloud out to almost a light-year from here.','The bubble is not round: since the Sun travels through the galaxy, it has a bow in front and a tail behind.'] },
  zodiaco: { desig: 'CIRCLE OF THE SKY · THE PLANE OF THE ORBIT', kind: 'The line along which the Sun and the planets walk',
    quick: [['WHAT IT IS','the plane of the orbit of the Earth stretched out to the sky'],['IN THE SKY','a full circle, not a ring around the Sun'],['WHO WALKS ON IT','the Sun, the Moon and every planet'],['TILT','23.4 degrees from the equator'],['CROSSES','13 constellations, counting Ophiuchus'],['USEFUL FOR','finding planets in the sky: off the line, it is not a planet']],
    sections: [
      {t:'WHAT IT REALLY IS', rows:[['The definition','It is the plane in which the Earth orbits, projected on the sphere of the sky'],['Why the Sun follows it','Seen from in here, the Sun seems to walk along it one degree a day'],['Why the planets too','They all orbit in almost the same plane, so they always show up on this same line'],['The obliquity','It crosses the celestial equator at 23.4 degrees: that tilt is what makes the seasons']]},
      {t:'THE CONSTELLATIONS IT CROSSES', rows:[['There are thirteen','The ecliptic runs through OPHIUCHUS between Scorpius and Sagittarius: the old list of twelve left it out'],['Different times','The Sun takes 44 days to cross Virgo and only 7 to cross Scorpius'],['The precession','The axis of the Earth wobbles in a cycle of 26 thousand years, and the sky has slipped almost one constellation since antiquity'],['The astronomical use','It is the ruler for finding planets, eclipses and occultations: everything happens close to it']]}],
    facts: ['The ecliptic is a LINE IN THE SKY, not a ring around the Sun: it is the plane of our orbit stretched out to the stars.','It crosses thirteen constellations, and the Sun takes 44 days to cross Virgo against 7 days in Scorpius.','Every eclipse happens when the Moon crosses exactly this line: hence the name.'] },
  centro: { desig: 'BLACK HOLE · THE CENTER OF THE GALAXY', kind: 'The black hole around which everything here revolves',
    quick: [['DISTANCE','~26,000 light-years'],['MASS','4.3 million Suns'],['THE HORIZON','25 million km'],['THE SHADOW','66 million km'],['THE LAP OF THE SUN','~230 million years'],['THE PHOTO','2022, the second in history']],
    sections: [
      {t:'UP CLOSE', rows:[['The shadow','The black disk is larger than the black hole: light that passes too close falls in, so the gap it leaves is 66 million km wide, a little more than from the Sun to Mercury'],['The horizon','The edge of no return is 25 million km wide, eighteen times the width of the Sun'],['The ring','The gas behind it shows above and below: gravity bends its light toward you. Turn the camera to see it from the side'],['Seen from home','It is the size of an orange on the Moon. The photo took a telescope as large as the Earth']]},
      {t:'WHAT IS MEASURED AND WHAT IS DRAWN', rows:[['Measured','The mass, the distance, the spin of the gas (one lap an hour, at a third of the speed of light) and its tilt'],['Computed','The path of every ray of light around a black hole that does not rotate; the real one does, and the shadow changes little'],['Drawn','The gas and the colors, which are those of the photo: it was taken in radio waves, and to the naked eye it would look different'],['The rush','Here the gas spins 90 times faster than it really does, so that you can see it']]},
      {t:'THE STARS AROUND IT', rows:[['The orbits','The 36 ellipses are measured: thirty years of pictures, which earned the 2020 Nobel Prize. Zoom out to see them and tap one'],['S2','It completes a lap in 16 years and reaches almost 3 percent of the speed of light'],['The core','There are more than a hundred thousand stars in the central light-year. Around the Sun, in the same space, none: the nearest is four away'],['The dust','From here none of this can be seen in ordinary light: only in radio and infrared']]},
      {t:'OUR LAP', rows:[['The trip','The Solar System orbits this center at 220 km per second'],['The galactic year','One lap takes about 230 million years'],['How many laps','The Sun has completed some 20 since it was born'],['The last time','On the previous lap, the dinosaurs had not even appeared around here']]}],
    facts: ['In this direction, 26 thousand light-years away, lies the black hole of 4.3 million Suns around which the Solar System revolves.','The Sun takes 230 million years to complete a lap: on the previous one, the dinosaurs did not exist yet.','Following stars that orbit this invisible point earned the 2020 Nobel Prize in Physics.'] },
  gelo: { desig: 'FRONTIER · ~2.7 AU', kind: 'Where water turned to ice and the giants were born',
    quick: [['WHERE IT IS','~2.7 AU, inside the belt'],['WHAT IT SEPARATES','rocky worlds on one side, giants on the other'],['WHY','beyond it water becomes solid ice'],['THE EFFECT','far more material to gather'],['JUPITER','grew just past it'],['TODAY','the line is elsewhere: the Sun has changed']],
    sections: [
      {t:'THE LINE THAT SPLIT THE SYSTEM', rows:[['The idea','In the disk that formed the planets, up to a certain distance the heat of the Sun kept water as vapor'],['Beyond it','Water froze, and ice is plenty of solid material to stick onto a planet'],['The result','On this side four small rocky worlds were left; on the far side, four giants'],['The belt','It falls right in the middle of the asteroid belt, which is why there are dry rocks on one side and icy ones on the other']]},
      {t:'WHAT THIS EXPLAINS', rows:[['The size of Jupiter','It was born just past the line, gathered ice and fattened until it pulled in gas'],['The water of the Earth','The Earth formed dry: its water probably came from outside, brought from beyond the line'],['Ceres','It sits on the frontier and has ice: a survivor of the split'],['In other systems','The same line explains where to find gas giants out there']]}],
    facts: ['This is the line that explains why the four small planets stayed in here and the four giants out there.','The Earth probably formed dry: the water you drink came from bodies born beyond this frontier.','It runs right through the middle of the belt: that is why there are dry asteroids on one side and icy ones on the other.'] },
  zonahab: { desig: 'BAND · 0.95 TO 1.67 AU', kind: 'The band where water can be liquid',
    quick: [['IN THE SOLAR SYSTEM','0.95 to 1.67 AU'],['WHO IS INSIDE','the Earth, with room to spare'],['ON THE EDGE','Mars, on the cold side'],['OUTSIDE','Venus, too hot'],['THE NICKNAME','the Goldilocks zone'],['NO GUARANTEE','of life, it only allows liquid water']],
    sections: [
      {t:'WHAT IT IS', rows:[['The math','The distance at which the light of the star keeps water liquid on the surface'],['Goldilocks','Not too hot, not too cold: hence the nickname'],['It depends on the star','Around a red dwarf it sits very close in; around a giant, far out'],['It moves','The Sun heats up over time and the band drifts outward: in 1 billion years the Earth is left out']]},
      {t:'THE COUNTEREXAMPLES', rows:[['Venus','It is almost on the inner edge and became a 460-degree furnace through the greenhouse effect'],['Mars','It is inside the band and still lost its atmosphere and its water'],['Enceladus and Europa','They are FAR outside and have liquid oceans, heated by tides'],['The lesson','Being in the band is not enough, and being outside it rules no one out']]}],
    facts: ['Venus is almost on the edge of the habitable zone and still has 460 degrees at the surface.','Europa and Enceladus are far outside the band and have oceans of liquid water through tidal heating.','The band drifts outward over time: the Sun heats up, and 1 billion years from now the Earth will be on the hot side of it.'] }
}
};
/* r330:ini · o resto do inglês: os marcos das linhas do tempo (rótulo e fala, na mesma ordem dos marcos do index.html) e as 25 fichas das figuras do céu (CEU_FICHA). O index.html aplica por cima do português */
window.DADOS_EN.__marcos = {
"viking1": [["LAUNCH · TITAN-CENTAUR",null],["MARS ORBIT","Ten months of travel on a Hohmann transfer: the route is the Lambert solution between Earth and Mars (JPL does not keep the Viking trajectory)."],["LANDING · CHRYSE PLANITIA","July 20, 1976: the first photo of the surface of Mars."],["THE LIFE EXPERIMENTS",null]],
"lucy": [["LAUNCH","October 16, 2021, on an Atlas V; one solar array did not fully latch, and the mission carried on anyway."],["EARTH","October 16, 2022: the first slingshot, at 350 km, lower than the ISS."],["DINKINESH","November 1, 2023: the dress rehearsal at a 790 m asteroid of the main belt, which turned out to have a double moon, Selam."],["EARTH AGAIN","December 13, 2024: the second slingshot sends the probe to the Trojans."],["DONALDJOHANSON","April 20, 2025: an 8 km asteroid shaped like two cones touching, named after the discoverer of the Lucy fossil."],["EURYBATES","August 2027: the first Trojan, with its small moon Queta; then Polymele, Leucus and Orus."],["PATROCLUS AND MENOETIUS","March 2033: the binary pair of the Trojan camp, the last stop."]],
"juice": [["LAUNCH","April 14, 2023: the second-to-last Ariane 5, from Kourou, French Guiana."],["THE DOUBLE SLINGSHOT","August 2024: it passes the Moon and Earth within 24 hours, the first double Moon-Earth slingshot in history."],["VENUS","August 2025: the slingshot at Venus, with the probe shielded from the heat by its antenna."],["EARTH AGAIN","September 2026: the second pass by Earth."],["EARTH A THIRD TIME","January 2029: the last slingshot, the one that sends the probe to Jupiter."],["JUPITER","July 2031: arrival; in 2034, orbit around Ganymede."]],
"clipper": [["LAUNCH","October 14, 2024, on a Falcon Heavy from Cape Canaveral, after Hurricane Milton delayed liftoff."],["MARS","March 1, 2025: the slingshot at Mars, passing at 884 km and testing the instruments on the planet."],["EARTH","December 3, 2026: the Earth slingshot that sends it to Jupiter."],["JUPITER","April 2030: arrival; the 49 flybys of Europa begin in 2031."]],
"parker": [["LAUNCH","On a Delta IV Heavy, bearing the name of a living scientist, who was watching."],["VENUS 1","The first of the seven slingshots: each one steals speed and shrinks the orbit."],["THE FIRST PERIHELION","At 24 million km from the Sun: already the record for proximity."],["INSIDE THE CORONA","The first spacecraft to fly through the atmosphere of the Sun."],["VENUS 7","The last slingshot: the final 88-day orbit."],["THE RECORD DIVE","December 24, 2024: 6.1 million km from the surface of the Sun, inside the corona, at 692 thousand km/h. The shield at 1,400 °C, the instruments in the shade at room temperature."],["THE SECOND DIVE","March 22, 2025: the same distance and the same speed; the sign of life arrived days later, as with the first."],["THE THIRD, AND THE END OF THE PRIMARY MISSION","June 19, 2025: the seven-year mission is accomplished; the extended one goes on for as long as the fuel and the shield hold out."]],
"cassini": [["LAUNCH",null],["VENUS","The first of the four slingshots: without them the rocket could not have carried 5.6 metric tons to Saturn."],["VENUS AGAIN",null],["EARTH","At an altitude of 1,171 km: the slingshot that sent it outward."],["JUPITER FLYBY","At 9.7 million km: the last push, with photos taken together with Galileo."],["ARRIVAL AT SATURN","It crosses the ring plane and fires its engine for 96 minutes to stay."],["HUYGENS DESCENDS TO TITAN","The first descent onto a world of the outer solar system."],["THE DAY THE EARTH SMILED",null],["THE GRAND FINALE","22 dives between the rings and the planet."],["THE FINAL PLUNGE","Cassini became part of Saturn: the plunge protected the ocean moons."]],
"pathfinder": [["LAUNCH",null],["LANDING ON AIRBAGS","It bounced 15 times wrapped in airbags, and came to rest in one piece."],["SOJOURNER ON THE ROAD",null],["LAST SIGNAL",null]],
"voyager1": [["LAUNCH","Sixteen days after its sister, but on a faster route: it would soon pull ahead of her."],["JUPITER","At 206 thousand km from the cloud tops; days later, the first photo of an active volcano beyond Earth, on Io."],["SATURN","At 124 thousand km from the clouds, right after skimming past Titan: the deflection flung it north of the plane of the planets."],["PALE BLUE DOT","At 6 billion km, it turns its camera around and photographs Earth: less than a pixel."],["INTERSTELLAR SPACE","The wind of the Sun is left behind: the first human object among the stars."],["ONE LIGHT-DAY","The first thing made by people to be one light-day from Earth: the signal takes 24 hours to arrive."]],
"voyager2": [["LAUNCH","The first to leave, on a longer route: the only one that would pass by all four giants."],["JUPITER",null],["SATURN",null],["URANUS","At 81 thousand km from the clouds: the only visit to Uranus to this day."],["NEPTUNE","At 29 thousand km from the center, skimming the north pole: the closest pass of the whole journey."],["INTERSTELLAR SPACE",null]],
"newhorizons": [["LAUNCH","The fastest launch in history: it passed the orbit of the Moon in nine hours."],["JUPITER","The slingshot that shortened the trip by three years."],["PLUTO","At 12,500 km from the surface: the nitrogen heart appears."],["ARROKOTH","The most distant object ever visited up close."]],
"pioneer10": [["LAUNCH",null],["JUPITER","At 132 thousand km from the clouds: the first spacecraft to cross the radiation of Jupiter."],["BEYOND NEPTUNE","The first spacecraft to pass the orbit of the most distant planet."],["LAST SIGNAL",null]],
"slim": [["LAUNCH · TANEGASHIMA",null],["THE ECONOMY ROUTE","The lunar flyby flings the probe onto a loop of 1.4 million km: more time, less fuel."],["LUNAR ORBIT",null],["PRECISION LANDING","55 meters from the target: the era of pinpoint landing has begun."],["UPSIDE DOWN, ALIVE",null]],
"change4": [["LAUNCH · XICHANG",null],["LUNAR ORBIT",null],["WAITING FOR DAWN",null],["DESCENT ON THE FAR SIDE",null],["LANDING · VON KÁRMÁN CRATER","The signal came over the Queqiao bridge: landed where no one could see."]],
"luna9": [["LAUNCH · BAIKONUR",null],["DIRECT DESCENT",null],["SOFT LANDING · OCEANUS PROCELLARUM","The ground held: it was possible to walk on the Moon."]],
"luna16": [["LAUNCH",null],["LUNAR ORBIT",null],["LANDING · SEA OF FERTILITY",null],["LIFTOFF WITH THE SAMPLES","101 grams of Moon on board, with no one at the wheel."],["CAPSULE ON THE STEPPE",null]],
"apollo17": [["NIGHT LAUNCH",null],["THE BLUE MARBLE PHOTO",null],["LUNAR ORBIT",null],["LANDING AT TAURUS-LITTROW",null],["THE LAST STEP","Cernan: We leave as we came and, God willing, as we shall return, with peace and hope for all mankind."],["LIFTOFF",null],["BOUND FOR EARTH",null],["SPLASHDOWN",null]],
"apollo8": [["LAUNCH",null],["BOUND FOR THE MOON",null],["LUNAR ORBIT",null],["EARTHRISE","Anders: Oh my God! Look at that picture over there! There's the Earth coming up. Wow, is that pretty."],["THE GENESIS READING","On Christmas Eve, to the largest audience in history up to that time."],["BOUND FOR EARTH",null],["SPLASHDOWN",null]],
"artemis1": [["LAUNCH · SLS",null],["ARRIVAL AT THE MOON","The low pass 130 km above the surface, over the far side, that throws Orion into the distant orbit."],["DISTANT RETROGRADE ORBIT",null],["DISTANCE RECORD","432,210 km from Earth: the farthest a spacecraft built for people has ever gone."],["FAREWELL TO THE MOON",null],["THE LOW PASS HOME",null],["SPLASHDOWN","The shield withstood the 40 thousand km/h: the way is open again."]],
"artemis2": [["LAUNCH",null],["HIGH TEST ORBIT",null],["BOUND FOR THE MOON","Six minutes of Orion's own engine, 388 m/s: the road to the Moon."],["AROUND THE MOON AND A RECORD","6,545 km above the far side and, minutes later, 406,771 km from Earth: never have humans gone so far."],["SPLASHDOWN",null]],
"apollo11": [["LAUNCH",null],["BOUND FOR THE MOON",null],["LUNAR ORBIT",null],["THE LANDING","Houston, Tranquility Base here. The Eagle has landed."],["ONE SMALL STEP","That's one small step for man, one giant leap for mankind."],["LIFTOFF FROM THE MOON",null],["BOUND FOR EARTH",null],["SPLASHDOWN",null]],
"apollo13": [["LAUNCH",null],["THE EXPLOSION","Swigert: Okay, Houston, we've had a problem here."],["AROUND THE MOON AND A RECORD","254 km above the far side and, in the same minute, 400 thousand km from Earth: no one had ever gone so far."],["THE RETURN BURN","Two hours after rounding the Moon, the engine of the lunar module sped up the return by nine hours."],["SPLASHDOWN",null]],
"p67": [["PERIHELION WITH ROSETTA ALONGSIDE","The probe accompanies the comet at its closest point to the Sun: jets of gas and dust everywhere."],["FAREWELL, ROSETTA","The probe lands on the comet on purpose and shuts down: it is still there today."],["APHELION","Near the orbit of Jupiter, which in November 2018 bends the plane of the comet and brings its next return forward."],["PERIHELION WITHOUT A VISITOR","Ten days later it passes 63 million km from Earth, the closest distance since 1982."],["APHELION",null],["NEXT PERIHELION",null]],
"halley": [["HALLEY OBSERVES IT","Edmond Halley sees the passage of 1682 and, in 1705, realizes that 1531, 1607 and 1682 were the SAME comet: he predicts its return for 1758."],["THE PREDICTED RETURN","Johann Palitzsch finds it again on Christmas night of 1758: the first prediction of a comet comes true. Halley had died in 1742."],["MARK TWAIN IS BORN","The writer is born two weeks after perihelion and swears he will go out with the comet."],["THE CYANOGEN PANIC","Earth passes through the tail: newspapers talk of poison gas and anti-comet pills go on sale. Twain dies one day after perihelion, as he swore."],["THE ARMADA","Five probes visit it: Giotto, from ESA, photographs the nucleus from 600 km."],["APHELION","At 35 AU, beyond Neptune: the return begins."],["NEXT PERIHELION","July 28, 2061: the next visit, far better than the one of 1986."]],
"swift": [["LAST VISIT","December 1992: the return that confirmed the 133-year orbit and put the scare of 2126 to rest"],["APHELION","At 51 AU, beyond Pluto: the farthest point of the orbit"],["NEXT PERIHELION","In August 2126 it passes 23 million km from Earth: close, but with no danger"]],
"encke": [["PERIHELION","OCT 22, 2023: at 0.34 AU from the Sun, inside the orbit of Mercury, as it does every 3.3 years"],["APHELION","At 4.1 AU, inside the asteroid belt: it never goes far"],["NEXT PERIHELION","February 2027: return number 65 since we first saw it"]],
"thatcher": [["DISCOVERY AND PERIHELION","A. E. Thatcher sees it from New York on April 5, 1861; it passes 0.92 AU from the Sun in June."],["APHELION · ~110 AU","The farthest point, beyond the Kuiper belt."],["THE RETURN","If the orbit is right, it reappears around 2276."]],
"wirtanen": [["PERIHELION","DEC 12, 2018: at 1.06 AU from the Sun, almost at the orbit of Earth"],["PASSING EARTH","DEC 16, 2018: at 11.6 million km, the tenth closest pass of a comet in the modern era; visible to the naked eye near the Pleiades"],["APHELION","At 5.1 AU, at the orbit of Jupiter: Jupiter is the one that tugs at the orbit of the comet on every return"],["PERIHELION","May 2024: the next return, on the opposite side from Earth, almost invisible"],["NEXT PERIHELION","November 2029: close to Earth again, a good passage"]],
"giacobini": [["PERIHELION","SEP 10, 2018: at 1.01 AU from the Sun and 58 million km from Earth, the closest pass since its discovery; binoculars were enough"],["APHELION","At 6.0 AU, beyond Jupiter"],["PERIHELION","MAR 25, 2025: the next return, far from Earth"],["APHELION","At 6 AU again"],["NEXT PERIHELION","Around October 2031"]],
"tuttle": [["PASSING EARTH","JAN 2, 2008: at 37 million km; the Arecibo radar saw the nucleus in two pieces"],["PERIHELION","JAN 27, 2008: at 1.03 AU from the Sun"],["APHELION","At 10.4 AU, beyond Saturn: the highest orbit in this family"],["PERIHELION","AUG 27, 2021: on the other side of the Sun, faint"],["APHELION","Beyond Saturn again"],["NEXT PERIHELION","Around 2035"]],
"ponsbrooks": [["PERIHELION","MAY 22, 1954: the previous return, visible to the naked eye in the northern hemisphere"],["APHELION","At 33.6 AU, beyond Neptune"],["THE OUTBURST","JUL 20, 2023: the brightness jumps a hundredfold in one night and the coma opens into two horns: the devil comet"],["PERIHELION","APR 21, 2024: at 0.78 AU; visible to the naked eye at twilight, and beside the eclipsed Sun on APR 8, 2024"],["CLOSEST TO EARTH","JUN 2, 2024: at 1.55 AU, already in the southern sky"],["APHELION","At 33.6 AU again"],["NEXT PERIHELION","Around August 2095"]],
"tempeltuttle": [["LAST VISIT","FEB 28, 1998: the return that brought the Leonid storms of 1999 to 2002, thousands of meteors per hour"],["APHELION","At 19.7 AU, near the orbit of Uranus, the farthest point of the orbit"],["NEXT PERIHELION","May 2031: the Leonids grow stronger again in the years that follow"]],
"hyakutake": [["DISCOVERY","Yuji Hyakutake, an amateur, with giant 25x150 binoculars in southern Japan: his second comet in five weeks."],["CLOSEST TO EARTH","March 25: at 15 million km, the closest pass of a bright comet in 200 years; the tail stretched across half the sky."],["PERIHELION","May 1, at 0.23 AU from the Sun; the Ulysses probe crosses the ion tail 570 million km from the nucleus."],["BOUND FOR THE ICE","Passing Saturn, on an orbit that will only come back some 70 thousand years from now."]],
"mcnaught": [["DISCOVERY","Robert McNaught, at Siding Spring, Australia: a magnitude 17 smudge in the survey for hazardous asteroids."],["PERIHELION","January 12, 2007, at 0.17 AU: magnitude −5.5, visible beside the Sun in broad daylight."],["THE FAN","On the following nights the southern hemisphere saw the dust tail fan out across 35 degrees, striped: the photo of the century for comets."],["FOREVER","The orbit is hyperbolic: it leaves the Solar System and does not come back."]],
"atlasg3": [["DISCOVERY","APR 5, 2024: the ATLAS at Río Hurtado, Chile, at 4.4 AU from the Sun, magnitude 19"],["PERIHELION","JAN 13, 2025: at 0.094 AU, 14 million km from the Sun, inside the orbit of Mercury: magnitude −3.5, visible in daylight beside the Sun"],["THE SOUTHERN SHOW","Late January 2025: the dust tail of more than 20 degrees in the twilight of the southern hemisphere, fanned out, with streaks"],["THE NUCLEUS BREAKS UP","Around January 20, 2025 the head vanishes: the tail remains, a ghost comet"],["BOUND FOR THE ICE","At about 8 AU, leaving the system on a route that does not come back"]],
"tsuchinshan": [["DISCOVERY","Purple Mountain, China: a magnitude 18 smudge at 7 AU from the Sun"],["PERIHELION","At 0.39 AU from the Sun, 60 million km: the ice boils and the tail opens up"],["CLOSEST TO EARTH","70 million km, in the western twilight: the show for the whole world"],["BOUND FOR THE ICE","Passing the orbit of Saturn, on a route that will probably not come back"]],
"atlas3i": [["DISCOVERY","JUL 1, 2025, ATLAS telescope in Chile: it was already inbound at 4.5 AU, inside the orbit of Jupiter"],["PASSING MARS","OCT 3, 2025, at 0.19 AU from Mars: the probes in Martian orbit photographed it"],["PERIHELION","OCT 29, 2025, at 1.36 AU, inside the orbit of Mars, hidden behind the Sun as seen from Earth"],["CLOSEST TO EARTH","DEC 19, 2025, at 1.8 AU: it never came close to us"],["BACK INTO THE DARK","Heading for the exit of the system, at 58 km/s, never to return"]],
"apophis": [["CROSSES THE MOON’S ORBIT","Already closer than the Moon, at 7.4 km per second: seventeen hours to go until closest approach."],["INSIDE THE GEOSTATIONARY RING","For an hour and a half it flies below the altitude of TV satellites, 36 thousand km above the ground."],["CLOSEST APPROACH","38 thousand km from the center of the Earth, 32 thousand km above the surface: a magnitude 3 point crossing the sky over Europe and Africa."],["A NEW ORBIT","It leaves the Moon’s distance on a different orbit: its year went from 324 to 423 days, and its class from Aten to Apollo."]],
"yr4": [["CROSSES THE MOON’S ORBIT","It enters the distance of the Moon at 13 km per second. Closest approach to the Earth is five and a half hours away."],["CLOSEST TO THE EARTH","278,000 km from the center of the Earth: close for an asteroid, far enough for nobody to lose sleep."],["SKIMMING THE MOON","21,200 km above the lunar surface, on the far side. For a whole year there was a 4 percent chance it would hit right here."],["A NEW ORBIT","The Earth and the Moon shortened its year: from 4.01 to 3.80 years."]]
};
window.DADOS_EN.__ceu = {
"orion": {"desig":"CONSTELLATION · THE HUNTER","kind":"The most recognizable in the entire sky","quick":[["MAIN STARS","7"],["THE BRIGHTEST","Rigel, blue, ~860 ly"],["THE RED ONE","Betelgeuse, ~550 ly"],["FROM BRAZIL","summer, very high"],["THE NURSERY","Orion Nebula, M42"],["AREA IN THE SKY","594 square degrees"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The belt","Three stars in an almost perfect row: Alnitak, Alnilam and Mintaka"],["In Brazil","The Three Marys, and the whole figure becomes an upside-down saucepan"],["The path","Extend the belt downward and you reach Sirius, the brightest star in the sky"],["The sword","Below the belt, the hazy smudge is the Orion Nebula, a nursery of stars"]]},{"t":"THE PARTS","rows":[["Shoulders","Betelgeuse (red) and Bellatrix"],["Belt","Alnitak, Alnilam and Mintaka"],["Knees","Rigel and Saiph"],["Head","Meissa, at the top"]]},{"t":"THE ILLUSION","rows":[["The truth","The stars in the figure are not neighbors: Mintaka is 1,200 ly away and Bellatrix 250"],["What changes","Seen from another star, the figure simply does not exist"],["The future","Betelgeuse will explode as a supernova, and Orion loses a shoulder"]]}],"facts":["The stars in the figure lie at completely different distances: the pattern only exists when seen from here.","Betelgeuse will explode as a supernova, and when that happens Orion will lose a shoulder.","The belt, pointed downward, leads straight to Sirius, the brightest star in the sky."],"fict":"The Three Marys and the Southern Cross are the figures every Brazilian learns to find first."},
"cruzeiro": {"desig":"CONSTELLATION · CRUX","kind":"The smallest in the sky, and our own","quick":[["STARS","5 main ones"],["THE BRIGHTEST","Acrux, ~320 ly"],["AREA","68 square degrees, the SMALLEST"],["ON THE FLAG","of Brazil, with 27 stars"],["POINTS TO","the celestial south"],["NEIGHBOR","the Coalsack, a dark cloud"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The sign","Four stars in a cross, with a smaller fifth one, the Intruder (Intrometida), off the axis"],["South","Extend the long axis 4.5 times: that is where the south celestial pole lies"],["The mix-up","The False Cross is larger and lacks the fifth star"]]},{"t":"THE PARTS","rows":[["Foot","Acrux, the brightest"],["Top","Gacrux, the red one"],["Arms","Mimosa and Imai"],["The fifth","Ginan, the Intruder"]]},{"t":"ON THE FLAG","rows":[["The sky","The flag shows the sky over Rio on November 15, 1889"],["The stars","27 in all, one for each state plus the Federal District"],["Spica","Spica, alone above the band, represents Pará"]]}],"facts":["It is the SMALLEST constellation in the entire sky, and yet the most famous in the southern hemisphere.","It does not mark south: the south celestial pole lies 4.5 times its long axis away, in an empty patch of sky.","Right beside it is the Coalsack, a cloud of dust so dense that it looks like a black hole in the sky."],"fict":"It is on the flag of Brazil, and on those of Australia, New Zealand, Samoa and Papua New Guinea."},
"ursamaior": {"desig":"CONSTELLATION · URSA MAJOR","kind":"The dipper that points north","quick":[["STARS IN THE DIPPER","7"],["AREA","1,280 square degrees, the 3rd largest"],["THE PAIR","Mizar and Alcor, an eyesight test"],["POINTS TO","Polaris, the North Star"],["FROM BRAZIL","low in the north, in autumn"],["AGE","most were born in the same cradle"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The Dipper","Four stars make the bowl and three make the handle"],["North","Extend the wall of the bowl five times and you reach Polaris"],["In Brazil","It only appears near the northern horizon, and not across the whole country"]]},{"t":"THE PARTS","rows":[["The bowl","Dubhe, Merak, Phecda and Megrez"],["The handle","Alioth, Mizar and Alkaid"],["The trick","Mizar has Alcor tucked right beside it: anyone who could see both had an archer's eyesight"]]},{"t":"THE FAMILY","rows":[["The group","Five of the seven were born together and travel together through space"],["The outsiders","Dubhe and Alkaid are headed another way"],["50 thousand years from now","The Dipper will be bent out of shape: the figure comes undone"]]}],"facts":["Five of the seven stars of the Dipper were born in the same cradle and travel together through space.","50 thousand years from now the figure will have come undone, because each star is heading its own way.","Mizar and Alcor, side by side, were the eyesight test of Arab archers."],"fict":"In the United States it is the Big Dipper, the large ladle, and it guided those fleeing slavery on their way north."},
"cassiopeia": {"desig":"CONSTELLATION · THE QUEEN","kind":"The W that never sets in the north","quick":[["SHAPE","a W or an M, depending on the hour"],["STARS","5 main ones"],["IN THE MILKY WAY","yes, a very rich field"],["THE SUPERNOVA","Tycho, 1572"],["FROM BRAZIL","very low, only in the north"],["OPPOSITE","Ursa Major, with Polaris in between"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The W","Five stars in a zigzag, on the other side of Polaris from Ursa Major"],["The tip","If the Bear is high, Cassiopeia is low, and vice versa"],["The backdrop","It sits inside the band of the Milky Way: binoculars show hundreds of stars"]]},{"t":"THE PARTS","rows":[["The zigzag","Caph, Schedar, Gamma Cas, Ruchbah and Segin"],["The unstable one","Gamma Cas changes in brightness: it spins so fast that it flings gas outward"],["The neighbor","Right next to it is the Double Cluster in Perseus"]]},{"t":"TYCHO'S STAR","rows":[["1572","A new star appeared here and outshone Venus for weeks"],["The impact","It proved that the sky CHANGES, against fifteen hundred years of Aristotle"],["Today","What is left is the supernova remnant, visible only in X-rays"]]}],"facts":["In 1572 a supernova shone here brighter than Venus, and toppled the idea that the heavens were unchanging.","The W turns into an M over the course of the night, because the constellation wheels around the pole.","It is immersed in the Milky Way: any pair of binoculars reveals a swarm of stars there."],"fict":"In mythology, the vain queen was bound to her chair and condemned to spin upside down for half the night."},
"escorpiao": {"desig":"CONSTELLATION · SCORPIUS","kind":"The hook that really does look like the creature","quick":[["THE HEART","Antares, a red supergiant"],["ANTARES","~550 ly, 700 times the Sun"],["THE STINGER","Shaula and Lesath"],["FROM BRAZIL","high in winter, majestic"],["ZODIAC","yes, but the Sun spends 7 days here"],["THE CENTER","the Milky Way is born right next door"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The hook","The curved tail with the double stinger at the end is unmistakable"],["The heart","Antares, reddish, in the middle of the body"],["In winter","It passes high in the Brazilian sky, with the center of the galaxy beside it"]]},{"t":"THE PARTS","rows":[["The head","Acrab, Dschubba and Pi Scorpii, in a row"],["The body","Antares at the center"],["The tail","A long curve as far as Sargas"],["The stinger","Shaula and Lesath, the pair at the end"]]},{"t":"ANTARES","rows":[["The name","Anti-Ares: the rival of Mars, because of its color"],["The size","Placed where the Sun is, it would swallow the orbit of Mars"],["The end","It will explode as a supernova, and will be visible in daylight"]]}],"facts":["Antares means the rival of Mars: the two share the same reddish color in the sky.","The Sun crosses Scorpius in just seven days, the fastest passage in the whole zodiac.","It is one of the few constellations that truly looks like the creature it is named after."],"fict":"It is the scorpion that killed Orion the hunter: that is why the two never appear in the sky together."},
"touro": {"desig":"CONSTELLATION · TAURUS","kind":"The V of horns with the red eye","quick":[["THE EYE","Aldebaran, orange, 65 ly"],["THE V","the Hyades, a real cluster"],["ON THE SHOULDER","the Pleiades, M45"],["THE TIP","Elnath, shared with Auriga"],["THE REMNANT","Crab Nebula, M1"],["FROM BRAZIL","summer, next to Orion"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The V","A V of stars marks the bull's face, and Aldebaran is the eye"],["The path","Follow Orion's Belt upward and you reach it"],["The bonus","Farther along come the Pleiades, the little sprinkle of stars"]]},{"t":"THE PARTS","rows":[["The face","The Hyades forming the V, with Aldebaran at the tip"],["The horns","Elnath and Zeta Tauri, set wide apart"],["The trick","Aldebaran is NOT one of the Hyades: it sits in front, at half the distance"]]},{"t":"WHAT LIVES HERE","rows":[["Hyades","The open cluster closest to Earth, 153 light-years"],["Pleiades","Seven sisters, young and blue, with dust glowing around them"],["Crab","The remnant of the supernova the Chinese saw in 1054"]]}],"facts":["Aldebaran looks like part of the V of the Hyades, but it sits in front of them, at half the distance.","The Crab Nebula, in here, is the remnant of the supernova that the Chinese recorded in 1054.","The Hyades are the open cluster closest to Earth."],"fict":"The 17-thousand-year-old painting in the Lascaux cave seems to show the bull with the Pleiades on its back."},
"gemeos": {"desig":"CONSTELLATION · GEMINI","kind":"The two brothers holding hands","quick":[["THE HEADS","Castor and Pollux"],["POLLUX","the brightest, 34 ly"],["CASTOR","actually SIX stars"],["FOUND HERE","Pluto, in 1930"],["AND ALSO","Uranus, in 1781"],["FROM BRAZIL","summer, above Orion"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The heads","Two bright stars side by side, and two parallel bodies running down from them"],["The color","Pollux is orange and Castor is white"],["Where","Above Orion, on the side opposite Taurus"]]},{"t":"THE PARTS","rows":[["Heads","Castor and Pollux"],["Castor's body","Mebsuta, Tejat and Propus"],["Pollux's body","Wasat, Alhena and Alzirr"]]},{"t":"WHAT HAPPENED HERE","rows":[["1781","Herschel found Uranus in this region of the sky"],["1930","Tombaugh found Pluto here, comparing photographic plates"],["Castor","What looks like one star is THREE pairs of stars, six in all"]]}],"facts":["Castor looks like one star, but it is six: three pairs circling one another.","Uranus was discovered in this region in 1781, and Pluto in 1930.","Pollux has one confirmed planet, a gas giant with twice the mass of Jupiter."],"fict":"The brothers of the myth: one immortal, the other not, and Zeus placed them together in the sky so they would never be parted."},
"leao": {"desig":"CONSTELLATION · LEO","kind":"The sickle that becomes a reclining lion","quick":[["THE HEART","Regulus, 79 ly"],["THE TAIL","Denebola"],["THE SICKLE","the mane, shaped like a hook"],["FROM BRAZIL","autumn, high"],["METEOR SHOWER","Leonids, in November"],["ZODIAC","yes"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The sickle","A backward question mark marks the mane, with Regulus at the bottom"],["The triangle","Behind it comes the body, closing into a triangle that ends at Denebola"],["The tip","Ursa Major points the way: follow the two pointer stars of the bowl away from Polaris"]]},{"t":"THE PARTS","rows":[["The mane","Epsilon, Mu, Zeta, Gamma and Eta, in the sickle"],["The heart","Regulus, the brightest"],["The body","Zosma and Chort"],["The tail","Denebola"]]},{"t":"THE LEONIDS","rows":[["What it is","A meteor shower that seems to spring from here every November"],["The storm","In 1833 thousands fell per hour, and the study of meteors was born"],["The origin","Dust from comet Tempel-Tuttle, which returns every 33 years"]]}],"facts":["Regulus spins so fast that it is flattened: if it sped up any more, it would fly apart.","The Leonid shower of 1833 was so intense that many people thought it was the end of the world.","It is one of the few constellations that really does resemble the animal: a reclining lion, in profile."],"fict":"The Nemean lion, with a hide no arrow could pierce, which Hercules had to kill with his bare hands."},
"virgem": {"desig":"CONSTELLATION · VIRGO","kind":"The second largest in the entire sky","quick":[["AREA","1,294 square degrees, 2nd largest"],["THE EAR OF WHEAT","Spica, 250 ly"],["THE TREASURE","the Virgo Cluster"],["GALAXIES","more than 1,300 around there"],["FROM BRAZIL","autumn and winter"],["ZODIAC","yes, the Sun spends 44 days here"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The arc","Follow the handle of the Big Dipper in an arc to Arcturus, then go straight on to Spica"],["The saying","Arc to Arcturus, then spike to Spica"],["The shape","A Y lying on its side, with Spica at the bottom tip"]]},{"t":"THE PARTS","rows":[["The ear of wheat","Spica, in the hand"],["The arms","Porrima, Auva and Vindemiatrix"],["The bar","Zavijava, at the head"],["The foot","Heze and Syrma"]]},{"t":"THE CLUSTER","rows":[["What it is","The center of gravity of our patch of the universe, 54 million light-years away"],["The size","More than 1,300 galaxies, and the Milky Way is falling toward it"],["The camera","The black hole of M87, the first ever photographed, lives there"]]}],"facts":["The first black hole ever photographed, the one in M87, lies in this direction of the sky.","The Milky Way is falling toward the Virgo Cluster.","Spica is actually two stars so close together that they distort each other."],"fict":"The goddess of the harvest holding an ear of wheat: the star Spica is that ear."},
"cisne": {"desig":"CONSTELLATION · CYGNUS","kind":"The Northern Cross flying along the Milky Way","quick":[["THE TAIL","Deneb, one of the most luminous"],["DENEB","~1,500 ly, 100 thousand Suns"],["THE BEAK","Albireo, a gold and blue double"],["INSIDE","the Cygnus Rift, dark dust"],["HERE","the first black hole ever found"],["FROM BRAZIL","winter, in the north"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The cross","A large cross lying along the band of the Milky Way"],["The triangle","Deneb forms the Summer Triangle with Vega and Altair"],["The rift","The dark lane that cuts through the Milky Way here is dust, not an absence of stars"]]},{"t":"THE PARTS","rows":[["The tail","Deneb, at the top"],["The breast","Sadr, at the crossing"],["The wings","Delta and Gienah, spread wide"],["The beak","Albireo, at the tip"]]},{"t":"CYGNUS X-1","rows":[["1964","A violent source of X-rays was detected here"],["1971","It was found to be matter falling into a black hole"],["The bet","Hawking bet against its existence, and paid off the bet with a magazine subscription"]]}],"facts":["Cygnus X-1, the first black hole recognized by science, was identified here.","Albireo, the beak, is a gold and blue pair: perhaps the most beautiful double for binoculars.","Deneb shines like a hundred thousand Suns, and even at 1,500 light-years it remains among the brightest stars in the sky."],"fict":"Hawking bet Kip Thorne that Cygnus X-1 was NOT a black hole, and conceded defeat in 1990."},
"lira": {"desig":"CONSTELLATION · LYRA","kind":"Small, with the star that once marked north","quick":[["THE MAIN ONE","Vega, 25 ly"],["VEGA","will be the pole star in 13727"],["INSIDE","the Ring Nebula, M57"],["THE DOUBLE DOUBLE","Epsilon, four stars"],["FROM BRAZIL","winter, in the north"],["THE FIRST","star ever photographed, in 1850"]],"sections":[{"t":"HOW TO FIND IT","rows":[["Vega","The very bright bluish one, at the apex of the Summer Triangle"],["The lyre","A small parallelogram hanging just below it"]]},{"t":"THE PARTS","rows":[["The handle","Vega and Zeta"],["The box","Delta, Sulafat and Sheliak"],["The ring","Between Sulafat and Sheliak lies M57, the Ring Nebula"]]},{"t":"THE POLE STAR OF THE FUTURE","rows":[["The wobble","Earth's axis traces a circle every 26 thousand years"],["The switch","12 thousand years from now Vega will be our North Star"],["The past","It already was, 14 thousand years ago"]]}],"facts":["Vega was the first star ever photographed, in 1850.","About 12 thousand years from now Vega will once again be the pole star, in place of Polaris.","The Ring Nebula, in here, is the future of our Sun: a shell of gas blown off by a dying star."],"fict":"The lyre of Orpheus, which tamed wild beasts and made the stones weep."},
"aguia": {"desig":"CONSTELLATION · AQUILA","kind":"The bird that carries the thunderbolt","quick":[["THE MAIN ONE","Altair, 17 ly"],["ALTAIR","spins in 9 hours and is flattened"],["IN THE MILKY WAY","yes, a dense field"],["THE TRIANGLE","with Vega and Deneb"],["FROM BRAZIL","winter, high"],["NEIGHBOR","Sagitta and Delphinus"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The row","Three stars in a line, with the middle one much brighter: that one is Altair"],["The triangle","Altair completes the Summer Triangle with Vega and Deneb"]]},{"t":"THE PARTS","rows":[["The head","Tarazed, Altair and Alshain, in the row"],["The wings","Okab on one side, Delta on the other"],["The tail","Theta and Lambda, trailing down"]]},{"t":"ALTAIR","rows":[["The hurry","It spins in less than 9 hours: at the equator the surface races along at 285 km/s"],["The shape","It is so flattened that its equatorial diameter is 22 percent larger"],["The photo","It was the first star, apart from the Sun, to have its surface photographed in detail"]]}],"facts":["Altair spins in less than nine hours and has become so flattened that it looks like a squashed ball.","It is one of the closest neighboring stars visible to the naked eye, at 17 light-years.","It was the first star other than the Sun to have its surface photographed in detail."],"fict":"In Japan and China, Altair and Vega are the lovers separated by the river of the Milky Way, who meet once a year at Tanabata."},
"sagitario": {"desig":"CONSTELLATION · SAGITTARIUS","kind":"The teapot that points to the center of the galaxy","quick":[["THE FIGURE","a teapot, with handle and spout"],["BEHIND THE SPOUT","the center of the Milky Way"],["DISTANCE","26 thousand light-years to get there"],["THE BLACK HOLE","Sagittarius A*"],["FROM BRAZIL","winter, very high"],["ZODIAC","yes"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The teapot","Eight stars sketch a teapot with the spout on the right and the handle on the left"],["The steam","The bright band coming out of the spout is the Milky Way, and its center is right there"],["When","In the Brazilian winter it passes high, in plain view"]]},{"t":"THE PARTS","rows":[["The spout","Alnasl and Kaus Media"],["The body","Kaus Australis and Ascella"],["The lid","Kaus Borealis and Phi"],["The handle","Tau and Nunki"]]},{"t":"THE CENTER OF THE GALAXY","rows":[["The address","Just above the spout lies Sagittarius A*, the central black hole"],["The mass","4.3 million times the Sun, in a spot smaller than the orbit of Mercury"],["The photo","It was photographed in 2022, the second in history"]]}],"facts":["The center of our galaxy lies just above the spout of the teapot, 26 thousand light-years away.","The black hole Sagittarius A* has 4.3 million times the mass of the Sun and was photographed in 2022.","The cloud of stars here is so dense that many people mistake it for a rain cloud."],"fict":"The Wow! signal, the 72-second radio burst picked up in 1977 and never explained, came from this region of the sky."},
"centauro": {"desig":"CONSTELLATION · CENTAURUS","kind":"The nearest neighbor lives here","quick":[["THE CLOSEST","Proxima Centauri, 4.2 ly"],["THE SYSTEM","Alpha Centauri, three suns"],["THE OTHER ONE","Hadar, ~390 ly"],["THE TREASURE","Omega Centauri"],["FROM BRAZIL","autumn, high and easy to find"],["WRAPS AROUND","the Southern Cross"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The pointers","Two bright stars side by side point to the Cross: Alpha and Hadar"],["The body","The centaur surrounds the Southern Cross on three sides"],["The trick","Alpha Centauri looks like one star and is really three"]]},{"t":"THE PARTS","rows":[["The legs","Rigil Kentaurus and Hadar, the pointers"],["The body","Epsilon, Zeta and Gamma"],["The head","Menkent and Theta, higher up"]]},{"t":"THE NEIGHBOR","rows":[["Proxima","The closest star to the Sun, a red dwarf invisible to the naked eye"],["The planet","Proxima b lies in the habitable zone, and it is the nearest world beyond our own system"],["The trip","With Voyager 1, it would take 75 thousand years"]]}],"facts":["This is the home of Proxima Centauri, the closest star to the Sun, with a planet in the habitable zone.","Omega Centauri, also here, is the largest cluster in the galaxy and can be seen with the naked eye.","The two bright pointers help you find the Southern Cross and tell it apart from the False Cross."],"fict":"Chiron, the wise centaur who raised Achilles: the civilized half of the species."},
"caomaior": {"desig":"CONSTELLATION · CANIS MAJOR","kind":"The dog with the brightest star in the sky","quick":[["THE MAIN ONE","Sirius, 8.6 ly"],["SIRIUS","the brightest in the sky"],["THE COMPANION","a white dwarf"],["FROM BRAZIL","summer, following Orion"],["THE DOG DAYS","the dog days came from this star"],["WEZEN","supergiant 1,600 ly away"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The path","Extend Orion’s Belt downward: it runs into Sirius"],["The animal","Sirius is the snout, and the body runs down toward the south"]]},{"t":"THE PARTS","rows":[["The head","Sirius and Mirzam"],["The body","Wezen, in the middle"],["The legs","Adhara and Furud"],["The tail","Aludra"]]},{"t":"SIRIUS B","rows":[["The companion","A white dwarf the size of Earth with the mass of the Sun"],["The density","A spoonful of it would weigh tons"],["The story","It was predicted from the wobble of Sirius before it was ever seen"]]}],"facts":["Sirius is the brightest star in the night sky, and it is only 8.6 light-years away.","Its companion is a white dwarf the size of Earth with the mass of the entire Sun.","The expression ‘dog days’ comes from here: in Egypt, Sirius rose together with the Sun at the hottest time of the year."],"fict":"The rising of Sirius together with the Sun warned the Egyptians that the Nile was about to flood, and their year began."},
"perseu": {"desig":"CONSTELLATION · PERSEUS","kind":"The hero with the demon star","quick":[["THE MAIN ONE","Mirfak"],["THE FAMOUS ONE","Algol, the Demon"],["ALGOL","fades and returns every 2.87 days"],["METEOR SHOWER","the Perseids, in August"],["FROM BRAZIL","very low, only in the north"],["NEIGHBOR","the Double Cluster"]],"sections":[{"t":"HOW TO FIND IT","rows":[["Where","Between Cassiopeia and the Pleiades, in the band of the Milky Way"],["The shape","A crooked Y, with Mirfak in the middle"]]},{"t":"THE PARTS","rows":[["The body","Gamma, Mirfak and Delta"],["The leg","Epsilon and Zeta"],["Medusa’s head","Algol, which the Arabs called the Demon"]]},{"t":"ALGOL, THE WINKING STAR","rows":[["What happens","One star passes in front of the other and the brightness drops by half"],["The rhythm","Every 2 days and 21 hours, visible to the naked eye"],["The suspicion","A 3,200-year-old Egyptian papyrus seems to record this rhythm"]]}],"facts":["Algol dims by half every 2 days and 21 hours, and you can follow it with the naked eye.","The Arabs called it the demon’s head, long before they knew that it really blinks.","The Perseids, the most famous meteor shower of the northern hemisphere, spring from here in August."],"fict":"It is the head of Medusa that Perseus holds: ancient cultures chose a star that blinks to represent her eye."},
"andromeda": {"desig":"CONSTELLATION · ANDROMEDA","kind":"The gateway to the neighboring galaxy","quick":[["THE JEWEL","the Andromeda Galaxy, M31"],["DISTANCE","2.5 million light-years"],["NAKED EYE","yes, the most distant object"],["FROM BRAZIL","low, in the north, in spring"],["THE MAIN ONE","Alpheratz, shared with Pegasus"],["THE ENCOUNTER","it is headed this way"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The path","Find the Great Square of Pegasus: the chain of stars leading out of it is Andromeda"],["The galaxy","Go up two steps from Mirach and look for a hazy smudge"]]},{"t":"THE PARTS","rows":[["The head","Alpheratz, which is also a corner of Pegasus"],["The body","Delta and Mirach"],["The foot","Almach, a beautiful gold and blue double"]]},{"t":"THE GALAXY","rows":[["What it is","An entire galaxy, larger than ours, with a trillion stars"],["The record","It is the most distant object visible to the naked eye"],["The future","It is approaching at 110 km/s. It may go through ours some 5 billion years from now, or pass by: it is fifty-fifty"]]}],"facts":["The Andromeda Galaxy is the most distant object the human eye can see unaided.","The light you see from it left there when the first humans did not yet exist.","It is coming our way, and may join the Milky Way or pass by."],"fict":"The princess chained to the rock because of the vanity of her mother, Cassiopeia, who sits right beside her in the sky."},
"pegaso": {"desig":"CONSTELLATION · PEGASUS","kind":"The Great Square, yardstick of the sky","quick":[["THE PATTERN","a big, empty square"],["THE CORNER","Alpheratz, borrowed from Andromeda"],["THE MUZZLE","Enif"],["HISTORIC","the 1st exoplanet around a Sun-like star"],["FROM BRAZIL","spring, in the north"],["THE TEST","count stars inside the square"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The square","Four stars making a big square that is almost empty inside"],["The trick","How many stars you can see inside it measures the sky of your city"],["The head","Enif stretches the neck out of the square"]]},{"t":"THE PARTS","rows":[["The square","Alpheratz, Scheat, Markab and Algenib"],["The neck","Markab to Enif"],["The detail","The horse appears upside down in the sky"]]},{"t":"51 PEGASI","rows":[["1995","Here the first planet orbiting a Sun-like star was found"],["The shock","A gas giant hugging its star, with a 4-day year"],["The prize","It earned the 2019 Nobel Prize in Physics"]]}],"facts":["The first exoplanet around a Sun-like star was discovered here, in 1995.","Counting how many stars show up inside the Great Square is the classic test of light pollution.","The winged horse appears upside down in the sky."],"fict":"The winged horse born from the blood of Medusa, beheaded by Perseus, who stands nearby."},
"boieiro": {"desig":"CONSTELLATION · BOOTES","kind":"The kite with the giant orange star","quick":[["THE MAIN ONE","Arcturus, 37 ly"],["ARCTURUS","the brightest in the north"],["THE COLOR","orange, an old giant"],["THE SHAPE","a kite or an ice cream cone"],["FROM BRAZIL","autumn, in the north"],["THE VOID","the Bootes Void"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The arc","Follow the curve of the handle of Ursa Major: it lands on Arcturus"],["The kite","An elongated kite rises from it, with Arcturus at the bottom tip"]]},{"t":"THE PARTS","rows":[["The tip","Arcturus"],["The kite","Izar, Seginus, Nekkar and Delta"],["The hand","Muphrid, next to Arcturus"]]},{"t":"THE GREAT VOID","rows":[["What it is","A region 330 million light-years across with almost no galaxies"],["The size","If the Milky Way sat at its center, we would only have learned of other galaxies in the 1960s"],["The name","Some call it the Great Nothing"]]}],"facts":["Arcturus is moving fast across the sky: the Greeks already noticed that it had changed place.","The light of Arcturus was used to open the Chicago World’s Fair in 1933.","In this direction lies the Bootes Void, a hole 330 million light-years wide with almost no galaxies."],"fict":"The herdsman who drives the oxen of Ursa Major around the pole, night after night, without ever catching them."},
"ursamenor": {"desig":"CONSTELLATION · URSA MINOR","kind":"The Little Dipper with the North Star","quick":[["THE MAIN ONE","Polaris, ~430 ly"],["POLARIS","stays almost still in the sky"],["THE PATTERN","a small dipper"],["FROM BRAZIL","almost never, only in the far north"],["THE PAIR","Kochab and Pherkad, the guardians"],["THE FUTURE","Vega takes over in 12 thousand years"]],"sections":[{"t":"HOW TO FIND IT","rows":[["Polaris","Extend the wall of the bowl of Ursa Major five times"],["From Brazil","It only shows up in the very far north of the country, hugging the horizon"]]},{"t":"THE PARTS","rows":[["The handle","Polaris, Yildun, Epsilon and Zeta"],["The bowl","Eta, Pherkad and Kochab"],["The guardians","Kochab and Pherkad circle the pole all night long"]]},{"t":"THE STAR THAT NEVER MOVES","rows":[["Why","It sits almost directly above Earth’s axis"],["The use","It points north, and its height in the sky gives your latitude"],["Not the brightest","It is the 48th: the fame comes from position, not brightness"]]}],"facts":["Polaris is not a bright star: it is the 48th in the sky, and its fame comes from position alone.","Its height above the horizon is exactly your latitude on the planet.","From Brazil it is almost invisible: it only shows up hugging the horizon in the far north."],"fict":"It was the compass of every navigator in the northern hemisphere for thousands of years, and the symbol of those who fled toward the north."},
"triverao": {"desig":"ASTERISM · SUMMER TRIANGLE","kind":"Three stars from three constellations, the landmark of the sky from June to September","quick":[["WHAT IT IS","an asterism, not a constellation"],["THE THREE","Vega, Altair and Deneb"],["FROM WHERE","Lyra, Aquila and Cygnus"],["FROM BRAZIL","WINTER sky, to the north, all night long"],["THE NEAREST","Altair, 16.7 ly"],["THE FARTHEST","Deneb, ~2,600 ly"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The time","From June to September, looking north after dark: three very bright white stars in a large triangle"],["The top","Vega, the brightest of the three, almost at the zenith for those in the northern hemisphere"],["The tip","Altair, flanked by two smaller stars, is the southern tip of the triangle"],["The third","Deneb, the tail of Cygnus, closes the triangle to the northeast, with the Milky Way running through it"]]},{"t":"THE NAME","rows":[["Whose summer","The name comes from the northern hemisphere, where it dominates the summer nights; in Brazil it shows up in winter, low in the north"],["Who named it","The Austrian astronomer Oswald Thomas, in the 1930s, and Patrick Moore popularized it on English TV in the 1950s"],["Tanabata","In Japan Vega is Orihime and Altair is Hikoboshi, the lovers separated by the river of the Milky Way who meet on July 7"]]},{"t":"THE DISTANCES","rows":[["The illusion","The three look like neighbors and are not: Altair is 17 light-years away, Vega 25 and Deneb about 2,600"],["What that tells us","Deneb shines almost as bright as Vega while being 100 times farther away: it is 200 thousand times more luminous than the Sun"]]}],"facts":["The three stars of the triangle belong to three different constellations: Lyra, Aquila and Cygnus.","Deneb is 100 times farther away than Vega and shines almost as bright: it is the most luminous of the first-magnitude stars.","In Brazil the Summer Triangle shows up in winter: the name comes from the northern hemisphere."],"fict":"It is the setting of the Japanese Tanabata: Vega and Altair are the lovers Orihime and Hikoboshi, separated by the Milky Way and reunited one night a year."},
"triinverno": {"desig":"ASTERISM · WINTER TRIANGLE","kind":"Sirius, Procyon and Betelgeuse: the almost perfect triangle of the Brazilian summer sky","quick":[["WHAT IT IS","an asterism, not a constellation"],["THE THREE","Sirius, Procyon and Betelgeuse"],["FROM WHERE","Canis Major, Canis Minor and Orion"],["FROM BRAZIL","SUMMER sky, high up, from December to March"],["THE BRIGHTEST","Sirius, the brightest in the sky"],["THE FARTHEST","Betelgeuse, ~550 ly"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The time","From December to March, high in the sky after 9 p.m.: find Orion by the three stars of its Belt"],["Betelgeuse","Orion’s red shoulder is the top vertex"],["Sirius","Follow the line of Orion’s Belt away from Aldebaran: the brightest star in the sky"],["Procyon","The third one, all alone, closes the triangle with Sirius and Betelgeuse, almost equilateral"]]},{"t":"THE NAME","rows":[["Whose winter","The name comes from the northern hemisphere; in Brazil it is the triangle of summer, the one that pairs with Orion on January nights"],["The colors","One red (Betelgeuse), one blue-white (Sirius) and one yellowish (Procyon): three ages and three temperatures in the same triangle"]]},{"t":"THE THREE","rows":[["Sirius","8.6 light-years away, with a white dwarf beside it"],["Procyon","11.5 light-years away, also with a white dwarf: the two bright neighbors of the Sun each keep a stellar corpse"],["Betelgeuse","The doomed red supergiant, about 550 light-years away, which will explode one day"]]}],"facts":["It is almost an equilateral triangle, and the three stars have three different colors: red, white and yellow.","Two of the three (Sirius and Procyon) have a white dwarf as a companion.","In Brazil it is the triangle of summer: the name comes from the northern hemisphere."],"fict":"Betelgeuse, Sirius and Procyon are the three most cited destinations of classic science fiction, and all of them fit in a triangle that any child can find in January."},
"caomenor": {"desig":"CONSTELLATION · CANIS MINOR","kind":"Two stars and a dog","quick":[["THE MAIN ONE","Procyon, 11.5 ly"],["PROCYON","the 8th brightest in the sky"],["THE NAME","the one that comes before the dog"],["STARS","practically two"],["FROM BRAZIL","summer, beside Orion"],["THE TRIANGLE","with Sirius and Betelgeuse"]],"sections":[{"t":"HOW TO FIND IT","rows":[["The triangle","Procyon, Sirius and Betelgeuse form an almost perfect triangle in summer"],["The size","The whole constellation is basically two stars"]]},{"t":"PROCYON","rows":[["The name","It comes from Greek: the one that comes before the dog, because it rises before Sirius"],["The neighborhood","It is the 8th brightest in the sky and one of the nearest"],["The companion","It has a white dwarf beside it, like Sirius"]]}],"facts":["The name means ‘the one that comes before the dog’: it rises a little before Sirius.","The whole constellation has only two stars worth noting.","Procyon also has a white dwarf as a companion, just like Sirius."],"fict":"It is the smaller of the two dogs that follow Orion on the eternal hunt."},
"serpente": {"desig":"CONSTELLATION · SERPENS","kind":"The only constellation split in two","quick":[["WHAT MAKES IT UNIQUE","it is the only one in TWO separate parts"],["THE HEAD","Serpens Caput, to the west"],["THE TAIL","Serpens Cauda, to the east"],["IN THE MIDDLE","Ophiuchus, who holds it"],["THE MAIN ONE","Unukalhai, the serpent’s neck"],["INSIDE IT","the Pillars of Creation, in the Eagle Nebula"]],"sections":[{"t":"THE SPLIT CONSTELLATION","rows":[["The unique case","It is the only one of the 88 official constellations divided into two pieces that never touch"],["Why","Ophiuchus holds the serpent by the middle of its body, and the 1930 boundaries cut the animal in half"],["How to find it","The head lies west of Ophiuchus, a small triangle; the tail runs down to the east, in the Milky Way"],["The name of the alpha","Unukalhai means the serpent’s neck, in Arabic"]]},{"t":"WHAT LIVES NEARBY","rows":[["M16","The Eagle Nebula, with the Pillars of Creation, lies in the tail of Serpens"],["M5","One of the most beautiful globular clusters in the sky, in the head"],["The pairing","Serpens and Ophiuchus form the strangest figure in the sky: a man holding a snake in two pieces"]]}],"facts":["It is the only constellation in the sky divided into two separate parts, one on each side of Ophiuchus.","The Pillars of Creation, the most famous Hubble photo, lie in its tail.","The name of its main star, Unukalhai, means the serpent’s neck in Arabic."],"fict":"The serpent coiled around the staff of Asclepius is the symbol of medicine to this day."},
"ofiuco": {"desig":"CONSTELLATION · OPHIUCHUS","kind":"The thirteenth constellation of the ecliptic","quick":[["THE NAME","the serpent bearer"],["ON THE ECLIPTIC","yes, between Scorpius and Sagittarius"],["THE SUN PASSES","from November 30 to December 17"],["NEIGHBOR STAR","Barnard’s Star, 6 light-years away"],["THE SUPERNOVA","Kepler’s, 1604"],["FROM BRAZIL","winter, very high"]],"sections":[{"t":"THE FORGOTTEN CONSTELLATION","rows":[["The fact","The Sun crosses Ophiuchus every year, for 18 days, longer than it spends in Scorpius"],["Why it was left out","The old list wanted twelve equal parts to match the months, and thirteen does not divide well"],["The confirmation","The official boundaries of 1930 made it clear: the ecliptic cuts through Ophiuchus"],["Where to look","Between the hook of Scorpius and the teapot of Sagittarius, way up high"]]},{"t":"WHAT LIVES HERE","rows":[["The speedy neighbor","Barnard’s Star, 6 light-years away, is the star that moves the most across the sky"],["Kepler’s supernova","In 1604 a new star shone here, and it was the last one seen with the naked eye in our galaxy"],["The serpent","Ophiuchus holds the constellation Serpens, the only one in the sky divided into two parts"],["The healer","The figure is Asclepius, the physician who learned to raise the dead"]]}],"facts":["The Sun spends 18 days crossing Ophiuchus, more than the 7 days it spends in Scorpius.","Barnard’s Star, in here, is the one that changes place fastest in the entire sky.","The last supernova seen with the naked eye in our galaxy exploded here, in 1604, and Kepler studied it."],"fict":"His staff with the coiled serpent became the symbol of medicine that rides on every ambulance."}
};
