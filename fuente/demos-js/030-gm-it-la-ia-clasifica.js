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
