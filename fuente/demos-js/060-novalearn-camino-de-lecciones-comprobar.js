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

