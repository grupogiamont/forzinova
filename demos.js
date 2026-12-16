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
    /* ---------- Scan2Tips: el cliente deja propina y al empleado le llega el aviso ---------- */
    scan2tips: {
      pista: 'Elige la propina y pulsa pagar.',
      pintar(c, x) {
        let imp = 2, otra = 3;
        c.innerHTML = `<div class="ui ui-movil d-s2t">
          <div class="movil-top">Bar La Ribera · Lucía</div>
          <div class="d-paso">
            <p class="movil-t">¿Cuánta propina?</p>
            <div class="propinas" role="group" aria-label="Importe de la propina">
              <button type="button" data-v="1" aria-pressed="false">1 €</button><button type="button" data-v="2" class="sel" aria-pressed="true">2 €</button><button type="button" data-v="5" aria-pressed="false">5 €</button><button type="button" data-v="otra" aria-pressed="false">Otra</button>
            </div>
            <div class="d-otra" hidden><button type="button" data-d="-0.5" aria-label="Quitar 50 céntimos">−</button><output aria-live="polite">3,00 €</output><button type="button" data-d="0.5" aria-label="Añadir 50 céntimos">+</button></div>
            <button type="button" class="movil-btn d-pagar">Pagar 2,00 € con Apple Pay</button>
            <p class="movil-nota">Lucía la recibe al momento</p>
          </div>
        </div>
        <div class="d-aviso" hidden><b>Móvil de Lucía · ahora</b><span class="d-aviso-t"></span><em>Panel del equipo · hoy: <span class="d-n">14</span> propinas · <span class="d-tot">31,50 €</span></em></div>`;
        const pagar = c.querySelector('.d-pagar'), panelOtra = c.querySelector('.d-otra'), salida = panelOtra.querySelector('output');
        const pinta = () => { pagar.textContent = `Pagar ${euros(imp)} con Apple Pay`; salida.textContent = euros(otra); };
        c.querySelector('.propinas').addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) return;
          c.querySelectorAll('.propinas button').forEach(o => { o.classList.toggle('sel', o === b); o.setAttribute('aria-pressed', String(o === b)); });
          const esOtra = b.dataset.v === 'otra';
          panelOtra.hidden = !esOtra; imp = esOtra ? otra : Number(b.dataset.v); pinta();
        });
        panelOtra.addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) return;
          otra = Math.min(50, Math.max(0.5, otra + Number(b.dataset.d))); imp = otra; pinta();
        });
        pagar.addEventListener('click', async () => {
          pagar.disabled = true; pagar.classList.add('d-cargando'); pagar.textContent = 'Procesando…';
          await espera(1000); if (!x.vivo()) return;
          c.querySelector('.d-paso').innerHTML = `<div class="d-ok" aria-hidden="true"></div><p class="movil-t">¡Gracias!</p><p class="d-linea" role="status">Has dejado <b>${euros(imp)}</b> a Lucía.</p><p class="movil-nota">Pago completado · sin registrarte</p>`;
          await espera(500); if (!x.vivo()) return;
          const aviso = c.querySelector('.d-aviso');
          aviso.querySelector('.d-aviso-t').textContent = `Has recibido ${euros(imp)} de propina · Mesa 4`;
          aviso.querySelector('.d-n').textContent = '15';
          aviso.querySelector('.d-tot').textContent = euros(31.5 + imp);
          aviso.hidden = false;
          x.pista('Así lo ve el cliente… y así le llega a Lucía.'); x.hecho();
        });
      },
    },

    /* ---------- GM Bar: el plano del local en directo ---------- */
    gmbar: {
      pista: 'Toca una mesa: libre, ocupada o la que está pidiendo.',
      pintar(c, x) {
        const PEDIDOS = [['3 mojitos', 27], ['2 gin-tonics y 1 agua', 25], ['1 botella de ron y 4 refrescos', 90], ['2 cervezas y nachos', 16], ['1 botella de cava', 45]];
        const mesas = Array.from({ length: 18 }, (_, i) => ({ n: i + 1, e: [2, 5, 6, 9, 13, 16].includes(i) ? 'ocupada' : 'libre', ped: null }));
        mesas[11].e = 'pide'; mesas[11].ped = PEDIDOS[0];
        let aforo = 312, caja = 8940, cashless = 71, sel = mesas[11];
        const NOMBRE = { libre: 'libre', ocupada: 'ocupada', pide: 'pidiendo' };
        c.innerHTML = `<div class="ui ui-gmbar d-bar">
          <div class="ui-barra"><b>GM Bar</b><span>Sábado · 01:24 · aforo <span class="d-aforo">312</span> / 400</span></div>
          <div class="plano" role="group" aria-label="Plano de mesas">${mesas.map(m => `<button type="button" data-n="${m.n}"></button>`).join('')}<em class="barra-plano">Barra</em></div>
          <div class="d-ticket" aria-live="polite"></div>
          <div class="ui-fila"><span>Caja</span><b class="d-caja">8.940 €</b><span>Cashless</span><b class="d-cash">71 %</b><span>Pendientes</span><b class="d-pend">1</b></div>
        </div>`;
        const ticket = c.querySelector('.d-ticket'), botones = [...c.querySelectorAll('.plano button')];
        function pinta() {
          mesas.forEach((m, i) => { const b = botones[i]; b.className = m.e === 'libre' ? '' : m.e; b.textContent = m.n; b.setAttribute('aria-label', `Mesa ${m.n}, ${NOMBRE[m.e]}`); b.classList.toggle('d-sel', m === sel && m.e === 'pide'); });
          c.querySelector('.d-aforo').textContent = aforo;
          c.querySelector('.d-cash').textContent = cashless + ' %';
          c.querySelector('.d-pend').textContent = mesas.filter(m => m.e === 'pide').length;
        }
        function pintaTicket() {
          if (sel && sel.e === 'pide') {
            ticket.innerHTML = `<p><b>Mesa ${sel.n}</b> pide ${sel.ped[0]}</p><button type="button" class="d-cobrar">Cobrar ${sel.ped[1]} € con pulsera</button>`;
          } else if (!ticket.querySelector('.d-hecho')) ticket.innerHTML = '<p class="d-tenue">Sin pedidos pendientes. Toca una mesa ocupada para que pida.</p>';
        }
        c.querySelector('.plano').addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) return;
          const m = mesas[Number(b.dataset.n) - 1];
          if (m.e === 'libre') {
            if (aforo + 4 > 400) { ticket.innerHTML = '<p class="d-tenue">Aforo completo: no entra nadie más.</p>'; return; }
            m.e = 'ocupada'; aforo += 4;
            ticket.innerHTML = `<p class="d-hecho"><b>Mesa ${m.n}</b>: entra un grupo de 4. Aforo ${aforo} / 400.</p>`;
          } else if (m.e === 'ocupada') {
            m.e = 'pide'; m.ped = azar(PEDIDOS); sel = m; ticket.innerHTML = ''; pintaTicket();
          } else { sel = m; ticket.innerHTML = ''; pintaTicket(); }
          pinta();
        });
        ticket.addEventListener('click', (e) => {
          if (!e.target.closest('.d-cobrar') || !sel) return;
          const [que, importe] = sel.ped, n = sel.n;
          sel.e = 'ocupada'; sel.ped = null;
          contar(c.querySelector('.d-caja'), caja, caja + importe, v => miles(v) + ' €'); caja += importe;
          cashless = Math.min(79, cashless + 1);
          ticket.innerHTML = `<p class="d-hecho"><b>Mesa ${n}</b>: ${que}, cobrado. +${importe} € en caja.</p>`;
          sel = mesas.find(m => m.e === 'pide') || null;
          pinta(); x.pista('El plano, la caja y el aforo se mueven a la vez. Sigue tocando mesas.'); x.hecho();
        });
        pinta(); pintaTicket();
      },
    },

    /* ---------- GM IT: la IA clasifica la incidencia y propone la solución ---------- */
    gmit: {
      pista: 'Escribe una incidencia o elige un ejemplo.',
      pintar(c, x) {
        const CATS = [
          ['Accesos', /contrase|clave|acceso|usuario|permiso|carpeta|bloquead|login|sesi[oó]n/, '1 h 00', 'enviar el enlace de restablecimiento y verificar la identidad con doble factor (art. 23).'],
          ['Red', /wifi|wi-fi|vpn|internet|\bred\b|conexi|lent[oa]/, '4 h 00', 'reiniciar el punto de acceso de la zona y revisar la saturación del canal (art. 87).'],
          ['Hardware', /impresora|port[aá]til|pantalla|rat[oó]n|teclado|enciende|t[oó]ner|monitor|ordenador|\bpc\b|bater/, '2 h 00', 'comprobar el cargador y forzar el reinicio; si no responde, entregar un equipo de sustitución (art. 140).'],
          ['Correo', /correo|email|e-mail|outlook|\bmail|buz[oó]n|rebota/, '4 h 00', 'revisar la cuota del buzón y las reglas antispam del dominio (art. 61).'],
        ];
        const OTRA = ['Software', null, '8 h 00', 'pedir una captura del error y buscar casos parecidos en la base de conocimiento.'];
        const FILAS = [[4812, 'VPN no conecta en portátil', 'Red · 92 %', '1 h 40'], [4811, 'Alta de usuario en ERP', 'Accesos · 97 %', '3 h 05'], [4809, 'Impresora planta 2 sin tóner', 'Hardware · 88 %', '0 h 12'], [4807, 'Correo rebota a cliente', 'Correo · 81 %', '5 h 30']];
        const EJEMPLOS = ['El wifi de la sala 3 va lento', 'Olvidé mi contraseña del ERP', 'El portátil no enciende'];
        let num = 4812, ocupado = false;
        c.innerHTML = `<div class="ui ui-gmit d-it">
          <div class="ui-barra"><b>GM IT</b><span>Incidencias · hoy</span></div>
          <form class="d-nueva"><input type="text" maxlength="60" placeholder="Describe una incidencia…" aria-label="Describe una incidencia" autocomplete="off"><button type="submit">Enviar</button></form>
          <div class="d-chips">${EJEMPLOS.map(t => `<button type="button">${t}</button>`).join('')}</div>
          <table><thead><tr><th>N.º</th><th>Asunto</th><th>IA</th><th>SLA</th></tr></thead><tbody>${FILAS.map(f => `<tr><td>${f[0]}</td><td>${f[1]}</td><td class="ok">${f[2]}</td><td>${f[3]}</td></tr>`).join('')}</tbody></table>
          <p class="ui-ia" aria-live="polite">Sugerencia IA para 4812: reinstalar el perfil VPN desde la base de conocimiento (art. 112).</p>
        </div>`;
        const campo = c.querySelector('input'), cuerpo = c.querySelector('tbody'), ia = c.querySelector('.ui-ia');
        async function alta(texto) {
          texto = texto.trim().slice(0, 60);
          if (!texto) { campo.focus(); return; }
          if (ocupado) return;
          ocupado = true; num++;
          const fila = document.createElement('tr'); fila.className = 'd-fila-nueva';
          const celdas = [String(num), texto, 'Clasificando…', '—'].map(v => { const td = document.createElement('td'); td.textContent = v; return td; });
          celdas[2].className = 'd-pensando'; fila.append(...celdas);
          cuerpo.prepend(fila); if (cuerpo.rows.length > 5) cuerpo.deleteRow(-1);
          campo.value = ''; ia.textContent = `La IA está leyendo la incidencia ${num}…`;
          await espera(1100); if (!x.vivo()) return;
          const t = texto.toLowerCase(), cat = CATS.find(k => k[1].test(t)) || OTRA;
          const conf = cat === OTRA ? 64 + texto.length % 7 : 86 + texto.length % 11;
          celdas[2].className = 'ok'; celdas[2].textContent = `${cat[0]} · ${conf} %`; celdas[3].textContent = cat[2];
          ia.textContent = `Sugerencia IA para ${num}: ${cat[3]}`;
          ocupado = false;
          x.pista('Clasificada, con plazo y con solución propuesta. Prueba con otra.'); x.hecho();
        }
        c.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); alta(campo.value); });
        c.querySelector('.d-chips').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) alta(b.textContent); });
      },
    },
  };

  /* Proyectos que enseñan su web real, en directo, en lugar de una demo con datos ficticios */
  const WEBS = { shercoit: { url: 'https://shercoit.com/inicio/', dominio: 'shercoit.com/inicio/' } };

  /* La demo se abre superpuesta a la ficha, en su propia capa, desde el botón «Ver app». */
  let capa = null, origenCapa = null, apagados = [], turno = 0;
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
      d.pintar(cuerpo, {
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
