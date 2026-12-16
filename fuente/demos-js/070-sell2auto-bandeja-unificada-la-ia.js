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

