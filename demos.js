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
    /* ---------- Forzinova Automation: un agente responde por el canal que esté encendido ---------- */
    agentes: {
      pista: 'Enciende o apaga canales y elige un mensaje de cliente.',
      pintar(c, x) {
        const CANALES = ['Instagram', 'WhatsApp', 'Facebook', 'TikTok'];
        const on = new Set(CANALES);
        const MENSAJES = [
          ['¿Tenéis hueco esta semana?', 'Sí: el jueves a las 17:00. ¿Te lo reservo?', 'Citas', 'reserva'],
          ['¿Cuánto cuesta el servicio?', 'Desde 49 € al mes, sin permanencia. ¿Te paso el catálogo?', 'Ventas', ''],
          ['Quiero hablar con una persona', 'Claro. Te paso con Marta, del equipo: responde en menos de 10 min.', 'Soporte', 'persona'],
        ];
        c.innerHTML = `<div class="ui ui-chat"><div class="ui-barra"><b>Fábrica de agentes</b><span class="d-activos">4 agentes activos</span></div>
          <div class="interruptores" role="group" aria-label="Canales">${CANALES.map(n => `<button type="button" class="on" aria-pressed="true">${n}</button>`).join('')}</div>
          <div class="d-chat" aria-live="polite"></div>
          <div class="d-chips">${MENSAJES.map((m, i) => `<button type="button" data-i="${i}">${m[0]}</button>`).join('')}</div>
          <p class="ui-ia d-pie">Elige un mensaje: el agente contesta por un canal encendido.</p></div>`;
        const chat = c.querySelector('.d-chat'), pie = c.querySelector('.d-pie');
        let ocupado = false;
        const burbuja = (t, yo, canal) => { const p = document.createElement('p'); p.className = 'burbuja' + (yo ? ' yo' : ''); if (canal) { const s = document.createElement('small'); s.textContent = canal; p.append(s); } p.append(document.createTextNode(t)); chat.append(p); while (chat.children.length > 4) chat.firstChild.remove(); return p; };
        c.querySelector('.interruptores').addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) return;
          on.has(b.textContent) ? on.delete(b.textContent) : on.add(b.textContent);
          b.classList.toggle('on'); b.setAttribute('aria-pressed', String(on.has(b.textContent)));
          c.querySelector('.d-activos').textContent = `${on.size} agente${on.size === 1 ? '' : 's'} activo${on.size === 1 ? '' : 's'}`;
        });
        c.querySelector('.d-chat').addEventListener('click', (e) => {
          if (!e.target.closest('.d-reservar')) return;
          e.target.closest('.d-reservar').remove();
          burbuja('Reservado: jueves 17:00. Te llega la confirmación por mensaje.', true);
          pie.textContent = 'Agente «Citas» · cita creada en la agenda · sin intervención humana';
        });
        c.querySelector('.d-chips').addEventListener('click', async (e) => {
          const b = e.target.closest('button'); if (!b || ocupado) return;
          if (!on.size) { pie.textContent = 'Todos los canales están apagados: enciende al menos uno.'; return; }
          ocupado = true;
          const [txt, resp, agente, tipo] = MENSAJES[Number(b.dataset.i)], canal = azar([...on]);
          burbuja(txt, false, canal);
          const escribiendo = burbuja('escribiendo…', true); escribiendo.classList.add('d-tenue');
          const t0 = performance.now(); await espera(900); if (!x.vivo()) return;
          escribiendo.remove();
          const r = burbuja(resp, true, `Agente «${agente}»`);
          if (tipo === 'reserva') { const k = document.createElement('button'); k.type = 'button'; k.className = 'd-accion d-reservar'; k.textContent = 'Sí, resérvalo'; r.after(k); }
          pie.textContent = tipo === 'persona' ? `Derivado a una persona del equipo · ${canal}` : `Agente «${agente}» · respondió en ${((performance.now() - t0) / 1000 + 2.6).toFixed(1)} s por ${canal}`;
          ocupado = false;
          x.pista('Cada canal tiene su agente y todos comparten la misma agenda.'); x.hecho();
        });
      },
    },

    /* ---------- Trismosim: carta natal a partir de una fecha ---------- */
    trismosim: {
      pista: 'Elige una fecha de nacimiento y calcula la carta.',
      pintar(c, x) {
        const SIG = ['Aries', 'Tauro', 'Géminis', 'Cáncer', 'Leo', 'Virgo', 'Libra', 'Escorpio', 'Sagitario', 'Capricornio', 'Acuario', 'Piscis'];
        const INI = [[3, 21], [4, 20], [5, 21], [6, 21], [7, 23], [8, 23], [9, 23], [10, 23], [11, 22], [12, 22], [1, 20], [2, 19]];
        const ELEM = { fuego: 'Energía para empezar cosas: este mes conviene lanzar, no esperar.', tierra: 'Buen momento para ordenar finanzas y rutinas.', aire: 'Conversaciones que abren puertas: di que sí a esa reunión.', agua: 'Intuición alta: escucha lo que sientes antes de decidir.' };
        const elemento = (i) => ['fuego', 'tierra', 'aire', 'agua'][i % 4];
        const solDe = (m, d) => { for (let i = 11; i >= 0; i--) { const [im, id] = INI[i]; if (m === im && d >= id) return i; } return (INI.findIndex(([im]) => im === m) + 11) % 12; };
        const rueda = (s, l, a) => {
          const p = (i, r) => { const ang = (i * 30 + 15 - 90) * Math.PI / 180; return [(100 + r * Math.cos(ang)).toFixed(1), (100 + r * Math.sin(ang)).toFixed(1)]; };
          const lin = Array.from({ length: 12 }, (_, i) => { const ang = i * Math.PI / 6 - Math.PI / 2; return `<line x1="${100 + 64 * Math.cos(ang)}" y1="${100 + 64 * Math.sin(ang)}" x2="${100 + 92 * Math.cos(ang)}" y2="${100 + 92 * Math.sin(ang)}" stroke="currentColor" stroke-width="1.5"/>`; }).join('');
          const [sx, sy] = p(s, 78), [lx, ly] = p(l, 78), [ax, ay] = p(a, 78);
          return `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" stroke-width="1.5"/>${lin}
            <polygon class="d-tri" points="${sx},${sy} ${lx},${ly} ${ax},${ay}" fill="rgba(255,158,207,.12)" stroke="#ff9ecf" stroke-width="2"/>
            <circle cx="${sx}" cy="${sy}" r="7" fill="#f6dc80"/><circle cx="${lx}" cy="${ly}" r="6" fill="#dfe7f3"/><circle cx="${ax}" cy="${ay}" r="6" fill="#ff9ecf"/></svg>`;
        };
        c.innerHTML = `<div class="ui ui-carta d-carta"><div class="ui-barra"><b>Trismosim</b><span>Astrología · carta natal</span></div><div class="d-rueda">${rueda(4, 11, 7)}</div>
          <div><b>Carta natal</b><form class="d-nueva d-fecha"><input type="date" value="1990-08-12" min="1930-01-01" max="2025-12-31" aria-label="Fecha de nacimiento"><button type="submit">Calcular</button></form>
          <p class="d-res">Sol en Leo · Luna en Piscis · Ascendente Escorpio</p><p class="d-lectura d-tenue">Elige tu fecha y pulsa calcular.</p>
          <button type="button" class="movil-btn d-consulta">Reservar consulta · 60 €</button></div></div>`;
        c.querySelector('form').addEventListener('submit', (e) => {
          e.preventDefault();
          const v = c.querySelector('input').value; if (!v) return;
          const [y, m, d] = v.split('-').map(Number), s = solDe(m, d), h = (y * 31 + m * 17 + d * 7) % 144;
          const l = h % 12, a = (h * 5 + 3) % 12;
          c.querySelector('.d-rueda').innerHTML = rueda(s, l, a);
          c.querySelector('.d-res').innerHTML = `Sol en <b>${SIG[s]}</b> · Luna en <b>${SIG[l]}</b> · Ascendente <b>${SIG[a]}</b>`;
          const lec = c.querySelector('.d-lectura'); lec.classList.remove('d-tenue'); lec.textContent = `${SIG[s]}, signo de ${elemento(s)}. ${ELEM[elemento(s)]}`;
          x.pista('Lectura de ejemplo: en la app real la carta la interpreta la astróloga.'); x.hecho();
        });
        c.querySelector('.d-consulta').addEventListener('click', (e) => { e.currentTarget.textContent = 'Reservada: martes 18:00 (ficticio)'; e.currentTarget.disabled = true; x.hecho(); });
      },
    },

    /* ---------- NovaLearn: lección con preguntas y tutor IA ---------- */
    novalearn: {
      pista: 'Responde a la pregunta de la lección.',
      pintar(c, x) {
        const LEC = ['Qué es un flujo', 'Disparadores y acciones', 'Conectar WhatsApp', 'Respuestas con IA', 'Proyecto final'];
        const PREG = [
          ['¿Qué activa un flujo de WhatsApp?', ['Cada mensaje entrante', 'Una hora fija del día', 'Abrir la aplicación'], 0, 'Casi: el flujo se dispara con cada mensaje que entra, no con la hora. Prueba otra vez.'],
          ['¿Qué necesita la IA para responder bien?', ['Más emojis', 'Contexto del negocio', 'Respuestas muy largas'], 1, 'No del todo: sin datos del negocio (horarios, precios, tono) la IA improvisa. Prueba otra vez.'],
        ];
        let actual = 2, q = 0;
        c.innerHTML = `<div class="ui ui-curso"><div class="ui-barra"><b>NovaLearn</b><span>Automatización con IA · nivel 2</span></div>
          <div class="d-progreso"><span class="carga" style="--c:40%"></span><em>40 %</em></div>
          <ol class="lecciones"></ol><div class="d-preg"></div>
          <div class="tutor" aria-live="polite"><b>Tutor IA</b><span>Lee la pregunta y elige una respuesta.</span></div></div>`;
        const lista = c.querySelector('.lecciones'), preg = c.querySelector('.d-preg'), tutor = c.querySelector('.tutor span');
        const pinta = () => {
          lista.innerHTML = LEC.map((t, i) => `<li class="${i < actual ? 'hecha' : i === actual ? 'actual' : ''}">${t}</li>`).join('');
          const pct = Math.round(actual / LEC.length * 100);
          c.querySelector('.d-progreso .carga').style.setProperty('--c', pct + '%'); c.querySelector('.d-progreso em').textContent = pct + ' %';
          if (q < PREG.length) preg.innerHTML = `<p class="d-enun">${PREG[q][0]}</p><div class="d-ops">${PREG[q][1].map((o, i) => `<button type="button" class="d-op" data-i="${i}">${o}</button>`).join('')}</div>`;
          else preg.innerHTML = '<p class="d-hecho">Proyecto final desbloqueado. ¡Buen trabajo!</p>';
        };
        preg.addEventListener('click', (e) => {
          const b = e.target.closest('.d-op'); if (!b) return;
          if (Number(b.dataset.i) === PREG[q][2]) {
            tutor.textContent = q === 0 ? '¡Correcto! Cada mensaje entrante dispara el flujo. Siguiente lección.' : '¡Exacto! Con el contexto del negocio la IA responde como tu equipo.';
            q++; actual++; pinta();
            x.pista(q < PREG.length ? 'Lección superada: el progreso avanza solo.' : 'Curso casi completo. El tutor corrige cada respuesta.'); x.hecho();
          } else { b.classList.add('d-mal'); b.disabled = true; tutor.textContent = PREG[q][3]; }
        });
        pinta();
      },
    },

    /* ---------- Sell2Auto: la IA etiqueta el contacto y programa el seguimiento ---------- */
    ventas: {
      pista: 'Elige un mensaje entrante de un cliente.',
      pintar(c, x) {
        const MSG = [
          ['Hola, ¿hacéis apps para restaurantes?', '¡Hola! Sí. ¿Es para reservas, carta digital o pagos en mesa?', 'Hostelería · caliente', 'mañana 10:00', 'calientes'],
          ['Necesito presupuesto para una web, es urgente', 'Perfecto, te llamo hoy. ¿A qué hora te viene bien?', 'Web · muy caliente', 'hoy 17:00', 'calientes'],
          ['Solo estoy mirando precios', 'Sin problema. Te dejo nuestra guía de precios y te escribo la semana que viene.', 'Curioso · frío', 'en 7 días', 'nuevos'],
        ];
        const emb = { nuevos: 12, calientes: 5, cerrados: 3 };
        c.innerHTML = `<div class="ui ui-chat"><div class="ui-barra"><b>Ventas</b><span>WhatsApp · entrante</span></div>
          <div class="d-chat" aria-live="polite"><p class="burbuja d-tenue">Esperando mensajes…</p></div>
          <div class="ui-fila"><span>Etiqueta IA</span><b class="d-et">—</b><span>Seguimiento</span><b class="d-seg">—</b></div>
          <div class="d-embudo"><span>Nuevos <b class="d-e1">12</b></span><span>Calientes <b class="d-e2">5</b></span><span>Cerrados <b class="d-e3">3</b></span></div>
          <div class="d-chips">${MSG.map((m, i) => `<button type="button" data-i="${i}">${m[0]}</button>`).join('')}</div></div>`;
        const chat = c.querySelector('.d-chat');
        let ocupado = false;
        c.querySelector('.d-chips').addEventListener('click', async (e) => {
          const b = e.target.closest('button'); if (!b || ocupado) return;
          ocupado = true;
          const [m, r, et, seg, fase] = MSG[Number(b.dataset.i)];
          chat.innerHTML = ''; const p1 = document.createElement('p'); p1.className = 'burbuja'; p1.textContent = m; chat.append(p1);
          c.querySelector('.d-et').textContent = 'analizando…'; c.querySelector('.d-seg').textContent = '…';
          await espera(900); if (!x.vivo()) return;
          const p2 = document.createElement('p'); p2.className = 'burbuja yo'; p2.textContent = r; chat.append(p2);
          c.querySelector('.d-et').textContent = et; c.querySelector('.d-seg').textContent = seg;
          emb[fase]++; c.querySelector('.d-e1').textContent = emb.nuevos; c.querySelector('.d-e2').textContent = emb.calientes;
          ocupado = false;
          x.pista('Contestado, etiquetado y con seguimiento en el CRM, sin tocar nada.'); x.hecho();
        });
      },
    },

    /* ---------- easylink: emitir un token y verlo entrar en un bloque nuevo ---------- */
    easylink: {
      pista: 'Emite tokens o haz una transferencia.',
      pintar(c, x) {
        let altura = 18204, saldo = 1250, ocupado = false;
        const hex = () => '0x' + Array.from({ length: 6 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '…';
        c.innerHTML = `<div class="ui ui-nodos"><div class="ui-barra"><b>easylink</b><span>Cadena · bloque <span class="d-alt">18.204</span></span></div>
          <div class="bloques"></div>
          <div class="ui-fila"><span>Saldo</span><b class="d-saldo">1.250 EZL</b><span>KYC</span><b>verificado</b></div>
          <div class="d-ops"><button type="button" class="d-accion" data-a="emitir">Emitir 100 EZL</button><button type="button" class="d-op" data-a="enviar">Enviar 25 a Ana</button></div>
          <p class="ui-ia" aria-live="polite">Cartera de prueba · red ficticia</p></div>`;
        const bloques = c.querySelector('.bloques'), ia = c.querySelector('.ui-ia');
        const lista = [[18201, '3 tx'], [18202, '5 tx'], [18203, '2 tx'], [18204, '4 tx']];
        const pinta = (nuevo) => { bloques.innerHTML = lista.map(([n, t], i) => `<span${nuevo && i === lista.length - 1 ? ' class="nuevo"' : ''}>#${n}<em>${t}</em></span>`).join(''); };
        c.querySelector('.d-ops').addEventListener('click', async (e) => {
          const b = e.target.closest('button'); if (!b || ocupado) return;
          const emitir = b.dataset.a === 'emitir';
          if (!emitir && saldo < 25) { ia.textContent = 'Saldo insuficiente.'; return; }
          ocupado = true;
          const tx = hex();
          ia.textContent = `Transacción ${tx} en espera de bloque…`;
          await espera(1000); if (!x.vivo()) return;
          altura++; lista.push([altura, '1 tx']); lista.shift(); pinta(true);
          saldo += emitir ? 100 : -25;
          c.querySelector('.d-alt').textContent = miles(altura);
          c.querySelector('.d-saldo').textContent = miles(saldo) + ' EZL';
          ia.textContent = emitir ? `Emitidos 100 EZL · ${tx} confirmada en el bloque #${altura}` : `25 EZL enviados a Ana · ${tx} confirmada en el bloque #${altura}`;
          ocupado = false;
          x.pista('Cada operación queda sellada en un bloque nuevo e inalterable.'); x.hecho();
        });
        pinta(false);
      },
    },

    /* ---------- Print3D: configurar un pedido y verlo imprimirse por capas ---------- */
    print3d: {
      pista: 'Elige modelo, material y color, y pide. Arrastra la pieza para girarla.',
      pintar(c, x) {
        /* Cada modelo es un perfil por capas: t (0 abajo, 1 arriba) → ancho, fondo, giro y forma. */
        const HEX = 'polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)';
        const OCT = 'polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)';
        const MOD = [
          { n: 'Macetero', p: 18, h: '2 h 10 min', f: t => ({ w: 74 + t * 34, d: 64 + t * 30, r: 0, cp: HEX }) },
          { n: 'Jarrón', p: 22, h: '2 h 45 min', f: t => { const w = 56 + Math.sin(t * Math.PI * .9 + .25) * 30; return { w, d: w, r: t * 90, cp: 'none', br: '9%' }; } },
          { n: 'Figura', p: 26, h: '3 h 20 min', f: t => { if (t < .14) return { w: 86, d: 86, r: 0, cp: OCT }; const k = (t - .57) / .43; const w = Math.max(26, 108 * Math.sqrt(Math.max(0, 1 - k * k))); return { w, d: w, r: t * 45, cp: OCT }; } },
        ];
        const MAT = [['PLA', 1], ['PETG', 1.2], ['Resina', 1.6]];
        const COL = [['Lila', '#9b7bff'], ['Grafito', '#4a505e'], ['Marfil', '#efe9dc'], ['Coral', '#ff7a6b']];
        const N = 34, PASO = 3;
        let mo = 0, ma = 1, co = 0, ocupado = false;
        const seg = (nombre, l, sel) => `<div class="p3-seg" role="group" aria-label="${nombre}" data-g="${nombre}">${l.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${i === sel}">${o.n || o[0]}</button>`).join('')}</div>`;
        c.innerHTML = `<header class="ios-cab"><small>Pedido nuevo</small><h4>Print3D</h4></header>
            <div class="p3-visor" aria-label="Vista 3D de la pieza">
              <div class="p3-escena"><div class="p3-inclina"><div class="p3-gira">
                <div class="p3-cama"></div><div class="p3-pieza"></div>
              </div><div class="p3-boquilla" hidden><i></i></div></div></div>
              <span class="p3-chip d-est">Vista previa</span>
              <div class="p3-barra" hidden><i></i></div>
            </div>
            ${seg('Modelo', MOD, mo)}${seg('Material', MAT, ma)}
            <div class="p3-colores" role="group" aria-label="Color">${COL.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${i === co}" aria-label="${o[0]}" style="--col:${o[1]}"></button>`).join('')}<span class="p3-col-n">Lila</span></div>
            <dl class="p3-lista"><div><dt>Fabricante</dt><dd class="d-fab">Se asigna al pedir</dd></div><div><dt>Tiempo</dt><dd class="d-tiempo">2 h 10 min</dd></div></dl>
            <button type="button" class="p3-pedir d-pedir">Pedir · <span class="d-precio">21,60 €</span></button>`;
        const pieza = c.querySelector('.p3-pieza'), est = c.querySelector('.d-est'), boq = c.querySelector('.p3-boquilla');
        const barra = c.querySelector('.p3-barra'), pedir = c.querySelector('.d-pedir'), visor = c.querySelector('.p3-visor');
        let capas = [];
        const construye = () => {
          const f = MOD[mo].f;
          pieza.innerHTML = Array.from({ length: N }, (_, i) => {
            const t = i / (N - 1), s = f(t);
            return `<i style="--w:${s.w.toFixed(1)}px;--d:${s.d.toFixed(1)}px;--z:${(i * PASO + 2).toFixed(1)}px;--r:${s.r.toFixed(1)}deg;--luz:${(.62 + t * .38).toFixed(2)};clip-path:${s.cp};border-radius:${s.br || 0}"></i>`;
          }).join('');
          capas = [...pieza.children];
        };
        const pinta = () => {
          c.querySelector('.d-precio').textContent = euros(MOD[mo].p * MAT[ma][1]);
          c.querySelector('.d-tiempo').textContent = MOD[mo].h;
          c.querySelector('.p3-col-n').textContent = COL[co][0];
          visor.style.setProperty('--tinta', COL[co][1]);
        };
        /* Arrastrar para girar e inclinar la vista. */
        let arr = null, giro = 0, inc = 62;
        visor.addEventListener('pointerdown', (e) => { arr = { x: e.clientX, y: e.clientY, g: giro, i: inc }; visor.setPointerCapture(e.pointerId); visor.classList.add('arrastra'); });
        visor.addEventListener('pointermove', (e) => {
          if (!arr) return;
          giro = arr.g + (e.clientX - arr.x) * .6; inc = Math.max(35, Math.min(80, arr.i - (e.clientY - arr.y) * .3));
          visor.style.setProperty('--giro-u', giro + 'deg'); visor.style.setProperty('--inc', inc + 'deg');
        });
        const suelta = () => { arr = null; visor.classList.remove('arrastra'); };
        visor.addEventListener('pointerup', suelta); visor.addEventListener('pointercancel', suelta);

        c.addEventListener('click', async (e) => {
          const b = e.target.closest('.p3-seg button, .p3-colores button');
          if (b) {
            if (ocupado) return;
            const g = b.parentElement.dataset.g, i = Number(b.dataset.i);
            if (g === 'Modelo') { mo = i; construye(); } else if (g === 'Material') ma = i; else co = i;
            b.parentElement.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
            pieza.classList.remove('impresa'); est.textContent = 'Vista previa';
            pinta(); return;
          }
          if (!e.target.closest('.d-pedir') || ocupado) return;
          ocupado = true; pedir.disabled = true; c.classList.add('p3-ocupado');
          capas.forEach(k => k.classList.remove('puesta')); pieza.classList.add('imprimiendo'); pieza.classList.remove('impresa');
          est.textContent = 'Laminando el modelo…';
          await espera(900); if (!x.vivo()) return;
          c.querySelector('.d-fab').textContent = `Taller Lucena · ${MAT[ma][0]}`;
          boq.hidden = false; barra.hidden = false;
          for (let i = 0; i < N; i++) {
            capas[i].classList.add('puesta');
            boq.style.setProperty('--z', (i * PASO + 4) + 'px');
            barra.style.setProperty('--p', ((i + 1) / N * 100).toFixed(1) + '%');
            est.textContent = `Imprimiendo · capa ${i + 1} de ${N}`;
            await espera(110); if (!x.vivo()) return;
          }
          boq.hidden = true; barra.hidden = true;
          pieza.classList.remove('imprimiendo'); pieza.classList.add('impresa');
          est.textContent = 'Control de calidad…';
          await espera(700); if (!x.vivo()) return;
          est.textContent = 'Listo · en reparto (ficticio)';
          ocupado = false; pedir.disabled = false; c.classList.remove('p3-ocupado');
          x.pista('Del pedido a la impresora más cercana, con el precio calculado al momento.'); x.hecho();
        });
        construye(); pinta();
      },
    },

    /* ---------- El Archivo de Ozain: narración con voz sintética ---------- */
    archivo: {
      pista: 'Elige una voz y pulsa reproducir.',
      pintar(c, x) {
        const TXT = 'Aquella casa tenía un pasillo que nadie medía igual dos veces. Por la mañana eran doce pasos; por la noche, a veces, trece. Mi abuela decía que la casa respiraba, y que solo había que aprender a esperar.';
        const pal = TXT.split(' ');
        let voz = 'Lucía', sonando = false, i = 0;
        c.innerHTML = `<div class="ui ui-audio d-audio"><div class="ui-barra"><b>Autocast</b><span class="d-est">Relato 07 · en pausa</span></div>
          <div class="d-ops" role="group" aria-label="Voz"><button type="button" class="d-op sel" aria-pressed="true">Lucía</button><button type="button" class="d-op" aria-pressed="false">Mateo</button></div>
          <div class="onda">${Array.from({ length: 48 }, (_, k) => `<i style="--h:${(Math.sin(k * 0.7) * 0.5 + 0.5) * 80 + 12}%"></i>`).join('')}</div>
          <p class="d-texto" aria-live="off"></p>
          <div class="d-progreso"><span class="carga" style="--c:0%"></span><em>0:00</em></div>
          <button type="button" class="d-accion d-play">Reproducir</button></div>`;
        const texto = c.querySelector('.d-texto'), play = c.querySelector('.d-play'), est = c.querySelector('.d-est'), aud = c.querySelector('.d-audio');
        const pinta = () => {
          texto.innerHTML = pal.map((p, k) => `<span class="${k < i ? 'leida' : ''}">${p}</span>`).join(' ');
          c.querySelector('.d-progreso .carga').style.setProperty('--c', Math.round(i / pal.length * 100) + '%');
          const s = Math.round(i * 0.42); c.querySelector('.d-progreso em').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        };
        c.querySelector('.d-ops').addEventListener('click', (e) => {
          const b = e.target.closest('.d-op'); if (!b) return; voz = b.textContent;
          c.querySelectorAll('.d-ops .d-op').forEach(o => { o.classList.toggle('sel', o === b); o.setAttribute('aria-pressed', String(o === b)); });
          aud.classList.toggle('grave', voz === 'Mateo'); if (sonando) est.textContent = `Relato 07 · narrando con ${voz}`;
        });
        play.addEventListener('click', async () => {
          sonando = !sonando; aud.classList.toggle('sonando', sonando);
          play.textContent = sonando ? 'Pausa' : 'Reproducir';
          est.textContent = sonando ? `Relato 07 · narrando con ${voz}` : 'Relato 07 · en pausa';
          while (sonando && i < pal.length) { i++; pinta(); await espera(voz === 'Mateo' ? 260 : 210); if (!x.vivo()) return; }
          if (i >= pal.length) {
            sonando = false; aud.classList.remove('sonando'); i = 0; play.textContent = 'Volver a escuchar'; est.textContent = 'Relato 07 · terminado';
            x.pista('Texto, voz y montaje generados por IA y revisados a mano.'); x.hecho();
          }
        });
        pinta();
      },
    },

    /* ---------- Digitaliza tu hogar: luces, clima y rutinas con consumo en directo ---------- */
    hogar: {
      pista: 'Enciende luces, ajusta la temperatura o lanza una rutina.',
      pintar(c, x) {
        const est = { 'Salón': true, 'Cocina': false, 'Terraza': true, 'Alarma': false };
        let temp = 21.5;
        c.innerHTML = `<div class="ui ui-hogar"><div class="ui-barra"><b>Casa</b><span><span class="d-t">21,5</span> °C · <span class="d-kw">1,2</span> kW ahora</span></div>
          <div class="interruptores" role="group" aria-label="Dispositivos">${Object.keys(est).map(n => `<button type="button" data-n="${n}"></button>`).join('')}</div>
          <div class="d-termo"><span>Termostato</span><div class="d-otra"><button type="button" data-d="-0.5" aria-label="Bajar medio grado">−</button><output aria-live="polite">21,5 °C</output><button type="button" data-d="0.5" aria-label="Subir medio grado">+</button></div></div>
          <div class="d-ops"><button type="button" class="d-op" data-r="sale">Salgo de casa</button><button type="button" class="d-op" data-r="llega">Llego a casa</button></div>
          <p class="ui-ia" aria-live="polite">Toca un dispositivo o una rutina.</p></div>`;
        const ia = c.querySelector('.ui-ia');
        const pinta = () => {
          c.querySelectorAll('.interruptores button').forEach(b => { const n = b.dataset.n, on = est[n]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.textContent = n === 'Alarma' ? (on ? 'Alarma ✓' : 'Alarma') : n; });
          const luces = ['Salón', 'Cocina', 'Terraza'].filter(n => est[n]).length;
          const kw = 0.35 + luces * 0.28 + Math.max(0, temp - 19) * 0.12;
          c.querySelector('.d-kw').textContent = kw.toFixed(1).replace('.', ',');
          c.querySelector('.d-t').textContent = temp.toFixed(1).replace('.', ',');
          c.querySelector('.d-termo output').textContent = temp.toFixed(1).replace('.', ',') + ' °C';
        };
        c.addEventListener('click', (e) => {
          const s = e.target.closest('.interruptores button'), t = e.target.closest('.d-termo button'), r = e.target.closest('[data-r]');
          if (s) { est[s.dataset.n] = !est[s.dataset.n]; ia.textContent = `${s.dataset.n}: ${est[s.dataset.n] ? 'encendido' : 'apagado'}.`; }
          else if (t) { temp = Math.min(26, Math.max(16, temp + Number(t.dataset.d))); ia.textContent = `Calefacción a ${temp.toFixed(1).replace('.', ',')} °C.`; }
          else if (r && r.dataset.r === 'sale') { est['Salón'] = est['Cocina'] = est['Terraza'] = false; est['Alarma'] = true; temp = 18; ia.textContent = 'Rutina «Salgo de casa»: luces apagadas, persianas bajadas, alarma armada.'; }
          else if (r) { est['Salón'] = true; est['Alarma'] = false; temp = 22; ia.textContent = 'Rutina «Llego a casa»: alarma desarmada, luz del salón y 22 °C.'; }
          else return;
          pinta(); x.pista('El consumo cambia al momento con cada cosa que enciendes.'); x.hecho();
        });
        pinta();
      },
    },

    /* ---------- MT5 Signal Bridge: una señal de prueba recorre el puente (todo ficticio) ---------- */
    mt5: {
      pista: 'Elige una señal de prueba y envíala.',
      pintar(c, x) {
        const PASOS = ['Alerta', 'Puente', 'EA MQL5', 'Orden'];
        const SEN = [['EURUSD', 'compra', '0,10'], ['XAUUSD', 'venta', '0,05'], ['GBPJPY', 'compra', '0,08']];
        let ocupado = false;
        c.innerHTML = `<div class="ui ui-nodos"><div class="ui-barra"><b>Signal Bridge</b><span>cuenta demo ficticia</span></div>
          <div class="d-ruta">${PASOS.map(p => `<span>${p}<em>—</em></span>`).join('')}</div>
          <div class="d-chips">${SEN.map((s, i) => `<button type="button" data-i="${i}">${s[0]} · ${s[1]}</button>`).join('')}</div>
          <ol class="d-log" aria-live="polite"><li class="d-tenue">Sin señales todavía.</li></ol></div>`;
        const ruta = [...c.querySelectorAll('.d-ruta span')], log = c.querySelector('.d-log');
        c.querySelector('.d-chips').addEventListener('click', async (e) => {
          const b = e.target.closest('button'); if (!b || ocupado) return;
          ocupado = true;
          const [par, lado, lote] = SEN[Number(b.dataset.i)];
          ruta.forEach(r => { r.className = ''; r.querySelector('em').textContent = '—'; });
          let total = 0;
          for (let i = 0; i < ruta.length; i++) {
            const ms = 18 + Math.floor(Math.random() * 40); total += ms;
            ruta[i].classList.add('viva'); await espera(380); if (!x.vivo()) return;
            ruta[i].classList.replace('viva', 'hecha'); ruta[i].querySelector('em').textContent = i ? `+${ms} ms` : 'recibida';
          }
          if (log.querySelector('.d-tenue')) log.innerHTML = '';
          const li = document.createElement('li'); li.textContent = `${par} · ${lado} ${lote} lotes · ejecutada en ${total} ms (simulada)`;
          log.prepend(li); while (log.children.length > 3) log.lastChild.remove();
          ocupado = false;
          x.pista('De la alerta a la orden en milisegundos, con registro de cada paso.'); x.hecho();
        });
      },
    },

    /* ---------- Nube Forzinova: desplegar sin cortes y aguantar la caída de un nodo ---------- */
    nube: {
      pista: 'Despliega una versión o simula la caída de un nodo.',
      pintar(c, x) {
        const nodos = [['nodo-a', 38, true], ['nodo-b', 61, true], ['nodo-c', 24, true]];
        let version = '2.3', ocupado = false;
        c.innerHTML = `<div class="ui ui-nodos"><div class="ui-barra"><b>Clúster</b><span class="d-est">3 nodos · en línea · v2.3</span></div>
          <div class="d-nodos"></div>
          <div class="d-ops"><button type="button" class="d-accion" data-a="desplegar">Desplegar v2.4</button><button type="button" class="d-op" data-a="caida">Simular caída de nodo-b</button></div>
          <p class="ui-ia" aria-live="polite">Copia de las 03:00 verificada · servicio sin cortes</p></div>`;
        const ia = c.querySelector('.ui-ia');
        const pinta = (marca) => {
          c.querySelector('.d-nodos').innerHTML = nodos.map(([n, l, ok], i) => `<div class="nodo${ok ? '' : ' caido'}${i === marca ? ' activo' : ''}"><b>${n}</b><span class="carga" style="--c:${ok ? l : 0}%"></span><em>${ok ? l + ' %' : 'caído'}</em></div>`).join('');
          const vivos = nodos.filter(k => k[2]).length;
          c.querySelector('.d-est').textContent = `${vivos} de 3 nodos en línea · v${version}`;
        };
        c.querySelector('.d-ops').addEventListener('click', async (e) => {
          const b = e.target.closest('button'); if (!b || ocupado) return;
          ocupado = true;
          if (b.dataset.a === 'desplegar') {
            ia.textContent = 'Compilando y pasando pruebas…'; await espera(800); if (!x.vivo()) return;
            for (let i = 0; i < nodos.length; i++) {
              if (!nodos[i][2]) continue;
              ia.textContent = `Desplegando v2.4 en ${nodos[i][0]} · el resto sigue atendiendo`;
              const antes = nodos[i][1]; nodos[i][1] = Math.min(95, antes + 30); pinta(i); await espera(650); if (!x.vivo()) return;
              nodos[i][1] = antes; pinta(-1);
            }
            version = '2.4'; pinta(-1); ia.textContent = 'v2.4 desplegada nodo a nodo · cero segundos sin servicio · copia verificada';
            b.disabled = true;
          } else {
            const caido = nodos[1][2];
            if (caido) { const carga = nodos[1][1]; nodos[1][2] = false; nodos[0][1] = Math.min(95, nodos[0][1] + Math.round(carga / 2)); nodos[2][1] = Math.min(95, nodos[2][1] + Math.round(carga / 2)); b.textContent = 'Recuperar nodo-b'; ia.textContent = 'nodo-b caído: su carga pasa a nodo-a y nodo-c. Los usuarios no notan nada.'; }
            else { nodos[1][2] = true; nodos[0][1] = 38; nodos[2][1] = 24; nodos[1][1] = 61; b.textContent = 'Simular caída de nodo-b'; ia.textContent = 'nodo-b recuperado y sincronizado. Carga repartida otra vez.'; }
            pinta(-1);
          }
          ocupado = false;
          x.pista('Infraestructura propia: despliegues sin cortes y tolerante a fallos.'); x.hecho();
        });
        pinta(-1);
      },
    },
  };

  /* Proyectos que enseñan su web real, en directo, en lugar de una demo con datos ficticios */
  const WEBS = {
    shercoit: { url: 'https://shercoit.com/inicio/', dominio: 'shercoit.com/inicio/' },
    scan2tips: { url: 'https://www.scan2tips.com/', dominio: 'scan2tips.com' },
  };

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
