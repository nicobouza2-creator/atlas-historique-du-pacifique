/* Atlas historique du Pacifique — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Jeux du temps (1) : événements datés (frise « Tout en même temps » ou chapitres), Chrono-défi, Avant ou après ? */
(function(){
'use strict';
var J=window.JEUX,A=window.ATLAS;if(!J||!A||!A.api)return;
var api=A.api,el=J.el,btn=J.btn,shuffle=J.shuffle,fr=J.fr;
var st=document.createElement('style');st.textContent=[
'.jt-draw{max-width:820px;margin:0 auto 22px;padding:18px 24px;border:2px solid var(--ink);background:var(--sheet);text-align:center;box-shadow:6px 6px 0 var(--shoal-2)}',
'.jt-draw small{display:block;color:var(--muted);font-size:15px;margin-bottom:4px}',
'.jt-draw b{display:block;font:700 clamp(24px,2.3vw,36px)/1.2 var(--font-display)}',
'.jt-draw p{margin:8px 0 0;font-size:clamp(16px,1.3vw,20px);line-height:1.4}',
'.jt-ends{display:flex;justify-content:space-between;font-weight:700;color:var(--muted);margin:0 0 8px}',
'.jt-line{display:flex;flex-wrap:wrap;gap:10px 0;align-items:stretch}',
'.jt-card{width:clamp(130px,12vw,180px);min-height:118px;padding:10px;border:2px solid var(--ink);background:var(--sheet);display:flex;flex-direction:column;gap:4px;font-size:15px;line-height:1.25}',
'.jt-card img{width:calc(100% + 20px);margin:-10px -10px 4px;height:78px;object-fit:cover;background:var(--shoal)}',
'.jt-draw img{display:block;width:100%;max-height:clamp(120px,22vh,230px);object-fit:cover;margin:0 0 10px;border:1px solid var(--rule)}',
'.jt-card .d{font:700 21px var(--font-display);color:var(--magenta)}.jt-card.ok{border-color:var(--ok);background:var(--ok-bg)}.jt-card.ko{border-color:var(--ko);background:var(--ko-bg)}',
'.jt-slot{width:46px;min-height:118px!important;padding:0!important;border:2px dashed var(--magenta)!important;border-radius:0!important;background:transparent!important;color:var(--magenta)!important;font-weight:700;margin:0 6px}',
'.jt-slot:hover,.jt-slot:focus-visible{background:var(--shoal)!important}.jt-slot[disabled]{visibility:hidden}',
'.jt-msg{min-height:58px;margin:18px 0 0;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;font-size:clamp(18px,1.5vw,24px)}',
'.jt-msg .ok{color:var(--ok);font-weight:700}.jt-msg .ko{color:var(--ko);font-weight:700}',
'.jt-duo{display:grid;grid-template-columns:1fr auto 1fr;gap:clamp(12px,2vw,30px);align-items:center;max-width:1100px;margin:3vh auto 0}',
'.jt-duo .jt-draw{margin:0;min-height:200px;display:flex;flex-direction:column;justify-content:center}',
'.jt-duo .jt-draw .d{font:700 clamp(28px,2.6vw,42px) var(--font-display);color:var(--magenta);margin-top:8px}',
'.jt-ab{display:flex;flex-direction:column;gap:12px}.jt-ab button{font:700 clamp(20px,1.8vw,28px) var(--font-display)!important;min-width:150px;min-height:70px!important}',
'.jt-lives{font-size:20px;color:var(--ko);letter-spacing:4px;text-align:center;margin-top:14px}',
'@media (max-width:760px){.jt-duo{grid-template-columns:1fr}.jt-ab{flex-direction:row;justify-content:center}}'
].join('\n');document.head.appendChild(st);

function hideNums(t){return String(t||'').replace(/\(?\b\d{1,3}(?:[\s  ]\d{3})+\b\)?|\(?\b\d{3,4}\b(?:\s?[-–]\s?\d{2,4})?\)?/g,'…').replace(/\s+([,.])/g,'$1');}
function hideT(t){var h=hideNums(t).replace(/^…\s*[:,–-]?\s*/,'');return h.charAt(0).toUpperCase()+h.slice(1);}
function yTxt(y){if(y<=-10000){var a=2000-y;return 'il y a '+(a>=1e6?(a/1e6).toLocaleString('fr-FR',{maximumFractionDigits:1})+' million'+(a>=2e6?'s':'')+' d’années':fr(Math.round(a/1000)*1000)+' ans');}return y<0?fr(-y)+' av. J.-C.':String(y);}
function dTxt(e){if(e.dates)return e.dates;return e.y1!=null&&e.y1!==e.y0&&e.y0>-10000?yTxt(e.y0)+' – '+yTxt(e.y1):yTxt(e.y0);}
var CODE={monde:'m',pacifique:'p',decouvertes:'d',caledonie:'c'},IMG=window.IMG||{};
function photo(c){var ps=((c&&c.photos)||[]).filter(function(p){return p&&IMG[p.id];});return ps.length?(IMG[ps[0].id].u||IMG[ps[0].id].f):null;}
/* image d'un événement : celle de l'atlas dont la légende partage un nom propre ou un mot rare avec le titre, à la bonne époque, sinon celle du chapitre */
var IDX=null,VIDE={depart:1,chute:1,arrivee:1,premier:1,premiers:1,premiere:1,premieres:1,debut:1,retour:1,grande:1,grands:1,nouveau:1,nouvelle:1,fondation:1,naissance:1};
function toks(s){return (String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{5,}/g)||[]).filter(function(w){return !VIDE[w];});}
function sameAge(c,y){var ys=(String(c).match(/\b(1[0-9]{3}|20[0-9]{2})\b/g)||[]).map(Number);if(!ys.length)return true;if(y<1000)return false;return ys.some(function(x){return Math.abs(x-y)<=60;});}
function imgFor(e){
  if(!IDX){IDX={df:{},im:[]};Object.keys(IMG).forEach(function(k){var t={};toks(k+' '+(IMG[k].c||'')).forEach(function(w){t[w]=1;});IDX.im.push({k:k,t:t});Object.keys(t).forEach(function(w){IDX.df[w]=(IDX.df[w]||0)+1;});});}
  var T=toks(e.t).filter(function(w){return (IDX.df[w]||0)<=10;}),X=toks(e.x||'').filter(function(w){return (IDX.df[w]||0)<=6;}),best=null,bs=1.9;
  IDX.im.forEach(function(m){var s=0;T.forEach(function(w){if(m.t[w])s+=2;});X.forEach(function(w){if(m.t[w])s+=0.5;});if(s>bs&&sameAge(IMG[m.k].c||'',e.y0)){bs=s;best=m.k;}});
  return best?(IMG[best].u||IMG[best].f):null;}
/* événements datés : ceux de la carte « Tout en même temps » (volets d'histoire de l'école), sinon les chapitres datés */
function events(ctx,min){
  var V=api.vol(),code=CODE[V.id],out=[],seen={};
  var S=window.SIMUL&&window.SIMUL.data;
  if(S){
    if(code){out=S.filter(function(e){return e.v===code&&(ctx.scope!=='chapitre'||e.ci===api.ci());});if(out.length<min)out=S.filter(function(e){return e.v===code;});}
    if(out.length<min)out=S.slice();
    out=out.map(function(e){return {t:e.t,x:e.x,y0:e.y0,y1:e.y1,c:code===e.v?V.chapters[e.ci]:null};});
  }
  if(out.length<min){
    var chs=function(v){return (v.chapters||[]).filter(function(c){return c.when&&c.when[0]!=null;}).map(function(c){var p=(c.ph||[])[0];return {t:c.short,x:p?p.txt:'',y0:c.when[0],y1:c.when[1],dates:c.dates,vol:v.title,img:photo(c)};});};
    out=chs(V);if(out.length<min)api.vols().forEach(function(v){if(v!==V)out=out.concat(chs(v));});
  }
  out=out.filter(function(e){var k=e.t.toLowerCase();if(seen[k])return false;seen[k]=1;return true;});
  out.forEach(function(e){if(!e.img)e.img=imgFor(e)||photo(e.c);});return out;
}
function pic(e){var i=document.createElement('img');i.src=e.img;i.alt='';i.loading='lazy';return i;}
function card(e,show,cls){var c=el('div','jt-card'+(cls?' '+cls:''));if(e.img)c.appendChild(pic(e));if(show)c.appendChild(el('span','d',dTxt(e)));c.appendChild(el('b','',show?e.t:hideT(e.t)));return c;}
function drawBox(e,lead){var d=el('div','jt-draw');if(e.img)d.appendChild(pic(e));d.appendChild(el('small','',lead));d.appendChild(el('b','',hideT(e.t)));if(e.x)d.appendChild(el('p','',hideNums(e.x)));return d;}
J.T={photo:photo,events:events,hideNums:hideNums,hideT:hideT,dTxt:dTxt,yTxt:yTxt};

/* ---------- 5. Chrono-défi : poser les événements un par un sur la frise ---------- */
J.reg({id:'chrono',groupe:'temps',nom:'Chrono-défi',who:'Seul ou en équipes',
  desc:'Un événement sort de la pioche, sans sa date. Pose-le au bon endroit sur la frise.',
  icone:'<svg viewBox="0 0 64 64"><path d="M4 44h56"/><path d="M12 40v8M28 40v8M44 40v8"/><rect x="18" y="10" width="20" height="22"/><path d="M28 32v6" stroke-dasharray="2 3"/><path d="M22 18h12M22 24h8"/></svg>',
  start:function(ctx){
    var deck=shuffle(events(ctx,8));if(deck.length<4)return false;
    ctx.total=Math.min(deck.length-1,ctx.rounds(10,3));
    var body=J.page(ctx,'Chrono-défi'),placed=[deck.pop()],c=null;
    function show(last){
      body.innerHTML='';c=deck.pop();
      body.appendChild(drawBox(c,(ctx.who()?ctx.who()+' · ':'')+'Où se place cet événement sur la frise ?'));
      var ends=el('div','jt-ends');ends.appendChild(el('span','','◀ plus ancien'));ends.appendChild(el('span','','plus récent ▶'));body.appendChild(ends);
      var line=el('div','jt-line');body.appendChild(line);var msg=el('div','jt-msg');body.appendChild(msg);
      var slots=[];
      function slot(k){var b=btn('ici','jt-slot',function(){choose(k);});b.setAttribute('aria-label','Placer ici, position '+(k+1));slots.push(b);line.appendChild(b);}
      placed.forEach(function(e,i){slot(i);line.appendChild(card(e,true,e===last?last.res:''));});slot(placed.length);
      function choose(k){
        slots.forEach(function(b){b.disabled=true;});
        var a=placed[k-1],b=placed[k],ok=(!a||a.y0<=c.y0)&&(!b||c.y0<=b.y0);
        c.res=ok?'ok':'ko';var at=0;while(at<placed.length&&placed[at].y0<=c.y0)at++;placed.splice(at,0,c);
        J.son(ok);ctx.add(ok?1:0);
        line.innerHTML='';placed.forEach(function(e){line.appendChild(card(e,true,e===c?c.res:''));});
        msg.innerHTML=ok?'<span class="ok">Bien placé ! +1</span>':'<span class="ko">Non : '+dTxt(c)+'. La carte se range à sa vraie place.</span>';
        var nx=btn(ctx.turn+1<ctx.total&&deck.length?'Événement suivant':'Voir les scores','pri',function(){ctx.next();if(ctx.turn>=ctx.total||!deck.length)J.fin(ctx,'La frise compte '+placed.length+' événements.');else show(c);});
        msg.appendChild(nx);nx.focus();
      }
    }
    show(null);
  }});

/* ---------- 6. Avant ou après ? ---------- */
J.reg({id:'avantapres',groupe:'temps',nom:'Avant ou après ?',who:'Seul ou en équipes',
  desc:'Cet événement s’est-il passé avant ou après celui qu’on connaît déjà ? Tiens la plus longue série.',
  icone:'<svg viewBox="0 0 64 64"><rect x="4" y="16" width="22" height="30"/><rect x="38" y="16" width="22" height="30"/><path d="M30 26h4l-2-4zM30 36h4l-2 4z" fill="currentColor"/></svg>',
  start:function(ctx){
    var pool=events(ctx,8);if(pool.length<4)return false;
    var solo=ctx.mode==='solo',lives=3,bag=shuffle(pool);ctx.total=solo?0:ctx.rounds(0,4);
    var body=J.page(ctx,'Avant ou après ?'),ref=bag.pop();
    function draw(){if(!bag.length)bag=shuffle(pool.filter(function(e){return e!==ref;}));var e=bag.pop();var g=0;while(Math.abs(e.y0-ref.y0)<1&&g++<20){bag.unshift(e);e=bag.pop();}return e;}
    function show(){
      body.innerHTML='';var e=draw();
      var duo=el('div','jt-duo'),L=el('div','jt-draw'),R=drawBox(e,'Cet événement s’est passé…'),ab=el('div','jt-ab');
      if(ref.img)L.appendChild(pic(ref));L.appendChild(el('small','','On sait que :'));L.appendChild(el('b','',ref.t));L.appendChild(el('span','d',dTxt(ref)));
      var ba=btn('◀ Avant','pri',function(){pick(true);}),bp=btn('Après ▶','pri',function(){pick(false);});ab.appendChild(ba);ab.appendChild(bp);
      duo.appendChild(R);duo.appendChild(ab);duo.appendChild(L);body.appendChild(duo);
      var msg=el('div','jt-msg',ctx.who());body.appendChild(msg);
      if(solo)body.appendChild(el('div','jt-lives','Vies : '+'♥ '.repeat(lives)+'♡ '.repeat(3-lives)));
      function pick(av){
        ba.disabled=bp.disabled=true;var ok=av?e.y0<ref.y0:e.y0>ref.y0;
        R.appendChild(el('span','d',dTxt(e)));J.son(ok);ctx.add(ok?1:0);if(!ok)lives--;
        msg.innerHTML=(ok?'<span class="ok">Oui !':'<span class="ko">Non !')+'</span> '+(solo&&ok&&ctx.streak>1?'Série : '+ctx.streak:'');
        ref=e;var over=solo?lives<=0:ctx.turn+1>=ctx.total;
        var nx=btn(over?'Voir les scores':'Suivant','pri',function(){ctx.next();if(over)J.fin(ctx,solo?'Ta plus longue série : '+ctx.best+'.':'');else show();});msg.appendChild(nx);nx.focus();
      }
    }
    show();
  }});
})();
