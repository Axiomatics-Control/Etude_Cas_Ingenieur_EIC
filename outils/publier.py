"""Prépare une nouvelle version de l'appli. À lancer avant le commit.

    python3 outils/publier.py 1.1.0 "Première nouveauté." "Deuxième nouveauté."
    python3 outils/publier.py --verifier

Écrit de façon cohérente :
  - versions.js  : numéro affiché et historique
  - version.json : version annoncée aux applis installées, avec les nouveautés
  - sw.js        : nom du cache et liste des fichiers gardés hors ligne
Puis contrôle le dépôt : fichiers présents, syntaxe, aucune donnée personnelle, aucune clé.
"""
import datetime, json, pathlib, re, shutil, subprocess, sys

R = pathlib.Path(__file__).resolve().parent.parent
MOIS = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split()
lis = lambda f: (R / f).read_text(encoding='utf8')
ecris = lambda f, t: (R / f).write_text(t, encoding='utf8')
num = lambda v: tuple(map(int, v.split('.')))


def fichiers():
    """Tout ce que l'appli charge, sauf version.json (toujours lu en ligne) et le service worker."""
    f = [p.name for p in sorted(R.iterdir()) if p.suffix in ('.js', '.css') and p.name != 'sw.js']
    return ['./', 'index.html', 'manifest.webmanifest'] + f + [f'{d}/{p.name}' for d in ('fonts', 'icons') for p in sorted((R / d).iterdir()) if p.suffix in ('.woff2', '.png')]


def versions():
    return re.findall(r"^\{ v: '([\d.]+)'", lis('versions.js'), re.M)


def verifier():
    err = []
    v = versions()[0]
    if json.loads(lis('version.json'))['version'] != v: err.append('version.json et versions.js ne donnent pas la même version')
    if f"'eic-{v}'" not in lis('sw.js'): err.append('sw.js n’est pas à la version ' + v)
    liste = json.loads(re.search(r'const FICHIERS = (\[.*?\]);', lis('sw.js'), re.S)[1])
    if liste != fichiers(): err.append('la liste hors ligne de sw.js ne correspond pas aux fichiers du dépôt')
    for f in re.findall(r'(?:src|href)="([^":#]+)"', lis('index.html')):
        if not (R / f).exists(): err.append(f'index.html charge {f}, qui n’existe pas')
    if json.loads(lis('manifest.webmanifest'))['id'] != '/Etude_Cas_Ingenieur_EIC/': err.append('l’id du manifeste doit rester /Etude_Cas_Ingenieur_EIC/')
    for p in R.rglob('*'):
        if '.git' in p.parts or not p.is_file(): continue
        if p.name == 'perso.js' or (p.suffix == '.json' and p.name != 'version.json'): err.append(f'{p.name} : dossier privé ou sauvegarde, à retirer du dépôt')
        if p.suffix in ('.js', '.html', '.json') and re.search(r'window\.(PERSO|CIBLE)\s*=[^=]|[\w.]+@[\w-]+\.\w+|0[67](?: ?\d\d){4}\b', p.read_text(encoding='utf8')): err.append(f'{p.name} : semble contenir une donnée personnelle')
    for p in R.rglob('*'):
        if '.git' not in p.parts and p.is_file() and p.suffix in ('.js', '.html', '.json', '.md', '.css', '.py') and re.search(r'sk-ant-[\w-]{20,}|gh[a-z]_\w{30,}|github_pat_\w{20,}', p.read_text(encoding='utf8')): err.append(f'{p.name} : contient une clé ou un jeton. Retire-le, puis révoque-le')
    if shutil.which('node'):
        for p in R.glob('*.js'):
            r = subprocess.run(['node', '--check', str(p)], capture_output=True, text=True)
            if r.returncode: err.append(f'{p.name} : erreur de syntaxe\n{r.stderr}')
    if err: sys.exit('À corriger :\n- ' + '\n- '.join(err))
    print(f'Version {v} : {len(liste)} fichiers, contrôles réussis.')


def main():
    if sys.argv[1:] == ['--verifier']: return verifier()
    if len(sys.argv) < 3 or not re.fullmatch(r'\d+\.\d+\.\d+', sys.argv[1]): sys.exit(__doc__)
    v, notes, prec = sys.argv[1], [n.replace("'", '’') for n in sys.argv[2:]], versions()
    if prec and num(v) <= num(prec[0]): sys.exit(f'La version {v} doit être supérieure à {prec[0]}.')
    j = datetime.date.today(); d = f"{'1er' if j.day == 1 else j.day} {MOIS[j.month - 1]} {j.year}"
    ecris('versions.js', lis('versions.js').replace('window.VERSIONS = [\n', "window.VERSIONS = [\n{ v: '%s', d: '%s', n: [%s] },\n" % (v, d, ', '.join(f"'{n}'" for n in notes)), 1))
    ecris('version.json', json.dumps({'version': v, 'date': d, 'notes': notes}, ensure_ascii=False, indent=2) + '\n')
    s = re.sub(r"const VERSION = '[^']*'", f"const VERSION = 'eic-{v}'", lis('sw.js'))
    ecris('sw.js', re.sub(r'const FICHIERS = \[.*?\];', lambda m: 'const FICHIERS = ' + json.dumps(fichiers(), ensure_ascii=False) + ';', s, flags=re.S))
    verifier()


main()
