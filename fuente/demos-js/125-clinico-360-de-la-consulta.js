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
