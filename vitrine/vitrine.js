/* a vitrine: cada vídeo só é baixado quando chega perto da tela, e só toca enquanto aparece */
(function(){
  'use strict';
  var disco = location.protocol === 'file:', calmo = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches, poupa = navigator.connection && navigator.connection.saveData;
  var cam = function(u){ return disco ? u.replace('/vitrine/', '') : u; }, abre = document.querySelector('.abre video');
  /* na abertura a mesma viagem existe deitada e em pé: vale a que combina com a tela */
  var poeAbre = function(){ var q = '/vitrine/v/' + (innerWidth < innerHeight*0.9 ? abre.dataset.alto : abre.dataset.largo); if(abre.dataset.src === q + '.mp4') return; abre.dataset.src = q + '.mp4'; abre.poster = cam(q + '.jpg'); if(abre.src){ abre.src = cam(abre.dataset.src); toca(abre); } };
  var toca = function(v){ if(!v.getAttribute('src')) v.src = cam(v.dataset.src); var p = v.play(); if(p && p.catch) p.catch(function(){ v.controls = true; }); };
  if(abre){ poeAbre(); addEventListener('resize', poeAbre); }
  var vs = [].slice.call(document.querySelectorAll('video')); if(disco) vs.forEach(function(v){ var p = v.getAttribute('poster'); if(p && p.charAt(0) === '/') v.poster = cam(p); });
  if(calmo || poupa || !('IntersectionObserver' in window)){ vs.forEach(function(v){ v.controls = true; v.addEventListener('play', function(){}, {once:true}); v.src = cam(v.dataset.src); }); return; }
  var ver = new IntersectionObserver(function(l){ l.forEach(function(e){ if(e.isIntersecting) toca(e.target); else e.target.pause(); }); }, {threshold:0.15});
  /* a figura de cada um também espera: só a da abertura entra de cara */
  vs.forEach(function(v){ ver.observe(v); });
})();
