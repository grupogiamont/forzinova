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

