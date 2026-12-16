"""Junta los trozos de fuente/ en los archivos que sirve la web.

  fuente/inicio-css/*.css  → inicio.css   (estilos de la portada; antes dentro de index.html)
  fuente/demos-css/*.css   → demos.css    (estilos de las mini demos «Ver app»)
  fuente/demos-js/*.js     → demos.js     (mini demos: 000 utilidades, una por demo, final = abrir/cerrar)

Los trozos se unen en orden alfabético (prefijo NNN): el orden importa en CSS, no lo cambies sin motivo.
Los trozos de demos-js no son JavaScript válido por separado (todos van dentro del mismo bloque).

Uso:
  python3 construir.py              regenera los archivos y valida el JS con node --check
  python3 construir.py --comprobar  falla si algún archivo no coincide con sus trozos (lo usa el pre-commit)
"""
import glob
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


def main():
    comprobar = '--comprobar' in sys.argv
    mal = []
    for salida, patron in SALIDAS.items():
        nuevo = unir(patron)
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
        for js in ('demos.js', 'inicio.js'):
            r = subprocess.run(['node', '--check', os.path.join(AQUI, js)], capture_output=True, text=True)
            if r.returncode:
                sys.exit(f'{js} no es JavaScript válido:\n{r.stderr}')
        print('JS válido (node --check)')


if __name__ == '__main__':
    main()
