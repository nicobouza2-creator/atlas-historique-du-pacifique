/* Atlas de géographie — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Enquêtes du volet « Découvrir les lieux où j’habite » (un objet par chapitre, même index que v-lieux.js).
   P(titre, document(s), questions primaire, questions collège, indice). Q : la 1re réponse est la bonne. */
(function(){
'use strict';
var H=window.EQ;if(!H)return;
var Q=H.Q,V=H.V,O=H.O,T=H.T,R=H.R,W=H.W,I=H.I,X=H.X,M=H.M,TB=H.TB,P=H.P,E=function(ci,o){H.E('lieux',ci,o);};

E(0,{q:'Comment dire où j’habite, de ma rue jusqu’à la planète ?',
h:['En emboîtant les lieux du plus petit au plus grand : commune, province, pays, continent','En donnant seulement le nom de ma rue','En disant juste « en Nouvelle-Calédonie »'],
pg:[
P('Les plus grandes communes',TB('Les six communes les plus peuplées (recensement 2025)',['Commune','Province','Habitants'],[['Nouméa','Sud','85 976'],['Dumbéa','Sud','34 926'],['Païta','Sud','27 609'],['Le Mont-Dore','Sud','25 303'],['Lifou','Îles Loyauté','9 225'],['Koné','Nord','8 048']],'Insee, populations municipales 2025 (décret n° 2025-966).'),
 [Q('Quelle est la commune la plus peuplée ?',['Nouméa','Koné','Lifou']),V('Les quatre plus grandes communes sont toutes dans la province Sud.',1),Q('Quelle commune de la province Nord est la plus peuplée ?',['Koné','Lifou','Païta'])],
 [Q('Nouméa, Dumbéa, Païta et Le Mont-Dore forment le Grand Nouméa. Combien d’habitants y vivent environ ?',['Environ 174 000, deux habitants du pays sur trois','Environ 17 000, un habitant sur dix','Environ 1 million']),W('Que montre ce tableau sur la répartition des habitants ?','La population est très concentrée dans le Sud, autour de Nouméa : les quatre communes du Grand Nouméa rassemblent environ deux habitants sur trois. Ailleurs, les communes sont bien moins peuplées.')],
 'Additionne les quatre premières lignes et compare avec 264 596, la population du pays.'),
P('Trois provinces, 33 communes',M('Carte de l’atlas : les trois provinces et les limites des communes'),
 [Q('Combien y a-t-il de provinces ?',['Trois','Deux','Trente-trois']),R('Relie chaque province à son chef-lieu.',[['Province Nord','Koné'],['Province Sud','Nouméa'],['Province des Îles Loyauté','Wé (Lifou)']])],
 [Q('Quelle province a la plus grande surface ?',['La province Nord','La province Sud','La province des Îles Loyauté']),W('Explique la différence entre une province et une commune.','Une province est une grande partie du pays (il y en a trois), avec une assemblée et un président. Une commune est beaucoup plus petite (il y en a 33), avec une mairie, un conseil municipal et un maire. Chaque province contient plusieurs communes.')],
 'Regarde les couleurs de la carte : une couleur par province, des pointillés entre les communes.'),
P('Mon adresse sur la Terre',X('L’adresse de Léa','Document de l’atlas','Je m’appelle Léa. J’habite dans le village de Pouembout. Ma commune est dans la province Nord. La province Nord est en Nouvelle-Calédonie, un archipel d’Océanie, dans l’océan Pacifique, sur la planète Terre.','Léa habite à Pouembout. Pouembout est dans la province Nord. La province Nord est en Nouvelle-Calédonie, en Océanie, sur la Terre.'),
 [O('Range du plus petit au plus grand.',['Le village de Pouembout','La province Nord','La Nouvelle-Calédonie','L’Océanie','La Terre']),T('Léa habite à [Pouembout], dans la province [Nord].',['Sud','Nouméa'])],
 [Q('Comment s’appelle ce passage d’un lieu petit à un lieu de plus en plus grand ?',['Changer d’échelle','Changer de climat','Changer de saison']),W('Écris ta propre adresse sur la Terre, du plus petit au plus grand.','Réponse personnelle, par exemple : mon quartier ou ma tribu → ma commune → ma province → la Nouvelle-Calédonie → l’Océanie → la Terre.')],
 'Commence par l’endroit le plus petit, finis par le plus grand.')],
f:{p:'La Nouvelle-Calédonie est un [archipel] partagé en trois [provinces] et 33 [communes]. La plus peuplée est [Nouméa].',w:['continent','Koné','départements'],
 c:['Pour dire où j’habite, j’emboîte les lieux : mon quartier ou ma tribu, ma commune, ma province, la Nouvelle-Calédonie, l’Océanie, la Terre.','Pour dire où j’habite, le nom du pays suffit toujours.','Toutes les communes ont à peu près le même nombre d’habitants.'],
 r:'La Nouvelle-Calédonie est un archipel d’Océanie. Elle est partagée en trois provinces (Nord, Sud, Îles Loyauté), elles-mêmes partagées en 33 communes. La population est très concentrée dans le Sud : Nouméa compte 85 976 habitants en 2025, et le Grand Nouméa environ deux habitants sur trois. Pour dire où l’on vit, on change d’échelle, du plus petit lieu au plus grand.'}});

E(1,{q:'Pourquoi les paysages de Nouvelle-Calédonie sont-ils si différents d’un endroit à l’autre ?',
h:['Parce que le relief, la pluie, le sol et les humains changent d’un endroit à l’autre','Parce que chaque commune choisit son paysage','En fait, tous les paysages se ressemblent'],
pg:[
P('Lire une photo de paysage',I('bovinskoumac'),
 [Q('Que voit-on au premier plan ?',['Des bovins dans une prairie','La mer','Des immeubles']),V('Ce paysage montre une activité humaine : l’élevage.',1)],
 [Q('Sur quelle côte trouve-t-on surtout ce type de paysage ?',['La côte Ouest, plus sèche','La côte Est, très humide','Les îles Loyauté']),W('Décris ce paysage en trois plans.','Au premier plan, un troupeau de bovins ; au second plan, une prairie et quelques arbres (savane) ; à l’arrière-plan, des collines ou des montagnes. C’est un paysage de brousse, avec de l’élevage.')],
 'Premier plan = le plus proche ; arrière-plan = le plus loin.'),
P('Côte Est, côte Ouest, îles',[I('hienghene'),I('caseslifou')],
 [R('Relie chaque paysage à sa description.',[['Hienghène (côte Est)','Forêt, vallées, rochers dans le lagon'],['Lifou (îles Loyauté)','Île plate de corail, sans rivière'],['Bourail (côte Ouest)','Plaines et savanes, élevage']]),V('Il pleut plus sur la côte Est que sur la côte Ouest.',1)],
 [Q('Pourquoi n’y a-t-il pas de rivière sur les îles Loyauté ?',['Parce que le sol de corail laisse passer l’eau de pluie','Parce qu’il n’y pleut jamais','Parce que les rivières ont été bouchées']),W('Compare les paysages de Hienghène et de Lifou : relief, eau, végétation.','Hienghène a des montagnes, des vallées étroites, des rivières et une forêt humide ; Lifou est plate, faite de corail, sans rivière, avec des falaises, une forêt plus basse et des plages.')],
 'Pense au relief (plat ou montagneux) et à la pluie.'),
P('Un paysage construit',[I('noumea'),M('Carte de l’atlas : les grands paysages de la Nouvelle-Calédonie')],
 [Q('Qu’est-ce qui domine dans le paysage de Nouméa ?',['Ce que les humains ont construit','La forêt','Le maquis minier']),Q('Où sont les terres rouges et le maquis ?',['Dans le Sud de la Grande Terre','Sur les îles Loyauté','À Nouméa'])],
 [Q('Comment appelle-t-on un paysage où presque tout est construit ?',['Un paysage urbain','Un paysage rural','Un paysage naturel']),W('Classe ces paysages du plus naturel au plus construit : plaine des Lacs, prairie d’élevage de Bourail, centre de Nouméa. Justifie.','Plaine des Lacs (presque pas d’aménagement), puis la prairie de Bourail (la nature est utilisée pour l’élevage), puis le centre de Nouméa (presque tout est construit).')],
 'Cherche les traces des humains : routes, maisons, clôtures, champs.')],
f:{p:'Sur la côte [Ouest], on voit des plaines et des savanes. La côte [Est], plus pluvieuse, a des forêts. Les îles Loyauté sont faites de [corail]. À Nouméa, le paysage est [urbain].',w:['neige','rural','sable noir'],
 c:['Les paysages changent selon le relief, la pluie, le sol et ce que les humains ont construit ou cultivé.','Les paysages changent seulement selon le nombre d’habitants.','Tous les paysages de Nouvelle-Calédonie sont des forêts.'],
 r:'Un paysage se décrit en plans (premier plan, second plan, arrière-plan). En Nouvelle-Calédonie, il change beaucoup : plaines et savanes de la côte Ouest, plus sèche ; vallées et forêts de la côte Est, très arrosée ; montagnes de la chaîne ; terres rouges et maquis du Sud ; îles plates de corail aux Loyauté ; paysage urbain à Nouméa. Le relief, la pluie, le sol et les activités humaines expliquent ces différences.'}});

E(2,{q:'La Nouvelle-Calédonie est-elle seule au milieu du Pacifique ?',
h:['Non : elle a des voisins proches, des îles et deux grands pays, l’Australie et la Nouvelle-Zélande','Oui : il n’y a rien autour à des milliers de kilomètres','Elle est collée à l’Australie'],
pg:[
P('Nos voisins et leurs distances',TB('Distances à vol d’oiseau depuis Nouméa',['Ville','Pays','Distance'],[['Port-Vila','Vanuatu','environ 540 km'],['Suva','Fidji','environ 1 330 km'],['Brisbane','Australie','environ 1 470 km'],['Auckland','Nouvelle-Zélande','environ 1 810 km'],['Sydney','Australie','environ 1 970 km'],['Papeete','Polynésie française','environ 4 610 km']],'Calcul de l’atlas (distance en ligne droite sur le globe).'),
 [Q('Quelle est la capitale la plus proche de Nouméa ?',['Port-Vila (Vanuatu)','Sydney (Australie)','Papeete']),O('Range du plus proche au plus loin.',['Port-Vila','Suva','Brisbane','Auckland','Papeete'])],
 [Q('Combien de fois Papeete est-il plus loin que Port-Vila, environ ?',['Environ 8 fois','Environ 2 fois','Environ 50 fois']),W('Que veut dire « à vol d’oiseau » ? Pourquoi un avion fait-il souvent un peu plus ?','C’est la distance en ligne droite entre deux lieux. Un avion suit des routes aériennes et fait parfois des détours ou des escales : son trajet est un peu plus long.')],
 'Divise 4 610 par 540.'),
P('Un pays-continent',[I('outback'),M('Carte de l’atlas : l’Océanie et nos voisins')],
 [V('L’Australie est beaucoup plus grande que la Nouvelle-Calédonie.',1),Q('Où vivent la plupart des Australiens ?',['Près des côtes','Au centre, dans le désert','Sur des bateaux'])],
 [Q('Pourquoi dit-on que l’Australie est un « pays-continent » ?',['C’est un seul pays aussi grand qu’un continent','Elle est partagée en plusieurs continents','Elle n’a pas de côtes']),W('Explique pourquoi le centre de l’Australie est presque vide d’habitants.','Le centre est un désert très sec et très chaud ; il est difficile d’y cultiver et d’y vivre. Les habitants se sont installés près des côtes, où il pleut davantage et où sont les ports.')],
 'Regarde la photo : de quelle couleur est le centre du pays ?'),
P('Trois régions d’îles',X('Les mots des îles','Document de l’atlas','Mélanésie veut dire « îles noires », Polynésie « nombreuses îles », Micronésie « petites îles ». Ces noms ont été donnés par des navigateurs européens au XIXe siècle. La Nouvelle-Calédonie, le Vanuatu et les Fidji sont en Mélanésie ; Tahiti, Wallis, les Samoa et Tonga en Polynésie.','Mélanésie veut dire « îles noires ». Polynésie veut dire « nombreuses îles ». Micronésie veut dire « petites îles ». La Nouvelle-Calédonie est en Mélanésie. Tahiti et Wallis sont en Polynésie.'),
 [R('Relie chaque île à sa région.',[['Nouvelle-Calédonie','Mélanésie'],['Tahiti','Polynésie'],['Guam','Micronésie']]),V('Wallis-et-Futuna est un territoire français.',1)],
 [Q('Quelles sont les trois pointes du triangle polynésien ?',['Hawaï, Rapa Nui et la Nouvelle-Zélande','Tahiti, Fidji et Nouméa','Sydney, Tokyo et Hawaï']),W('Pourquoi beaucoup de Wallisiens et de Futuniens vivent-ils en Nouvelle-Calédonie ?','Wallis-et-Futuna est un petit territoire français, avec peu de travail ; depuis les années 1950, beaucoup de familles sont venues en Nouvelle-Calédonie, plus grande, pour travailler (notamment dans le nickel et le bâtiment) et étudier.')],
 'Polynésie = « nombreuses îles ».')],
f:{p:'L’Océanie réunit l’[Australie], la Nouvelle-Zélande et des milliers d’[îles]. Notre voisin le plus proche est le [Vanuatu]. La Nouvelle-Calédonie est en [Mélanésie].',w:['Europe','Polynésie','Japon'],
 c:['La Nouvelle-Calédonie a des voisins proches (Vanuatu, Fidji) et deux grands pays (Australie, Nouvelle-Zélande) ; elle fait partie de la Mélanésie.','La Nouvelle-Calédonie est la plus grande île d’Océanie.','La Nouvelle-Calédonie n’a aucun voisin à moins de 5 000 km.'],
 r:'La Nouvelle-Calédonie fait partie de l’Océanie, le continent le moins peuplé. Ses voisins les plus proches sont des archipels de Mélanésie : le Vanuatu (environ 540 km) et les Fidji (environ 1 330 km). L’Australie, un pays-continent, est à environ 1 470 km (Brisbane), la Nouvelle-Zélande à environ 1 810 km (Auckland). Wallis-et-Futuna et la Polynésie française sont, comme nous, des territoires français du Pacifique.'}});

E(3,{q:'La Nouvelle-Calédonie est-elle loin de la France ?',
h:['Oui, à environ 16 700 km de Paris, mais elle est liée à la France, qui a des territoires dans trois océans','Non, elle est juste à côté de Paris','Elle est en Europe'],
pg:[
P('Deux hémisphères',[I('planisphere'),M('Carte de l’atlas : la Nouvelle-Calédonie, la France et le monde')],
 [Q('Dans quel hémisphère est la Nouvelle-Calédonie ?',['L’hémisphère Sud','L’hémisphère Nord','Sur l’équateur']),V('La France hexagonale est dans l’hémisphère Nord.',1)],
 [Q('En décembre, quelle saison est-ce à Paris ?',['L’hiver','L’été','La saison des cyclones']),W('Pourquoi les saisons sont-elles inversées entre Nouméa et Paris ?','Les deux villes sont de part et d’autre de l’équateur : quand l’hémisphère Sud reçoit le plus de soleil (décembre), l’hémisphère Nord en reçoit le moins. C’est l’été chez nous et l’hiver en France.')],
 'L’équateur coupe la Terre en deux moitiés.'),
P('La France dans trois océans',TB('Quelques territoires français d’outre-mer',['Territoire','Océan'],[['Guadeloupe, Martinique, Guyane','Atlantique'],['La Réunion, Mayotte','Indien'],['Nouvelle-Calédonie, Polynésie française, Wallis-et-Futuna','Pacifique']],'Tableau de l’atlas.'),
 [R('Relie chaque territoire à son océan.',[['La Réunion','Océan Indien'],['Martinique','Océan Atlantique'],['Nouvelle-Calédonie','Océan Pacifique']]),Q('Quelle est la capitale de la France ?',['Paris','Nouméa','Marseille'])],
 [Q('La Nouvelle-Calédonie fait-elle partie de l’Union européenne ?',['Non, mais elle lui est associée','Oui, comme la France hexagonale','Non, et elle n’a aucun lien avec elle']),W('Pourquoi dit-on que la France est présente dans le monde entier ?','Grâce à ses territoires d’outre-mer, la France a des terres et des espaces maritimes dans l’océan Atlantique, l’océan Indien et le Pacifique, sur plusieurs continents.')],
 'Cherche les noms en bas de la carte de l’atlas.'),
P('Changer d’échelle',X('Du plus petit au plus grand','Document de l’atlas','Nouméa est une commune de la province Sud. La province Sud est en Nouvelle-Calédonie. La Nouvelle-Calédonie est en Océanie et elle est liée à la France. Paris est à environ 16 700 km à vol d’oiseau : en avion, il faut environ une journée, avec au moins une escale.','Nouméa est dans la province Sud, en Nouvelle-Calédonie, en Océanie. Paris est à environ 16 700 km. En avion, il faut environ une journée.'),
 [O('Range du plus petit au plus grand.',['Nouméa','La province Sud','La Nouvelle-Calédonie','L’Océanie','Le monde']),T('Paris est à environ [16 700] km de Nouméa.',['1 670','167 000'])],
 [Q('Quelle carte choisir pour montrer à la fois Nouméa et Paris ?',['Un planisphère','Le plan de Nouméa','La carte de la province Sud']),W('Pourquoi a-t-on besoin de cartes à différentes échelles ?','Une carte à grande échelle (plan de la commune) montre beaucoup de détails sur un petit espace ; un planisphère montre le monde entier avec peu de détails. On choisit l’échelle selon ce qu’on veut montrer.')],
 'Plus l’espace montré est grand, moins on voit de détails.')],
f:{p:'La Nouvelle-Calédonie est dans l’hémisphère [Sud]. Paris est à environ [16 700] km. La France a des territoires dans [trois] océans.',w:['Nord','1 670','deux'],
 c:['La Nouvelle-Calédonie est très loin de Paris, dans l’autre hémisphère, mais elle est liée à la France, présente dans trois océans.','La Nouvelle-Calédonie est en Europe, près de Paris.','La France n’a aucun territoire hors d’Europe.'],
 r:'La Nouvelle-Calédonie est en Océanie, dans l’hémisphère Sud, à environ 16 700 km de Paris à vol d’oiseau : les saisons y sont inversées par rapport à la France hexagonale. Elle est liée à la France, qui a des territoires dans l’Atlantique, l’océan Indien et le Pacifique. Elle n’est pas dans l’Union européenne, mais lui est associée. Selon ce qu’on veut montrer, on choisit une carte à une échelle différente, du plan de la commune au planisphère.'}});
})();
