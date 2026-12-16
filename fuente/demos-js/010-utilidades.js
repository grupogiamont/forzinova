/* Mini demos de las fichas de proyecto: se abren superpuestas desde el botón «Ver app».
   Todo ocurre en el navegador con datos ficticios: nada se guarda ni se envía.
   Cada demo es { pista, pintar(cuerpo, x) }; x = { pista(texto), hecho(), vivo() }. */
(function () {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const espera = (ms) => new Promise(r => setTimeout(r, quieto ? 0 : ms));
  const euros = (n) => n.toFixed(2).replace('.', ',') + ' €';
  const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const azar = (lista) => lista[Math.floor(Math.random() * lista.length)];
  function contar(el, de, a, fmt) {
    if (quieto) { el.textContent = fmt(a); return; }
    const t0 = performance.now();
    (function paso(t) {
      const k = Math.min(1, (t - t0) / 600);
      el.textContent = fmt(Math.round(de + (a - de) * k));
      if (k < 1 && el.isConnected) requestAnimationFrame(paso);
    })(t0);
  }

  const DEMOS = {
