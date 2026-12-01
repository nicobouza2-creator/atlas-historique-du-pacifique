/* Atlas de géographie — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Sommaire de l’atlas : toutes les notions de géographie de l’école (cycle 2 « Questionner l’espace », cycle 3) et du collège
   (programmes adaptés à la Nouvelle-Calédonie). Statut : ok = couvert, part = en partie, todo = à faire.
   Liens : [volet, n° de chapitre (1 = premier)] ; un volet absent de cette page s’ouvre dans l’atlas du Pacifique (P:…).
   Intitulés du cycle 2 et du cycle 3 : programmes nationaux contextualisés par la DENC (à confirmer avec le texte en vigueur). */
window.GEOPROG={
NIV:[
 {id:'c2',k:'École',t:'Cycle 2 (CP-CE2) · Questionner l’espace',th:[
  {t:'Se repérer dans l’espace et le représenter',s:[
   ['Le plan : la classe, l’école, le quartier','todo',[]],
   ['La carte et le globe : situer un lieu','part',[['lieux',1],['lieux',4]]],
   ['S’orienter : points cardinaux, se situer par rapport à des repères','part',[['geonc',1],['lieux',1]]]]},
  {t:'Explorer les organisations du monde',s:[
   ['Le village, la ville, la tribu','part',[['geonc',4]]],
   ['Les paysages : les reconnaître, les décrire','part',[['lieux',2]]],
   ['Comparer des modes de vie, ici et ailleurs','todo',[]]]}]},
 {id:'cm1',k:'École',t:'CM1 (cycle 3)',th:[
  {t:'Thème 1 — Découvrir le(s) lieu(x) où j’habite',s:[
   ['Où est mon lieu de vie ? (commune, province, pays)','ok',[['lieux',1]]],
   ['Décrire un paysage de Nouvelle-Calédonie','ok',[['lieux',2],['geonc',1]]],
   ['En Océanie : îles, Australie, Nouvelle-Zélande','ok',[['lieux',3]]],
   ['La Nouvelle-Calédonie, la France, l’Europe et le monde','ok',[['lieux',4],['mondial',1]]]]},
  {t:'Thème 2 — Se loger, travailler, se cultiver, avoir des loisirs',s:[
   ['Habiter : ville, brousse, tribu, îles','part',[['geonc',3],['geonc',4]]],
   ['Travailler : les activités de ma commune et du pays','part',[['geonc',6],['nickel',9]]],
   ['Se cultiver, avoir des loisirs : les espaces touristiques','todo',[],'exemples commune par commune : fouille en cours par l’IA locale']]},
  {t:'Thème 3 — Consommer',s:[
   ['Satisfaire les besoins en eau et en énergie','todo',[]],
   ['Satisfaire les besoins alimentaires : d’où vient ce que je mange ?','todo',[]]]}]},
 {id:'cm2',k:'École',t:'CM2 (cycle 3)',th:[
  {t:'Thème 1 — Se déplacer',s:[
   ['Se déplacer en Nouvelle-Calédonie et dans le Pacifique','part',[['geonc',5]]],
   ['Se déplacer en France hexagonale','todo',[]],
   ['Se déplacer dans un autre lieu du monde','todo',[]]]},
  {t:'Thème 2 — Communiquer d’un bout à l’autre du monde grâce à l’Internet',s:[
   ['Un monde de réseaux','part',[['mondial',7],['geonc',5]]],
   ['Un habitant connecté au monde','todo',[]],
   ['Des habitants inégalement connectés','todo',[]]]},
  {t:'Thème 3 — Mieux habiter',s:[
   ['Favoriser la place de la nature en ville','todo',[]],
   ['Recycler','todo',[]],
   ['Habiter un écoquartier','todo',[]]]}]},
 {id:'6e',k:'Collège',t:'6e (cycle 3)',th:[
  {t:'Thème 1 — Habiter une métropole',s:[['Les métropoles et leurs habitants','part',[['mondial',5]]],['La ville de demain','todo',[]]]},
  {t:'Thème 2 — Habiter un espace de faible densité',s:[['Habiter un espace à fortes contraintes naturelles ou de grande biodiversité','part',[['mondial',3],['geonc',4]]],['Habiter un espace de faible densité à vocation agricole','part',[['geonc',4],['geonc',6]]]]},
  {t:'Thème 3 — Habiter les littoraux',s:[['Littoral industrialo-portuaire, littoral touristique','part',[['geonc',7],['nickel',4]],'étude de cas possible en Nouvelle-Calédonie']]},
  {t:'Thème 4 — Le monde habité',s:[['La répartition de la population mondiale et ses dynamiques','ok',[['mondial',4],['P:monde',9]]],['La variété des formes d’occupation spatiale dans le monde','part',[['mondial',5]]]]}]},
 {id:'5e',k:'Collège',t:'5e (cycle 4)',th:[
  {t:'Thème 1 — La question démographique et l’inégal développement',s:[['La croissance démographique et ses effets','part',[['mondial',4]],'un PMA peut être choisi en Océanie'],['Répartition de la richesse et de la pauvreté dans le monde','ok',[['mondial',10]]]]},
  {t:'Thème 2 — Des ressources limitées, à gérer et à renouveler',s:[['L’énergie, l’eau : des ressources à ménager et à mieux utiliser','todo',[]],['L’alimentation : nourrir une humanité en croissance','todo',[]]]},
  {t:'Thème 3 — Prévenir les risques, s’adapter au changement global',s:[['Le changement global et ses principaux effets géographiques régionaux','ok',[['mondial',11],['geonc',2]],'étude de cas en Océanie'],['Prévenir les risques industriels et technologiques','part',[['nickel',8]]]]}]},
 {id:'4e',k:'Collège',t:'4e (cycle 4)',th:[
  {t:'Thème 1 — L’urbanisation du monde',s:[['Espaces et paysages de l’urbanisation : centres et périphéries','part',[['mondial',5]]],['Des villes inégalement connectées aux réseaux de la mondialisation','part',[['mondial',5],['mondial',7]]]]},
  {t:'Thème 2 — Les mobilités humaines transnationales',s:[['Un monde de migrants','ok',[['mondial',8]]],['Le tourisme et ses espaces','ok',[['mondial',8]]]]},
  {t:'Thème 3 — Des espaces transformés par la mondialisation',s:[['Mers et océans : un monde maritimisé','ok',[['mondial',6],['geonc',7]]],['L’adaptation du territoire des États-Unis aux nouvelles conditions de la mondialisation','todo',[]],['Les dynamiques d’un grand ensemble géographique africain','todo',[]]]}]},
 {id:'3e',k:'Collège',t:'3e (cycle 4)',th:[
  {t:'Thème 1 — Dynamiques territoriales de la France contemporaine',s:[['Les aires urbaines, une nouvelle géographie d’une France mondialisée','todo',[]],['Les espaces productifs et leurs évolutions','part',[['nickel',9],['geonc',6]]],['Les espaces de faible densité et leurs atouts','todo',[]]]},
  {t:'Thème 2 — Pourquoi et comment aménager le territoire ?',s:[['Aménager pour répondre aux inégalités entre territoires, à toutes les échelles','todo',[]],['Aménager la Nouvelle-Calédonie : vers le rééquilibrage','ok',[['nickel',6],['geonc',3],['geonc',5]],'le programme attend un croquis']]},
  {t:'Thème 3 — La France et l’Union européenne',s:[['L’Union européenne, un nouveau territoire de référence et d’appartenance','todo',[]],['La France et l’Europe dans le monde','part',[['lieux',4]]]]}]}
],
/* volets prévus, dans l’ordre du chantier (le premier « à faire » est le prochain) */
SUITE:[
 ['fait','Découvrir les lieux où j’habite','CM1, thème 1','4 chapitres (ma commune, paysages, Océanie, France et monde), 4 enquêtes, exercices à entourer et colorier, fiches séquences, outil « Ma commune » sur les 33 communes.'],
 ['fait','Géographie de la NC · Le nickel · Monde et mondialisation','repris de l’atlas du Pacifique','28 chapitres déjà faits, avec leurs enquêtes et leurs dossiers PDF et Word.'],
 ['à faire','Se repérer : le plan, la carte, le globe','cycle 2','plan de la classe et de l’école, du plan à la carte, légende, points cardinaux, globe.'],
 ['à faire','Village, ville, tribu · paysages · modes de vie','cycle 2','avec les exemples commune par commune.'],
 ['à faire','Se loger, travailler, avoir des loisirs','CM1, thème 2','habiter, travailler, le tourisme dans chaque commune (fouille de l’IA locale en cours).'],
 ['à faire','Consommer : eau, énergie, alimentation','CM1, thème 3',''],
 ['à faire','Se déplacer · Communiquer · Mieux habiter','CM2',''],
 ['à faire','Habiter une métropole, la faible densité, les littoraux','6e',''],
 ['à faire','Ressources, risques et changement global','5e',''],
 ['à faire','États-Unis, Afrique, urbanisation','4e',''],
 ['à faire','France et Nouvelle-Calédonie : territoires, aménagement, Union européenne','3e','']
],
PAC:'https://nicobouza2-creator.github.io/atlas-historique-du-pacifique/'
};
