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
      pista: 'Toca una mesa del plano: las naranjas están pidiendo.',
      pintar(c, x) {
        const CARTA = [[['Mojito', 3, 9]], [['Gin-tonic premium', 2, 12], ['Agua', 1, 3]], [['Botella de ron', 1, 90], ['Refrescos', 4, 0]], [['Cerveza', 2, 5], ['Nachos', 1, 8]], [['Cava brut', 1, 45]], [['Margarita', 2, 10], ['Chupitos', 4, 3]]];
        const total = (p) => p.reduce((s, [, q, pr]) => s + q * pr, 0);
        /* Mesas: id, x %, y %, tipo (vip = reservado, r = redonda) */
        const mesas = [['V1', 9, 20, 'vip'], ['V2', 9, 50, 'vip'], ['V3', 9, 80, 'vip'], ['1', 27, 20, 'r'], ['2', 27, 50, 'r'], ['3', 27, 80, 'r'],
          ['4', 73, 20, 'r'], ['5', 73, 50, 'r'], ['6', 73, 80, 'r'], ['7', 91, 20, 'r'], ['8', 91, 50, 'r'], ['9', 91, 80, 'r']]
          .map(([n, l, t, tipo]) => ({ n, l, t, tipo, e: ['V1', '2', '4', '5', '8'].includes(n) ? 'ocupada' : 'libre', ped: null, min: 0 }));
        const v2 = mesas[1]; v2.e = 'pide'; v2.ped = CARTA[2]; v2.min = 2;
        const m7 = mesas[9]; m7.e = 'pide'; m7.ped = CARTA[0]; m7.min = 1;
        let aforo = 312, caja = 8940, cashless = 71, sel = v2, min = 24;
        const hora = () => `01:${String(min).padStart(2, '0')}`;
        const feed = [['01:22', 'Mesa 4 cobrada · 24 €'], ['01:23', 'Entra grupo de 6 · VIP 1']];
        const NOMBRE = { libre: 'libre', ocupada: 'ocupada', pide: 'pidiendo' };
        const R = 15.9, CIRC = 2 * Math.PI * R;
        const svgI = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        const ICO = { copa: svgI('M5 4h14l-7 8zM12 12v7M8 20h8'), botella: svgI('M10 2h4v4l2 3v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3z M8 13h8'), cana: svgI('M6 5h10v15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1zM16 9h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2M6 9h10'), plato: svgI('M3 13h18M5 13a7 7 0 0 1 14 0M12 6V4'), vaso: svgI('M6 4h12l-1.5 16h-9zM6.5 9h11') };
        const tipoDe = (n) => /Mojito|Margarita|Gin/.test(n) ? 'copa' : /Botella|Cava/.test(n) ? 'botella' : /Cerveza/.test(n) ? 'cana' : /Nachos/.test(n) ? 'plato' : 'vaso';
        const PULSERA = svgI('M7 7a7 7 0 0 1 10 0M4.5 4.5a10.5 10.5 0 0 1 15 0M8 12h8v8H8zM10 16h4');
        c.innerHTML = `<div class="ui gb">
          <div class="ui-barra"><b>Sala principal</b><span><i class="gb-vivo"></i>GM Bar · sábado <span class="gb-hora">${hora()}</span></span></div>
          <div class="gb-kpis">
            <div><small>Caja</small><b class="d-caja">8.940 €</b><svg viewBox="0 0 60 16" aria-hidden="true"><path d="M0 14 L8 12 L16 13 L24 9 L32 10 L40 6 L48 7 L60 2" fill="none" stroke="#30d158" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
            <div class="gb-aforo"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="${R}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3.2"/><circle class="gb-aro" cx="18" cy="18" r="${R}" fill="none" stroke="#ff375f" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="${CIRC.toFixed(1)}" transform="rotate(-90 18 18)"/></svg><div><small>Aforo</small><b><span class="d-aforo">312</span><em>/400</em></b></div></div>
            <div><small>Cashless</small><b class="d-cash">71 %</b><i class="gb-barra"><i></i></i></div>
          </div>
          <div class="gb-plano" role="group" aria-label="Plano de la sala">
            <span class="gb-haces" aria-hidden="true"><i></i><i></i><i></i></span><span class="gb-dj"><i></i>DJ<i></i></span><span class="gb-pista" aria-hidden="true">${'<i></i>'.repeat(12)}</span><span class="gb-barra-sala"><em>Barra</em></span>
            ${mesas.map(m => `<button type="button" class="gb-mesa ${m.tipo}" data-n="${m.n}" style="left:${m.l}%;top:${m.t}%"><span>${m.n}</span></button>`).join('')}
          </div>
          <div class="gb-leyenda" aria-hidden="true"><span class="l-libre">Libre</span><span class="l-ocupada">Ocupada</span><span class="l-pide">Pidiendo</span><b class="gb-ocup"></b></div>
          <div class="gb-hoja" aria-live="polite"></div>
          <ul class="gb-feed"></ul>
          <nav class="gb-tabs" aria-hidden="true"><span class="on"><i></i>Sala</span><span><i></i>Pedidos</span><span><i></i>Caja</span><span><i></i>Equipo</span></nav>
        </div>`;
        const hoja = c.querySelector('.gb-hoja'), botones = [...c.querySelectorAll('.gb-mesa')];
        function pinta() {
          mesas.forEach((m, i) => { const b = botones[i]; b.className = `gb-mesa ${m.tipo} ${m.e}`; b.classList.toggle('sel', m === sel); b.setAttribute('aria-label', `Mesa ${m.n}, ${NOMBRE[m.e]}`); });
          c.querySelector('.d-aforo').textContent = aforo;
          c.querySelector('.gb-aro').style.strokeDashoffset = (CIRC * (1 - aforo / 400)).toFixed(1);
          c.querySelector('.d-cash').textContent = cashless + ' %';
          c.querySelector('.gb-barra i').style.width = cashless + '%';
          c.querySelector('.gb-hora').textContent = hora();
          c.querySelector('.gb-ocup').textContent = `${mesas.filter(m => m.e !== 'libre').length}/${mesas.length} mesas`;
          c.querySelector('.gb-feed').innerHTML = feed.slice(-2).reverse().map(([h, t], i) => `<li${i ? '' : ' class="nuevo"'}><time>${h}</time>${t}</li>`).join('');
        }
        function pintaHoja() {
          if (sel && sel.e === 'pide') {
            hoja.innerHTML = `<header><b>Mesa ${sel.n}</b><span>${sel.tipo === 'vip' ? 'VIP · 6 pers.' : 'Redonda · 4 pers.'}</span><em>Pidiendo · ${sel.min} min</em></header>
              <ul>${sel.ped.map(([que, q, pr]) => `<li><i class="gb-ico i-${tipoDe(que)}">${ICO[tipoDe(que)]}</i><span>${q}×</span>${que}<b>${pr ? q * pr + ' €' : 'incl.'}</b></li>`).join('')}</ul>
              <button type="button" class="d-cobrar gb-cobrar">${PULSERA}<span>Cobrar ${total(sel.ped)} € con pulsera</span></button>`;
          } else hoja.innerHTML = '<p class="gb-vacia">Sin pedidos pendientes. Toca una mesa azul para que pida o una libre para sentar a un grupo.</p>';
        }
        c.querySelector('.gb-plano').addEventListener('click', (e) => {
          const b = e.target.closest('.gb-mesa'); if (!b) return;
          const m = mesas.find(z => z.n === b.dataset.n); min++;
          if (m.e === 'libre') {
            const g = m.tipo === 'vip' ? 6 : 4;
            if (aforo + g > 400) { feed.push([hora(), 'Aforo completo: puerta cerrada']); pinta(); return; }
            m.e = 'ocupada'; aforo += g; feed.push([hora(), `Entra grupo de ${g} · mesa ${m.n}`]);
          } else if (m.e === 'ocupada') {
            m.e = 'pide'; m.ped = azar(CARTA); m.min = 0; sel = m; feed.push([hora(), `Mesa ${m.n} pide desde la app`]);
          } else sel = m;
          pinta(); pintaHoja();
        });
        hoja.addEventListener('click', (e) => {
          const b = e.target.closest('.gb-cobrar'); if (!b || !sel || b.disabled) return;
          const m = sel, importe = total(m.ped);
          b.disabled = true; b.classList.add('nfc'); b.querySelector('span').textContent = 'Acerca la pulsera…';
          setTimeout(() => {
            if (!x.vivo()) return;
            b.classList.replace('nfc', 'ok'); b.querySelector('span').textContent = `Cobrado · ${importe} €`;
            contar(c.querySelector('.d-caja'), caja, caja + importe, v => miles(v) + ' €'); caja += importe;
            cashless = Math.min(84, cashless + 1); min++;
            m.e = 'ocupada'; m.ped = null; feed.push([hora(), `Mesa ${m.n} cobrada · ${importe} €`]);
            sel = mesas.find(z => z.e === 'pide') || null;
            pinta(); x.pista('El plano, la caja y el aforo se mueven a la vez. Sigue tocando mesas.'); x.hecho();
            setTimeout(() => { if (x.vivo()) pintaHoja(); }, 1100);
          }, 950);
        });
        pinta(); pintaHoja();
      },
    },

    /* ---------- GM IT: la IA clasifica la incidencia y propone la solución ---------- */
    gmit: {
      pista: 'Escribe una incidencia o elige un ejemplo: la IA la clasifica y propone la solución.',
      pintar(c, x) {
        /* nombre, patrón, clase, equipo, iniciales, prioridad, plazo SLA, solución, artículo */
        const CATS = [
          ['Accesos', /contrase|clave|acceso|usuario|permiso|carpeta|bloquead|login|sesi[oó]n/, 'acc', 'Identidad', 'ID', 'P2', '1 h 00', 'Enviar el enlace de restablecimiento y verificar la identidad con doble factor.', 'KB-23'],
          ['Red', /wifi|wi-fi|vpn|internet|\bred\b|conexi|lent[oa]/, 'red', 'Redes', 'RD', 'P2', '4 h 00', 'Reiniciar el punto de acceso de la zona y revisar la saturación del canal.', 'KB-87'],
          ['Hardware', /impresora|port[aá]til|pantalla|rat[oó]n|teclado|enciende|t[oó]ner|monitor|ordenador|\bpc\b|bater/, 'hw', 'Soporte', 'SP', 'P3', '2 h 00', 'Forzar el reinicio con el cargador puesto; si no responde, entregar un equipo de sustitución.', 'KB-140'],
          ['Correo', /correo|email|e-mail|outlook|\bmail|buz[oó]n|rebota/, 'mail', 'Colaboración', 'CO', 'P3', '4 h 00', 'Revisar la cuota del buzón y las reglas antispam del dominio.', 'KB-61'],
        ];
        const OTRA = ['Software', null, 'sw', 'Aplicaciones', 'AP', 'P4', '8 h 00', 'Pedir una captura del error y buscar casos parecidos en la base de conocimiento.', 'KB-12'];
        const URGE = /no enciende|ca[ií]d|urgente|todo el|todos|nadie/;
        const EJEMPLOS = ['El wifi de la sala 3 va lento', 'Olvidé mi contraseña del ERP', 'El portátil no enciende'];
        const nuevo = (n, asunto, cat, conf, sla, p) => ({ n, asunto, cat, conf, sla, p, pri: cat[5], est: 'abierta' });
        const T = [nuevo(4812, 'VPN no conecta en el portátil', CATS[1], 92, '1 h 40', 58), nuevo(4811, 'Alta de usuario en el ERP', CATS[0], 97, '3 h 05', 22), nuevo(4809, 'Impresora planta 2 sin tóner', CATS[2], 88, '0 h 12', 91)];
        let num = 4812, turno = 0, sel = T[0], abiertas = 14, sla = 96, porIA = 31;
        const R = 15.9, CIRC = 2 * Math.PI * R;
        c.innerHTML = `<div class="ui it">
          <div class="ui-barra"><b>Service Desk</b><span>GM IT · incidencias de hoy</span></div>
          <div class="it-kpis">
            <div><small>Abiertas</small><b class="it-abiertas">14</b></div>
            <div class="it-anillo"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="${R}" fill="none" stroke="#e5e5ea" stroke-width="3.4"/><circle class="it-aro" cx="18" cy="18" r="${R}" fill="none" stroke="#34c759" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="${CIRC.toFixed(1)}" transform="rotate(-90 18 18)"/></svg><div><small>SLA</small><b class="it-sla-kpi">96 %</b></div></div>
            <div><small>Por IA</small><b class="it-poria">31</b></div>
            <div><small>T. medio</small><b>1 h 52</b></div>
          </div>
          <form class="d-nueva it-nueva"><input type="text" maxlength="60" placeholder="Describe una incidencia…" aria-label="Describe una incidencia" autocomplete="off"><button type="submit">Enviar</button></form>
          <div class="d-chips" role="group" aria-label="Ejemplos">${EJEMPLOS.map(t => `<button type="button">${t}</button>`).join('')}</div>
          <section class="it-ia" aria-live="polite"></section>
          <ul class="it-lista"></ul>
          <nav class="it-tabs" aria-hidden="true"><span class="on"><i></i>Tickets</span><span><i></i>Activos</span><span><i></i>Base</span><span><i></i>Informes</span></nav>
        </div>`;
        const campo = c.querySelector('input'), lista = c.querySelector('.it-lista'), panel = c.querySelector('.it-ia');
        function pintaKpis() {
          c.querySelector('.it-abiertas').textContent = abiertas;
          c.querySelector('.it-poria').textContent = porIA;
          c.querySelector('.it-sla-kpi').textContent = sla + ' %';
          c.querySelector('.it-aro').style.strokeDashoffset = (CIRC * (1 - sla / 100)).toFixed(1);
        }
        function pintaLista() {
          lista.innerHTML = T.slice(0, 3).map(t => {
            const nivel = t.est === 'resuelta' ? 'ok' : t.p > 80 ? 'mal' : t.p > 50 ? 'medio' : 'bien';
            return `<li><button type="button" class="it-t ${t.est}${t === sel ? ' sel' : ''}${t.cat ? '' : ' pensando'}" data-n="${t.n}">
              <i class="it-prio ${(t.pri || 'P4').toLowerCase()}"></i>
              <span class="it-cuerpo"><b>${t.asunto}</b><small>${t.cat ? `<em class="it-cat ${t.cat[2]}">${t.cat[0]}</em>` : '<em class="it-cat">Clasificando…</em>'} #${t.n}</small></span>
              <span class="it-lado">${t.est === 'resuelta' ? '<em class="it-hecho">Resuelta</em>' : `<span class="it-av">${t.cat ? t.cat[4] : '··'}</span><small>${t.sla}</small><i class="it-barra ${nivel}"><i style="width:${Math.max(4, t.p)}%"></i></i>`}</span>
            </button></li>`;
          }).join('');
        }
        function pintaPanel(t, animado) {
          const paso = (k, et, val) => `<li data-k="${k}"${animado ? '' : ' class="listo"'}><small>${et}</small><b>${val}</b></li>`;
          const cat = t.cat || OTRA;
          panel.innerHTML = `<header><i class="it-chispa" aria-hidden="true"></i><b>Copiloto IA</b><span>#${t.n}</span></header>
            <ol class="it-pasos">${paso('cat', `Categoría · ${t.conf} %`, cat[0])}${paso('pri', 'Prioridad', `<i class="it-p ${t.pri.toLowerCase()}">${t.pri}</i>`)}${paso('eq', 'Equipo', cat[3])}</ol>
            <p class="it-sol${animado ? '' : ' listo'}"><em>${cat[8]}</em>${cat[7]}</p>
            <button type="button" class="it-aplicar${t.est === 'resuelta' ? ' ok' : ''}"${t.est === 'resuelta' || animado ? ' disabled' : ''}>${t.est === 'resuelta' ? 'Resuelta por la IA' : 'Aplicar solución'}</button>`;
        }
        async function alta(texto) {
          texto = texto.trim().slice(0, 60);
          if (!texto) { campo.focus(); campo.placeholder = 'Cuéntanos qué ha pasado'; campo.parentNode.classList.add('vacia'); return; }
          const mio = ++turno; num++; campo.value = ''; campo.placeholder = 'Describe una incidencia…'; campo.parentNode.classList.remove('vacia');
          const t = texto.toLowerCase(), cat = CATS.find(k => k[1].test(t)) || OTRA;
          const tk = { n: num, asunto: texto, cat: null, conf: cat === OTRA ? 64 + texto.length % 7 : 86 + texto.length % 11, sla: cat[6], p: 0, pri: URGE.test(t) ? 'P1' : cat[5], est: 'abierta' };
          T.unshift(tk); sel = tk; abiertas++; pintaKpis(); pintaLista(); lista.querySelector('.it-t').classList.add('entra');
          tk.cat = cat; pintaPanel(tk, true);
          for (const k of ['cat', 'pri', 'eq']) { await espera(520); if (!x.vivo() || mio !== turno) return; panel.querySelector(`[data-k="${k}"]`).classList.add('listo'); }
          await espera(380); if (!x.vivo() || mio !== turno) return;
          panel.querySelector('.it-sol').classList.add('listo');
          const b = panel.querySelector('.it-aplicar'); b.disabled = false;
          pintaLista();
          x.pista('Clasificada, priorizada y asignada. Pulsa «Aplicar solución» o toca otro ticket.');
        }
        c.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); alta(campo.value); });
        campo.addEventListener('input', () => campo.parentNode.classList.remove('vacia'));
        c.querySelector('.d-chips').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) alta(b.textContent); });
        lista.addEventListener('click', (e) => {
          const b = e.target.closest('.it-t'); if (!b) return;
          turno++; sel = T.find(t => t.n === Number(b.dataset.n)); pintaPanel(sel, false); pintaLista();
        });
        panel.addEventListener('click', (e) => {
          const b = e.target.closest('.it-aplicar'); if (!b || b.disabled || !sel) return;
          const m = sel; b.disabled = true; b.textContent = 'Aplicando…'; b.classList.add('aplicando');
          setTimeout(() => {
            if (!x.vivo()) return;
            if (m.est === 'resuelta') return;
            m.est = 'resuelta'; abiertas = Math.max(0, abiertas - 1); porIA++; sla = Math.min(99, sla + 1);
            pintaKpis(); if (sel === m) pintaPanel(m, false); pintaLista();
            x.pista('Resuelta sin que nadie del equipo tuviera que tocarla. Prueba con otra.'); x.hecho();
          }, 900);
        });
        pintaKpis(); pintaLista(); pintaPanel(sel, false);
      },
    },
    /* ---------- Forzinova Automation: un agente responde por el canal que esté encendido ---------- */
    agentes: {
      pista: 'Simula un mensaje de cliente: el agente adecuado contesta por un canal encendido.',
      pintar(c, x) {
        const CANALES = [['Instagram', 'ig', 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17.3 6.7h.01'],
          ['WhatsApp', 'wa', 'M4 20l1.3-3.9A8 8 0 1 1 8 19zM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.4-1.7-.9-.8.8a4 4 0 0 1-2-2l.8-.8-.9-1.7z'],
          ['Facebook', 'fb', 'M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2H8v3.5h2.5V21H14v-7.5h2.5L17 10h-3V8.5c0-.3.2-.5.5-.5z'],
          ['TikTok', 'tt', 'M14 3v11.5a3 3 0 1 1-3-3M14 3c.5 2.6 2.4 4.4 5 4.6']];
        const AGENTES = [['Citas', 41], ['Ventas', 57], ['Soporte', 30]];
        const MENSAJES = [
          ['¿Tenéis hueco esta semana?', 'Sí: el jueves a las 17:00. ¿Te lo reservo?', 0, 'reserva'],
          ['¿Cuánto cuesta el servicio?', 'Desde 49 € al mes, sin permanencia. ¿Te paso el catálogo?', 1, ''],
          ['Quiero hablar con una persona', 'Claro. Te paso con Marta, del equipo: responde en menos de 10 min.', 2, 'persona'],
        ];
        const on = new Set(CANALES.map(k => k[0]));
        let turno = 0, convs = 128, sinHumano = 94;
        const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
        const insignia = (n) => { const k = CANALES.find(z => z[0] === n); return `<i class="ag-canal ${k[1]}" title="${n}">${svg(k[2])}</i>`; };
        c.innerHTML = `<div class="ui ag">
          <div class="ui-barra"><b>Agentes</b><span class="ag-activos">Fábrica de agentes · 4 canales</span></div>
          <div class="ag-canales" role="group" aria-label="Canales">${CANALES.map(([n, k, d]) => `<button type="button" class="on" aria-pressed="true" data-n="${n}"><i class="ag-canal ${k}">${svg(d)}</i><span>${n}</span><em class="ag-sw" aria-hidden="true"></em></button>`).join('')}</div>
          <div class="ag-equipo">${AGENTES.map(([n, k], i) => `<div class="ag-agente" data-a="${i}"><i class="ag-orbe" aria-hidden="true"></i><b>${n}</b><small class="ag-estado">Disponible</small><em><span>${k}</span> hoy</em></div>`).join('')}</div>
          <div class="ag-bandeja" aria-live="polite"></div>
          <div class="d-chips ag-chips" role="group" aria-label="Simular mensaje">${MENSAJES.map((m, i) => `<button type="button" data-i="${i}">${m[0]}</button>`).join('')}</div>
          <div class="ag-metricas"><div><b class="ag-resp">2,9 s</b><small>resp. media</small></div><div><b class="ag-convs">128</b><small>chats hoy</small></div><div><b class="ag-sin">94 %</b><small>sin humanos</small></div></div></div>`;
        const bandeja = c.querySelector('.ag-bandeja'), agentes = [...c.querySelectorAll('.ag-agente')];
        const mete = (html) => { bandeja.insertAdjacentHTML('beforeend', html); while (bandeja.children.length > 4) bandeja.firstElementChild.remove(); return bandeja.lastElementChild; };
        const entra = (t, canal) => mete(`<div class="ag-msg">${insignia(canal)}<p>${t}</p></div>`);
        const responde = (t, ag, s, extra) => mete(`<div class="ag-msg yo"><p><small>Agente «${ag}» · ${s} s</small>${t}${extra || ''}</p></div>`);
        c.querySelector('.ag-canales').addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) return; const n = b.dataset.n;
          on.has(n) ? on.delete(n) : on.add(n);
          b.classList.toggle('on', on.has(n)); b.setAttribute('aria-pressed', String(on.has(n)));
          c.querySelector('.ag-activos').textContent = `Fábrica de agentes · ${on.size} canal${on.size === 1 ? '' : 'es'}`;
        });
        bandeja.addEventListener('click', (e) => {
          const b = e.target.closest('.ag-reservar'); if (!b) return;
          b.replaceWith(Object.assign(document.createElement('span'), { className: 'ag-cita', innerHTML: '<b>Jueves · 17:00</b><small>Cita creada en la agenda · confirmación enviada</small>' }));
          x.pista('La cita queda en la agenda sin que nadie del equipo intervenga.');
        });
        c.querySelector('.ag-chips').addEventListener('click', async (e) => {
          const b = e.target.closest('button'); if (!b) return;
          if (!on.size) { const cs = c.querySelector('.ag-canales'); cs.classList.remove('aviso'); void cs.offsetWidth; cs.classList.add('aviso'); x.pista('Todos los canales están apagados: enciende al menos uno.'); return; }
          const mio = ++turno;
          bandeja.innerHTML = '';
          agentes.forEach(a => { a.classList.remove('trabaja'); a.querySelector('.ag-estado').textContent = 'Disponible'; });
          const [txt, resp, ai, tipo] = MENSAJES[Number(b.dataset.i)], canal = azar([...on]), ag = agentes[ai];
          entra(txt, canal);
          ag.classList.add('trabaja'); ag.querySelector('.ag-estado').textContent = 'Respondiendo…';
          mete('<div class="ag-msg yo ag-escribe"><p><i></i><i></i><i></i></p></div>');
          await espera(950); if (!x.vivo() || mio !== turno) return;
          bandeja.querySelectorAll('.ag-escribe').forEach(n => n.remove());
          const s = (2.2 + Math.random() * 1.6).toFixed(1).replace('.', ',');
          responde(resp, AGENTES[ai][0], s, tipo === 'reserva' ? '<button type="button" class="ag-reservar">Sí, resérvalo</button>' : '');
          if (tipo === 'persona') mete('<div class="ag-sistema">Conversación pasada a Marta · equipo de soporte</div>');
          ag.classList.remove('trabaja'); ag.querySelector('.ag-estado').textContent = 'Disponible';
          const k = ag.querySelector('em span'); k.textContent = Number(k.textContent) + 1;
          convs++; if (tipo === 'persona') sinHumano = Math.max(90, sinHumano - 1);
          c.querySelector('.ag-convs').textContent = convs; c.querySelector('.ag-sin').textContent = sinHumano + ' %'; c.querySelector('.ag-resp').textContent = s + ' s';
          x.pista('Cada canal llega al agente adecuado y todos comparten la misma agenda.'); x.hecho();
        });
        entra('¿Abrís el sábado por la mañana?', 'WhatsApp');
        responde('Sí, de 10:00 a 14:00. ¿Quieres que te reserve hora?', 'Citas', '2,8');
      },
    },

    /* ---------- Trismosim: carta natal, fase lunar y lectura por áreas ---------- */
    trismosim: {
      pista: 'Elige una fecha de nacimiento y calcula la carta.',
      pintar(c, x) {
        const SIG = ['Aries', 'Tauro', 'Géminis', 'Cáncer', 'Leo', 'Virgo', 'Libra', 'Escorpio', 'Sagitario', 'Capricornio', 'Acuario', 'Piscis'];
        const GLIFO = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'].map(g => g + '︎');
        const INI = [[3, 21], [4, 20], [5, 21], [6, 21], [7, 23], [8, 23], [9, 23], [10, 23], [11, 22], [12, 22], [1, 20], [2, 19]];
        const LEC = {
          fuego: { hoy: 'Energía para empezar cosas: este mes conviene lanzar, no esperar.', amor: 'Pasión directa: di lo que sientes sin rodeos.', trabajo: 'Lidera ese proyecto que tienes en pausa.' },
          tierra: { hoy: 'Buen momento para ordenar finanzas y rutinas.', amor: 'Los gestos pequeños y constantes pesan más que las palabras.', trabajo: 'Cierra pendientes antes de abrir frentes nuevos.' },
          aire: { hoy: 'Conversaciones que abren puertas: di que sí a esa reunión.', amor: 'Una charla larga aclara lo que llevabas tiempo pensando.', trabajo: 'Tu idea se entiende mejor contada que escrita.' },
          agua: { hoy: 'Intuición alta: escucha lo que sientes antes de decidir.', amor: 'Semana tierna: deja que te cuiden.', trabajo: 'Confía en tu primera impresión con ese cliente.' },
        };
        const COL = { fuego: '#ff9b6b', tierra: '#a8d98a', aire: '#9ccbff', agua: '#c3a6ff' };
        const NOMBRE_EL = { fuego: 'Fuego', tierra: 'Tierra', aire: 'Aire', agua: 'Agua' };
        const elemento = (i) => ['fuego', 'tierra', 'aire', 'agua'][i % 4];
        const solDe = (m, d) => { for (let i = 11; i >= 0; i--) { const [im, id] = INI[i]; if (m === im && d >= id) return i; } return (INI.findIndex(([im]) => im === m) + 11) % 12; };
        const P = (deg, r) => { const a = (180 - deg) * Math.PI / 180; return [+(100 + r * Math.cos(a)).toFixed(1), +(100 - r * Math.sin(a)).toFixed(1)]; };
        const arco = (d0, d1, r0, r1) => { const [a, b] = P(d0, r1), [cc, d] = P(d1, r1), [e, f] = P(d1, r0), [g, h] = P(d0, r0); return `M${a} ${b}A${r1} ${r1} 0 0 0 ${cc} ${d}L${e} ${f}A${r0} ${r0} 0 0 1 ${g} ${h}Z`; };
        /* Carta: banda zodiacal por elementos, marcas de grado, casas, planetas con halo y aspectos */
        const rueda = (s, l, a, h) => {
          const pl = [['sol', '☉', s * 30 + 12, '#ffd36b'], ['luna', '☽', l * 30 + 18, '#e9ecff'], ['asc', 'AC', a * 30 + 6, '#ff9ecf'],
            ['', '☿', ((s + (h % 3) - 1 + 12) % 12) * 30 + 22, '#9ccbff'], ['', '♀', ((s + (h % 5) - 2 + 12) % 12) * 30 + 9, '#a8d98a'], ['', '♂', ((h * 7) % 12) * 30 + 15, '#ff9b6b']];
          let banda = '', glif = '', casas = '', marcas = '';
          for (let i = 0; i < 12; i++) {
            banda += `<path d="${arco(i * 30, i * 30 + 30, 76, 95)}" fill="${COL[elemento(i)]}" fill-opacity="${i === s ? .3 : .08}" stroke="rgba(255,255,255,.22)" stroke-width=".6"/>`;
            const [gx, gy] = P(i * 30 + 15, 85.5);
            glif += `<text x="${gx}" y="${gy}" fill="${COL[elemento(i)]}" font-size="${i === s ? 11 : 9.5}" text-anchor="middle" dominant-baseline="central"${i === s ? ' font-weight="700"' : ''}>${GLIFO[i]}</text>`;
            const [c1, d1] = P(i * 30 + a * 7, 36), [c2, d2] = P(i * 30 + a * 7, 72);
            casas += `<line x1="${c1}" y1="${d1}" x2="${c2}" y2="${d2}" stroke="rgba(255,255,255,${i % 3 ? .09 : .24})" stroke-width="${i % 3 ? .6 : 1}"/>`;
          }
          for (let g = 0; g < 360; g += 5) { const [x1, y1] = P(g, 72), [x2, y2] = P(g, g % 30 ? 70.5 : 68.5); marcas += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(255,255,255,.3)" stroke-width=".5"/>`; }
          let asp = '';
          for (let i = 0; i < pl.length; i++) for (let j = i + 1; j < pl.length; j++) {
            let d = Math.abs(pl[i][2] - pl[j][2]) % 360; if (d > 180) d = 360 - d;
            const tipo = [[120, '#7fb8ff'], [60, '#8fe0a8'], [90, '#ff8a8a'], [180, '#ff8a8a']].find(([g]) => Math.abs(d - g) <= 14);
            if (!tipo) continue;
            const [x1, y1] = P(pl[i][2], 34), [x2, y2] = P(pl[j][2], 34);
            asp += `<line class="t-asp" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${tipo[1]}" stroke-width="1" stroke-opacity=".85"/>`;
          }
          const pts = pl.map(([k, g, deg, col]) => { const [px, py] = P(deg, 56), [tx, ty] = P(deg, 34), [ox, oy] = P(deg, 76);
            return `<g class="t-pl${k ? ' t-p-' + k : ''}"><line x1="${tx}" y1="${ty}" x2="${ox}" y2="${oy}" stroke="${col}" stroke-opacity=".28" stroke-width=".6"/><circle class="t-halo" cx="${px}" cy="${py}" r="11" fill="${col}" fill-opacity=".16"/><circle cx="${px}" cy="${py}" r="7.4" fill="#170f33" stroke="${col}" stroke-width="1.1"/><text x="${px}" y="${py}" fill="${col}" font-size="${g.length > 1 ? 5.6 : 8.5}" font-weight="700" text-anchor="middle" dominant-baseline="central">${g}</text></g>`; }).join('');
          return `<svg viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="99" fill="#140c30"/><g class="t-giro">
            <circle cx="100" cy="100" r="97.5" fill="none" stroke="rgba(246,220,128,.7)" stroke-width="1.1"/><circle cx="100" cy="100" r="99.5" fill="none" stroke="rgba(246,220,128,.25)" stroke-width=".5"/>
            ${banda}${glif}${marcas}${casas}<circle cx="100" cy="100" r="36" fill="rgba(8,5,22,.7)" stroke="rgba(246,220,128,.35)" stroke-width=".8"/>${asp}${pts}</g></svg>`;
        };
        c.innerHTML = `<div class="ui t-astro"><div class="ui-barra"><b>Tu cielo</b><span>Trismosim · hola, Ana</span></div>
          <div class="t-hoy"><span class="t-fase" aria-hidden="true"></span><div><b>Luna creciente en Piscis</b><small>64 % iluminada · día para empezar</small></div><span class="t-chip">Hoy</span></div>
          <div class="t-rueda">${rueda(4, 2, 1, 134)}</div>
          <div class="t-tres" role="group" aria-label="Sol, Luna y Ascendente">
            <button type="button" data-p="sol"><i>☉</i><small>Sol · <span class="t-el-sol">Fuego</span></small><b class="t-sol">Leo</b></button>
            <button type="button" data-p="luna"><i>☽</i><small>Luna · <span class="t-el-luna">Aire</span></small><b class="t-luna">Géminis</b></button>
            <button type="button" data-p="asc"><i>AC</i><small>Asc. · <span class="t-el-asc">Tierra</span></small><b class="t-asc">Tauro</b></button></div>
          <form class="d-nueva t-fecha"><input type="date" value="1990-08-12" min="1930-01-01" max="2025-12-31" aria-label="Fecha de nacimiento"><button type="submit">Calcular</button></form>
          <div class="t-lec"><div class="t-tabs" role="tablist"><button type="button" role="tab" data-t="hoy" aria-selected="true">Hoy</button><button type="button" role="tab" data-t="amor" aria-selected="false">Amor</button><button type="button" role="tab" data-t="trabajo" aria-selected="false">Trabajo</button></div>
            <p class="t-lectura" aria-live="polite">Elige tu fecha de nacimiento y pulsa calcular.</p>
            <div class="t-medidores"><span>Amor<i style="--v:72"></i></span><span>Trabajo<i style="--v:58"></i></span><span>Energía<i style="--v:84"></i></span></div></div>
          <div class="t-consulta"><span class="t-ava" aria-hidden="true">M</span><div><b>Consulta con Mar</b><small>Astróloga · 60 min · 60 €</small></div><button type="button" class="d-consulta">Reservar</button></div></div>`;
        let carta = null, pest = 'hoy', turno = 0;
        const lec = c.querySelector('.t-lectura'), btn = c.querySelector('.t-fecha button');
        const leer = () => {
          if (!carta) return;
          const el = elemento(carta.s);
          lec.innerHTML = `<b>${SIG[carta.s]} · ${NOMBRE_EL[el].toLowerCase()}.</b> ${LEC[el][pest]}`;
          lec.classList.remove('lista'); void lec.offsetWidth; lec.classList.add('lista');
        };
        c.querySelector('.t-tabs').addEventListener('click', (e) => {
          const b = e.target.closest('[data-t]'); if (!b) return;
          pest = b.dataset.t; c.querySelectorAll('.t-tabs button').forEach(t => t.setAttribute('aria-selected', String(t === b)));
          if (carta) leer(); else lec.textContent = 'Calcula tu carta para ver la lectura de ' + (pest === 'hoy' ? 'hoy' : pest) + '.';
        });
        c.querySelector('.t-tres').addEventListener('click', (e) => {
          const b = e.target.closest('[data-p]'); if (!b) return;
          const sel = !b.classList.contains('sel');
          c.querySelectorAll('.t-tres button').forEach(t => t.classList.toggle('sel', sel && t === b));
          c.querySelectorAll('.t-pl').forEach(g => g.classList.toggle('apagado', sel && !g.classList.contains('t-p-' + b.dataset.p)));
        });
        c.querySelector('form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const inp = c.querySelector('input'), v = inp.value;
          if (!v) { inp.classList.remove('vacia'); void inp.offsetWidth; inp.classList.add('vacia'); lec.textContent = 'Falta la fecha de nacimiento.'; return; }
          const mio = ++turno;
          const [y, m, d] = v.split('-').map(Number), s = solDe(m, d), h = (y * 31 + m * 17 + d * 7) % 144;
          const l = h % 12, a = (h * 5 + 3) % 12;
          btn.textContent = 'Calculando…'; btn.classList.add('calcula'); lec.textContent = 'Leyendo las posiciones de los planetas…';
          await espera(650); if (mio !== turno) return;
          btn.textContent = 'Calcular'; btn.classList.remove('calcula');
          carta = { s, l, a };
          const r = c.querySelector('.t-rueda'); r.innerHTML = rueda(s, l, a, h); r.classList.remove('gira'); void r.offsetWidth; r.classList.add('gira');
          c.querySelectorAll('.t-tres button').forEach(t => t.classList.remove('sel'));
          [['sol', s], ['luna', l], ['asc', a]].forEach(([k, i]) => { c.querySelector('.t-' + k).textContent = SIG[i]; c.querySelector('.t-el-' + k).textContent = NOMBRE_EL[elemento(i)]; });
          c.querySelectorAll('.t-medidores i').forEach((m2, i) => m2.style.setProperty('--v', 40 + (h * (i + 3) * 7) % 58));
          leer();
          x.pista('Lectura de ejemplo: en la app real la carta la interpreta la astróloga.'); x.hecho();
        });
        c.querySelector('.d-consulta').addEventListener('click', (e) => {
          const b = e.currentTarget; b.textContent = 'Reservada'; b.disabled = true;
          c.querySelector('.t-consulta small').textContent = 'Martes 18:00 · ficticio';
          c.querySelector('.t-consulta').classList.add('ok'); x.hecho();
        });
      },
    },

    /* ---------- NovaLearn: camino de lecciones, comprobar respuesta, vidas, tutora IA y certificado ---------- */
    novalearn: {
      pista: 'Elige una respuesta y pulsa Comprobar: Nova te corrige al momento.',
      pintar(c, x) {
        const LEC = ['Qué es un flujo', 'Disparadores y acciones', 'Conectar WhatsApp', 'Respuestas con IA', 'Proyecto final'];
        const PREG = [
          ['¿Qué activa un flujo de WhatsApp?', ['Cada mensaje entrante', 'Una hora fija del día', 'Abrir la aplicación'], 0, 'Casi: lo dispara cada mensaje que entra, no la hora.', 'Cada mensaje entrante dispara el flujo.'],
          ['¿Qué necesita la IA para responder bien?', ['Más emojis', 'Contexto del negocio', 'Respuestas muy largas'], 1, 'Sin horarios, precios ni tono, la IA improvisa.', 'Con contexto, la IA responde como tu equipo.'],
        ];
        let actual = 2, q = 0, xp = 340, vidas = 3, elegida = null, fase = 'elige';
        const R = 20, CIRC = 2 * Math.PI * R;
        const svg = (d, f = 'none') => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="${f}"/></svg>`;
        const FUEGO = svg('M12 22c4 0 7-2.7 7-6.8 0-3.3-2-5.6-3.6-7.4-.4 1.6-1.4 2.7-2.6 3.2C13 7.6 11.5 4.6 9 2c.3 3-1.3 5-2.7 6.6C5 10.1 5 11.6 5 13.2 5 18.5 8 22 12 22z', 'currentColor');
        const GEMA = svg('M6 3h12l4 6-10 12L2 9zM2 9h20M9 3l3 18M15 3l-3 18', 'currentColor');
        const CORAZON = svg('M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z', 'currentColor');
        c.innerHTML = `<div class="ui nl">
          <div class="ui-barra"><b>Hola, Ana</b><span>NovaLearn · tu curso</span></div>
          <div class="nl-curso">
            <div class="nl-anillo"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="${R}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="5"/><circle class="nl-aro" cx="24" cy="24" r="${R}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="${CIRC.toFixed(1)}" transform="rotate(-90 24 24)"/></svg><b class="nl-pct">40 %</b></div>
            <div class="nl-datos"><small>Nivel 2 · Automatización con IA</small>
              <div class="nl-stats"><span class="s-racha" title="Racha">${FUEGO}<b class="nl-racha">5</b></span><span class="s-xp" title="Experiencia">${GEMA}<b class="nl-xp">340</b></span><span class="s-vidas" title="Vidas">${CORAZON}<b class="nl-vidas">3</b></span></div></div>
          </div>
          <ol class="nl-camino" aria-label="Lecciones"></ol>
          <section class="nl-preg" aria-live="polite"></section>
          <div class="nl-pie"><div class="nl-tutor"><i class="nl-orbe" aria-hidden="true"><b></b><b></b></i><p><b>Nova · tutora IA</b><span>Lee la pregunta y elige una respuesta.</span></p></div>
            <button type="button" class="nl-accion" disabled>Comprobar</button></div></div>`;
        const camino = c.querySelector('.nl-camino'), preg = c.querySelector('.nl-preg'), pie = c.querySelector('.nl-pie'), tutor = c.querySelector('.nl-tutor span'), accion = c.querySelector('.nl-accion');
        const dice = (t, tono = '') => { tutor.textContent = t; pie.className = 'nl-pie' + (tono ? ' ' + tono : ''); };
        function pinta(sube) {
          camino.innerHTML = LEC.map((t, i) => `<li class="${i < actual ? 'hecha' : i === actual ? 'actual' : ''}${sube && i === actual - 1 ? ' recien' : ''}${i === LEC.length - 1 ? ' trofeo' : ''}" title="${t}"><span>${i < actual ? '✓' : i === LEC.length - 1 ? '★' : i + 1}</span></li>`).join('');
          const pct = Math.round(actual / LEC.length * 100);
          c.querySelector('.nl-pct').textContent = pct + ' %';
          c.querySelector('.nl-aro').style.strokeDashoffset = (CIRC * (1 - pct / 100)).toFixed(1);
          if (q < PREG.length) {
            preg.innerHTML = `<header><small>Lección ${actual + 1} · ${LEC[actual]}</small><span class="nl-segs">${PREG.map((_, i) => `<i class="${i < q ? 'ok' : i === q ? 'va' : ''}"></i>`).join('')}</span></header><p>${PREG[q][0]}</p>
              <div class="nl-ops" role="radiogroup">${PREG[q][1].map((o, i) => `<button type="button" role="radio" aria-checked="false" data-i="${i}"><i>${'ABC'[i]}</i>${o}</button>`).join('')}</div>`;
            elegida = null; fase = 'elige'; accion.disabled = true; accion.textContent = 'Comprobar'; accion.className = 'nl-accion';
          } else {
            preg.style.minHeight = preg.offsetHeight + 'px';
            preg.innerHTML = `<div class="nl-fin"><div class="nl-cert"><i class="nl-sello" aria-hidden="true">★</i><small>Certificado de progreso</small><b>Automatización con IA</b><span>Ana · Nivel 2 · 4 de 5 lecciones · ${xp} XP</span></div></div>`;
            fase = 'fin'; accion.disabled = false; accion.textContent = 'Descargar certificado'; accion.className = 'nl-accion fin';
            dice('¡Enhorabuena! Proyecto final desbloqueado.', 'bien');
          }
        }
        preg.addEventListener('click', (e) => {
          const b = e.target.closest('.nl-ops button'); if (!b || b.disabled || fase !== 'elige') return;
          preg.querySelectorAll('.nl-ops button').forEach(o => { o.classList.toggle('sel', o === b); o.setAttribute('aria-checked', String(o === b)); });
          elegida = Number(b.dataset.i); accion.disabled = false;
        });
        accion.addEventListener('click', () => {
          if (fase === 'fin') { accion.textContent = 'Certificado listo (demo) ✓'; accion.disabled = true; x.hecho(); return; }
          if (fase === 'elige' && elegida !== null) {
            const [, , ok, mal, bien] = PREG[q], b = preg.querySelector(`[data-i="${elegida}"]`);
            if (elegida === ok) {
              fase = 'bien'; b.classList.replace('sel', 'bien');
              const mas = document.createElement('em'); mas.className = 'nl-mas'; mas.textContent = '+20 XP'; b.append(mas);
              contar(c.querySelector('.nl-xp'), xp, xp + 20, v => String(v)); xp += 20;
              dice('¡Correcto! ' + bien, 'bien'); accion.textContent = 'Continuar'; accion.className = 'nl-accion bien';
            } else {
              fase = 'mal'; b.classList.replace('sel', 'mal'); b.disabled = true;
              vidas--; const v = c.querySelector('.s-vidas'); v.classList.remove('pierde'); void v.offsetWidth; v.classList.add('pierde');
              c.querySelector('.nl-vidas').textContent = vidas;
              dice(vidas > 0 ? mal : mal + ' Sin vidas: se recargan solas (demo).', 'mal'); accion.textContent = 'Entendido'; accion.className = 'nl-accion mal';
              if (vidas <= 0) { vidas = 3; setTimeout(() => { c.querySelector('.nl-vidas').textContent = vidas; }, 900); }
            }
            return;
          }
          if (fase === 'mal') {
            preg.querySelectorAll('.nl-ops button').forEach(o => { o.classList.remove('sel'); o.setAttribute('aria-checked', 'false'); });
            elegida = null; fase = 'elige'; accion.disabled = true; accion.textContent = 'Comprobar'; accion.className = 'nl-accion';
            dice('Prueba otra opción.'); return;
          }
          if (fase === 'bien') {
            q++; actual++; pinta(true);
            if (q >= PREG.length) c.querySelector('.nl-racha').textContent = '6';
            else dice('Lección superada. Siguiente pregunta.');
            x.pista(q < PREG.length ? 'Lección superada: el progreso avanza solo.' : 'Curso casi completo. El tutor corrige cada respuesta.'); x.hecho();
          }
        });
        pinta(false);
      },
    },

    /* ---------- Sell2Auto: bandeja unificada, la IA contesta, puntúa y programa el seguimiento ---------- */
    ventas: {
      pista: 'Toca un contacto con mensaje nuevo: la IA contesta, lo puntúa y programa el seguimiento.',
      pintar(c, x) {
        const IC = {
          wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2z" fill="currentColor"/><path d="M9 8.3c.3-.4.7-.4 1-.1l.8 1.6c.1.3 0 .6-.2.8l-.5.5c.5 1.1 1.4 2 2.6 2.6l.5-.5c.2-.2.5-.3.8-.2l1.6.8c.3.2.4.6.1 1-.5.7-1.3 1.1-2.2.8a8 8 0 0 1-5-5c-.2-.9.1-1.7.5-2.3z" fill="#04140b"/></svg>',
          web: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.8 3.2 2.8 13.8 0 17M12 3.5c-2.8 3.2-2.8 13.8 0 17"/></svg>',
          mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3.2" y="5.5" width="17.6" height="13" rx="3"/><path d="m4.5 7.5 7.5 5.6 7.5-5.6"/></svg>',
          inf: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 20V12M12 20V5M19 20v-5"/></svg>',
          cam: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.8H5z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/></svg>',
          ok: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
        };
        const CAN = { wa: ['WhatsApp', '#25d366'], web: ['Formulario web', '#64d2ff'], mail: ['Correo', '#ffb340'] };
        const L = [
          { n: 'Laura', col: '#ff9f0a', can: 'wa', h: '09:12', msg: '¿Hacéis tiendas online?', ia: '¡Sí! ¿Cuántos productos tienes, más o menos? Te preparo una propuesta.', et: 'E-commerce', t: 55, seg: 'Jueves 12:00', acc: 'Propuesta', fase: 1, eur: 3200 },
          { n: 'Jorge', col: '#5e5ce6', can: 'web', h: '09:40', msg: 'App de reservas para mis dos restaurantes.', ia: '¡Hola, Jorge! ¿Solo reservas o también pago en mesa?', et: 'Hostelería', t: 78, seg: 'Mañana 10:00', acc: 'Propuesta', fase: 2, eur: 8500 },
          { n: 'Marta', col: '#ff375f', can: 'mail', h: '10:05', msg: 'Necesito presupuesto para una web, es urgente.', ia: 'Perfecto, Marta. Te llamo hoy a las 17:00.', et: 'Web · urgente', t: 92, seg: 'Hoy 17:00', acc: 'Llamada', fase: 2, eur: 4900 },
          { n: 'Pablo', col: '#bf5af2', can: 'wa', h: '10:21', msg: 'Solo estoy mirando precios.', ia: '¡Claro! Te dejo nuestra guía de precios y te escribo la semana que viene.', et: 'Curioso', t: 24, seg: 'En 7 días', acc: 'Recordatorio', fase: 0, eur: 1200 },
        ];
        const FASES = [['Nuevo', 9, 14800], ['Contacto', 6, 12600], ['Propuesta', 4, 21400], ['Ganado', 3, 9800]];
        const hechos = new Set([0]);
        let sel = 0, turno = 0, calientes = 5;
        const enJuego = () => FASES.slice(0, 3).reduce((s, f) => s + f[2], 0);
        const keur = (n) => miles(Math.round(n / 100) * 100) + ' €';
        const R = 16, CIRC = 2 * Math.PI * R;
        const temp = (t) => t >= 85 ? ['Muy caliente', '#ff453a'] : t >= 65 ? ['Caliente', '#ff9f0a'] : t >= 40 ? ['Tibio', '#ffd60a'] : ['Frío', '#64d2ff'];
        c.innerHTML = `<div class="ui vt">
          <div class="ui-barra"><b>Bandeja</b><span><i class="vt-vivo"></i>Sell2Auto · IA respondiendo</span></div>
          <button type="button" class="vt-inf" aria-label="Informe de hoy">${IC.inf}</button>
          <div class="vt-kpis">
            <div><small>En juego</small><b class="vt-k-eur">${keur(enJuego())}</b></div>
            <div><small>Respuesta</small><b>38 s</b></div>
            <div><small>Calientes</small><b class="vt-k-cal">${calientes}</b></div>
          </div>
          <ul class="vt-lista" role="list"></ul>
          <section class="vt-chat" aria-label="Conversación">
            <header><span class="vt-via"></span><em class="vt-crm"><i></i><span>IA respondiendo</span></em></header>
            <div class="vt-hilo" aria-live="polite"></div>
          </section>
          <div class="vt-lead">
            <div class="vt-temp"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="${R}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="4"/><circle class="vt-aro" cx="20" cy="20" r="${R}" fill="none" stroke-width="4" stroke-linecap="round" stroke-dasharray="${CIRC.toFixed(1)}" transform="rotate(-90 20 20)"/></svg><b class="vt-num"></b></div>
            <div class="vt-datos"><span><em class="vt-et"></em><em class="vt-t"></em></span><small>${IC.cam}<b class="vt-seg"></b></small></div>
          </div>
          <ol class="vt-embudo" aria-label="Embudo de ventas">${FASES.map((f, i) => `<li data-i="${i}"><small>${f[0]}</small><b>${f[1]}</b><span>${keur(f[2])}</span></li>`).join('')}</ol>
          <div class="vt-velo" hidden></div>
          <div class="vt-hoja" role="dialog" aria-label="Informe de hoy" hidden>
            <i class="vt-asa" aria-hidden="true"></i>
            <header><b>Informe de hoy</b><small>Se envía a tu correo a las 18:00</small></header>
            <div class="vt-res"></div>
            <div class="vt-canales"></div>
            <p class="vt-top-t">Oportunidades para hoy</p>
            <ol class="vt-top"></ol>
            <button type="button" class="vt-listo">Listo</button>
          </div></div>`;
        const $ = (s) => c.querySelector(s);
        const hilo = $('.vt-hilo');
        function pintaLista() {
          $('.vt-lista').innerHTML = L.map((k, i) => {
            const nuevo = !hechos.has(i);
            return `<li><button type="button" data-i="${i}" class="${i === sel ? 'sel' : ''}${nuevo ? ' nuevo' : ''}" aria-pressed="${i === sel}" aria-label="${k.n}, ${CAN[k.can][0]}${nuevo ? ', mensaje nuevo' : ', atendido'}">
              <i class="vt-av" style="--av:${k.col}">${k.n[0]}<span class="vt-can" style="--cc:${CAN[k.can][1]}">${IC[k.can]}</span></i>
              <span class="vt-txt"><b>${k.n}</b><small>${nuevo ? k.msg : '<em>IA:</em> ' + k.ia}</small></span>
              <span class="vt-meta"><time>${k.h}</time>${nuevo ? '<i class="vt-punto"></i>' : `<i class="vt-hecho">${IC.ok}</i>`}</span></button></li>`;
          }).join('');
        }
        function pintaLead(k, listo) {
          const [nom, col] = temp(k.t);
          $('.vt-et').textContent = listo ? k.et : 'Analizando…';
          $('.vt-t').textContent = listo ? nom : '';
          $('.vt-t').style.setProperty('--tc', col);
          $('.vt-seg').textContent = listo ? `${k.seg} · ${k.acc}` : 'Buscando el mejor momento…';
          $('.vt-num').textContent = listo ? k.t : '·';
          const aro = $('.vt-aro'); aro.style.stroke = col; aro.style.strokeDashoffset = (CIRC * (1 - (listo ? k.t : 0) / 100)).toFixed(1);
          $('.vt-lead').classList.toggle('listo', listo);
          $('.vt-crm').classList.toggle('on', listo); $('.vt-crm').innerHTML = listo ? `${IC.ok}<span>En el CRM</span>` : '<i></i><span>IA respondiendo</span>';
        }
        const burbuja = (t, ia, h, extra) => `<p class="vt-b${ia ? ' ia' : ''}${extra || ''}">${ia ? '<em>IA</em>' : ''}${t}<small>${h}${ia ? ' ✓✓' : ''}</small></p>`;
        const masUno = (h) => { const [a, b] = h.split(':').map(Number); return `${String(a).padStart(2, '0')}:${String(b + 1).padStart(2, '0')}`; };
        function pintaEmbudo(sube) {
          c.querySelectorAll('.vt-embudo li').forEach((li, i) => {
            li.querySelector('b').textContent = FASES[i][1];
            li.querySelector('span').textContent = keur(FASES[i][2]);
            li.classList.remove('sube'); if (i === sube) { void li.offsetWidth; li.classList.add('sube'); }
          });
        }
        function vuela(i, fase) {
          if (quieto) return;
          const ui = $('.vt'), r0 = ui.getBoundingClientRect();
          const de = c.querySelector(`.vt-lista button[data-i="${i}"] .vt-av`).getBoundingClientRect();
          const a = c.querySelectorAll('.vt-embudo li')[fase].getBoundingClientRect();
          const f = document.createElement('i'); f.className = 'vt-ficha'; f.textContent = L[i].n[0]; f.style.setProperty('--av', L[i].col);
          f.style.left = (de.left - r0.left) + 'px'; f.style.top = (de.top - r0.top) + 'px'; ui.appendChild(f);
          const dx = a.left + a.width / 2 - de.left - de.width / 2, dy = a.top + 8 - de.top;
          f.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .55}px,${dy * .45 - 30}px) scale(.9)`, opacity: 1, offset: .55 }, { transform: `translate(${dx}px,${dy}px) scale(.45)`, opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => f.remove();
        }
        async function abre(i) {
          const mio = ++turno, k = L[i], nuevo = !hechos.has(i); sel = i;
          pintaLista();
          $('.vt-via').innerHTML = `<i class="vt-av" style="--av:${k.col}">${k.n[0]}</i><span><b>${k.n}</b><small style="--cc:${CAN[k.can][1]}">${IC[k.can]}vía ${CAN[k.can][0]}</small></span>`;
          if (!nuevo) { hilo.innerHTML = burbuja(k.msg, false, k.h) + burbuja(k.ia, true, masUno(k.h)); pintaLead(k, true); return; }
          hilo.innerHTML = burbuja(k.msg, false, k.h, ' entra'); pintaLead(k, false);
          hilo.insertAdjacentHTML('beforeend', '<p class="vt-b ia vt-dots" aria-label="La IA está escribiendo"><i></i><i></i><i></i></p>');
          await espera(1000); if (!x.vivo() || mio !== turno) return;
          hilo.querySelector('.vt-dots').remove();
          hilo.insertAdjacentHTML('beforeend', burbuja(k.ia, true, masUno(k.h), ' entra'));
          await espera(450); if (!x.vivo() || mio !== turno) return;
          pintaLead(k, true);
          await espera(550); if (!x.vivo() || mio !== turno) return;
          hechos.add(i);
          vuela(i, k.fase);
          await espera(620); if (!x.vivo()) return;
          const antes = enJuego();
          FASES[k.fase][1]++; FASES[k.fase][2] += k.eur; pintaEmbudo(k.fase);
          contar($('.vt-k-eur'), antes, enJuego(), keur);
          if (k.t >= 65) { calientes++; contar($('.vt-k-cal'), calientes - 1, calientes, String); }
          pintaLista();
          const quedan = L.length - hechos.size;
          x.pista(quedan ? `Contestado y en el embudo, con aviso ${k.seg.toLowerCase()}. Quedan ${quedan}.` : 'Todos atendidos sin tocar el móvil. Mira el informe de hoy (arriba).');
          if (!quedan) $('.vt-inf').classList.add('aviso');
          x.hecho();
        }
        /* informe diario */
        const velo = $('.vt-velo'), hoja = $('.vt-hoja');
        function pintaInforme() {
          const at = [...hechos].map(i => L[i]);
          const porCanal = Object.keys(CAN).map(k => [k, at.filter(l => l.can === k).length]);
          const max = Math.max(1, ...porCanal.map(p => p[1]));
          $('.vt-res').innerHTML = `<div><b>${at.length}/${L.length}</b><small>Atendidos</small></div><div><b>${L.length - at.length}</b><small>Pendientes</small></div><div><b>38 s</b><small>Respuesta</small></div>`;
          $('.vt-canales').innerHTML = porCanal.map(([k, n]) => `<div style="--cc:${CAN[k][1]}"><span>${IC[k]}${k === 'web' ? 'Web' : CAN[k][0]}</span><i><i style="width:${Math.round(n / max * 100)}%"></i></i><b>${n}</b></div>`).join('');
          const top = at.slice().sort((a, b) => b.t - a.t).slice(0, 3);
          $('.vt-top').innerHTML = top.map(l => { const [nom, col] = temp(l.t); return `<li><i class="vt-av" style="--av:${l.col}">${l.n[0]}</i><span><b>${l.n}</b><small>${l.acc} · ${l.seg.replace(/ \d+:\d+$/, '').toLowerCase()}</small></span><em style="--tc:${col}">${l.t}</em><strong>${keur(l.eur)}</strong></li>`; }).join('');
        }
        let cierra;
        function informe(abrir) {
          clearTimeout(cierra);
          if (abrir) {
            pintaInforme(); $('.vt-inf').classList.remove('aviso');
            velo.hidden = hoja.hidden = false; void hoja.offsetWidth;
            velo.classList.add('abierto'); hoja.classList.add('abierto'); $('.vt-listo').focus({ preventScroll: true });
            x.pista('El resumen que llega cada tarde: quién escribió, por dónde y a quién llamar primero.');
          } else {
            velo.classList.remove('abierto'); hoja.classList.remove('abierto');
            cierra = setTimeout(() => { velo.hidden = hoja.hidden = true; }, quieto ? 0 : 320);
            $('.vt-inf').focus({ preventScroll: true });
          }
        }
        $('.vt-inf').addEventListener('click', () => informe(true));
        $('.vt-listo').addEventListener('click', () => informe(false));
        velo.addEventListener('click', () => informe(false));
        hoja.addEventListener('keydown', (e) => { if (e.key === 'Escape') informe(false); });
        $('.vt-lista').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) abre(Number(b.dataset.i)); });
        abre(0);
      },
    },

    /* ---------- easylink: cartera con cadena en 3D, activo tokenizado y firma con Face ID ---------- */
    easylink: {
      pista: 'Envía, recibe, emite o cambia: confirma con Face ID y mira cómo se sella el bloque.',
      pintar(c, x) {
        let altura = 18204, saldo = 1250, pendientes = 0, hoja = null, turno = 0;
        const hex = () => '0x' + Array.from({ length: 4 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '…' + Array.from({ length: 3 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
        const euros = (v) => (v * 0.25).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        const OPS = { enviar: ['Enviar a Ana', 'Enviado a Ana', -25], recibir: ['Cobrar a Carlos', 'Recibido de Carlos', 40], emitir: ['Emitir tokens', 'Emisión de tokens', 100], cambiar: ['Cambiar a euros', 'Cambio a euros', -50] };
        const ICO = { enviar: 'M12 19V5M6 11l6-6 6 6', recibir: 'M12 5v14M6 13l6 6 6-6', emitir: 'M12 5v14M5 12h14', cambiar: 'M7 7h11l-3-3M17 17H6l3 3', copiar: 'M9 9h10v10H9zM5 15V5h10', ok: 'M5 12l5 5 9-10', cara: 'M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3M9 9v1M15 9v1M12 9v4h-1M9 16c1.7 1.3 4.3 1.3 6 0' };
        const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
        const movs = [{ t: 'Recibido de Carlos', v: 300, b: 18203 }, { t: 'Pago en Café Luna', v: -4.5, b: 18201 }];
        const bloques = [[18202, 5], [18203, 2], [18204, 4]];
        c.innerHTML = `<div class="ui ez">
          <div class="ui-barra"><b>Cartera</b><span><i class="ez-nodo"></i>Nodo sincronizado · red de pruebas</span></div>
          <div class="ez-tarjeta"><i class="ez-holo" aria-hidden="true"></i>
            <div class="ez-arriba"><span class="ez-chip" aria-hidden="true"></span><span class="ez-kyc">${svg(ICO.ok)}KYC verificado</span></div>
            <small>Saldo disponible</small><b class="ez-saldo"><span class="d-saldo">1.250</span><em>EZL</em></b><span class="ez-eur">≈ <span class="d-eur">312,50</span> € · <span class="ez-sube">+4,2 % hoy</span></span>
            <svg class="ez-linea" viewBox="0 0 120 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24 L12 22 L24 25 L36 18 L48 19 L60 13 L72 15 L84 9 L96 11 L108 5 L120 6" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>
            <button type="button" class="ez-dir" aria-label="Copiar dirección">0x7a3f…c91e ${svg(ICO.copiar)}</button></div>
          <div class="ez-acciones" role="group" aria-label="Operaciones">${Object.keys(OPS).map(k => `<button type="button" data-a="${k}"><i>${svg(ICO[k])}</i>${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>
          <div class="ez-cadena"><header><b>Cadena</b><span>bloque <span class="d-alt">18.204</span> · cada 2 s</span></header><div class="ez-bloques"></div></div>
          <div class="ez-activo"><span class="ez-act-ico" aria-hidden="true">${svg('M4 21V9l8-5 8 5v12M9 21v-6h6v6M4 21h16')}</span><div><b>Local · C/ Mayor 12</b><small>1.000 tokens · renta 5,1 % anual</small><i class="ez-barra"><i style="width:4%"></i></i></div><span class="ez-parte"><b>40</b><small>4 % tuyo</small></span></div>
          <div class="ez-movs"><b>Movimientos</b><ul aria-live="polite"></ul></div>
          <div class="ez-velo" hidden></div>
          <div class="ez-hoja" role="dialog" aria-label="Confirmar operación" hidden><i class="ez-asa"></i><small class="ez-h-tit"></small><b class="ez-h-cant"></b><span class="ez-h-det">Comisión 0,01 EZL · se sella en ~2 s</span>
            <button type="button" class="ez-firmar"><span class="ez-cara">${svg(ICO.cara)}</span><span class="ez-f-txt">Confirmar con Face ID</span></button><button type="button" class="ez-cancelar">Cancelar</button></div></div>`;
        const ul = c.querySelector('.ez-movs ul'), cad = c.querySelector('.ez-bloques'), hojaEl = c.querySelector('.ez-hoja'), velo = c.querySelector('.ez-velo'), firmar = c.querySelector('.ez-firmar');
        const fmt = (v) => (v > 0 ? '+' : '−') + miles(Math.abs(v)).replace('.5', ',50');
        function pintaMovs() {
          ul.innerHTML = movs.slice(0, 2).map(m => `<li class="${m.pend ? 'pend' : ''}${m.nuevo ? ' nuevo' : ''}"><i class="${m.v > 0 ? 'mas' : 'menos'}">${svg(ICO[m.v > 0 ? 'recibir' : 'enviar'])}</i><span>${m.t}<small>${m.pend ? `pendiente · ${m.tx}` : `bloque #${miles(m.b)}`}</small></span><b>${fmt(m.v)} EZL</b></li>`).join('');
          movs.forEach(m => { m.nuevo = false; });
        }
        function pintaCadena(nuevo) {
          cad.innerHTML = bloques.map(([n, t], k) => `<span class="ez-cubo${nuevo && k === bloques.length - 1 ? ' nuevo' : ''}"><i class="cara-sup"></i><i class="cara-lat"></i><b>#${String(n).slice(-3)}</b><em>${t} tx</em></span>`).join('') + `<span class="ez-cubo ez-pool${pendientes ? ' con' : ''}"><i class="cara-sup"></i><i class="cara-lat"></i><b>${pendientes || '·'}</b><em>${pendientes ? 'en cola' : 'libre'}</em></span>`;
        }
        const cerrar = () => { hoja = null; turno++; hojaEl.classList.remove('abierta'); velo.classList.remove('abierto'); setTimeout(() => { if (!hoja) { hojaEl.hidden = true; velo.hidden = true; } }, 320); };
        c.querySelector('.ez-acciones').addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) return;
          const k = b.dataset.a, [tit, , v] = OPS[k];
          if (saldo + v < 0) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); x.pista('Saldo insuficiente para esta operación.'); return; }
          hoja = k; turno++;
          hojaEl.querySelector('.ez-h-tit').textContent = tit;
          hojaEl.querySelector('.ez-h-cant').textContent = `${fmt(v)} EZL`;
          hojaEl.classList.toggle('entra', v > 0);
          firmar.classList.remove('escanea', 'ok'); firmar.querySelector('.ez-f-txt').textContent = 'Confirmar con Face ID';
          hojaEl.hidden = false; velo.hidden = false; void hojaEl.offsetWidth; hojaEl.classList.add('abierta'); velo.classList.add('abierto');
        });
        velo.addEventListener('click', cerrar);
        c.querySelector('.ez-cancelar').addEventListener('click', cerrar);
        firmar.addEventListener('click', async () => {
          if (!hoja || firmar.classList.contains('escanea')) return;
          const mio = ++turno, k = hoja, [, t, v] = OPS[k];
          firmar.classList.add('escanea'); firmar.querySelector('.ez-f-txt').textContent = 'Mirando…';
          await espera(650); if (mio !== turno || !x.vivo()) return;
          firmar.classList.replace('escanea', 'ok'); firmar.querySelector('.ez-f-txt').textContent = 'Firmado';
          await espera(300); if (mio !== turno || !x.vivo()) return;
          cerrar();
          saldo += v;
          contar(c.querySelector('.d-saldo'), saldo - v, saldo, miles); c.querySelector('.d-eur').textContent = euros(saldo);
          const m = { t, v, pend: true, nuevo: true, tx: hex() }; movs.unshift(m); pendientes++; pintaMovs(); pintaCadena(false);
          await espera(1100); if (!x.vivo()) return;
          altura++; bloques.push([altura, 1]); bloques.shift(); pendientes--;
          m.pend = false; m.b = altura; pintaMovs(); pintaCadena(true);
          c.querySelector('.d-alt').textContent = miles(altura);
          x.pista(`Operación ${m.tx} sellada en el bloque #${miles(altura)}: ya no se puede alterar.`); x.hecho();
        });
        c.querySelector('.ez-dir').addEventListener('click', (e) => {
          const b = e.currentTarget; b.classList.add('copiada'); b.firstChild.textContent = 'Dirección copiada ';
          setTimeout(() => { b.classList.remove('copiada'); b.firstChild.textContent = '0x7a3f…c91e '; }, 1300);
        });
        pintaMovs(); pintaCadena(false);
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
          { n: 'Macetero', p: 18, g: 64, h: '2 h 10 min', ico: 'M6 7h20l-3 19H9zM5 7h22', f: t => ({ w: 74 + t * 34, d: 64 + t * 30, r: 0, cp: HEX }) },
          { n: 'Jarrón', p: 22, g: 82, h: '2 h 45 min', ico: 'M12 4h8v3c4 3 6 7 6 11s-3 9-10 9-10-5-10-9 2-8 6-11z', f: t => { const w = 56 + Math.sin(t * Math.PI * .9 + .25) * 30; return { w, d: w, r: t * 90, cp: 'none', br: '9%' }; } },
          { n: 'Figura', p: 26, g: 95, h: '3 h 20 min', ico: 'M16 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM7 27c0-6 4-10 9-10s9 4 9 10z', f: t => { if (t < .14) return { w: 86, d: 86, r: 0, cp: OCT }; const k = (t - .57) / .43; const w = Math.max(26, 108 * Math.sqrt(Math.max(0, 1 - k * k))); return { w, d: w, r: t * 45, cp: OCT }; } },
        ];
        /* nombre, factor de precio, descripción, densidad, temperatura boquilla, temperatura cama */
        const MAT = [['PLA', 1, 'Mate', 1, 210, 60], ['PETG', 1.2, 'Resistente', 1.05, 235, 80], ['Resina', 1.6, 'Detalle fino', 1.15, 0, 0]];
        const COL = [['Lila', '#9b7bff'], ['Grafito', '#4a505e'], ['Marfil', '#efe9dc'], ['Coral', '#ff7a6b']];
        const N = 34, PASO = 3;
        let mo = 0, ma = 1, co = 0, ocupado = false, turno = 0;
        c.innerHTML = `<div class="ui p3">
            <div class="ui-barra"><b>Print3D</b><span>Pedido nuevo · impresión a demanda</span></div>
            <div class="p3-visor" aria-label="Vista 3D de la pieza">
              <div class="p3-escena"><div class="p3-inclina"><div class="p3-gira">
                <div class="p3-cama"></div><div class="p3-pieza"></div>
              </div><div class="p3-boquilla" hidden><i></i></div></div></div>
              <span class="p3-chip d-est">Vista previa</span>
              <div class="p3-hud"><span>Boquilla <b class="p3-tb">235 °C</b></span><span>Cama <b class="p3-tc">80 °C</b></span></div>
              <span class="p3-girar" aria-hidden="true">⟲ Arrastra para girar</span>
              <div class="p3-barra" hidden><i></i></div>
            </div>
            <div class="p3-producto"><span><b class="p3-nom">Macetero</b><small class="p3-sub"></small></span><b class="d-precio">21,60 €</b></div>
            <div class="p3-modelos" role="group" aria-label="Modelo" data-g="Modelo">${MOD.map((m, i) => `<button type="button" data-i="${i}" aria-pressed="${i === mo}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="${m.ico}"/></svg>${m.n}</button>`).join('')}</div>
            <div class="p3-seg p3-mat" role="group" aria-label="Material" data-g="Material">${MAT.map((m, i) => `<button type="button" data-i="${i}" aria-pressed="${i === ma}">${m[0]}<small>${m[2]}</small></button>`).join('')}</div>
            <div class="p3-colores" role="group" aria-label="Color" data-g="Color">${COL.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${i === co}" aria-label="${o[0]}" style="--col:${o[1]}"></button>`).join('')}<span class="p3-col-n">Lila</span></div>
            <dl class="p3-specs"><div><dt>Peso</dt><dd class="p3-peso"></dd></div><div><dt>Taller</dt><dd class="d-fab">Al pedir</dd></div><div><dt>Entrega</dt><dd>48 h</dd></div></dl>
            <button type="button" class="p3-pedir d-pedir">Pedir · <span class="d-precio2">21,60 €</span></button></div>`;
        const pieza = c.querySelector('.p3-pieza'), est = c.querySelector('.d-est'), boq = c.querySelector('.p3-boquilla');
        const barra = c.querySelector('.p3-barra'), pedir = c.querySelector('.d-pedir'), visor = c.querySelector('.p3-visor'), raiz = c.querySelector('.p3');
        let capas = [];
        const construye = () => {
          const f = MOD[mo].f;
          pieza.innerHTML = Array.from({ length: N }, (_, i) => {
            const t = i / (N - 1), s = f(t);
            return `<i style="--w:${s.w.toFixed(1)}px;--d:${s.d.toFixed(1)}px;--z:${(i * PASO + 2).toFixed(1)}px;--r:${s.r.toFixed(1)}deg;--luz:${(.62 + t * .38).toFixed(2)};clip-path:${s.cp};border-radius:${s.br || 0}"></i>`;
          }).join('');
          capas = [...pieza.children];
        };
        const temps = (b, k) => { const m = MAT[ma]; c.querySelector('.p3-tb').textContent = m[4] ? `${Math.round(m[4] * b)} °C` : 'UV 405 nm'; c.querySelector('.p3-tc').textContent = m[5] ? `${Math.round(m[5] * k)} °C` : '—'; };
        const pinta = () => {
          const precio = euros(MOD[mo].p * MAT[ma][1]);
          c.querySelector('.d-precio').textContent = precio; c.querySelector('.d-precio2').textContent = precio;
          c.querySelector('.p3-nom').textContent = MOD[mo].n;
          c.querySelector('.p3-sub').textContent = `${MAT[ma][0]} · ${COL[co][0]} · ${MOD[mo].h}`;
          c.querySelector('.p3-col-n').textContent = COL[co][0];
          c.querySelector('.p3-peso').textContent = Math.round(MOD[mo].g * MAT[ma][3]) + ' g';
          visor.style.setProperty('--tinta', COL[co][1]);
          temps(1, 1);
        };
        /* Arrastrar para girar e inclinar la vista. */
        let arr = null, giro = 0, inc = 62;
        visor.addEventListener('pointerdown', (e) => { arr = { x: e.clientX, y: e.clientY, g: giro, i: inc }; visor.setPointerCapture(e.pointerId); visor.classList.add('arrastra', 'tocado'); });
        visor.addEventListener('pointermove', (e) => {
          if (!arr) return;
          giro = arr.g + (e.clientX - arr.x) * .6; inc = Math.max(35, Math.min(80, arr.i - (e.clientY - arr.y) * .3));
          visor.style.setProperty('--giro-u', giro + 'deg'); visor.style.setProperty('--inc', inc + 'deg');
        });
        const suelta = () => { arr = null; visor.classList.remove('arrastra'); };
        visor.addEventListener('pointerup', suelta); visor.addEventListener('pointercancel', suelta);
        const termina = (texto) => {
          ocupado = false; raiz.classList.remove('p3-ocupado'); boq.hidden = true; barra.hidden = true;
          pedir.innerHTML = `Pedir · <span class="d-precio2">${euros(MOD[mo].p * MAT[ma][1])}</span>`; pedir.classList.remove('cancelar');
          est.textContent = texto; temps(1, 1);
        };
        c.addEventListener('click', async (e) => {
          const b = e.target.closest('.p3-modelos button, .p3-mat button, .p3-colores button');
          if (b) {
            if (ocupado) return;
            const g = b.parentElement.dataset.g, i = Number(b.dataset.i);
            if (g === 'Modelo') { mo = i; construye(); } else if (g === 'Material') ma = i; else co = i;
            b.parentElement.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
            pieza.classList.remove('impresa', 'imprimiendo'); est.textContent = 'Vista previa';
            pinta(); return;
          }
          if (!e.target.closest('.d-pedir')) return;
          if (ocupado) { turno++; capas.forEach(k => k.classList.remove('puesta')); pieza.classList.remove('imprimiendo'); termina('Impresión cancelada · sin cargo'); return; }
          const mio = ++turno;
          ocupado = true; raiz.classList.add('p3-ocupado'); pedir.textContent = 'Cancelar impresión'; pedir.classList.add('cancelar');
          capas.forEach(k => k.classList.remove('puesta')); pieza.classList.add('imprimiendo'); pieza.classList.remove('impresa');
          for (let k = 1; k <= 6; k++) { est.textContent = 'Laminando y calentando…'; temps(.5 + k / 12, .5 + k / 12); await espera(150); if (!x.vivo() || mio !== turno) return; }
          c.querySelector('.d-fab').textContent = 'Lucena';
          boq.hidden = false; barra.hidden = false;
          for (let i = 0; i < N; i++) {
            capas[i].classList.add('puesta');
            boq.style.setProperty('--z', (i * PASO + 4) + 'px');
            barra.style.setProperty('--p', ((i + 1) / N * 100).toFixed(1) + '%');
            est.textContent = `Imprimiendo · capa ${i + 1} de ${N}`;
            await espera(110); if (!x.vivo() || mio !== turno) return;
          }
          pieza.classList.remove('imprimiendo'); pieza.classList.add('impresa');
          boq.hidden = true; barra.hidden = true; est.textContent = 'Control de calidad…';
          await espera(700); if (!x.vivo() || mio !== turno) return;
          termina('Listo · en reparto (ficticio)');
          x.pista('Del pedido a la impresora más cercana, con el precio calculado al momento.'); x.hecho();
        });
        construye(); pinta();
      },
    },

    /* ---------- El Archivo de Ozain: del relato al Reel / Short / vídeo de YouTube con voz y subtítulos ---------- */
    archivo: {
      pista: 'Previsualiza el vídeo, cambia de formato y exporta las versiones para Instagram y YouTube.',
      pintar(c, x) {
        const TXT = 'Aquella casa tenía un pasillo que nadie medía igual dos veces. Por la mañana eran doce pasos; por la noche, a veces, trece. Mi abuela decía que la casa respiraba, y que solo había que aprender a esperar.';
        const LINEAS = TXT.split(/(?<=[.;,])\s+/).map(l => l.split(' '));
        const N = LINEAS.flat().length, SEG = 0.42;
        let voz = 'Lucía', fmt = 'reel', sonando = false, i = 0, turno = 0, pub = 0, publicados = 18;
        const reloj = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
        const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true"${extra}>${d}</svg>`;
        const IG = svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="7" r="1.2" fill="currentColor"/>');
        const YT = svg('<rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="currentColor"/><path d="M10 9v6l5-3z" fill="#111"/>');
        const PLAY = '<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/>', PAUSA = '<rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/>';
        const ESCENA = `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="100" height="100" fill="#3a2417"/><rect width="100" height="58" fill="#4d2f1d"/><rect width="100" height="30" fill="#5c3822"/>
          <circle cx="73" cy="24" r="17" fill="#f6e7c8" fill-opacity=".1"/><circle cx="73" cy="24" r="8.5" fill="#f6e7c8"/><circle cx="76.5" cy="21.5" r="7.5" fill="#5c3822"/>
          <g fill="#f6e7c8"><circle cx="14" cy="14" r=".8"/><circle cx="30" cy="9" r=".6"/><circle cx="48" cy="18" r=".7"/><circle cx="88" cy="44" r=".6"/><circle cx="22" cy="34" r=".5"/><circle cx="58" cy="6" r=".5"/></g>
          <path d="M0 74C18 64 34 66 50 70S82 62 100 66V100H0Z" fill="#2a190f"/>
          <path d="M30 58l20-17 20 17v28H30z" fill="#150c07"/><rect x="58" y="42" width="5" height="10" fill="#150c07"/><path d="M26 59l24-21 24 21" fill="none" stroke="#150c07" stroke-width="2.5"/>
          <rect class="ac-ventana" x="36" y="62" width="8" height="8" rx=".8" fill="#ffc46b"/><rect class="ac-ventana v2" x="56" y="62" width="8" height="8" rx=".8" fill="#ffc46b"/><rect x="46" y="72" width="8" height="14" rx="1" fill="#2a190f"/>
          <path d="M0 86C30 80 70 80 100 86V100H0Z" fill="#1c110a"/></svg>`;
        c.innerHTML = `<div class="ui ac">
          <div class="ui-barra"><b>Autocast</b><span>El Archivo de Ozain · estudio</span></div>
          <div class="ac-formato" role="group" aria-label="Formato"><button type="button" data-f="reel" class="sel" aria-pressed="true">${IG}Reel · Short</button><button type="button" data-f="yt" aria-pressed="false">${YT}YouTube</button></div>
          <div class="ac-visor"><div class="ac-fondo">${ESCENA}</div>
            <div class="ac-video reel" role="button" tabindex="0" aria-label="Reproducir vista previa">
              <div class="ac-escena">${ESCENA}</div>
              <div class="ac-cab-v"><small>Relato 07</small><b>La casa que respiraba</b></div>
              <p class="ac-sub" aria-live="off"></p>
              <div class="ac-social" aria-hidden="true"><span>${svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor"/>')}<em class="d-likes">0</em></span><span>${svg('<path d="M4 5h16v11H9l-5 4z" fill="currentColor"/>')}<em class="d-com">0</em></span><span>${svg('<path d="M4 12l16-8-6 16-3-6z" fill="currentColor"/>')}</span></div>
              <span class="ac-cuenta">@elarchivodeozain</span>
              <i class="ac-prog" aria-hidden="true"><i></i></i>
              <span class="ac-play" aria-hidden="true">${svg(PLAY, ' fill="currentColor"')}</span>
            </div></div>
          <div class="ac-fila"><div class="ac-voces" role="group" aria-label="Voz"><button type="button" class="sel" aria-pressed="true" data-v="Lucía"><i>L</i>Lucía</button><button type="button" aria-pressed="false" data-v="Mateo"><i>M</i>Mateo</button></div><span class="ac-dur">0:00 / ${reloj(N * SEG)}</span></div>
          <button type="button" class="ac-publicar"><span>Exportar para Instagram y YouTube</span></button>
          <div class="ac-stats"><div><small>${IG}Instagram</small><b class="d-ig">Reel</b><em class="e-ig">1080×1920</em></div><div><small>${YT}YouTube</small><b class="d-yt">Vídeo</b><em class="e-yt">1920×1080</em></div><div><small>Relatos</small><b class="d-rel">18/72</b><em>en vídeo</em></div></div></div>`;
        const video = c.querySelector('.ac-video'), sub = c.querySelector('.ac-sub'), prog = c.querySelector('.ac-prog i'), playI = c.querySelector('.ac-play'), pubB = c.querySelector('.ac-publicar');
        function pinta() {
          let acum = 0, n = 0;
          for (; n < LINEAS.length - 1; n++) { if (i < acum + LINEAS[n].length) break; acum += LINEAS[n].length; }
          sub.innerHTML = LINEAS[n].map((p, k) => `<span class="${acum + k < i - 1 ? 'leida' : acum + k === i - 1 ? 'ahora' : ''}">${p}</span>`).join(' ');
          prog.style.width = (i / N * 100) + '%';
          c.querySelector('.ac-dur').textContent = `${reloj(i * SEG)} / ${reloj(N * SEG)}`;
        }
        const estado = () => { c.querySelector('.ac').classList.toggle('sonando', sonando); playI.innerHTML = svg(sonando ? PAUSA : PLAY, ' fill="currentColor"'); video.setAttribute('aria-label', sonando ? 'Pausar vista previa' : 'Reproducir vista previa'); };
        async function reproducir() {
          const mio = ++turno;
          if (i >= N) i = 0;
          while (sonando && mio === turno && i < N) { i++; pinta(); await espera(voz === 'Mateo' ? 260 : 210); if (!x.vivo()) return; }
          if (mio === turno && i >= N) { sonando = false; estado(); x.pista('Guion, voz, subtítulos y montaje generados por IA y revisados a mano.'); x.hecho(); }
        }
        const alterna = () => { sonando = !sonando; estado(); if (sonando) reproducir(); };
        video.addEventListener('click', alterna);
        video.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); alterna(); } });
        c.querySelector('.ac-formato').addEventListener('click', (e) => {
          const b = e.target.closest('[data-f]'); if (!b) return; fmt = b.dataset.f;
          c.querySelectorAll('.ac-formato button').forEach(o => { o.classList.toggle('sel', o === b); o.setAttribute('aria-pressed', String(o === b)); });
          video.classList.toggle('reel', fmt === 'reel'); video.classList.toggle('yt', fmt === 'yt');
        });
        c.querySelector('.ac-voces').addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) return; voz = b.dataset.v;
          c.querySelectorAll('.ac-voces button').forEach(o => { o.classList.toggle('sel', o === b); o.setAttribute('aria-pressed', String(o === b)); });
          c.querySelector('.ac').classList.toggle('grave', voz === 'Mateo');
        });
        const texto = (t) => { pubB.querySelector('span').textContent = t; };
        pubB.addEventListener('click', async () => {
          if (pubB.classList.contains('hecho')) return;
          if (pubB.classList.contains('va')) { pub++; pubB.classList.remove('va'); pubB.style.setProperty('--p', 0); texto('Cancelada · toca para repetir'); return; }
          const mio = ++pub; pubB.classList.add('va');
          const pasos = [[`Renderizando con voz de ${voz}…`, 35], ['Montando Reel y Short…', 68], ['Montando vídeo de YouTube…', 100]];
          x.pista('Exportando las tres versiones. Toca el botón si quieres cancelar.');
          for (const [t, p] of pasos) { texto(t); pubB.style.setProperty('--p', p); await espera(900); if (mio !== pub || !x.vivo()) return; }
          pubB.classList.remove('va'); pubB.classList.add('hecho'); texto('Listo para subir ✓');
          publicados++; c.querySelector('.d-rel').textContent = `${publicados}/72`;
          c.querySelector('.d-ig').textContent = 'Listo ✓'; c.querySelector('.e-ig').textContent = 'Reel y Short';
          c.querySelector('.d-yt').textContent = 'Listo ✓'; c.querySelector('.e-yt').textContent = 'vídeo largo';
          c.querySelector('.ac-stats').classList.add('vivo');
          x.pista('Cada relato sale en Reel, Short y vídeo largo desde el mismo guion, listo para subir.'); x.hecho();
        });
        pinta();
      },
    },

    /* ---------- Digitaliza tu hogar: plano con luz real, tarjetas tipo Casa, dial de clima y energía ---------- */
    hogar: {
      pista: 'Toca una estancia del plano o una tarjeta, gira el clima o lanza una escena.',
      pintar(c, x) {
        const est = { salon: true, cocina: false, terraza: true, alarma: false };
        let temp = 21.5, kwh = 8.4, turno = 0;
        const hist = [0.8, 0.7, 0.9, 1.3, 1.6, 1.1, 0.9, 1.0, 1.4, 1.7, 1.3, 1.2];
        const ico = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        const I = {
          luz: ico('M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z'),
          escudo: ico('M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6zM9 12l2 2 4-4'),
          termo: ico('M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0zM12 9v7'),
          rayo: ico('M13 3L5 13h6l-1 8 8-10h-6z'),
          salir: ico('M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10'),
          casa: ico('M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5'),
        };
        // [clave, estancia, dispositivo, icono, sala (izq, arriba, ancho, alto %), luz dentro de la sala (x, y %), pin en el plano (x, y %)]
        const Z = [
          ['salon', 'Salón', 'Lámpara de pie', 'luz', [0, 0, 60, 60], [80, 78], [48, 48]],
          ['cocina', 'Cocina', 'Plafón LED', 'luz', [60, 0, 40, 60], [36, 61], [74, 37]],
          ['alarma', 'Entrada', 'Sensor de puerta', 'escudo', [0, 60, 36, 40], [44, 50], [20, 78]],
          ['terraza', 'Terraza', 'Guirnalda', 'luz', [36, 60, 64, 40], [54, 50], [70, 80]],
        ];
        const m = (forma) => `<g transform="translate(1.2 1.6)" class="m-sombra">${forma}</g>${forma}`;
        const tablas = (x0, x1, y0, y1, paso, vertical) => { let d = ''; if (vertical) for (let v = x0 + paso; v < x1; v += paso) d += `M${v} ${y0}V${y1}`; else for (let v = y0 + paso; v < y1; v += paso) d += `M${x0} ${v}H${x1}`; return d; };
        const muebles = `<svg class="hg-muebles" viewBox="0 0 300 150" aria-hidden="true">
          <rect x="0" y="0" width="300" height="150" fill="#2b2724"/>
          <rect x="4" y="4" width="174" height="84" fill="#e9d6b8"/><path d="${tablas(4, 178, 4, 88, 11, true)}" stroke="#dcc6a2" stroke-width=".8"/>
          <rect x="182" y="4" width="114" height="84" fill="#eef0f3"/><path d="${tablas(182, 296, 4, 88, 12, true)}${tablas(182, 296, 4, 88, 12, false)}" stroke="#dde1e6" stroke-width=".8"/>
          <rect x="4" y="92" width="102" height="54" fill="#dedad4"/>
          <rect x="110" y="92" width="186" height="54" fill="#b98c60"/><path d="${tablas(110, 296, 92, 146, 6.5, false)}" stroke="#a47750" stroke-width=".9"/>
          <g class="m-ob">
            <rect x="30" y="20" width="96" height="54" rx="5" fill="#d9d0e8"/>
            <rect x="42" y="6" width="72" height="6" rx="2" fill="#3a3633"/>
            ${m('<path d="M24 60h104a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V40a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v20z" fill="#c4cbd8"/>')}
            <path d="M20 78h112M26 40v38M58 62v16M94 62v16" stroke="#aab3c3" stroke-width="1"/>
            ${m('<rect x="58" y="32" width="40" height="18" rx="6" fill="#b88f63"/>')}
            ${m('<rect x="138" y="24" width="24" height="22" rx="6" fill="#c4cbd8"/>')}<path d="M138 30h24" stroke="#aab3c3"/>
            ${m('<circle cx="166" cy="76" r="7" fill="#5aa86f"/>')}<circle cx="166" cy="76" r="3" fill="#3f8a55"/>
            ${m('<path d="M184 6h110v52h-14V20h-96z" fill="#fafafa"/>')}<path d="M184 20h96v38" stroke="#d4d6da" fill="none"/>
            <rect x="212" y="8" width="24" height="10" rx="2" fill="#2c2c2e"/><circle cx="218" cy="13" r="2.6" fill="none" stroke="#77777c"/><circle cx="230" cy="13" r="2.6" fill="none" stroke="#77777c"/>
            <rect x="248" y="8" width="20" height="10" rx="3" fill="#c9d4de"/>
            ${m('<rect x="204" y="34" width="8" height="7" rx="2" fill="#8e8e93"/>')}${m('<rect x="232" y="34" width="8" height="7" rx="2" fill="#8e8e93"/>')}${m('<rect x="204" y="71" width="8" height="7" rx="2" fill="#8e8e93"/>')}${m('<rect x="232" y="71" width="8" height="7" rx="2" fill="#8e8e93"/>')}
            ${m('<rect x="198" y="42" width="48" height="27" rx="4" fill="#c29a6c"/>')}
            ${m('<rect x="68" y="96" width="32" height="9" rx="2" fill="#b88f63"/>')}<rect x="24" y="132" width="22" height="10" rx="2" fill="#8d7b66"/>
            ${m('<circle cx="96" cy="136" r="5" fill="#6e6259"/>')}
            ${m('<circle cx="160" cy="119" r="12" fill="#f3ead9"/>')}
            ${m('<circle cx="143" cy="119" r="4.5" fill="#55555a"/>')}${m('<circle cx="177" cy="119" r="4.5" fill="#55555a"/>')}${m('<circle cx="160" cy="102" r="4.5" fill="#55555a"/>')}${m('<circle cx="160" cy="136" r="4.5" fill="#55555a"/>')}
            ${m('<rect x="236" y="100" width="14" height="38" rx="4" fill="#f4f4f6"/>')}${m('<rect x="256" y="100" width="14" height="38" rx="4" fill="#f4f4f6"/>')}
            <path d="M236 108h14M256 108h14" stroke="#d1d1d6"/>
            ${m('<circle cx="285" cy="103" r="7" fill="#5aa86f"/>')}${m('<circle cx="285" cy="136" r="6" fill="#5aa86f"/>')}${m('<circle cx="120" cy="137" r="6" fill="#5aa86f"/>')}
          </g>
          <g class="m-muro" fill="none" stroke="#2b2724" stroke-width="4" stroke-linecap="square">
            <path d="M180 0V48M180 72V90M0 90H58M84 90H118M174 90H300M108 90V150"/>
          </g>
          <path d="M120 90H172" stroke="#9fd3f0" stroke-width="2.5"/>
          <rect x="20" y="146" width="26" height="4" fill="#dedad4"/>
          <path d="M20 146V121A25 25 0 0 1 45 146" fill="none" stroke="#6e6259" stroke-width="1" stroke-dasharray="2 2"/><path d="M20 146V121" stroke="#6e6259" stroke-width="2"/>
        </svg>`;
        c.innerHTML = `<div class="ui hg"><div class="ui-barra"><b>Mi casa</b><span>Buenas tardes · fuera 14 °C</span></div>
          <div class="hg-chips">
            <span class="hg-chip"><i>${I.termo}</i><b><span class="d-t">21,5</span> °C</b></span>
            <span class="hg-chip"><i>${I.rayo}</i><b><span class="d-kw">1,2</span> kW</b></span>
            <span class="hg-chip hg-seg"><i>${I.escudo}</i><b class="d-seg">Desarmada</b></span>
          </div>
          <div class="hg-plano" role="group" aria-label="Plano de la casa">
            ${Z.map(([k, n, , , [l, t, w, h], [lx, ly]]) => `<div class="hg-sala hg-${k}" data-z="${k}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"><i class="hg-luz" style="left:${lx}%;top:${ly}%"></i><em>${n}</em></div>`).join('')}
            ${muebles}
            <span class="hg-temp"><span class="d-t">21,5</span>°</span>
            ${Z.map(([k, n, , i, , , [px, py]]) => `<button type="button" class="hg-pin hg-pin-${i}" data-n="${k}" style="left:${px}%;top:${py}%" aria-label="${i === 'luz' ? 'Luz' : 'Alarma'} · ${n}">${I[i]}</button>`).join('')}
          </div>
          <div class="hg-disps">${Z.map(([k, n, d, i]) => `<button type="button" class="hg-disp hg-d-${i}" data-n="${k}" aria-label="${n} · ${d}"><span class="hg-ico">${I[i]}</span><b>${n}</b><small><span class="hg-est"></span></small></button>`).join('')}</div>
          <div class="hg-fila">
            <div class="hg-clima"><div class="hg-cab"><b>Clima</b><small class="d-modo">Calefacción</small></div>
              <div class="hg-mando"><button type="button" data-d="-0.5" aria-label="Bajar medio grado">−</button><div class="hg-dial"><output aria-live="polite"><span class="d-t">21,5</span>°</output><small>Salón</small></div><button type="button" data-d="0.5" aria-label="Subir medio grado">+</button></div></div>
            <div class="hg-energia"><div class="hg-cab"><b>Energía</b><small>hoy</small></div><b class="hg-kwh"><span class="d-kwh">8,4</span> kWh</b><small class="d-coste">≈ 1,26 €</small><div class="hg-barras"></div></div>
          </div>
          <div class="hg-escenas"><button type="button" data-r="sale"><span class="hg-ico">${I.salir}</span><b>Salgo de casa</b><small>Apaga y arma</small></button><button type="button" data-r="llega"><span class="hg-ico">${I.casa}</span><b>Llego a casa</b><small>Luz y 22 °C</small></button></div>
          <p class="ui-ia" aria-live="polite">Toca una estancia, una tarjeta o una escena.</p></div>`;
        const ia = c.querySelector('.ui-ia'), barras = c.querySelector('.hg-barras'), dial = c.querySelector('.hg-dial');
        const coma = (n, d = 1) => n.toFixed(d).replace('.', ',');
        const nombre = Object.fromEntries(Z.map(z => [z[0], z[1]]));
        const pintaBarras = () => { const m = Math.max(...hist); barras.innerHTML = hist.map((v, i) => `<i style="--v:${(v / m * 100).toFixed(0)}"${i === hist.length - 1 ? ' class="ahora"' : ''}></i>`).join(''); };
        const pinta = (energia) => {
          c.querySelectorAll('[data-n]').forEach(b => { const on = est[b.dataset.n]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
          c.querySelectorAll('.hg-sala').forEach(z => z.classList.toggle('on', !!est[z.dataset.z]));
          c.querySelectorAll('.hg-disp').forEach(b => { const k = b.dataset.n, on = est[k]; b.querySelector('.hg-est').textContent = k === 'alarma' ? (on ? 'Armada' : 'Desarmada') : (on ? 'Encendida' : 'Apagada'); });
          const luces = ['salon', 'cocina', 'terraza'].filter(k => est[k]).length;
          const kw = 0.35 + luces * 0.28 + Math.max(0, temp - 19) * 0.12;
          c.querySelectorAll('.d-kw').forEach(e => { e.textContent = coma(kw); });
          c.querySelectorAll('.d-t').forEach(e => { e.textContent = coma(temp); });
          const calor = temp >= 20;
          dial.style.setProperty('--p', ((temp - 16) / 10 * 75).toFixed(1));
          dial.classList.toggle('eco', !calor);
          c.querySelector('.d-modo').textContent = calor ? 'Calefacción' : 'Modo eco';
          const seg = c.querySelector('.d-seg'); seg.textContent = est.alarma ? 'Armada' : 'Desarmada';
          c.querySelector('.hg-seg').classList.toggle('armada', est.alarma);
          if (energia) { kwh += kw * 0.05; hist.push(kw); hist.shift(); pintaBarras(); }
          c.querySelector('.d-kwh').textContent = coma(kwh);
          c.querySelector('.d-coste').textContent = `≈ ${coma(kwh * 0.15, 2)} €`;
        };
        const escena = async (r) => {
          const mio = ++turno;
          r.classList.add('activa'); setTimeout(() => r.classList.remove('activa'), 900);
          if (r.dataset.r === 'sale') {
            ia.textContent = 'Escena «Salgo de casa»: apagando luces…';
            for (const k of ['cocina', 'salon', 'terraza']) { if (!est[k]) continue; est[k] = false; pinta(true); await espera(170); if (mio !== turno) return; }
            est.alarma = true; temp = 18; pinta(true);
            ia.textContent = 'Escena «Salgo de casa»: luces apagadas, clima en eco y alarma armada.';
          } else {
            est.alarma = false; pinta(true); await espera(170); if (mio !== turno) return;
            est.salon = true; temp = 22; pinta(true);
            ia.textContent = 'Escena «Llego a casa»: alarma desarmada, luz del salón y 22 °C.';
          }
          x.pista('El plano, el consumo y la seguridad cambian al momento.'); x.hecho();
        };
        c.addEventListener('click', (e) => {
          const s = e.target.closest('[data-n], .hg-sala'), t = e.target.closest('.hg-mando button'), r = e.target.closest('[data-r]');
          if (r) { escena(r); return; }
          if (s) {
            turno++;
            const k = s.dataset.n || s.dataset.z; est[k] = !est[k];
            ia.textContent = k === 'alarma' ? `Alarma ${est[k] ? 'armada: el sensor de la puerta vigila la entrada' : 'desarmada'}.` : `${nombre[k]}: luz ${est[k] ? 'encendida' : 'apagada'}.`;
          } else if (t) {
            const antes = temp; temp = Math.min(26, Math.max(16, temp + Number(t.dataset.d)));
            if (temp === antes) { dial.classList.remove('tope'); void dial.offsetWidth; dial.classList.add('tope'); ia.textContent = `Límite de ${coma(temp)} °C.`; return; }
            ia.textContent = temp >= 20 ? `Calefacción del salón a ${coma(temp)} °C.` : `Modo eco a ${coma(temp)} °C.`;
          } else return;
          pinta(true); x.pista('El plano, el consumo y la seguridad cambian al momento.'); x.hecho();
        });
        pintaBarras(); pinta(false);
      },
    },

    /* ---------- MT5 Signal Bridge: una señal de prueba recorre el puente (todo ficticio) ---------- */
    mt5: {
      pista: 'Envía una señal de prueba: recorre la ruta hasta la orden en milisegundos. Todo es ficticio.',
      pintar(c, x) {
        const PASOS = ['Alerta', 'Puente', 'EA MQL5', 'Orden'];
        const SEN = [['EURUSD', 'compra', '0,10', '1,0842'], ['XAUUSD', 'venta', '0,05', '2.384,10'], ['GBPJPY', 'compra', '0,08', '191,36']];
        const ORD = [['USDJPY', 'venta', '0,10', 73, 12.4, '14:02'], ['EURUSD', 'compra', '0,05', 68, -3.1, '13:47']];
        let balance = 10000, pl = 9.3, turno = 0, n = 14, lat = 71, min = 9;
        const eur = (v) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        const curva = [30, 34, 31, 38, 36, 42, 40, 47, 45, 50, 49, 55];
        const camino = () => { const w = 120, h = 34, max = Math.max(...curva), mn = Math.min(...curva); const pts = curva.map((v, i) => [i / (curva.length - 1) * w, h - 3 - (v - mn) / (max - mn || 1) * (h - 8)]); const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' '); return [d, d + ` L${w} ${h} L0 ${h} Z`]; };
        c.innerHTML = `<div class="ui mt">
          <div class="ui-barra"><b>Signal Bridge</b><span>MT5 · cuenta demo <em class="mt-demo">Simulado</em></span></div>
          <div class="mt-cuenta"><div><small>Equity</small><b class="mt-eq"></b><span class="mt-pl"></span></div><svg viewBox="0 0 120 34" preserveAspectRatio="none" aria-hidden="true"><path class="mt-area"/><path class="mt-linea" fill="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
            <dl><div><dt>Balance</dt><dd>10.000,00 €</dd></div><div><dt>Señales hoy</dt><dd class="mt-n">14</dd></div><div><dt>Latencia</dt><dd class="mt-lat">71 ms</dd></div></dl></div>
          <div class="mt-ruta" aria-live="polite">${PASOS.map((p, i) => `<div class="mt-paso hecho"><i></i><b>${p}</b><em>${['recibida', '+21 ms', '+34 ms', '+18 ms'][i]}</em></div>`).join('')}<span class="mt-pulso" aria-hidden="true"></span></div>
          <div class="mt-senales" role="group" aria-label="Enviar señal de prueba">${SEN.map((s, i) => `<button type="button" data-i="${i}" class="${s[1]}"><b>${s[0]}</b><span>${s[1] === 'compra' ? '▲ Compra' : '▼ Venta'}</span><small>${s[2]} lotes</small></button>`).join('')}</div>
          <div class="mt-ordenes"><header><b>Órdenes</b><small>simuladas</small></header><ul></ul></div></div>`;
        const ruta = [...c.querySelectorAll('.mt-paso')], lista = c.querySelector('.mt-ordenes ul'), pulso = c.querySelector('.mt-pulso');
        function pintaCuenta() {
          const [d, a] = camino(); c.querySelector('.mt-linea').setAttribute('d', d); c.querySelector('.mt-area').setAttribute('d', a);
          c.querySelector('.mt-eq').textContent = eur(balance + pl) + ' €';
          const p = c.querySelector('.mt-pl'); p.textContent = (pl >= 0 ? '+' : '') + eur(pl) + ' € hoy'; p.className = 'mt-pl ' + (pl >= 0 ? 'sube' : 'baja');
          c.querySelector('.mt-n').textContent = n; c.querySelector('.mt-lat').textContent = lat + ' ms';
        }
        function pintaOrdenes(nueva) {
          lista.innerHTML = ORD.slice(0, 3).map((o, i) => `<li${nueva && !i ? ' class="nueva"' : ''}><span class="mt-lado ${o[1]}">${o[1] === 'compra' ? 'C' : 'V'}</span><span class="mt-par"><b>${o[0]}</b><small>${o[2]} lotes · ${o[3]} ms · ${o[5]}</small></span><b class="${o[4] >= 0 ? 'sube' : 'baja'}">${o[4] >= 0 ? '+' : ''}${eur(o[4])} €</b></li>`).join('');
        }
        c.querySelector('.mt-senales').addEventListener('click', async (e) => {
          const b = e.target.closest('button'); if (!b) return;
          const mio = ++turno, [par, lado, lote] = SEN[Number(b.dataset.i)];
          ruta.forEach(r => { r.className = 'mt-paso'; r.querySelector('em').textContent = '—'; });
          let total = 0;
          for (let i = 0; i < ruta.length; i++) {
            const ms = i ? 14 + Math.floor(Math.random() * 30) : 0; total += ms;
            ruta[i].classList.add('vivo'); pulso.style.setProperty('--p', i / (ruta.length - 1));
            await espera(380); if (!x.vivo() || mio !== turno) return;
            ruta[i].classList.replace('vivo', 'hecho'); ruta[i].querySelector('em').textContent = i ? `+${ms} ms` : 'recibida';
          }
          const res = Math.round((Math.random() * 30 - 8) * 10) / 10;
          min++; ORD.unshift([par, lado, lote, total, res, `14:${String(min).padStart(2, '0')}`]);
          n++; lat = Math.round((lat * (n - 1) + total) / n); pl = Math.round((pl + res) * 10) / 10;
          curva.push(curva[curva.length - 1] + res / 2); curva.shift();
          pintaCuenta(); pintaOrdenes(true);
          x.pista(`De la alerta a la orden en ${total} ms, con registro de cada paso (simulado).`); x.hecho();
        });
        pintaCuenta(); pintaOrdenes(false);
      },
    },

    /* ---------- Clínico 360: de la consulta al récipe firmado y al móvil del paciente (datos ficticios) ---------- */
    clinico360: {
      pista: 'Pulsa «Iniciar consulta»: la IA prepara el borrador, tú lo revisas y lo firmas.',
      pintar(c, x) {
        let turno = 0;
        const barras = [6, 12, 8, 16, 10, 5, 14, 9, 17, 7, 12, 6, 15, 8].map(h => `<i style="--h:${h}px"></i>`).join('');
        c.innerHTML = `<div class="ui c3d">
          <div class="ui-barra"><b>Clínico 360</b><span>Paciente demo · 38 años</span></div>
          <div class="c3d-escucha"><span class="c3d-punto"></span><b class="c3d-est">En espera</b><span class="c3d-onda">${barras}</span></div>
          <ul class="c3d-borrador" aria-live="polite">
            <li data-k="historia"><b>Historia</b><span>Motivo de consulta, antecedentes y exploración</span><em>Pendiente</em></li>
            <li data-k="recipe"><b>Récipe</b><span>Medicamento de ejemplo 500 mg · cada 8 h · 5 días</span><em>Pendiente</em></li>
            <li data-k="ordenes"><b>Órdenes</b><span>Análisis de sangre básico</span><em>Pendiente</em></li>
          </ul>
          <p class="c3d-alergia" hidden><i></i>Alergia registrada: penicilina · sin conflicto con el récipe</p>
          <div class="c3d-acciones"><button type="button" class="c3d-btn" data-a="iniciar">Iniciar consulta</button></div>
          <div class="c3d-movil" hidden><i></i><span><b>App del paciente</b>Tu tratamiento está listo: 1 medicamento, 1 análisis.</span></div></div>`;
        const est = c.querySelector('.c3d-est'), esc = c.querySelector('.c3d-escucha'), btn = c.querySelector('.c3d-btn');
        const ali = c.querySelector('.c3d-alergia'), mov = c.querySelector('.c3d-movil');
        const fila = (k) => c.querySelector(`[data-k="${k}"]`);
        const marca = (k, t, hecho) => { const f = fila(k); f.querySelector('em').textContent = t; f.classList.toggle('listo', !!hecho); };
        const texto = (t, modo) => { est.textContent = t; esc.dataset.modo = modo || ''; };
        const reinicia = () => {
          turno++; texto('En espera'); ali.hidden = true; mov.hidden = true;
          ['historia', 'recipe', 'ordenes'].forEach(k => marca(k, 'Pendiente', false));
          btn.textContent = 'Iniciar consulta'; btn.dataset.a = 'iniciar'; btn.disabled = false;
          x.pista('Pulsa «Iniciar consulta»: la IA prepara el borrador, tú lo revisas y lo firmas.');
        };
        async function consulta() {
          const mio = ++turno, vivo = () => x.vivo() && mio === turno;
          btn.disabled = true; texto('Escuchando la consulta…', 'escucha'); x.pista('La IA escucha la consulta; nada se envía fuera.');
          await espera(1700); if (!vivo()) return;
          texto('Estructurando con IA…', 'piensa'); x.pista('Prepara la historia, el récipe y las órdenes como borrador.');
          for (const [k, t] of [['historia', 'Borrador'], ['recipe', 'Borrador'], ['ordenes', 'Borrador']]) { await espera(650); if (!vivo()) return; marca(k, t, false); }
          await espera(500); if (!vivo()) return;
          ali.hidden = false; texto('Borrador listo para revisar', 'listo');
          btn.textContent = 'Revisar y firmar'; btn.dataset.a = 'firmar'; btn.disabled = false;
          x.pista('El médico revisa y edita. El récipe ya está comprobado contra alergias e interacciones.');
        }
        async function firma() {
          const mio = ++turno, vivo = () => x.vivo() && mio === turno;
          btn.disabled = true; texto('Firmando con GM Sign…', 'piensa');
          await espera(1100); if (!vivo()) return;
          ['historia', 'recipe', 'ordenes'].forEach(k => marca(k, 'Firmado ✓', true));
          texto('Firmado', 'firmado'); mov.hidden = false;
          btn.textContent = 'Nueva consulta'; btn.dataset.a = 'reiniciar'; btn.disabled = false;
          x.pista('El paciente recibe el tratamiento en su móvil, con alarmas de cada toma.'); x.hecho();
        }
        btn.addEventListener('click', () => { const a = btn.dataset.a; if (a === 'iniciar') consulta(); else if (a === 'firmar') firma(); else reinicia(); });
      },
      escaparate(c) {
        const f = (k, t) => { const e = c.querySelector(`[data-k="${k}"]`); if (e) { e.querySelector('em').textContent = t; e.classList.add('listo'); } };
        f('historia', 'Borrador'); f('recipe', 'Borrador'); f('ordenes', 'Borrador');
        const a = c.querySelector('.c3d-alergia'); if (a) a.hidden = false;
        const e = c.querySelector('.c3d-est'); if (e) e.textContent = 'Borrador listo para revisar';
        const b = c.querySelector('.c3d-btn'); if (b) b.textContent = 'Revisar y firmar';
      },
    },
    /* ---------- Nube Forzinova: desplegar sin cortes y aguantar la caída de un nodo ---------- */
    nube: {
      pista: 'Despliega una versión o simula la caída de un nodo: el servicio no se corta.',
      pintar(c, x) {
        const nodos = [{ n: 'nodo-a', cpu: 38, ok: true, v: '2.3' }, { n: 'nodo-b', cpu: 61, ok: true, v: '2.3' }, { n: 'nodo-c', cpu: 24, ok: true, v: '2.3' }];
        let version = '2.3', ocupado = false, rps = 412, p95 = 84, min = 22;
        const R = 13, CIRC = 2 * Math.PI * R;
        c.innerHTML = `<div class="ui nb">
          <div class="ui-barra"><b>Clúster</b><span>producción · <span class="nb-ver">v2.3</span></span></div>
          <div class="nb-topo"><header><span class="nb-estado"><i></i><b>Operativo</b></span><small class="nb-vivos">3 de 3 nodos</small></header>
            <svg class="nb-lineas" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">${[50, 150, 250].map((xx, i) => `<path data-l="${i}" d="M150 22 C150 55 ${xx} 45 ${xx} 78" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
            <span class="nb-lb">Balanceador</span>
            <div class="nb-nodos"></div></div>
          <div class="nb-metricas"><div><small>Peticiones/s</small><b class="nb-rps">412</b></div><div><small>Latencia p95</small><b class="nb-p95">84 ms</b></div><div><small>Errores</small><b class="nb-err">0,00 %</b></div></div>
          <div class="nb-acciones"><button type="button" class="nb-desplegar" data-a="desplegar">Desplegar v2.4</button><button type="button" class="nb-caida" data-a="caida">Simular fallo</button></div>
          <div class="nb-uptime"><div><b>Disponibilidad</b><small>últimas 24 h</small></div><em>99,98 %</em><span>${Array.from({ length: 24 }, (_, i) => `<i${i === 14 ? ' class="aviso"' : ''}></i>`).join('')}</span></div>
          <ol class="nb-log" aria-live="polite"><li><time>03:00</time>Copia verificada en el almacén externo</li><li><time>02:14</time>Certificados renovados automáticamente</li></ol></div>`;
        const log = c.querySelector('.nb-log');
        const apunta = (t, tipo) => { min++; const li = document.createElement('li'); li.className = 'nuevo ' + (tipo || ''); li.innerHTML = `<time>14:${String(min).padStart(2, '0')}</time>`; li.append(t); log.prepend(li); while (log.children.length > 2) log.lastChild.remove(); };
        function pinta(activo) {
          c.querySelector('.nb-nodos').innerHTML = nodos.map((k, i) => `<div class="nb-nodo${k.ok ? '' : ' caido'}${i === activo ? ' actualiza' : ''}"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="${R}" fill="none" stroke="#e5e5ea" stroke-width="3.5"/><circle class="nb-aro" cx="16" cy="16" r="${R}" fill="none" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="${CIRC.toFixed(1)}" style="stroke-dashoffset:${(CIRC * (1 - (k.ok ? k.cpu : 0) / 100)).toFixed(1)}" transform="rotate(-90 16 16)"/></svg><b>${k.n}</b><small>${!k.ok ? 'sin respuesta' : i === activo ? 'actualizando…' : `CPU ${k.cpu} % · v${k.v}`}</small></div>`).join('');
          c.querySelectorAll('.nb-lineas path').forEach((p, i) => p.classList.toggle('cortada', !nodos[i].ok));
          const vivos = nodos.filter(k => k.ok).length, est = c.querySelector('.nb-estado');
          est.classList.toggle('degradado', vivos < 3); est.querySelector('b').textContent = vivos < 3 ? 'Degradado · sin cortes' : 'Operativo';
          c.querySelector('.nb-vivos').textContent = `${vivos} de 3 nodos`;
          c.querySelector('.nb-ver').textContent = 'v' + version;
          c.querySelector('.nb-rps').textContent = rps; c.querySelector('.nb-p95').textContent = p95 + ' ms';
        }
        c.querySelector('.nb-acciones').addEventListener('click', async (e) => {
          const b = e.target.closest('button'); if (!b || b.disabled || ocupado) return;
          if (b.dataset.a === 'desplegar') {
            ocupado = true; b.disabled = true; b.textContent = 'Desplegando…';
            for (let i = 0; i < nodos.length; i++) {
              if (!nodos[i].ok) continue;
              const antes = nodos[i].cpu; nodos[i].cpu = 0; p95 += 6; pinta(i); await espera(700); if (!x.vivo()) return;
              nodos[i].cpu = antes; nodos[i].v = '2.4'; p95 -= 6; pinta(-1);
            }
            version = '2.4'; pinta(-1); b.textContent = 'v2.4 desplegada'; b.classList.add('ok');
            apunta('v2.4 desplegada nodo a nodo · 0 s sin servicio', 'ok'); ocupado = false;
          } else {
            const k = nodos[1];
            if (k.ok) { k.ok = false; nodos[0].cpu = Math.min(95, nodos[0].cpu + 30); nodos[2].cpu = Math.min(95, nodos[2].cpu + 31); p95 = 97; b.textContent = 'Recuperar'; apunta('nodo-b no responde · tráfico redirigido', 'mal'); }
            else { k.ok = true; k.v = version; nodos[0].cpu = 38; nodos[2].cpu = 24; p95 = 84; b.textContent = 'Simular fallo'; apunta('nodo-b recuperado y sincronizado', 'ok'); }
            pinta(-1);
          }
          x.pista('Infraestructura propia: despliegues sin cortes y tolerante a fallos.'); x.hecho();
        });
        pinta(-1);
      },
    },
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
