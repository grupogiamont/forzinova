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

