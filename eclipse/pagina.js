/* as páginas leves do eclipse: o Sol que anda com o dedo, a busca da cidade e o botão de mandar */
(function(){
  'use strict';
  /* aberta do disco (file://), a raiz do site é a pasta do projeto */
  if(location.protocol === 'file:'){ var raiz = location.href.split(/\/(?:eclipse|vitrine)\//)[0]; document.querySelectorAll('a[href^="/"]').forEach(function(a){ var h = a.getAttribute('href'), q = h.split('#'); a.href = raiz + q[0] + (q[0].slice(-1) === '/' ? 'index.html' : '') + (q[1] ? '#' + q[1] : ''); }); document.querySelectorAll('img[src^="/"]').forEach(function(m){ m.src = raiz + m.getAttribute('src'); }); }
  /* as visitas: o mesmo contador do mapa (Umami, sem cookie), só no endereço oficial */
  try{ if(location.hostname === 'www.universatlas.com' && !navigator.webdriver && navigator.doNotTrack !== '1' && localStorage.getItem('carto:naocontar') !== '1'){ var s = document.createElement('script'); s.defer = true; s.src = 'https://cloud.umami.is/script.js'; s.setAttribute('data-website-id', '581faddb-c34a-46e9-af52-082df58f40f7'); document.head.appendChild(s); } }catch(e){}
  var conta = function(nome, dados){ try{ if(window.umami) window.umami.track(nome, dados); }catch(e){} };

  var H = document.querySelector('[data-sol]'), lua = H && H.querySelector('.grande .lua');
  if(lua){
    var D = JSON.parse(H.getAttribute('data-sol')), anda = document.getElementById('anda'), pct = document.getElementById('pct'), hora = document.getElementById('hora');
    /* o máximo entra na fila dos instantes, no lugar certo: as amostras são 25 e ele cai entre duas */
    var N = D.P.length - 1, Q = D.P.map(function(p, i){ return [i/N, p[0], p[1], p[2], p[3]]; }); Q.push([D.f, D.m[0], D.m[1], D.p/100, D.h]); Q.sort(function(a, b){ return a[0] - b[0]; });
    var min = function(h){ var q = h.split('h'); return q[0]*60 + +q[1]; }, poe = function(f){
      var i = 0; while(i < Q.length - 2 && Q[i + 1][0] <= f) i++; var a = Q[i], b = Q[i + 1], k = Math.max(0, Math.min(1, (f - a[0])/((b[0] - a[0]) || 1))), m = function(j){ return a[j] + (b[j] - a[j])*k; };
      lua.setAttribute('cx', m(1).toFixed(4)); lua.setAttribute('cy', m(2).toFixed(4)); if(pct){ pct.textContent = Math.round(m(3)*100) + '%'; var t = Math.round(min(a[4]) + (min(b[4]) - min(a[4]))*k); hora.textContent = String(Math.floor(t/60)).padStart(2, '0') + 'h' + String(t % 60).padStart(2, '0'); } };
    var tocou = false; if(anda) anda.addEventListener('input', function(){ tocou = true; poe(anda.value/1000); });
    /* a Lua entra sozinha uma vez, do começo ao máximo; quem prefere menos movimento já encontra o máximo */
    if(!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) && location.hash !== '#parado'){ var t0 = 0, anima = function(t){ if(tocou) return; t0 = t0 || t; var k = Math.min(1, (t - t0)/4200), e = 1 - Math.pow(1 - k, 3); poe(D.f*e); if(anda) anda.value = Math.round(D.f*e*1000); if(k < 1) requestAnimationFrame(anima); }; requestAnimationFrame(anima); }
  }

  var acha = document.getElementById('acha'), achados = document.getElementById('achados');
  if(acha){
    var limpa = function(x){ return x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }, linhas = [].map.call(document.querySelectorAll('tbody tr:not(.div)'), function(r){ var a = r.querySelector('a'); return {k:limpa(r.querySelector('th').textContent), a:a, p:r.querySelector('.n').textContent.replace('anel', '').trim(), r:r}; }), ini = achados.innerHTML;
    acha.addEventListener('input', function(){ var q = limpa(acha.value); if(!q){ achados.innerHTML = ini; return; } var l = linhas.filter(function(x){ return x.k.indexOf(q) >= 0; }).slice(0, 8); achados.textContent = ''; l.forEach(function(x){ var a = document.createElement('a'), b = document.createElement('b'); a.href = x.a.href; a.textContent = x.a.textContent + ' '; b.textContent = x.p; a.appendChild(b); achados.appendChild(a); });
      if(!l.length){ var a = document.createElement('a'); a.href = document.querySelector('.botao.cheio').href; a.textContent = 'Não está na lista. No mapa 3D dá para usar o lugar exato do seu celular.'; achados.appendChild(a); } });
    acha.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ var a = achados.querySelector('a'); if(a && acha.value) location.href = a.href; } });
  }

  var manda = document.getElementById('manda');
  if(manda) manda.addEventListener('click', function(){
    var link = location.protocol === 'file:' ? (document.querySelector('link[rel=canonical]') || location).href : location.href.split(/[?#]/)[0], tx = manda.getAttribute('data-tx'); conta('compartilhar', {tipo:'pagina-eclipse'});
    if(navigator.share && matchMedia('(pointer:coarse)').matches){ navigator.share({title:document.title, text:tx, url:link}).catch(function(){}); return; }
    window.open('https://wa.me/?text=' + encodeURIComponent(tx + ' ' + link), '_blank', 'noopener'); try{ navigator.clipboard.writeText(link); }catch(e){} });
})();
