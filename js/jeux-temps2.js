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
'.jg{max-width:1200px;margin:0 auto}.jg svg{width:100%;height:auto;display:block;border:2px solid var(--ink);background:var(--shoal)}',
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

/* ---------- 8. La grande traversée : la pirogue de la classe avance à chaque bonne réponse ---------- */
var NB=18,SPEC={4:['Courant favorable',2],9:['Tempête',-2],13:['Vent arrière',2]};
J.reg({id:'traversee',groupe:'temps',nom:'La grande traversée',who:'Toute la classe ensemble',
  desc:'Révision coopérative du volet : chaque bonne réponse fait avancer la pirogue de la classe vers l’île d’arrivée.',
  icone:'<svg viewBox="0 0 64 64"><path d="M4 46c6-3 10 3 16 0s10 3 16 0 10 3 16 0 8 2 8 2"/><path d="M14 38h30l-4 6H18z"/><path d="M28 38V12l12 20H28"/><circle cx="54" cy="20" r="5"/></svg>',
  start:function(ctx){
    var Q=J.qcm(ctx),E=T.events(ctx,8);if(Q.length+E.length<6)return false;
    var max=ctx.mode==='solo'?Math.round(14*ctx.len):Math.max(12,Math.round(4*ctx.len)*ctx.teams.length);ctx.total=max;
    var pos=0,qb=shuffle(Q),eb=shuffle(E),body=J.page(ctx,'La grande traversée');
    var Wd=1000,Hd=300,cells=[];for(var i=0;i<=NB;i++){var x=80+i*(Wd-160)/NB,y=Hd/2+Math.sin(i*0.85)*70;cells.push([x,y]);}
    function board(){
      var s='<svg viewBox="0 0 '+Wd+' '+Hd+'" role="img" aria-label="Plateau : case '+pos+' sur '+NB+'">';
      s+='<path d="M'+cells.map(function(c){return c[0]+','+c[1];}).join('L')+'" fill="none" stroke="#11293a" stroke-width="2" stroke-dasharray="6 7"/>';
      s+='<ellipse cx="46" cy="'+cells[0][1]+'" rx="44" ry="34" fill="#eedfa8" stroke="#11293a" stroke-width="2"/><ellipse cx="'+(Wd-40)+'" cy="'+cells[NB][1]+'" rx="52" ry="40" fill="#eedfa8" stroke="#11293a" stroke-width="2"/>';
      s+='<text x="46" y="'+(cells[0][1]+56)+'" text-anchor="middle" font-weight="700" font-size="18" fill="#11293a">Départ</text><text x="'+(Wd-40)+'" y="'+(cells[NB][1]+62)+'" text-anchor="middle" font-weight="700" font-size="18" fill="#11293a">Arrivée</text>';
      cells.forEach(function(c,i){if(!i||i===NB)return;var sp=SPEC[i];s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="17" fill="'+(sp?(sp[1]>0?'#dcf1e5':'#fbe2dc'):'#ffffff')+'" stroke="#11293a" stroke-width="2"/><text x="'+c[0]+'" y="'+(c[1]+6)+'" text-anchor="middle" font-size="16" font-weight="700" fill="#11293a">'+i+'</text>';
        if(sp)s+='<text x="'+c[0]+'" y="'+(c[1]+(i%2?-26:40))+'" text-anchor="middle" font-size="14" fill="'+(sp[1]>0?'#1e7b4f':'#c5341f')+'">'+sp[0]+'</text>';});
      var p=cells[pos];s+='<image href="img/b-kanak.png" x="'+(p[0]-48)+'" y="'+(p[1]-62)+'" width="96" height="68" style="transition:all .6s"/>';
      return s+'</svg>';
    }
    function q(){
      if((ctx.turn%3===2&&eb.length>1)||!qb.length){var a=eb.pop(),b=eb.pop();if(!eb.length)eb=shuffle(E);if(Math.abs(a.y0-b.y0)<1)return q();
        return {q:'Qu’est-ce qui s’est passé en premier ?',opts:shuffle([{t:T.hideT(a.t),ok:a.y0<b.y0},{t:T.hideT(b.t),ok:b.y0<a.y0}]),info:a.t+' : '+T.dTxt(a)+' · '+b.t+' : '+T.dTxt(b)};}
      var it=qb.pop();if(!qb.length)qb=shuffle(Q);return {q:it.q,opts:shuffle([{t:it.a,ok:true},{t:it.w[0]},{t:it.w[1]}])};
    }
    function show(note){
      body.innerHTML='';var g=el('div','jg');g.innerHTML=board();body.appendChild(g);
      var left=max-ctx.turn,head=el('p','','Case '+pos+' sur '+NB+' · questions restantes : '+left+(ctx.who()?' · '+ctx.who():''));head.style.cssText='margin:10px 0 0;font-weight:700';g.appendChild(head);
      if(note){var n=el('p','',note);n.style.margin='4px 0 0';g.appendChild(n);}
      var it=q(),box=el('div','jg-q');box.appendChild(el('b','',it.q));var row=el('div','row');box.appendChild(row);g.appendChild(box);var msg=el('div','jt-msg');g.appendChild(msg);
      var bs=it.opts.map(function(o){var b=btn(o.t,'',function(){bs.forEach(function(x,k){x.disabled=true;if(it.opts[k].ok)x.classList.add('ok');});
        var ok=!!o.ok,mv=0,txt;if(!ok)b.classList.add('ko');
        if(ok){mv=1+Math.floor(Math.random()*3);txt='<span class="ok">Bonne réponse !</span> Le dé donne '+mv+'.';}else{mv=pos>0?-1:0;txt='<span class="ko">Raté.</span> '+(mv?'La houle fait reculer d’une case.':'La pirogue reste au port.');}
        pos=Math.max(0,Math.min(NB,pos+mv));var sp=SPEC[pos];if(sp&&pos<NB){pos=Math.max(0,Math.min(NB,pos+sp[1]));txt+=' '+sp[0]+' : '+(sp[1]>0?'+':'')+sp[1]+' cases !';}
        if(it.info)txt+=' <small>'+it.info.replace(/</g,'&lt;')+'</small>';
        J.son(ok);ctx.add(ok?1:0);msg.innerHTML=txt;g.querySelector('svg').outerHTML=board();
        var end=pos>=NB||ctx.turn+1>=max;
        var nx=btn(end?'Fin de la traversée':'Question suivante','pri',function(){ctx.next();if(end)J.fin(ctx,pos>=NB?'La pirogue est arrivée ! Bravo à toute la classe.':'Il restait '+(NB-pos)+' case'+(NB-pos>1?'s':'')+' : on retente la traversée ?');else show();});msg.appendChild(nx);nx.focus();});
        row.appendChild(b);return b;});
    }
    show('La classe doit atteindre l’île d’arrivée avant la fin des questions. Bonne réponse : on lance le dé (1 à 3 cases).');
  }});
})();
