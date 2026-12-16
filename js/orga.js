/* Atlas historique du Pacifique · Atlas d’histoire — Collège — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Organisation lisible (01/12/2026) : une collègue qui découvrait l'atlas ne saisissait pas sa logique.
   - fil d'Ariane : « ‹ Sommaire · Histoire » au-dessus du titre du volet ;
   - sommaire rangé par matière (Histoire, Géographie, EMC) ;
   - mode d'emploi guidé (volet → chapitre → carte → étapes → frise → outils), montré à la première ouverture, puis avec le bouton « ? ». */
(function(){
'use strict';
var A=window.ATLAS;if(!A||!A.api)return;
var api=A.api,COL=!!window.ATLAS_COLLEGE;
var DISC={monde:'h',pacifique:'h',decouvertes:'h',caledonie:'h',france:'h',colonies:'h',guerres:'h',monde45:'h',republique:'h',geonc:'g',nickel:'g',mondial:'g',emc:'e'};
var GRP={h:['Histoire',COL?'le programme du collège, adapté à la Nouvelle-Calédonie':'des premiers humains à la Nouvelle-Calédonie d’aujourd’hui'],
         g:['Géographie','la Nouvelle-Calédonie et le monde'],e:['Enseignement moral et civique','']};
function $(id){return document.getElementById(id);}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
/* au collège, tous les volets sont d'histoire : on les range par classe (« 4e », « 3e » en fin d'étiquette) */
function disc(id){if(!COL)return DISC[id]||'h';var v=api.vols().filter(function(x){return x.id===id;})[0],m=v&&/(\d)e\s*$/.exec(v.tag||'');
  if(m&&!GRP['c'+m[1]])GRP['c'+m[1]]=['Histoire en '+m[1]+'e',''];return m?'c'+m[1]:'h';}

/* ---------- fil d'Ariane ---------- */
function crumb(){var d=$('vDisc'),v=api.vol();if(d&&v)d.textContent=GRP[disc(v.id)][0];}
var vt=$('vTitle');if(vt&&window.MutationObserver)new MutationObserver(crumb).observe(vt,{childList:true,characterData:true,subtree:true});
crumb();

/* ---------- sommaire rangé par matière ---------- */
var tabs=$('tabs'),busy=false;
function groups(){
  if(!tabs||busy)return;busy=true;
  [].slice.call(tabs.querySelectorAll('.tab-grp')).forEach(function(h){h.remove();});
  var last=null,kids=[].slice.call(tabs.children),kinds={};
  kids.forEach(function(b){if(b.dataset&&b.dataset.v)kinds[disc(b.dataset.v)]=1;});
  if(Object.keys(kinds).length>1||COL)kids.forEach(function(b){
    var g=b.dataset&&b.dataset.v?disc(b.dataset.v):last;   /* « Tout en même temps » suit le groupe qui le précède (Histoire) */
    if(g&&g!==last){var h=el('div','tab-grp');h.setAttribute('role','heading');h.setAttribute('aria-level','2');
      h.appendChild(document.createTextNode(GRP[g][0]));if(GRP[g][1])h.appendChild(el('small','',GRP[g][1]));tabs.insertBefore(h,b);}
    last=g;
  });
  setTimeout(function(){busy=false;},0);
}
if(tabs&&window.MutationObserver)new MutationObserver(function(){if(!busy)setTimeout(groups,0);}).observe(tabs,{childList:true});
setTimeout(groups,50);

/* ---------- mode d'emploi guidé ---------- */
var KEY='atlas-mode-emploi-vu';
function seen(){try{return localStorage.getItem(KEY)==='1';}catch(e){return true;}}
function mark(){try{localStorage.setItem(KEY,'1');}catch(e){}}
function steps(){
  var v=api.vol(),t=v?v.title:'';
  return [
    ['#homeBtn','Le volet','Tu es dans le volet « '+t+' ». Un volet, c’est un grand thème. Touche ici pour revenir au sommaire et changer de volet.'],
    ['#chipwrap','Le chapitre','Chaque volet se découpe en chapitres. Les flèches passent au chapitre voisin ; le titre ouvre la liste de tous les chapitres.'],
    ['.stage','La carte','Chaque chapitre est une carte animée. On peut zoomer avec les boutons + et −, ou au doigt.'],
    ['.stick','Les étapes','Le texte suit la carte, étape par étape. « Lecture » lance l’animation ; « Étape ▶ » avance d’un cran, pour prendre le temps d’expliquer.'],
    ['#frise','La frise','Chaque barre est un chapitre du volet, placé à son époque. Touche une barre pour aller au chapitre.'],
    ['.tools','Les outils','En classe : lecture facile ou à voix haute, jeux, enquête avec dossier à imprimer, projection plein écran. Pour préparer : la fiche du prof et les réglages.'],
    ['#helpBtn','Ce mode d’emploi','Il revient quand tu veux avec ce bouton.']
  ].filter(function(s){var e=document.querySelector(s[0]);return e&&e.offsetWidth>0&&e.offsetHeight>0;})
   .map(function(s){return [s[0],s[1],s[2].replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»')];});
}
var T=null;
function stopTour(){
  if(!T)return;var t=T;T=null;mark();
  document.removeEventListener('keydown',t.key,true);window.removeEventListener('resize',t.pos);t.ov.remove();
  if(t.paused){var p=$('play');if(p&&/^Lecture/.test(p.textContent))p.click();}
}
function startTour(){
  if(T||document.body.classList.contains('pj'))return;
  var home=$('home');if(home&&!home.hidden)return;
  if(window.ATLAS_UI)window.ATLAS_UI.close();
  var S=steps();if(!S.length)return;
  var ov=el('div','tour'),hole=el('div','tour-hole'),box=el('div','tour-box');
  ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Mode d’emploi de l’atlas');
  var k=el('div','tour-k'),h=el('h3'),p=el('p'),row=el('div','tour-row');
  var bSkip=el('button','','Passer'),bPrev=el('button','','◀'),bNext=el('button','primary','Suivant ▶');
  [bSkip,bPrev,bNext].forEach(function(b){b.type='button';});bPrev.setAttribute('aria-label','Précédent');
  row.appendChild(bSkip);row.appendChild(bPrev);row.appendChild(bNext);
  box.appendChild(k);box.appendChild(h);box.appendChild(p);box.appendChild(row);
  ov.appendChild(hole);ov.appendChild(box);document.body.appendChild(ov);
  var play=$('play'),paused=false;if(play&&play.textContent==='Pause'){play.click();paused=true;}
  T={ov:ov,i:0,paused:paused};
  function pos(){
    if(!T)return;var s=S[T.i],e=document.querySelector(s[0]);if(!e)return;
    var r=e.getBoundingClientRect(),vw=innerWidth,vh=innerHeight,m=6;
    var R={l:Math.max(4,r.left-m),t:Math.max(4,r.top-m),r:Math.min(vw-4,r.right+m),b:Math.min(vh-4,r.bottom+m)};
    hole.style.left=R.l+'px';hole.style.top=R.t+'px';hole.style.width=(R.r-R.l)+'px';hole.style.height=(R.b-R.t)+'px';
    var W=box.offsetWidth,H=box.offsetHeight,g=14,x,y,cl=function(v,a,b){return Math.max(a,Math.min(b,v));};
    if(R.r+g+W<vw-8){x=R.r+g;y=cl(R.t,8,vh-H-8);}
    else if(R.l-g-W>8){x=R.l-g-W;y=cl(R.t,8,vh-H-8);}
    else if(R.b+g+H<vh-8){y=R.b+g;x=cl(R.l,8,vw-W-8);}
    else if(R.t-g-H>8){y=R.t-g-H;x=cl(R.l,8,vw-W-8);}
    else{x=cl(R.l+(R.r-R.l-W)/2,8,vw-W-8);y=cl(R.b-H-18,8,vh-H-8);}
    box.style.left=x+'px';box.style.top=y+'px';
  }
  function show(){
    var s=S[T.i],e=document.querySelector(s[0]);
    k.textContent=(T.i+1)+' sur '+S.length;h.textContent=s[1];p.textContent=s[2];
    bPrev.disabled=T.i===0;bNext.textContent=T.i===S.length-1?'J’ai compris':'Suivant ▶';
    var r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)e.scrollIntoView({block:'center'});
    requestAnimationFrame(pos);try{bNext.focus({preventScroll:true});}catch(x){}
  }
  function next(){if(T.i<S.length-1){T.i++;show();}else stopTour();}
  function prev(){if(T.i>0){T.i--;show();}}
  bNext.addEventListener('click',next);bPrev.addEventListener('click',prev);bSkip.addEventListener('click',stopTour);
  T.key=function(e){
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();stopTour();}
    else if(e.key==='ArrowRight'||e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();next();}
    else if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();prev();}
    else if(e.key==='Tab'){e.preventDefault();var f=[bSkip,bPrev,bNext].filter(function(b){return !b.disabled;}),j=f.indexOf(document.activeElement);f[(j+(e.shiftKey?f.length-1:1))%f.length].focus();}
  };
  T.pos=pos;document.addEventListener('keydown',T.key,true);window.addEventListener('resize',pos);
  show();
}
var hb=$('helpBtn');if(hb)hb.addEventListener('click',function(){startTour();});
/* première ouverture : le mode d'emploi se lance quand on quitte le sommaire (pas dans les tests automatiques) */
function auto(){if(!seen()&&!navigator.webdriver)setTimeout(startTour,900);}
var home=$('home');
if(home&&window.MutationObserver){var was=!home.hidden;new MutationObserver(function(){if(was&&home.hidden)auto();was=!home.hidden;}).observe(home,{attributes:true,attributeFilter:['hidden']});}
setTimeout(function(){if(!home||home.hidden)auto();},1500);
window.__tour=startTour;window.__tourStop=stopTour;
})();
