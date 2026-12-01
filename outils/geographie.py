#!/usr/bin/env python3
"""Fabrique geographie.html (Atlas de géographie, école et collège) à partir de index.html :  python3 outils/geographie.py <dépôt>

© 2026 Nicolas BOUZA — idée, conception et réalisation, avec l'assistance de Claude (Anthropic) — CC BY-NC-ND 4.0.
Même moteur, mêmes modules que l'atlas du Pacifique ; changent le titre, l'accueil, la liste des volets et l'Espace géo.
Ne jamais modifier geographie.html à la main : modifier index.html ou ce script, puis relancer."""
import re, sys, os

VOLETS = ['lieux', 'geonc', 'nickel', 'mondial']   # ordre de l'accueil (js/v-<id>.js, js/enq-<id>.js, js/d-<id>.js s'ils existent)
SANS_DOSSIER = []                           # volets dont les dossiers PDF/Word ne sont pas encore fabriqués
TITRE = 'Atlas de géographie'
SOUS = 'Toute la géographie, du CP à la 3e, centrée sur la Nouvelle-Calédonie : des cartes animées, des enquêtes, des exercices et des fiches séquences. Choisis un volet, ou ouvre l’Espace géo : programmes, ma commune, jeu de la carte.'
DESC = 'Cartes animées pour la géographie de l’école et du collège, centrées sur la Nouvelle-Calédonie.'


def main(repo):
    s = open(os.path.join(repo, 'index.html'), encoding='utf-8').read()
    tags = re.findall(r'<script src="js/[^"]+"></script>\n', s)
    debut, fin = s.index(tags[0]), s.index(tags[-1]) + len(tags[-1])
    js = lambda f: os.path.exists(os.path.join(repo, 'js', f))
    ordre = ['auteur.js', 'geo.js', 'nc-geo.js', 'reperes-monde.js', 'pays.js', 'g-communes.js',
             'img.js', 'engine.js', 'ui.js', 'sprmap.js', 'facile.js', 'activites.js', 'enquete.js']
    ordre += ['enq-%s.js' % v for v in VOLETS if js('enq-%s.js' % v)] + ['enq-q2.js', 'galerie.js']
    ordre += ['d-%s.js' % v for v in VOLETS if js('d-%s.js' % v)]
    ordre += ['v-%s.js' % v for v in VOLETS] + ['entoure.js', 'sequence.js', 'g-prog.js', 'g-espace.js', 'passerelle.js']
    manque = [f for f in ordre if not js(f)]
    assert not manque, manque
    pre = ('<script>window.ATLAS_GEO=true;window.ATLAS_TITRE="%s";window.ENQ_NODOS={%s};</script>\n'
           % (TITRE, ','.join('%s:1' % v for v in SANS_DOSSIER)))
    s = s[:debut] + pre + ''.join('<script src="js/%s"></script>\n' % f for f in ordre) + s[fin:]
    n = s.count('Atlas historique du Pacifique')
    s = s.replace('<h1 id="homeT">Atlas historique du Pacifique</h1>', '<h1 id="homeT">%s</h1>' % TITRE)
    s = re.sub(r'(<h1 id="homeT">[^<]*</h1>\s*<p>)[^<]*(</p>)', r'\g<1>%s\g<2>' % SOUS, s, count=1)
    s = s.replace('Cartes animées d’histoire et de géographie pour l’école, centrées sur le Pacifique et la Nouvelle-Calédonie.', DESC)
    s = s.replace('Atlas historique du Pacifique', TITRE)
    s = s.replace('"url": "https://nicobouza2-creator.github.io/atlas-historique-du-pacifique/"',
                  '"url": "https://nicobouza2-creator.github.io/atlas-historique-du-pacifique/geographie.html"')
    open(os.path.join(repo, 'geographie.html'), 'w', encoding='utf-8').write(s)
    print('geographie.html :', len(ordre), 'scripts,', n, 'mentions du titre remplacées')


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
