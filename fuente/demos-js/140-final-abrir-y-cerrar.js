  };

  /* Proyectos que enseñan su web real, en directo, en lugar de una demo con datos ficticios */
  const WEBS = {
    shercoit: { url: 'https://shercoit.com/inicio/', dominio: 'shercoit.com/inicio/', miniatura: 'medios/webs/shercoit.jpg' },
    scan2tips: { url: 'https://www.scan2tips.com/', dominio: 'scan2tips.com', miniatura: 'medios/webs/scan2tips.jpg' },
  };

  /* La demo se abre superpuesta a la ficha, en su propia capa, desde el botón «Ver app». */
  let capa = null, origenCapa = null, apagados = [], turno = 0;
  /* Pantalla inicial de una demo dentro del iPhone, como HTML estático (la usa el carrusel de la intro) */
  window.pantallaDemo = function (id) {
    const d = DEMOS[id]; if (!d) return '';
    const caja = document.createElement('div');
    caja.innerHTML = `<div class="demo-marco demo-escaparate" aria-hidden="true"><div class="demo"><div class="ios"><div class="ios-pantalla"><div class="ios-estado"><span>9:41</span><i class="ios-isla"></i><span class="ios-iconos"><b></b><b></b><b></b><b></b></span></div><div class="ios-app"></div><i class="ios-home"></i></div></div></div></div>`;
    try { d.pintar(caja.querySelector('.ios-app'), { pista() {}, hecho() {}, vivo: () => false }); d.escaparate && d.escaparate(caja.querySelector('.ios-app')); } catch (e) { return ''; }
    caja.querySelectorAll('button, input, a').forEach(b => b.setAttribute('tabindex', '-1'));
    return caja.innerHTML;
  };
  /* Miniatura de una web real en su marco de navegador (carrusel de la intro) */
  window.miniaturaWeb = function (id) {
    const w = WEBS[id]; if (!w || !w.miniatura) return '';
    return `<div class="web-mini" aria-hidden="true"><div class="demo-nav"><i></i><i></i><i></i><span>${w.dominio}</span></div><img src="${w.miniatura}" alt="" width="960" height="600" decoding="async"></div>`;
  };
  window.hayDemo = (id) => Object.prototype.hasOwnProperty.call(DEMOS, id) || Object.prototype.hasOwnProperty.call(WEBS, id);
  window.cerrarDemo = function (sinFoco) {
    if (!capa) return;
    turno++; capa.remove(); capa = null;
    apagados.forEach(e => { e.inert = false; }); apagados = [];
    if (!sinFoco && origenCapa && origenCapa.isConnected) origenCapa.focus({ preventScroll: true });
    origenCapa = null;
  };
  window.abrirDemo = function (p, origen) {
    const d = DEMOS[p.id], web = WEBS[p.id], ficha = document.getElementById('ficha'); if ((!d && !web) || !ficha) return;
    window.cerrarDemo(true);
    origenCapa = origen || null;
    const cta = ficha.querySelector('.ficha-acciones a.btn');
    capa = document.createElement('div'); capa.className = 'demo-capa';
    capa.setAttribute('role', 'dialog'); capa.setAttribute('aria-modal', 'true'); capa.setAttribute('aria-label', web ? `Web de ${p.nombre}, en directo` : `Demo de ${p.nombre}, con datos ficticios`);
    if (web) capa.innerHTML = `<div class="demo-velo" data-cierra></div><div class="demo-marco ancho"><div class="demo">
      <div class="demo-cab"><span class="demo-tag"><i aria-hidden="true"></i>Web real · en directo</span><span class="demo-botones"><a class="demo-reiniciar" href="${web.url}" target="_blank" rel="noopener">Abrir en pestaña nueva</a><button type="button" class="demo-reiniciar" data-cierra>Cerrar</button></span></div>
      <div class="ui demo-web"><div class="demo-nav"><i></i><i></i><i></i><span>${web.dominio}</span></div>
        <div class="demo-marco-web"><p class="demo-cargando">Cargando ${web.dominio}…</p><iframe src="${web.url}" title="Web de ${p.nombre}" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe></div></div>
      <p class="demo-pista">Es la web de ${p.nombre} tal como la ven sus usuarios. Puedes navegar por ella.</p>
      <a class="btn demo-cta">Quiero algo así</a></div></div>`;
    else capa.innerHTML = `<div class="demo-velo" data-cierra></div><div class="demo-marco"><div class="demo">
      <div class="demo-cab"><span class="demo-tag"><i aria-hidden="true"></i>Demo · datos ficticios</span><span class="demo-botones"><button type="button" class="demo-reiniciar" data-reinicia>Reiniciar</button><button type="button" class="demo-reiniciar" data-cierra>Cerrar</button></span></div>
      <div class="demo-cuerpo"></div><p class="demo-pista" aria-live="polite"></p>
      <a class="btn demo-cta" hidden>Quiero algo así</a></div></div>`;
    const enlace = capa.querySelector('.demo-cta'); if (cta) enlace.href = cta.href;
    apagados = [...ficha.children].filter(e => !e.inert); apagados.forEach(e => { e.inert = true; });
    ficha.appendChild(capa);
    if (web) { const m = capa.querySelector('iframe'); m.addEventListener('load', () => { capa.querySelector('.demo-cargando').hidden = true; m.classList.add('lista'); }); if (!cta) enlace.hidden = true; }
    const cuerpo = capa.querySelector('.demo-cuerpo'), pista = capa.querySelector('.demo-pista');
    function arrancar() {
      if (web) return;
      const mio = ++turno;
      enlace.hidden = true; pista.textContent = d.pista;
      cuerpo.innerHTML = `<div class="ios"><div class="ios-pantalla"><div class="ios-estado"><span>9:41</span><i class="ios-isla"></i><span class="ios-iconos" aria-hidden="true"><b></b><b></b><b></b><b></b></span></div><div class="ios-app"></div><i class="ios-home" aria-hidden="true"></i></div></div>`;
      d.pintar(cuerpo.querySelector('.ios-app'), {
        pista: (t) => { if (mio === turno) pista.textContent = t; },
        hecho: () => { if (mio === turno && cta) enlace.hidden = false; },
        vivo: () => mio === turno && cuerpo.isConnected,
      });
    }
    capa.addEventListener('click', (e) => {
      if (e.target.closest('[data-cierra]')) window.cerrarDemo();
      else if (e.target.closest('[data-reinicia]')) arrancar();
    });
    capa.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      e.stopPropagation();
      const f = [...capa.querySelectorAll('a[href], button, input, iframe')].filter(x => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    arrancar();
    capa.querySelector('[data-cierra].demo-reiniciar').focus({ preventScroll: true });
  };
  // Escape cierra primero la demo y deja la ficha abierta
  document.addEventListener('keydown', (e) => { if (capa && e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); window.cerrarDemo(); } }, true);
})();
