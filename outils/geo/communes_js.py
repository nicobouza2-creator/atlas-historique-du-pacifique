import json, sys
from shapely.geometry import shape, mapping
from shapely.ops import unary_union
sys.path.insert(0,'.')
from pop2025 import P, SUD, ILES
NOMS = {'MONT DORE':'Le Mont-Dore','ILE DES PINS':'L’Île-des-Pins','BOULOUPARIS':'Boulouparis','KAALA GOMEN':'Kaala-Gomen'}
def propre(nom, mi):
    if nom in NOMS: return NOMS[nom]
    import unicodedata
    def k(s): return unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower().replace('-',' ').replace('’','').replace("'",'').strip()
    for p in P:
        if k(p).replace('l ile','ile').replace('le ','') == k(mi).replace('le ',''): return p
        if k(p) == k(mi): return p
    raise SystemExit('inconnu '+nom+' '+mi)
d = json.load(open('gj/limites_terrestres_0.geojson'))
out = []
for f in d['features']:
    pr = f['properties']; n = propre(pr['nom'], pr['nom_minus'])
    g = shape(f['geometry']).simplify(0.0025, preserve_topology=True)
    polys = [g] if g.geom_type == 'Polygon' else list(g.geoms)
    polys = [p for p in polys if p.area > 2e-6]     # îlots minuscules retirés
    rings = [[[round(x,3), round(y,3)] for x,y in p.exterior.coords] for p in polys]
    rp = g.representative_point()
    prov = 'sud' if n in SUD else ('iles' if n in ILES else 'nord')
    out.append({'n': n, 'code': pr['code_com'], 'prov': prov, 'pop': P[n], 'km2': round(pr['Shape__Area']/1e6), 'lp': [round(rp.x,3), round(rp.y,3)], 'r': rings})
out.sort(key=lambda c: -c['pop'])
assert len(out) == 33 and len({c['n'] for c in out}) == 33
for c in out: print(c['n'], c['prov'], c['pop'], c['km2'], len(c['r']), sum(len(r) for r in c['r']))
hdr = ('/* Atlas de géographie — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA, avec l’assistance de Claude (Anthropic). '
       'Licence CC BY-NC-ND 4.0. */\n/* Les 33 communes : contours (Géorep, gouvernement de la NC, couche « limites_terrestres », simplifiés), '
       'population municipale au recensement 2025 (décret n° 2025-966 du 18/09/2025, Insee), superficie approchée. Fabriqué par outils/geo/communes_js.py. */\n')
open(sys.argv[1], 'w').write(hdr + 'window.GCOM=' + json.dumps(out, ensure_ascii=False, separators=(',',':')) + ';\n')
