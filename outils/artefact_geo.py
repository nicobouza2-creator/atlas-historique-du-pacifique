#!/usr/bin/env python3
"""Prépare l'artefact claude.ai « Atlas de géographie » :  python3 outils/artefact_geo.py <dépôt> <sortie>

<sortie> reçoit index.html (= geographie.html), js/ (seulement les scripts chargés, minifiés par terser) et img/
(seulement les images utilisées par les volets, les enquêtes, les galeries et les exercices). Lancer outils/geographie.py et outils/seq_pdf.py (PAGE=geographie.html) avant.
terser : variable TERSER = chemin de l'exécutable, sinon « npx terser »."""
import json, os, re, shutil, subprocess, sys
import pack

def main(repo, out):
    if os.path.exists(out): shutil.rmtree(out)
    os.makedirs(os.path.join(out, 'js')); os.makedirs(os.path.join(out, 'img'))
    html = open(os.path.join(repo, 'geographie.html'), encoding='utf-8').read()
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(html)
    scripts = re.findall(r'<script src="js/([^"]+)"></script>', html)
    global VOLS; VOLS = re.findall(r'<script src="js/v-([a-z0-9]+)\.js"></script>', html)
    terser = os.environ.get('TERSER', 'npx terser').split()
    pre = '/* Atlas de géographie · © 2026 Nicolas BOUZA · idée, conception et réalisation : Nicolas BOUZA, avec l’assistance de Claude (Anthropic) · CC BY-NC-ND 4.0 · usage en classe, pas d’usage commercial */'
    ids = set()
    reg = open(os.path.join(repo, 'js', 'img.js'), encoding='utf-8').read()
    for f in scripts:
        src = os.path.join(repo, 'js', f)
        subprocess.run(terser + [src, '-c', 'passes=1', '-m', '--comments', 'false', '-f', 'preamble=' + json.dumps(pre, ensure_ascii=False), '-o', os.path.join(out, 'js', f)], check=True)
        if f.startswith(('v-', 'enq-')):
            s = open(src, encoding='utf-8').read()
            ids |= set(re.findall(r"\bSh\('([A-Za-z0-9_]+)'", s)) | set(re.findall(r"\bI\('([A-Za-z0-9_]+)'", s))
            ids |= {k for k in re.findall(r'\bid: "([A-Za-z0-9_]+)"', s) if '"%s":' % k in reg}   # photos écrites sans Sh() (volets repris de l'artefact)
        if f.startswith('d-'):                                       # galerie et exercices : toute clé entre apostrophes connue de img.js, images « i:clé »
            s = open(src, encoding='utf-8').read(); ids |= set(re.findall(r"\bi:([A-Za-z0-9_]+)", s))
            s = s[s.index('window.GAL.'):] if 'window.GAL.' in s else ''
            ids |= {k for k in re.findall(r"'([A-Za-z0-9_]+)'", s) if '"%s":' % k in reg}
        if f == 'galerie.js':                                        # galeries des volets repris de l'atlas du Pacifique (lues avec node)
            js = "global.window={};require(%s);const G=window.GAL||{};console.log(JSON.stringify(%s.map(v=>G[v]||[])))" % (json.dumps(src), json.dumps(VOLS))
            gal = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)
            ids |= {k for g in gal for ch in g for k in ch if isinstance(k, str) and '"%s":' % k in reg}
    shutil.copy(os.path.join(repo, 'js', 'sprites.js'), os.path.join(out, 'js', 'sprites.js'))   # sprites de carte : chargés par le moteur après le démarrage
    n = 0
    for i in sorted(ids):
        m = re.search(r'"%s":\s*\{"f":\s*"(img/[^"]+)"' % re.escape(i), reg)
        if not m: print('image inconnue :', i); continue
        shutil.copy(os.path.join(repo, m.group(1)), os.path.join(out, m.group(1))); n += 1
    for f in sorted(os.listdir(os.path.join(repo, 'img'))):          # bateaux : le moteur les charge tous au démarrage
        if f.startswith('b-') and f.endswith('.png'): shutil.copy(os.path.join(repo, 'img', f), os.path.join(out, 'img', f)); n += 1
    vols = set(re.findall(r'<script src="js/v-([a-z0-9]+)\.js"></script>', html))
    pack.main(repo, out, vols)                                       # paquets/ : dossiers PDF et Word, fiches de l'Espace collège
    tot = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(out) for f in fs)
    print(len(scripts), 'scripts,', n, 'images,', tot // 1024, 'Ko')

if __name__ == '__main__':
    if len(sys.argv) != 3: sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
