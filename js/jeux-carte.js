/* Atlas historique du Pacifique · Atlas d’histoire — Collège — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Jeux sur la carte (01/12/2026) : Géo-défi, Lieu mystère, Trace la route, Conquête. Socle : jeux.js. La carte passe en « carte de jeu »
   (api.jeu : ni tracés, ni zones, ni noms du chapitre) ; les repères du jeu sont dessinés dans un SVG posé sur la carte. */
(function(){
'use strict';
var J=window.JEUX,A=window.ATLAS;if(!J||!A||!A.api)return;
var api=A.api,U=J.ui,D=J.data,el=U.el,btn=U.btn,shuffle=U.shuffle,km=U.km,nb=U.nb;
var NS='http://www.w3.org/2000/svg';
var css=document.createElement('style');css.textContent=[
'.jx-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}',
'.jx-svg text{font:700 16px var(--font-body);paint-order:stroke;stroke:#fff;stroke-width:4px;fill:#11293a}',
'.jx-terr{position:absolute;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%!important;padding:0!important;min-height:0!important;font:800 19px/1 var(--font-body)!important;background:#fff!important;border:3px solid #11293a!important;box-shadow:0 2px 8px rgba(17,41,58,.35)}',
'.jx-terr.pris{color:#fff!important;border-color:#fff!important}',
'.jx-terr.choisi{outline:5px solid var(--magenta);outline-offset:2px}',
'.jx-terr:disabled{cursor:default}',
'.jx-tlab{position:absolute;transform:translateX(-50%);pointer-events:none!important;font:700 14px var(--font-body);white-space:nowrap;padding:1px 6px;background:rgba(255,255,255,.88);border-radius:4px}',
'.jx-compact .jx-tray .jx-ans{grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.jx-compact .jx-tray .jx-ans button{min-height:46px;font-size:18px;padding:6px 12px}.jx-compact .jx-tray .jx-q{font-size:20px;margin:6px 0}'
].join('\n');document.head.appendChild(css);

/* ---------- repères dessinés sur la carte (suivent les changements de taille) ---------- */
function marks(ctx){
  var svg=document.createElementNS(NS,'svg');svg.setAttribute('class','jx-svg');ctx.layer.insertBefore(svg,ctx.layer.firstChild.nextSibling||null);
  var items=[];
  function mk(tag,a){var e=document.createElementNS(NS,tag);Object.keys(a||{}).forEach(function(k){e.setAttribute(k,a[k]);});svg.appendChild(e);return e;}
  function draw(){items.forEach(function(it){
    if(it.k==='pt'){var q=api.pt(it.ll[0],it.ll[1]);it.e.style.display=q?'':'none';if(q){it.e.setAttribute('cx',q[0]);it.e.setAttribute('cy',q[1]);if(it.t){it.t.setAttribute('x',q[0]+it.r+6);it.t.setAttribute('y',q[1]+5);}}}
    else{var s=it.ll.map(function(p){return api.pt(p[0],p[1]);}).filter(Boolean).map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);});it.e.setAttribute('points',s.join(' '));}
  });}
  var o={
    pt:function(ll,r,fill,stroke,label){var e=mk('circle',{r:r,fill:fill,stroke:stroke||'#fff','stroke-width':3}),t=label?mk('text'):null;if(t)t.textContent=label;items.push({k:'pt',ll:ll,e:e,t:t,r:r});draw();return e;},
    line:function(lls,col,w,dash){var e=mk('polyline',{fill:'none',stroke:col,'stroke-width':w||4,'stroke-linecap':'round','stroke-linejoin':'round'});if(dash)e.setAttribute('stroke-dasharray',dash);items.push({k:'ln',ll:lls,e:e});draw();return e;},
    raw:function(){var e=mk('polyline',{fill:'none','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'});return e;},
    clear:function(){items=[];svg.innerHTML='';},draw:draw,svg:svg};
  return o;
}
/* cadrage : tous les points visibles entre la barre du haut et le tiroir du bas */
function frame(ctx,pts){
  api.showEnd(pts.length>1?pts:null);if(pts.length===1){var c=api.camNow();api.cam({lon:pts[0][0],lat:pts[0][1],z:c.z});}
  var cv=api.canvas();
  function ok(){var w=cv.clientWidth,h=cv.clientHeight,top=(ctx.layer.querySelector('.jx-bar').offsetHeight||50)+30,bot=h-Math.max(ctx.tray.offsetHeight,90)-24;
    return pts.every(function(p){var q=api.pt(p[0],p[1]);return q&&q[0]>30&&q[0]<w-70&&q[1]>top&&q[1]<bot;});}
  for(var k=0;k<14&&!ok();k++){var c2=api.camNow();api.cam({lon:c2.lon,lat:c2.lat,z:c2.z*0.9});}
}
function xy(e){var r=api.canvas().getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];}
function fair(n,P,teams){n=Math.min(n,P);if(teams>1&&n>=teams)n-=n%teams;return Math.max(1,n);}
function ll(p){return [p.lon,p.lat];}
/* vue d'une manche : la cible et ses 5 voisins les plus proches (un lieu calédonien se cherche sur la carte de la Calédonie, pas sur le globe) */
function local(P,p){return P.slice().sort(function(a,b){return km(ll(a),ll(p))-km(ll(b),ll(p));}).slice(0,6).map(ll);}

/* ---------- 1. Géo-défi ---------- */
J.add({id:'geodefi',name:'Géo-défi',cat:'carte',scopes:['vol','ch'],
  rule:'« Où est… ? » : touche la carte au bon endroit. Plus tu es près, plus tu gagnes de points (100 au maximum).',
  avail:function(sc){return D.places(sc).length>=4?null:'Pas assez de lieux : choisis « Tout le volet ».';},
  start:function(ctx){
    var P=shuffle(D.places(ctx.scope));ctx.n=fair(ctx.n,P.length,ctx.teams.length);
    J.ui.onMap(ctx,{hit:true});var M=marks(ctx),lock=true;
    function round(){
      var p=P[ctx.k];M.clear();lock=false;ctx.tray.innerHTML='';frame(ctx,local(P,p));
      if(!ctx.solo)ctx.tray.appendChild(el('p','jx-msg',ctx.turnText()));
      ctx.tray.appendChild(el('p','jx-q','Où est : '+p.t+' ?'));
      ctx.timer(25,function(){answer(null);});
    }
    function answer(at){
      if(lock)return;lock=true;ctx.clearTimer();var p=P[ctx.k],t=ll(p),pts=0,m=el('p','jx-msg');
      /* points comptés à l'écran (100 tout près, 0 au-delà d'un tiers de la carte) : la précision suit l'échelle de la vue */
      if(at){var d=km(at,t),a=api.pt(at[0],at[1]),b=api.pt(t[0],t[1]),cv=api.canvas(),Mx=Math.min(cv.clientWidth,cv.clientHeight),px=a&&b?Math.hypot(a[0]-b[0],a[1]-b[1]):Mx;
        pts=px<=Mx*0.035?100:Math.max(0,Math.round(100*(1-(px-Mx*0.035)/(Mx*0.3))));
        M.line([at,t],'#11293a',2,'6 6');M.pt(at,9,ctx.team().c);m.textContent='À '+nb(d)+' km : '+pts+' point'+(pts>1?'s':'')+'.';}
      else m.textContent='Temps écoulé !';
      M.pt(t,11,'none','#c2185b',p.t).setAttribute('stroke-width',4);
      m.className='jx-msg '+(pts>=50?'ok':'ko');ctx.tray.appendChild(m);if(pts)ctx.add(pts);U.nextBtn(ctx,ctx.tray,round);
    }
    var down=null;
    ctx.hit.addEventListener('pointerdown',function(e){down=xy(e);});
    ctx.hit.addEventListener('pointerup',function(e){var q=xy(e);if(!down||Math.hypot(q[0]-down[0],q[1]-down[1])>12)return;down=null;var g=api.inv(q[0],q[1]);if(g)answer(g);});
    ctx.place=M.draw;round();
  }});

/* ---------- 2. Lieu mystère ---------- */
J.add({id:'mystere',name:'Lieu mystère',cat:'carte',scopes:['vol','ch'],
  rule:'La carte part d’un zoom très serré sur un lieu, puis s’élargit. Trouve-le le plus tôt possible : 4, 3, 2 puis 1 point.',
  avail:function(sc){return D.places(sc).length>=4?null:'Pas assez de lieux : choisis « Tout le volet ».';},
  start:function(ctx){
    var P=shuffle(D.places(ctx.scope));ctx.n=fair(ctx.n,P.length,ctx.teams.length);
    J.ui.onMap(ctx,{names:true});ctx.layer.classList.add('jx-compact');var M=marks(ctx),base=1,raf=0,lv=0,q=null;
    var Z=[24,8,3,1];
    function zoomTo(c,z,ms){cancelAnimationFrame(raf);var a=api.camNow(),t0=performance.now();
      (function f(now){var k=Math.min(1,(now-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
        api.cam({lon:a.lon+(c[0]-a.lon)*e,lat:a.lat+(c[1]-a.lat)*e,z:Math.exp(Math.log(a.z)+(Math.log(z)-Math.log(a.z))*e)});if(k<1)raf=requestAnimationFrame(f);})(t0);}
    ctx.clean.push(function(){cancelAnimationFrame(raf);});
    function round(){
      var p=P[ctx.k],w=shuffle(P.filter(function(x){return x!==p;})).slice(0,3).map(function(x){return x.t;});
      M.clear();lv=0;frame(ctx,local(P,p));base=api.camNow().z;api.cam({lon:p.lon,lat:p.lat,z:base*Z[0]});
      var top=el('div');if(!ctx.solo)top.appendChild(el('p','jx-msg',ctx.turnText()));
      var wide=btn('Élargir la carte (−1 point)','',function(){if(lv<Z.length-1){lv++;zoomTo(ll(p),base*Z[lv],900);wide.disabled=lv>=Z.length-1;info.textContent=gain();}});
      var info=el('span','jx-round');function gain(){return 'Si tu trouves maintenant : '+(4-lv)+' point'+(lv<3?'s':'');}
      info.textContent=gain();var r=el('div','jx-row');r.style.marginTop='0';r.appendChild(wide);r.appendChild(info);top.appendChild(r);
      q=U.ask(ctx.tray,{q:'Quel est ce lieu ?',a:p.t,w:w},function(ok){wide.disabled=true;
        if(ok)ctx.add(4-lv);zoomTo(ll(p),base,1200);M.pt(ll(p),11,'none','#c2185b',p.t).setAttribute('stroke-width',4);U.nextBtn(ctx,ctx.tray,round);},{before:top});
    }
    ctx.place=M.draw;round();
  }});

/* ---------- 3. Trace la route ---------- */
function routes(sc){var o=[];D.chs(sc).forEach(function(c){var best=null,bl=0;(c.routes||[]).forEach(function(rt){
  if(!rt.pts||rt.pts.length<3)return;var L=0;for(var i=1;i<rt.pts.length;i++)L+=km(rt.pts[i-1],rt.pts[i]);if(L>bl){bl=L;best=rt;}});
  if(best&&bl>40)o.push({pts:best.pts,L:bl,t:c.short});});return o;}
function sample(pts,n){var cum=[0],i;for(i=1;i<pts.length;i++)cum.push(cum[i-1]+km(pts[i-1],pts[i]));var T=cum[cum.length-1],o=[],j=0;
  for(i=0;i<n;i++){var s=T*i/(n-1);while(j<cum.length-2&&cum[j+1]<s)j++;var k=cum[j+1]>cum[j]?(s-cum[j])/(cum[j+1]-cum[j]):0;o.push(d3.geoInterpolate(pts[j],pts[j+1])(Math.max(0,Math.min(1,k))));}return o;}
function near(p,set){var m=1e9;set.forEach(function(q){var d=km(p,q);if(d<m)m=d;});return m;}
J.add({id:'route',name:'Trace la route',cat:'carte',scopes:['vol','ch'],
  rule:'Dessine au doigt le trajet d’un navigateur ou d’un peuple, du départ à l’arrivée. Le vrai trajet apparaît : plus tu en es près, plus tu marques.',
  avail:function(sc){return routes(sc).length?null:'Pas de trajet dans ce chapitre : choisis « Tout le volet ».';},
  start:function(ctx){
    var R=shuffle(routes(ctx.scope)),N=R.length;while(N&&R.length<ctx.n)R=R.concat(shuffle(R.slice(0,N)));
    ctx.n=fair(ctx.n,R.length,ctx.teams.length);J.ui.onMap(ctx,{hit:true});var M=marks(ctx),line=null,drawn=[],state='draw';
    function round(){
      var r=R[ctx.k];M.clear();drawn=[];state='draw';frame(ctx,r.pts);
      M.pt(r.pts[0],11,'#2a9d5c','#fff','Départ');M.pt(r.pts[r.pts.length-1],11,'#11293a','#fff','Arrivée');
      line=M.raw();line.setAttribute('stroke',ctx.team().c);
      ctx.tray.innerHTML='';if(!ctx.solo)ctx.tray.appendChild(el('p','jx-msg',ctx.turnText()));
      ctx.tray.appendChild(el('p','jx-q','Trace le trajet : '+r.t));
      var row=el('div','jx-row');row.style.marginTop='0';
      row.appendChild(btn('Effacer','',function(){if(state!=='draw')return;drawn=[];line.setAttribute('points','');}));
      row.appendChild(btn('Valider mon trajet','primary',check));row.appendChild(el('span','jx-round','Pars du point vert, va jusqu’au point noir.'));
      ctx.tray.appendChild(row);
    }
    function check(){
      if(state!=='draw')return;var r=R[ctx.k],g=drawn.map(function(q){return api.inv(q[0],q[1]);}).filter(Boolean);
      if(g.length<3){ctx.tray.querySelector('.jx-round').textContent='Dessine d’abord le trajet sur la carte.';return;}
      state='done';var S=sample(r.pts,40),G2=g.length>80?sample(g,80):g;
      var dev=(S.reduce(function(s,p){return s+near(p,G2);},0)/S.length+G2.reduce(function(s,p){return s+near(p,S);},0)/G2.length)/2;
      var ref=Math.min(3000,Math.max(60,0.22*r.L)),pts=Math.max(0,Math.round(100*(1-dev/ref)));
      var L2=M.line(r.pts,'#c2185b',5,'10 7');L2.style.opacity='0';requestAnimationFrame(function(){L2.style.transition='opacity .6s';L2.style.opacity='1';});
      [].forEach.call(ctx.tray.querySelectorAll('.jx-row button'),function(b){b.disabled=true;});
      var m=el('p','jx-msg '+(pts>=50?'ok':'ko'),'Le vrai trajet est en pointillés magenta. Écart moyen : '+nb(dev)+' km, '+pts+' point'+(pts>1?'s':'')+'.');
      ctx.tray.appendChild(m);if(pts)ctx.add(pts);U.nextBtn(ctx,ctx.tray,round);
    }
    var on=false;
    ctx.hit.addEventListener('pointerdown',function(e){if(state!=='draw')return;on=true;drawn=[xy(e)];try{ctx.hit.setPointerCapture(e.pointerId);}catch(x){}});
    ctx.hit.addEventListener('pointermove',function(e){if(!on)return;var q=xy(e),l=drawn[drawn.length-1];if(Math.hypot(q[0]-l[0],q[1]-l[1])<4)return;drawn.push(q);line.setAttribute('points',drawn.map(function(p){return p.join(',');}).join(' '));});
    ['pointerup','pointercancel'].forEach(function(t){ctx.hit.addEventListener(t,function(){on=false;});});
    ctx.place=function(){M.draw();};round();
  }});

/* ---------- 4. Conquête ---------- */
J.add({id:'conquete',name:'Conquête',cat:'carte',scopes:['vol','ch'],teams:2,
  rule:'Chaque équipe choisit un territoire sur la carte et répond à une question. Bonne réponse : le territoire prend sa couleur. Le plus grand empire gagne.',
  avail:function(sc){return D.places(sc).length>=6?null:'Pas assez de lieux : choisis « Tout le volet ».';},
  start:function(ctx){
    J.ui.onMap(ctx,{});var P=shuffle(D.places(ctx.scope));frame(ctx,P.map(ll));
    var T=[];P.forEach(function(p){var q=api.pt(p.lon,p.lat);if(!q||T.length>=12)return;if(T.every(function(t){var r=api.pt(t.p.lon,t.p.lat);return Math.hypot(r[0]-q[0],r[1]-q[1])>=62;}))T.push({p:p});});
    frame(ctx,T.map(function(t){return ll(t.p);}));
    var Q=D.quests(ctx.scope),qi=0,pick=null;ctx.n=T.length*2-(T.length*2)%ctx.teams.length;
    T.forEach(function(t,i){t.b=btn(String(i+1),'jx-terr',function(){choose(t);});t.b.title=t.p.t;ctx.layer.insertBefore(t.b,ctx.tray);});
    function place(){T.forEach(function(t){var q=api.pt(t.p.lon,t.p.lat);t.b.style.display=q?'':'none';if(t.lab)t.lab.style.display=q?'':'none';if(q){t.b.style.left=q[0]+'px';t.b.style.top=q[1]+'px';if(t.lab){t.lab.style.left=q[0]+'px';t.lab.style.top=(q[1]+26)+'px';}}});}
    function free(){return T.filter(function(t){return t.own==null;});}
    function round(){
      if(!free().length){ctx.k=ctx.n-1;ctx.next();return;}
      pick=null;T.forEach(function(t){t.b.disabled=t.own!=null;t.b.classList.remove('choisi');});
      ctx.tray.innerHTML='';ctx.tray.appendChild(el('p','jx-q',ctx.turnText()+' Choisissez un territoire libre sur la carte.'));
    }
    function question(t){
      var it=null;if(qi<Q.length&&Math.random()<0.6)it=Q[qi++];
      if(!it){var w=shuffle(T.filter(function(x){return x!==t;})).slice(0,2).map(function(x){return x.p.t;});it={q:'Comment s’appelle le territoire n° '+(T.indexOf(t)+1)+' ?',a:t.p.t,w:w};}
      return it;}
    function choose(t){
      if(pick||t.own!=null)return;pick=t;t.b.classList.add('choisi');T.forEach(function(x){x.b.disabled=true;});
      var team=ctx.turn();
      U.ask(ctx.tray,question(t),function(ok){t.b.classList.remove('choisi');
        if(ok){t.own=team;t.b.classList.add('pris');t.lab=el('span','jx-tlab',t.p.t);ctx.layer.insertBefore(t.lab,ctx.tray);place();t.b.style.setProperty('background',ctx.teams[team].c,'important');t.b.title=t.p.t+' · '+ctx.teams[team].n;ctx.add(1,team);}
        U.nextBtn(ctx,ctx.tray,round);},{yes:'Bonne réponse : le territoire est à vous !',no:'Raté : le territoire reste libre.'});
    }
    ctx.place=place;place();round();
  }});
})();
