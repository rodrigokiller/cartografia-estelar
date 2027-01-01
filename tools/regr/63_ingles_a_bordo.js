//@ hash=sistema=sol&escala=real
//@ lang=en-US
//@ tempo=90
/* r353 · a bordo em inglês: os botões, a legenda, a linha da estação, a guia das missões e as fotos, sem nenhuma palavra em português */
const PT = /\b(anos|estrelas|daqui|não|uma|dos|das|com|foi|onde|mais|milhões|volta|pela|metade|luz|Terra|Lua|Sol|nasce|põe|perto|chão|céu|dentro|nave|noite|dia|primeiro|primeira|olhar|arraste|foto|ver|missões|agora)\b|ção|ções|ã[oe]\b/i, D = DENTRO, tx = s=>[...document.querySelectorAll(s)].map(e=>e.textContent.trim()).filter(Boolean), limpo = a=>a.filter(s=>PT.test(s));
await tenta('r353', 'a bordo em inglês', async ()=>{
  ok('r353', 'a página está em inglês', LANG === 'en', LANG);
  aBordo('apollo17'); await ate(()=>D.on && TRAJ && TRAJ.fase === 'vai', 15000); TRAJ.pausado = true; TRAJ.prog = trajProgDeMs(Date.UTC(1972, 11, 12, 12)); await dorme(1500);
  { const a = tx('#bordonome').concat(tx('#bordoolha .bolha'), tx('#bordocap'), tx('#hint')); ok('r353', 'os botões, a legenda e o aviso', /ON BOARD/.test(a.join(' ')) && /MOON/.test(a.join(' ')) && /above ground/.test(a.join(' ')) && !limpo(a).length, limpo(a).join(' | ') || a.join(' | ')); }
  for(const k of ['terra', 'sol', 'frente']){ document.querySelector('#bordoolha [data-olha="' + k + '"]').click(); await dorme(1300); ok('r353', 'a legenda de ' + k, !limpo(tx('#bordocap')).length, tx('#bordocap').join('')); }
  { const a = ['#bordox', '#bordomold', '#bordopele', '#bordosens', '#bordofotob', '#bordolapso'].map(s=>{ const e = document.querySelector(s); return e.title || e.dataset.tip || ''; }); ok('r353', 'os balões dos botões', a.every(Boolean) && !limpo(a).length, a.join(' | ')); }
  trajCancelar(); await ate(()=>!TRAJ, 4000);
  aBordo('iss'); await ate(()=>D.on && D.fonte === 'sat', 25000); await dorme(1800); { const a = tx('#bordosatx').concat(tx('#bordolapso')); ok('r353', 'a linha da estação', /km\/h/.test(a[0]) && /(DAY|NIGHT), sun(rise|set) in \d+ min/.test(a[0]) && /LIVE/.test(a[1]) && !limpo(a).length, a.join(' | ')); ok('r353', 'os números no formato inglês', /17|27,\d{3} km\/h/.test(a[0]), a[0]); }
  dentroLiga(false); await dorme(300);
  { const f = FOTOS.filter(x=>t(x.tx) === x.tx || t(x.nome) === x.nome || PT.test(t(x.tx)) || PT.test(datEN(x.sub))); ok('r353', 'as cinco fotos têm nome e frase em inglês', !f.length, f.map(x=>x.id).join(',') || FOTOS.map(x=>t(x.nome)).join(' · ')); }
  MISS.filtro = 'missoes'; missOpen(); await dorme(300); { const a = tx('#misslist li').concat(tx('#missfootcnt')); ok('r353', 'a guia das missões inteira', /MISSIONS/.test(tx('#misschips [data-k="missoes"]').join('')) && /EARTHRISE/.test(a.join(' ')) && /TIMELINE/.test(a.join(' ')) && !limpo(a).length, limpo(a).slice(0, 5).join(' | ') || a.length + ' linhas'); } missClose();
  ACTION('focus', 'jwst'); await dorme(500); { const a = document.getElementById('panelbody').textContent; ok('r353', 'a ficha do James Webb diz onde ele está', /At the L2 point, four times farther/.test(a) && /ON BOARD/.test(document.getElementById('btnabordo').textContent)); }
});
