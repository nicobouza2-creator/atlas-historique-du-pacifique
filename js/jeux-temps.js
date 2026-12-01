/* Atlas historique du Pacifique · Atlas d’histoire — Collège — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Jeux sur le temps et les savoirs (01/12/2026) : Chrono-défi, Avant ou après ?, Qui suis-je ?, La grande traversée. Socle : jeux.js.
   Événements datés : « Tout en même temps » (simul.js) pour les volets d'histoire de l'école, sinon les dates des chapitres. */
(function(){
'use strict';
var J=window.JEUX;if(!J)return;
var U=J.ui,D=J.data,el=U.el,btn=U.btn,shuffle=U.shuffle,fy=U.fy;
var css=document.createElement('style');css.textContent=[
'.jx-card2{border:2px solid var(--ink);background:var(--sheet);padding:12px 14px;box-shadow:4px 4px 0 color-mix(in srgb,var(--ink) 15%,transparent)}',
'.jx-card2 b{display:block;font:700 clamp(19px,2vw,25px)/1.2 var(--font-display)}.jx-card2 p{margin:6px 0 0;font-size:16px;line-height:1.4}',
'.jx-card2 .y{display:inline-block;margin-top:8px;padding:2px 10px;background:var(--ink);color:var(--paper);font:700 16px var(--font-body)}',
'.jx-card2 .y.cache{background:var(--shoal);color:var(--muted)}',
'.jx-card2.ok{border-color:var(--ok);background:var(--ok-bg)}.jx-card2.ko{border-color:var(--ko);background:var(--ko-bg)}',
'.jx-card2 .ci{display:block;width:calc(100% + 28px);height:clamp(110px,18vh,170px);object-fit:cover;margin:-12px -14px 10px;border-bottom:2px solid var(--ink);background:#e9eef0}',
'.jx-line .jx-card2 .ci{width:calc(100% + 20px);height:64px;margin:-8px -10px 6px}',
'.jx-vs>span{display:flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;background:var(--ink);color:var(--paper)!important}',
'.jx-line{display:flex;flex-wrap:wrap;align-items:stretch;gap:6px;margin:16px 0}',
'.jx-line .jx-card2{width:clamp(130px,13vw,175px);padding:8px 10px}.jx-line .jx-card2 b{font-size:16px}.jx-line .jx-card2 .y{font-size:14px;margin-top:6px}',
'.jx-ov .jx-slot{min-width:46px;padding:0 6px;border-radius:8px;border:2px dashed var(--magenta);color:var(--magenta);background:transparent;font:800 20px var(--font-body)}',
'.jx-ov .jx-slot:not(:disabled):hover{background:color-mix(in srgb,var(--magenta) 12%,transparent)}',
'.jx-vs{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:16px;align-items:center;margin:16px 0}',
'.jx-vs>span{font:800 26px var(--font-display);color:var(--muted)}',
'.jx-big{display:flex;gap:14px;flex-wrap:wrap}.jx-ov .jx-big button{font-size:clamp(20px,2.2vw,28px);padding:14px 30px;min-height:64px}',
'.jx-qsj{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:20px;align-items:start;margin-top:12px}',
'.jx-qsj img{width:100%;max-height:46vh;object-fit:cover;border:2px solid var(--ink);transition:filter .6s}',
'.jx-clues{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}',
'.jx-clues li{border-left:6px solid var(--magenta);padding:6px 12px;background:var(--sheet);font-size:clamp(16px,1.6vw,20px);line-height:1.45}',
'.jx-board2{margin:12px auto 6px;max-width:min(100%,calc(48vh * 1200 / 410));border:2px solid var(--ink);box-shadow:4px 4px 0 color-mix(in srgb,var(--ink) 15%,transparent);background:#cfeaf0}',
'.jx-board2 svg{display:block;width:100%;height:auto}',
'.jx-iname{font:600 15px var(--font-body);fill:#4a5f6d;paint-order:stroke;stroke:#f3fbfd;stroke-width:5px;stroke-linejoin:round}.jx-iname.vu{fill:#11293a;font-weight:800}',
'.jx-rn{font:700 13px var(--font-display);fill:#11293a}',
'.jx-bob{animation:jxBob 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 90%}',
'@keyframes jxBob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-5px) rotate(3deg)}}',
'.jx-storm{animation:jxStorm 1.5s ease-out forwards;transform-box:fill-box;transform-origin:50% 50%}',
'@keyframes jxStorm{0%{opacity:0;transform:scale(.3) rotate(0)}25%{opacity:1;transform:scale(1.1) rotate(-120deg)}80%{opacity:1}100%{opacity:0;transform:scale(.8) rotate(-360deg)}}',
'.jx-shake{animation:jxShake .5s}@keyframes jxShake{0%,100%{translate:0}20%,60%{translate:-7px}40%,80%{translate:7px}}',
'.jx-state{display:flex;align-items:center;gap:16px;flex-wrap:wrap;font:700 18px var(--font-body)}.jx-where{flex:1}',
'.jx-cyc{display:flex;gap:4px}.jx-cyc img{width:38px;height:38px;object-fit:contain;opacity:.22;filter:grayscale(1)}.jx-cyc img.on{opacity:1;filter:none}',
'@media (prefers-reduced-motion:reduce){.jx-bob,.jx-storm,.jx-shake{animation:none}}',
'@media (max-width:760px){.jx-qsj,.jx-vs{grid-template-columns:1fr}.jx-vs>span{text-align:center}}'
].join('\n');document.head.appendChild(css);

function evOk(){return D.events().length>=6?null:'Pas assez d’événements datés dans ce volet.';}
/* carte d'événement ; date cachée : les années du texte sont masquées aussi (« 4 mai 1989 » trahirait la réponse) */
function hideY(x){return x.replace(/\s*\([^)]*\d{3,4}[^)]*\)/g,'').replace(/\b(\d{1,2}(er)?\s+\w+\s+)?\d{3,4}\b/g,'…');}
function card(e,show,cls){var c=el('div','jx-card2'+(cls?' '+cls:''));if(e.img){var im=document.createElement('img');im.className='ci';im.src=e.img;im.alt='';c.appendChild(im);}c.appendChild(el('b','',show?e.t:hideY(e.t)));if(e.x&&!cls)c.appendChild(el('p','',show?e.x:hideY(e.x)));
  c.appendChild(el('span','y'+(show?'':' cache'),show?fy(e.y):'date ?'));return c;}
function turn(ctx,box){if(!ctx.solo)box.appendChild(el('p','jx-turn',ctx.turnText()));}

/* ---------- 1. Chrono-défi (façon Timeline) ---------- */
J.add({id:'chrono',name:'Chrono-défi',cat:'savoir',scopes:['vol'],roundName:'Carte',
  rule:'Pose chaque événement au bon endroit sur la frise, entre ceux qui sont déjà placés. La frise s’allonge à chaque carte.',
  avail:function(){return evOk();},
  start:function(ctx){
    var E=shuffle(D.events());ctx.n=Math.min(ctx.n,E.length-1);if(!ctx.solo&&ctx.n>=ctx.teams.length)ctx.n-=ctx.n%ctx.teams.length;
    var placed=[E[E.length-1]],body=J.ui.panel(ctx);
    function round(){
      var e=E[ctx.k];body.innerHTML='';turn(ctx,body);
      body.appendChild(el('p','jx-q','Où placer cet événement sur la frise ?'));body.appendChild(card(e,false));
      var line=el('div','jx-line'),msg=el('p','jx-msg'),slots=[];
      placed.forEach(function(p,i){addSlot(i);line.appendChild(card(p,true,p.res||'pose'));});addSlot(placed.length);
      function addSlot(i){var b=btn('▼','jx-slot',function(){pick(i);});b.title='Placer ici';b.setAttribute('aria-label','Placer ici, position '+(i+1));slots.push(b);line.appendChild(b);}
      body.appendChild(el('p','jx-round','◀ plus ancien · · · plus récent ▶'));body.appendChild(line);body.appendChild(msg);
      function pick(i){
        slots.forEach(function(b){b.disabled=true;});
        var ok=(i===0||placed[i-1].y<=e.y)&&(i===placed.length||e.y<=placed[i].y);
        e.res=ok?'ok':'ko';var at=0;while(at<placed.length&&placed[at].y<=e.y)at++;placed.splice(at,0,e);
        msg.className='jx-msg '+(ok?'ok':'ko');msg.textContent=(ok?'Bien placé ! ':'Pas tout à fait : ')+'« '+e.t+' », '+fy(e.y)+'.';
        if(ok)ctx.add(1);
        line.innerHTML='';placed.forEach(function(p){line.appendChild(card(p,true,p.res||'pose'));});
        U.nextBtn(ctx,body,round);
      }
    }
    round();
  }});

/* ---------- 2. Avant ou après ? ---------- */
J.add({id:'avap',name:'Avant ou après ?',cat:'savoir',scopes:['vol'],roundName:'Carte',
  rule:'Un nouvel événement arrive : s’est-il passé avant ou après le précédent ? Trois bonnes réponses de suite : un point de bonus.',
  avail:function(){return evOk();},
  start:function(ctx){
    var E=shuffle(D.events()),i=0,ref=E[i++],body=J.ui.panel(ctx);ctx.teams.forEach(function(t){t.serie=0;});
    function nextEv(){if(i>=E.length){E=shuffle(E);i=0;}var e=E[i++];return e.y===ref.y?nextEv():e;}
    function round(){
      var e=nextEv();body.innerHTML='';turn(ctx,body);
      body.appendChild(el('p','jx-q','« '+e.t+' » : avant ou après « '+ref.t+' » ?'));
      var vs=el('div','jx-vs'),cR=card(ref,true),cE=card(e,false);vs.appendChild(cR);vs.appendChild(el('span','','?'));vs.appendChild(cE);body.appendChild(vs);
      var big=el('div','jx-big'),msg=el('p','jx-msg'),t=ctx.team();
      function ans(after){
        [].forEach.call(big.children,function(b){b.disabled=true;});var ok=after===(e.y>ref.y);
        cE.querySelector('.y').className='y';cE.querySelector('.y').textContent=fy(e.y);cE.classList.add(ok?'ok':'ko');
        if(ok){t.serie++;var bonus=t.serie%3===0?1:0;ctx.add(1+bonus);msg.textContent='Oui ! '+(bonus?'Série de 3 : un point de bonus !':'Série en cours : '+t.serie+'.');}
        else{t.serie=0;msg.textContent='Non : c’était '+(e.y>ref.y?'après':'avant')+'. La série repart de zéro.';}
        msg.className='jx-msg '+(ok?'ok':'ko');ref=e;U.nextBtn(ctx,body,round);
      }
      big.appendChild(btn('◀ Avant','primary',function(){ans(false);}));big.appendChild(btn('Après ▶','primary',function(){ans(true);}));
      body.appendChild(big);body.appendChild(msg);
    }
    round();
  }});

/* ---------- 3. Qui suis-je ? (un chapitre du volet, indices du plus dur au plus facile, photo qui se dévoile) ---------- */
var STOP={les:1,des:1,une:1,dans:1,avec:1,pour:1,vers:1,sous:1,entre:1,nous:1,leur:1,leurs:1,plus:1,aux:1,par:1,sur:1,est:1};
function mask(txt,short){var w=(short.match(/[A-Za-zÀ-ÿ’'-]{4,}/g)||[]).filter(function(x){return !STOP[x.toLowerCase()];});
  w.forEach(function(x){txt=txt.replace(new RegExp('(^|[^A-Za-zÀ-ÿ])'+x.replace(/[-’']/g,'.')+'s?(?=[^A-Za-zÀ-ÿ]|$)','gi'),'$1…');});return txt;}
J.add({id:'quisuisje',name:'Qui suis-je ?',cat:'savoir',scopes:['vol'],roundName:'Énigme',
  rule:'Des indices arrivent un à un, du plus difficile au plus facile, et la photo se dévoile. Trouve le bon chapitre le plus tôt possible : 4, 3, 2 puis 1 point.',
  avail:function(){return D.chs('vol').filter(function(c){return (c.ph||[]).length>=2;}).length>=4?null:'Pas assez de chapitres dans ce volet.';},
  start:function(ctx){
    var C=D.chs('vol').filter(function(c){return (c.ph||[]).length>=2;}),T=shuffle(C);while(C.length&&T.length<ctx.n)T=T.concat(shuffle(C));
    if(!ctx.solo&&ctx.n>=ctx.teams.length)ctx.n-=ctx.n%ctx.teams.length;var body=J.ui.panel(ctx),BL=[22,13,6,0];
    function round(){
      var c=T[ctx.k],ph=c.ph,cl=[ph[ph.length-1].txt,ph[Math.floor(ph.length/2)].txt,ph[0].txt+(c.dates?' (Époque : '+c.dates+'.)':'')];
      cl=cl.filter(function(x,i){return cl.indexOf(x)===i;}).map(function(x){return mask(x,c.short);});
      var lv=0,done=false;body.innerHTML='';turn(ctx,body);
      var g=el('div','jx-qsj'),left=el('div'),right=el('div'),src=D.photo(c);
      if(src){var im=document.createElement('img');im.src=src;im.alt='';im.style.filter='blur('+BL[0]+'px)';left.appendChild(im);}else left.appendChild(el('p','jx-round','(pas de photo pour ce chapitre)'));
      var ul=el('ol','jx-clues');right.appendChild(el('p','jx-q','Qui suis-je ? Quel chapitre se cache derrière ces indices ?'));right.appendChild(ul);
      var more=btn('Indice suivant (−1 point)','',function(){show(lv+1);});right.appendChild(el('div','jx-row')).appendChild(more);
      g.appendChild(left);g.appendChild(right);body.appendChild(g);
      var box=el('div');body.appendChild(box);
      function show(k){if(done)return;lv=Math.min(k,3);ul.innerHTML='';cl.slice(0,Math.min(lv+1,cl.length)).forEach(function(x){ul.appendChild(el('li','',x));});
        if(im)im.style.filter='blur('+BL[lv]+'px)';more.textContent=lv===2?'Dévoiler la photo (−1 point)':'Indice suivant (−1 point)';more.disabled=lv>=3;}
      show(0);
      var w=shuffle(C.filter(function(x){return x!==c;})).slice(0,3).map(function(x){return x.short;});
      U.ask(box,{q:'',a:c.short,w:w},function(ok){done=true;more.disabled=true;if(im)im.style.filter='none';
        ul.innerHTML='';ph.forEach(function(p){ul.appendChild(el('li','',p.txt));});if(ok)ctx.add(4-Math.min(lv,3));U.nextBtn(ctx,box,round);});
    }
    round();
  }});

/* ---------- 4. La grande traversée : plateau illustré et coopératif. Treize îles toutes différentes (le dessin du lieu s'il en a un,
   sinon atoll, volcan, mangrove, récif, tiki…), les escales portent les noms des lieux du volet dans l'ordre du récit, la pirogue est
   le bateau du volet. Bonne réponse : la pirogue avance ; mauvaise réponse : un cyclone. Trois cyclones et le voyage s'arrête. ---------- */
var ILES=13,TEMPETES=3,NS='http://www.w3.org/2000/svg',api=window.ATLAS&&window.ATLAS.api;
var DECOR=['l-atoll','l-cocoteraie','l-volcan','l-mangrove','l-recif','m-tiki','l-plage','l-tribu','l-montagne','l-foret','m-moai','l-station','l-grande-case','l-campement'];
var NON={'l-bataille':1,'l-champignon':1,'l-tranchee':1,'l-cyclone':1,'l-bagne':1,'l-mur-berlin':1,'l-debarquement':1,'l-pearl-harbor':1};
var NCV={pacifique:1,caledonie:1,geonc:1,nickel:1,emc:1};
function spr(k){return api&&api.spr?api.spr(k):null;}
function boatOf(V){var n={};V.chapters.forEach(function(c){(c.routes||[]).forEach(function(r){if(r.sp&&!/^[slm]-/.test(r.sp))n[r.sp]=(n[r.sp]||0)+1;});});
  var k=Object.keys(n).sort(function(a,b){return n[b]-n[a];})[0];return (k&&spr(k))||spr(V.id==='monde'?'radeau':'balancier');}
function sv(t,a,p){var e=document.createElementNS(NS,t);Object.keys(a||{}).forEach(function(k){e.setAttribute(k,a[k]);});if(p)p.appendChild(e);return e;}
J.add({id:'traversee',name:'La grande traversée',cat:'savoir',scopes:['vol','ch'],coop:true,roundName:'Question',
  rule:'Toute la classe fait avancer la pirogue d’île en île en répondant aux questions. Trois cyclones (mauvaises réponses) et le voyage s’arrête : arriverez-vous au bout ?',
  avail:function(sc){return D.quests(sc).length>=6?null:'Pas assez de questions : choisis « Tout le volet ».';},
  verdict:function(ctx){return ctx.pos>=ILES-1?'Terre en vue ! La pirogue est arrivée au bout du voyage.':'Trois cyclones : la pirogue s’abrite sur l’île '+(ctx.pos+1)+' sur '+ILES+'. On retente la traversée ?';},
  start:function(ctx){
    var V=api.vol(),Q=D.quests(ctx.scope),N0=Q.length,body=J.ui.panel(ctx);while(N0&&Q.length<ILES+TEMPETES)Q=Q.concat(shuffle(Q.slice(0,N0)));
    ctx.n=ILES-1+TEMPETES-1;ctx.pos=0;var storms=0,i;
    /* escales : lieux du volet dans l'ordre du récit, répartis sur les 13 îles */
    var nm0=function(p){return p.t.replace(/\s*\(.*\)$/,'');},used={},P=D.places(ctx.scope).filter(function(p){var k=nm0(p);if(used[k])return false;used[k]=1;return true;}),stops=[],cyc=0;
    for(i=0;i<ILES;i++){var p=P.length>=ILES?P[Math.round(i*(P.length-1)/(ILES-1))]:(P[i]||null);stops.push({p:p});}
    var vu={};stops.forEach(function(s,k){var ic=s.p&&s.p.ic;
      if(!(ic&&/^[lm]-/.test(ic)&&!NON[ic]&&!vu[ic]&&spr(ic))){if(k===ILES-1&&NCV[V.id])ic='m-phare-amedee';else{do{ic=DECOR[cyc++%DECOR.length];}while((k&&ic===stops[k-1].ic)||(vu[ic]&&cyc<60));}}s.ic=ic;vu[ic]=1;});
    var XY=[];for(i=0;i<7;i++)XY.push([105+i*165,110+(i%2?24:-6)]);for(i=0;i<6;i++)XY.push([1015-i*163,300+(i%2?-18:8)]);
    /* plateau */
    var wrap=el('div','jx-board2'),svg=sv('svg',{viewBox:'0 0 1200 410',role:'img','aria-label':'Plateau de la traversée'},wrap);
    var defs=sv('defs',{},svg);
    var lg=sv('linearGradient',{id:'jxSea',x1:0,y1:0,x2:0,y2:1},defs);sv('stop',{offset:0,'stop-color':'#d7eef3'},lg);sv('stop',{offset:1,'stop-color':'#a7d6e3'},lg);
    var rg=sv('radialGradient',{id:'jxLag'},defs);sv('stop',{offset:0,'stop-color':'#effcf8'},rg);sv('stop',{offset:.65,'stop-color':'#9be0d6'},rg);sv('stop',{offset:1,'stop-color':'#9be0d6','stop-opacity':0},rg);
    var pt=sv('pattern',{id:'jxWave',width:64,height:34,patternUnits:'userSpaceOnUse'},defs);sv('path',{d:'M4 20 q8 -7 16 0 t16 0',fill:'none',stroke:'#fff','stroke-width':1.6,opacity:.55},pt);sv('path',{d:'M36 6 q6 -5 12 0',fill:'none',stroke:'#fff','stroke-width':1.3,opacity:.4},pt);
    sv('rect',{width:1200,height:410,fill:'url(#jxSea)'},svg);sv('rect',{width:1200,height:410,fill:'url(#jxWave)'},svg);
    /* rose des vents */
    var rose=sv('g',{transform:'translate(1140,352)',opacity:.75},svg);sv('circle',{r:30,fill:'none',stroke:'#11293a','stroke-width':1.2},rose);
    [[0,'#11293a'],[90,'#c2185b'],[180,'#11293a'],[270,'#c2185b']].forEach(function(a){sv('path',{d:'M0 -34 L6 0 L0 6 L-6 0 Z',fill:a[1],transform:'rotate('+a[0]+')'},rose);});
    var tN=sv('text',{y:-38,'text-anchor':'middle','class':'jx-rn'},rose);tN.textContent='N';
    /* route : courbe douce entre les escales */
    function seg(k){var p0=XY[k-1]||XY[k],p1=XY[k],p2=XY[k+1],p3=XY[k+2]||XY[k+1];
      return ' C'+(p1[0]+(p2[0]-p0[0])/6)+' '+(p1[1]+(p2[1]-p0[1])/6)+' '+(p2[0]-(p3[0]-p1[0])/6)+' '+(p2[1]-(p3[1]-p1[1])/6)+' '+p2[0]+' '+p2[1];}
    var d='M'+XY[0][0]+' '+XY[0][1],L=[0];for(i=0;i<ILES-1;i++){d+=seg(i);var tmp=sv('path',{d:'M'+XY[i][0]+' '+XY[i][1]+seg(i)},svg);L.push(L[i]+tmp.getTotalLength());tmp.remove();}
    var road=sv('path',{d:d,fill:'none',stroke:'#11293a','stroke-width':2.2,'stroke-dasharray':'2 9','stroke-linecap':'round',opacity:.7},svg);
    var TOT=road.getTotalLength(),wake=sv('path',{d:d,fill:'none',stroke:'#c2185b','stroke-width':5,'stroke-linecap':'round','stroke-dasharray':TOT,'stroke-dashoffset':TOT,opacity:.85},svg);
    /* îles */
    stops.forEach(function(s,k){var x=XY[k][0],y=XY[k][1],big=k===ILES-1,sc=big?1.3:1,g=sv('g',{transform:'translate('+x+','+y+') scale('+sc+')'},svg);
      sv('ellipse',{cx:0,cy:30,rx:66,ry:22,fill:'url(#jxLag)'},g);sv('ellipse',{cx:0,cy:30,rx:52,ry:15,fill:'none',stroke:'#fff','stroke-width':2,opacity:.8},g);
      var im=sv('image',{x:-46,y:-54,width:92,height:92,preserveAspectRatio:'xMidYMid meet'},g);im.setAttribute('href',spr(s.ic)||'');
      if(big){var f=sv('g',{transform:'translate(30,-58)'},g);sv('path',{d:'M0 0 V34',stroke:'#11293a','stroke-width':2.5},f);sv('path',{d:'M0 0 L24 7 L0 14 Z',fill:'#c2185b'},f);}
      var nm=s.p?nm0(s.p):'';if(nm.length>22)nm=nm.slice(0,21)+'…';
      var tx=sv('text',{y:62,'text-anchor':'middle','class':'jx-iname'},g);tx.textContent=big&&!nm?'Arrivée':nm;s.tx=tx;});
    /* pirogue */
    var boat=sv('g',{},svg),bob=sv('g',{'class':'jx-bob'},boat),bi=sv('image',{x:-92,y:-18,width:74,height:74},bob);   /* la pirogue mouille dans le lagon, devant l'île */bi.setAttribute('href',boatOf(V)||'');
    function putBoat(l){var q=road.getPointAtLength(l);boat.setAttribute('transform','translate('+q.x+','+q.y+')');wake.setAttribute('stroke-dashoffset',TOT-l);}
    var raf=0;ctx.clean.push(function(){cancelAnimationFrame(raf);});
    function sail(a,b){cancelAnimationFrame(raf);var t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/1300),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;putBoat(a+(b-a)*e);if(k<1)raf=requestAnimationFrame(f);})(t0);}
    function storm(){var q=road.getPointAtLength(L[ctx.pos]),c=sv('image',{x:q.x-55,y:q.y-120,width:110,height:110,'class':'jx-storm'},svg);c.setAttribute('href',spr('l-cyclone')||'');
      wrap.classList.remove('jx-shake');void wrap.offsetWidth;wrap.classList.add('jx-shake');setTimeout(function(){c.remove();},1500);}
    putBoat(0);
    function mark(){stops.forEach(function(s,k){s.tx.setAttribute('class','jx-iname'+(k<=ctx.pos?' vu':''));});}
    /* état : escale et cyclones */
    var st=el('div','jx-state'),where=el('span','jx-where'),cy=el('span','jx-cyc');st.appendChild(where);st.appendChild(cy);
    for(i=0;i<TEMPETES;i++){var ci=document.createElement('img');ci.src=spr('l-cyclone')||'';ci.alt='';cy.appendChild(ci);}
    function state(){var s=stops[ctx.pos];where.textContent='Escale '+(ctx.pos+1)+' sur '+ILES+(s.p?' : '+s.p.t:'');
      [].forEach.call(cy.children,function(im,k){im.classList.toggle('on',k<storms);});cy.title=storms+' cyclone'+(storms>1?'s':'')+' sur '+TEMPETES;mark();}
    var qbox=el('div');
    function round(){body.innerHTML='';body.appendChild(wrap);body.appendChild(st);body.appendChild(qbox);state();
      U.ask(qbox,Q[ctx.k],function(ok,msg){
        if(ok){var a=L[ctx.pos];ctx.pos++;ctx.add(1);sail(a,L[ctx.pos]);msg.textContent=ctx.pos>=ILES-1?'Bonne réponse : terre en vue !':'Bonne réponse : la pirogue file vers l’île suivante !';}
        else{storms++;storm();msg.textContent='Cyclone ! La bonne réponse est en vert.';}
        state();if(ctx.pos>=ILES-1||storms>=TEMPETES)ctx.k=ctx.n-1;U.nextBtn(ctx,qbox,round);});
    }
    round();
  }});
})();
