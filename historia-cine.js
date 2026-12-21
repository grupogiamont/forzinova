/* =====================================================================
   NUESTRA HISTORIA · cinemática tipográfica de Forzinova (canvas 2D, sin librerías).
   Ocho movimientos en 64 s: ojo → planeta → sol → túnel → panal → cristal → mandala → espiral.
   Se abre con cualquier elemento [data-cine] o con #historia-cine en la URL.
   El tiempo lo marca el audio cuando suena y un reloj propio cuando no.
   ===================================================================== */
(function () {
  'use strict';

  const DUR = 64;
  const CORTES = [0, 8, 16, 24, 32, 42, 48, 56, 64];
  const LAMINA = [4.6, 13, 20.5, 29.5, 38, 45.4, 53.5, 59.6];   // instante que representa a cada movimiento (láminas estáticas)
  const FINAL_EN = 60.8;
  const SUBS = [
    [0.9, 7.3, 'Despierta.'],
    [8.7, 15.4, 'Todo empieza con una idea.'],
    [16.7, 23.4, '2011 · OSGE Computer.'],
    [24.7, 31.4, 'Cada idea se vuelve código.'],
    [32.8, 41.4, '2017 · Nace Forzinova.'],
    [42.7, 47.5, 'Sin miedo a construir.'],
    [50.2, 55.5, '2026 · La colmena completa.'],
    [56.7, 60.4, 'El código eres tú.'],
  ];

  /* ---------- Las palabras: solo datos reales de la casa ---------- */
  const lista = (id, a) => { a.id = id; return a; };
  const OFICIO = lista('of', ['código', 'idea', 'prototipo', 'servidor', 'agente', 'red', 'panal', 'celda', 'dato', 'diseño', 'despliegue', 'colmena', 'hexágono', 'nube propia', 'automatización', 'pagos', 'móvil', 'agentes']);
  const OJO = lista('oj', ['despierta', 'idea', 'código', 'dato', 'red', 'celda', 'panal', 'diseño', 'prototipo', 'agente', 'servidor', 'despliegue']);
  const PIEL = lista('pi', ['despierta', 'una idea', 'código', 'celda', 'panal', 'red', 'dato', 'prototipo', 'diseño', 'servidor', 'agente', 'despliegue', 'colmena']);
  const IDEA = lista('id', ['idea', 'todo empieza', 'una idea', 'prototipo', 'diseño', 'dato', 'red', 'celda', 'código', 'servidor']);
  const ORIGEN = lista('or', ['2011', 'OSGE Computer', 'el proyecto del que nace todo', '2011', 'OSGE Computer', 'idea', 'prototipo', 'servidor', 'red', 'código']);
  const CODIGO = lista('co', ['idea()', '{ código }', 'agente.run()', 'despliegue()', '=> prototipo', 'dato[ ]', 'red.on()', 'servidor', 'celda++', 'panal.map()', 'diseño', 'if (idea)', 'return código', '// 2011', 'const idea', '</>', 'async agente', 'new Celda()', 'nube.propia', '0x2017']);
  const NACE = lista('na', ['2017', 'Forzinova', 'nace Forzinova', 'panal', 'celda', 'colmena', 'hexágono', 'construir', '2017', 'Forzinova']);
  const COLMENA = lista('cm', ['2026', 'la colmena completa', 'diecisiete proyectos', 'una colmena', '2026', 'colmena', 'panal', 'Forzinova', '2026', 'todas las celdas']);
  const CAPS = lista('ca', ['inteligencia artificial', 'agentes', 'automatización', 'pagos', 'móvil', 'impresión 3D', 'infraestructura propia', 'ciberseguridad']);
  const PROY = lista('pr', ['GM IT', 'ShercoIT', 'GM Bar', 'Forzinova Automation', 'Scan2Tips', 'Trismosim', 'NovaLearn', 'Sell2Auto', 'easylink', 'Print3D', 'El Archivo de Ozain', 'MT5 Signal Bridge', 'Hogar', 'Nube propia', 'App Factory', 'Astra Studio', 'Clínico 360']);
  const TIPOS = lista('ti', ['Gestión IT', 'ecosistema IT', 'hostelería', 'fábrica de agentes', 'pagos B2B', 'propinas por QR', 'astrología y coaching holístico', 'formación', 'automatización de ventas', 'blockchain y tokenización', 'marketplace de impresión 3D', 'domótica', 'nube propia', 'acompañamiento clínico con IA']);
  const TU = lista('tu', ['EL CÓDIGO', 'ERES TÚ', 'FORZINOVA', 'DESPIERTA', 'IDEA', 'CÓDIGO', 'COLMENA', 'CONSTRUYE']);
  const TU2 = lista('t2', ['el código eres tú', 'cada idea se vuelve código', 'sin miedo a construir', 'una colmena', 'diecisiete proyectos', 'despierta', 'todo empieza con una idea']);

  const COL = { oro: [201, 162, 39], claro: [232, 196, 74], palido: [246, 227, 161], blanco: [255, 244, 220], ambar: [226, 144, 42], brasa: [176, 92, 24], bronce: [128, 100, 38], noche: [44, 80, 146], azul: [104, 144, 210], cian: [111, 214, 232], tinta: [8, 14, 28] };
  const rgba = (k, al) => 'rgba(' + COL[k][0] + ',' + COL[k][1] + ',' + COL[k][2] + ',' + al + ')';

  const TAU = Math.PI * 2, PI = Math.PI;
  const cl = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
  const sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
  const eO = (x) => { x = 1 - cl(x); return 1 - x * x * x; };
  const eBack = (x) => { x = cl(x) - 1; return 1 + 2.7 * x * x * x + 1.7 * x * x; };
  const mod = (x, p) => ((x % p) + p) % p;
  const frac = (x) => x - Math.floor(x);
  const hash = (n) => frac(Math.sin(n * 127.1 + 311.7) * 43758.5453);

  /* ---------- Estado ---------- */
  let raiz, cv, ctx, b1, b1x, b2, b2x, elSub, elSubTxt, elBarra, elFinal, btnSonido, btnCerrar, btnVolver, btnOtra, audio;
  let vw = 0, vh = 0, D = 1, cx = 0, cy = 0, u = 1, R = 1, mob = false, den = 1, BASE = 44, MAXW = 44;
  let abierto = false, T = 0, extra = 0, prev = 0, raf = 0, sonido = false, disparador = null, inertes = [];
  let subIdx = -2, finalVisto = false, laminaIdx = -1, laminaTimer = 0, tapaTimer = 0, ajusta = false;
  const reducido = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Sprites de palabras (se pintan una vez; después solo drawImage) ---------- */
  const sc = new Map(), lc = new Map(), gc = new Map();
  const mcv = document.createElement('canvas'), mctx = mcv.getContext('2d');
  function fuente(f) { return (f === 'S' ? '700 ' : '600 ') + BASE + 'px ' + (f === 'r' ? 'Rajdhani' : 'Sora') + ', system-ui, sans-serif'; }
  // Atlas: todas las palabras viven en pocas texturas grandes, así la GPU las pinta por lotes
  const ATLAS = 2048, paginas = [];
  let ax = 0, ay = 0, afila = 0;
  function vaciaSprites() {
    sc.clear(); lc.clear(); ax = ay = afila = 0;
    paginas.length = Math.min(paginas.length, 1);
    if (paginas[0]) paginas[0].getContext('2d').clearRect(0, 0, ATLAS, ATLAS);
  }
  function hueco(w, h) {
    if (ax + w > ATLAS) { ax = 0; ay += afila + 2; afila = 0; }
    if (!paginas.length || ay + h > ATLAS) {
      const p = document.createElement('canvas'); p.width = p.height = ATLAS; paginas.push(p); ax = ay = afila = 0;
    }
    const r = { c: paginas[paginas.length - 1], x: ax, y: ay, w: w, h: h };
    ax += w + 2; if (h > afila) afila = h;
    return r;
  }
  function S1(t, col, f) {
    const key = f + col + '|' + t;
    let s = sc.get(key); if (s) return s;
    const chip = col.charAt(1) === ':', cn = chip ? col.slice(2) : col;
    const fnt = fuente(f);
    mctx.font = fnt;
    const tw = mctx.measureText(t).width, pad = chip ? BASE * 0.34 : BASE * 0.06;
    const w = Math.ceil(tw + pad * 2), h = Math.ceil(BASE * 1.3);
    s = hueco(w, h);
    const x = s.c.getContext('2d');
    x.save(); x.translate(s.x, s.y);
    if (chip) {
      const y0 = h * 0.1, hh = h * 0.8, r = hh * 0.22;
      x.fillStyle = rgba(cn, 1); x.beginPath();
      x.moveTo(r, y0); x.arcTo(w, y0, w, y0 + hh, r); x.arcTo(w, y0 + hh, 0, y0 + hh, r); x.arcTo(0, y0 + hh, 0, y0, r); x.arcTo(0, y0, w, y0, r); x.fill();
      x.fillStyle = '#07101f';
    } else x.fillStyle = rgba(cn, 1);
    x.font = fnt; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText(t, w / 2, h * 0.54);
    x.restore();
    sc.set(key, s); return s;
  }
  function SL(l, col, f) {
    const key = l.id + col + (f || 'r');
    let a = lc.get(key);
    if (!a) { a = l.map((t) => S1(t, col, f || 'r')); lc.set(key, a); }
    return a;
  }
  function brillo(col) {
    let g = gc.get(col); if (g) return g;
    g = document.createElement('canvas'); g.width = g.height = 128;
    const x = g.getContext('2d'), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, rgba(col, 1)); gr.addColorStop(0.22, rgba(col, 0.55)); gr.addColorStop(0.55, rgba(col, 0.14)); gr.addColorStop(1, rgba(col, 0));
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128); gc.set(col, g); return g;
  }

  /* ---------- Primitivas ---------- */
  function base() { ctx.setTransform(D, 0, 0, D, cx * D, cy * D); }
  function W(sp, x, y, rot, size, alpha) {
    if (alpha < 0.02 || size < 3.2) return;
    const k = size / BASE, m = sp.w * k * 0.6 + size;
    if (x < -vw / 2 - m || x > vw / 2 + m || y < -vh / 2 - m || y > vh / 2 + m) return;
    const c = Math.cos(rot) * k * D, s = Math.sin(rot) * k * D;
    ctx.setTransform(c, s, -s, c, (cx + x) * D, (cy + y) * D);
    ctx.globalAlpha = alpha > 1 ? 1 : alpha;
    ctx.drawImage(sp.c, sp.x, sp.y, sp.w, sp.h, -sp.w / 2, -sp.h / 2, sp.w, sp.h);
  }
  function luz(x, y, rad, col, alpha) {
    if (alpha < 0.01) return;
    base(); ctx.globalAlpha = alpha > 1 ? 1 : alpha;
    ctx.drawImage(brillo(col), x - rad, y - rad, rad * 2, rad * 2);
  }
  // Radio de un anillo que se transforma en hexágono (hex 0 = círculo, 1 = hexágono con vértice en hr)
  let _m = 0;
  function rHex(a, r, hex, hr) {
    if (!hex) { _m = 0; return r; }
    const m = mod(a - hr, PI / 3) - PI / 6;
    _m = m * hex;
    return r + (r * 0.8660254 / Math.cos(m) - r) * hex;
  }
  // Anillo de palabras tangentes
  function anillo(sps, seed, r, rot, size, alpha, o) {
    if (alpha < 0.02 || size < 3.2 || r < 2) return;
    const k = size / BASE, gap = (o && o.gap != null ? o.gap : 0.55) * size, hex = o && o.hex || 0, hr = o && o.hr || 0, max = o && o.max || MAXW, n = sps.length;
    const alt = o && o.alt, cada = o && o.cada || 4;
    let ang = 0, i = 0;
    while (i < max) {
      let sp = sps[(seed + i * 5) % n];
      if (alt && (i + seed) % cada === 0) sp = alt[(seed + i * 3) % alt.length];
      let da = (sp.w * k + gap) / r;
      if (hex) { const m0 = Math.cos(mod(rot + ang + da * 0.5 - hr, PI / 3) - PI / 6); da += (da * m0 * m0 / 0.8660254 - da) * hex; }   // en la arista las palabras no se pisan
      if (ang + da > TAU) break;
      const a = rot + ang + da * 0.5, rr = rHex(a, r, hex, hr);
      W(sp, Math.cos(a) * rr, Math.sin(a) * rr, a + PI / 2 - _m, size, alpha);
      ang += da; i++;
    }
  }
  // Palabras radiales (iris, rayos, radios del mandala)
  function radial(sps, seed, r, rot, size, alpha, paso, girar) {
    if (alpha < 0.02 || size < 3.2) return;
    const k = size / BASE, n = Math.max(6, Math.floor(TAU * r / (size * (paso || 1.2)))), m = sps.length;
    for (let j = 0; j < n; j++) {
      const sp = sps[(seed + j * 7) % m], a = rot + j * TAU / n, rr = r + sp.w * k * 0.5;
      W(sp, Math.cos(a) * rr, Math.sin(a) * rr, girar && Math.cos(a) < 0 ? a + PI : a, size, alpha);
    }
  }
  // Anillo de trazos de luz
  function trazos(r, n, rot, len, th, alpha, hex, hr) {
    if (alpha < 0.01) return;
    ctx.globalAlpha = alpha > 1 ? 1 : alpha;
    for (let j = 0; j < n; j++) {
      const a = rot + j * TAU / n, rr = rHex(a, r, hex || 0, hr || 0), t = a + PI / 2 - _m;
      const c = Math.cos(t) * D, s = Math.sin(t) * D;
      ctx.setTransform(c, s, -s, c, (cx + Math.cos(a) * rr) * D, (cy + Math.sin(a) * rr) * D);
      ctx.fillRect(-len / 2, -th / 2, len, th);
    }
  }
  // Fila horizontal de palabras que se desplaza sin costuras
  function fila(sps, seed, xa, xb, scroll, size, gap, fn) {
    const k = size / BASE, n = sps.length;
    let P = 0; for (let i = 0; i < n; i++) P += sps[i].w * k + gap;
    let x = xa - P + mod(scroll, P), i = 0;
    while (x < xb) {
      const sp = sps[(i + seed) % n], wl = sp.w * k + gap;
      if (x + wl > xa) fn(sp, x + wl / 2, i);
      x += wl; i++;
    }
  }
  function hexPath(r, rot, x, y) {
    x = x || 0; y = y || 0;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) { const a = rot + i * PI / 3; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    ctx.closePath();
  }
  function logoHex(x, y, r, rot, alpha, col) {
    base(); ctx.globalAlpha = alpha;
    ctx.strokeStyle = rgba(col || 'claro', 1); ctx.lineWidth = r * 0.13; ctx.lineJoin = 'miter';
    hexPath(r, rot - PI / 2, x, y); ctx.stroke();
    ctx.fillStyle = rgba(col || 'claro', 1); hexPath(r * 0.5, rot - PI / 2, x, y); ctx.fill();
  }

  /* ---------- Fondo común: anillos de palabras y de luz que pasan por los bordes ---------- */
  function fondoTunel(a, M, l, col, colLuz, rIn) {
    if (a < 0.02 || rIn > R * 1.1) return;
    const N = mob ? 4 : 5, rOut = R * 1.3, sps = SL(l, col, 'r');
    for (let j = 0; j < N; j++) {
      const z = frac(j / N + M * 0.06), r = rIn * Math.pow(rOut / rIn, z), al = a * sm(z * 4) * (1 - sm((z - 0.72) / 0.28));
      ctx.globalCompositeOperation = 'source-over';
      anillo(sps, j * 3, r, (j % 2 ? 1 : -1) * M * 0.08 + j * 1.3, r * 0.085 * den, al * 0.85);
      ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(colLuz, 1);
      trazos(r * 1.17, mob ? 26 : 38, -(j % 2 ? 1 : -1) * M * 0.05 + j, r * 0.11, r * 0.05, al * 0.3);
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  /* =====================================================================
     1 · EL OJO — un párpado de palabras se abre; iris de palabras, pupila hexagonal
     ===================================================================== */
  function ojo(lt, a, Z, M) {
    const ab = eO((lt - 0.5) / 2.8), o = 0.035 + 0.965 * ab;
    const Wd = Math.min(Z * 1.55, Math.max(vw * 0.49, Z * 1.02)), H = Math.min(Z * 0.62, Wd * 0.56) * o, ir = Z * 0.52;
    const lid = (x) => { const q = Math.abs(x) / Wd; return q >= 1 ? 0 : H * Math.pow(Math.cos(q * PI / 2), 1.35); };

    // la piel: filas de palabras que siguen la curva del párpado
    const lh = Z * 0.08 * den, sz = lh * 0.76, nr = Math.ceil((vh / 2 + Z * 0.2) / lh) + 1;
    ctx.globalCompositeOperation = 'source-over';
    for (let s = -1; s <= 1; s += 2) for (let j = 1; j <= nr; j++) {
      const off = j * lh - lh * 0.3, cerca = j < 3;
      const sps = SL(PIEL, cerca ? 'claro' : j < 7 ? 'oro' : 'bronce', 'r'), spsL = SL(PIEL, 'palido', 'r');
      const al = a * (cerca ? 0.95 : 0.8 - Math.min(0.25, j * 0.012));
      fila(sps, j * 3 + (s > 0 ? 5 : 0), -vw / 2, vw / 2, (j % 2 ? 1 : -1) * M * 9 + j * 71, sz, sz * 0.5, (sp, x, i) => {
        const l0 = lid(x), dl = (lid(x + 3) - lid(x - 3)) / 6;
        const chispa = hash(i * 13.7 + j * 3.1 + Math.floor(M * 1.4) * 0.37 + s) > 0.93;
        W(chispa ? spsL[(i + j) % spsL.length] : sp, x, s * (l0 + off), Math.atan(-s * dl), sz, chispa ? a : al);
      });
    }

    // dentro del párpado
    base(); ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 48; i++) { const x = -Wd + i * Wd / 24; ctx.lineTo(x, -lid(x)); }
    for (let i = 48; i >= 0; i--) { const x = -Wd + i * Wd / 24; ctx.lineTo(x, lid(x)); }
    ctx.closePath(); ctx.clip();
    ctx.globalAlpha = a; ctx.fillStyle = '#040915'; ctx.fillRect(-Wd, -H - 2, Wd * 2, H * 2 + 4);
    ctx.globalCompositeOperation = 'lighter';
    luz(0, 0, ir * 2.1, 'noche', a * 0.75);
    luz(0, 0, ir * 1.1, 'oro', a * 0.4);
    ctx.globalCompositeOperation = 'source-over';
    // esclerótica: anillos tenues de palabras
    for (let k = 0; k < 4; k++) anillo(SL(OJO, k % 2 ? 'azul' : 'noche', 'r'), k * 5, ir * (1.2 + k * 0.17), (k % 2 ? 1 : -1) * M * 0.04 + k, ir * 0.075 * den, a * 0.7);
    // iris: radios de palabras
    const pul = 1 + 0.035 * Math.sin(M * 1.7), cols = ['palido', 'claro', 'ambar', 'oro', 'azul', 'azul'];
    for (let k = 0; k < 6; k++) {
      const r = ir * (0.34 + k * 0.105) * pul;
      radial(SL(OJO, cols[k], 'r'), k * 3, r, (k % 2 ? 1 : -1) * M * 0.05 + k * 0.4, ir * (0.05 + k * 0.006) * den, a * (0.98 - k * 0.05), 1.18);
    }
    radial(SL(OJO, 'cian', 'r'), 2, ir * 0.82, M * 0.03, ir * 0.07 * den, a * 0.5, 9);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rgba('palido', 1);
    trazos(ir * 1.03, mob ? 54 : 84, M * 0.1, ir * 0.045, ir * 0.022, a * 0.9);
    trazos(ir * 0.31 * pul, 30, -M * 0.3, ir * 0.04, ir * 0.016, a * 0.9, 1, M * 0.12 - PI / 2);
    luz(0, 0, ir * 0.62, 'claro', a * 0.5);
    // pupila hexagonal
    ctx.globalCompositeOperation = 'source-over';
    base(); ctx.globalAlpha = a; ctx.fillStyle = '#02050b'; hexPath(ir * 0.27 * pul, M * 0.12 - PI / 2); ctx.fill();
    ctx.strokeStyle = rgba('claro', 0.95); ctx.lineWidth = Math.max(1.2, ir * 0.012); ctx.stroke();
    ctx.strokeStyle = rgba('palido', 0.4); ctx.lineWidth = 1; hexPath(ir * 0.17 * pul, -M * 0.2 - PI / 2); ctx.stroke();
    ctx.globalCompositeOperation = 'lighter';
    luz(0, 0, ir * 0.1, 'ambar', a * 0.6);
    // destellos especulares: tres vidrios hexagonales
    base(); ctx.fillStyle = rgba('blanco', 1);
    ctx.globalAlpha = a * 0.5; hexPath(ir * 0.085, 0.3, -ir * 0.3, -ir * 0.34); ctx.fill();
    ctx.globalAlpha = a * 0.34; hexPath(ir * 0.05, 0.3, -ir * 0.16, -ir * 0.43); ctx.fill();
    ctx.globalAlpha = a * 0.22; hexPath(ir * 0.035, 0.3, -ir * 0.42, -ir * 0.22); ctx.fill();
    luz(-ir * 0.3, -ir * 0.34, ir * 0.3, 'blanco', a * 0.35);
    ctx.restore();

    // filo de luz de los párpados
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba('blanco', 1);
    const nd = mob ? 44 : 72;
    for (let s = -1; s <= 1; s += 2) for (let i = 0; i < nd; i++) {
      const x = -Wd + (i + 0.5) * 2 * Wd / nd, dl = (lid(x + 3) - lid(x - 3)) / 6, t = Math.atan(-s * dl);
      const c = Math.cos(t) * D, sn = Math.sin(t) * D, f = 0.55 + 0.45 * Math.sin(i * 0.5 - M * 3 * s);
      ctx.setTransform(c, sn, -sn, c, (cx + x) * D, (cy + s * lid(x)) * D);
      ctx.globalAlpha = a * f; ctx.fillRect(-Wd / nd * 0.62, -Z * 0.011, Wd / nd * 1.24, Z * 0.022);
    }
    luz(0, 0, Wd * 0.9, 'oro', a * 0.16 * (1.6 - ab));
    // anillo de luz en órbita
    base(); ctx.globalAlpha = a * ab * 0.6; ctx.strokeStyle = rgba('palido', 1); ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.ellipse(0, 0, ir * 0.58, ir * 0.2, -0.5, 0, TAU); ctx.stroke();
    const ca = M * 1.3, ex = Math.cos(ca) * ir * 0.58, ey = Math.sin(ca) * ir * 0.2, cr = Math.cos(-0.5), sr = Math.sin(-0.5);
    luz(ex * cr - ey * sr, ex * sr + ey * cr, ir * 0.13, 'blanco', a * ab);
    ctx.globalCompositeOperation = 'source-over';
  }

  /* =====================================================================
     2 · EL PLANETA — una esfera de palabras, anillo orbital, ventana hexagonal con un sol
     ===================================================================== */
  function orbita(Rp, a, M, delante) {
    const rx = Rp * 1.55, ry = Rp * 0.36, cr = Math.cos(-0.3), sr = Math.sin(-0.3), n = mob ? 90 : 150;
    base(); ctx.fillStyle = rgba('palido', 1);
    for (let j = 0; j < n; j++) {
      const t = j / n * TAU, s = Math.sin(t);
      if ((s > 0) !== delante) continue;
      const x = Math.cos(t) * rx, y = s * ry, b = 0.22 + 0.78 * Math.pow(Math.max(0, Math.cos(t - M * 0.8)), 10);
      const d = Rp * (0.006 + 0.012 * b) * (1 + 0.5 * s);
      ctx.globalAlpha = a * b; ctx.fillRect(x * cr - y * sr - d, x * sr + y * cr - d * 0.6, d * 2.6, d * 1.2);
    }
    const t = M * 0.8, s = Math.sin(t);
    if ((s > 0) === delante) { const x = Math.cos(t) * rx, y = s * ry; luz(x * cr - y * sr, x * sr + y * cr, Rp * 0.2, 'blanco', a * 0.9); }
  }
  function planeta(lt, a, Z, M) {
    const Rp = Z * (0.6 + 0.62 * sm(lt / 8.5)), st = Math.sin(0.4), ct = Math.cos(0.4), rotY = M * 0.11;
    ctx.globalCompositeOperation = 'lighter';
    luz(0, 0, Rp * 1.5, 'noche', a * 0.7);
    orbita(Rp, a, M, false);
    // el cuerpo
    ctx.globalCompositeOperation = 'source-over';
    base(); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(-Rp * 0.35, -Rp * 0.35, Rp * 0.05, 0, 0, Rp);
    g.addColorStop(0, '#12264d'); g.addColorStop(0.6, '#0a1630'); g.addColorStop(1, '#040915');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, Rp, 0, TAU); ctx.fill();
    ctx.strokeStyle = rgba('azul', 0.55); ctx.lineWidth = Math.max(1, Rp * 0.006); ctx.stroke();
    // filas por latitud
    const size = Rp * 0.06 * den, k = size / BASE, gap = size * 0.5, dphi = size * 1.12 / Rp;
    const mar = SL(IDEA, 'noche', 'r'), mar2 = SL(IDEA, 'azul', 'r'), tie = SL(OFICIO, 'claro', 'r'), tie2 = SL(OFICIO, 'palido', 'r'), ci = SL(IDEA, 'cian', 'r');
    let fi = 0;
    for (let phi = -1.36; phi < 1.37; phi += dphi, fi++) {
      const cp = Math.cos(phi), sp0 = Math.sin(phi), rr = Rp * cp;
      let lam = 0, i = 0;
      while (lam < TAU - 0.05) {
        const idx = (i * 3 + fi * 5) % mar.length, dl = (mar[idx].w * k + gap) / rr, l = lam + dl / 2 + rotY + fi * 0.37;
        const z0 = cp * Math.cos(l), z = sp0 * st + z0 * ct;
        if (z > 0.06) {
          const lm = lam + fi * 0.37;
          const f = Math.sin(lm * 2 + phi * 3) + Math.sin(lm * 3 - phi * 2.4 + 1.7) + Math.sin(lm + phi * 5 + 0.6);
          const tierra = f > 0.75, h = hash(i * 7.3 + fi * 1.9);
          const sp = tierra ? (h > 0.6 ? tie2 : tie)[(i * 3 + fi) % tie.length] : h > 0.95 ? ci[idx] : (h > 0.5 ? mar2 : mar)[idx];
          const sl = Math.sin(l), y = sp0 * ct - z0 * st;
          W(sp, cp * sl * Rp, y * Rp, Math.atan2(sl * st, Math.cos(l)), size * (0.42 + 0.58 * z), a * Math.pow(z, 0.55) * (tierra ? 1 : 0.85));
        }
        lam += dl; i++;
      }
    }
    // brillos
    ctx.globalCompositeOperation = 'lighter';
    luz(-Rp * 0.42, -Rp * 0.3, Rp * 0.55, 'azul', a * 0.4);
    luz(-Rp * 0.5, -Rp * 0.22, Rp * 0.2, 'blanco', a * 0.5);
    luz(Rp * 0.2, -Rp * 0.55, Rp * 0.13, 'blanco', a * 0.3);
    // ventana hexagonal con el sol dentro
    const hw = Rp * (0.2 + 0.1 * sm(lt / 8)), hr = M * 0.06 - PI / 2;
    ctx.globalCompositeOperation = 'source-over';
    base(); ctx.globalAlpha = a; ctx.fillStyle = '#070b18'; hexPath(hw, hr); ctx.fill();
    ctx.strokeStyle = rgba('claro', 0.95); ctx.lineWidth = Math.max(1.2, hw * 0.03); ctx.stroke();
    anillo(SL(IDEA, 'palido', 'r'), 2, hw * 1.16, -M * 0.12, hw * 0.13, a * 0.95, { hex: 1, hr: hr, gap: 0.5 });
    ctx.save(); base(); hexPath(hw * 0.97, hr); ctx.clip();
    ctx.globalCompositeOperation = 'lighter';
    luz(0, -hw * 0.1, hw * 0.75, 'claro', a * 0.85);
    ctx.fillStyle = rgba('palido', 1);
    trazos(hw * 0.46, 18, M * 0.25, hw * 0.035, hw * 0.16, a * 0.9);
    trazos(hw * 0.7, 18, M * 0.25 + 0.17, hw * 0.03, hw * 0.12, a * 0.5);
    base(); ctx.globalAlpha = a; ctx.fillStyle = rgba('palido', 1); ctx.beginPath(); ctx.arc(0, -hw * 0.1 + hw * 0.1, hw * 0.2, 0, TAU); ctx.fill();
    for (let i = 1; i < 6; i++) { ctx.globalAlpha = a * (0.75 - i * 0.1); ctx.fillRect(-hw * 0.03 * i, hw * (0.3 + i * 0.11), hw * 0.06 * i, hw * 0.05); }
    ctx.restore();
    ctx.globalCompositeOperation = 'lighter';
    orbita(Rp, a, M, true);
    ctx.globalCompositeOperation = 'source-over';
  }

  /* =====================================================================
     3 · EL SOL — 2011, OSGE Computer: amanece sobre un suelo de palabras
     ===================================================================== */
  function sol(lt, a, Z, M) {
    const y0 = -Z * 0.12, rs = Z * (0.22 + 0.06 * sm(lt / 8)), hz = Z * 0.4;
    ctx.globalCompositeOperation = 'lighter';
    luz(0, y0, rs * 4.2, 'oro', a * 0.42);
    luz(0, y0, rs * 2.2, 'claro', a * 0.5);
    // rayos: bloques de luz en fila
    const nr = mob ? 22 : 30;
    ctx.fillStyle = rgba('palido', 1);
    for (let j = 0; j < nr; j++) {
      const an = j / nr * TAU + M * 0.03, nb = j % 2 ? 6 : 4, c = Math.cos(an), s = Math.sin(an);
      for (let b = 0; b < nb; b++) {
        const rr = rs * (1.5 + b * 0.47), p = 0.5 + 0.5 * Math.sin(M * 2.4 - b * 0.9 + j * 1.3);
        ctx.setTransform(c * D, s * D, -s * D, c * D, (cx + c * rr) * D, (cy + y0 + s * rr) * D);
        ctx.globalAlpha = a * (0.3 + 0.7 * p) * (1 - b * 0.11);
        ctx.fillRect(-rs * 0.19, -rs * (0.04 + b * 0.008), rs * 0.38, rs * (0.08 + b * 0.016));
      }
    }
    // palabras entre los rayos
    ctx.globalCompositeOperation = 'source-over';
    const cyS = cy; cy += y0;
    radial(SL(ORIGEN, 'claro', 's'), 1, rs * 1.5, M * 0.03 + PI / nr, rs * 0.15 * den, a * 0.85, (TAU * rs * 1.5) / (rs * 0.15 * den) / (nr / 2), true);
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba('blanco', 1);
    trazos(rs * 1.2, mob ? 36 : 52, -M * 0.12, rs * 0.085, rs * 0.05, a);
    // el disco
    ctx.globalCompositeOperation = 'source-over';
    base(); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(0, 0, rs * 0.1, 0, 0, rs);
    g.addColorStop(0, '#fffbe8'); g.addColorStop(0.55, '#f6e3a1'); g.addColorStop(1, '#e8c44a');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rs, 0, TAU); ctx.fill();
    anillo(SL(ORIGEN, 'bronce', 'r'), 0, rs * 0.82, M * 0.1, rs * 0.105, a * 0.9, { gap: 0.5 });
    anillo(SL(ORIGEN, 'bronce', 'r'), 4, rs * 0.62, -M * 0.14, rs * 0.095, a * 0.8, { gap: 0.5 });
    anillo(SL(ORIGEN, 'oro', 'r'), 7, rs * 0.44, M * 0.18, rs * 0.085, a * 0.9, { gap: 0.5 });
    base(); ctx.globalAlpha = a; ctx.fillStyle = '#0a0d1c'; hexPath(rs * 0.2, M * 0.1 - PI / 2); ctx.fill();
    ctx.strokeStyle = rgba('oro', 1); ctx.lineWidth = Math.max(1, rs * 0.02); ctx.stroke();
    cy = cyS;
    // el suelo
    base(); ctx.globalAlpha = a;
    const gg = ctx.createLinearGradient(0, hz, 0, hz + Z * 0.5);
    gg.addColorStop(0, 'rgba(9,16,34,.96)'); gg.addColorStop(1, 'rgba(5,10,20,.98)');
    ctx.fillStyle = gg; ctx.fillRect(-vw, hz, vw * 2, vh + Z * 2);
    const fondoY = Math.max(vh / 2, hz + Z * 0.5), NF = 14;
    const su = SL(ORIGEN, 'noche', 'r'), su2 = SL(ORIGEN, 'azul', 'r'), cam = SL(ORIGEN, 'palido', 'r'), cam2 = SL(ORIGEN, 'claro', 'r');
    for (let k = 0; k < NF; k++) {
      const d = frac(k / NF + M * 0.035), dd = Math.pow(d, 2.1), y = hz + Z * 0.02 + (fondoY - hz + Z * 0.1) * dd;
      const size = Z * (0.026 + 0.105 * Math.pow(d, 1.5)) * den, al = a * sm(d * 7) * (1 - sm((d - 0.88) / 0.12));
      const mitad = (y - hz) * 0.2 + Z * 0.012;
      fila(k % 2 ? su2 : su, k * 3, -vw / 2 - size * 4, vw / 2 + size * 4, k * 97 + (k % 2 ? 1 : -1) * M * 6 * d, size, size * 0.5, (sp, x, i) => {
        const q = Math.abs(x) / mitad;
        if (q < 1.25) W((q < 0.6 ? cam : cam2)[(i + k) % cam.length], x, y, 0, size, al * (q < 0.6 ? 1 : 0.85));
        else W(sp, x, y, 0, size, al * 0.8);
      });
    }
    ctx.globalCompositeOperation = 'lighter';
    base(); ctx.globalAlpha = a * 0.9; ctx.fillStyle = rgba('palido', 1); ctx.fillRect(-vw, hz - 1, vw * 2, 1.6);
    ctx.setTransform(D * 6, 0, 0, D * 0.35, cx * D, (cy + hz) * D); ctx.globalAlpha = a * 0.8; ctx.drawImage(brillo('claro'), -Z * 0.3, -Z * 0.3, Z * 0.6, Z * 0.6);
    luz(0, hz + Z * 0.18, Z * 0.4, 'oro', a * 0.3);
    ctx.globalCompositeOperation = 'source-over';
  }

  /* =====================================================================
     4 · EL TÚNEL — anillos de código que giran, avanzan y se vuelven hexágonos
     ===================================================================== */
  const T_COL = ['blanco', 'claro', 'palido', 'azul', 'oro', 'palido', 'blanco', 'cian', 'claro', 'ambar'];
  const T_ORD = [];
  function tunel(lt, a, Z, M) {
    const hex = sm((lt - 2) / 3.4), N = mob ? 12 : 16, rMin = Z * 0.15, rMax = R * 1.3, hr0 = -PI / 2 + M * 0.05;
    T_ORD.length = 0;
    for (let j = 0; j < N; j++) T_ORD.push([frac(j / N + M * 0.085), j]);
    T_ORD.sort((p, q) => p[0] - q[0]);
    for (let n = 0; n < N; n++) {
      const z = T_ORD[n][0], j = T_ORD[n][1], r = rMin * Math.pow(rMax / rMin, z), dir = j % 2 ? 1 : -1;
      const al = a * sm(z * 6) * (1 - sm((z - 0.8) / 0.2)), col = T_COL[j % T_COL.length];
      const hr = hr0 + (j % 3) * 0.06 * dir;
      // contorno fino
      base(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = al * 0.35; ctx.strokeStyle = rgba('oro', 1); ctx.lineWidth = Math.max(0.8, r * 0.004);
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) { const an = i / 60 * TAU, rr = rHex(an, r * 0.9, hex, hr); ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
      ctx.stroke();
      if (j % 3 === 0) { ctx.fillStyle = rgba('palido', 1); trazos(r * 1.085, mob ? 30 : 48, -dir * M * 0.2, r * 0.07, r * 0.028, al * 0.55, hex, hr); }
      ctx.globalCompositeOperation = 'source-over';
      anillo(SL(CODIGO, col, 'r'), j * 3, r, dir * M * (0.1 + 0.04 * (j % 3)) + j * 1.7, r * 0.088 * den, al, { hex: hex, hr: hr, alt: SL(CODIGO, j % 4 === 1 ? 'c:claro' : 'c:palido', 'r'), cada: 4 });
    }
    // el centro: vacío y geometría
    base(); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rMin * 2.1);
    g.addColorStop(0, 'rgba(3,6,13,1)'); g.addColorStop(0.6, 'rgba(3,6,13,.85)'); g.addColorStop(1, 'rgba(3,6,13,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rMin * 2.1, 0, TAU); ctx.fill();
    const gs = sm((lt - 3.4) / 2.6), rg = Z * (0.17 + 0.16 * gs);
    ctx.globalCompositeOperation = 'lighter';
    luz(0, 0, rg * 1.5, 'oro', a * (0.25 + 0.35 * gs));
    if (gs > 0.01) {
      base(); ctx.strokeStyle = rgba('claro', 1); ctx.lineWidth = Math.max(1, Z * 0.0035);
      const ro = M * 0.15;
      ctx.globalAlpha = a * gs * 0.95; hexPath(rg, ro - PI / 2); ctx.stroke();
      ctx.globalAlpha = a * gs * 0.7; hexPath(rg * 0.866, -ro); ctx.stroke(); hexPath(rg * 0.58, ro * 1.6 - PI / 2); ctx.stroke();
      // hexagrama
      ctx.globalAlpha = a * gs * 0.6;
      for (let t = 0; t < 2; t++) { ctx.beginPath(); for (let i = 0; i < 3; i++) { const an = ro - PI / 2 + t * PI / 3 + i * TAU / 3; ctx.lineTo(Math.cos(an) * rg, Math.sin(an) * rg); } ctx.closePath(); ctx.stroke(); }
      // flor de seis círculos
      ctx.globalAlpha = a * gs * 0.32; ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) { const an = -ro * 0.7 + i * PI / 3; ctx.beginPath(); ctx.arc(Math.cos(an) * rg * 0.5, Math.sin(an) * rg * 0.5, rg * 0.5, 0, TAU); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(0, 0, rg * 1.12, 0, TAU); ctx.stroke();
      ctx.fillStyle = rgba('blanco', 1);
      for (let i = 0; i < 6; i++) { const an = ro - PI / 2 + i * PI / 3; luz(Math.cos(an) * rg, Math.sin(an) * rg, rg * 0.12, 'blanco', a * gs * 0.9); }
      ctx.fillStyle = rgba('palido', 1); trazos(rg * 1.2, 36, -M * 0.3, rg * 0.07, rg * 0.02, a * gs * 0.8, 1, ro - PI / 2);
      luz(0, 0, rg * 0.3, 'blanco', a * gs * 0.8);
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  /* =====================================================================
     5 · EL PANAL — 2017, nace Forzinova: las celdas florecen alrededor del logo
     ===================================================================== */
  function panal(lt, a, Z, M) {
    const cre = 1 + 0.28 * sm(lt / 10), c = Z * 0.215 * (mob ? 1.12 : 1) * cre, rot = (M - 32) * 0.035 - 0.12;
    const cr = Math.cos(rot), sr = Math.sin(rot), nR = Math.min(mob ? 5 : 6, Math.ceil(R / (c * 1.55)) + 1);
    const S3 = Math.sqrt(3), hr = rot - PI / 2;
    ctx.globalCompositeOperation = 'lighter';
    luz(0, 0, Z * 1.5, 'ambar', a * 0.28);
    for (let q = -nR; q <= nR; q++) for (let r = Math.max(-nR, -q - nR); r <= Math.min(nR, -q + nR); r++) {
      const d = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
      if (!d) continue;
      const x0 = c * S3 * (q + r / 2), y0 = c * 1.5 * r, x = x0 * cr - y0 * sr, y = x0 * sr + y0 * cr;
      if (Math.abs(x) > vw / 2 + c || Math.abs(y) > vh / 2 + c) continue;
      const an = Math.atan2(y0, x0), ret = (d - 1) * 0.55 + frac(an / TAU + 1) * 0.5, b = eBack((lt + 0.5 - ret) / 1.1);
      if (b < 0.02) continue;
      const seed = q * 7 + r * 13 + 200, onda = 0.5 + 0.5 * Math.sin(M * 1.6 - d * 1.1 + an * 2), rc = c * 0.93 * b;
      base(); ctx.globalCompositeOperation = 'source-over';
      const colF = d === 1 ? 'claro' : d === 2 ? 'ambar' : d === 3 ? 'brasa' : 'noche';
      ctx.globalAlpha = a * (0.12 + 0.14 * onda) * (d > 3 ? 1.5 : 1); ctx.fillStyle = rgba(colF, 1); hexPath(rc, hr, x, y); ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = a * (0.45 + 0.5 * onda); ctx.strokeStyle = rgba(d > 3 ? 'azul' : d === 3 ? 'ambar' : 'claro', 1); ctx.lineWidth = Math.max(1, c * 0.012); ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
      const cyS = cy, cxS = cx; cx += x; cy += y;
      const colW = d === 1 ? 'palido' : d === 2 ? 'claro' : d === 3 ? 'ambar' : 'azul';
      anillo(SL(NACE, colW, 'r'), seed, rc * 0.8, (seed % 2 ? 1 : -1) * M * 0.12 + seed, c * 0.125, a * b * (0.75 + 0.25 * onda), { hex: 1, hr: hr, gap: 0.45 });
      if (d < 4) anillo(SL(OFICIO, d === 1 ? 'claro' : d === 2 ? 'ambar' : 'oro', 'r'), seed + 3, rc * 0.55, -(seed % 2 ? 1 : -1) * M * 0.16 + seed, c * 0.105, a * b * 0.9, { hex: 1, hr: hr, gap: 0.45 });
      if (d < 3) {
        const big = SL(NACE, d === 1 ? 'blanco' : 'palido', 's');
        W(big[(seed + d) % 2], 0, 0, 0, c * (d === 1 ? 0.2 : 0.16), a * b);
      } else {
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a * b * (0.35 + 0.5 * onda); ctx.fillStyle = rgba(d === 3 ? 'ambar' : 'azul', 1);
        cx = cxS; cy = cyS; base(); hexPath(c * 0.16, hr, x, y); ctx.fill();
      }
      cx = cxS; cy = cyS;
    }
    // el centro: anillo de luz y el logo que nace
    const n = sm((lt - 0.6) / 2.2), rc = c * 0.94;
    base(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = a; ctx.fillStyle = '#040813'; ctx.beginPath(); ctx.arc(0, 0, rc, 0, TAU); ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = a * 0.95; ctx.strokeStyle = rgba('palido', 1); ctx.lineWidth = c * 0.05; ctx.beginPath(); ctx.arc(0, 0, rc, 0, TAU); ctx.stroke();
    ctx.fillStyle = rgba('blanco', 1); trazos(rc * 1.1, 40, M * 0.25, c * 0.07, c * 0.03, a * 0.9);
    ctx.fillStyle = rgba('claro', 1); trazos(rc * 0.84, 30, -M * 0.3, c * 0.06, c * 0.02, a * 0.7);
    luz(0, 0, rc * 1.7, 'claro', a * (0.3 + 0.25 * Math.sin(M * 2) * n));
    luz(0, 0, rc * 0.8, 'blanco', a * n * 0.35);
    ctx.globalCompositeOperation = 'source-over';
    logoHex(0, 0, c * 0.56 * (0.4 + 0.6 * eBack(n)), 0, a * n, 'claro');
  }

  /* =====================================================================
     6 · EL CRISTAL — prisma hexagonal, haces de luz y un gran texto fantasma
     ===================================================================== */
  const CR = [0.34, 0.66, 1.1, 1.8, 3];
  function cristal(lt, a, Z, M) {
    const rot = M * 0.06;
    ctx.globalCompositeOperation = 'lighter';
    luz(0, 0, Z * 1.8, 'noche', a * 0.65);
    // facetas
    for (let n = 0; n < CR.length - 1; n++) {
      const r1 = Z * CR[n], r2 = Z * CR[n + 1], o1 = rot * (n % 2 ? -1 : 1) + n * 0.26 - PI / 2, o2 = rot * (n % 2 ? 1 : -1) + (n + 1) * 0.26 - PI / 2;
      for (let i = 0; i < 6; i++) {
        const a1 = o1 + i * PI / 3, a1b = a1 + PI / 3, a2 = o2 + i * PI / 3, a2b = a2 + PI / 3;
        const br = Math.max(0, Math.sin(M * 0.9 + i * 1.7 + n * 2.3));
        base();
        const gx = ctx.createLinearGradient(Math.cos(a1) * r1, Math.sin(a1) * r1, Math.cos(a2b) * r2, Math.sin(a2b) * r2);
        gx.addColorStop(0, rgba((i + n) % 3 === 0 ? 'cian' : 'blanco', 0.03 + 0.2 * br)); gx.addColorStop(1, rgba('azul', 0.015));
        ctx.globalAlpha = a; ctx.fillStyle = gx; ctx.beginPath();
        ctx.moveTo(Math.cos(a1) * r1, Math.sin(a1) * r1); ctx.lineTo(Math.cos(a1b) * r1, Math.sin(a1b) * r1); ctx.lineTo(Math.cos(a2b) * r2, Math.sin(a2b) * r2); ctx.lineTo(Math.cos(a2) * r2, Math.sin(a2) * r2); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = a * (0.3 + 0.5 * br); ctx.strokeStyle = rgba('blanco', 1); ctx.lineWidth = 1; ctx.stroke();
      }
    }
    // haces de luz
    for (let j = 0; j < 4; j++) {
      const an = -rot * 2.2 + j * 1.71 + Math.sin(M * 0.45 + j * 2) * 0.5, wd = 0.035 + 0.02 * (j % 2), L = R * 1.4;
      base();
      const gx = ctx.createLinearGradient(0, 0, Math.cos(an) * L, Math.sin(an) * L);
      gx.addColorStop(0, rgba('blanco', 0)); gx.addColorStop(0.12, rgba(j === 2 ? 'cian' : 'blanco', 0.55)); gx.addColorStop(1, rgba('blanco', 0));
      ctx.globalAlpha = a * (0.55 + 0.45 * Math.sin(M * 1.3 + j * 1.9)); ctx.fillStyle = gx; ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an - wd) * L, Math.sin(an - wd) * L); ctx.lineTo(Math.cos(an + wd) * L, Math.sin(an + wd) * L); ctx.closePath(); ctx.fill();
    }
    // palabras: las capacidades recorren las aristas
    ctx.globalCompositeOperation = 'source-over';
    anillo(SL(CAPS, 'claro', 'r'), 1, Z * 0.5, M * 0.1, Z * 0.058 * den, a, { hex: 1, hr: rot * -1 + 0.26 - PI / 2 + PI / 6 });
    anillo(SL(CAPS, 'blanco', 's'), 3, Z * 0.86, -M * 0.07, Z * 0.074 * den, a, { hex: 1, hr: rot + 0.52 - PI / 2 + PI / 6, alt: SL(CAPS, 'cian', 's'), cada: 5 });
    anillo(SL(CAPS, 'azul', 'r'), 5, Z * 1.4, M * 0.05, Z * 0.1 * den, a * 0.9, { hex: 1, hr: rot * -1 + 0.78 - PI / 2 + PI / 6, alt: SL(CAPS, 'claro', 'r'), cada: 3 });
    anillo(SL(CAPS, 'noche', 'r'), 6, Z * 2.1, -M * 0.04, Z * 0.14 * den, a * 0.9, { hex: 1, hr: rot - PI / 2 });
    // núcleo dorado
    ctx.globalCompositeOperation = 'lighter';
    luz(0, 0, Z * 0.5, 'oro', a * 0.5);
    ctx.fillStyle = rgba('palido', 1);
    trazos(Z * 0.3, mob ? 40 : 60, M * 0.2, Z * 0.022, Z * 0.012, a * 0.9);
    trazos(Z * 0.235, 44, -M * 0.28, Z * 0.022, Z * 0.012, a);
    ctx.fillStyle = rgba('claro', 1);
    trazos(Z * 0.17, 30, M * 0.36, Z * 0.024, Z * 0.014, a, 1, rot - PI / 2);
    ctx.fillStyle = rgba('ambar', 1);
    trazos(Z * 0.115, 18, -M * 0.5, Z * 0.026, Z * 0.016, a, 1, rot - PI / 2);
    ctx.globalCompositeOperation = 'source-over';
    base(); ctx.globalAlpha = a; ctx.fillStyle = '#060a16'; hexPath(Z * 0.07, rot - PI / 2); ctx.fill();
    ctx.strokeStyle = rgba('blanco', 1); ctx.lineWidth = 1.4; ctx.stroke();
    ctx.globalCompositeOperation = 'lighter';
    // destello anamórfico
    ctx.setTransform(D * 9, 0, 0, D * 0.22, cx * D, cy * D); ctx.globalAlpha = a * (0.4 + 0.2 * Math.sin(M * 1.7)); ctx.drawImage(brillo('palido'), -Z * 0.3, -Z * 0.3, Z * 0.6, Z * 0.6);
    luz(0, 0, Z * 0.1, 'claro', a * 0.7);
    // texto fantasma
    const f = sm((lt - 0.9) / 2.2);
    if (f > 0.01) {
      base();
      const fs = Math.min(Z * 0.36, vw * 0.135);
      ctx.font = '700 ' + fs + 'px Sora, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const yy = -Math.min(Z * 0.66, vh * 0.3) + (1 - f) * Z * 0.05;
      ctx.globalAlpha = a * f * 0.16; ctx.fillStyle = rgba('blanco', 1); ctx.fillText('SIN MIEDO', 0, yy);
      ctx.globalAlpha = a * f * 0.5; ctx.strokeStyle = rgba('blanco', 1); ctx.lineWidth = 1; ctx.strokeText('SIN MIEDO', 0, yy);
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  /* =====================================================================
     7 · EL MANDALA — estallido de luz; 2026, la colmena completa: diecisiete proyectos
     ===================================================================== */
  function mandala(lt, a, Z, M) {
    const rot = (M - 48) * 0.03, n = PROY.length, ap = sm(lt / 2.4);
    ctx.globalCompositeOperation = 'lighter';
    luz(0, 0, Z * 1.9, 'oro', a * 0.5);
    luz(0, 0, Z * 0.9, 'claro', a * 0.35);
    // radios de luz entre nombres
    ctx.fillStyle = rgba('claro', 1);
    for (let j = 0; j < n; j++) {
      const an = rot + (j + 0.5) * TAU / n, c = Math.cos(an), s = Math.sin(an);
      for (let b = 0; b < 7; b++) {
        const rr = Z * (0.5 + b * 0.115), p = 0.5 + 0.5 * Math.sin(M * 2.2 - b * 0.8 + j * 0.9);
        ctx.setTransform(c * D, s * D, -s * D, c * D, (cx + c * rr) * D, (cy + s * rr) * D);
        ctx.globalAlpha = a * ap * (0.14 + 0.36 * p);
        ctx.fillRect(-Z * 0.045, -Z * (0.007 + b * 0.002), Z * 0.09, Z * (0.014 + b * 0.004));
      }
    }
    // anillos de luz
    ctx.fillStyle = rgba('palido', 1);
    trazos(Z * 0.285, mob ? 48 : 72, M * 0.14, Z * 0.018, Z * 0.012, a);
    trazos(Z * 0.445, mob ? 60 : 96, -M * 0.1, Z * 0.016, Z * 0.01, a * 0.8);
    trazos(Z * 1.06, mob ? 70 : 110, M * 0.06, Z * 0.03, Z * 0.016, a * 0.75);
    base(); ctx.globalAlpha = a * 0.8; ctx.strokeStyle = rgba('palido', 1); ctx.lineWidth = Math.max(1.5, Z * 0.008);
    ctx.beginPath(); ctx.arc(0, 0, Z * 0.26, 0, TAU); ctx.stroke();
    ctx.globalAlpha = a * 0.4; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, Z * 1.02, 0, TAU); ctx.stroke(); hexPath(Z * 1.02, rot - PI / 2); ctx.stroke(); hexPath(Z * 1.02, rot); ctx.stroke();
    // diecisiete medallones hexagonales (uno por proyecto de PROY) y sus nombres
    ctx.globalCompositeOperation = 'source-over';
    const nom = SL(PROY, 'palido', 's'), nomB = SL(PROY, 'blanco', 's'), sz = Z * 0.058 * (mob ? 1.08 : 1), k = sz / BASE;
    for (let j = 0; j < n; j++) {
      const an = rot + j * TAU / n, c = Math.cos(an), s = Math.sin(an), ret = cl(lt / 0.9 - j * 0.12 + 0.6);
      const on = Math.pow(Math.max(0, Math.cos(an - rot - M * 0.7)), 6);
      ctx.globalCompositeOperation = 'lighter';
      luz(c * Z * 0.365, s * Z * 0.365, Z * (0.09 + 0.07 * on), 'claro', a * ret * (0.35 + 0.6 * on));
      ctx.globalCompositeOperation = 'source-over';
      logoHex(c * Z * 0.365, s * Z * 0.365, Z * 0.05 * ret, an + PI / 2, a * ret, on > 0.4 ? 'blanco' : 'claro');
      const sp = on > 0.35 ? nomB[j] : nom[j], rr = Z * 0.475 + sp.w * k * 0.5;
      W(sp, c * rr, s * rr, c < 0 ? an + PI : an, sz, a * ret);
    }
    anillo(SL(TIPOS, 'claro', 'r'), 0, Z * 1.13, -M * 0.05, Z * 0.05 * den, a * 0.95);
    anillo(SL(COLMENA, 'oro', 'r'), 3, Z * 1.27, M * 0.04, Z * 0.062 * den, a * 0.85, { alt: SL(COLMENA, 'c:claro', 'r'), cada: 4 });
    // el corazón ámbar: la espiral que viene
    ctx.globalCompositeOperation = 'lighter';
    luz(0, 0, Z * 0.28, 'ambar', a * 0.8);
    ctx.fillStyle = rgba('ambar', 1);
    trazos(Z * 0.2, 34, -M * 0.5, Z * 0.022, Z * 0.012, a, 1, rot * 4 - PI / 2);
    trazos(Z * 0.145, 26, M * 0.7, Z * 0.022, Z * 0.012, a, 1, -rot * 5 - PI / 2);
    ctx.fillStyle = rgba('claro', 1);
    trazos(Z * 0.095, 18, -M * 0.9, Z * 0.02, Z * 0.012, a, 1, rot * 6 - PI / 2);
    ctx.globalCompositeOperation = 'source-over';
    base(); ctx.globalAlpha = a; ctx.fillStyle = '#080a14'; hexPath(Z * 0.055, rot * 6 - PI / 2); ctx.fill();
    // estallido blanco (uno solo, suave)
    const fl = sm((lt - 0.9) / 0.9) * (1 - sm((lt - 1.9) / 1.5));
    if (fl > 0.01) {
      ctx.globalCompositeOperation = 'lighter';
      luz(0, 0, R * 1.5, 'blanco', a * fl * 0.6);
      luz(0, 0, R * 1.1, 'palido', a * fl * 0.55);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * fl * 0.1; ctx.fillStyle = rgba('blanco', 1); ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  /* =====================================================================
     8 · LA ESPIRAL — todo vuelve al centro: el código eres tú
     ===================================================================== */
  function brazo(sps, ratio, gapA, off, flujo, alpha, M, Z, rota, alt) {
    const kk = 0.105, A = R * 1.6, n = sps.length, tilt = Math.atan(kk);
    let cyc = 0; for (let i = 0; i < n; i++) cyc += sps[i].w / BASE * ratio + gapA;
    const L = Math.ceil(46 / cyc) * cyc;
    let th = mod(M * flujo, cyc) - cyc;
    for (let i = 0; th < L; i++) {
      const wa = sps[i % n].w / BASE * ratio + gapA, t = th + wa / 2, sp = alt && i % 3 === 1 ? alt[i % n] : sps[i % n];
      th += wa;
      if (t < 0) continue;
      const r = A * Math.exp(-kk * t);
      if (r < Z * 0.2) break;
      const an = t + off + rota;
      W(sp, Math.cos(an) * r, Math.sin(an) * r, an + PI / 2 + tilt, r * ratio, alpha * sm((r - Z * 0.2) / (Z * 0.14)));
    }
  }
  function espiral(lt, a, Z, M) {
    const rota = (M - 56) * 0.22;
    ctx.globalCompositeOperation = 'lighter';
    luz(0, 0, R * 1.25, 'brasa', a * 0.5);
    luz(0, 0, Z * 0.9, 'ambar', a * 0.3);
    ctx.globalCompositeOperation = 'source-over';
    const r1 = 0.19 * den, r2 = 0.062 * den;
    brazo(SL(TU, 'ambar', 'S'), r1, 0.05, 0, 0.55, a, M, Z, rota, SL(TU, 'c:ambar', 'S'));
    brazo(SL(TU2, 'palido', 'r'), r2, 0.03, 2.05, 0.55, a * 0.95, M, Z, rota);
    brazo(SL(TU, 'claro', 'S'), r1 * 0.6, 0.04, PI, 0.55, a * 0.95, M, Z, rota, SL(TU, 'c:brasa', 'S'));
    brazo(SL(TU2, 'azul', 'r'), r2, 0.03, PI + 2.05, 0.55, a * 0.9, M, Z, rota);
    // el ojo al fondo
    const ab = sm((lt - 0.8) / 2.4), r0 = Z * 0.27;
    base(); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(0, 0, r0 * 0.5, 0, 0, r0 * 1.5);
    g.addColorStop(0, 'rgba(4,7,15,1)'); g.addColorStop(0.7, 'rgba(4,7,15,.9)'); g.addColorStop(1, 'rgba(4,7,15,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r0 * 1.5, 0, TAU); ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rgba('palido', 1); trazos(r0 * 1.12, mob ? 44 : 64, M * 0.4, r0 * 0.06, r0 * 0.03, a * 0.9);
    const Wd = r0 * 0.95, H = r0 * 0.42 * (0.1 + 0.9 * ab);
    base(); ctx.globalAlpha = a * 0.95; ctx.strokeStyle = rgba('palido', 1); ctx.lineWidth = Math.max(1.4, r0 * 0.016);
    ctx.beginPath(); ctx.moveTo(-Wd, 0); ctx.quadraticCurveTo(0, -H * 2, Wd, 0); ctx.quadraticCurveTo(0, H * 2, -Wd, 0); ctx.stroke();
    ctx.save(); ctx.clip();
    luz(0, 0, r0 * 0.75, 'ambar', a * 0.7);
    const cyS = cy;
    ctx.globalCompositeOperation = 'source-over';
    radial(SL(OJO, 'claro', 'r'), 1, r0 * 0.2, M * 0.1, r0 * 0.06, a, 1.2);
    radial(SL(OJO, 'ambar', 'r'), 4, r0 * 0.36, -M * 0.08, r0 * 0.065, a * 0.9, 1.2);
    cy = cyS;
    base(); ctx.globalAlpha = a; ctx.fillStyle = '#02050b'; hexPath(r0 * 0.17, M * 0.15 - PI / 2); ctx.fill();
    ctx.strokeStyle = rgba('claro', 1); ctx.lineWidth = Math.max(1.2, r0 * 0.014); ctx.stroke();
    ctx.restore();
    ctx.globalCompositeOperation = 'lighter';
    base(); ctx.globalAlpha = a * ab * 0.7; ctx.strokeStyle = rgba('palido', 1); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(0, 0, r0 * 0.62, r0 * 0.2, -0.5, 0, TAU); ctx.stroke();
    const ca = M * 1.3, ex = Math.cos(ca) * r0 * 0.62, ey = Math.sin(ca) * r0 * 0.2, cr = Math.cos(-0.5), sr = Math.sin(-0.5);
    luz(ex * cr - ey * sr, ex * sr + ey * cr, r0 * 0.16, 'blanco', a * ab);
    ctx.globalCompositeOperation = 'source-over';
  }

  /* ---------- Reparto ---------- */
  const ESCENAS = [
    { f: ojo, bg: 0, l: PIEL, c: 'oro', cl: 'palido', rin: 1.7 },
    { f: planeta, bg: 1, l: IDEA, c: 'azul', cl: 'palido', rin: 1.35 },
    { f: sol, bg: 0.85, l: ORIGEN, c: 'noche', cl: 'oro', rin: 1.5 },
    { f: tunel, bg: 0 },
    { f: panal, bg: 0 },
    { f: cristal, bg: 0 },
    { f: mandala, bg: 0.9, l: OFICIO, c: 'oro', cl: 'palido', rin: 1.42 },
    { f: espiral, bg: 0 },
  ];

  function pintar(t, M) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#050a14'; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.globalCompositeOperation = 'lighter'; luz(0, 0, R * 1.1, 'noche', 0.28); ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 8; i++) {
      const pin = i === 0 ? 1 : cl((t - (CORTES[i] - 0.7)) / 1.4), pout = i === 7 ? 0 : cl((t - (CORTES[i + 1] - 0.7)) / 1.4);
      if (pin <= 0 || pout >= 1) continue;
      let a = sm(pin * 1.25) * (1 - sm(pout * 1.15 - 0.15));
      if (i === 0) a *= sm(t / 0.9);
      if (a < 0.004) continue;
      const lt = t - CORTES[i], Z = u * (0.22 + 0.78 * eO(pin)) * (1 + 3.2 * pout * pout * pout + 0.5 * pout) * (1 + 0.012 * Math.max(0, lt));
      const e = ESCENAS[i];
      if (e.bg) fondoTunel(a * e.bg, M, e.l, e.c, e.cl, Z * e.rin);
      e.f(lt, a, Z, M);
    }
    // resplandor: dos copias pequeñas del propio lienzo, sumadas
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    b1x.drawImage(cv, 0, 0, b1.width, b1.height);
    b2x.drawImage(b1, 0, 0, b2.width, b2.height);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.3; ctx.drawImage(b1, 0, 0, cv.width, cv.height);
    ctx.globalAlpha = 0.42; ctx.drawImage(b2, 0, 0, cv.width, cv.height);
    // viñeta
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    base();
    const g = ctx.createRadialGradient(0, 0, u * 0.75, 0, 0, R * 1.05);
    g.addColorStop(0, 'rgba(3,6,13,0)'); g.addColorStop(1, 'rgba(3,6,13,.72)');
    ctx.fillStyle = g; ctx.fillRect(-vw / 2, -vh / 2, vw, vh);
  }

  /* ---------- Tamaño ---------- */
  function medir() {
    const r = raiz.getBoundingClientRect();
    vw = Math.max(1, r.width); vh = Math.max(1, r.height);
    mob = vw < 700;
    D = Math.min(window.devicePixelRatio || 1, mob ? 1.5 : 2);
    cv.width = Math.round(vw * D); cv.height = Math.round(vh * D);
    cx = vw / 2; cy = vh / 2; u = Math.min(vw, vh) / 2; R = Math.hypot(vw, vh) / 2;
    den = mob ? 1.3 : vw < 1100 ? 1.12 : 1;
    MAXW = mob ? 26 : 48;
    const nb = mob ? 32 : 44;
    if (nb !== BASE) { BASE = nb; vaciaSprites(); }
    b1.width = Math.max(2, Math.round(cv.width / 5)); b1.height = Math.max(2, Math.round(cv.height / 5));
    b2.width = Math.max(2, Math.round(cv.width / 16)); b2.height = Math.max(2, Math.round(cv.height / 16));
    b1x.imageSmoothingEnabled = b2x.imageSmoothingEnabled = true;
  }

  /* ---------- Reloj, subtítulos, final ---------- */
  function ponSub(t) {
    let idx = -1;
    for (let i = 0; i < SUBS.length; i++) if (t >= SUBS[i][0] && t < SUBS[i][1]) idx = i;
    if (idx === subIdx) return;
    subIdx = idx;
    if (idx < 0) { elSub.classList.remove('on'); return; }
    elSubTxt.textContent = SUBS[idx][2];
    elSub.classList.add('on');
  }
  function ponFinal(t) {
    const f = t >= FINAL_EN;
    if (f === finalVisto) return;
    finalVisto = f;
    raiz.classList.toggle('hc-fin', f);
    elFinal.hidden = !f;
    if (f) {
      void elFinal.offsetWidth; elFinal.classList.add('on');
      if (raiz.contains(document.activeElement) || document.activeElement === document.body) btnVolver.focus({ preventScroll: true });
    } else elFinal.classList.remove('on');
  }
  function interfaz() {
    elBarra.style.transform = 'scaleX(' + Math.min(1, T / DUR).toFixed(4) + ')';
    ponSub(T); ponFinal(T);
  }
  function lamina() {
    // movimiento reducido: ocho láminas fijas con fundido
    let i = 7; for (let k = 0; k < 8; k++) if (T < CORTES[k + 1]) { i = k; break; }
    if (i === laminaIdx) return;
    const primera = laminaIdx < 0; laminaIdx = i;
    clearTimeout(laminaTimer);
    const pon = () => { pintar(LAMINA[i], LAMINA[i]); cv.style.opacity = '1'; };
    if (primera) pon(); else { cv.style.opacity = '0'; laminaTimer = setTimeout(pon, 650); }
  }
  function tic(now) {
    if (!abierto) return;
    raf = requestAnimationFrame(tic);
    const dt = Math.min(0.1, Math.max(0, (now - prev) / 1000)); prev = now;
    if (T < DUR) {
      if (sonido && !audio.paused && !audio.ended) {
        if (ajusta) {   // el audio acaba de arrancar: se coloca donde va la imagen
          if (audio.readyState >= 1) { try { audio.currentTime = Math.min(T, DUR - 0.1); } catch (e) { /* se reintenta en el siguiente fotograma */ } ajusta = false; }
          T += dt;
        } else if (audio.seeking || audio.readyState < 3) T += dt;
        else {          // a partir de ahí manda el audio
          const d = audio.currentTime - T;
          T = Math.abs(d) > 0.3 ? audio.currentTime : T + dt + d * 0.08;
        }
      } else T += dt;
      if (T >= DUR) T = DUR;
    } else extra += dt * 0.6;
    interfaz();
    if (reducido.matches) lamina(); else pintar(T, T + extra);
  }
  // crea de una vez las palabras de los ocho movimientos, para que ninguna escena tropiece al entrar
  function calienta() { for (let i = 0; i < 8; i++) pintar(LAMINA[i], LAMINA[i]); }
  function marcha() { cancelAnimationFrame(raf); prev = performance.now(); raf = requestAnimationFrame(tic); }

  /* ---------- Sonido ---------- */
  function pintaSonido() {
    btnSonido.setAttribute('aria-pressed', sonido ? 'true' : 'false');
    btnSonido.classList.toggle('on', sonido);
    btnSonido.querySelector('span').textContent = sonido ? 'Silenciar' : 'Activar sonido';
  }
  function suena() {
    if (!sonido || T >= DUR - 0.25) return;
    ajusta = true;
    if (audio.readyState >= 1) { try { audio.currentTime = T; ajusta = false; } catch (e) { /* se ajusta en el bucle */ } }
    const p = audio.play();
    if (p && p.catch) p.catch(() => { sonido = false; pintaSonido(); });
  }
  function alternaSonido() {
    sonido = !sonido; pintaSonido();
    if (sonido) suena(); else audio.pause();
  }

  /* ---------- Abrir y cerrar ---------- */
  function montar() {
    raiz = document.createElement('div');
    raiz.className = 'hc'; raiz.id = 'historiaCine'; raiz.hidden = true;
    raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-modal', 'true'); raiz.setAttribute('aria-label', 'Nuestra historia, cinemática de Forzinova');
    raiz.innerHTML =
      '<canvas class="hc-lienzo" aria-hidden="true"></canvas>' +
      '<div class="hc-velo" aria-hidden="true"></div>' +
      '<p class="hc-sub" aria-live="polite"><span></span></p>' +
      '<div class="hc-final" hidden>' +
        '<svg class="hc-logo" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,4 90,27 90,73 50,96 10,73 10,27" fill="none" stroke="currentColor" stroke-width="6"/><polygon points="50,24 72,37 72,63 50,76 28,63 28,37" fill="currentColor"/></svg>' +
        '<p class="hc-marca">FORZINOVA</p>' +
        '<p class="hc-lema">2011 · OSGE Computer <i aria-hidden="true">→</i> 2017 · Forzinova <i aria-hidden="true">→</i> 2026 · La colmena</p>' +
        '<div class="hc-acciones"><button type="button" class="hc-volver">Volver a la web</button><button type="button" class="hc-otra">Ver otra vez</button></div>' +
      '</div>' +
      '<button type="button" class="hc-btn hc-sonido" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path class="hc-onda" d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path class="hc-tacha" d="M15.5 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>Activar sonido</span></button>' +
      '<button type="button" class="hc-btn hc-cerrar" aria-label="Cerrar la historia y volver a la web"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
      '<div class="hc-progreso" aria-hidden="true"><i></i></div>';
    document.body.appendChild(raiz);
    cv = raiz.querySelector('canvas'); ctx = cv.getContext('2d', { alpha: false });
    b1 = document.createElement('canvas'); b1x = b1.getContext('2d'); b2 = document.createElement('canvas'); b2x = b2.getContext('2d');
    elSub = raiz.querySelector('.hc-sub'); elSubTxt = elSub.firstChild; elBarra = raiz.querySelector('.hc-progreso i'); elFinal = raiz.querySelector('.hc-final');
    btnSonido = raiz.querySelector('.hc-sonido'); btnCerrar = raiz.querySelector('.hc-cerrar'); btnVolver = raiz.querySelector('.hc-volver'); btnOtra = raiz.querySelector('.hc-otra');
    audio = new Audio(); audio.preload = 'none'; audio.src = 'medios/historia/audio.m4a';
    btnSonido.addEventListener('click', alternaSonido);
    btnCerrar.addEventListener('click', cerrar);
    btnVolver.addEventListener('click', cerrar);
    btnOtra.addEventListener('click', () => { reinicia(); btnSonido.focus({ preventScroll: true }); });
  }
  function reinicia() {
    T = 0; extra = 0; subIdx = -2; laminaIdx = -1; clearTimeout(laminaTimer);
    audio.pause(); interfaz(); suena(); marcha();
  }
  function abrir(origen) {
    if (abierto) return;
    if (!raiz) montar();
    abierto = true; disparador = origen || document.querySelector('#tHistoria [data-cine]');
    inertes = [];
    for (const el of document.body.children) if (el !== raiz && el.tagName !== 'SCRIPT' && !el.inert) { el.inert = true; inertes.push(el); }
    document.documentElement.classList.add('con-cine');
    raiz.hidden = false; void raiz.offsetWidth; raiz.classList.add('on');
    // con la superposición ya opaca, la página de debajo deja de pintarse (sus animaciones y cristales cuestan más que la cinemática)
    clearTimeout(tapaTimer); tapaTimer = setTimeout(() => { if (abierto) document.documentElement.classList.add('cine-tapa'); }, 450);
    medir();
    sonido = false; pintaSonido(); finalVisto = false; elFinal.hidden = true; elFinal.classList.remove('on'); raiz.classList.remove('hc-fin'); cv.style.opacity = '1';
    reinicia();
    if (document.fonts && document.fonts.load) Promise.all(['600 44px Rajdhani', '600 44px Sora', '700 44px Sora', '900 44px Orbitron'].map((f) => document.fonts.load(f))).then(() => { if (!abierto) return; vaciaSprites(); calienta(); laminaIdx = -1; }).catch(() => {});
    btnSonido.focus({ preventScroll: true });
  }
  function cerrar() {
    if (!abierto) return;
    abierto = false; cancelAnimationFrame(raf); clearTimeout(laminaTimer); audio.pause();
    raiz.classList.remove('on');
    setTimeout(() => { if (!abierto) raiz.hidden = true; }, 420);
    inertes.forEach((el) => { el.inert = false; }); inertes = [];
    clearTimeout(tapaTimer); document.documentElement.classList.remove('con-cine', 'cine-tapa');
    if (location.hash === '#historia-cine') history.replaceState(null, '', location.pathname + location.search + '#historia');
    if (disparador && disparador.focus) disparador.focus({ preventScroll: location.hash !== '#historia' });
    disparador = null;
  }

  addEventListener('keydown', (e) => {
    if (!abierto) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cerrar(); return; }
    if (e.key === 'Tab') {
      const f = [...raiz.querySelectorAll('button')].filter((b) => b.offsetParent !== null);
      if (!f.length) return;
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus(); }
    }
  }, true);
  document.addEventListener('visibilitychange', () => {
    if (!abierto) return;
    if (document.hidden) { cancelAnimationFrame(raf); audio.pause(); }
    else { suena(); marcha(); }
  });
  let rz = 0;
  addEventListener('resize', () => { if (!abierto) return; clearTimeout(rz); rz = setTimeout(() => { medir(); laminaIdx = -1; }, 80); });
  addEventListener('orientationchange', () => { if (abierto) setTimeout(() => { medir(); laminaIdx = -1; }, 250); });

  document.addEventListener('click', (e) => {
    const d = e.target.closest && e.target.closest('[data-cine]');
    if (!d) return;
    e.preventDefault(); abrir(d);
  });
  addEventListener('hashchange', () => { if (location.hash === '#historia-cine') abrir(null); });
  if (location.hash === '#historia-cine') {
    // quien llega por el enlace directo viene a ver la historia: la intro de la portada no se superpone
    try { sessionStorage.setItem('fz-c', '1'); } catch (e) { /* sin almacenamiento: se abre igual */ }
    abrir(null);
  }

})();
