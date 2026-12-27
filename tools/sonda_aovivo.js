/* A LEITURA DO APP PARA O tools/aovivo.js (r325): com o mapa 1:1 aberto no relógio de verdade, devolve em JSON
   onde o app põe cada coisa AGORA: planetas, Lua, sondas e cometas (heliocêntrico, eclíptica, em UA), a fase da
   Lua, o ponto subsolar da Terra e de Marte, o céu de São Paulo pelo planetário, a ISS, a Tiangong e o Hubble pela
   camada ao vivo, e o que as camadas ao vivo leram (raios X, regiões, Kp, tremores, lançamentos). Quem compara com
   as fontes de fora é o tools/aovivo.js; rodar esta sonda sozinha só imprime o JSON.
   Uso: node tools/sonda.js "sistema=sol&escala=real" tools/sonda_aovivo.js pt-BR 120                         */
if(typeof ACT === 'undefined' || !ACT || !ACT.scene || !document.getElementById('boot').classList.contains('off')) return;
if(!window.__run){
  const dorme = ms=>new Promise(r=>setTimeout(r, ms));
  const ate = async (f, ms)=>{ const t0 = performance.now(); while(performance.now() - t0 < ms){ try{ if(f()) return true; }catch(e){} await dorme(200); } return false; };
  window.__run = (async ()=>{
    const R = {avisos:[]};
    try{ ['boasvindas', 'satvivo', 'ceulocal', 'ladrilhos'].forEach(k=>TUT.v.add(k)); if($('#tut').classList.contains('on')) tutFecha(); }catch(e){}
    /* tudo visível: sondas, cometas e satélites existem na cena */
    ['sonda', 'cometa', 'satelite', 'asteroide', 'anao'].forEach(k=>{ FILTROBJ[k] = true; });
    SISM.on = true; AUR.on = true; LANC.on = true;
    try{ aplicaObjetos(); }catch(e){ R.avisos.push('aplicaObjetos: ' + e.message); }
    await dorme(1500);
    R.build = BUILD; R.escr = !!(ACT && ACT.escr); R.vel = SIMT.vel;
    R.t = SIMT.data; R.relogioAtrasoMs = Math.round(Date.now() - SIMT.data);
    /* posições heliocêntricas: a cena é (x_ecl, z_ecl, -y_ecl) e 1 UA = ESCR_UA unidades */
    const v = new THREE.Vector3(), pos = {};
    const ids = ['mercurio', 'venus', 'terra', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao', 'ceres', 'vesta', 'apophis', 'lua',
      'fobos', 'io', 'europa', 'ganimedes', 'calisto', 'mimas', 'encelado', 'tita', 'japeto', 'miranda', 'titania', 'tritao', 'caronte',   /* r330 · as luas pelo JPL */
      'voyager1', 'voyager2', 'pioneer10', 'newhorizons', 'juice', 'clipper', 'lucy', 'parker', 'halley', 'encke', 'p67', 'swift', 'atlas3i', 'tsuchinshan'];
    ACT.scene.updateMatrixWorld(true);
    for(const id of ids){ const pk = acharPick(id); if(!pk){ pos[id] = null; continue; } pk.getWorldPosition(v); pos[id] = [v.x/ESCR_UA, -v.z/ESCR_UA, v.y/ESCR_UA]; }
    R.pos = pos;
    { const f = faseDaLua(); R.lua = {ilum:f.ilum, idade:f.idade, ang:f.ang}; }
    R.subsolar = {terra:lonSubsolar(R.t, 'terra'), marte:lonSubsolar(R.t, 'marte')};
    /* o céu de São Paulo pelo planetário */
    { const C = localCalc(R.t, -23.55, -46.63); R.ceu = {sol:{alt:C.sol.alt, az:C.sol.az}, lua:{alt:C.lua.alt, az:C.lua.az, ilum:C.lua.ilum}, planetas:C.planetas.map(p=>({id:p.id, alt:p.alt, az:p.az}))}; }
    /* a camada dos satélites */
    const okSat = await ate(()=>SATV.pronto && typeof satellite !== 'undefined' && SATV.sats.length > 50, 30000);
    R.sat = {ok:okSat, n:SATV.sats.length, fonte:SATV.fonte || SATV.origem || '', erro:SATV.erro ? String(SATV.erro.message || SATV.erro) : ''};
    if(okSat){
      const d = new Date(R.t), g = satellite.gstime(d);
      const um = norad=>{ const s = SATV.porNorad[norad]; if(!s) return null; const pv = satellite.propagate(s.rec, d); if(!pv || !pv.position) return null; const gd = satellite.eciToGeodetic(pv.position, g); return {lat:gd.latitude*180/Math.PI, lon:gd.longitude*180/Math.PI, alt:gd.height, nome:s.nome || s.name || ''}; };
      R.sat.iss = um(25544); R.sat.tiangong = um(48274); R.sat.hubble = um(20580);
    }
    /* o que as outras camadas leram */
    await ate(()=>SOLX.pronto || SOLX.erro, 15000);
    try{ solRegioesCarrega && await Promise.race([solRegioesCarrega(), dorme(15000)]); }catch(e){}
    R.sol = {raiosX:SOLX.agora ? SOLX.agora.classe : null, ultima:SOLX.ultima ? SOLX.ultima.classe + ' ' + SOLX.ultima.t : null, regioes:SOLR.pronto ? SOLR.regs.length : null, dataRegioes:SOLR.data || null};
    await ate(()=>SISM.pronto || SISM.erro, 20000);
    R.sismos = SISM.pronto ? {n:SISM.lista.length, maior:SISM.lista.reduce((m, q)=>q.mag > m.mag ? q : m, {mag:0})} : {erro:String(SISM.erro || 'não carregou')};
    if(R.sismos.maior) R.sismos.maior = {mag:R.sismos.maior.mag, lugar:R.sismos.maior.lugar, lat:R.sismos.maior.lat, lon:R.sismos.maior.lon};
    await ate(()=>LANC.pronto || LANC.erro, 20000);
    R.lanc = LANC.pronto ? {n:LANC.lista.length, proximo:(LANC.lista.filter(q=>q.net > Date.now()).sort((a, b)=>a.net - b.net)[0] || {}).nome || null, net:(LANC.lista.filter(q=>q.net > Date.now()).sort((a, b)=>a.net - b.net)[0] || {}).net || null} : {erro:String(LANC.erro || 'não carregou')};
    await ate(()=>AUR.pronto || AUR.erro, 30000);
    R.aurora = AUR.pronto ? {kp:AUR.kp, kpEst:AUR.kpEst, malha:!!AUR.malha} : {erro:String(AUR.erro || 'não carregou')};
    R.erros = (window.__err || []).slice(0, 5);
    window.__res = 'AOVIVO ' + JSON.stringify(R);
  })().catch(e=>{ window.__res = 'AOVIVO ' + JSON.stringify({falha:String(e && e.stack || e)}); });
}
