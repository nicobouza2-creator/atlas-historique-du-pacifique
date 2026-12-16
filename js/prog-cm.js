/* Atlas historique du Pacifique — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Programmation CM1-CM2 (Nouvelle-Calédonie, année 2027) : chaque chapitre de l’atlas utile en CM1 ou en CM2 reçoit
   son thème du programme calédonien (repères de progressivité DENC, cycle 3) et ses semaines dans le calendrier 2027.
   Effets : la fiche séquence affiche le niveau, le thème, la période et les dates ; l’écran « Programmation CM1-CM2 »
   (tiroir « Fiche prof » et barre de la fiche) range les fiches par thème et par semaine, avec un lien vers chacune.
   Calendrier : arrêté n° 2025-841/GNC (P1 15/02 → 02/04, P2 19/04 → 04/06, P3 21/06 → 06/08, P4 23/08 → 08/10, P5 25/10 → 17/12).
   S1-S2 : évaluations diagnostiques de rentrée, rien n’est programmé. Proposition à ajuster (conseil de cycle du 03/03/2027). */
(function(){
'use strict';
var SEQ=window.SEQ,A=window.ATLAS;if(!SEQ||!A||window.ATLAS_COLLEGE)return;
var api=A.api;
/* lundis des 36 semaines */
var LUN=['15/02','22/02','01/03','08/03','15/03','22/03','29/03','19/04','26/04','03/05','10/05','17/05','24/05','31/05','21/06','28/06','05/07','12/07','19/07','26/07','02/08',
 '23/08','30/08','06/09','13/09','20/09','27/09','04/10','25/10','01/11','08/11','15/11','22/11','29/11','06/12','13/12'];
var PER=[[1,7],[8,14],[15,21],[22,28],[29,36]];
function per(s){for(var i=0;i<PER.length;i++)if(s>=PER[i][0]&&s<=PER[i][1])return i+1;return 0;}
function ven(s){var d=LUN[s-1].split('/'),j=new Date(2027,+d[1]-1,+d[0]+4);return ('0'+j.getDate()).slice(-2)+'/'+('0'+(j.getMonth()+1)).slice(-2);}
/* colonnes */
var COLS=[['h1','CM1 · Histoire'],['h2','CM2 · Histoire'],['g1','CM1 · Géographie'],['g2','CM2 · Géographie'],['e','EMC (les deux niveaux)']];
/* thèmes : [colonne, n°, titre, semaine de début, semaine de fin] */
var TH={
 h1:[[1,'La Nouvelle-Calédonie, le temps d’avant',3,14],[2,'Premiers contacts avec les Européens (1774-1853)',15,21],[3,'De la monarchie absolue à la République (1789-1914)',22,35]],
 h2:[[1,'L’époque coloniale en Nouvelle-Calédonie (1853-1914)',3,14],[2,'L’âge industriel en France et en Nouvelle-Calédonie',15,21],[3,'La France et la Nouvelle-Calédonie de 1914 à nos jours',22,35]],
 g1:[[1,'Découvrir le(s) lieu(x) où j’habite',3,14],[2,'Travailler, se cultiver, avoir des loisirs',15,21],[3,'Consommer de façon responsable en Nouvelle-Calédonie',22,35]],
 g2:[[1,'Se déplacer',3,14],[2,'Communiquer d’un bout à l’autre du monde grâce à Internet',15,25],[3,'Mieux habiter',26,35]],
 e:[[0,'Le droit et la règle ; l’engagement (en appui des débats, conseils et dilemmes menés en classe)',3,35]]
};
/* séquences : [colonne, thème, semaine début, semaine fin, volet, chapitre (0 = premier), remarque] */
var SQ=[
 ['h1',1,3,4,'pacifique',2],['h1',1,5,7,'pacifique',3],['h1',1,8,9,'pacifique',5],['h1',1,10,11,'pacifique',6],['h1',1,12,14,'caledonie',0,'bilan du thème en S14'],
 ['h1',2,15,16,'decouvertes',12],['h1',2,17,18,'decouvertes',13],['h1',2,19,21,'caledonie',1,'bilan du thème en S21 ; en appui : volet Pacifique, chapitre 10'],
 ['h1',3,22,23,'france',0],['h1',3,24,25,'france',1],['h1',3,26,28,'france',2],['h1',3,29,30,'france',3],['h1',3,31,31,'france',4,'version courte : séances 1 et 4'],['h1',3,32,33,'france',5],['h1',3,34,35,'france',6,'bilan de l’année en S35'],
 ['h2',1,3,4,'caledonie',2],['h2',1,5,7,'caledonie',3],['h2',1,8,10,'caledonie',4],['h2',1,11,14,'caledonie',5,'bilan du thème en S14'],
 ['h2',2,15,17,'france',7],['h2',2,18,19,'caledonie',6],['h2',2,20,21,'nickel',1,'bilan du thème en S21'],
 ['h2',3,22,24,'france',8],['h2',3,25,26,'caledonie',7],['h2',3,27,28,'france',9],['h2',3,29,31,'france',10],['h2',3,32,35,'caledonie',8,'bilan de l’année en S35 ; actualité du statut à vérifier'],
 ['g1',1,3,6,'geonc',0],['g1',1,7,10,'geonc',2],['g1',1,11,14,'geonc',3],
 ['g1',2,15,18,'geonc',5],['g1',2,19,21,'nickel',8],
 ['g1',3,22,35,null,null,'pas de chapitre dans cet atlas : voir l’Atlas de géographie (eau, énergie, alimentation)'],
 ['g2',1,3,6,'geonc',4],['g2',1,7,10,'mondial',5],['g2',1,11,14,'mondial',7],
 ['g2',2,15,21,'mondial',6,'à compléter : usages, prudence, inégalités d’accès (S22-S25)'],
 ['g2',3,26,35,null,null,'pas de chapitre dans cet atlas : voir l’Atlas de géographie (nature en ville, recyclage, écoquartier)'],
 ['e',0,8,9,'emc',0],['e',0,10,11,'emc',3,'élection présidentielle française (avril 2027)'],['e',0,12,13,'emc',4,'10 mai : journée des mémoires de l’esclavage'],
 ['e',0,15,16,'emc',2],['e',0,17,18,'emc',1],['e',0,19,20,'emc',6],['e',0,22,23,'emc',5],['e',0,25,26,'emc',2,'24 septembre : fête de la citoyenneté'],['e',0,29,31,'emc',7]
];
var IDX={};SQ.forEach(function(q){if(q[4]){var k=q[4]+'-'+q[5];(IDX[k]=IDX[k]||[]).push(q);}});
function th(c,n){var t=TH[c].filter(function(x){return x[0]==n;})[0];return t;}
function semTxt(a,b){return (a==b?'semaine '+a:'semaines '+a+' à '+b)+' (du '+LUN[a-1]+' au '+ven(b)+'/2027)';}
function perTxt(a,b){var p=per(a),q=per(b);return p==q?'P'+p:'P'+p+'-P'+q;}
function niv(c){return c=='e'?'CM1 – CM2':c.charAt(1)=='1'?'CM1':'CM2';}
SEQ.progCM=function(k){return IDX[k]||null;};

/* la fiche séquence d’un chapitre programmé : niveau, thème, période, dates */
var b0=SEQ.build;
SEQ.build=function(){
  var F=b0.apply(null,arguments),opt=arguments[arguments.length-1]||{},V=api.vol(),col=/^<p><b>Collège/.test(V.info||'');
  if((opt.lv||(col?'c':'p'))!='p')return F;
  var L=IDX[V.id+'-'+api.ci()];
  if(!L){F.periode='Hors programmation CM1-CM2 (approfondissement ou autre niveau)';return F;}
  F.niveau=L.map(function(q){return niv(q[0]);}).filter(function(x,i,a){return a.indexOf(x)==i;}).join(' et ');
  F.periode=L.map(function(q){return perTxt(q[2],q[3])+', '+semTxt(q[2],q[3])+(q[6]?' — '+q[6]:'');}).join(' ; ');
  F.progTheme=L.map(function(q){var t=th(q[0],q[1]);return niv(q[0])+(q[1]?', thème '+q[1]:'')+' : '+t[1];}).filter(function(x,i,a){return a.indexOf(x)==i;});
  var q=L[0],same=SQ.filter(function(x){return x[0]==q[0]&&x[1]==q[1];}),i=same.indexOf(q);
  F.progPlace='Séquence '+(i+1)+' sur '+same.length+' du thème'+(i>0&&same[i-1][4]?' ; avant : '+titre(same[i-1]):'')+(i<same.length-1&&same[i+1][4]?' ; après : '+titre(same[i+1]):'')+'.';
  var n=F.seances?F.seances.length:5,w=q[3]-q[2]+1;F.duree=n+' séances de 45 min sur '+w+' semaine'+(w>1?'s':'')+' (environ '+Math.max(1,Math.round(n/w))+' par semaine)';
  return F;
};
function titre(q){var V=volById(q[4]);return V?'« '+V.chapters[q[5]].short+' »':'';}
function volById(id){var v=api.vols();for(var i=0;i<v.length;i++)if(v[i].id==id)return v[i];return null;}
function volIdx(id){var v=api.vols();for(var i=0;i<v.length;i++)if(v[i].id==id)return i;return -1;}
var h0=SEQ.html;
SEQ.html=function(F){
  var h=h0(F);if(!F.progTheme)return h;
  var add='<tr><th>Thème du programme (NC)</th><td>'+F.progTheme.join('<br>')+'</td></tr><tr><th>Place dans la programmation</th><td>'+F.progPlace+'</td></tr>';
  var m=h.match(/<tr><th>Période<\/th><td>[\s\S]*?<\/td><\/tr>/);
  return m?h.replace(m[0],m[0]+add):h;
};

/* écran « Programmation CM1-CM2 » : une ligne par semaine, une colonne par matière et par niveau */
SEQ.progHTML=function(){
  var h='<h1>Programmation CM1-CM2 avec l’atlas — histoire, géographie, EMC (2027)</h1>'+
   '<p class="fsq-sub">Calendrier DENC 2027 · semaines 1 et 2 réservées aux évaluations de rentrée · une séquence = une fiche séquence de l’atlas (cliquer pour l’ouvrir) · proposition à ajuster en conseil de cycle.</p>';
  h+='<table class="fsq-prog"><thead><tr><th>Sem.</th><th>Dates</th>'+COLS.map(function(c){return '<th>'+c[1]+'</th>';}).join('')+'</tr></thead><tbody>';
  for(var s=1;s<=36;s++){
    var p=per(s);if(s==PER[p-1][0])h+='<tr class="per"><td colspan="'+(2+COLS.length)+'">Période '+p+' — du '+LUN[PER[p-1][0]-1]+' au '+ven(PER[p-1][1])+'/2027</td></tr>';
    h+='<tr><td>S'+s+'</td><td>'+LUN[s-1]+' → '+ven(s)+'</td>';
    COLS.forEach(function(c){
      var cell='';
      if(s<=2)cell=s==1?'<i>évaluations diagnostiques</i>':'';
      else{
        var t=TH[c[0]].filter(function(x){return s==x[2];})[0];if(t)cell+='<div class="th">'+(t[0]?'Thème '+t[0]+' : ':'')+t[1]+'</div>';
        SQ.filter(function(q){return q[0]==c[0]&&q[2]==s;}).forEach(function(q){
          if(!q[4]){cell+='<div class="nq">'+q[6]+'</div>';return;}
          var V=volById(q[4]);if(!V)return;
          cell+='<button class="lk" data-v="'+q[4]+'" data-c="'+q[5]+'">'+V.chapters[q[5]].short+'<small>'+V.title.replace(/ \(.*\)$/,'')+' · ch. '+(q[5]+1)+' · S'+q[2]+(q[3]>q[2]?'-S'+q[3]:'')+'</small></button>'+(q[6]?'<div class="nq">'+q[6]+'</div>':'');
        });
      }
      h+='<td>'+cell+'</td>';
    });
    h+='</tr>';
  }
  return h+'</tbody></table><p class="fsq-sub">Repères : « Repères de progressivité cycle 3 » (DENC) ; calendrier : arrêté n° 2025-841/GNC. Les thèmes de géographie sans chapitre ici relèvent de l’Atlas de géographie.</p>';
};
var CSS='.fsq-prog{border-collapse:collapse;width:100%;font-size:13px}.fsq-prog th,.fsq-prog td{border:1px solid #c5ced8;padding:4px 6px;vertical-align:top;text-align:left}.fsq-prog thead th{background:#11293a;color:#fff;position:sticky;top:0}.fsq-prog tr.per td{background:#dfe9f1;font-weight:700}.fsq-prog .th{font-weight:700;color:#7a1d4f;margin-bottom:3px}.fsq-prog .nq{font-size:12px;color:#55606c;font-style:italic}.fsq-prog .lk{display:block;width:100%;text-align:left;border:1px solid #b9c6d3;background:#fff;border-radius:6px;padding:3px 6px;margin:2px 0;cursor:pointer;font:inherit;color:#11293a}.fsq-prog .lk:hover{background:#eef5fb}.fsq-prog .lk small{display:block;color:#55606c;font-size:11px}.fsq-prog tr>:first-child{width:3.2em}.fsq-prog tr>:nth-child(2){width:7.5em}.fsq-prog tr.per>td{width:auto}';
SEQ.openProg=function(){
  SEQ.close();
  if(!document.getElementById('fsq-css')){var st0=document.createElement('style');st0.id='fsq-css';st0.textContent=SEQ.css;document.head.appendChild(st0);}
  if(!document.getElementById('fsq-prog-css')){var st=document.createElement('style');st.id='fsq-prog-css';st.textContent=CSS;document.head.appendChild(st);}
  var ov=document.createElement('div');ov.className='fsq-ov';
  ov.innerHTML='<div class="fsq-bar"><b>Programmation CM1-CM2</b>'+(window.claude?'':'<button data-b="print" class="pri">Imprimer / PDF</button>')+'<button data-b="word">⬇ Word (modifiable)</button><button data-b="x" aria-label="Fermer">✕ Fermer</button><span class="msg">Cliquez sur une séquence pour ouvrir sa fiche (niveau, thème, semaines et dates déjà remplis).</span></div><div class="fsq-scroll"><div class="fsq">'+SEQ.progHTML()+'</div></div>';
  document.body.appendChild(ov);document.body.classList.add('fsq-on');
  var msgEl=ov.querySelector('.msg');
  ov.querySelector('[data-b=x]').onclick=SEQ.close;
  var bp=ov.querySelector('[data-b=print]');if(bp)bp.onclick=function(){try{window.print();}catch(e){}};
  ov.querySelector('[data-b=word]').onclick=function(){SEQ.save(new Blob([SEQ.word(ov.querySelector('.fsq').innerHTML,'Programmation CM1-CM2')],{type:'application/msword'}),'programmation-cm1-cm2-atlas.doc',function(t){msgEl.textContent=t;});};
  ov.querySelectorAll('.lk').forEach(function(b){b.onclick=function(){
    var vi=volIdx(b.dataset.v),ci=+b.dataset.c;if(vi<0)return;SEQ.close();
    try{api.leaveHome();}catch(e){}
    api.volet(vi,ci);SEQ.opt=SEQ.opt||{};SEQ.opt.lv='p';setTimeout(function(){SEQ.open();},60);
  };});
};
/* boutons : tiroir « Fiche prof » et barre de la fiche séquence */
function hook(){
  var sec=document.querySelector('.drawer [data-sec="fiche"]');
  if(sec&&!sec.querySelector('[data-prog]')){
    var b=document.createElement('button');b.type='button';b.className='tile wide';b.setAttribute('data-prog','1');
    b.innerHTML='<span class="ti" aria-hidden="true"></span><b>Programmation CM1-CM2 (2027)</b><small>Les fiches séquences rangées par thème du programme calédonien et par semaine, avec leurs dates.</small>';
    b.style.cssText='width:100%;margin:0 0 10px';b.addEventListener('click',SEQ.openProg);
    var first=sec.querySelector('[data-seq]');sec.insertBefore(b,first?first.nextSibling:sec.firstChild);
  }
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(hook,0);});else setTimeout(hook,0);
var o0=SEQ.open;
SEQ.open=function(){var F=o0.apply(null,arguments),bar=document.querySelector('.fsq-ov .fsq-bar'),x=bar&&bar.querySelector('[data-b=x]');
  if(x&&!bar.querySelector('[data-b=prog]')){var b=document.createElement('button');b.setAttribute('data-b','prog');b.textContent='Programmation CM1-CM2';b.onclick=SEQ.openProg;bar.insertBefore(b,x);}
  return F;};
})();
