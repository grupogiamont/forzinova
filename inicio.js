
document.documentElement.classList.remove('sin-js');
document.querySelectorAll('.logo-hex').forEach(e => e.outerHTML = LOGO);
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s) => document.querySelector(s);
const CLAVES_CAP = Object.keys(CAPACIDADES);

/* ---------- Titulares: dos líneas como máximo a cualquier ancho ---------- */
function dosLineas(el) {
  el.style.fontSize = '';
  let f = parseFloat(getComputedStyle(el).fontSize);
  const sobra = () => el.offsetHeight > parseFloat(getComputedStyle(el).lineHeight) * 2.3 || el.scrollWidth > el.clientWidth + 1;
  while (sobra() && f > 18) { f -= 2; el.style.fontSize = f + 'px'; }
}
const ajustarTitulares = () => document.querySelectorAll('[data-dos], .portada h1').forEach(dosLineas);

/* ---------- El panal ---------- */
const colmena = $('#colmena'), panal = $('#panal'), p3d = $('#panal3d'), deco = $('#deco');
const HEX_PTS = (R, k = 1) => Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [Math.cos(a) * R * k, Math.sin(a) * R * k]; });
const celdas = PROYECTOS.map((p) => {
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'celda'; el.style.setProperty('--c', p.color);
  el.setAttribute('aria-label', `${p.nombre}, ${p.tipo}. ${p.estado}. Abrir el proyecto`);
  el.innerHTML = `<span class="dentro"><span class="mini" aria-hidden="true">${fragmento(p.id)}</span><span class="celda-nombre">${p.nombre}</span></span>`;
  el.addEventListener('click', () => abrirFicha(p, el));
  return { el, p };
});
/* Celda central: seis piezas de anillo y un núcleo, una por capacidad. Con las siete se forma el logo. */
const tu = document.createElement('button');
tu.type = 'button'; tu.className = 'celda tu';
tu.setAttribute('aria-label', 'Tu proyecto. Ir a elegir sus piezas');
(() => {
  const fuera = HEX_PTS(53), dentro = HEX_PTS(31), nucleo = HEX_PTS(25);
  const pt = (a) => a.map(v => v.toFixed(2)).join(',');
  const anillo = CLAVES_CAP.filter(k => k !== 'ia').map((k, i) => {
    const j = (i + 1) % 6, pts = [fuera[i], fuera[j], dentro[j], dentro[i]];
    const cx = pts.reduce((s, q) => s + q[0], 0) / 4, cy = pts.reduce((s, q) => s + q[1], 0) / 4;
    const enc = pts.map(q => [cx + (q[0] - cx) * .9, cy + (q[1] - cy) * .9]);
    const d = enc.map(pt).join(' ');
    return { k, d, dx: cx * .55, dy: cy * .55 };
  });
  tu.innerHTML = `<span class="dentro"><svg viewBox="-50 -57.735 100 115.47" aria-hidden="true">
    ${anillo.map(a => `<polygon class="hueco-pieza" points="${a.d}"/>`).join('')}<polygon class="hueco-pieza" points="${nucleo.map(pt).join(' ')}"/>
    ${anillo.map(a => `<polygon class="pieza" data-k="${a.k}" points="${a.d}" style="--dx:${a.dx.toFixed(1)}px;--dy:${a.dy.toFixed(1)}px"/>`).join('')}<polygon class="pieza" data-k="ia" points="${nucleo.map(pt).join(' ')}" style="--dx:0px;--dy:0px"/>
  </svg><span class="tu-txt">Tu<br>proyecto</span></span>`;
})();
tu.addEventListener('click', () => irAlMuelle());
p3d.append(...celdas.map(c => c.el).slice(0, 5), tu, ...celdas.map(c => c.el).slice(5));

let W = 150;
function trazar() {
  const movil = matchMedia('(max-width: 760px)').matches;
  W = movil ? Math.min(134, document.documentElement.clientWidth / 3.5) : Math.max(104, Math.min(innerWidth * .128, innerHeight * .2, 230));
  if (!movil) {
    /* El panal vive en el hueco libre a la derecha de la lámina de la portada */
    const izq = document.querySelector('.portada').getBoundingClientRect().right + 24, libre = innerWidth - izq;
    W = Math.max(96, Math.min(W, libre / 5.9));
    const cx = izq + libre / 2;
    p3d.style.left = cx.toFixed(0) + 'px';
    panal.style.perspectiveOrigin = `${cx.toFixed(0)}px 44%`;
    /* y en alto: se proyecta el panal (rotateZ −7°, rotateX 33°, perspectiva 1300 px) y se ajustan tamaño y ancla
       hasta que las 18 celdas (17 proyectos y «Tu proyecto») quedan centradas entre la cabecera y la barra de piezas */
    const rc = colmena.getBoundingClientRect(), rm = document.querySelector('.muelle').getBoundingClientRect();
    const arriba = document.getElementById('cab').offsetHeight + 8, abajo = rm.top - rc.top - 16, oy = panal.offsetHeight * .44;
    const sa = Math.sin(-7 * Math.PI / 180), ca = Math.cos(-7 * Math.PI / 180), sb = Math.sin(33 * Math.PI / 180), cb = Math.cos(33 * Math.PI / 180);
    const POS = [[0, 0], [-.5, -1], [.5, -1], [1, 0], [.5, 1], [-.5, 1], [-1, 0], [1.5, -1], [2, 0], [1.5, 1], [1, 2], [-1.5, -1], [-2, 0], [-1.5, 1], [-1, 2], [0, -2], [1, -2], [0, 2]];
    const VERT = [[0, -.57735], [.5, -.28868], [.5, .28868], [0, .57735], [-.5, .28868], [-.5, -.28868]];
    const caja = (w, top) => {
      let mn = Infinity, mx = -Infinity;
      for (const [u, r] of POS) for (const [vx, vy] of VERT) {
        const x = u * w * 1.05 + vx * w, y = r * w * 1.1547 * .75 * 1.05 + vy * w, yr = x * sa + y * ca;
        const ys = oy + (top + yr * cb - oy) * 1300 / (1300 - yr * sb - 24);  // +24: la celda «respira» hacia delante
        if (ys < mn) mn = ys; if (ys > mx) mx = ys;
      }
      return [mn, mx];
    };
    let top = (arriba + abajo) / 2;
    for (let i = 0; i < 10; i++) {
      const [mn, mx] = caja(W, top);
      if (mx - mn > abajo - arriba) W = Math.max(90, W * (abajo - arriba) / (mx - mn) * .995);
      top += (arriba + abajo) / 2 - (mn + mx) / 2;
    }
    p3d.style.top = top.toFixed(0) + 'px';
  } else { p3d.style.left = ''; p3d.style.top = ''; panal.style.perspectiveOrigin = ''; }
  const paso = W * 1.05, pv = W * 1.1547 * .75 * 1.05;
  const slots = [];
  const pon = (u, r) => slots.push({ u, r, x: u * paso, y: r * pv, d: Math.hypot(u * paso, r * pv) / paso });
  if (movil) for (let r = -3; r <= 3; r++) (r % 2 === 0 ? [-2, -1, 0, 1, 2] : [-1.5, -.5, .5, 1.5]).forEach(u => pon(u, r));
  else for (let r = -6; r <= 4; r++) for (let c = -8; c <= 5; c++) pon(c + (r & 1 ? .5 : 0), r);
  const toma = (u, r) => { const i = slots.findIndex(s => s.u === u && s.r === r); return slots.splice(i, 1)[0]; };
  const centro = toma(0, 0);
  const orden = movil
    ? [[-.5, -1], [.5, -1], [1, 0], [.5, 1], [-.5, 1], [-1, 0], [0, -2], [0, 2], [-1, -2], [1, 2], [1, -2], [-1, 2], [-.5, -3], [.5, 3], [.5, -3], [-.5, 3], [2, 0]]
    : [[-.5, -1], [.5, -1], [1, 0], [.5, 1], [-.5, 1], [-1, 0], [1.5, -1], [2, 0], [1.5, 1], [1, 2], [-1.5, -1], [-2, 0], [-1.5, 1], [-1, 2], [0, -2], [1, -2], [0, 2]];
  const sitio = (el, s) => { el.style.setProperty('--x', s.x.toFixed(1) + 'px'); el.style.setProperty('--y', s.y.toFixed(1) + 'px'); el.style.setProperty('--d', s.d.toFixed(2)); };
  celdas.forEach((c, i) => sitio(c.el, toma(...orden[i])));
  sitio(tu, centro);
  p3d.style.setProperty('--w', W.toFixed(1) + 'px');
  p3d.style.setProperty('--k', (W * .8 / 320).toFixed(3));
  deco.innerHTML = slots.map(s => `<i class="hueca" style="--x:${s.x.toFixed(1)}px;--y:${s.y.toFixed(1)}px;--d:${s.d.toFixed(2)}"></i>`).join('');
  panal.style.height = movil ? `${Math.round(W * 1.1547 + pv * 6 + 64)}px` : '';
}

/* Reacciona al ratón: inclinación del panal y elevación de las celdas cercanas */
let px = 0, py = 0, pend = false;
function seguir() {
  pend = false;
  const r = colmena.getBoundingClientRect();
  p3d.style.setProperty('--mx', ((px - r.left) / r.width - .5).toFixed(3));
  p3d.style.setProperty('--my', ((py - r.top) / r.height - .5).toFixed(3));
  [...celdas.map(c => c.el), tu].forEach(el => {
    const b = el.getBoundingClientRect(), d = Math.hypot(px - (b.left + b.width / 2), py - (b.top + b.height / 2)), k = Math.max(0, 1 - d / (W * 2.6));
    el.style.setProperty('--p', (k * k * 38).toFixed(1) + 'px');
  });
}
if (!reducido && matchMedia('(hover: hover)').matches) {
  colmena.addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; if (!pend) { pend = true; requestAnimationFrame(seguir); } });
  colmena.addEventListener('pointerleave', () => { p3d.style.setProperty('--mx', 0); p3d.style.setProperty('--my', 0); [...celdas.map(c => c.el), tu].forEach(el => el.style.setProperty('--p', '0px')); });
}
/* Reacciona al scroll: el panal se tumba y se aleja */
const volver = $('#volver');
function alDesplazar() {
  const alto = colmena.offsetHeight, s = Math.max(0, Math.min(1, scrollY / alto));
  if (!reducido) p3d.style.setProperty('--s', s.toFixed(3));
  volver.classList.toggle('visible', scrollY > alto * .9);
}
addEventListener('scroll', alDesplazar, { passive: true });
volver.onclick = () => { scrollTo({ top: 0, behavior: reducido ? 'auto' : 'smooth' }); celdas[0].el.focus({ preventScroll: true }); };

/* ---------- La cosa viva: piezas conmutables ---------- */
const activas = new Set(), muelle = $('#muelle'), estado = $('#estado'), enviar = $('#enviar'), cajaPiezas = $('#piezas');
cajaPiezas.innerHTML = CLAVES_CAP.map(k => `<button type="button" class="pieza-btn" aria-pressed="false" data-k="${k}"><svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,6 88,28 88,72 50,94 12,72 12,28"/></svg>${CAPACIDADES[k].nombre}</button>`).join('');
function actualizar(aviso) {
  const caps = CLAVES_CAP.filter(k => activas.has(k));
  const usan = [];
  celdas.forEach(({ el, p }) => {
    const n = p.caps.filter(c => activas.has(c)).length;
    el.classList.toggle('luz', n > 0); el.style.setProperty('--n', n);
    if (n) usan.push({ p, n });
  });
  usan.sort((a, b) => b.n - a.n);
  panal.classList.toggle('filtrando', caps.length > 0);
  tu.querySelectorAll('.pieza').forEach(z => z.classList.toggle('on', activas.has(z.dataset.k)));
  tu.classList.toggle('nucleo', activas.has('ia'));
  tu.classList.toggle('completa', caps.length === CLAVES_CAP.length);
  cajaPiezas.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', activas.has(b.dataset.k)));
  muelle.classList.toggle('aviso', !!aviso);
  if (aviso) estado.textContent = 'Elige al menos una pieza para enviar tu colmena.';
  else if (!caps.length) estado.textContent = 'Elige las piezas de tu proyecto: se encienden las celdas que ya las usan.';
  else estado.innerHTML = `<b>${caps.length === CLAVES_CAP.length ? 'Colmena completa' : caps.length + (caps.length === 1 ? ' pieza' : ' piezas') + ' en tu proyecto'}.</b> Ya en uso en ${usan.map(u => u.p.nombre).join(', ')}.`;
  tu.setAttribute('aria-label', caps.length ? `Tu proyecto, con ${caps.map(c => CAPACIDADES[c].nombre).join(', ')}. Ir a sus piezas` : 'Tu proyecto. Ir a elegir sus piezas');
  enviar.href = caps.length
    ? enlaceCorreo(`Una colmena con ${caps.length === 1 ? 'esta pieza' : 'estas ' + caps.length + ' piezas'}. De vuestros proyectos, los que más se le parecen: ${usan.slice(0, 3).map(u => u.p.nombre).join(', ')}.`, caps)
    : 'mailto:contacto@forzinova.com';
}
cajaPiezas.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  activas.has(b.dataset.k) ? activas.delete(b.dataset.k) : activas.add(b.dataset.k);
  actualizar();
});
enviar.addEventListener('click', (e) => { if (!activas.size) { e.preventDefault(); actualizar(true); cajaPiezas.querySelector('button').focus(); } });
function irAlMuelle() {
  const movil = matchMedia('(max-width: 760px)').matches;
  (movil ? panal : muelle).scrollIntoView({ block: movil ? 'center' : 'end', behavior: reducido ? 'auto' : 'smooth' });
  cajaPiezas.querySelector('button').focus({ preventScroll: true });
}
$('#armar').addEventListener('click', (e) => { e.preventDefault(); irAlMuelle(); });

/* ---------- Ficha: transición FLIP de la celda a pantalla completa ---------- */
const ficha = $('#ficha'), fichaCuerpo = $('#fichaCuerpo'), fichaVelo = $('#fichaVelo'), fichaCerrar = $('#fichaCerrar');
const POLI_HEX = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', POLI_RECT = 'polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%, 0% 100%, 0% 0%)';
let fichaOrigen = null, fichaActual = null, fichaAnim = null;
function pintarFicha(p) {
  if (typeof cerrarDemo === 'function') cerrarDemo(true);
  fichaActual = p;
  ficha.style.setProperty('--c', p.color);
  ficha.style.setProperty('--amb', ['gmbar', 'gmit', 'novalearn', 'trismosim'].includes(p.id) ? `url(medios/${p.id}.jpg)` : 'url(medios/portada.jpg)');
  if (p.equipo) return pintarMiembro(p);
  fichaCerrar.setAttribute('aria-label', 'Cerrar el proyecto y volver al panal');
  const asunto = enlaceCorreo(`Quiero algo como ${p.nombre} (${p.tipo}).`, p.caps);
  const conDemo = typeof hayDemo === 'function' && hayDemo(p.id);
  fichaCuerpo.innerHTML = `
    <div class="ficha-cab">
      <p class="ficha-estado" style="--o:0"><i aria-hidden="true"></i>${p.estado}</p>
      <h2 id="fichaNombre" style="--o:1">${p.nombre}</h2>
      <p class="ficha-tipo" style="--o:2">${p.tipo}</p>
      <p class="ficha-frase" style="--o:3">${p.frase}</p>
    </div>
    <div class="ficha-ui" style="--o:3"><div class="ficha-hex" aria-hidden="true"></div><div class="ficha-frag" role="img" aria-label="Vista de la interfaz de ${p.nombre}">${fragmento(p.id)}</div>${conDemo ? `<div class="ver-app-caja"><button class="btn ver-app" type="button" id="verApp" aria-haspopup="dialog" aria-label="Ver la app de ${p.nombre}"><i aria-hidden="true"></i>Ver app</button></div>` : ''}</div>
    <div class="ficha-resto">
      <ul class="ficha-puntos" style="--o:4">${p.puntos.map(x => `<li>${x}</li>`).join('')}</ul>
      <p class="ficha-piezas" style="--o:5">Piezas que usa: <b>${p.caps.map(c => CAPACIDADES[c].nombre).join(' · ')}</b></p>
      <div class="ficha-acciones" style="--o:6"><a class="btn" href="${asunto}">Quiero algo así</a><button class="btn hueco" type="button" id="fichaSig">Siguiente proyecto</button></div>
    </div>`;
  $('#fichaSig').onclick = () => {
    const sig = PROYECTOS[(PROYECTOS.indexOf(fichaActual) + 1) % PROYECTOS.length];
    fichaOrigen = celdas.find(c => c.p === sig).el;
    pintarFicha(sig); ficha.scrollTop = 0; $('#fichaSig').focus();
  };
  if (conDemo) $('#verApp').onclick = (e) => abrirDemo(p, e.currentTarget);
  dosLineas($('#fichaNombre'));
  encajarFicha();
}
/* Escala la maqueta para que, junto con el botón «Ver app», quede dentro del hexágono sin tocar el marco */
function encajarFicha() {
  const ui = fichaCuerpo.querySelector('.ficha-ui'), hex = ui && ui.querySelector('.ficha-hex'), frag = ui && ui.querySelector('.ficha-frag');
  if (!frag || matchMedia('(max-width: 760px)').matches) { if (ui) ['--esc', '--sube', '--boton-y'].forEach(v => ui.style.removeProperty(v)); return; }
  const W = hex.offsetWidth, H = hex.offsetHeight, w0 = frag.offsetWidth, h0 = frag.offsetHeight;
  if (!W || !w0) return;
  const caja = ui.querySelector('.ver-app-caja'), b = caja ? 50 : 0, g = caja ? 24 : 0, m = 26, ladoGrueso = 12;
  // Esquinas de un rectángulo de ancho w en un hexágono con vértice arriba: caben si su alto total ≤ H − H·w/(2W)
  const esc = Math.min(1.45, (W * .84) / (w0 + ladoGrueso), (H - g - b - 2 * m) / (h0 + ladoGrueso + H * (w0 + ladoGrueso) / (2 * W)));
  const sube = -(g + b) / 2;
  ui.style.setProperty('--esc', esc.toFixed(3));
  ui.style.setProperty('--sube', sube.toFixed(1) + 'px');
  if (caja) ui.style.setProperty('--boton-y', (ui.offsetHeight / 2 + sube + esc * h0 / 2 + g).toFixed(1) + 'px');
}
addEventListener('resize', () => { if (!ficha.hidden) encajarFicha(); });
document.fonts && document.fonts.ready.then(() => { if (!ficha.hidden) encajarFicha(); });

function rectDe(el) {
  if (!el || !el.isConnected) return null;
  const r = el.getBoundingClientRect();
  return (r.width && r.bottom > 0 && r.top < innerHeight) ? r : null;
}
const fotograma = (r) => ({ transform: `translate(${r.left}px, ${r.top}px) scale(${r.width / innerWidth}, ${r.height / innerHeight})`, clipPath: POLI_HEX });
function abrirFicha(p, origen) {
  if (!ficha.hidden) return;
  fichaOrigen = origen;
  pintarFicha(p);
  ficha.hidden = false; ficha.scrollTop = 0;
  document.body.classList.add('con-ficha');
  dosLineas($('#fichaNombre')); encajarFicha();  // ya visible: con la ficha oculta todo mide 0
  $('#principal').inert = true; $('#cab').inert = true; $('#pie').inert = true; volver.inert = true;
  const r = rectDe(origen);
  if (!reducido && r && ficha.animate) {
    fichaAnim = ficha.animate([fotograma(r), { transform: 'none', clipPath: POLI_RECT }], { duration: 640, easing: 'cubic-bezier(.3, .7, .15, 1)' });
    fichaVelo.animate([{ opacity: 1 }, { opacity: 1, offset: .25 }, { opacity: 0 }], { duration: 640, easing: 'ease-out' });
  }
  fichaCerrar.focus({ preventScroll: true });
}
function cerrarFicha() {
  if (ficha.hidden) return;
  if (typeof cerrarDemo === 'function') cerrarDemo(true);
  ficha.querySelectorAll('video').forEach(v => { v.muted = true; v.pause(); });  // la voz se corta al cerrar
  const fin = () => {
    ficha.hidden = true; fichaCuerpo.innerHTML = '';
    document.body.classList.remove('con-ficha');
    $('#principal').inert = false; $('#cab').inert = false; $('#pie').inert = false; volver.inert = false;
    if (fichaOrigen && fichaOrigen.isConnected) fichaOrigen.focus({ preventScroll: true });
  };
  if (fichaAnim) fichaAnim.cancel();
  const r = rectDe(fichaOrigen);
  if (reducido || !ficha.animate) return fin();
  ficha.scrollTop = 0;
  fichaVelo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-in' });
  const a = r
    ? ficha.animate([{ transform: 'none', clipPath: POLI_RECT }, fotograma(r)], { duration: 460, easing: 'cubic-bezier(.5, 0, .2, 1)' })
    : ficha.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
  a.onfinish = fin; a.oncancel = fin;
}
fichaCerrar.onclick = cerrarFicha;

/* ---------- El equipo: Ozain y los seis agentes de IA (en preparación en el homelab) ---------- */
const EQUIPO = [
  { id: 'ozain', ini: 'OG', nombre: 'Ozain Giannelli', tipo: 'Arquitecto de software y ciberseguridad', estado: 'Al frente de Forzinova', tag: 'Arquitecto', color: '#e8c44a',
    frase: 'Más de 27 años en tecnología, entre la visión estratégica y la precisión técnica. Diseña y dirige cada proyecto de Forzinova.',
    puntos: ['Dirección y estrategia tecnológica, y gestión de proyectos de infraestructura crítica.',
      'Ciberseguridad ofensiva y defensiva, y gobierno de la seguridad de la información.',
      'Redes, servidores, bases de datos, nube y DevSecOps.',
      'Desarrollo web full-stack y diseño de interfaces y experiencias interactivas.',
      'Decenas de infraestructuras de seguridad para empresas y entornos de alta exigencia.',
      'Docente voluntario de ciberseguridad.'],
    piezas: 'Su filosofía: <b>cuestionar paradigmas, innovar constantemente y aplicar tecnología de vanguardia</b>.',
    acciones: '<a class="btn" href="https://profile.forzinova.com/" target="_blank" rel="noopener">Ver currículum completo</a>' },
  { id: 'sofia', ia: true, ini: 'S', nombre: 'Sofía', tipo: 'Agente de recepción de clientes', estado: 'Agente de IA · En preparación', tag: 'Agente de IA', color: '#5fd4c4',
    frase: 'La primera en responder: atenderá a quien llegue a Forzinova, a cualquier hora, y le pondrá en contacto con el equipo.',
    puntos: ['Responderá en el chat de la web las preguntas sobre servicios y proyectos.',
      'Entenderá qué necesita cada cliente y recogerá sus datos con su permiso.',
      'Propondrá una cita con Ozain y la dejará en la agenda.',
      'Se presentará siempre como agente de IA y pasará la conversación a una persona cuando haga falta.'] },
  { id: 'marco', ia: true, ini: 'M', nombre: 'Marco', tipo: 'Agente comercial', estado: 'Agente de IA · En preparación', tag: 'Agente de IA', color: '#6ea8ff',
    frase: 'Convertirá una idea en una propuesta: estudiará lo que pide el cliente y preparará el presupuesto.',
    puntos: ['Ordenará cada solicitud por prioridad y encaje.',
      'Preparará borradores de presupuesto a partir de los proyectos que ya hemos construido.',
      'Hará el seguimiento de cada propuesta enviada.',
      'Nada saldrá sin la aprobación de Ozain.'] },
  { id: 'clara', ia: true, ini: 'C', nombre: 'Clara', tipo: 'Agente administrativo', estado: 'Agente de IA · En preparación', tag: 'Agente de IA', color: '#b48cff',
    frase: 'Llevará el orden del estudio para que el equipo se dedique a construir.',
    puntos: ['Preparará facturas y controlará los cobros.',
      'Gestionará la agenda, las citas y los recordatorios.',
      'Archivará contratos y documentos de cada proyecto.',
      'Avisará de vencimientos y tareas pendientes.'] },
  { id: 'leo', ia: true, ini: 'L', nombre: 'Leo', tipo: 'Agente creativo', estado: 'Agente de IA · En preparación', tag: 'Agente de IA', color: '#ff8a5c',
    frase: 'Pondrá ideas sobre la mesa: textos, conceptos visuales y publicaciones.',
    puntos: ['Propondrá textos para la web y las redes.',
      'Planteará ideas visuales y guiones para vídeos.',
      'Preparará el calendario de publicaciones.',
      'Todo como borrador: lo revisa y lo aprueba Ozain.'] },
  { id: 'daniel', ia: true, ini: 'D', nombre: 'Daniel', tipo: 'Agente de soporte técnico', estado: 'Agente de IA · En preparación', tag: 'Agente de IA', color: '#7bd88f',
    frase: 'Cuidará de quien ya es cliente: atenderá sus incidencias y se asegurará de que su producto siga funcionando.',
    puntos: ['Abrirá un ticket por cada incidencia y la seguirá hasta cerrarla.',
      'Resolverá las dudas y los problemas más habituales.',
      'Pasará a Ozain lo que necesite a una persona, con todo el contexto.',
      'Avisará al cliente de cada avance.'] },
  { id: 'vera', ia: true, ini: 'V', nombre: 'Vera', tipo: 'Agente de operaciones y seguridad', estado: 'Agente de IA · En preparación', tag: 'Agente de IA', color: '#ff6f91',
    frase: 'Vigilará nuestra infraestructura para avisar antes de que algo falle.',
    puntos: ['Comprobará las copias de seguridad y los despliegues.',
      'Vigilará las alertas, los certificados y los registros de seguridad.',
      'Detectará comportamientos extraños y los comunicará al momento.',
      'No cambiará nada sin la aprobación de Ozain.'] },
].map(m => ({ ...m, equipo: true }));
const FOTOS = ['ozain', 'sofia', 'marco', 'clara', 'leo', 'daniel', 'vera'];  // retratos en medios/equipo; sin foto se ven las iniciales
const retrato = (m) => `<span class="eq-hex${m.ia ? ' ia' : ''}" aria-hidden="true">${FOTOS.includes(m.id) ? `<img src="medios/equipo/${m.id}-640.jpg" alt="" loading="lazy" decoding="async">` : `<b>${m.ini}</b>`}</span>`;
const equipoLista = $('#equipoLista');
equipoLista.innerHTML = EQUIPO.map(m => `<li class="${m.ia ? '' : 'eq-lider'}" style="--c:${m.color}"><button class="eq-btn" type="button" data-m="${m.id}" aria-haspopup="dialog">${retrato(m)}<span class="eq-nombre">${m.nombre}</span><span class="eq-cargo">${m.tipo}</span><span class="eq-tag">${m.tag}</span></button></li>`).join('');
const botonMiembro = (m) => equipoLista.querySelector(`[data-m="${m.id}"]`);
equipoLista.addEventListener('click', (e) => {
  const b = e.target.closest('.eq-btn'); if (!b) return;
  abrirFicha(EQUIPO.find(m => m.id === b.dataset.m), b);
});
function pintarMiembro(m) {
  fichaCerrar.setAttribute('aria-label', 'Cerrar la ficha y volver al equipo');
  const acciones = m.acciones || `<a class="btn" href="mailto:contacto@forzinova.com">Escríbenos</a>`;
  fichaCuerpo.innerHTML = `
    <div class="ficha-cab">
      <p class="ficha-estado" style="--o:0"><i aria-hidden="true"></i>${m.estado}</p>
      <h2 id="fichaNombre" style="--o:1">${m.nombre}</h2>
      <p class="ficha-tipo" style="--o:2">${m.tipo}</p>
      <p class="ficha-frase" style="--o:3">${m.frase}</p>
    </div>
    <div class="ficha-ui" style="--o:3"><div class="ficha-hex" aria-hidden="true"></div><div class="ficha-retrato">${HABLA[m.id] ? retratoHabla(m) : `${retrato(m)}<p>${m.ia ? 'Agente de IA de Forzinova' : 'Forzinova · San Antonio de los Altos, Venezuela'}</p>`}</div></div>
    <div class="ficha-resto">
      <ul class="ficha-puntos" style="--o:4">${m.puntos.map(x => `<li>${x}</li>`).join('')}</ul>
      ${m.piezas ? `<p class="ficha-piezas" style="--o:5">${m.piezas}</p>` : `<p class="ficha-piezas" style="--o:5">Vivirá en: <b>el homelab de Forzinova</b>, nuestra propia infraestructura.</p>`}
      <div class="ficha-acciones" style="--o:6">${acciones}<button class="btn hueco" type="button" id="fichaSig">Siguiente del equipo</button></div>
    </div>`;
  $('#fichaSig').onclick = () => {
    const sig = EQUIPO[(EQUIPO.indexOf(m) + 1) % EQUIPO.length];
    ficha.querySelectorAll('video').forEach(v => v.pause());
    fichaOrigen = botonMiembro(sig);
    pintarFicha(sig); ficha.scrollTop = 0; $('#fichaSig').focus();
  };
  dosLineas($('#fichaNombre'));
  if (HABLA[m.id]) montaHabla(m);
}
/* Saludo hablado (vídeo con labios sincronizados, hecho con Runway). Arranca mudo con subtítulo;
   «Escuchar» lo reinicia con voz. Con movimiento reducido no arranca solo. */
const HABLA = {
  sofia: { video: 'medios/equipo/sofia-habla.mp4', texto: 'Hola, soy Sofía, la agente de inteligencia artificial de Forzinova. Muy pronto te atenderé aquí, a cualquier hora, y te pondré en contacto con el equipo.' },
  marco: { video: 'medios/equipo/marco-habla.mp4', texto: 'Hola, soy Marco, el agente comercial de inteligencia artificial de Forzinova. Muy pronto te ayudaré a encontrar la solución que tu proyecto necesita.' },
  clara: { video: 'medios/equipo/clara-habla.mp4', texto: 'Hola, soy Clara, la agente administrativa de inteligencia artificial de Forzinova. Muy pronto me ocuparé de presupuestos, facturas y citas, para que todo esté en orden.' },
  leo: { video: 'medios/equipo/leo-habla.mp4', texto: '¡Hola! Soy Leo, el agente creativo de inteligencia artificial de Forzinova. Muy pronto convertiré tus ideas en imágenes, vídeos y campañas.' },
  daniel: { video: 'medios/equipo/daniel-habla.mp4', texto: 'Hola, soy Daniel, el agente de soporte técnico de inteligencia artificial de Forzinova. Muy pronto resolveré tus dudas y avisaré al equipo cuando haga falta.' },
  vera: { video: 'medios/equipo/vera-habla.mp4', texto: 'Hola, soy Vera, la agente de operaciones y seguridad de inteligencia artificial de Forzinova. Muy pronto vigilaré nuestros sistemas para que todo funcione seguro.' },
};
const retratoHabla = (m) => `<div class="habla" id="habla">
    <span class="eq-hex ia" aria-hidden="true"><video src="${HABLA[m.id].video}" poster="medios/equipo/${m.id}-640.jpg" muted playsinline preload="metadata"></video></span>
    <p class="habla-sub" id="hablaSub">${HABLA[m.id].texto}</p>
    <button class="habla-btn" type="button" id="hablaBtn"><span class="habla-ondas" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>Escuchar a ${m.nombre}</span></button>
  </div>`;
function montaHabla(m) {
  const caja = $('#habla'), v = caja.querySelector('video'), b = $('#hablaBtn');
  const pinta = () => { caja.classList.toggle('sonando', !v.paused && !v.muted); b.lastElementChild.textContent = !v.paused && !v.muted ? 'Silenciar' : `Escuchar a ${m.nombre}`; };
  b.onclick = () => {
    if (!v.paused && !v.muted) { v.muted = true; }
    else { v.muted = false; v.currentTime = 0; v.play().catch(() => {}); }
    pinta();
  };
  v.onplay = v.onpause = v.onvolumechange = pinta;
  v.onended = () => { v.muted = true; pinta(); };
  if (!reducido) v.play().catch(() => {});
}
ficha.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.stopPropagation(); cerrarFicha(); return; }
  if (e.key !== 'Tab') return;
  const f = [...ficha.querySelectorAll('a[href], button')].filter(x => x.offsetParent !== null);
  const pri = f[0], ult = f[f.length - 1];
  if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
  else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
});

/* ---------- Capacidades: franjas ---------- */
$('#franjas').innerHTML = CLAVES_CAP.map((k, i) => `<li class="franja" style="--k:${i}"><div class="franja-in"><h3><span class="cap-hex" aria-hidden="true"><span class="brillo"></span>0${i + 1}</span>${CAPACIDADES[k].nombre}</h3><p>${CAPACIDADES[k].frase}</p>
  <div class="usan"><span class="sr">Proyectos que la usan:</span>${PROYECTOS.filter(p => p.caps.includes(k)).map(p => `<button type="button" data-p="${p.id}" style="--c:${p.color}" aria-label="Abrir el proyecto ${p.nombre}">${p.nombre}</button>`).join('')}</div></div></li>`).join('');
$('#franjas').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-p]'); if (!b) return;
  abrirFicha(PROYECTOS.find(p => p.id === b.dataset.p), b);
});

/* ---------- Intro: un panal que se ensambla, se divide y gira, con un ritmo por escena ---------- */
const introPanal = (() => {
  const cv = $('#introPanal'), c = cv.getContext('2d');
  const R = 6, red = [];
  for (let q = -R; q <= R; q++) for (let r = Math.max(-R, -q - R); r <= Math.min(R, -q + R); r++)
    red.push({ x: Math.sqrt(3) * (q + r / 2), y: 1.5 * r, anillo: Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)), fase: Math.random() * 6.28 });
  red.sort((a, b) => a.anillo - b.anillo || Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x));
  const RITMOS = {
    logo:  { tilt: 0,    vel: .18, escala: .23, vis: 1,   div: 0, alfa: .38, onda: 0 },
    idea:  { tilt: .5,   vel: .32, escala: .17, vis: 2.4, div: 1, alfa: .5,  onda: .12 },
    reel:  { tilt: 1.1,  vel: 1.15, escala: .12, vis: 6.5, div: 0, alfa: .4,  onda: .55 },
    caps:  { tilt: .62,  vel: -.22, escala: .2,  vis: 1,   div: 0, alfa: .5,  onda: .1 },
    final: { tilt: .98,  vel: .1,  escala: .13, vis: 6.5, div: 0, alfa: .32, onda: .32 },
  };
  const P = { tilt: 0, vel: 0, escala: .3, vis: -.2, div: 0, alfa: 0, onda: 0 };
  let O = RITMOS.logo, escena = 'logo', tEscena = 0, giro = 0, t = 0, antes = 0, vivo = false, enMarcha = false;
  function cuadro(ahora) {
    const dt = Math.min(.05, (ahora - antes) / 1000 || 0); antes = ahora; t += dt;
    const k = 1 - Math.exp(-dt * 2.4);
    for (const n in P) P[n] += (O[n] - P[n]) * k;
    giro += P.vel * dt;
    pintar(ahora);
    if (vivo) requestAnimationFrame(cuadro); else enMarcha = false;
  }
  function pintar(ahora) {
    const d = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
    const base = Math.max(Math.min(w, h), 560), s = base * P.escala, F = base * 1.5;
    const cg = Math.cos(giro), sg = Math.sin(giro), ct = Math.cos(P.tilt), st = Math.sin(P.tilt);
    const proy = (x, y, z) => { const X = x * cg - y * sg, Y = x * sg + y * cg, y2 = Y * ct - z * st, z2 = Y * st + z * ct, f = F / (F + z2 * s); return [w / 2 + X * s * f, h / 2 + y2 * s * f, f]; };
    const hex = (cx, cy, cz, rad, rot) => {
      let f = 1; c.beginPath();
      for (let i = 0; i < 6; i++) { const a = rot + Math.PI / 6 + i * Math.PI / 3, q = proy(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, cz); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); f = q[2]; }
      c.closePath(); return f;
    };
    const enCaps = escena === 'caps' ? (ahora - tEscena) / 260 : -1;
    red.forEach((n, i) => {
      const a = Math.max(0, Math.min(1, P.vis - n.anillo + 1)); if (a <= 0) return;
      const m = 1 + (1 - a) * 1.4, z = Math.sin(t * 1.5 - n.anillo * .9 + n.fase * .15) * P.onda, rot = (1 - a) * 1.2;
      const cx = n.x * m, cy = n.y * m;
      const lleno = (enCaps >= 0 && i < 7 && enCaps > i) ? .2 : (escena === 'final' && n.anillo === 0) ? .16 + Math.sin(t * 2) * .06 : 0;
      const rad = .93 * Math.sqrt(a) * (1 - P.div * .62);
      const f = hex(cx, cy, z, rad, rot);
      c.globalAlpha = Math.min(1, a * P.alfa * Math.min(1.4, f));
      c.lineWidth = Math.max(.6, 1.6 * f);
      c.strokeStyle = (i % 3 === 0) ? '#e8c44a' : '#c9a227';
      if (lleno) { c.fillStyle = `rgba(232,196,74,${lleno})`; c.fill(); }
      c.stroke();
      if (P.div > .03) {
        c.globalAlpha *= P.div;
        for (let j = 0; j < 6; j++) { const b = j * Math.PI / 3 + rot; hex(cx + Math.cos(b) * .62 * P.div, cy + Math.sin(b) * .62 * P.div, z + Math.sin(t * 2 + j) * .08, .33, rot); c.stroke(); }
      }
    });
    c.globalAlpha = 1;
  }
  return {
    escena(id) {
      escena = id; O = RITMOS[id] || RITMOS.final; tEscena = performance.now(); vivo = true;
      if (id === 'logo') Object.assign(P, { tilt: 0, vel: 0, escala: .3, vis: -.2, div: 0, alfa: 0, onda: 0 });
      if (reducido) { Object.assign(P, O); pintar(tEscena); vivo = false; return; }
      if (!enMarcha) { enMarcha = true; antes = performance.now(); requestAnimationFrame(cuadro); }
    },
    parar() { vivo = false; },
  };
})();

/* ---------- Arranque ---------- */
trazar(); actualizar(); alDesplazar(); ajustarTitulares();
let tRes; addEventListener('resize', () => { clearTimeout(tRes); tRes = setTimeout(() => { trazar(); alDesplazar(); ajustarTitulares(); if (fichaActual && !ficha.hidden) dosLineas($('#fichaNombre')); }, 120); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { ajustarTitulares(); trazar(); });
/* ---------- Cristal del método: la tarjeta se inclina y el brillo sigue al puntero ---------- */
if (!reducido && matchMedia('(hover: hover)').matches) document.querySelectorAll('.salto').forEach(t => {
  t.addEventListener('pointermove', (e) => { const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    t.style.setProperty('--rx', ((x - .5) * 10).toFixed(2) + 'deg'); t.style.setProperty('--ry', ((.5 - y) * 8).toFixed(2) + 'deg');
    t.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); t.style.setProperty('--gy', (y * 100).toFixed(1) + '%'); });
  t.addEventListener('pointerleave', () => { ['--rx', '--ry'].forEach(v => t.style.setProperty(v, '0deg')); });
});
/* ---------- Halo de luz sobre FORZINOVA al pasar el cursor ---------- */
const rotulo = document.querySelector('.pie .grande');
if (rotulo && !reducido && matchMedia('(hover: hover)').matches) {
  rotulo.addEventListener('pointerenter', () => rotulo.classList.add('halo'));
  rotulo.addEventListener('pointermove', (e) => { const r = rotulo.getBoundingClientRect();
    rotulo.style.setProperty('--hx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    rotulo.style.setProperty('--hy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); });
  rotulo.addEventListener('pointerleave', () => { rotulo.classList.remove('halo'); rotulo.style.setProperty('--hx', '130%'); });
}
/* ---------- Cristal de capacidades: aparición, reflejo y brillo que sigue al puntero ---------- */
const franjasIO = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); franjasIO.unobserve(e.target); } }), { threshold: .25 });
document.querySelectorAll('.franja').forEach(f => franjasIO.observe(f));
if (!reducido && matchMedia('(hover: hover)').matches) document.querySelectorAll('.franja-in').forEach(t => {
  t.addEventListener('pointermove', (e) => { const r = t.getBoundingClientRect();
    t.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); t.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); });
});
/* ---------- Ficha en cristal: la pantalla del producto se inclina y el brillo sigue al puntero ---------- */
if (!reducido && matchMedia('(hover: hover)').matches) {
  ficha.addEventListener('pointermove', (e) => { const f = ficha.querySelector('.ficha-frag'); if (!f) return;
    const zona = ficha.querySelector('.ficha-ui').getBoundingClientRect(); if (e.clientX < zona.left || e.clientX > zona.right || e.clientY < zona.top || e.clientY > zona.bottom) { f.style.setProperty('--fx', '0deg'); f.style.setProperty('--fy', '0deg'); return; }
    const r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    f.style.setProperty('--fx', ((x - .5) * 14).toFixed(2) + 'deg'); f.style.setProperty('--fy', ((.5 - y) * 10).toFixed(2) + 'deg');
    f.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); f.style.setProperty('--gy', (y * 100).toFixed(1) + '%'); });
}
entradas();

/* El vídeo de la portada solo se descarga y reproduce cuando se ve: tras la intro, y nunca en tema claro ni con movimiento reducido (está oculto) */
function videoPortada() {
  const v = document.querySelector('.colmena > .fondo-vid'); if (!v) return;
  if (v.getClientRects().length) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause();
}
const opcionesIntro = { clave: 'fz-c', onEscena: (id) => { introPanal.escena(id); window.introSonido && introSonido.escena(id); }, onFin: () => { introPanal.parar(); window.introSonido && introSonido.parar(); videoPortada(); } };
introSiToca(opcionesIntro);
/* «Ver intro» (cabecera) y «Ver la intro otra vez» (pie) comparten esta función; si la intro ya se muestra, no hace nada */
function repetirIntro(e) {
  e.preventDefault();
  const intro = document.getElementById('intro');
  if (!intro || !intro.hidden) return;
  sessionStorage.removeItem('fz-c'); montarIntro(opcionesIntro);
}
$('#verIntro').onclick = repetirIntro;
$('#verIntroCab').onclick = repetirIntro;
