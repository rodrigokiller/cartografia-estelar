/* SONDA DO SOL DE HOJE (r324): o card do Sol com as explosões das últimas 24 h (o gráfico de raios X do GOES, os
   botões que levam o relógio ao pico, o toque no gráfico) e o aviso de clima espacial do fim do loading (forçado pelo
   modo de teste, porque tempestade de verdade é rara). Precisa de rede (SWPC/NOAA).
   Uso: node tools/sonda.js "sistema=sol" tools/sonda_sol.js pt-BR 120
        SONDA_SHOT=sol.png para o print do card com o aviso por cima */
if(typeof ACT === 'undefined' || !ACT || !ACT.scene || !document.getElementById('boot').classList.contains('off')) return;
try{ ['boasvindas', 'registro', 'busca'].forEach(k=>TUT.v.add(k)); if($('#tut').classList.contains('on')) tutFecha(); }catch(e){}
window.__fase = window.__fase || 0;
const R = window.__r = window.__r || {};
if(window.__fase === 0){
  if(!(ST.mapCard && ST.mapCard.id === 'sol')) ACTION('focus', 'sol');
  window.__fase = 1; window.__t1 = performance.now(); return;
}
if(window.__fase === 1){
  if(!(SOLF.pronto || SOLF.erro) || !document.getElementById('solflcv')){ if(performance.now() - window.__t1 < 40000) return; }
  R.dados = SOLF.pronto ? ('lista ' + SOLF.lista.length + ' · curva ' + SOLF.curva.length + ' · 24h ' + solFl24().length) : 'SEM DADOS';
  R.linha = (document.getElementById('solflln') || {}).textContent || '';
  const cv = document.getElementById('solflcv');
  let px = 0; try{ const g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data; for(let i = 3; i < d.length; i += 4) if(d[i] > 0) px++; }catch(e){ px = -1; }
  R.grafico = cv ? (cv.clientWidth + 'x' + cv.clientHeight + ' · ' + px + ' px pintados') : 'SEM CANVAS';
  const bs = document.querySelectorAll('#solflchips [data-fl]');
  R.botoes = bs.length + (bs.length ? ' · ' + [...bs].map(b=>b.textContent).join(' | ') : '');
  if(bs.length){
    const b = bs[0], f = SOLF.lista.find(x=>x.pico === +b.dataset.fl);
    b.click();
    R.botao = (SIMT.data === f.pico ? 'relogio no pico ok' : 'FALHOU relogio ' + new Date(SIMT.data).toISOString()) + ' · vel ' + SIMT.vel + ' · hint ' + $('#hint').textContent;
    /* o toque no gráfico perto do pico da maior */
    const l = solFl24(); let mx = l[0]; l.forEach(x=>{ if(x.fluxo > mx.fluxo) mx = x; });
    const r = cv.getBoundingClientRect(), E = solFlEscala(r.width, r.height);
    SIMT.data = Date.now() - 3600e3;
    cv.dispatchEvent(new MouseEvent('click', {bubbles:true, clientX:r.left + E.X(mx.pico) + 3, clientY:r.top + r.height/2}));
    R.toque = SIMT.data === mx.pico ? 'toque no grafico leva ao pico de ' + mx.classe + ' ok' : 'FALHOU toque';
  }
  /* o aviso, forçado */
  SOLA.teste = true; SOLA.pronto = true; SOLA.tent = 0;
  solAlertaTenta();
  const al = $('#solalerta');
  R.aviso = (al.classList.contains('on') ? 'aberto' : 'FECHADO') + ' · ' + $('#solalertat').textContent + ' · ' + $('#solalertas').textContent;
  const xr = $('#solalertax').getBoundingClientRect(), ar = al.getBoundingClientRect();
  R.aviso_x = 'x a ' + Math.round(ar.right - xr.right) + ' px da borda direita e ' + Math.round(xr.top - ar.top) + ' do topo';
  R.itens_reais = JSON.stringify((function(){ const t0 = SOLA.teste; SOLA.teste = false; const it = solAlertaItens(); SOLA.teste = t0; return it.map(x=>x.k); })()) + ' · escalas ' + JSON.stringify(SOLA.esc && SOLA.esc['0'] ? {R:SOLA.esc['0'].R.Scale, S:SOLA.esc['0'].S.Scale, G:SOLA.esc['0'].G.Scale} : null) + ' · raios X agora ' + (SOLX.agora ? SOLX.agora.classe : '?');
  window.__fase = 2; window.__t2 = performance.now(); return;
}
if(window.__fase === 2){
  if(performance.now() - window.__t2 < 600) return;   /* o print pega o aviso já aceso */
  window.__res = 'SOL · ' + JSON.stringify(R, null, 1) + ' · erros ' + (window.__err || []).length + ((window.__err || []).length ? ' · ' + window.__err.slice(0, 3).join(' || ') : '');
}
