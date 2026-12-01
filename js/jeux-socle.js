/* Atlas historique du Pacifique — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Jeux de l'atlas — socle commun : écran « Jeux » (choix du jeu, seul ou en équipes, longueur), tableau des scores,
   tours des équipes, minuteur, fin de partie. Les jeux s'inscrivent avec JEUX.reg({...}) (jeux-carte.js, jeux-temps.js).
   Pensé pour le TBI (gros boutons, tout au doigt) comme pour un élève seul. */
(function(){
'use strict';
var A=window.ATLAS;if(!A||!A.api)return;
var api=A.api;
var css=[
'.jx-ov{position:fixed;inset:0;z-index:10000;background:var(--paper);color:var(--ink);font-family:var(--font-body);display:flex;flex-direction:column;overflow:hidden}',
'.jx-top{display:flex;align-items:center;gap:14px;padding:12px clamp(14px,2.4vw,36px);border-bottom:2px solid var(--ink);background:var(--sheet)}',
'.jx-top h2{margin:0;font:700 clamp(22px,2vw,32px)/1.1 var(--font-display);flex:1;min-width:0}',
'.jx-top h2 small{display:block;font:500 15px var(--font-body);color:var(--muted);margin-top:3px}',
'.jx-ov button,.jx-layer button{font:inherit;cursor:pointer;border-radius:8px;border:2px solid var(--ink);background:var(--sheet);color:var(--ink);padding:8px 16px;min-height:46px}',
'.jx-ov button.pri,.jx-layer button.pri{background:var(--magenta);border-color:var(--magenta);color:var(--on-accent);font-weight:700}',
'.jx-ov button:disabled,.jx-layer button:disabled{opacity:1;color:var(--ink);cursor:default}',
'.jx-ov button:focus-visible,.jx-layer button:focus-visible{outline:3px solid var(--magenta);outline-offset:2px}',
'.jx-body{flex:1;overflow:auto;padding:clamp(14px,2.4vw,36px)}',
'.jx-set{display:flex;flex-wrap:wrap;gap:12px 34px;align-items:center;margin:0 0 22px}',
'.jx-seg{display:inline-flex;align-items:center;gap:0}.jx-seg>span{font-weight:700;margin-right:12px}',
'.jx-seg button{border-radius:0;margin-left:-2px;min-width:64px}.jx-seg button:first-of-type{border-radius:8px 0 0 8px}.jx-seg button:last-of-type{border-radius:0 8px 8px 0}',
'.jx-seg button[aria-pressed=true]{background:var(--ink);color:var(--sheet)}',
'.jx-grp{font:700 21px var(--font-display);margin:26px 0 12px;padding-bottom:6px;border-bottom:1px solid var(--rule)}',
'.jx-grp small{font:400 15px var(--font-body);color:var(--muted);margin-left:10px}',
'.jx-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}',
'.jx-card{display:grid!important;grid-template-columns:64px 1fr;gap:4px 14px;text-align:left;padding:14px!important;border-radius:0!important;border:2px solid var(--ink)!important;background:var(--sheet)!important;align-items:start}',
'.jx-card:hover{background:var(--shoal)!important}.jx-card svg{grid-row:span 2;width:64px;height:64px;stroke:var(--ink);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.jx-card b{font:700 19px var(--font-display)}.jx-card small{font-size:15px;color:var(--muted);line-height:1.35}',
'.jx-card .who{grid-column:2;font-size:13px;color:var(--magenta);font-weight:700}',
'.jx-quick .tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}',
'.jx-board{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
'.jx-team{display:flex;align-items:center;gap:8px;padding:5px 12px 5px 6px;border:2px solid var(--rule);background:var(--sheet);font-weight:700;font-size:17px;transition:transform .15s}',
'.jx-team i{width:22px;height:22px;border-radius:50%;background:var(--c);display:block}',
'.jx-team b{font:700 24px var(--font-display);min-width:1.4em;text-align:right}',
'.jx-team.on{border-color:var(--c);box-shadow:0 0 0 3px var(--c);transform:scale(1.06)}',
'.jx-team.bump b{animation:jxBump .5s}@keyframes jxBump{40%{transform:scale(1.6);color:var(--c)}}',
'.jx-turn{font-size:15px;color:var(--muted);margin-left:6px}',
'.jx-time{font:700 22px var(--font-display);min-width:3.2em;text-align:center;padding:4px 10px;border:2px solid var(--ink);background:var(--sheet)}',
'.jx-time.low{background:var(--ko);color:#fff;border-color:var(--ko)}',
'.jx-fin{max-width:720px;margin:4vh auto;text-align:center}',
'.jx-fin h3{font:700 clamp(30px,3.4vw,52px)/1.15 var(--font-display);margin:0 0 8px}',
'.jx-fin ol{list-style:none;padding:0;margin:22px 0;display:grid;gap:8px}',
'.jx-fin li{display:flex;align-items:center;gap:14px;padding:10px 16px;border:2px solid var(--rule);font-size:21px;background:var(--sheet)}',
'.jx-fin li i{width:28px;height:28px;border-radius:50%;background:var(--c)}.jx-fin li b{margin-left:auto;font:700 28px var(--font-display)}',
'.jx-fin li:first-child{border-color:var(--c);box-shadow:0 0 0 3px var(--c)}',
'.jx-fin .row{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:20px}',
'body.jeu{overflow:hidden}',
'body.jeu .app{position:fixed;inset:0;z-index:40;display:flex;max-width:none;width:100vw;height:100vh;padding:0;margin:0;background:var(--paper)}',
'body.jeu .colR,body.jeu .frise,body.jeu .drawer,body.jeu .home,body.jeu .zoom,body.jeu .photos{display:none!important}',
'body.jeu .colL{display:flex;flex:1 1 auto;min-width:0;min-height:0;padding:0}',
'body.jeu .stage{flex:1 1 auto;width:auto;min-height:0;aspect-ratio:auto;margin:0;border:0}',
'.jx-layer{position:absolute;inset:0;z-index:8;touch-action:none;font-family:var(--font-body);color:var(--ink)}',
'.jx-hud{position:absolute;left:10px;right:10px;top:10px;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;padding:8px 12px;background:var(--sheet);border:2px solid var(--ink)}',
'.jx-hud .jx-q{flex:1 1 320px;font:700 clamp(19px,1.7vw,28px)/1.25 var(--font-display);min-width:0}',
'.jx-hud .jx-q small{display:block;font:500 15px var(--font-body);color:var(--muted)}',
'.jx-msg{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);max-width:92%;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:center;padding:10px 18px;background:var(--sheet);border:2px solid var(--ink);font-size:clamp(17px,1.4vw,23px);text-align:center}',
'.jx-msg:empty{display:none}.jx-msg .ok{color:var(--ok);font-weight:700}.jx-msg .ko{color:var(--ko);font-weight:700}',
'@media (max-width:700px){.jx-seg{flex-wrap:wrap;width:100%}.jx-seg>span{width:100%;margin:0 0 6px}.jx-seg button{flex:1 1 0;min-width:0;padding:8px 4px}.jx-hud .jx-q{flex-basis:100%}.jx-card{grid-template-columns:44px 1fr}.jx-card svg{width:44px;height:44px}.jx-team{font-size:14px}.jx-team b{font-size:19px}}'
].join('\n');
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function btn(txt,cls,fn){var b=el('button',cls,txt);b.type='button';if(fn)b.addEventListener('click',fn);return b;}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function fr(n){return Math.round(n).toLocaleString('fr-FR');}
function host(){return document.fullscreenElement||document.body;}
var TEAMS=[['Requins','#1d5fa6'],['Roussettes','#c0571b'],['Tortues','#2b8a6e'],['Cagous','#6d4aa8']];
var LEN={courte:0.6,normale:1,longue:1.6};
var conf={who:0,len:'normale',scope:'volet'};
try{var sv=JSON.parse(localStorage.getItem('atlas-jeux')||'null');if(sv)Object.keys(conf).forEach(function(k){if(sv[k]!=null)conf[k]=sv[k];});}catch(e){}
function save(){try{localStorage.setItem('atlas-jeux',JSON.stringify(conf));}catch(e){}}

/* ---------- sons très courts (bonne / mauvaise réponse), sans fichier ---------- */
var AC=null;
function son(ok){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime;(ok?[523,784]:[220,165]).forEach(function(f,i){var o=AC.createOscillator(),g=AC.createGain();o.type=ok?'triangle':'square';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t+i*0.12);g.gain.exponentialRampToValueAtTime(ok?0.18:0.08,t+i*0.12+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.12+0.22);o.connect(g);g.connect(AC.destination);o.start(t+i*0.12);o.stop(t+i*0.12+0.25);});}catch(e){}}

/* ---------- partie en cours ---------- */
var GAMES=[],cur=null,cleanup=[];
function stop(){var c=cleanup;cleanup=[];c.forEach(function(f){try{f();}catch(e){}});cur=null;}
function onStop(f){cleanup.push(f);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&(cur||scr)){e.stopPropagation();if(cur)stop();else closeScreen();}},true);

function mkTeams(n){return TEAMS.slice(0,n).map(function(t){return {nom:t[0],col:t[1],score:0};});}
/* questions à choix multiples du chapitre ou du volet : {q, a (bonne réponse), w (deux mauvaises), ci} */
function qcm(ctx,all){var idx=(ctx&&ctx.scope==='chapitre'&&!all)?[api.ci()]:api.chs().map(function(c,i){return i;}),o=[];
  idx.forEach(function(ci){var c=api.chs()[ci];(c.q||[]).forEach(function(q,k){var w=(c.qcm&&c.qcm[k])||[];if(w.length>=2)o.push({q:q[0],a:q[1],w:w.slice(0,2),ci:ci});});});
  if(o.length<4&&ctx&&ctx.scope==='chapitre'&&!all)return qcm(ctx,true);return o;}
function newCtx(g){
  var n=conf.who,teams=n?mkTeams(n):[{nom:'Toi',col:'#b0206f',score:0}];
  var ctx={game:g,mode:n?'equipes':'solo',teams:teams,ti:0,turn:0,len:LEN[conf.len]||1,scope:conf.scope,boards:[],streak:0,best:0};
  /* nombre de tours : en équipes, « manches » × équipes ; seul, une série */
  ctx.rounds=function(solo,perTeam){var k=ctx.teams.length;return ctx.mode==='equipes'?Math.max(1,Math.round(perTeam*ctx.len))*k:Math.max(3,Math.round(solo*ctx.len));};
  ctx.team=function(){return ctx.teams[ctx.ti];};
  ctx.add=function(p){var t=ctx.team();t.score+=p;if(p>0){ctx.streak++;ctx.best=Math.max(ctx.best,ctx.streak);}else ctx.streak=0;refresh(ctx,p>0);};
  ctx.next=function(){ctx.turn++;if(ctx.mode==='equipes')ctx.ti=(ctx.ti+1)%ctx.teams.length;refresh(ctx);};
  ctx.refresh=function(){refresh(ctx);};
  ctx.who=function(){return ctx.mode==='equipes'?'Au tour des '+ctx.team().nom:'';};
  return ctx;
}
function board(ctx,parent){
  var b=el('div','jx-board');ctx.boards.push(b);parent.appendChild(b);refresh(ctx);return b;
}
function refresh(ctx,bump){
  ctx.boards.forEach(function(b){
    b.innerHTML='';
    ctx.teams.forEach(function(t,i){var d=el('div','jx-team'+(ctx.mode==='equipes'&&i===ctx.ti?' on':'')+(bump&&i===ctx.ti?' bump':''));d.style.setProperty('--c',t.col);
      d.appendChild(el('i'));d.appendChild(el('span','',ctx.mode==='solo'?'Score':t.nom));d.appendChild(el('b','',fr(t.score)));b.appendChild(d);});
    if(ctx.total)b.appendChild(el('span','jx-turn',(ctx.mode==='equipes'?'Manche '+(Math.floor(ctx.turn/ctx.teams.length)+1)+' sur '+Math.ceil(ctx.total/ctx.teams.length):'Question '+Math.min(ctx.turn+1,ctx.total)+' sur '+ctx.total)));
  });
}
/* minuteur : affiche les secondes dans « into », appelle done à zéro */
function timer(sec,into,done,before){
  var t=el('span','jx-time'),end=Date.now()+sec*1000,id;if(before)into.insertBefore(t,before);else into.appendChild(t);
  function tick(){var s=Math.max(0,Math.ceil((end-Date.now())/1000));t.textContent=s+' s';t.classList.toggle('low',s<=5);if(s<=0){clearInterval(id);done();}}
  id=setInterval(tick,250);tick();onStop(function(){clearInterval(id);});
  return {stop:function(){clearInterval(id);},el:t,left:function(){return Math.max(0,(end-Date.now())/1000);}};
}

/* ---------- page plein écran pour les jeux sans carte ---------- */
function page(ctx,title){
  var ov=el('div','jx-ov'),top=el('div','jx-top'),h=el('h2','',title),body=el('div','jx-body');
  ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',title);
  h.appendChild(el('small','',api.vol().title));top.appendChild(h);board(ctx,top);top.appendChild(btn('Quitter le jeu','',stop));
  ov.appendChild(top);ov.appendChild(body);host().appendChild(ov);onStop(function(){ov.remove();});
  return body;
}
/* ---------- calque sur la carte, carte en plein écran ---------- */
function carte(ctx,cb){
  document.body.classList.add('jeu');api.bare(true);api.hideLabels(true);
  var layer=el('div','jx-layer'),hud=el('div','jx-hud'),q=el('div','jx-q'),msg=el('div','jx-msg');
  hud.appendChild(q);board(ctx,hud);var x=btn('Quitter','',stop);hud.appendChild(x);
  layer.appendChild(hud);layer.appendChild(msg);
  var V0=api.vol();
  onStop(function(){layer.remove();document.body.classList.remove('jeu');api.bare(false);api.release();});
  /* la carte change de taille : on attend qu'elle soit redessinée avant de placer quoi que ce soit */
  setTimeout(function(){if(!cur)return;api.canvas().parentNode.appendChild(layer);
    var w=setInterval(function(){if(api.vol()!==V0)stop();},500);onStop(function(){clearInterval(w);});
    cb({layer:layer,hud:hud,q:q,msg:msg,quit:x});},120);
}
/* ---------- fin de partie ---------- */
function fin(ctx,extra){
  var keep=cur;stop();cur=keep;ctx.total=0;ctx.boards=[];
  var g=ctx.game,body=page(ctx,g.nom),box=el('div','jx-fin');body.appendChild(box);
  if(ctx.mode==='solo'){
    var k='atlas-jeux-rec-'+g.id+'-'+api.vol().id,rec=0;try{rec=+localStorage.getItem(k)||0;}catch(e){}
    var s=ctx.teams[0].score;box.appendChild(el('h3','',fr(s)+' point'+(s>1?'s':'')));
    box.appendChild(el('p','',s>rec?(rec?'Nouveau record ! L’ancien était '+fr(rec)+'.':'C’est ton premier record sur ce volet.'):'Ton record sur ce volet : '+fr(rec)+'.'));
    if(s>rec)try{localStorage.setItem(k,s);}catch(e){}
  }else{
    var r=ctx.teams.slice().sort(function(a,b){return b.score-a.score;}),tie=r[1]&&r[1].score===r[0].score;
    box.appendChild(el('h3','',tie?'Égalité !':'Les '+r[0].nom+' gagnent !'));
    var ol=el('ol');r.forEach(function(t){var li=el('li');li.style.setProperty('--c',t.col);li.appendChild(el('i'));li.appendChild(el('span','',t.nom));li.appendChild(el('b','',fr(t.score)));ol.appendChild(li);});box.appendChild(ol);
  }
  if(extra)box.appendChild(el('p','',extra));
  var row=el('div','row');
  row.appendChild(btn('Rejouer','pri',function(){stop();launch(g);}));
  row.appendChild(btn('Choisir un autre jeu','',function(){stop();openScreen();}));
  row.appendChild(btn('Fermer','',stop));box.appendChild(row);son(true);
}
function launch(g){stop();closeScreen();cur=newCtx(g);var r=g.start(cur);if(r===false)stop();}

/* ---------- écran « Jeux » ---------- */
var scr=null,ICON={};
function seg(label,opts,val,set){
  var s=el('div','jx-seg');s.appendChild(el('span','',label));
  opts.forEach(function(o){var b=btn(o[1],'',function(){set(o[0]);save();[].forEach.call(s.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});});b.setAttribute('aria-pressed',o[0]===val?'true':'false');s.appendChild(b);});
  return s;
}
function openScreen(){
  if(scr||!api.vol())return;stop();
  var V=api.vol(),ov=el('div','jx-ov'),top=el('div','jx-top'),h=el('h2','','Jeux'),body=el('div','jx-body');
  ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Jeux');
  h.appendChild(el('small','',V.title+' · chapitre affiché : '+(api.chs()[api.ci()].short||'')));top.appendChild(h);top.appendChild(btn('Fermer','',closeScreen));
  var set=el('div','jx-set');
  set.appendChild(seg('Qui joue ?',[[0,'Un élève'],[2,'2 équipes'],[3,'3 équipes'],[4,'4 équipes']],conf.who,function(v){conf.who=v;}));
  set.appendChild(seg('Sur quoi ?',[['chapitre','Ce chapitre'],['volet','Tout le volet']],conf.scope,function(v){conf.scope=v;}));
  set.appendChild(seg('Durée',[['courte','Courte'],['normale','Normale'],['longue','Longue']],conf.len,function(v){conf.len=v;}));
  body.appendChild(set);
  [['carte','Sur la carte','on touche, on trace, on conquiert'],['temps','Le temps et les connaissances','frise, dates, indices']].forEach(function(gr){
    var list=GAMES.filter(function(g){return g.groupe===gr[0];});if(!list.length)return;
    var hh=el('h3','jx-grp',gr[1]);hh.appendChild(el('small','',gr[2]));body.appendChild(hh);
    var grid=el('div','jx-cards');
    list.forEach(function(g){var c=btn('','jx-card',function(){launch(g);});c.innerHTML=(g.icone||'')+'<b></b><small></small><span class="who"></span>';
      c.querySelector('b').textContent=g.nom;c.querySelector('small').textContent=g.desc;c.querySelector('.who').textContent=g.who||'';c.setAttribute('data-jeu',g.id);grid.appendChild(c);});
    body.appendChild(grid);
  });
  /* exercices rapides d'avant (activites.js, entoure.js) : on reprend les tuiles du tiroir */
  var tiles=document.querySelector('.drawer [data-sec="act"] .tiles')||(ICON.tiles);
  if(tiles){ICON.tiles=tiles;var q=el('div','jx-quick');var hq=el('h3','jx-grp','Exercices rapides');hq.appendChild(el('small','','sur le chapitre affiché, sans score'));q.appendChild(hq);q.appendChild(tiles);body.appendChild(q);
    if(!tiles.__jx){tiles.__jx=1;tiles.addEventListener('click',function(e){if(e.target.closest('button'))closeScreen();},true);}}
  ov.appendChild(top);ov.appendChild(body);host().appendChild(ov);scr=ov;
  var f=ov.querySelector('.jx-card');if(f)f.focus();
}
function closeScreen(){if(!scr)return;scr.remove();scr=null;}

window.JEUX={teams:mkTeams,qcm:qcm,reg:function(g){GAMES.push(g);},open:openScreen,stop:stop,onStop:onStop,page:page,carte:carte,fin:fin,timer:timer,son:son,board:board,
  el:el,btn:btn,shuffle:shuffle,fr:fr,cur:function(){return cur;},games:function(){return GAMES;},launch:function(id){var g=GAMES.filter(function(x){return x.id===id;})[0];if(g)launch(g);return !!cur;}};
function hook(){[].forEach.call(document.querySelectorAll('[data-jeux]'),function(b){b.addEventListener('click',openScreen);});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else hook();
})();
