/* Atlas historique du Pacifique — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Jeux du temps (2) : Qui suis-je ? (indices du plus dur au plus facile, image qui se dévoile), La grande traversée (plateau coopératif). */
(function(){
'use strict';
var J=window.JEUX,A=window.ATLAS;if(!J||!J.T||!A||!A.api)return;
var api=A.api,el=J.el,btn=J.btn,shuffle=J.shuffle,T=J.T,IMG=window.IMG||{};
var st=document.createElement('style');st.textContent=[
'.jq{display:grid;grid-template-columns:minmax(220px,38%) 1fr;gap:clamp(14px,2.4vw,36px);max-width:1200px;margin:0 auto}',
'.jq-pic{border:2px solid var(--ink);background:var(--shoal);overflow:hidden;aspect-ratio:4/3;display:flex;align-items:center;justify-content:center}',
'.jq-pic img{width:100%;height:100%;object-fit:cover;transition:filter .8s}',
'.jq ol{margin:0 0 14px;padding:0;list-style:none;display:grid;gap:8px}',
'.jq li{padding:10px 14px;border:2px solid var(--rule);background:var(--sheet);font-size:clamp(16px,1.3vw,21px);line-height:1.4}',
'.jq li span{font:700 14px var(--font-body);color:var(--magenta);display:block}',
'.jq-ans{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.jq-ans button{min-height:62px!important;font-size:clamp(17px,1.4vw,22px)!important;text-align:left}',
'.jq-ans button.ok{background:var(--ok-bg);border-color:var(--ok)}.jq-ans button.ko{background:var(--ko-bg);border-color:var(--ko)}',
'.jg{max-width:1200px;margin:0 auto}.jg svg{width:100%;height:auto;max-height:52vh;display:block;border:2px solid var(--ink);background:var(--shoal)}',
'.jg-q{margin-top:16px;padding:14px 18px;border:2px solid var(--ink);background:var(--sheet)}',
'.jg-q b{display:block;font:700 clamp(19px,1.7vw,27px)/1.3 var(--font-display);margin-bottom:10px}',
'.jg-q .row{display:flex;flex-wrap:wrap;gap:10px}.jg-q .row button{font-size:clamp(16px,1.3vw,20px)!important;text-align:left;flex:1 1 260px}',
'.jg-q .row button.ok{background:var(--ok-bg);border-color:var(--ok)}.jg-q .row button.ko{background:var(--ko-bg);border-color:var(--ko)}',
'@media (max-width:760px){.jq{grid-template-columns:1fr}.jq-ans{grid-template-columns:1fr}}'
].join('\n');document.head.appendChild(st);
function nrm(s){return String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();}

/* ---------- 7. Qui suis-je ? ---------- */
function items(ctx){
  function of(v,ci){var c=v.chapters[ci],ph=(c.ph||[]).filter(function(p){return p.txt;});if(ph.length<3||!c.short)return null;
    var pic=(c.photos||[]).map(function(p){return IMG[p.id];}).filter(Boolean)[0];return {c:c,ph:ph,pic:pic,ans:c.short,vol:v};}
  var V=api.vol(),o=[];V.chapters.forEach(function(c,i){var it=of(V,i);if(it&&(ctx.scope!=='chapitre'||i===api.ci()))o.push(it);});
  var all=[];api.vols().forEach(function(v){v.chapters.forEach(function(c,i){var it=of(v,i);if(it)all.push(it);});});
  return {play:o.length?o:all,names:V.chapters.length>=4?V.chapters.map(function(c){return c.short;}):all.map(function(x){return x.ans;})};
}
/* on cache dans les indices les mots du nom à deviner (et les dates si l'indice est trop facile) */
function mask(txt,ans){var w=nrm(ans).split(/[^a-z0-9]+/).filter(function(x){return x.length>=4&&!/^(dans|pour|avec|vers|plus|leur|entre|sous|apres|avant)$/.test(x);});
  return String(txt).split(/(\s+|[,.;:!?()«»’'"-])/).map(function(tok){var n=nrm(tok);return w.some(function(x){return n.length>=4&&(n.indexOf(x)===0||x.indexOf(n)===0);})?'…':tok;}).join('');}
J.reg({id:'quisuisje',groupe:'temps',nom:'Qui suis-je ?',who:'Seul ou en équipes',
  desc:'Des indices, du plus difficile au plus facile, et une image qui se dévoile. Trouve vite : ça rapporte plus.',
  icone:'<svg viewBox="0 0 64 64"><rect x="6" y="8" width="30" height="40"/><circle cx="21" cy="24" r="7"/><path d="M11 44c2-8 18-8 20 0"/><path d="M44 18c0-6 12-6 12 1 0 5-6 5-6 11M50 38v2"/></svg>',
  start:function(ctx){
    var D=items(ctx);if(!D.play.length)return false;
    ctx.total=ctx.rounds(6,2);var bag=[],body=J.page(ctx,'Qui suis-je ?'),PTS=[4,3,2,1],BL=[26,14,6,0];
    function show(){
      if(!bag.length)bag=shuffle(D.play);var it=bag.pop(),n=it.ph.length,k=0,done=false;
      var idx=[n-1,Math.floor(n/2),1,0].filter(function(v,i,a){return a.indexOf(v)===i;}),clues=idx.map(function(i,j){var p=it.ph[i];return mask((j<2?T.hideNums(p.era):p.era)+' — '+T.hideNums(p.txt),it.ans);});
      while(clues.length<4)clues.push(null);
      body.innerHTML='';var g=el('div','jq'),L=el('div'),R=el('div');g.appendChild(L);g.appendChild(R);body.appendChild(g);
      var pic=el('div','jq-pic');L.appendChild(pic);var im=null;
      if(it.pic){im=document.createElement('img');im.alt='Image à deviner';im.src=it.pic.f;pic.appendChild(im);}else pic.appendChild(el('span','','pas d’image'));
      R.appendChild(el('p','',(ctx.who()?ctx.who()+' · ':'')+'De quoi, de qui, de quel moment parle-t-on ?')).style.cssText='margin:0 0 8px;color:var(--muted)';
      var ol=el('ol');R.appendChild(ol);
      var others=shuffle(D.names.filter(function(x){return x!==it.ans;})).slice(0,3),opts=shuffle([it.ans].concat(others)),ans=el('div','jq-ans'),bs=[];
      opts.forEach(function(o){var b=btn(o,'',function(){pick(o,b);});bs.push(b);ans.appendChild(b);});
      var more=btn('Indice suivant','',reveal),msg=el('div','jt-msg');
      R.appendChild(ans);R.appendChild(msg);msg.appendChild(more);
      function reveal(){if(done)return;if(k>=4||!clues[k]){k=4;}else{var li=el('li');li.appendChild(el('span','','Indice '+(k+1)+' · '+PTS[k]+' point'+(PTS[k]>1?'s':'')));li.appendChild(document.createTextNode(clues[k]));ol.appendChild(li);k++;}
        if(im)im.style.filter='blur('+BL[Math.min(3,k-1)]+'px)';if(k>=4||!clues[k])more.remove();}
      function pick(o,b){if(done)return;done=true;bs.forEach(function(x){x.disabled=true;if(x.textContent===it.ans)x.classList.add('ok');});
        var ok=o===it.ans,pts=ok?PTS[Math.max(0,k-1)]:0;if(!ok)b.classList.add('ko');if(im)im.style.filter='none';
        J.son(ok);ctx.add(pts);more.remove();
        msg.innerHTML=(ok?'<span class="ok">Bravo ! +'+pts+'</span>':'<span class="ko">Non, c’était « '+it.ans+' ».</span>')+(it.pic&&it.pic.c?' <small>'+String(it.pic.c).replace(/</g,'&lt;')+'</small>':'');
        var nx=btn(ctx.turn+1<ctx.total?'Suivant':'Voir les scores','pri',function(){ctx.next();if(ctx.turn>=ctx.total)J.fin(ctx);else show();});msg.appendChild(nx);nx.focus();}
      reveal();
    }
    show();
  }});

/* ---------- 8. La grande traversée : la pirogue de la classe va d'île en île (plateau illustré repris de l'autre version) ---------- */
var ILES=13,TEMP=3,NS='http://www.w3.org/2000/svg';
var DECOR=['l-atoll','l-cocoteraie','l-volcan','l-mangrove','l-recif','m-tiki','l-plage','l-tribu','l-montagne','l-foret','m-moai','l-station','l-grande-case','l-campement'];
var NON={'l-bataille':1,'l-champignon':1,'l-tranchee':1,'l-cyclone':1,'l-bagne':1,'l-mur-berlin':1,'l-debarquement':1,'l-pearl-harbor':1},NCV={pacifique:1,caledonie:1,geonc:1,nickel:1,emc:1};
function spr(k){return api.spr?api.spr(k):null;}
function sv(t,a,p){var e=document.createElementNS(NS,t);Object.keys(a||{}).forEach(function(k){e.setAttribute(k,a[k]);});if(p)p.appendChild(e);return e;}
function boatOf(V){var n={};V.chapters.forEach(function(c){(c.routes||[]).forEach(function(r){if(r.sp&&!/^[slm]-/.test(r.sp))n[r.sp]=(n[r.sp]||0)+1;});});
  var k=Object.keys(n).sort(function(a,b){return n[b]-n[a];})[0];return (k&&spr(k))||spr(V.id==='monde'?'radeau':'kanak')||'img/b-kanak.png';}
st.textContent+='\n.jg-st{display:flex;flex-wrap:wrap;gap:8px 24px;align-items:center;margin:10px 0 0;font-weight:700;font-size:clamp(16px,1.3vw,20px)}.jg-st img{width:34px;height:34px;opacity:.25;filter:grayscale(1)}.jg-st img.on{opacity:1;filter:none}'+
  '\n.jg text.nm{font:700 15px var(--font-body);fill:#11293a;paint-order:stroke;stroke:#fff;stroke-width:4px}.jg text.nm.vu{fill:#b0206f}.jg.shake{animation:actShake .5s}';
J.reg({id:'traversee',groupe:'temps',nom:'La grande traversée',who:'Toute la classe ensemble',
  desc:'Révision coopérative du volet : la pirogue de la classe va d’île en île à chaque bonne réponse. Trois cyclones et le voyage s’arrête.',
  icone:'<svg viewBox="0 0 64 64"><path d="M4 46c6-3 10 3 16 0s10 3 16 0 10 3 16 0 8 2 8 2"/><path d="M14 38h30l-4 6H18z"/><path d="M28 38V12l12 20H28"/><circle cx="54" cy="20" r="5"/></svg>',
  start:function(ctx){
    var Q=J.qcm(ctx),E=T.events(ctx,8);if(Q.length+E.length<6)return false;
    var V=api.vol(),qb=shuffle(Q),eb=shuffle(E),pos=0,storms=0,body=J.page(ctx,'La grande traversée'),i;ctx.total=0;
    /* escales : lieux du volet dans l'ordre du récit, avec leur petite image si elle existe */
    var P=J.C?J.C.places({scope:'volet'},1):[],stops=[],vu={},cyc=0;
    for(i=0;i<ILES;i++)stops.push({p:P.length>=ILES?P[Math.round(i*(P.length-1)/(ILES-1))]:(P[i]||null)});
    stops.forEach(function(s,k){var ic=s.p&&s.p.ic;if(!(ic&&/^[lm]-/.test(ic)&&!NON[ic]&&!vu[ic]&&spr(ic))){if(k===ILES-1&&NCV[V.id])ic='m-phare-amedee';else{do{ic=DECOR[cyc++%DECOR.length];}while((k&&ic===stops[k-1].ic)||(vu[ic]&&cyc<60));}}s.ic=ic;vu[ic]=1;});
    var XY=[];for(i=0;i<7;i++)XY.push([105+i*165,110+(i%2?24:-6)]);for(i=0;i<6;i++)XY.push([1015-i*163,300+(i%2?-18:8)]);
    var wrap=el('div','jg'),svg=sv('svg',{viewBox:'0 0 1200 410',role:'img','aria-label':'Plateau de la traversée'},wrap),defs=sv('defs',{},svg);
    var lg=sv('linearGradient',{id:'jgSea',x1:0,y1:0,x2:0,y2:1},defs);sv('stop',{offset:0,'stop-color':'#d7eef3'},lg);sv('stop',{offset:1,'stop-color':'#a7d6e3'},lg);
    var rg=sv('radialGradient',{id:'jgLag'},defs);sv('stop',{offset:0,'stop-color':'#effcf8'},rg);sv('stop',{offset:.65,'stop-color':'#9be0d6'},rg);sv('stop',{offset:1,'stop-color':'#9be0d6','stop-opacity':0},rg);
    var pt=sv('pattern',{id:'jgWave',width:64,height:34,patternUnits:'userSpaceOnUse'},defs);sv('path',{d:'M4 20 q8 -7 16 0 t16 0',fill:'none',stroke:'#fff','stroke-width':1.6,opacity:.55},pt);
    sv('rect',{width:1200,height:410,fill:'url(#jgSea)'},svg);sv('rect',{width:1200,height:410,fill:'url(#jgWave)'},svg);
    function seg(k){var p0=XY[k-1]||XY[k],p1=XY[k],p2=XY[k+1],p3=XY[k+2]||XY[k+1];return ' C'+(p1[0]+(p2[0]-p0[0])/6)+' '+(p1[1]+(p2[1]-p0[1])/6)+' '+(p2[0]-(p3[0]-p1[0])/6)+' '+(p2[1]-(p3[1]-p1[1])/6)+' '+p2[0]+' '+p2[1];}
    var d='M'+XY[0][0]+' '+XY[0][1];for(i=0;i<ILES-1;i++)d+=seg(i);
    var road=sv('path',{d:d,fill:'none',stroke:'#11293a','stroke-width':2.2,'stroke-dasharray':'2 9','stroke-linecap':'round',opacity:.7},svg);
    stops.forEach(function(s,k){var big=k===ILES-1,g=sv('g',{transform:'translate('+XY[k][0]+','+XY[k][1]+') scale('+(big?1.3:1)+')'},svg);
      sv('ellipse',{cx:0,cy:30,rx:66,ry:22,fill:'url(#jgLag)'},g);var im=sv('image',{x:-46,y:-54,width:92,height:92},g);im.setAttribute('href',spr(s.ic)||'');
      if(big){var f=sv('g',{transform:'translate(30,-58)'},g);sv('path',{d:'M0 0 V34',stroke:'#11293a','stroke-width':2.5},f);sv('path',{d:'M0 0 L24 7 L0 14 Z',fill:'#b0206f'},f);}
      var nm=s.p?s.p.t:'';if(nm.length>22)nm=nm.slice(0,21)+'…';s.tx=sv('text',{y:62,'text-anchor':'middle','class':'nm'},g);s.tx.textContent=big&&!nm?'Arrivée':nm;});
    var L=[0];for(i=1;i<ILES;i++){var tp=sv('path',{d:'M'+XY[0][0]+' '+XY[0][1]+d.split(' C').slice(1,i+1).map(function(x){return ' C'+x;}).join('')},svg);L.push(tp.getTotalLength());tp.remove();}
    var TOT=road.getTotalLength(),wake=sv('path',{d:d,fill:'none',stroke:'#b0206f','stroke-width':5,'stroke-linecap':'round','stroke-dasharray':TOT,'stroke-dashoffset':TOT,opacity:.85},svg);
    var boat=sv('g',{},svg),bi=sv('image',{x:-92,y:-18,width:74,height:74},boat);bi.setAttribute('href',boatOf(V));
    function put(l){var q=road.getPointAtLength(l);boat.setAttribute('transform','translate('+q.x+','+q.y+')');wake.setAttribute('stroke-dashoffset',TOT-l);}
    var raf=0;J.onStop(function(){cancelAnimationFrame(raf);});
    function sail(a,b){cancelAnimationFrame(raf);var t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/1300),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;put(a+(b-a)*e);if(k<1)raf=requestAnimationFrame(f);})(t0);}
    put(0);
    var stl=el('div','jg-st'),where=el('span'),cy=el('span');stl.appendChild(where);stl.appendChild(cy);
    for(i=0;i<TEMP;i++){var ci=document.createElement('img');ci.src=spr('l-cyclone')||'';ci.alt='';cy.appendChild(ci);}
    function state(){var s=stops[pos];where.textContent='Escale '+(pos+1)+' sur '+ILES+(s.p?' : '+s.p.t:'')+(ctx.who()?' · '+ctx.who():'');
      [].forEach.call(cy.children,function(im,k){im.classList.toggle('on',k<storms);});cy.title=storms+' cyclone(s) sur '+TEMP;stops.forEach(function(s,k){s.tx.setAttribute('class','nm'+(k<=pos?' vu':''));});}
    function q(){
      if((ctx.turn%3===2&&eb.length>1)||!qb.length){var a=eb.pop(),b=eb.pop();if(eb.length<2)eb=shuffle(E);if(Math.abs(a.y0-b.y0)<1)return q();
        return {q:'Qu’est-ce qui s’est passé en premier ?',opts:shuffle([{t:T.hideT(a.t),ok:a.y0<b.y0},{t:T.hideT(b.t),ok:b.y0<a.y0}]),info:a.t+' : '+T.dTxt(a)+' · '+b.t+' : '+T.dTxt(b)};}
      var it=qb.pop();if(!qb.length)qb=shuffle(Q);return {q:it.q,opts:shuffle([{t:it.a,ok:true},{t:it.w[0]},{t:it.w[1]}])};
    }
    var qbox=el('div');
    function show(){
      body.innerHTML='';body.appendChild(wrap);body.appendChild(stl);body.appendChild(qbox);state();qbox.innerHTML='';
      var it=q(),box=el('div','jg-q');box.appendChild(el('b','',it.q));var row=el('div','row');box.appendChild(row);qbox.appendChild(box);var msg=el('div','jt-msg');qbox.appendChild(msg);
      var bs=it.opts.map(function(o){var b=btn(o.t,'',function(){bs.forEach(function(x,k){x.disabled=true;if(it.opts[k].ok)x.classList.add('ok');});
        var ok=!!o.ok,txt;if(!ok)b.classList.add('ko');
        if(ok){var a=L[pos];pos++;sail(a,L[pos]);txt='<span class="ok">Bonne réponse !</span> Cap sur l’île suivante.';}
        else{storms++;wrap.classList.remove('shake');void wrap.offsetWidth;wrap.classList.add('shake');txt='<span class="ko">Raté : un cyclone !</span> ('+storms+' sur '+TEMP+')';}
        if(it.info)txt+=' <small>'+it.info.replace(/</g,'&lt;')+'</small>';
        J.son(ok);ctx.add(ok?1:0);state();msg.innerHTML=txt;
        var end=pos>=ILES-1||storms>=TEMP;
        var nx=btn(end?'Fin de la traversée':'Question suivante','pri',function(){ctx.next();if(end)J.fin(ctx,pos>=ILES-1?'Terre en vue ! La pirogue est arrivée au bout du voyage. Bravo à toute la classe.':'Trois cyclones : la pirogue s’abrite sur l’île '+(pos+1)+' sur '+ILES+'. On retente la traversée ?');else show();});msg.appendChild(nx);nx.focus();});
        row.appendChild(b);return b;});
    }
    show();
  }});
})();
