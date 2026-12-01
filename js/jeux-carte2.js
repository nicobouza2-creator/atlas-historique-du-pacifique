/* Atlas historique du Pacifique — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Jeux sur la carte (2) : Lieu mystère (vue très serrée qui s'élargit), Conquête (les équipes prennent des zones). */
(function(){
'use strict';
var J=window.JEUX,A=window.ATLAS;if(!J||!J.C||!A||!A.api)return;
var api=A.api,C=J.C,el=J.el,btn=J.btn,shuffle=J.shuffle,esc=C.esc;

/* place la carte pour que le point soit au centre de la zone libre */
function centerOn(p,z,bx){
  api.cam({lon:p[0],lat:p[1],z:z});
  for(var k=0;k<2;k++){var q=api.pt(p[0],p[1]);if(!q)return;var b=[(bx.l+bx.r)/2,(bx.t+bx.b)/2],c=api.inv(C.W()/2+(q[0]-b[0]),C.H()/2+(q[1]-b[1]));if(!c)return;api.cam({lon:c[0],lat:c[1],z:z});}
}
function answers(L,list,fn){var row=el('div');row.style.cssText='display:flex;flex-wrap:wrap;gap:10px;justify-content:center';
  var bs=list.map(function(o){var b=btn(o.t,'',function(){bs.forEach(function(x){x.disabled=true;});fn(o,b,bs);});b.style.fontSize='clamp(17px,1.4vw,22px)';row.appendChild(b);return b;});
  L.msg.innerHTML='';L.msg.appendChild(row);return bs;}
function mark(b,ok){b.style.background=ok?'var(--ok-bg)':'var(--ko-bg)';b.style.borderColor=ok?'var(--ok)':'var(--ko)';}

/* ---------- 3. Lieu mystère ---------- */
J.reg({id:'mystere',groupe:'carte',nom:'Lieu mystère',who:'Seul ou en équipes',
  desc:'La carte montre un tout petit coin du monde, puis s’élargit. Reconnais le lieu le plus tôt possible.',
  icone:'<svg viewBox="0 0 64 64"><circle cx="27" cy="27" r="17"/><path d="M39 39l17 17"/><path d="M18 30c4-6 8 2 12-4s5-6 8-3"/><circle cx="27" cy="27" r="2.5"/></svg>',
  start:function(ctx){
    var pool=C.places(ctx,6);if(pool.length<4)return false;pool=C.cluster(pool,Math.min(6,pool.length));if(pool.length<4)pool=C.places(ctx,6);
    ctx.total=ctx.rounds(6,2);
    J.carte(ctx,function(L){
      api.showEnd(null);api.bare(true);api.hideLabels(true);L.q.innerHTML='Quel est ce lieu ?<small>…</small>';
      C.fit(pool.map(function(p){return [p.lon,p.lat];}),C.box(L));
      var zAll=api.camNow().z,ZS=[27,9,3,1].map(function(f){return Math.min(260,zAll*f);}),PTS=[4,3,2,1];
      pool=pool.filter(function(p){return api.pt(p.lon,p.lat);});
      var s=C.svg(L),bag=[],T=null,step=0,done=true,auto=null;
      function view(){centerOn([T.lon,T.lat],ZS[step],C.box(L));while(s.firstChild)s.removeChild(s.firstChild);
        var q=api.pt(T.lon,T.lat);if(q)C.dot(s,q,'#b0206f',12,null,true);
        L.q.innerHTML='Quel est ce lieu ?'+C.sub(ctx,'Vue '+(step+1)+' sur 4 · encore '+PTS[step]+' point'+(PTS[step]>1?'s':'')+' à gagner');}
      function widen(){if(done)return;if(step<3){step++;view();}else reveal(null);}
      function ask(){
        if(!bag.length)bag=shuffle(pool);T=bag.pop();step=0;done=false;view();
        var opts=shuffle([T].concat(shuffle(pool.filter(function(p){return p!==T;})).slice(0,3)));
        answers(L,opts,function(o,b,bs){mark(b,o===T);if(o!==T)bs.forEach(function(x,i){if(opts[i]===T)mark(x,true);});reveal(o);});
        var w=btn('Élargir la vue','',widen);L.msg.appendChild(w);
        clearInterval(auto);auto=setInterval(widen,ctx.mode==='solo'?9000:12000);
      }
      J.onStop(function(){clearInterval(auto);});
      function reveal(o){
        done=true;clearInterval(auto);var ok=o===T,pts=ok?PTS[step]:0;
        centerOn([T.lon,T.lat],Math.min(ZS[3]*1.6,260),C.box(L));while(s.firstChild)s.removeChild(s.firstChild);
        if(o&&!ok){var qo=api.pt(o.lon,o.lat);if(qo)C.dot(s,qo,'#c5341f',10,o.t);}
        var q=api.pt(T.lon,T.lat);if(q)C.dot(s,q,'#1e7b4f',13,T.t);
        var w=L.msg.querySelector('button:not([disabled])');if(w&&w.textContent==='Élargir la vue')w.remove();
        L.q.innerHTML='C’était : <span style="color:var(--ok)">'+esc(T.t)+'</span>'+C.sub(ctx,'');
        var ch=api.chs()[T.ci],info=el('div','',(ok?'Bravo ! +'+pts+' point'+(pts>1?'s':''):o?'Non, c’était '+T.t+'.':'Personne n’a trouvé : c’était '+T.t+'.')+' · '+C.clean(ch.short));
        info.className=ok?'ok':'ko';L.msg.appendChild(info);J.son(ok);ctx.add(pts);C.nextBtn(L,ctx,ask);
      }
      ask();
    });
  }});

/* ---------- 4. Conquête ---------- */
J.reg({id:'conquete',groupe:'carte',nom:'Conquête',who:'En équipes (2 à 4)',
  desc:'La carte est découpée en territoires. Chaque bonne réponse fait gagner une zone à ton équipe.',
  icone:'<svg viewBox="0 0 64 64"><path d="M6 10h52v44H6z"/><path d="M6 30l16-4 10-16M22 26l8 14 28-6M30 40l-6 14"/><path d="M40 16v14M40 17l9 3-9 3"/></svg>',
  start:function(ctx){
    if(ctx.mode==='solo'){ctx.mode='equipes';ctx.teams=J.teams(2);}
    var pool=C.places(ctx,8),Q=J.qcm(ctx);if(pool.length<5)return false;pool=C.cluster(pool,Math.min(8,pool.length));if(pool.length<5)pool=C.places(ctx,8);
    ctx.total=Math.max(2,Math.round(5*ctx.len))*ctx.teams.length;
    J.carte(ctx,function(L){
      api.showEnd(null);api.bare(true);api.hideLabels(true);L.q.innerHTML='Où est … ? Touche sa zone.<small>…</small>';
      var bx=C.box(L);C.fit(pool.map(function(p){return [p.lon,p.lat];}),bx);bx=C.box(L);
      var md=Math.min(C.W(),C.H()),Z=[],k;
      var order=shuffle(pool).sort(function(a,b){return (b.gold?1:0)-(a.gold?1:0);}).filter(function(p){return C.inside(api.pt(p.lon,p.lat),bx,10);});
      for(k=0;k<4&&Z.length<6;k++)Z=C.spread(order,md*(0.15-k*0.025),12);
      if(Z.length<4)return J.stop();
      Z=Z.map(function(p){return {p:p,own:-1,seen:false};});
      var s=C.svg(L),del=null,vor=null,mode='',target=null,qi=shuffle(Q),bagZ=[];
      function draw(hl){
        while(s.firstChild)s.removeChild(s.firstChild);
        var qs=Z.map(function(z){return api.pt(z.p.lon,z.p.lat);});
        del=d3.Delaunay.from(qs);vor=del.voronoi([0,bx.t-8,C.W(),C.H()]);
        Z.forEach(function(z,i){var col=z.own>=0?ctx.teams[z.own].col:null;
          C.sv(s,'path',{d:vor.renderCell(i),fill:col||'#ffffff','fill-opacity':col?0.42:0.06,stroke:hl&&hl[i]?hl[i]:'#11293a','stroke-width':hl&&hl[i]?5:1.6,'stroke-dasharray':hl&&hl[i]?'':'6 5'});});
        Z.forEach(function(z,i){C.dot(s,qs[i],z.own>=0?ctx.teams[z.own].col:'#ffffff',9,z.seen?z.p.t:null);});
      }
      function score(){ctx.teams.forEach(function(t,i){t.score=Z.filter(function(z){return z.own===i;}).length;});ctx.refresh();}
      function takeable(){var f=Z.filter(function(z){return z.own<0;});return f.length?f:Z.filter(function(z){return z.own!==ctx.ti;});}
      function ask(){
        draw();C.say(L,'');target=null;
        var useQ=Q.length&&ctx.turn%2===1;
        if(!useQ){
          if(!bagZ.length)bagZ=shuffle(Z.filter(function(z){return !z.seen;}).length?Z.filter(function(z){return !z.seen;}):Z);
          target=bagZ.pop();mode='ou';
          L.q.innerHTML='Où est <span style="color:var(--magenta)">'+esc(target.p.t)+'</span> ? Touche sa zone.'+C.sub(ctx,C.clean(api.chs()[target.p.ci].short));
        }else{
          if(!qi.length)qi=shuffle(Q);var it=qi.pop();mode='q';
          L.q.innerHTML=esc(it.q)+C.sub(ctx,'bonne réponse = une zone à prendre');
          var opts=shuffle([{t:it.a,ok:true},{t:it.w[0]},{t:it.w[1]}]);
          answers(L,opts,function(o,b,bs){mark(b,!!o.ok);
            if(o.ok){J.son(true);mode='prendre';var row=el('div','ok','Bonne réponse ! Touche une zone '+(Z.some(function(z){return z.own<0;})?'libre':'adverse')+' pour la prendre.');L.msg.appendChild(row);
              var hl={};takeable().forEach(function(z){hl[Z.indexOf(z)]=ctx.team().col;});draw(hl);}
            else{J.son(false);bs.forEach(function(x,i){if(opts[i].ok)mark(x,true);});L.msg.appendChild(el('div','ko','Raté : pas de zone ce tour-ci.'));C.nextBtn(L,ctx,ask);}
          });
        }
      }
      function end(){score();C.nextBtn(L,ctx,ask);}
      C.tap(L,function(x,y){
        if(!del)return;var i=del.find(x,y),z=Z[i];
        if(mode==='ou'){mode='';var ok=z===target,hl={};hl[Z.indexOf(target)]='#1e7b4f';target.seen=true;
          if(ok&&target.own!==ctx.ti){target.own=ctx.ti;}else if(!ok)hl[i]='#c5341f';
          draw(hl);J.son(ok);C.say(L,ok?'<span class="ok">Bravo, la zone est à vous !</span>':'<span class="ko">Non, '+esc(target.p.t)+' est dans la zone verte.</span>');end();}
        else if(mode==='prendre'){if(takeable().indexOf(z)<0)return;mode='';z.own=ctx.ti;z.seen=true;draw();C.say(L,'<span class="ok">Zone prise : '+esc(z.p.t)+'</span>');end();}
      });
      score();ask();
    });
  }});
})();
