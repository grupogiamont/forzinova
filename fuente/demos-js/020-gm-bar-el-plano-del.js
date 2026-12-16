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

