/* Atlas historique du Pacifique · Atlas d’histoire — Collège — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Jeux (01/12/2026) — socle commun : écran « Jeux » (bouton Jeux de la barre d'outils), réglages (seul ou 2 à 4 équipes, chapitre ou volet,
   nombre de manches), tableau des scores, minuteur, questions à choix, écran de fin. Les jeux s'inscrivent avec JEUX.add({...}) :
   jeux-carte.js (Géo-défi, Trace la route, Lieu mystère, Conquête), jeux-temps.js (Chrono-défi, Avant ou après ?, Qui suis-je ?, La grande traversée).
   Les anciennes activités (activites.js, entoure.js) restent proposées en bas de l'écran, sous « Exercices du chapitre ». */
(function(){
'use strict';
var A=window.ATLAS;if(!A||!A.api)return;
var api=A.api,IMG=window.IMG||{};
var css=[
'.jx-ov{position:fixed;inset:0;z-index:10000;background:var(--paper);color:var(--ink);overflow-y:auto;font-family:var(--font-body)}',
'.jx-in{max-width:1280px;margin:0 auto;padding:clamp(12px,2.4vh,26px) clamp(14px,3vw,40px) 30px}',
'.jx-h{display:flex;align-items:center;gap:14px;flex-wrap:wrap;border-bottom:2px solid var(--ink);padding-bottom:10px}',
'.jx-h h2{margin:0;flex:1;min-width:0;font:800 clamp(24px,3vw,36px)/1.1 var(--font-display)}.jx-h h2 small{display:block;font:500 15px/1.3 var(--font-body);color:var(--muted);margin-top:3px}',
'.jx-ov button,.jx-layer button{font:600 17px/1.2 var(--font-body);min-height:44px;padding:8px 16px;border:2px solid var(--ink);border-radius:999px;background:var(--sheet);color:var(--ink);cursor:pointer}',
'.jx-ov button:disabled{opacity:.45;cursor:default}',
'.jx-ov button.on,.jx-ov .primary,.jx-layer .primary{background:var(--magenta);border-color:var(--magenta);color:#fff}',
'.jx-set{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:8px 14px;align-items:center;margin:14px 0 6px}',
'.jx-set>span{font:600 15px var(--font-body);color:var(--muted)}.jx-set>div{display:flex;flex-wrap:wrap;gap:8px}',
'.jx-sec{margin:20px 0 8px;font:italic 600 19px/1.2 var(--font-display);color:var(--magenta);border-bottom:1px solid var(--rule);padding-bottom:4px}',
'.jx-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}',
'.jx-ov .jx-card{display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;border-radius:0;padding:14px 16px;min-height:120px;background:var(--sheet);box-shadow:4px 4px 0 color-mix(in srgb,var(--ink) 15%,transparent)}',
'.jx-card b{font:700 21px/1.15 var(--font-display)}.jx-card span{font:400 15px/1.4 var(--font-body)}',
'.jx-card i{margin-top:auto;font:600 13px/1.2 var(--font-body);font-style:normal;color:var(--muted)}',
'.jx-ov .jx-card:not(:disabled):hover{background:var(--shoal)}',
'.jx-card .why{color:var(--ko)}',
'.jx-board{display:flex;flex-wrap:wrap;gap:8px}',
'.jx-team{display:flex;align-items:center;gap:8px;padding:4px 6px 4px 12px;border:2px solid var(--tc);border-radius:999px;background:var(--sheet);font:600 16px var(--font-body)}',
'.jx-team b{min-width:34px;padding:2px 8px;border-radius:999px;background:var(--tc);color:#fff;text-align:center;font:700 18px/1.3 var(--font-body)}',
'.jx-team.on{box-shadow:0 0 0 4px color-mix(in srgb,var(--tc) 40%,transparent);transform:scale(1.06)}',
'.jx-team.on::before{content:"▶";color:var(--tc)}',
'.jx-round{font:600 15px var(--font-body);color:var(--muted)}',
'.jx-clock{font:700 20px var(--font-body);font-variant-numeric:tabular-nums;min-width:52px;text-align:center}.jx-clock.low{color:var(--ko)}',
'.jx-turn{margin:14px 0 4px;font:700 clamp(20px,2.4vw,28px)/1.2 var(--font-display)}',
'.jx-q{font:600 clamp(20px,2.3vw,30px)/1.35 var(--font-body);margin:10px 0 14px}',
'.jx-ans{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}',
'.jx-ov .jx-ans button,.jx-layer .jx-ans button{border-radius:10px;text-align:left;font:500 clamp(17px,1.8vw,22px)/1.3 var(--font-body);min-height:62px}',
'.jx-ans button.ok{background:var(--ok-bg)!important;border-color:var(--ok)!important;color:var(--ink)!important}',
'.jx-ans button.ko{background:var(--ko-bg)!important;border-color:var(--ko)!important;color:var(--ink)!important}',
'.jx-msg{min-height:30px;margin:10px 0;font:600 20px var(--font-body)}.jx-msg.ok{color:var(--ok)}.jx-msg.ko{color:var(--ko)}',
'.jx-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;align-items:center}',
'.jx-podium{display:flex;flex-direction:column;gap:10px;margin:22px 0;max-width:640px}',
'.jx-podium div{display:flex;align-items:center;gap:14px;padding:12px 16px;border:2px solid var(--tc);background:var(--sheet);font:700 22px var(--font-display)}',
'.jx-podium div span{flex:1}.jx-podium div b{font:800 30px var(--font-body);color:var(--tc)}',
'.jx-podium div:first-child{border-width:4px;font-size:28px}',
'.jx-layer{position:absolute;inset:0;z-index:6;pointer-events:none;font-family:var(--font-body)}',
'.jx-layer>*{pointer-events:auto}',
'.jx-hit{position:absolute;inset:0;touch-action:none;cursor:crosshair}',
'.jx-bar{position:absolute;left:8px;right:8px;top:8px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:8px 12px;background:var(--sheet);border:2px solid var(--ink)}',
'.jx-bar>b{font:700 18px var(--font-display)}.jx-bar .sp,.jx-h .sp{flex:1}',
'.jx-tray{position:absolute;left:8px;right:8px;bottom:8px;padding:10px 14px;background:var(--sheet);border:2px solid var(--ink);max-height:48%;overflow:auto}',
'.jx-tray:empty{display:none}.jx-tray .jx-q{margin:2px 0 8px;font-size:clamp(18px,2vw,26px)}.jx-tray .jx-msg{margin:6px 0 0}',
'.jx-flash{animation:jxPop .5s ease-out}@keyframes jxPop{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}',
'@media (prefers-reduced-motion:reduce){.jx-flash{animation:none}.jx-team.on{transform:none}}',
'@media (max-width:640px){.jx-set{grid-template-columns:1fr}.jx-ov button,.jx-layer button{font-size:15px}}'
].join('\n');
var stl=document.createElement('style');stl.textContent=css;document.head.appendChild(stl);

/* ---------- outils ---------- */
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function btn(x,c,f){var b=el('button',c,x);b.type='button';if(f)b.addEventListener('click',f);return b;}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function km(a,b){return d3.geoDistance(a,b)*6371;}
function nb(n){return Math.round(n).toLocaleString('fr-FR');}
function fy(y){y=Math.round(y);var a=-y;
  if(a>=1e6)return 'il y a '+String(Math.round(a/1e5)/10).replace('.',',')+' millions d’années';
  if(a>=10000)return 'il y a '+nb(a)+' ans';if(y<0)return nb(a)+' av. J.-C.';return String(y);}
function say(t){try{var S=window.speechSynthesis;if(!S||!window.SpeechSynthesisUtterance)return;S.cancel();var u=new SpeechSynthesisUtterance(String(t).replace(/av\. J\.-C\./g,'avant Jésus-Christ'));u.lang='fr-FR';u.rate=0.95;S.speak(u);}catch(e){}}
function host(){return document.fullscreenElement||document.body;}
function photo(c){var ps=(c.photos||[]).filter(function(p){return p&&IMG[p.id];});return ps.length?(IMG[ps[0].id].u||IMG[ps[0].id].f):null;}

/* ---------- données ---------- */
function scopeChs(s){var C=api.chs();return s==='ch'?[C[api.ci()]]:C;}
function places(s){var seen={},o=[];scopeChs(s).forEach(function(c){(c.labels||[]).forEach(function(l){
  if(!l.text||l.nomark||seen[l.text]||l.text.length>42||!isFinite(l.lon))return;seen[l.text]=1;o.push({t:l.text,lon:l.lon,lat:l.lat,c:c,ic:l.ic});});});return o;}
function quests(s){var o=[],mots=[];scopeChs(s).forEach(function(c){
  (c.q||[]).forEach(function(q,k){var w=c.qcm&&c.qcm[k];if(w&&w.length>=2)o.push({q:q[0],a:q[1],w:w.slice(0,2)});});
  (c.mots||[]).forEach(function(m){mots.push(m);});});
  if(mots.length>=3)mots.forEach(function(m){var w=shuffle(mots.filter(function(x){return x[0]!==m[0];})).slice(0,2).map(function(x){return x[0];});o.push({q:'Quel mot veut dire : « '+m[1].replace(/\.$/,'')+' » ?',a:m[0],w:w});});
  return shuffle(o);}
/* image d'un événement : l'image de l'atlas dont la légende partage un nom propre ou un mot rare avec le titre */
var IDX=null;function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
var VIDE={depart:1,chute:1,arrivee:1,premier:1,premiers:1,premiere:1,premieres:1,debut:1,retour:1,grande:1,grands:1,nouveau:1,nouvelle:1,fondation:1,naissance:1};
function toks(s){return (norm(s).match(/[a-z]{5,}/g)||[]).filter(function(w){return !VIDE[w];});}
/* une légende datée d'une autre époque que l'événement ne convient pas (« conférence de Berlin, 1884 » pour la chute du Mur) */
function sameAge(c,y){var ys=(String(c).match(/\b(1[0-9]{3}|20[0-9]{2})\b/g)||[]).map(Number);if(!ys.length)return true;if(y<1000)return false;return ys.some(function(x){return Math.abs(x-y)<=60;});}
function imgFor(e){
  if(!IDX){IDX={df:{},im:[]};Object.keys(IMG).forEach(function(k){var t={};toks(k+' '+(IMG[k].c||'')).forEach(function(w){t[w]=1;});IDX.im.push({k:k,t:t});Object.keys(t).forEach(function(w){IDX.df[w]=(IDX.df[w]||0)+1;});});}
  var T=toks(e.t).filter(function(w){return (IDX.df[w]||0)<=10;}),X=toks(e.x||'').filter(function(w){return (IDX.df[w]||0)<=6;}),best=null,bs=1.9;
  IDX.im.forEach(function(m){var s=0;T.forEach(function(w){if(m.t[w])s+=2;});X.forEach(function(w){if(m.t[w])s+=0.5;});if(s>bs&&sameAge(IMG[m.k].c||'',e.y)){bs=s;best=m.k;}});
  return best?(IMG[best].u||IMG[best].f):null;}
var CODE={monde:'m',pacifique:'p',decouvertes:'d',caledonie:'c'};
function events(){
  var V=api.vol(),S=window.SIMUL,o=[],seen={};
  if(S&&S.data&&CODE[V.id])S.data.forEach(function(e){if(e.v===CODE[V.id])o.push({t:e.t,x:e.x,y:e.y0,lon:e.lon,lat:e.lat,c:V.chapters[e.ci]});});
  if(o.length<8){(window.ATLAS_COLLEGE?api.vols():[V]).forEach(function(v){v.chapters.forEach(function(c){if(c.when&&c.when[0]!=null)o.push({t:c.short,x:c.dates||'',y:c.when[0],img:photo(c)});});});}
  o=o.filter(function(e){var k=e.y;if(seen[k])return false;seen[k]=1;return true;});
  o.forEach(function(e){if(!e.img)e.img=imgFor(e)||(e.c?photo(e.c):null);});
  return o;}
var data={places:places,quests:quests,events:events,chs:scopeChs,photo:photo};

/* ---------- réglages et équipes ---------- */
var TEAMS=[['Les Requins','#1f6fb2'],['Les Tortues','#2a9d5c'],['Les Cagous','#d1495b'],['Les Roussettes','#b7791f']];
var S={who:1,scope:'ch',n:10};try{var sv=JSON.parse(localStorage.getItem('atlas-jeux')||'null');if(sv)S=Object.assign(S,sv);}catch(e){}
function saveS(){try{localStorage.setItem('atlas-jeux',JSON.stringify(S));}catch(e){}}
var G=[],cur=null;
function add(g){G.push(g);}

/* ---------- partie ---------- */
function stop(){if(cur){var c=cur;cur=null;c.clean.forEach(function(f){try{f();}catch(e){}});try{window.speechSynthesis.cancel();}catch(e){}}}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&cur){e.preventDefault();e.stopPropagation();stop();}},true);
function play(g,opts){
  stop();var who=g.teams===2?Math.max(2,S.who):g.coop?1:S.who;
  var sc=g.scopes.indexOf(S.scope)>=0?S.scope:g.scopes[0];
  if(g.avail&&g.avail(sc))return false;   /* jeu impossible ici (pas de lieux, de trajets ou de questions) : on ne lance rien */
  var ctx={g:g,scope:sc,solo:who===1,k:0,n:g.rounds?g.rounds(S.n,who):S.n,clean:[],data:data,
    teams:(who===1?[[g.coop?'La classe':'Score','#183a52']]:TEAMS.slice(0,who)).map(function(t){return {n:t[0],c:t[1],s:0};})};
  ctx.turn=function(){return ctx.solo?0:ctx.k%ctx.teams.length;};
  ctx.team=function(){return ctx.teams[ctx.turn()];};
  ctx.add=function(p,ti){var t=ctx.teams[ti==null?ctx.turn():ti];t.s+=p;ctx.paint();if(t.el){var b=t.el.querySelector('b');b.classList.remove('jx-flash');void b.offsetWidth;b.classList.add('jx-flash');}};
  ctx.next=function(){ctx.clearTimer();ctx.k++;if(ctx.k>=ctx.n){end(ctx);return false;}ctx.paint();return true;};
  ctx.paint=function(){ctx.teams.forEach(function(t,i){if(!t.el)return;t.el.querySelector('b').textContent=nb(t.s);t.el.classList.toggle('on',!ctx.solo&&i===ctx.turn());});
    if(ctx.roundEl)ctx.roundEl.textContent=(g.roundName||'Manche')+' '+Math.min(ctx.k+1,ctx.n)+(g.coop?'':' sur '+ctx.n);};
  ctx.board=function(){var b=el('div','jx-board');ctx.teams.forEach(function(t){var c=el('div','jx-team');c.style.setProperty('--tc',t.c);c.appendChild(el('span','',t.n));c.appendChild(el('b','','0'));b.appendChild(c);t.el=c;});return b;};
  var tm=null;
  ctx.clearTimer=function(){if(tm){clearInterval(tm);tm=null;}if(ctx.clockEl)ctx.clockEl.textContent='';};
  ctx.timer=function(sec,fin){ctx.clearTimer();var end0=Date.now()+sec*1000;function tick(){var r=Math.max(0,Math.ceil((end0-Date.now())/1000));if(ctx.clockEl){ctx.clockEl.textContent=r+' s';ctx.clockEl.classList.toggle('low',r<=5);}if(r<=0){ctx.clearTimer();fin();}}tm=setInterval(tick,250);tick();};
  ctx.clean.push(ctx.clearTimer);
  ctx.turnText=function(){return ctx.solo?'':'À vous, '+ctx.team().n+' !';};
  cur=ctx;g.start(ctx);ctx.paint();
}
/* en-tête commun : titre du jeu, manche, minuteur, scores, fermer */
function head(ctx,box,cls){
  var h=el('div',cls);h.appendChild(el('b','',ctx.g.name));ctx.roundEl=el('span','jx-round');h.appendChild(ctx.roundEl);
  ctx.clockEl=el('span','jx-clock');h.appendChild(ctx.clockEl);h.appendChild(el('span','sp'));h.appendChild(ctx.board());
  var x=btn('✕','',stop);x.setAttribute('aria-label','Arrêter la partie');x.title='Arrêter la partie (Échap)';h.appendChild(x);box.appendChild(h);return h;}
/* jeu en plein écran (temps et savoirs) */
function panel(ctx){
  var ov=el('div','jx-ov'),inn=el('div','jx-in');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',ctx.g.name);
  var h=head(ctx,inn,'jx-h jx-bar0');h.querySelector('b').style.cssText='font:800 clamp(22px,2.6vw,32px)/1.1 var(--font-display);margin-right:6px';
  var body=el('div');inn.appendChild(body);ov.appendChild(inn);host().appendChild(ov);ctx.clean.push(function(){ov.remove();});return body;}
/* jeu sur la carte : barre en haut, tiroir en bas, zone de clic */
function onMap(ctx,o){
  o=o||{};var st=api.canvas().parentNode,L=el('div','jx-layer');
  if(o.hit){ctx.hit=el('div','jx-hit');L.appendChild(ctx.hit);}
  head(ctx,L,'jx-bar');ctx.tray=el('div','jx-tray');L.appendChild(ctx.tray);st.appendChild(L);ctx.layer=L;
  api.jeu(o.names?2:1);
  var cv=api.canvas(),ro=window.ResizeObserver?new ResizeObserver(function(){requestAnimationFrame(function(){if(ctx.place)ctx.place();});}):null;if(ro)ro.observe(cv);
  var V0=api.vol(),C0=api.ci(),w=setInterval(function(){if(api.vol()!==V0||api.ci()!==C0)stop();},400);
  ctx.clean.push(function(){clearInterval(w);if(ro)ro.disconnect();L.remove();api.release();});
  return L;}
/* question à choix : item {q,a,w[]} ; fin(bon) */
function ask(box,it,fin,o){
  o=o||{};box.innerHTML='';if(o.before)box.appendChild(o.before);
  if(it.q)box.appendChild(el('p','jx-q',it.q));
  var opts=shuffle([{t:it.a,ok:true}].concat(it.w.map(function(w){return {t:w};}))),ans=el('div','jx-ans'),msg=el('p','jx-msg'),bs=[];
  opts.forEach(function(op){var b=btn(op.t,'',function(){if(b.disabled)return;bs.forEach(function(x){x.disabled=true;});
    b.classList.add(op.ok?'ok':'ko');if(!op.ok)bs[opts.findIndex(function(x){return x.ok;})].classList.add('ok');
    msg.className='jx-msg '+(op.ok?'ok':'ko');msg.textContent=op.ok?(o.yes||'Bonne réponse !'):(o.no||'Non : la bonne réponse est en vert.');
    fin(!!op.ok,msg);});ans.appendChild(b);bs.push(b);});
  box.appendChild(ans);box.appendChild(msg);
  return {lock:function(){bs.forEach(function(x){x.disabled=true;});},bs:bs,msg:msg};}
function nextBtn(ctx,box,f){var last=ctx.k+1>=ctx.n,b=btn(last?'Voir les scores':ctx.g.coop?'Question suivante ▶':'Manche suivante ▶','primary',function(){b.remove();if(ctx.next())f();});(box.querySelector('.jx-row')||box.appendChild(el('div','jx-row'))).appendChild(b);try{b.focus({preventScroll:true});}catch(e){}return b;}
/* fin de partie */
function end(ctx){
  var g=ctx.g,teams=ctx.teams.slice().sort(function(a,b){return b.s-a.s;});
  ctx.clean.forEach(function(f){try{f();}catch(e){}});ctx.clean=[];
  var ov=el('div','jx-ov'),inn=el('div','jx-in');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Fin de la partie');
  inn.appendChild(el('div','jx-h')).appendChild(el('h2','',g.name+' : fin de la partie'));
  var msg;
  if(ctx.solo){msg=g.verdict?g.verdict(ctx):(nb(teams[0].s)+' point'+(teams[0].s>1?'s':''));inn.appendChild(el('p','jx-turn',msg));}
  else{var pod=el('div','jx-podium');teams.forEach(function(t,i){var d=el('div');d.style.setProperty('--tc',t.c);d.appendChild(el('span','',(i+1)+'. '+t.n));d.appendChild(el('b','',nb(t.s)));pod.appendChild(d);});inn.appendChild(pod);
    msg=teams[0].s===teams[1].s?'Égalité !':'Bravo, '+teams[0].n+' !';inn.appendChild(el('p','jx-turn',msg));}
  say(msg);
  var r=el('div','jx-row');r.appendChild(btn('↺ Rejouer','primary',function(){ov.remove();play(g);}));
  r.appendChild(btn('Choisir un autre jeu','',function(){ov.remove();open();}));r.appendChild(btn('Fermer','',function(){ov.remove();}));
  inn.appendChild(r);ov.appendChild(inn);host().appendChild(ov);cur={clean:[function(){ov.remove();}]};
}

/* ---------- écran « Jeux » ---------- */
var scr=null;
function close(){if(scr){scr.remove();scr=null;}}
function open(){
  close();stop();var V=api.vol(),ch=api.chs()[api.ci()];
  scr=el('div','jx-ov');scr.setAttribute('role','dialog');scr.setAttribute('aria-modal','true');scr.setAttribute('aria-label','Jeux');
  var inn=el('div','jx-in'),h=el('div','jx-h'),t=el('h2','','Jeux');t.appendChild(el('small','',V.title+' · chapitre '+(api.ci()+1)+' : '+ch.short));
  h.appendChild(t);h.appendChild(btn('✕ Fermer','',close));inn.appendChild(h);
  var set=el('div','jx-set');
  function seg(lab,list,key){set.appendChild(el('span','',lab));var d=el('div');list.forEach(function(it){var b=btn(it[1],S[key]===it[0]?'on':'',function(){S[key]=it[0];saveS();open();});b.setAttribute('aria-pressed',S[key]===it[0]?'true':'false');d.appendChild(b);});set.appendChild(d);}
  seg('Qui joue ?',[[1,'Seul'],[2,'2 équipes'],[3,'3 équipes'],[4,'4 équipes']],'who');
  seg('Sur quoi ?',[['ch','Ce chapitre'],['vol','Tout le volet']],'scope');
  seg('Manches',[[6,'6'],[10,'10'],[15,'15']],'n');
  inn.appendChild(set);
  [['carte','Sur la carte'],['savoir','Le temps et les savoirs']].forEach(function(cat){
    inn.appendChild(el('h3','jx-sec',cat[1]));var grid=el('div','jx-cards');
    G.filter(function(g){return g.cat===cat[0];}).forEach(function(g){
      var sc=g.scopes.indexOf(S.scope)>=0?S.scope:g.scopes[0],why=g.avail?g.avail(sc):null;
      var b=btn('','jx-card',function(){close();play(g);});b.appendChild(el('b','',g.name));b.appendChild(el('span','',g.rule));
      var tag=[g.teams===2?'2 équipes ou plus':g.coop?'toute la classe ensemble':'seul ou en équipes'];if(sc!==S.scope)tag.push(sc==='vol'?'sur tout le volet':'sur le chapitre');
      b.appendChild(el('i',why?'why':'',why||tag.join(' · ')));if(why)b.disabled=true;grid.appendChild(b);});
    inn.appendChild(grid);});
  var tiles=[].slice.call(document.querySelectorAll('[data-sec=act] .tile'));
  if(tiles.length){inn.appendChild(el('h3','jx-sec','Exercices du chapitre'));var g2=el('div','jx-cards');
    tiles.forEach(function(tl){var b=btn('','jx-card',function(){close();tl.click();});var tb=tl.querySelector('b'),ts=tl.querySelector('small');
      b.appendChild(el('b','',tb?tb.textContent:tl.textContent));if(ts)b.appendChild(el('span','',ts.textContent));b.style.minHeight='90px';g2.appendChild(b);});inn.appendChild(g2);}
  scr.appendChild(inn);host().appendChild(scr);
  scr.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();close();}});
  try{scr.querySelector('.jx-card:not(:disabled)').focus({preventScroll:true});}catch(e){}
}
var jb=document.getElementById('jeuxBtn');if(jb)jb.addEventListener('click',function(){if(window.ATLAS_UI)window.ATLAS_UI.close();open();});
window.JEUX={add:add,open:open,close:close,play:function(id){var g=G.filter(function(x){return x.id===id;})[0];if(g)play(g);return !!cur;},stop:stop,
  ui:{el:el,btn:btn,shuffle:shuffle,km:km,nb:nb,fy:fy,say:say,panel:panel,onMap:onMap,ask:ask,nextBtn:nextBtn},data:data,settings:S,cur:function(){return cur;}};
})();
