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

