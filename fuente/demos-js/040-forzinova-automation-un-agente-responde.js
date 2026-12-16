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

