/* Sonido de la intro (efectos generados con Runway).
   Muda por defecto: los navegadores no dejan sonar una página sin un toque.
   El botón «Activar sonido» desbloquea el audio; desde ahí cada escena dispara su efecto
   y un fondo ambiental en bucle suena por debajo. */
(() => {
  const RUTA = 'medios/sonido/';
  const ARCH = { ensamblaje: 'ensamblaje.mp3', idea: 'idea.mp3', proyecto: 'proyecto.mp3', final: 'final.mp3', fondo: 'fondo.mp3' };
  // ganancias igualadas a oído por pico: los efectos salen de Runway con niveles muy distintos
  const VOL = { ensamblaje: .75, idea: 2, proyecto: 4, capacidad: 2.4, final: .75, fondo: .28 };
  // la capacidad reutiliza el tic de proyecto, más agudo
  const FUENTE = { capacidad: ['proyecto', 1.5] };
  const REEL_MS = 9000, REEL_N = 6, CAPS_PASO = 260;

  let ctx = null, maestro = null, buf = {}, cargando = null, activo = false;
  let timers = [], fondo = null, fondoGan = null, escenaActual = null, boton = null;

  const limpia = () => { timers.forEach(clearTimeout); timers = []; };
  const luego = (ms, f) => timers.push(setTimeout(f, ms));

  function carga() {
    if (cargando) return cargando;
    cargando = Promise.all(Object.entries(ARCH).map(([k, f]) =>
      fetch(RUTA + f).then(r => r.arrayBuffer())
        .then(a => new Promise((ok, mal) => ctx.decodeAudioData(a, ok, mal)))
        .then(b => { buf[k] = b; })
        .catch(() => { /* si un efecto no carga, la intro sigue sin él */ })));
    return cargando;
  }

  function suena(k) {
    const [b, ritmo] = FUENTE[k] || [k, 1];
    if (!activo || !buf[b]) return;
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = buf[b]; s.playbackRate.value = ritmo; g.gain.value = VOL[k];
    s.connect(g).connect(maestro); s.start();
  }

  function arrancaFondo() {
    if (!activo || fondo || !buf.fondo) return;
    fondo = ctx.createBufferSource(); fondoGan = ctx.createGain();
    fondo.buffer = buf.fondo; fondo.loop = true;
    const t = ctx.currentTime;
    fondoGan.gain.setValueAtTime(0, t); fondoGan.gain.linearRampToValueAtTime(VOL.fondo, t + 1.5);
    fondo.connect(fondoGan).connect(maestro); fondo.start();
  }

  function paraFondo(seg = 1.2) {
    if (!fondo) return;
    const f = fondo, g = fondoGan, t = ctx.currentTime;
    g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + seg);
    f.stop(t + seg + .05); fondo = fondoGan = null;
  }

  function escena(id) {
    escenaActual = id;
    limpia();
    if (!activo) return;
    if (id === 'logo') suena('ensamblaje');
    else if (id === 'idea') suena('idea');
    else if (id === 'reel') for (let i = 0; i < REEL_N; i++) luego(i * (REEL_MS / REEL_N) + 120, () => suena('proyecto'));
    else if (id === 'caps') { const n = document.querySelectorAll('#intro .in-caps span').length || 7; for (let i = 0; i < n; i++) luego(i * CAPS_PASO + 150, () => suena('capacidad')); }
    else if (id === 'final') { suena('final'); luego(2600, () => paraFondo(2.5)); }
  }

  function pintaBoton() {
    if (!boton) return;
    boton.setAttribute('aria-pressed', activo ? 'true' : 'false');
    boton.querySelector('span').textContent = activo ? 'Silenciar' : 'Activar sonido';
  }

  async function alterna() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { boton.hidden = true; return; }
      ctx = new AC(); maestro = ctx.createGain(); maestro.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') await ctx.resume();
    activo = !activo; pintaBoton();
    if (!activo) { limpia(); paraFondo(.4); return; }
    await carga();
    if (!activo) return;
    if (escenaActual !== 'final') arrancaFondo();
    if (escenaActual === 'logo' || escenaActual === 'final') suena(escenaActual === 'logo' ? 'ensamblaje' : 'final');
  }

  function montaBoton() {
    const raiz = document.getElementById('intro');
    if (!raiz || raiz.querySelector('.in-sonido')) return;
    boton = document.createElement('button');
    boton.type = 'button'; boton.className = 'in-sonido';
    boton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path class="ondas" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span></span>';
    boton.onclick = alterna;
    raiz.appendChild(boton); pintaBoton();
  }

  window.introSonido = {
    escena(id) { montaBoton(); escena(id); if (activo && id !== 'final') arrancaFondo(); },
    parar() { limpia(); if (ctx) paraFondo(.9); escenaActual = null; }
  };
})();
