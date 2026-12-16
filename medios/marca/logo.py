"""Logo maestro de Forzinova: hexágono de oro con grosor, cristal y gema facetada.
Uso: python logo.py <carpeta de salida>  -> forzinova-logo.svg, favicon.svg, forzinova-logo-silueta.svg"""
import math, sys

def pts(r, cx=100, cy=100):
    return [(cx + r * math.cos(math.radians(-90 + 60 * k)), cy + r * math.sin(math.radians(-90 + 60 * k))) for k in range(6)]
def hexa(r, cx=100, cy=100):
    return ' '.join(f'{x:.2f},{y:.2f}' for x, y in pts(r, cx, cy))

FAC = ['#fff1b8', '#f6d86e', '#c99a22', '#8f6a10', '#b8891c', '#f0cf5c']
LUZ = [.10, .03, -.22, -.34, -.16, .06]

def emblema(i='fz', R=80, W=14, G=41, canto=13, canto_gema=7, fino=True, caja='3 10 194 194'):
    v, vr = pts(G), pts(R - W / 2)
    s = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{caja}"><defs>
<linearGradient id="{i}o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset=".2" stop-color="#f3d36b"/><stop offset=".48" stop-color="#9c7412"/><stop offset=".7" stop-color="#f6dc80"/><stop offset="1" stop-color="#7a5a0c"/></linearGradient>
<linearGradient id="{i}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a4208"/><stop offset=".5" stop-color="#8a6612"/><stop offset="1" stop-color="#2b1f03"/></linearGradient>
<radialGradient id="{i}v" cx=".5" cy=".32" r=".8"><stop offset="0" stop-color="#2c3a5e"/><stop offset=".55" stop-color="#111a30"/><stop offset="1" stop-color="#05080f"/></radialGradient>'''
    if fino:
        s += f'<filter id="{i}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>'
    s += '</defs>'
    for n in range(canto, 0, -1):
        s += f'<polygon points="{hexa(R, 100, 100 + n)}" fill="none" stroke="url(#{i}c)" stroke-width="{W}" stroke-linejoin="round"/>'
    s += f'<polygon points="{hexa(R - W / 2 + 1)}" fill="url(#{i}v)"/>'
    for k in range(6):
        a, b, al = vr[k], vr[(k + 1) % 6], LUZ[k]
        s += f'<polygon points="100,100 {a[0]:.2f},{a[1]:.2f} {b[0]:.2f},{b[1]:.2f}" fill="{"#fff" if al > 0 else "#000"}" opacity="{abs(al)}"/>'
    s += f'<polygon points="{hexa(R, 100, 101.6)}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="{W}" stroke-linejoin="round"/>'
    s += f'<polygon points="{hexa(R)}" fill="none" stroke="url(#{i}o)" stroke-width="{W}" stroke-linejoin="round"/>'
    if fino:
        s += f'<polygon points="{hexa(R + W / 2 - 1.6)}" fill="none" stroke="#fffbe6" stroke-opacity=".8" stroke-width="1"/>'
        s += f'<polygon points="{hexa(R - W / 2 + 1.4)}" fill="none" stroke="#3a2a05" stroke-opacity=".85" stroke-width="1.6"/>'
        s += f'<polygon points="{hexa(R - 1)}" fill="none" stroke="#fff8dc" stroke-opacity=".35" stroke-width="1.2"/>'
    for n in range(canto_gema, 0, -1):
        s += f'<polygon points="{hexa(G, 100, 100 + n)}" fill="{"#4d3806" if n > canto_gema * .55 else "#7a5a0c"}"/>'
    for k in range(6):
        a, b = v[k], v[(k + 1) % 6]
        s += f'<polygon points="100,100 {a[0]:.2f},{a[1]:.2f} {b[0]:.2f},{b[1]:.2f}" fill="{FAC[k]}" stroke="{FAC[k]}" stroke-width=".4"/>'
    s += f'<polygon points="{hexa(G * .42)}" fill="#f7dc7c" stroke="#fff6cf" stroke-opacity=".8" stroke-width=".8"/>'
    if fino:
        s += f'<polygon points="{hexa(G)}" fill="none" stroke="#fff6cf" stroke-opacity=".7" stroke-width=".9" stroke-linejoin="round"/>'
        s += f'<ellipse cx="62" cy="44" rx="20" ry="5" transform="rotate(-30 62 44)" fill="#fff" opacity=".75" filter="url(#{i}b)"/>'
        s += f'<ellipse cx="113" cy="84" rx="9" ry="3" transform="rotate(-30 113 84)" fill="#fff" opacity=".8" filter="url(#{i}b)"/>'
    return s + '</svg>\n'

def silueta():
    """Una tinta, para máscaras y usos monocromos: aro y gema."""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 14 172 172"><polygon points="{hexa(78)}" fill="none" stroke="#000" stroke-width="15" stroke-linejoin="round"/>'
            f'<polygon points="{hexa(42)}" fill="#000"/></svg>\n')

if __name__ == '__main__':
    d = sys.argv[1]
    open(f'{d}/forzinova-logo.svg', 'w').write(emblema())
    # Icono de pestaña: aro y gema más gruesos y sin líneas finas, para leerse a 16 px
    open(f'{d}/favicon.svg', 'w').write(emblema('fi', R=77, W=21, G=45, canto=11, canto_gema=6, fino=False, caja='1.5 7 197 197'))
    open(f'{d}/forzinova-logo-silueta.svg', 'w').write(silueta())
    print('ok')
