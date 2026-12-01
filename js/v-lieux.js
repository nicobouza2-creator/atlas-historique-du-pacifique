/* Atlas de géographie — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Volet « Découvrir les lieux où j’habite » (CM1, thème 1) : ma commune, les paysages, l’Océanie, la France et le monde.
   Le chapitre 1 se règle sur la commune choisie dans l’outil « Ma commune » (localStorage « geo-commune », Pouembout par défaut).
   Populations : recensement 2025 (décret n° 2025-966 du 18/09/2025). Distances : à vol d’oiseau, calculées depuis Nouméa. */
(function(){
'use strict';
var A=window.ATLAS,r=A.r,L=A.L,Pu=A.Pu,Ph=A.Ph,Sh=A.Sh,Lz=A.Lz,Rg=A.Rg,NCG=window.NCG,GC=window.GCOM||[];
function cam(t,lon,lat,z){return {t:t,lon:lon,lat:lat,z:z};}
function nc(t){return cam(t,165.85,-21.2,23);}
function fr(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
var LOY=[[166.55,-20.6,0.45],[167.25,-20.95,0.5],[167.82,-21.12,0.15],[167.95,-21.5,0.45]];
var PAYS=window.PAYS||{};
function W(t){return cam(t,20,12,0.46);}
/* parallèle : points serrés tous les 5° (sinon le tracé suit un grand cercle et se courbe vers le pôle) */
function line(t0,t1,lat,col){var p=[];for(var lo=-180;lo<=180;lo+=5)p.push([lo,lat]);return r(col||'kan',t0,t1,1.6,p,{straight:true,dash:true,step:3,nohead:true});}
var NOU=[166.44,-22.27],PV=[168.32,-17.73],SUVA=[178.44,-18.14],BNE=[153.03,-27.47],SYD=[151.21,-33.87],AKL=[174.76,-36.85],PPT=[-149.57,-17.53],MU=[-176.17,-13.28];
function D(t,to){return r('eur',t,t+3,1.6,[NOU,to],{dash:true,nohead:true});}
var PROVN={nord:'Province Nord',sud:'Province Sud',iles:'Province des Îles Loyauté'};

/* commune choisie */
var choix='Pouembout';try{choix=localStorage.getItem('geo-commune')||choix;}catch(e){}
var C=GC.filter(function(c){return c.n===choix;})[0]||GC.filter(function(c){return c.n==='Pouembout';})[0]||{n:'Pouembout',prov:'nord',pop:3062,km2:668,lp:[164.9,-21.13],r:[]};
var rang=GC.indexOf(C)+1;
var PHC={'Pouembout':'pouemboutrp','Nouméa':'noumea','Koné':'kone','Bourail':'bourail','La Foa':'lafoa','Hienghène':'hienghene2','Dumbéa':'dumbea','Païta':'paita','Farino':'farino','Lifou':'caseslifou','Voh':'villagevoh'}[C.n];
var zc=Math.max(70,Math.min(200,23*500/(3*Math.sqrt(C.km2||400))));
var COMZ=(C.r||[]).map(function(rg){return {k:'poly',ring:rg,col:'kan',a:0.6,t0:36,fade:1.5};});
var NOMS=['Nouméa','Païta','Lifou','Koné','Maré','Bourail','Poindimié','Koumac','Thio','Hienghène','Yaté','Ouvéa','Canala','Poum'];
var COML=GC.filter(function(c){return NOMS.indexOf(c.n)>=0&&c.n!==C.n;}).map(function(c,i){return L(27+i*0.25,c.lp[0],c.lp[1],c.n,{mark:'ville',zmin:12,zmax:60,end:35});});

var CH=[

/* 1 --------------------------------------------------------------- */
{short:'Où est mon lieu de vie ?',col:'kan',dur:58,dates:'aujourd’hui',
 cam:[cam(0,150,-15,1),cam(6,160,-20,3),nc(14),nc(34),cam(40,C.lp[0],C.lp[1],zc),cam(50,C.lp[0],C.lp[1],zc),nc(58)],
 zones:[Rg(NCG.provinces.nord,'xet',16,0.45,1.5),Rg(NCG.provinces.sud,'mis',17,0.45,1.5),Rg(NCG.provinces.iles,'kan',18,0.45,1.5)].concat(COMZ),
 lines:[{ml:NCG.communes.b,col:'#e8edf2',t0:25,w:1.2,dash:[4,3]}],
 routes:[],
 labels:[
  L(1,165.8,-21.3,'Nouvelle-Calédonie',{nomark:true,gold:true,big:true,dy:-24,zmax:8}),
  L(1.5,-160,-5,'OCÉAN PACIFIQUE',{nomark:true,zmax:5}),L(2,134,-25,'OCÉANIE',{nomark:true,big:true,zmax:5}),
  L(7,145,-25,'Australie',{nomark:true,zmin:2,zmax:10}),L(7.5,173,-40.5,'Nouvelle-Zélande',{nomark:true,zmin:2,zmax:10}),
  L(17,164.75,-20.75,'Province Nord',{nomark:true,big:true,zmin:12,zmax:40,end:25}),
  L(17.5,166.3,-21.95,'Province Sud',{nomark:true,big:true,zmin:12,zmax:40,end:25}),
  L(18,167.6,-20.55,'Province des Îles Loyauté',{nomark:true,zmin:12,zmax:40,end:25}),
  L(20,164.86,-21.06,'Koné',{mark:'star',sub:'chef-lieu de la province Nord',dx:-10,al:'right',zmin:12,end:25}),
  L(20.5,166.44,-22.27,'Nouméa',{mark:'star',sub:'chef-lieu de la province Sud',dx:10,al:'left',zmin:12,end:25}),
  L(21,167.26,-20.92,'Wé (Lifou)',{mark:'star',sub:'chef-lieu des Îles',dx:10,al:'left',zmin:12,end:25})
 ].concat(COML,[
  L(37,C.lp[0],C.lp[1],C.n,{mark:'star',gold:true,big:true,sub:fr(C.pop)+' habitants (2025)',zmin:12})
 ]),
 pulses:[Pu(37,C.lp[0],C.lp[1],'#ffd166',true)],
 ph:[
  Ph(0,'Du globe à ma commune','Sur le globe, on cherche d’abord l’océan Pacifique, puis l’Océanie. La Nouvelle-Calédonie est un petit archipel, à l’est de l’Australie.','kan'),
  Ph(8,'Un archipel','La Nouvelle-Calédonie est un groupe d’îles : la Grande Terre, les îles Loyauté (Lifou, Maré, Ouvéa, Tiga), l’île des Pins, les Belep et beaucoup d’îlots.','mis'),
  Ph(15,'Trois provinces','Le pays est partagé en trois provinces. La province Nord est la plus grande. La province Sud est la plus peuplée : près de 3 habitants sur 4 y vivent. Chaque province a son chef-lieu.','xet'),
  Ph(24,'33 communes','Chaque province est partagée en communes. Il y en a 33. La plus peuplée est Nouméa (85 976 habitants en 2025), la moins peuplée est Sarraméa (581 habitants). Chaque commune a sa mairie et son maire.','eur'),
  Ph(36,'Ma commune : '+C.n,C.n+' est dans la '+(PROVN[C.prov]||'').replace('Province','province')+'. Au recensement de 2025, elle comptait '+fr(C.pop)+' habitants'+(rang?' : c’est la '+(rang===1?'1re':rang+'e')+' commune sur 33 par sa population':'')+'. Sa surface est d’environ '+fr(C.km2)+' km².','kan'),
  Ph(46,'Mon adresse sur la Terre','On peut dire où l’on vit à plusieurs échelles : mon quartier, mon village ou ma tribu → ma commune → ma province → la Nouvelle-Calédonie → l’Océanie → la Terre.','pol')
 ],
 photos:[Sh('globeancien',1,8,'tr',2),Sh('satnc',9,15,'bl',-2),Sh('konemairie',16,24,'tr',2),Sh('conseilmunicipal',25,35,'bl',-2)].concat(PHC?[Sh(PHC,38,46,'tr',2)]:[]),
 legend:[['xet','Province Nord'],['mis','Province Sud'],['kan','Province des Îles Loyauté'],['#e8edf2','Limite de commune',1],['kan','Chef-lieu','star']],
 mots:[['Archipel','Groupe d’îles proches les unes des autres.'],['Province','Grande partie du pays, avec son assemblée et son président. Il y en a trois.'],['Commune','Plus petite partie du pays, avec une mairie et un maire.'],['Chef-lieu','Ville où se trouvent les bureaux qui dirigent une province.'],['Échelle','Taille de l’espace que l’on regarde : de la commune au monde entier.']],
 q:[['Combien de provinces compte la Nouvelle-Calédonie ?','Trois : la province Nord, la province Sud et la province des Îles Loyauté.'],['Combien y a-t-il de communes ?','33.'],['Quelle est la commune la plus peuplée ?','Nouméa (85 976 habitants en 2025).'],['Dans quelle province se trouve '+C.n+' ?','Dans la '+(PROVN[C.prov]||'').replace('Province','province')+'.']],
 wiki:['Communes de la Nouvelle-Calédonie','Provinces de la Nouvelle-Calédonie',C.n+' (Nouvelle-Calédonie)'],
 src:[['Populations de référence des communes de Nouvelle-Calédonie en 2025 (décret n° 2025-966) — Insee','https://insee.fr/fr/statistiques/8658726'],['Limites des communes (couche « limites_terrestres ») — Géorep, gouvernement de la Nouvelle-Calédonie','https://georep.nc'],['Recensement 2025 : 264 596 habitants — Outremers 360','https://outremers360.com/bassin-pacifique-appli/demographie-la-nouvelle-caledonie-compte-264-596-habitants-en-2025-cest-6-800-en-moins-en-six-ans']]},

/* 2 --------------------------------------------------------------- */
{short:'Décrire un paysage de Nouvelle-Calédonie',col:'xet',dur:60,dates:'aujourd’hui',
 cam:[nc(0),nc(6),cam(10,165.45,-21.5,70),cam(18,164.85,-20.65,70),cam(26,164.95,-20.7,90),cam(34,166.75,-22.15,70),cam(42,167.25,-21.0,45),cam(50,166.45,-22.25,160),nc(60)],
 zones:[Rg(NCG.ouest,'sand',8,0.5,1.5),Rg(NCG.massifs[0][2],'pol',33,0.45,1.5),Lz(LOY,'jade',41,0.45,1.5)],
 routes:[r('ere',16,20,5,NCG.chaine,{nohead:true})],
 labels:[
  L(9,165.49,-21.51,'Bourail',{mark:'ville',dx:10,al:'left',zmin:30}),L(9.5,165.83,-21.71,'La Foa',{mark:'ville',dx:10,al:'left',zmin:30}),
  L(11,165.2,-21.45,'Plaines et savanes',{nomark:true,gold:true,zmin:30,end:17}),
  L(17,164.77,-20.58,'Mont Panié',{mark:'site',sub:'1 629 m',dx:10,al:'left',zmin:30}),
  L(19,165.3,-20.95,'Chaîne centrale',{nomark:true,gold:true,zmin:30,end:25}),
  L(26,164.94,-20.69,'Hienghène',{mark:'ville',dx:10,al:'left',zmin:30}),
  L(27,165.1,-20.75,'Vallées, forêts, rochers',{nomark:true,gold:true,zmin:30,end:33}),
  L(34,166.88,-22.15,'Yaté',{mark:'ville',dx:10,al:'left',zmin:30}),L(34.5,166.72,-22.25,'Plaine des Lacs',{mark:'site',dx:-10,al:'right',zmin:30}),
  L(35,166.6,-22.0,'Terres rouges et maquis',{nomark:true,gold:true,zmin:30,end:41}),
  L(42,167.19,-20.98,'Lifou',{nomark:true,big:true,zmin:30}),L(42.5,168.0,-21.56,'Maré',{nomark:true,zmin:30}),L(43,166.55,-20.6,'Ouvéa',{nomark:true,zmin:30}),
  L(44,167.6,-21.25,'Plateaux de corail, falaises, plages',{nomark:true,gold:true,zmin:30,end:49}),
  L(50,166.44,-22.27,'Nouméa',{mark:'ville',big:true,dx:10,al:'left',zmin:30})
 ],
 pulses:[Pu(50,166.44,-22.27,'#ffd166',false)],
 ph:[
  Ph(0,'Qu’est-ce qu’un paysage ?','Un paysage, c’est tout ce que l’on voit autour de soi : le relief, l’eau, les plantes, et ce que les humains ont construit. Pour le décrire, on regarde le premier plan, puis le second plan, puis l’arrière-plan.','eur'),
  Ph(8,'La côte Ouest : des plaines','Sur la côte Ouest, plus sèche, on voit de larges plaines, des savanes à niaoulis et des prairies où l’on élève des bovins, comme autour de Bourail ou de La Foa.','sand'),
  Ph(16,'La chaîne : des montagnes','Une chaîne de montagnes traverse la Grande Terre. Le mont Panié (1 629 m) est le plus haut sommet. Les pentes sont couvertes de forêt humide.','ere'),
  Ph(24,'La côte Est : des vallées vertes','Sur la côte Est, il pleut beaucoup. Les vallées sont étroites, la forêt arrive jusqu’à la mer. À Hienghène, de grands rochers noirs sortent du lagon.','xet'),
  Ph(32,'Le Sud : des terres rouges','Dans le Sud, le sol est rouge, riche en métaux comme le nickel. On y voit un maquis de petits arbustes, des lacs et des rivières, comme à la plaine des Lacs, près de Yaté.','pol'),
  Ph(40,'Les îles Loyauté : du corail','Lifou, Maré et Ouvéa sont d’anciens récifs de corail soulevés. Elles sont plates, sans rivière, avec des falaises et de longues plages de sable blanc.','jade'),
  Ph(48,'La ville : un paysage construit','À Nouméa, presque tout a été construit par les humains : immeubles, routes, port, quartiers. C’est un paysage urbain.','eur')
 ],
 photos:[Sh('bovinskoumac',9,16,'tr',2),Sh('montpanie',17,24,'bl',-2),Sh('hienghene',25,32,'tr',2),Sh('plainelacs',33,40,'bl',-2),Sh('caseslifou',41,48,'tr',2),Sh('noumea',49,57,'bl',-2)],
 legend:[['sand','Plaines de la côte Ouest'],['ere','Chaîne centrale',1],['pol','Terres rouges du Sud (massif du Sud)'],['jade','Îles de corail']],
 mots:[['Paysage','Tout ce que l’on voit d’un endroit : relief, eau, plantes, constructions.'],['Relief','Les formes du terrain : montagne, plaine, vallée, plateau.'],['Plaine','Grande étendue de terrain plat.'],['Vallée','Creux entre deux montagnes, souvent avec une rivière.'],['Maquis minier','Végétation de petits arbustes qui pousse sur les terres rouges riches en métaux.']],
 q:[['Dans quel ordre décrit-on une photo de paysage ?','Le premier plan, puis le second plan, puis l’arrière-plan.'],['Pourquoi la côte Est est-elle plus verte ?','Parce qu’il y pleut beaucoup plus : les vents d’est apportent les nuages.'],['Comment sont les îles Loyauté ?','Plates, faites de corail, sans rivière, avec des falaises et des plages.'],['Quel est le plus haut sommet ?','Le mont Panié (1 629 m).']],
 wiki:['Paysage','Géographie de la Nouvelle-Calédonie','Mont Panié','Plaine des Lacs','Îles Loyauté'],
 src:[['Le climat de la Nouvelle-Calédonie (côte Ouest plus sèche) — Météo-France Nouvelle-Calédonie','https://meteo.nc/fr/comprendre-la-meteo/le-climat'],['La Nouvelle-Calédonie, présentation générale (mont Panié) — IEOM','https://www.ieom.fr/IMG/pdf/17140_nc_generale-3.pdf'],['Îles Loyauté : îles coralliennes soulevées — Wikipédia','https://fr.wikipedia.org/wiki/%C3%8Eles_Loyaut%C3%A9']]},

/* 3 --------------------------------------------------------------- */
{short:'En Océanie : îles, Australie, Nouvelle-Zélande',col:'aus',dur:56,dates:'aujourd’hui',
 cam:[nc(0),cam(5,166,-20,7),cam(13,158,-26,3),cam(19,166,-32,3),cam(27,175,-12,1.9),cam(39,-175,-15,1.6),cam(56,165,-20,2.4)],
 zones:[Rg(PAYS.VUT,'xet',6,0.55,1.5),Rg(PAYS.FJI,'xet',7,0.55,1.5),Rg(PAYS.NCL,'kan',2,0.6,1.5),Rg(PAYS.AUS,'aus',13,0.45,1.5),Rg(PAYS.NZL,'jade',19,0.5,1.5),
  Rg(PAYS.PNG,'xet',28,0.4,1.5),Rg(PAYS.SLB,'xet',28.5,0.45,1.5),Rg(PAYS.PYF,'pol',40,0.55,1.5)],
 routes:[D(6,PV),D(7,SUVA),D(13,BNE),D(14,SYD),D(19,AKL),D(40,PPT),D(40.5,MU),
  r('pol',33,39,2,[[-157.8,21.3],[-109.4,-27.1],[174.8,-36.9],[-157.8,21.3]],{dash:true,nohead:true})],
 labels:[
  L(1,166.44,-22.27,'Nouméa',{mark:'star',gold:true,dx:-10,al:'right'}),
  L(6.5,168.32,-17.73,'Port-Vila (Vanuatu)',{mark:'ville',sub:'environ 540 km',dx:10,al:'left',zmax:5}),
  L(7.5,178.44,-18.14,'Suva (Fidji)',{mark:'ville',sub:'environ 1 330 km',dx:10,al:'left',zmax:5}),
  L(13.5,153.03,-27.47,'Brisbane',{mark:'ville',sub:'environ 1 470 km',dx:-10,al:'right'}),L(14.5,151.21,-33.87,'Sydney',{mark:'ville',sub:'environ 1 970 km',dx:-10,al:'right'}),
  L(15,134,-25,'AUSTRALIE',{nomark:true,big:true}),
  L(19.5,174.76,-36.85,'Auckland',{mark:'ville',sub:'environ 1 810 km',dx:10,al:'left'}),L(20,171,-43,'NOUVELLE-ZÉLANDE',{nomark:true,big:true,dx:-30}),
  L(28,164,-13,'MÉLANÉSIE',{nomark:true,gold:true,big:true}),L(29,-155,-8,'POLYNÉSIE',{nomark:true,gold:true,big:true}),L(30,155,9,'MICRONÉSIE',{nomark:true,gold:true,big:true}),
  L(28.5,144,-5.5,'Papouasie-Nouvelle-Guinée',{nomark:true}),L(29,160,-9.4,'Îles Salomon',{nomark:true,dy:14}),
  L(34,-157.8,21.3,'Hawaï',{mark:'site',dx:10,al:'left'}),L(34.5,-109.4,-27.1,'Rapa Nui (île de Pâques)',{mark:'site',dx:-10,al:'right'}),
  L(40.5,-149.57,-17.53,'Polynésie française',{mark:'ville',sub:'environ 4 610 km',dx:10,al:'left'}),
  L(41,-176.17,-13.28,'Wallis-et-Futuna',{mark:'ville',sub:'environ 2 090 km',dx:10,al:'left'})
 ],
 pulses:[Pu(1,166.44,-22.27,'#ffd166',true)],
 ph:[
  Ph(0,'Un continent fait d’îles','L’Océanie regroupe l’Australie, la Nouvelle-Zélande et des milliers d’îles dispersées dans l’océan Pacifique. C’est le continent le moins peuplé.','aus'),
  Ph(5,'Nos voisins les plus proches','Le Vanuatu est à environ 540 km de Nouméa, à vol d’oiseau ; les Fidji à environ 1 330 km. Comme la Nouvelle-Calédonie, ce sont des archipels.','xet'),
  Ph(12,'L’Australie, un pays-continent','L’Australie est immense : plus de 400 fois la surface de la Nouvelle-Calédonie. Le centre est un désert ; presque tous ses habitants vivent près des côtes, dans de grandes villes comme Sydney ou Brisbane.','aus'),
  Ph(18,'La Nouvelle-Zélande','La Nouvelle-Zélande est faite de deux grandes îles, avec des montagnes et des volcans. Auckland, sa plus grande ville, est à environ 1 810 km de Nouméa. Les Maori sont des Polynésiens.','jade'),
  Ph(26,'Trois grandes régions d’îles','On partage les îles du Pacifique en trois régions : la Mélanésie (dont la Nouvelle-Calédonie, le Vanuatu, les Fidji), la Polynésie (un grand triangle entre Hawaï, Rapa Nui et la Nouvelle-Zélande) et la Micronésie, au nord, faite de toutes petites îles.','kan'),
  Ph(39,'D’autres Français du Pacifique','Wallis-et-Futuna (environ 2 090 km) et la Polynésie française (environ 4 610 km) sont aussi françaises. Beaucoup de Wallisiens et de Futuniens vivent en Nouvelle-Calédonie.','pol')
 ],
 photos:[Sh('vanuatuiss',6,12,'tr',2),Sh('outback',13,18,'bl',-2),Sh('tongatapu',27,34,'tr',2),Sh('funafuti',35,40,'bl',-2)],
 legend:[['kan','Nouvelle-Calédonie'],['xet','Pays de Mélanésie'],['aus','Australie'],['jade','Nouvelle-Zélande'],['pol','Polynésie française'],['eur','Distance à vol d’oiseau depuis Nouméa',1],['pol','Triangle polynésien',1]],
 mots:[['Océanie','Continent formé par l’Australie, la Nouvelle-Zélande et les îles du Pacifique.'],['Archipel','Groupe d’îles proches les unes des autres.'],['À vol d’oiseau','Distance en ligne droite, sans suivre les routes.'],['Mélanésie','Région d’îles du Pacifique Sud-Ouest : Nouvelle-Calédonie, Vanuatu, Fidji, Salomon, Papouasie-Nouvelle-Guinée.']],
 q:[['Quel est notre voisin le plus proche ?','Le Vanuatu, à environ 540 km.'],['Où vivent la plupart des Australiens ?','Près des côtes, dans de grandes villes.'],['Dans quelle région d’îles est la Nouvelle-Calédonie ?','En Mélanésie.'],['Quels territoires français y a-t-il aussi dans le Pacifique ?','Wallis-et-Futuna et la Polynésie française.']],
 wiki:['Océanie','Mélanésie','Polynésie','Micronésie','Australie'],
 src:[['Fiche pays Nouvelle-Calédonie (situation régionale) — Gouvernement de la Nouvelle-Calédonie','https://cooperation-regionale.gouv.nc/sites/default/files/atoms/files/fiche_pays_nc_francais_semi_hd.pdf'],['Australia — Encyclopaedia Britannica (surface, population côtière)','https://www.britannica.com/place/Australia']]},

/* 4 --------------------------------------------------------------- */
{short:'La Nouvelle-Calédonie, la France et le monde',col:'fra',dur:58,dates:'aujourd’hui',proj:'plan',
 cam:[W(0),W(16),cam(18,8,47,2.6),cam(27,8,47,2.6),W(30),W(58)],
 zones:[Rg(PAYS.NCL,'kan',1,0.7,1.5),Rg(PAYS.FRA,'fra',18,0.6,1.5),Rg(PAYS.PYF,'fra',39,0.7,1.5)],
 routes:[line(8,11,0,'pol'),line(9,12,23.44,'afr'),line(9.5,12.5,-23.44,'afr'),
  r('kan',30,37,2.4,[[166.44,-22.27],[2.35,48.86]],{dash:true})],
 labels:[
  L(1,166.44,-22.27,'Nouvelle-Calédonie',{mark:'star',gold:true,dx:10,al:'left'}),
  L(2,134,-27,'OCÉANIE',{nomark:true,big:true}),L(2.5,19,8,'AFRIQUE',{nomark:true,big:true}),L(3,18,55,'EUROPE',{nomark:true,big:true}),L(3.5,92,46,'ASIE',{nomark:true,big:true}),
  L(4,-100,45,'AMÉRIQUE',{nomark:true,big:true}),L(4.5,40,-78,'ANTARCTIQUE',{nomark:true,big:true}),
  L(5,-150,0,'OCÉAN PACIFIQUE',{nomark:true,gold:true}),L(5.5,-30,25,'OCÉAN ATLANTIQUE',{nomark:true,gold:true}),L(6,78,-22,'OCÉAN INDIEN',{nomark:true,gold:true}),
  L(9,-160,2.5,'Équateur',{nomark:true,al:'left'}),L(10,-160,-21,'Tropique du Capricorne',{nomark:true,al:'left'}),L(10.5,-160,26,'Tropique du Cancer',{nomark:true,al:'left'}),
  L(12,-120,-40,'Hémisphère Sud',{nomark:true,big:true,zmax:1}),L(12.5,-120,55,'Hémisphère Nord',{nomark:true,big:true,zmax:1}),
  L(19,2.35,48.86,'Paris',{mark:'star',sub:'capitale de la France',dx:10,al:'left'}),L(20,2.2,44.5,'France hexagonale',{nomark:true,gold:true,dy:18}),
  L(31,80,20,'environ 16 700 km à vol d’oiseau',{nomark:true,gold:true}),
  L(39,-61.55,16.25,'Guadeloupe',{mark:'ville',dx:8,al:'left'}),L(39.3,-61.02,14.64,'Martinique',{mark:'ville',dx:8,al:'left',dy:8}),L(39.6,-53.1,3.9,'Guyane',{mark:'ville',dx:8,al:'left'}),
  L(40,-56.3,46.9,'Saint-Pierre-et-Miquelon',{mark:'ville',dx:8,al:'left'}),L(40.5,55.5,-21.1,'La Réunion',{mark:'ville',dx:8,al:'left'}),L(40.8,45.15,-12.8,'Mayotte',{mark:'ville',dx:-8,al:'right'}),
  L(41.2,-149.57,-17.53,'Polynésie française',{mark:'ville',dx:8,al:'left'}),L(41.5,-176.17,-13.28,'Wallis-et-Futuna',{mark:'ville',dx:8,al:'left'})
 ],
 pulses:[Pu(1,166.44,-22.27,'#ffd166',true)],
 ph:[
  Ph(0,'Sur le planisphère','Le planisphère montre toute la Terre à plat. On y retrouve les continents et les océans. La Nouvelle-Calédonie est en Océanie, dans l’océan Pacifique.','eur'),
  Ph(8,'Au sud de l’équateur','La Nouvelle-Calédonie est dans l’hémisphère Sud, juste au nord du tropique du Capricorne : il y fait doux toute l’année. La France hexagonale est dans l’hémisphère Nord : en décembre, c’est l’été chez nous et l’hiver à Paris.','afr'),
  Ph(17,'La France et l’Europe','La France hexagonale est à l’ouest de l’Europe. Sa capitale est Paris. Elle fait partie de l’Union européenne. La Nouvelle-Calédonie, elle, n’est pas dans l’Union européenne, mais elle lui est associée.','fra'),
  Ph(29,'Très loin de Paris','Paris est à environ 16 700 km de Nouméa à vol d’oiseau, presque de l’autre côté de la Terre. En avion, il faut environ une journée, avec au moins une escale.','kan'),
  Ph(38,'La France d’outre-mer','La France a des territoires dans trois océans : l’Atlantique (Guadeloupe, Martinique, Guyane, Saint-Pierre-et-Miquelon), l’océan Indien (La Réunion, Mayotte) et le Pacifique (Nouvelle-Calédonie, Polynésie française, Wallis-et-Futuna).','fra'),
  Ph(48,'Du plus petit au plus grand','Ma commune est dans une province, qui est en Nouvelle-Calédonie, un pays d’Océanie lié à la France. Changer d’échelle, c’est passer de la carte de ma commune au planisphère.','pol')
 ],
 photos:[Sh('planisphere',1,8,'tr',2),Sh('capricorne',9,16,'bl',-2),Sh('marianneparis',19,28,'tr',2),Sh('aircalin',30,37,'bl',-2),Sh('nuitterre',48,56,'tr',2)],
 legend:[['kan','Nouvelle-Calédonie'],['fra','France hexagonale et outre-mer'],['pol','Équateur',1],['afr','Tropiques',1],['kan','Nouméa → Paris, à vol d’oiseau',1]],
 mots:[['Planisphère','Carte qui montre toute la Terre à plat.'],['Hémisphère','Moitié de la Terre : Nord ou Sud de l’équateur.'],['Outre-mer','Territoires français situés loin de l’Europe, de l’autre côté des océans.'],['France hexagonale','La partie de la France située en Europe, qui a à peu près la forme d’un hexagone.']],
 q:[['Dans quel hémisphère est la Nouvelle-Calédonie ?','Dans l’hémisphère Sud.'],['À quelle distance de Paris est Nouméa, à vol d’oiseau ?','Environ 16 700 km.'],['Dans quels océans la France a-t-elle des territoires ?','Dans l’Atlantique, l’océan Indien et le Pacifique.'],['Quand c’est l’été en Nouvelle-Calédonie, quelle saison est-ce à Paris ?','L’hiver.']],
 wiki:['Planisphère','France d’outre-mer','Hémisphère','Union européenne'],
 src:[['Les outre-mer : collectivités et territoires — Vie-publique.fr','https://www.vie-publique.fr/fiches/20101-quelles-sont-les-collectivites-dans-les-outre-mer'],['Pays et territoires d’outre-mer (PTOM) associés à l’Union européenne — Commission européenne','https://international-partnerships.ec.europa.eu/countries/overseas-countries-and-territories_fr']]}
];

A.add({id:'lieux',title:'Découvrir les lieux où j’habite',tag:'4 chapitres · ma commune, paysages, Océanie, France et monde',col:'kan',proj:'globe',
 sub:'Se situer à toutes les échelles : ma commune et ma province, les grands paysages de la Nouvelle-Calédonie, nos voisins d’Océanie, la France et le monde.',
 frise:null,
 info:'<p><b>Cycle 3, CM1, thème 1 « Découvrir le(s) lieu(x) où j’habite »</b> : localiser son lieu de vie et le situer à différentes échelles ; identifier les caractéristiques d’un paysage ; situer la Nouvelle-Calédonie en Océanie, en France, en Europe et dans le monde.</p><p><b>Ma commune</b> : le chapitre 1 se règle sur la commune choisie dans l’Espace géo (outil « Ma commune »).</p><p><b>Sources</b> : populations municipales du recensement 2025 (décret n° 2025-966, Insee) ; limites des communes : Géorep ; distances à vol d’oiseau calculées depuis Nouméa.</p>',
 chapters:CH});
})();
