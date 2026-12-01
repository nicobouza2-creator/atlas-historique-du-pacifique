/* Atlas de géographie — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Données « élèves » du volet « Découvrir les lieux où j’habite » (même format que d-colonies.js) :
   FACILE.lieux[chapitre][étape], QCM.lieux[chapitre][question] (deux mauvaises réponses), GAL.lieux[chapitre].
   EXOS.data['lieux-<chapitre>'] : « J’entoure, je colorie » (format de entoure.js). À charger avant v-lieux.js. */
window.FACILE=window.FACILE||{};window.QCM=window.QCM||{};window.GAL=window.GAL||{};

window.FACILE.lieux=[
['🌍 Sur le globe, je cherche l’*océan Pacifique*. La *Nouvelle-Calédonie* est un petit point, à l’est de l’*Australie*.',
 '🏝️ La Nouvelle-Calédonie est un *archipel* : un groupe d’*îles*. La plus grande est la *Grande Terre*.',
 '🗺️ Le pays a *trois provinces* : Nord, Sud et Îles Loyauté. Le plus de monde vit dans la province *Sud*.',
 '🏘️ Il y a *33 communes*. Chaque commune a une *mairie* et un *maire*. La plus grande ville est *Nouméa*.',
 '⭐ Voici *ma commune*. Je regarde dans quelle *province* elle est et combien de *gens* y vivent.',
 '📮 Mon adresse sur la Terre : ma *commune* → ma *province* → la *Nouvelle-Calédonie* → l’*Océanie* → la *Terre*.'],
['👀 Un *paysage*, c’est tout ce que je vois : les *montagnes*, l’*eau*, les *plantes*, les *maisons*.',
 '🐄 Sur la côte *Ouest*, il y a de grandes *plaines*, des *savanes* et des *vaches*.',
 '⛰️ La *chaîne* de montagnes traverse l’île. Le plus haut sommet est le *mont Panié*.',
 '🌧️ Sur la côte *Est*, il pleut beaucoup. Il y a des *forêts* et des *vallées*.',
 '🟥 Dans le *Sud*, la terre est *rouge*. Il y a des *lacs* et de petits arbustes.',
 '🏖️ Les îles *Loyauté* sont plates, faites de *corail*, avec des *plages*.',
 '🏙️ À *Nouméa*, presque tout est *construit* : c’est la *ville*.'],
['🌏 L’*Océanie*, c’est l’*Australie*, la *Nouvelle-Zélande* et beaucoup d’*îles*.',
 '🛶 Notre voisin le plus proche est le *Vanuatu*, à environ *540 km*.',
 '🦘 L’*Australie* est un pays *immense*. Au centre, c’est un *désert*.',
 '🌋 La *Nouvelle-Zélande* a deux grandes îles, avec des *montagnes* et des *volcans*.',
 '🔺 Il y a trois régions d’îles : *Mélanésie* (chez nous), *Polynésie* et *Micronésie*.',
 '🇫🇷 *Wallis-et-Futuna* et la *Polynésie française* sont aussi *françaises*.'],
['🗺️ Le *planisphère* montre toute la Terre à plat, avec les *continents* et les *océans*.',
 '☀️ Nous sommes dans l’hémisphère *Sud*. En décembre, c’est l’*été* chez nous et l’*hiver* à Paris.',
 '🗼 La *France hexagonale* est en *Europe*. Sa capitale est *Paris*.',
 '✈️ Paris est à environ *16 700 km*. En avion, il faut environ *une journée*.',
 '🌊 La France a des territoires dans *trois océans* : Atlantique, Indien et Pacifique.',
 '🔎 *Changer d’échelle*, c’est passer de ma *commune* au *monde* entier.']
];

window.QCM.lieux=[
[['Deux','Cinq'],['22','100'],['Koné','Lifou'],['Dans aucune province','Dans toutes les provinces']],
[['L’arrière-plan, puis le premier plan, puis le ciel','On commence par ce qui est le plus joli'],['Parce qu’elle est plus près de l’Australie','Parce qu’il y fait plus froid'],['Montagneuses, avec de grandes rivières','Couvertes de neige'],['Le mont Humboldt (1 618 m)','Le Koniambo']],
[['Les Fidji, à environ 1 330 km','L’Australie, à environ 1 470 km'],['Au centre du pays, dans le désert','Sur de petites îles'],['En Polynésie','En Micronésie'],['La Réunion et la Martinique','Tonga et les Samoa']],
[['Dans l’hémisphère Nord','Sur l’équateur'],['Environ 1 670 km','Environ 167 000 km'],['Seulement dans le Pacifique','Dans l’Atlantique et la Méditerranée'],['L’été','La saison des cyclones']]
];

window.GAL.lieux=[['noumea','kone','caseslifou'],['marchebourail','maquis','recif','paysagesud'],['tasmanie','vanuatuiss'],['nuitterre','avion']];

(function(){
var X=window.EXOS=window.EXOS||{};X.data=X.data||{};
function T(s){var a=s.split('|');return [a[2]||'',a[0],+a[1]];}
function E(id,eq,ei,cq,pal,ci){X.data[id]={e:{q:eq,it:ei.map(T)},c:{q:cq,pal:pal,it:ci.map(T)}};}
E('lieux-0','Entoure les trois provinces de la Nouvelle-Calédonie.',['province Nord|1','province Sud|1','province des Îles Loyauté|1','province de Nouméa|0','province de l’Ouest|0','Océanie|0'],
 'Colorie en vert les communes de la province Nord, en bleu celles de la province Sud, en jaune celles des Îles Loyauté.',[['vert','province Nord'],['bleu','province Sud'],['jaune','Îles Loyauté']],['Koné|0','Pouembout|0','Hienghène|0','Nouméa|1','Bourail|1','Lifou|2','Maré|2']);
E('lieux-1','Entoure ce que l’on voit dans un paysage de la côte Est.',['la forêt humide|1|🌳','des vallées étroites|1','des rivières|1|🏞️','de grandes savanes sèches|0','un désert de sable|0|🏜️','de la neige|0|❄️'],
 'Colorie en vert ce qui est naturel, en rouge ce qui est construit par les humains.',[['vert','naturel'],['rouge','construit']],['la montagne|0|⛰️','le lagon|0|i:lagon','la rivière|0|🏞️','la route|1|🛣️','le pont|1|🌉','la maison|1|🏠','le champ|1|🌾']);
E('lieux-2','Entoure les pays et territoires d’Océanie.',['Australie|1|🦘','Nouvelle-Zélande|1','Vanuatu|1','Fidji|1','Japon|0|🗾','France hexagonale|0|🗼'],
 'Colorie en orange ce qui est en Mélanésie, en violet ce qui est en Polynésie.',[['orange','Mélanésie'],['violet','Polynésie']],['Nouvelle-Calédonie|0','Vanuatu|0','Fidji|0','Tahiti|1','Wallis|1','Samoa|1']);
E('lieux-3','Entoure les territoires français.',['la Nouvelle-Calédonie|1','La Réunion|1','la Guadeloupe|1','la Polynésie française|1','l’Australie|0','le Vanuatu|0'],
 'Colorie en bleu ce qui est dans l’hémisphère Nord, en jaune ce qui est dans l’hémisphère Sud.',[['bleu','hémisphère Nord'],['jaune','hémisphère Sud']],['Paris|0|🗼','la Martinique|0','Nouméa|1','La Réunion|1','Sydney|1']);
})();
