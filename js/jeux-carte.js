/* Atlas historique du Pacifique — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Jeux sur la carte (1) : outils communs (lieux, cadrage, dessin), Géo-défi, Trace la route. */
(function(){
'use strict';
var J=window.JEUX,A=window.ATLAS;if(!J||!A||!A.api)return;
var api=A.api,el=J.el,btn=J.btn,shuffle=J.shuffle,fr=J.fr,NS='http://www.w3.org/2000/svg';
var st=document.createElement('style');st.textContent=[
'.jx-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}',
'.jx-svg text{font:700 17px var(--font-body);paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round}',
'.jx-pulse{animation:jxPulse 1.1s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}',
'@keyframes jxPulse{from{transform:scale(.8)}to{transform:scale(1.25)}}',
'.jx-draw{animation:jxDraw 1.4s ease-out forwards}@keyframes jxDraw{to{stroke-dashoffset:0}}'
].join('\n');document.head.appendChild(st);

/* ---------- outils communs aux jeux de carte ---------- */
function clean(t){return String(t||'').replace(/\s*\n\s*/g,' ').replace(/\s+/g,' ').trim();}
/* lieux nommés (avec un point) du chapitre ou du volet ; on élargit au volet s'il y en a trop peu */
function places(ctx,min,regions){
  function grab(idx){var seen={},o=[];idx.forEach(function(ci){(api.chs()[ci].labels||[]).forEach(function(l){var t=clean(l.text);if(!t||t.length>34||(l.nomark&&!regions))return;var k=t.toLowerCase();if(seen[k])return;seen[k]=1;o.push({t:t,lon:l.lon,lat:l.lat,ci:ci,gold:!!l.gold,ic:l.ic||null});});});return o;}
  var all=api.chs().map(function(c,i){return i;}),o=ctx.scope==='chapitre'?grab([api.ci()]):grab(all);
  if(o.length<min&&ctx.scope==='chapitre'){o=grab(all);ctx.widened=true;}
  return o;
}
/* garde le groupe principal de lieux (ex. la Grande Terre plutôt que Sydney et Paris), pour qu'ils restent lisibles à l'écran */
function cluster(pool,min){
  var RAD=Math.PI/180;min=min||6;
  for(var r=3;r<=24;r*=2){var best=null,bn=0;pool.forEach(function(p){var n=pool.filter(function(q){return d3.geoDistance([p.lon,p.lat],[q.lon,q.lat])<=r*RAD;}).length;if(n>bn){bn=n;best=p;}});
    if(bn>=min&&bn>=pool.length*0.6)return pool.filter(function(q){return d3.geoDistance([best.lon,best.lat],[q.lon,q.lat])<=r*RAD;});}
  return pool;
}
function W(){return api.canvas().clientWidth;}function H(){return api.canvas().clientHeight;}
function box(L){var t=L.hud.offsetTop+L.hud.offsetHeight+18;return {l:34,t:t,r:W()-34,b:H()-78};}
/* cadre la carte sur des points, dans la zone libre (sous le bandeau, au-dessus du message) */
function fit(pts,bx,zmax){
  if(!pts.length)return;
  var c=d3.geoCentroid({type:'MultiPoint',coordinates:pts}),z=api.camNow().z,k;
  api.cam({lon:c[0],lat:c[1],z:z});
  for(k=0;k<7;k++){
    var q=pts.map(function(p){return api.pt(p[0],p[1]);}),ok=q.filter(Boolean);
    if(ok.length<q.length&&k<4){var cc=api.camNow();api.cam({lon:cc.lon,lat:cc.lat,z:Math.max(0.42,cc.z*0.7)});continue;}
    if(!ok.length)return;
    var x0=d3.min(ok,function(p){return p[0];}),x1=d3.max(ok,function(p){return p[0];}),y0=d3.min(ok,function(p){return p[1];}),y1=d3.max(ok,function(p){return p[1];});
    var f=Math.min((bx.r-bx.l)/Math.max(40,x1-x0),(bx.b-bx.t)/Math.max(40,y1-y0))*0.92;
    var m=[(x0+x1)/2,(y0+y1)/2],b=[(bx.l+bx.r)/2,(bx.t+bx.b)/2],p=api.inv(W()/2+(m[0]-b[0]),H()/2+(m[1]-b[1]))||[api.camNow().lon,api.camNow().lat];
    var cur=api.camNow();api.cam({lon:p[0],lat:p[1],z:Math.max(0.42,Math.min(zmax||260,cur.z*f))});
    if(Math.abs(f-1)<0.04&&Math.hypot(m[0]-b[0],m[1]-b[1])<6)break;
  }
}
function inside(q,bx,m){m=m||0;return q&&q[0]>bx.l+m&&q[0]<bx.r-m&&q[1]>bx.t+m&&q[1]<bx.b-m;}
/* garde des lieux bien séparés à l'écran */
function spread(list,d,max){var kept=[];list.forEach(function(it){var q=api.pt(it.lon,it.lat);if(!q||kept.length>=max)return;if(kept.every(function(k){return Math.hypot(k.q[0]-q[0],k.q[1]-q[1])>=d;}))kept.push({it:it,q:q});});return kept.map(function(k){return k.it;});}
function svg(L){var s=document.createElementNS(NS,'svg');s.setAttribute('class','jx-svg');L.layer.insertBefore(s,L.hud);return s;}
function sv(parent,tag,at){var e=document.createElementNS(NS,tag);Object.keys(at||{}).forEach(function(k){e.setAttribute(k,at[k]);});parent.appendChild(e);return e;}
function dot(s,q,col,r,txt,pulse){var g=sv(s,'g');sv(g,'circle',{cx:q[0],cy:q[1],r:r||11,fill:col,stroke:'#fff','stroke-width':3,'class':pulse?'jx-pulse':''});
  if(txt){var right=q[0]<W()-180;var t=sv(g,'text',{x:q[0]+(right?16:-16),y:q[1]+6,'text-anchor':right?'start':'end',fill:'#11293a'});t.textContent=txt;}return g;}
function line(s,qs,col,w,dash,anim){var segs=[[]];qs.forEach(function(q){if(q)segs[segs.length-1].push(q);else if(segs[segs.length-1].length)segs.push([]);});
  segs.forEach(function(sg){if(sg.length<2)return;var d='M'+sg.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);}).join('L');
    var p=sv(s,'path',{d:d,fill:'none',stroke:col,'stroke-width':w||4,'stroke-linecap':'round','stroke-linejoin':'round'});
    if(dash)p.setAttribute('stroke-dasharray',dash);
    if(anim){var n=p.getTotalLength?p.getTotalLength():2000;p.setAttribute('stroke-dasharray',n);p.setAttribute('stroke-dashoffset',n);p.setAttribute('class','jx-draw');}});}
function tap(L,fn){
  var d=null;
  L.layer.addEventListener('pointerdown',function(e){if(e.target!==L.layer)return;d={x:e.clientX,y:e.clientY};});
  L.layer.addEventListener('pointerup',function(e){if(!d||e.target!==L.layer)return;var m=Math.hypot(e.clientX-d.x,e.clientY-d.y);d=null;if(m>14)return;
    var rc=api.canvas().getBoundingClientRect();fn(e.clientX-rc.left,e.clientY-rc.top);});
}
function km(a,b){return d3.geoDistance(a,b)*6371;}
function kmT(k){return fr(k<100?k:Math.round(k/10)*10)+' km';}
function say(L,html){L.msg.innerHTML=html;}
function nextBtn(L,ctx,fn){var b=btn(ctx.turn+1<ctx.total?'Suivant':'Voir les scores','pri',function(){ctx.next();if(ctx.turn>=ctx.total)J.fin(ctx);else fn();});L.msg.appendChild(b);b.focus();}
function sub(ctx,txt){return '<small>'+[ctx.who(),txt].filter(Boolean).join(' · ')+'</small>';}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
J.C={cluster:cluster,places:places,fit:fit,box:box,inside:inside,spread:spread,svg:svg,sv:sv,dot:dot,line:line,tap:tap,km:km,kmT:kmT,say:say,nextBtn:nextBtn,sub:sub,esc:esc,clean:clean,W:W,H:H};

/* ---------- 1. Géo-défi : « Où est… ? », noté à la distance ---------- */
J.reg({id:'geodefi',groupe:'carte',nom:'Géo-défi',who:'Seul ou en équipes',
  desc:'Un lieu est nommé : touche la carte. Plus tu es près, plus tu gagnes de points. Chronométré.',
  icone:'<svg viewBox="0 0 64 64"><rect x="6" y="10" width="52" height="44"/><path d="M6 38c10-6 16 4 26-2s14-14 26-8"/><circle cx="40" cy="26" r="9"/><path d="M40 13v6M40 33v6M27 26h6M47 26h6"/></svg>',
  start:function(ctx){
    var pool=places(ctx,4);if(pool.length<3)return false;pool=cluster(pool,Math.min(6,pool.length));
    ctx.total=ctx.rounds(10,3);
    J.carte(ctx,function(L){
      api.showEnd(null);api.bare(true);api.hideLabels(true);
      L.q.innerHTML='Où est … ?<small>…</small>';
      var bx=box(L);fit(pool.map(function(p){return [p.lon,p.lat];}),bx);
      pool=pool.filter(function(p){return inside(api.pt(p.lon,p.lat),box(L),4);});
      if(pool.length<3){pool=cluster(places(ctx,4),3);fit(pool.map(function(p){return [p.lon,p.lat];}),box(L));pool=pool.filter(function(p){return api.pt(p.lon,p.lat);});}
      var s=svg(L),bag=[],target=null,done=true,tm=null;
      function ask(){
        if(!bag.length)bag=shuffle(pool);target=bag.pop();done=false;
        while(s.firstChild)s.removeChild(s.firstChild);say(L,'');
        var ch=api.chs()[target.ci];
        L.q.innerHTML='Où est <span style="color:var(--magenta)">'+esc(target.t)+'</span> ?'+sub(ctx,(ch.short||'')+(ch.dates?' ('+ch.dates+')':''));
        if(tm)tm.stop();tm=J.timer(ctx.mode==='solo'?20:25,L.hud,function(){if(!done)answer(null);},L.quit);
      }
      function answer(xy){
        done=true;if(tm){tm.stop();tm.el.remove();}
        var tq=api.pt(target.lon,target.lat),pts=0,txt;
        if(xy){var p=api.inv(xy[0],xy[1]),d=Math.hypot(xy[0]-tq[0],xy[1]-tq[1])/Math.min(W(),H()),k=p?km(p,[target.lon,target.lat]):0;
          pts=d<=0.05?3:d<=0.12?2:d<=0.25?1:0;
          line(s,[xy,tq],'#11293a',2.5,'6 6');dot(s,xy,ctx.team().col,10);
          txt=['<span class="ko">Raté</span>','<span class="ok">Pas loin</span>','<span class="ok">Tout près</span>','<span class="ok">Dans le mille !</span>'][pts]+' · à '+kmT(k)+' · <b>+'+pts+' point'+(pts>1?'s':'')+'</b>';
        }else txt='<span class="ko">Temps écoulé</span> · 0 point';
        dot(s,tq,'#1e7b4f',12,target.t);J.son(pts>0);ctx.add(pts);say(L,txt);nextBtn(L,ctx,ask);
      }
      tap(L,function(x,y){if(!done&&api.inv(x,y))answer([x,y]);});
      ask();
    });
  }});

/* ---------- 2. Trace la route : dessiner au doigt le trajet d'un navigateur ou d'un peuple ---------- */
function routes(ctx){
  var CO=api.colors(),idx=ctx.scope==='chapitre'?[api.ci()]:api.chs().map(function(c,i){return i;}),out=[];
  function collect(list){list.forEach(function(ci){var ch=api.chs()[ci],cand=[];
    (ch.routes||[]).forEach(function(rt){if(rt.nohead||!rt.pts||rt.pts.length<6)return;var len=0;for(var i=1;i<rt.pts.length;i++)len+=d3.geoDistance(rt.pts[i-1],rt.pts[i]);
      if(len<0.04)return;var lg=(ch.legend||[]).filter(function(l){return CO[l[0]]===rt.col||l[0]===rt.col;})[0];
      cand.push({rt:rt,len:len*6371,ci:ci,nom:(/\?$/.test(clean(ch.short))&&lg?clean(lg[1]).replace(/\s*\(.*\)$/,''):clean(ch.short)),lg:lg?clean(lg[1]).replace(/\s*\(.*\)$/,''):'',sea:rt.boat||rt.ship});});
    cand.sort(function(a,b){return (b.sea?1:0)-(a.sea?1:0)||b.len-a.len;});cand=cand.slice(0,2);
    if(cand.length>1&&cand[0].lg&&cand[1].lg&&cand[0].lg!==cand[1].lg)cand.forEach(function(c){c.nom+=' ('+c.lg+')';});out=out.concat(cand);});}
  collect(idx);if(out.length<2&&ctx.scope==='chapitre'){out=[];collect(api.chs().map(function(c,i){return i;}));ctx.widened=true;}
  return out;
}
function near(ci,p){var best=null,bd=0.06;(api.chs()[ci].labels||[]).forEach(function(l){var t=clean(l.text);if(!t||t.length>30||l.nomark)return;var d=d3.geoDistance(p,[l.lon,l.lat]);if(d<bd){bd=d;best=t;}});return best;}
J.reg({id:'route',groupe:'carte',nom:'Trace la route',who:'Seul ou en équipes',
  desc:'Dessine au doigt le voyage d’un navigateur ou d’un peuple. La vraie route apparaît : on mesure l’écart.',
  icone:'<svg viewBox="0 0 64 64"><circle cx="12" cy="48" r="5"/><path d="M16 45c10-8 4-22 16-24s12 10 22 2" stroke-dasharray="4 5"/><path d="M52 8v18M52 9l-9 4 9 4"/></svg>',
  start:function(ctx){
    var pool=routes(ctx);if(!pool.length)return false;
    ctx.total=ctx.rounds(5,2);
    J.carte(ctx,function(L){
      var s=svg(L),bag=[],R=null,drawn=[],state='wait',tm=null,ink=null;
      function ask(){
        if(!bag.length)bag=shuffle(pool);R=bag.pop();drawn=[];state='draw';
        if(api.ci()!==R.ci)api.go(R.ci);api.showEnd(null);api.bare(true);api.hideLabels(true);
        var ch=api.chs()[R.ci];
        L.q.innerHTML='Trace la route : <span style="color:var(--magenta)">'+esc(R.nom)+'</span>'+sub(ctx,'du point vert au drapeau'+(ch.dates?' · '+ch.dates:''));
        var bb=box(L);bb.t+=30;fit(R.rt.pts,bb);
        while(s.firstChild)s.removeChild(s.firstChild);say(L,'');ink=null;
        var a=R.rt.pts[0],b=R.rt.pts[R.rt.pts.length-1],qa=api.pt(a[0],a[1]),qb=api.pt(b[0],b[1]);
        if(qa)dot(s,qa,'#1e7b4f',12,'Départ'+(near(R.ci,a)?' : '+near(R.ci,a):''));
        if(qb){var g=J.C.sv(s,'g');J.C.sv(g,'path',{d:'M'+qb[0]+','+qb[1]+'v-30l20 8-20 8',fill:'#c5341f',stroke:'#11293a','stroke-width':2.5});
          var nb=near(R.ci,b),t=J.C.sv(g,'text',{x:qb[0]+(qb[0]<W()-200?24:-10),y:qb[1]-12,'text-anchor':qb[0]<W()-200?'start':'end',fill:'#11293a'});t.textContent='Arrivée'+(nb?' : '+nb:'');}
        if(tm)tm.stop();tm=J.timer(ctx.mode==='solo'?40:50,L.hud,function(){if(state!=='done')judge();},L.quit);
      }
      function xy(e){var rc=api.canvas().getBoundingClientRect();return [e.clientX-rc.left,e.clientY-rc.top];}
      L.layer.addEventListener('pointerdown',function(e){if(state!=='draw'||e.target!==L.layer)return;try{L.layer.setPointerCapture(e.pointerId);}catch(x){}
        drawn=[xy(e)];if(ink)ink.remove();ink=J.C.sv(s,'path',{fill:'none',stroke:ctx.team().col,'stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round'});state='drawing';});
      L.layer.addEventListener('pointermove',function(e){if(state!=='drawing')return;var q=xy(e),l=drawn[drawn.length-1];if(Math.hypot(q[0]-l[0],q[1]-l[1])<4)return;drawn.push(q);
        ink.setAttribute('d','M'+drawn.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join('L'));});
      L.layer.addEventListener('pointerup',function(){if(state!=='drawing')return;state='check';
        say(L,'C’est ton tracé ?');L.msg.appendChild(btn('Valider','pri',judge));L.msg.appendChild(btn('Recommencer','',function(){if(ink)ink.remove();ink=null;drawn=[];state='draw';say(L,'');}));});
      function judge(){
        if(state==='done')return;state='done';if(tm){tm.stop();tm.el.remove();}
        var P=drawn.map(function(q){return api.inv(q[0],q[1]);}).filter(Boolean),pts=0,txt;
        var rp=R.rt.pts,step=Math.max(1,Math.floor(rp.length/60)),S=rp.filter(function(p,i){return i%step===0;}).concat([rp[rp.length-1]]);
        if(P.length>=3){
          var dm=function(p,L2){var m=9;L2.forEach(function(x){var d=d3.geoDistance(p,x);if(d<m)m=d;});return m;};
          var e1=d3.mean(S,function(p){return dm(p,P);}),e2=d3.mean(P,function(p){return dm(p,S);}),err=(e1*2+e2)/3*6371;
          /* note à l'écran (en pixels rapportés à la carte) : même exigence quelle que soit la longueur du voyage */
          var SP=S.map(function(p){return api.pt(p[0],p[1]);}).filter(Boolean),dp=function(q,L2){var m=1e9;L2.forEach(function(x){var d=Math.hypot(q[0]-x[0],q[1]-x[1]);if(d<m)m=d;});return m;};
          var ratio=SP.length?(d3.mean(SP,function(q){return dp(q,drawn);})*2+d3.mean(drawn,function(q){return dp(q,SP);}))/3/Math.min(W(),H()):1;
          pts=ratio<=0.025?3:ratio<=0.05?2:ratio<=0.09?1:0;
          txt=['<span class="ko">Trop loin de la vraie route</span>','<span class="ok">Pas mal</span>','<span class="ok">Bien tracé</span>','<span class="ok">Parfait, comme un vrai pilote !</span>'][pts]+' · écart moyen : '+kmT(err)+' · <b>+'+pts+'</b>';
        }else txt='<span class="ko">Pas de tracé</span> · 0 point';
        line(s,rp.map(function(p){return api.pt(p[0],p[1]);}),'#1e7b4f',6,null,true);
        J.son(pts>0);ctx.add(pts);say(L,txt+' · <small>vraie route en vert</small>');nextBtn(L,ctx,ask);
      }
      ask();
    });
  }});
})();
