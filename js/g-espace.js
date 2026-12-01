/* Atlas de géographie — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Espace géo : programmes de l’école et du collège (ce que l’atlas couvre), outil « Ma commune » (carte des 33 communes,
   fiche de chaque commune, choix de la commune utilisée par le volet « lieux »), jeu « Où est cette commune ? », suite du chantier.
   window.GCOMEX[nom] (facultatif) : exemples précis pour la classe, ajoutés commune par commune. Test : window.__geo(onglet). */
(function(){
'use strict';
var A=window.ATLAS,G=window.GEOPROG,C=window.GCOM||[];if(!A||!A.api||!G)return;
var api=A.api,st={tab:'prog',niv:'cm1',com:null,quiz:null},ov=null;
var PRN={nord:'Province Nord',sud:'Province Sud',iles:'Îles Loyauté'},PCO={nord:'#86efac',sud:'#7cb7ff',iles:'#ffd166'};
var STN={ok:'couvert',part:'en partie',todo:'à faire'};
function fr(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var moi='Pouembout';try{moi=localStorage.getItem('geo-commune')||moi;}catch(e){}
st.com=moi;

var css=document.createElement('style');
css.textContent='.geo-home{display:flex;gap:14px;align-items:center;width:100%;margin:10px 0 0;padding:14px 18px;border-radius:16px;border:2px solid var(--gold,#ffd166);background:rgba(255,209,102,.12);color:inherit;font:inherit;text-align:left;cursor:pointer;min-height:64px}'+
'.geo-home .ic{font-size:30px}.geo-home b{display:block;font:700 19px/1.2 var(--font-display)}.geo-home small{color:var(--muted);font-size:14px}'+
'.geo-ov{position:fixed;inset:0;z-index:20000;background:var(--bg,#061424);color:var(--ink,#f4f0e6);display:flex;flex-direction:column;font-family:var(--font-body)}'+
'.geo-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:10px 14px;border-bottom:1px solid var(--line);background:var(--panel)}'+
'.geo-bar b{font:700 18px var(--font-display);margin-right:10px}.geo-bar button{min-height:46px;padding:6px 14px;border-radius:12px;border:2px solid var(--line);background:var(--panel-2);color:var(--ink);font:600 15px var(--font-body);cursor:pointer}'+
'.geo-bar button[aria-pressed=true]{border-color:var(--gold);color:var(--gold)}.geo-bar .x{margin-left:auto}'+
'.geo-sc{flex:1;overflow:auto;padding:16px clamp(12px,3vw,32px) 40px}.geo-sc h1{font:700 24px/1.2 var(--font-display);margin:0 0 4px}.geo-sc h2{font:700 18px/1.3 var(--font-display);margin:22px 0 8px;color:var(--gold)}'+
'.geo-sub{color:var(--muted);margin:0 0 12px;max-width:900px}.geo-lv{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}'+
'.geo-lv button{min-height:44px;padding:4px 12px;border-radius:999px;border:2px solid var(--line);background:var(--panel);color:var(--ink);font:600 14px var(--font-body);cursor:pointer}.geo-lv button[aria-pressed=true]{background:var(--gold);color:#061424;border-color:var(--gold)}'+
'.geo-st{display:grid;gap:8px;margin:0;padding:0;list-style:none;max-width:1000px}.geo-st li{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 12px;border-radius:12px;background:var(--panel);border:1px solid var(--line)}'+
'.geo-st .t{flex:1 1 320px}.geo-st small{display:block;color:var(--muted)}.geo-b{font:700 12px var(--font-body);padding:3px 9px;border-radius:999px;white-space:nowrap}'+
'.geo-b.ok{background:#1f6f45;color:#dfffe9}.geo-b.part{background:#7a5a12;color:#fff2cf}.geo-b.todo{background:#3a4552;color:#d6dde5}'+
'.geo-go{min-height:40px;padding:4px 12px;border-radius:10px;border:2px solid var(--gold);background:none;color:var(--gold);font:600 14px var(--font-body);cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}'+
'.geo-cnt{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 4px}.geo-cnt span{padding:6px 12px;border-radius:10px;background:var(--panel)}'+
'.geo-com{display:grid;grid-template-columns:minmax(280px,1.5fr) minmax(260px,1fr);gap:16px;align-items:start}@media (max-width:820px){.geo-com{grid-template-columns:1fr}}'+
'.geo-map{width:100%;height:auto;background:#0b2a45;border-radius:14px;touch-action:manipulation}.geo-map path{stroke:#061424;stroke-width:.6;cursor:pointer;transition:fill-opacity .15s}'+
'.geo-map path:hover{fill-opacity:1}.geo-map path.sel{stroke:#fff;stroke-width:2.2}.geo-map path.ok{fill:#3ecf7c!important;fill-opacity:1}.geo-map path.ko{fill:#e5534b!important;fill-opacity:1}'+
'.geo-card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px}.geo-card h3{font:700 22px var(--font-display);margin:0 0 6px}'+
'.geo-card dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:8px 0}.geo-card dt{color:var(--muted)}.geo-card dd{margin:0;font-weight:600}'+
'.geo-sc select{min-height:44px;width:100%;font:inherit;border-radius:10px;padding:4px 8px;background:var(--panel-2);color:var(--ink);border:2px solid var(--line)}'+
'.geo-big{min-height:50px;padding:8px 18px;border-radius:12px;border:0;background:var(--gold);color:#061424;font:700 16px var(--font-body);cursor:pointer;margin-top:8px}'+
'.geo-msg{min-height:1.5em;font-weight:700;margin:8px 0}.geo-msg.good{color:#7be0a0}.geo-msg.bad{color:#ffa59b}.geo-q{font:700 22px var(--font-display);margin:6px 0}';
document.head.appendChild(css);

/* ---------- carte SVG des communes ---------- */
var BB=(function(){var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;C.forEach(function(c){c.r.forEach(function(r){r.forEach(function(p){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);});});});return [x0,x1,y0,y1];})();
var KX=Math.cos(21.5*Math.PI/180),SC=600/((BB[1]-BB[0])*KX),VW=600,VH=Math.round((BB[3]-BB[2])*SC)+8;
function px(p){return ((p[0]-BB[0])*KX*SC+4).toFixed(1)+','+((BB[3]-p[1])*SC+4).toFixed(1);}
function svg(mode){
  return '<svg class="geo-map" viewBox="0 0 '+(VW+8)+' '+VH+'" role="img" aria-label="Carte des 33 communes de Nouvelle-Calédonie">'+C.map(function(c){
    var d=c.r.map(function(r){return 'M'+r.map(px).join('L')+'Z';}).join('');
    return '<path data-com="'+esc(c.n)+'" d="'+d+'" fill="'+PCO[c.prov]+'" fill-opacity="'+(mode==='quiz'?0.45:0.7)+'"'+(mode!=='quiz'&&c.n===st.com?' class="sel"':'')+'><title>'+(mode==='quiz'?'':esc(c.n))+'</title></path>';
  }).join('')+'</svg>';
}
function fiche(n){
  var c=C.filter(function(x){return x.n===n;})[0];if(!c)return '';
  var rg=C.indexOf(c)+1,tot=C.reduce(function(a,x){return a+x.pop;},0),ex=(window.GCOMEX||{})[n];
  return '<div class="geo-card"><h3>'+esc(c.n)+'</h3><dl><dt>Province</dt><dd>'+PRN[c.prov]+'</dd><dt>Habitants (2025)</dt><dd>'+fr(c.pop)+'</dd>'+
   '<dt>Rang</dt><dd>'+(rg===1?'1re':rg+'e')+' commune sur 33</dd><dt>Part du pays</dt><dd>'+(c.pop/tot*100).toFixed(1).replace('.',',')+' % des habitants</dd>'+
   '<dt>Surface</dt><dd>environ '+fr(c.km2)+' km²</dd><dt>Densité</dt><dd>environ '+fr(Math.round(c.pop/c.km2))+' hab./km²</dd></dl>'+
   (ex?'<h2 style="margin-top:10px">Exemples pour la classe</h2><ul>'+ex.map(function(e){return '<li>'+esc(e)+'</li>';}).join('')+'</ul>':
    '<p class="geo-sub">Exemples précis pour la classe (paysages, activités, tourisme, risques) : en préparation, commune par commune.</p>')+
   '<button type="button" class="geo-big" data-b="moi">'+(n===moi?'✓ C’est ma commune':'C’est ma commune')+'</button><div class="geo-msg" id="geoMsg"></div></div>';
}

/* ---------- onglets ---------- */
var TABS=[['prog','Programmes'],['com','Ma commune'],['quiz','Où est cette commune ?'],['suite','Suite du chantier']];
function vIndex(id){var vs=api.vols();for(var i=0;i<vs.length;i++)if(vs[i].id===id)return i;return -1;}
function lien(l){
  var id=l[0],n=l[1];
  if(/^P:/.test(id)){id=id.slice(2);return '<a class="geo-go" href="'+G.PAC+'#'+id+'" target="_blank" rel="noopener">Atlas du Pacifique ↗</a>';}
  var i=vIndex(id);if(i<0)return '';
  return '<button type="button" class="geo-go" data-go="'+i+'" data-ci="'+(n-1)+'">▶ '+esc(api.vols()[i].title)+' · ch. '+n+'</button>';
}
function prog(){
  var N=G.NIV.filter(function(x){return x.id===st.niv;})[0]||G.NIV[0],k={ok:0,part:0,todo:0},all={ok:0,part:0,todo:0};
  G.NIV.forEach(function(x){x.th.forEach(function(t){t.s.forEach(function(s){all[s[1]]++;});});});
  N.th.forEach(function(t){t.s.forEach(function(s){k[s[1]]++;});});
  return '<h1>Toute la géographie, de l’école au collège</h1><p class="geo-sub">Les notions des programmes, sous-thème par sous-thème, et ce que l’atlas couvre déjà. Ensemble : '+all.ok+' couverts, '+all.part+' en partie, '+all.todo+' à faire.</p>'+
   '<div class="geo-lv">'+G.NIV.map(function(x){return '<button type="button" data-niv="'+x.id+'" aria-pressed="'+(x.id===N.id)+'">'+esc(x.k==='École'?x.t.split(' (')[0].split(' ·')[0]:x.t.split(' (')[0])+'</button>';}).join('')+'</div>'+
   '<h2 style="margin-top:12px">'+esc(N.t)+'</h2><div class="geo-cnt"><span>✅ '+k.ok+' couvert(s)</span><span>🟨 '+k.part+' en partie</span><span>⬜ '+k.todo+' à faire</span></div>'+
   N.th.map(function(t){return '<h2>'+esc(t.t)+'</h2><ul class="geo-st">'+t.s.map(function(s){
     return '<li><span class="t">'+esc(s[0])+(s[3]?'<small>'+esc(s[3])+'</small>':'')+'</span><span class="geo-b '+s[1]+'">'+STN[s[1]]+'</span>'+(s[2]||[]).map(lien).join('')+'</li>';}).join('')+'</ul>';}).join('');
}
function com(){
  return '<h1>Ma commune</h1><p class="geo-sub">Touche une commune sur la carte (ou choisis-la dans la liste) pour voir sa fiche. « C’est ma commune » règle le chapitre 1 du volet « Découvrir les lieux où j’habite ». Populations : recensement 2025.</p>'+
   '<div class="geo-com"><div>'+svg('com')+'<p class="geo-sub" style="margin-top:6px">🟩 Province Nord · 🟦 Province Sud · 🟨 Îles Loyauté. Contours : Géorep (simplifiés).</p></div><div><label class="geo-sub" for="geoSel">Commune</label><select id="geoSel">'+
   C.slice().sort(function(a,b){return a.n.localeCompare(b.n,'fr');}).map(function(c){return '<option'+(c.n===st.com?' selected':'')+'>'+esc(c.n)+'</option>';}).join('')+'</select><div id="geoFiche" style="margin-top:12px">'+fiche(st.com)+'</div></div></div>';
}
function quizNext(){var q=st.quiz;q.cur=q.pool.splice(Math.floor(Math.random()*q.pool.length),1)[0];q.tries=0;}
function quiz(){
  if(!st.quiz){st.quiz={n:0,ok:0,pool:C.map(function(c){return c.n;})};quizNext();}
  var q=st.quiz;
  if(q.n>=10)return '<h1>Où est cette commune ?</h1><p class="geo-q">Score : '+q.ok+' sur 10</p><p class="geo-sub">'+(q.ok>=8?'Bravo, tu connais très bien la carte !':q.ok>=5?'Pas mal : rejoue pour progresser.':'Regarde la carte de « Ma commune », puis rejoue.')+'</p><button type="button" class="geo-big" data-b="rejouer">Rejouer</button>';
  return '<h1>Où est cette commune ?</h1><p class="geo-sub">Touche la commune demandée. Question '+(q.n+1)+' sur 10 · score '+q.ok+'.</p><p class="geo-q">📍 '+esc(q.cur)+'</p><div class="geo-msg" id="geoMsg"></div><div style="max-width:820px">'+svg('quiz')+'</div>';
}
function suite(){
  return '<h1>Suite du chantier</h1><p class="geo-sub">Les volets se construisent l’un après l’autre, en suivant les programmes. Chaque volet aura ses cartes animées, ses enquêtes, ses dossiers PDF et Word, ses exercices et ses fiches séquences.</p><ul class="geo-st">'+
   G.SUITE.map(function(s){return '<li><span class="geo-b '+(s[0]==='fait'?'ok':'todo')+'">'+s[0]+'</span><span class="t"><b>'+esc(s[1])+'</b> · '+esc(s[2])+(s[3]?'<small>'+esc(s[3])+'</small>':'')+'</span></li>';}).join('')+'</ul>';
}
function render(){
  if(!ov)return;
  ov.querySelector('.geo-bar').innerHTML='<b>🧭 Espace géo</b>'+TABS.map(function(t){return '<button type="button" data-tab="'+t[0]+'" aria-pressed="'+(st.tab===t[0])+'">'+t[1]+'</button>';}).join('')+'<button type="button" class="x" data-b="x" aria-label="Fermer">✕</button>';
  ov.querySelector('.geo-sc').innerHTML=({prog:prog,com:com,quiz:quiz,suite:suite})[st.tab]();
}
function msg(t,ok){var m=document.getElementById('geoMsg');if(m){m.textContent=t;m.className='geo-msg '+(ok?'good':'bad');}}
function open(tab){
  if(tab)st.tab=tab;
  if(!ov){
    ov=document.createElement('div');ov.className='geo-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Espace géo');
    ov.innerHTML='<div class="geo-bar"></div><div class="geo-sc"></div>';document.body.appendChild(ov);
    ov.addEventListener('click',function(e){
      var b=e.target.closest('[data-tab],[data-niv],[data-go],[data-b],[data-com]');if(!b)return;
      if(b.dataset.tab){st.tab=b.dataset.tab;render();}
      else if(b.dataset.niv){st.niv=b.dataset.niv;render();}
      else if(b.dataset.go){close();if(api.leaveHome)api.leaveHome();api.volet(+b.dataset.go,+b.dataset.ci||0);}
      else if(b.dataset.b==='x')close();
      else if(b.dataset.b==='rejouer'){st.quiz=null;render();}
      else if(b.dataset.b==='moi'){try{localStorage.setItem('geo-commune',st.com);}catch(err){}moi=st.com;msg('Enregistré. Le chapitre 1 se règle sur '+st.com+' au prochain chargement de l’atlas.',true);var bt=b;bt.textContent='✓ C’est ma commune';}
      else if(b.dataset.com){
        if(st.tab==='com'){st.com=b.dataset.com;ov.querySelectorAll('.geo-map path').forEach(function(p){p.classList.toggle('sel',p.dataset.com===st.com);});document.getElementById('geoFiche').innerHTML=fiche(st.com);var s=document.getElementById('geoSel');if(s)s.value=st.com;}
        else if(st.tab==='quiz'){var q=st.quiz;if(!q||q.n>=10)return;
          if(b.dataset.com===q.cur){b.classList.add('ok');if(!q.tries)q.ok++;msg('Oui ! '+q.cur+'.',true);q.n++;setTimeout(function(){if(q.n<10)quizNext();render();},900);}
          else{q.tries++;b.classList.add('ko');msg('Non, c’est '+b.dataset.com+'. Essaie encore.',false);setTimeout(function(){b.classList.remove('ko');},700);
            if(q.tries>=2){var good=ov.querySelector('.geo-map path[data-com="'+q.cur.replace(/"/g,'\\"')+'"]');if(good)good.classList.add('ok');msg('Elle est ici, en vert.',false);q.n++;setTimeout(function(){if(q.n<10)quizNext();render();},1600);}}}
      }
    });
    ov.addEventListener('change',function(e){if(e.target.id==='geoSel'){st.com=e.target.value;render();}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov&&ov.style.display!=='none')close();});
  }
  ov.style.display='flex';render();
}
function close(){if(ov)ov.style.display='none';}
window.__geo=function(tab,niv){if(niv)st.niv=niv;open(tab||'prog');return ov.querySelector('.geo-sc').innerText.length;};

/* bouton sur l’écran d’accueil */
function home(){
  var t=document.getElementById('tabs');
  if(t&&!document.getElementById('geoHome')){
    var b=document.createElement('button');b.type='button';b.id='geoHome';b.className='geo-home';
    b.innerHTML='<span class="ic" aria-hidden="true">🧭</span><span><b>Espace géo</b><small>Toutes les notions de géographie du CP à la 3e et ce que l’atlas couvre · ma commune (33 communes, recensement 2025) · jeu de la carte · suite du chantier</small></span>';
    b.addEventListener('click',function(){open('prog');});t.parentNode.insertBefore(b,t.nextSibling);
  }
}
home();
})();
