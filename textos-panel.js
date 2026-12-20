/* Textos editables desde el panel de Forzinova.
   Pide los textos guardados y los pone en los elementos con data-texto. Solo texto (textContent, nunca HTML).
   Cualquier fallo se ignora en silencio: la página se queda con los textos de index.html.
   Sin cookies, sin localStorage, sin librerías. */
(() => {
  'use strict';
  const URL_DB = 'https://apidev.forzinova.com/api/db';
  const RE_CLAVE = /^fz_[a-z0-9_]{1,60}$/;
  const EN_LINEA = /^(a|span|button|strong|em|b|i|label|small)$/i;

  const ponTexto = (el, valor) => {
    const lineas = valor.split(/\r\n|\r|\n/);
    const bloque = !EN_LINEA.test(el.tagName);
    if (lineas.length > 1 && !bloque) valor = lineas.join(' ');
    if (lineas.length === 1 || !bloque) {
      if (el.textContent !== valor) el.textContent = valor;
      return;
    }
    // Bloque con saltos de línea: texto y <br> creados con el DOM
    const actual = el.innerHTML; // solo para comparar; no se escribe
    const frag = document.createDocumentFragment();
    lineas.forEach((l, i) => { if (i) frag.appendChild(document.createElement('br')); frag.appendChild(document.createTextNode(l)); });
    const prueba = document.createElement('div'); prueba.appendChild(frag.cloneNode(true));
    if (prueba.innerHTML === actual) return;
    el.textContent = ''; el.appendChild(frag);
  };

  const aplica = (datos) => {
    const textos = datos && datos.settings && datos.settings.textos && datos.settings.textos.es;
    if (!textos || typeof textos !== 'object' || Array.isArray(textos)) return;
    document.querySelectorAll('[data-texto]').forEach((el) => {
      const clave = el.getAttribute('data-texto');
      if (!RE_CLAVE.test(clave) || !Object.prototype.hasOwnProperty.call(textos, clave)) return;
      const v = textos[clave];
      if (typeof v !== 'string' || !v.trim()) return;
      ponTexto(el, v.trim());
    });
  };

  try {
    fetch(URL_DB, { cache: 'no-store', signal: AbortSignal.timeout(4000) })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { try { aplica(d); } catch (e) { /* sin cambios */ } })
      .catch(() => {});
  } catch (e) { /* navegador sin AbortSignal.timeout: la página se queda como está */ }
})();
