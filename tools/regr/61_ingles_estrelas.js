//@ hash=sistema=sol
//@ lang=en-US
//@ tempo=200
/* 10b · r350 · as estrelas do planetário, as galáxias e os discos, em inglês */
await tenta('r350', 'o r350 em inglês', async ()=>{
  const PTG = /\b(estrela|gigante|amarelada|alaranjada|avermelhada|azulada|branca|vezes|anos-luz|daqui|casa|Terra|brilho|luz saiu|magnitude de|binóculo|olho nu|telescópio|disco|anel|cinturão|aglomerado|berçário)\b/i, rot = ()=>[...document.querySelectorAll('.lbl')].filter(e=>e.style.display !== 'none' && e.offsetWidth).map(e=>e.textContent.trim());
  await exoCeuVer('toi700d'); await ate(()=>LOCAL.on && LOCAL.vizDe, 12000); await dorme(700);
  const el = document.getElementById('localcard'); localPontoDados({lista:1, i:0}); const alvo = LOCAL.vizDe.hip.indexOf(41312), semHip = LOCAL.vizDe.hip.indexOf(0);
  for(const i of [alvo, 0, 40, 200, semHip]){ localFichaPonto({lista:1, i}); if(i === alvo) await ate(()=>/BETA VOLANTIS/.test(el.textContent), 6000); const tx = el.innerText.replace(/\n/g, ' · '); ok('r350', 'a ficha de uma estrela do céu de lá, em inglês', !PTG.test(tx) && /light-years/.test(tx) && /SEEN FROM HERE/.test(tx) && /DISTANCE FROM HOME/.test(tx), tx.slice(0, 210)); }
  ok('r350', 'a ordem das palavras é a do inglês', (localFichaPonto({lista:1, i:alvo}), /^Orange giant/.test(el.querySelector('.lc-kind').innerText)), el.querySelector('.lc-kind').innerText.slice(0, 40)); localFecha(); LOCAL.mundo = 'terra'; await dorme(300);
  localAbrirPara('terra', true); await ate(()=>LOCAL.on && LOCAL.p6a && LOCAL.c6De, 9000); localFichaPonto({ceu6:1, i:CEU6.findIndex(c=>c[4] === 41312)}); { const tx = el.innerText.replace(/\n/g, ' · '); ok('r350', 'e a do céu da Terra, com o ano da luz', !PTG.test(tx) && /THE LIGHT LEFT THERE · in 19\d\d/.test(tx), tx.slice(0, 210)); } localFecha(); await dorme(300);
  ESCR.on = true; store.set('carto:escr', '1'); cfgSync();
  for(const [s, re] of [['vega', /VEGA’S DISK/], ['fomalhaut', /THE MIDDLE BELT.*THE INNER DISK|FOMALHAUT’S RING/]]){ gotoSystem(s); await ate(()=>ST.sys === s && !!ACT.escr && !FADEIN && !PREP.hold, 30000); await dorme(700); const r = rot().join(' | '), av = document.getElementById('hint').textContent; ok('r350', s + ' no 1:1: os nomes e o aviso em inglês', re.test(r) && !PTG.test(r) && /^1:1 SCALE/.test(av), r + ' · ' + av.slice(0, 80)); }
  gotoSystem('sol'); await ate(()=>!!ACT.escrSol && !FADEIN, 25000); await dorme(500); voarAteGalaxia('redemoinho'); await ate(()=>!VOOCEU, 12000); await dorme(700);
  ok('r350', 'as galáxias novas com o nome em inglês', rot().includes('WHIRLPOOL') && t('TRIÂNGULO') === 'TRIANGULUM', rot().join(' | '));
  ok('r350', 'a ficha de NGC 604 está em inglês', ['ngc604', 'nuvem604'].every(k=>{ const b = ALLBODIES[k], s = JSON.stringify([b.kind, b.quick, b.sections, b.facts]); return !PTG.test(s) && /light-year|ly/.test(s); }) && !PTG.test(JSON.stringify(SYS.ngc604.card)));
  { const n = NOVIDADES.find(x=>x.b === 'r350'), cs = CORRECOES.filter(c=>c.d === '1 JAN 2027'); ok('r350', 'a novidade e as correções do r350 estão em inglês', !!n && t(n.t) !== n.t && n.ls.every(l=>t(l) !== l) && cs.length >= 2 && cs.every(c=>t(c.l) !== c.l)); }
  ok('r350', 'o fim do mapa também', /^END OF THE 1:1 MAP/.test(t('FIM DO MAPA 1:1 · VOCÊ ESTÁ A 100 MILHÕES DE ANOS-LUZ DE CASA')));
  if(voltarParaCasa()) await ate(()=>!VOOCEU, 9000); ESCR.on = false; store.set('carto:escr', '0'); cfgSync(); VOOLONGE = null; DE11 = null; gotoSystem('sol'); await ate(()=>ST.sys === 'sol' && !ACT.escr && !FADEIN, 25000); await dorme(500);
});

