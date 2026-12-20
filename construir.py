"""Junta los trozos de fuente/ en los archivos que sirve la web.

  fuente/inicio-css/*.css  → inicio.css   (estilos de la portada; antes dentro de index.html)
  fuente/demos-css/*.css   → demos.css    (estilos de las mini demos «Ver app»)
  fuente/demos-js/*.js     → demos.js     (mini demos: 000 utilidades, una por demo, final = abrir/cerrar)
  index.html (data-texto) + fuente/textos-etiquetas.json → textos-editables.json (lista que lee el panel)

Los trozos se unen en orden alfabético (prefijo NNN): el orden importa en CSS, no lo cambies sin motivo.
Los trozos de demos-js no son JavaScript válido por separado (todos van dentro del mismo bloque).

Uso:
  python3 construir.py              regenera los archivos y valida el JS con node --check
  python3 construir.py --comprobar  falla si algún archivo no coincide con sus trozos (lo usa el pre-commit)
"""
import glob
import json
import re
from html.parser import HTMLParser
import os
import shutil
import subprocess
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDAS = {'inicio.css': 'inicio-css/*.css', 'demos.css': 'demos-css/*.css', 'demos.js': 'demos-js/*.js'}


def unir(patron):
    partes = []
    for ruta in sorted(glob.glob(os.path.join(AQUI, 'fuente', patron))):
        with open(ruta, encoding='utf-8', newline='') as f:
            partes.append(f.read())
    return ''.join(partes)


class _Textos(HTMLParser):
    """Recoge el texto de cada elemento con data-texto (debe contener solo texto, sin elementos hijos)."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.pila, self.items, self.errores = [], [], []

    def handle_starttag(self, tag, attrs):
        if self.pila:
            self.errores.append(f'{self.pila[-1]["clave"]}: tiene elementos hijos (<{tag}>)')
        d = dict(attrs)
        if 'data-texto' in d:
            self.pila.append({'clave': d['data-texto'], 'texto': '', 'tag': tag})

    def handle_data(self, data):
        if self.pila:
            self.pila[-1]['texto'] += data

    def handle_endtag(self, tag):
        if self.pila and self.pila[-1]['tag'] == tag:
            e = self.pila.pop()
            self.items.append((e['clave'], re.sub(r'\s+', ' ', e['texto']).strip()))


RE_CLAVE = re.compile(r'^fz_[a-z0-9_]{1,60}$')


def textos_editables():
    """Devuelve el contenido (texto) de textos-editables.json según index.html y la lista de etiquetas."""
    p = _Textos()
    p.feed(open(os.path.join(AQUI, 'index.html'), encoding='utf-8').read())
    et = json.load(open(os.path.join(AQUI, 'fuente', 'textos-etiquetas.json'), encoding='utf-8'))
    err = list(p.errores)
    claves = [c for c, _ in p.items]
    for c in claves:
        if not RE_CLAVE.match(c):
            err.append(f'{c}: clave no válida')
        if claves.count(c) > 1:
            err.append(f'{c}: clave repetida')
        if c not in et:
            err.append(f'{c}: falta su etiqueta en fuente/textos-etiquetas.json')
    for c in et:
        if c not in claves:
            err.append(f'{c}: etiqueta sin elemento data-texto en index.html')
    for c, t in p.items:
        if not t or len(t) > 2000 or re.search(r'[\x00-\x1f\x7f]', t):
            err.append(f'{c}: texto vacío, demasiado largo o con caracteres de control')
        e = et.get(c) or {}
        for k in ('grupo', 'etiqueta'):
            if not (1 <= len(e.get(k, '')) <= 80):
                err.append(f'{c}: {k} debe tener entre 1 y 80 caracteres')
    if not 1 <= len(p.items) <= 400:
        err.append('debe haber entre 1 y 400 textos')
    if err:
        sys.exit('textos-editables.json:\n  ' + '\n  '.join(err))
    textos = [{'clave': c, 'grupo': et[c]['grupo'], 'etiqueta': et[c]['etiqueta'], 'texto': t} for c, t in p.items]
    return json.dumps({'version': 1, 'idioma': 'es', 'textos': textos}, ensure_ascii=False, indent=1) + '\n'


def main():
    comprobar = '--comprobar' in sys.argv
    mal = []
    for salida, patron in list(SALIDAS.items()) + [('textos-editables.json', None)]:
        nuevo = unir(patron) if patron else textos_editables()
        ruta = os.path.join(AQUI, salida)
        actual = open(ruta, encoding='utf-8', newline='').read() if os.path.exists(ruta) else None
        if comprobar:
            if nuevo != actual:
                mal.append(salida)
            continue
        if nuevo != actual:
            with open(ruta, 'w', encoding='utf-8', newline='') as f:
                f.write(nuevo)
            print(f'{salida}: regenerado ({len(nuevo.encode())} bytes) — sube su ?v= en index.html')
        else:
            print(f'{salida}: sin cambios')
    if comprobar:
        if mal:
            sys.exit(f'Desactualizados respecto a fuente/: {", ".join(mal)}. Ejecuta: python3 construir.py')
        return
    if shutil.which('node'):
        for js in ('demos.js', 'inicio.js', 'textos-panel.js'):
            r = subprocess.run(['node', '--check', os.path.join(AQUI, js)], capture_output=True, text=True)
            if r.returncode:
                sys.exit(f'{js} no es JavaScript válido:\n{r.stderr}')
        print('JS válido (node --check)')


if __name__ == '__main__':
    main()
