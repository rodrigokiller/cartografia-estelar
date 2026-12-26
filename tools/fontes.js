/* AS FONTES AO VIVO (r325): confere, de fora do app, cada endereço que o mapa consulta em tempo real: se responde,
   se manda o cabeçalho que o navegador exige (Access-Control-Allow-Origin, pedido com Origin como o navegador faz),
   quanto pesa e se o DADO É DE HOJE (a data mais nova dentro de cada resposta contra o relógio). Nasceu do pedido
   dele de 26 DEZ 2026: 'verifique se ainda tá em tempo real funcionando'. Uma fonte que muda de endereço ou para de
   atualizar não quebra o app (cada módulo tem reserva e aviso), mas a camada some calada: este é o alarme.
   Uso: node tools/fontes.js            (tabela; sai com código 1 se alguma fonte essencial falhar)
        node tools/fontes.js --json     (a mesma tabela em JSON, para outra ferramenta ler)                      */
const TLE = require('./tlecache');
const ORIGEM = 'https://www.universatlas.com';
const AGORA = Date.now(), H = 3600e3, D = 24*H;
const idade = ms=>{ if(!isFinite(ms)) return '?'; const d = AGORA - ms; if(d < 0) return 'em ' + Math.round(-d/H) + ' h'; return d < 2*H ? Math.round(d/60e3) + ' min' : d < 3*D ? Math.round(d/H) + ' h' : Math.round(d/D) + ' d'; };
const maisNovo = (lista, f)=>{ let m = -Infinity; for(const x of lista){ const t = Date.parse(f(x)); if(isFinite(t) && t > m) m = t; } return m; };
const utc = s=>/Z$|[+-]\d\d:?\d\d$/.test(s) ? s : s + 'Z';
const hoje = new Date(AGORA - D).toISOString().slice(0, 10);   /* o GIBS só tem o dia de ontem pronto */
const SW = 'https://services.swpc.noaa.gov/';
/* cada fonte: nome, url, quem usa, teto (a idade máxima aceitável do dado, em horas), e lê(corpo, texto) -> {t, nota} */
const FONTES = [
  {n:'raios X agora', u:SW + 'json/goes/primary/xray-flares-latest.json', uso:'card do Sol · linha AGORA', teto:1, le:j=>({t:Date.parse(utc(j[0].time_tag)), nota:'classe ' + j[0].current_class})},
  {n:'explosões 7 dias', u:SW + 'json/goes/primary/xray-flares-7-day.json', uso:'card do Sol · explosões', teto:72, le:j=>({t:maisNovo(j, x=>utc(x.max_time || '')), nota:j.length + ' explosões'})},
  {n:'raios X 24 h', u:SW + 'json/goes/primary/xrays-1-day.json', uso:'card do Sol · gráfico', teto:1, le:j=>({t:maisNovo(j.slice(-40), x=>utc(x.time_tag)), nota:j.length + ' pontos'})},
  {n:'escalas R S G', u:SW + 'products/noaa-scales.json', uso:'aviso de clima espacial', teto:3, le:j=>({t:Date.parse(j['0'].DateStamp + 'T' + j['0'].TimeStamp + 'Z'), nota:'R' + j['0'].R.Scale + ' S' + j['0'].S.Scale + ' G' + j['0'].G.Scale})},
  {n:'regiões ativas', u:SW + 'json/solar_regions.json', uso:'manchas do Sol', teto:60, le:j=>{ const t = maisNovo(j, x=>x.observed_date + 'T12:00:00Z'); const d = new Date(t).toISOString().slice(0, 10); return {t, nota:j.filter(x=>x.observed_date === d && x.area).length + ' com mancha em ' + d}; }},
  {n:'ciclo solar (observado)', u:SW + 'json/solar-cycle/observed-solar-cycle-indices.json', uso:'card do Sol · ciclo', teto:24*75, le:j=>({t:Date.parse(j[j.length - 1]['time-tag'] + '-15T00:00:00Z'), nota:'até ' + j[j.length - 1]['time-tag']})},
  {n:'ciclo solar (previsão)', u:SW + 'json/solar-cycle/predicted-solar-cycle.json', uso:'card do Sol · ciclo', teto:0, le:j=>({t:NaN, nota:j.length + ' meses, até ' + j[j.length - 1]['time-tag']})},
  {n:'índices diários', u:SW + 'text/daily-solar-indices.txt', uso:'card do Sol · manchas hoje', teto:60, texto:1, le:(j, s)=>{ const ls = s.split('\n').filter(l=>/^\d{4} \d\d \d\d/.test(l)); const u = ls[ls.length - 1].trim().split(/\s+/); return {t:Date.parse(u[0] + '-' + u[1] + '-' + u[2] + 'T12:00:00Z'), nota:'F10,7 ' + u[3] + ' · manchas ' + u[4]}; }},
  {n:'radar de 27 dias', u:SW + 'text/27-day-outlook.txt', uso:'card do Sol · radar', teto:24*9, texto:1, le:(j, s)=>{ const m = s.match(/:Issued: (\d{4}) (\w{3}) (\d+)/); return {t:m ? Date.parse(m[3] + ' ' + m[2] + ' ' + m[1] + ' 12:00 UTC') : NaN, nota:(s.match(/^\d{4} \w{3} \d\d /gm) || []).length + ' dias'}; }},
  {n:'aurora (OVATION)', u:SW + 'json/ovation_aurora_latest.json', uso:'camada AURORA', teto:2, le:j=>({t:Date.parse(utc(j['Observation Time'])), nota:(j.coordinates || []).length + ' pontos'})},
  {n:'índice Kp', u:SW + 'json/planetary_k_index_1m.json', uso:'aurora e card do Sol', teto:1, le:j=>({t:maisNovo(j.slice(-10), x=>utc(x.time_tag)), nota:'Kp ' + j[j.length - 1].kp_index + ' (' + j[j.length - 1].estimated_kp + ')'})},
  /* r326: os seis grupos do CelesTrak vêm da cópia em disco das ferramentas (tools/tlecache.js): a fonte só muda de
     2 em 2 h e bloqueia por 2 h quem baixa mais do que isso; aqui a rede é tocada no máximo uma vez a cada 2 h */
  ...TLE.GRUPOS.map(g=>({n:'satélites · ' + g, tle:g, u:'https://celestrak.org/NORAD/elements/gp.php?GROUP=' + g + '&FORMAT=tle', uso:'camada SATÉLITES', teto:24*5, texto:1, le:(j, s)=>{
    const ls = s.split('\n').filter(l=>/^1 /.test(l)); let m = -Infinity;
    for(const l of ls){ const yy = +l.slice(18, 20), dd = +l.slice(20, 32); const t = Date.UTC(2000 + yy, 0, 1) + (dd - 1)*D; if(t > m) m = t; }
    return {t:m, nota:ls.length + ' satélites'}; }})),
  {n:'terremotos 24 h', u:'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson', uso:'camada TERREMOTOS', teto:3, le:j=>({t:j.metadata.generated, nota:j.features.length + ' tremores'})},
  {n:'lançamentos', u:'https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=20', uso:'camada LANÇAMENTOS', teto:0, le:j=>{ const f = j.results.filter(x=>Date.parse(x.net) > AGORA).sort((a, b)=>Date.parse(a.net) - Date.parse(b.net))[0]; return {t:NaN, nota:j.results.length + ' na lista · próximo: ' + (f ? f.name.slice(0, 34) + ' em ' + idade(2*AGORA - Date.parse(f.net)).replace('em ', '') : 'nenhum futuro')}; }},
  {n:'ladrilho da Terra (VIIRS NOAA-20 de ontem)', u:'https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/VIIRS_NOAA20_CorrectedReflectance_TrueColor/default/' + hoje + '/250m/3/2/4.jpg', uso:'TERRA EM LADRILHOS', teto:0, bin:1},
  {n:'ladrilho da Terra (Blue Marble)', u:'https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/BlueMarble_NextGeneration/default/2004-08-01/500m/3/2/4.jpg', uso:'ladrilhos · reserva', teto:0, bin:1},
  {n:'ladrilho da Lua (LRO)', u:'https://trek.nasa.gov/tiles/Moon/EQ/LRO_WAC_Mosaic_Global_303ppd_v02/1.0.0/default/default028mm/3/2/4.jpg', uso:'ladrilhos da Lua', teto:0, bin:1},
  {n:'ladrilho de Marte (Viking)', u:'https://trek.nasa.gov/tiles/Mars/EQ/Mars_Viking_MDIM21_ClrMosaic_global_232m/1.0.0/default/default028mm/3/2/4.jpg', uso:'ladrilhos de Marte', teto:0, bin:1},
  {n:'nuvem e fuso (Open-Meteo)', u:'https://api.open-meteo.com/v1/forecast?latitude=-23.55&longitude=-46.63&hourly=cloud_cover&timezone=auto&forecast_days=2', uso:'planetário · ESTA NOITE', teto:0, le:j=>({t:NaN, nota:'fuso ' + j.timezone + ' · ' + j.hourly.time.length + ' horas'})},
  {n:'imagem do SDO', u:'https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_HMIIC.jpg', uso:'ficha da região · botão', teto:0, bin:1, semCors:1},
  {n:'three.js r128', u:'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', uso:'o motor (essencial)', teto:0, bin:1, essencial:1, semCors:1},
  {n:'satellite.js 5.0.0', u:'https://cdnjs.cloudflare.com/ajax/libs/satellite.js/5.0.0/satellite.min.js', uso:'camada SATÉLITES', teto:0, bin:1, semCors:1},
  {n:'fontes do Google', u:'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=Share+Tech+Mono&display=swap', uso:'tipografia', teto:0, bin:1, semCors:1},
  {n:'script do Umami', u:'https://cloud.umami.is/script.js', uso:'contagem de visitas', teto:0, bin:1, semCors:1},
  {n:'o site no ar', u:ORIGEM + '/', uso:'www.universatlas.com', teto:0, texto:1, essencial:1, semCors:1, le:(j, s)=>({t:NaN, nota:'build ' + ((s.match(/const BUILD = '([a-z0-9]+)'/) || [])[1] || '?')})},
];
async function confere(f){
  const r = {n:f.n, uso:f.uso, ok:false, cors:'', kb:0, ms:0, idade:'', nota:'', aviso:''};
  const t0 = Date.now();
  if(f.tle){
    const e = await (confere.tle || (confere.tle = TLE.garante())), hm = ms=>new Date(ms).toTimeString().slice(0, 5);
    const recusa = e.erro ? 'o CelesTrak recusou às ' + hm(e.tent) + ' (' + e.erro + '); as ferramentas só pedem de novo depois das ' + hm(e.proxima) : '';
    if(!e.g){ r.aviso = recusa || 'sem cópia'; r.nota = 'o app usa a fotografia tle_snapshot.js'; return r; }
    const s = e.g[f.tle], d = f.le(null, s);
    r.kb = Math.round(s.length/102.4)/10; r.cors = e.cors; r.idade = idade(d.t);
    r.nota = d.nota + ' · ' + (e.origem === 'rede' ? 'baixado agora' : 'cópia das ' + hm(e.t));
    if(e.origem === 'velho'){ r.aviso = recusa; return r; }
    if(!e.cors){ r.aviso = 'SEM o cabeçalho de CORS: o navegador recusa'; return r; }
    if(AGORA - d.t > f.teto*H){ r.aviso = 'DADO VELHO: ' + r.idade; r.velho = true; }
    r.ok = true; return r;
  }
  try{
    const ac = new AbortController(), tm = setTimeout(()=>ac.abort(), 40000);
    const res = await fetch(f.u, {headers:{Origin:ORIGEM, 'User-Agent':'Mozilla/5.0 (fontes.js)'}, signal:ac.signal});
    const buf = Buffer.from(await res.arrayBuffer()); clearTimeout(tm);
    r.ms = Date.now() - t0; r.kb = Math.round(buf.length/102.4)/10;
    r.cors = res.headers.get('access-control-allow-origin') || '';
    if(!res.ok){ r.aviso = 'HTTP ' + res.status; return r; }
    if(!f.semCors && !r.cors){ r.aviso = 'SEM o cabeçalho de CORS: o navegador recusa'; return r; }
    if(f.bin){ r.ok = buf.length > 500; if(!r.ok) r.aviso = 'resposta vazia'; return r; }
    const s = buf.toString('utf8'), j = f.texto ? null : JSON.parse(s);
    const d = f.le(j, s);
    r.nota = d.nota || '';
    if(isFinite(d.t)){ r.idade = idade(d.t); if(f.teto && AGORA - d.t > f.teto*H){ r.aviso = 'DADO VELHO: ' + r.idade + ' (esperado até ' + (f.teto >= 48 ? Math.round(f.teto/24) + ' d' : f.teto + ' h') + ')'; r.ok = true; r.velho = true; return r; } }
    r.ok = true;
  }catch(e){ r.ms = Date.now() - t0; r.aviso = 'FALHOU: ' + (e && e.name === 'AbortError' ? 'sem resposta em 40 s' : (e && e.message)); }
  return r;
}
(async ()=>{
  const res = [];
  /* em lotes pequenos: o CelesTrak e o Launch Library limitam quem pede demais de uma vez */
  for(let i = 0; i < FONTES.length; i += 5) res.push(...await Promise.all(FONTES.slice(i, i + 5).map(confere)));
  if(process.argv.includes('--json')){ console.log(JSON.stringify(res, null, 1)); }
  else {
    const col = (s, n)=>String(s).length > n ? String(s).slice(0, n - 1) + '…' : String(s).padEnd(n);
    console.log(col('FONTE', 36) + col('ESTADO', 8) + col('IDADE', 9) + col('KB', 8) + col('MS', 6) + 'O QUE VEIO');
    for(const r of res) console.log(col(r.n, 36) + col(r.ok ? (r.velho ? 'VELHO' : 'ok') : 'FALHA', 8) + col(r.idade, 9) + col(r.kb, 8) + col(r.ms, 6) + (r.aviso ? r.aviso + (r.nota ? ' · ' + r.nota : '') : r.nota));
    const falhas = res.filter(r=>!r.ok), velhos = res.filter(r=>r.velho);
    console.log('\n' + (res.length - falhas.length - velhos.length) + ' fontes em dia, ' + velhos.length + ' com dado velho, ' + falhas.length + ' fora do ar (de ' + res.length + ').');
  }
  const essencialFora = res.some((r, i)=>!r.ok && FONTES[i].essencial);
  process.exit(essencialFora ? 1 : 0);
})();
