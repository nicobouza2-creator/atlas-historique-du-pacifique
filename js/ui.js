/* Atlas historique du Pacifique · Atlas d’histoire — Collège — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Atlas — interface simplifiée : tiroir (Lecture, Activités, Fiche prof, Réglages), flèches des chapitres,
   focus rendu à la page après un clic (pour que Espace, flèches et F marchent toujours). */
(function(){
  var dr=document.getElementById('drawer'),drT=document.getElementById('drT'),cur=null;
  var btns=[].slice.call(document.querySelectorAll('[data-drawer]'));
  var secs=[].slice.call(dr.querySelectorAll('[data-sec]'));
  function open(k){
    /* le tiroir s'ouvre sous la barre d'outils, qui reste cliquable */
    var hd=document.querySelector('.head'),top=hd?Math.max(0,Math.round(hd.getBoundingClientRect().bottom+6)):0;
    dr.style.top=top+'px';
    cur=k;dr.hidden=false;dr.classList.toggle('wide',k==='fiche');
    secs.forEach(function(s){var on=s.getAttribute('data-sec')===k;s.hidden=!on;if(on)drT.textContent=s.getAttribute('data-title');});
    btns.forEach(function(b){b.setAttribute('aria-expanded',b.getAttribute('data-drawer')===k?'true':'false');});
    dr.querySelector('.dr-b').scrollTop=0;
  }
  function close(){if(cur===null)return;cur=null;dr.hidden=true;btns.forEach(function(b){b.setAttribute('aria-expanded','false');});}
  window.ATLAS_UI={open:open,close:close};
  btns.forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-drawer');if(cur===k)close();else open(k);});});
  document.getElementById('drX').addEventListener('click',close);
  ['homeBtn','fs'].forEach(function(id){var b=document.getElementById(id);if(b)b.addEventListener('click',close);});
  /* une activité ou un outil de carte choisi : on ferme le tiroir pour voir la carte */
  [].forEach.call(dr.querySelectorAll('[data-act],[data-enq],[data-tool]'),function(b){b.addEventListener('click',function(){setTimeout(close,0);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&cur!==null&&!document.querySelector('.act-ov,.enq-ov,.lightbox:not([hidden])')&&document.getElementById('prev-ov').hidden){e.preventDefault();close();}});
  document.addEventListener('pointerdown',function(e){
    if(cur===null)return;var t=e.target;
    if(dr.contains(t)||t.closest('.tools,.act-ov,.enq-ov,.lightbox,.prev'))return;
    close();
  },true);

  /* chapitres : la ligne « 3 sur 9 » ouvre la liste ; ‹ et › passent au chapitre voisin */
  var wrap=document.getElementById('chipwrap'),chips=document.getElementById('chips'),now=document.getElementById('chNow');
  function curChip(){return chips.querySelector('.chip[aria-current=true]')||chips.querySelector('.chip');}
  function listOpen(on){wrap.classList.toggle('open',on);now.setAttribute('aria-expanded',on?'true':'false');if(on){var c=curChip();if(c)c.scrollIntoView({block:'nearest'});}}
  function upd(){
    var all=chips.querySelectorAll('.chip'),c=curChip();if(!c)return;
    var i=[].indexOf.call(all,c),b=c.querySelector('b');
    now.querySelector('b').textContent=b?b.textContent:String(i+1);
    now.querySelector('b').style.setProperty('--c',c.style.getPropertyValue('--c'));
    now.querySelector('span').textContent=c.lastChild&&c.lastChild.nodeType===3?c.lastChild.nodeValue:'';
    now.querySelector('small').textContent='Chapitre '+(i+1)+' sur '+all.length;
    document.getElementById('chL').disabled=i<=0;document.getElementById('chR').disabled=i>=all.length-1;
  }
  function step(d){var all=chips.querySelectorAll('.chip'),i=[].indexOf.call(all,curChip()),t=all[i+d];if(t)t.click();}
  now.addEventListener('click',function(){listOpen(!wrap.classList.contains('open'));});
  chips.addEventListener('click',function(e){if(e.target.closest('.chip'))listOpen(false);});
  document.getElementById('chL').addEventListener('click',function(){step(-1);});
  document.getElementById('chR').addEventListener('click',function(){step(1);});
  document.addEventListener('pointerdown',function(e){if(wrap.classList.contains('open')&&!wrap.contains(e.target))listOpen(false);},true);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&wrap.classList.contains('open')){e.preventDefault();listOpen(false);}});
  if(window.MutationObserver)new MutationObserver(function(){setTimeout(upd,0);}).observe(chips,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-current']});
  setTimeout(upd,300);

  /* sommaire : la face Pacifique du globe, dessinée comme une carte marine */
  function globe(){
    var cv=document.getElementById('homeMap'),G=window.GEO;if(!cv||!G||!window.d3||!cv.offsetWidth)return;
    var S=cv.offsetWidth,D=Math.min(window.devicePixelRatio||1,2),cs=getComputedStyle(document.body),v=function(n){return cs.getPropertyValue(n).trim();};
    if(cv.width===Math.round(S*D)&&cv.dataset.th===v('--ink'))return;
    cv.width=cv.height=Math.round(S*D);cv.dataset.th=v('--ink');
    var c=cv.getContext('2d');c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,S,S);
    var pr=d3.geoOrthographic().rotate([-190,13]).translate([S/2,S/2]).scale(S/2-6).clipAngle(90),path=d3.geoPath(pr,c);
    var g=c.createRadialGradient(S*0.36,S*0.32,S*0.05,S/2,S/2,S/2);g.addColorStop(0,v('--sheet'));g.addColorStop(1,v('--shoal-2'));
    c.beginPath();path({type:'Sphere'});c.fillStyle=g;c.fill();
    c.beginPath();path(d3.geoGraticule().step([15,15])());c.strokeStyle=v('--ink');c.globalAlpha=0.13;c.lineWidth=0.8;c.stroke();c.globalAlpha=1;
    c.beginPath();path(G.world);c.fillStyle=v('--land');c.fill();c.strokeStyle=v('--ink');c.lineWidth=0.7;c.stroke();
    c.beginPath();path({type:'Sphere'});c.lineWidth=2;c.strokeStyle=v('--ink');c.stroke();
    /* équateur et tropique du Capricorne en tirets, la Nouvelle-Calédonie au magenta */
    c.setLineDash([5,5]);c.lineWidth=1;c.globalAlpha=0.5;
    [0,-23.44].forEach(function(la){c.beginPath();path({type:'LineString',coordinates:d3.range(-180,181,4).map(function(lo){return [lo,la];})});c.stroke();});
    c.setLineDash([]);c.globalAlpha=1;
    var p=pr([165.6,-21.3]);if(p){
      c.beginPath();c.arc(p[0],p[1],S*0.028,0,6.2832);c.strokeStyle=v('--magenta');c.lineWidth=2.2;c.stroke();
      c.font='italic 700 '+Math.max(13,S*0.026)+'px '+v('--font-display');c.fillStyle=v('--magenta');c.textBaseline='middle';
      c.fillText('Nouvelle-Calédonie',p[0]+S*0.04,p[1]);
    }
    var o=pr([-176,3]);if(o){c.font='italic 500 '+Math.max(15,S*0.034)+'px '+v('--font-display');c.fillStyle=v('--ink');c.globalAlpha=0.6;c.textAlign='center';
      if('letterSpacing' in c){c.letterSpacing='0.28em';c.fillText('Océan Pacifique',o[0],o[1]);c.letterSpacing='0px';}else c.fillText('O c é a n   P a c i f i q u e',o[0],o[1]);
      c.globalAlpha=1;c.textAlign='start';}
  }
  var home=document.getElementById('home');
  if(home&&window.MutationObserver){new MutationObserver(function(){if(!home.hidden)setTimeout(globe,30);}).observe(home,{attributes:true,attributeFilter:['hidden']});new MutationObserver(function(){if(!home.hidden)setTimeout(globe,30);}).observe(document.body,{attributes:true,attributeFilter:['class']});}
  window.addEventListener('resize',function(){if(home&&!home.hidden)globe();});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){var cv=document.getElementById('homeMap');if(cv)cv.dataset.th='';if(home&&!home.hidden)globe();});
  setTimeout(globe,200);

  /* après un clic à la souris ou au doigt, le bouton ou la case rend le focus : les raccourcis clavier restent actifs */
  document.addEventListener('pointerup',function(){
    setTimeout(function(){
      var a=document.activeElement;
      if(!a||a===document.body||!a.matches||!a.matches('button,summary,input[type=checkbox],input[type=radio],input[type=range]'))return;
      if(a.closest('.act-ov,.enq-ov,.lightbox,.prev,.home'))return;
      a.blur();
    },0);
  },true);
})();
