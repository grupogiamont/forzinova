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

