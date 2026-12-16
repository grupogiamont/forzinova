    /* ---------- easylink: cartera con cadena en 3D, activo tokenizado y firma con Face ID ---------- */
    easylink: {
      pista: 'Envía, recibe, emite o cambia: confirma con Face ID y mira cómo se sella el bloque.',
      pintar(c, x) {
        let altura = 18204, saldo = 1250, pendientes = 0, hoja = null, turno = 0;
        const hex = () => '0x' + Array.from({ length: 4 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '…' + Array.from({ length: 3 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
        const euros = (v) => (v * 0.25).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        const OPS = { enviar: ['Enviar a Ana', 'Enviado a Ana', -25], recibir: ['Cobrar a Carlos', 'Recibido de Carlos', 40], emitir: ['Emitir tokens', 'Emisión de tokens', 100], cambiar: ['Cambiar a euros', 'Cambio a euros', -50] };
        const ICO = { enviar: 'M12 19V5M6 11l6-6 6 6', recibir: 'M12 5v14M6 13l6 6 6-6', emitir: 'M12 5v14M5 12h14', cambiar: 'M7 7h11l-3-3M17 17H6l3 3', copiar: 'M9 9h10v10H9zM5 15V5h10', ok: 'M5 12l5 5 9-10', cara: 'M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3M9 9v1M15 9v1M12 9v4h-1M9 16c1.7 1.3 4.3 1.3 6 0' };
        const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
        const movs = [{ t: 'Recibido de Carlos', v: 300, b: 18203 }, { t: 'Pago en Café Luna', v: -4.5, b: 18201 }];
        const bloques = [[18202, 5], [18203, 2], [18204, 4]];
        c.innerHTML = `<div class="ui ez">
          <div class="ui-barra"><b>Cartera</b><span><i class="ez-nodo"></i>Nodo sincronizado · red de pruebas</span></div>
          <div class="ez-tarjeta"><i class="ez-holo" aria-hidden="true"></i>
            <div class="ez-arriba"><span class="ez-chip" aria-hidden="true"></span><span class="ez-kyc">${svg(ICO.ok)}KYC verificado</span></div>
            <small>Saldo disponible</small><b class="ez-saldo"><span class="d-saldo">1.250</span><em>EZL</em></b><span class="ez-eur">≈ <span class="d-eur">312,50</span> € · <span class="ez-sube">+4,2 % hoy</span></span>
            <svg class="ez-linea" viewBox="0 0 120 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24 L12 22 L24 25 L36 18 L48 19 L60 13 L72 15 L84 9 L96 11 L108 5 L120 6" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>
            <button type="button" class="ez-dir" aria-label="Copiar dirección">0x7a3f…c91e ${svg(ICO.copiar)}</button></div>
          <div class="ez-acciones" role="group" aria-label="Operaciones">${Object.keys(OPS).map(k => `<button type="button" data-a="${k}"><i>${svg(ICO[k])}</i>${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>
          <div class="ez-cadena"><header><b>Cadena</b><span>bloque <span class="d-alt">18.204</span> · cada 2 s</span></header><div class="ez-bloques"></div></div>
          <div class="ez-activo"><span class="ez-act-ico" aria-hidden="true">${svg('M4 21V9l8-5 8 5v12M9 21v-6h6v6M4 21h16')}</span><div><b>Local · C/ Mayor 12</b><small>1.000 tokens · renta 5,1 % anual</small><i class="ez-barra"><i style="width:4%"></i></i></div><span class="ez-parte"><b>40</b><small>4 % tuyo</small></span></div>
          <div class="ez-movs"><b>Movimientos</b><ul aria-live="polite"></ul></div>
          <div class="ez-velo" hidden></div>
          <div class="ez-hoja" role="dialog" aria-label="Confirmar operación" hidden><i class="ez-asa"></i><small class="ez-h-tit"></small><b class="ez-h-cant"></b><span class="ez-h-det">Comisión 0,01 EZL · se sella en ~2 s</span>
            <button type="button" class="ez-firmar"><span class="ez-cara">${svg(ICO.cara)}</span><span class="ez-f-txt">Confirmar con Face ID</span></button><button type="button" class="ez-cancelar">Cancelar</button></div></div>`;
        const ul = c.querySelector('.ez-movs ul'), cad = c.querySelector('.ez-bloques'), hojaEl = c.querySelector('.ez-hoja'), velo = c.querySelector('.ez-velo'), firmar = c.querySelector('.ez-firmar');
        const fmt = (v) => (v > 0 ? '+' : '−') + miles(Math.abs(v)).replace('.5', ',50');
        function pintaMovs() {
          ul.innerHTML = movs.slice(0, 2).map(m => `<li class="${m.pend ? 'pend' : ''}${m.nuevo ? ' nuevo' : ''}"><i class="${m.v > 0 ? 'mas' : 'menos'}">${svg(ICO[m.v > 0 ? 'recibir' : 'enviar'])}</i><span>${m.t}<small>${m.pend ? `pendiente · ${m.tx}` : `bloque #${miles(m.b)}`}</small></span><b>${fmt(m.v)} EZL</b></li>`).join('');
          movs.forEach(m => { m.nuevo = false; });
        }
        function pintaCadena(nuevo) {
          cad.innerHTML = bloques.map(([n, t], k) => `<span class="ez-cubo${nuevo && k === bloques.length - 1 ? ' nuevo' : ''}"><i class="cara-sup"></i><i class="cara-lat"></i><b>#${String(n).slice(-3)}</b><em>${t} tx</em></span>`).join('') + `<span class="ez-cubo ez-pool${pendientes ? ' con' : ''}"><i class="cara-sup"></i><i class="cara-lat"></i><b>${pendientes || '·'}</b><em>${pendientes ? 'en cola' : 'libre'}</em></span>`;
        }
        const cerrar = () => { hoja = null; turno++; hojaEl.classList.remove('abierta'); velo.classList.remove('abierto'); setTimeout(() => { if (!hoja) { hojaEl.hidden = true; velo.hidden = true; } }, 320); };
        c.querySelector('.ez-acciones').addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) return;
          const k = b.dataset.a, [tit, , v] = OPS[k];
          if (saldo + v < 0) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); x.pista('Saldo insuficiente para esta operación.'); return; }
          hoja = k; turno++;
          hojaEl.querySelector('.ez-h-tit').textContent = tit;
          hojaEl.querySelector('.ez-h-cant').textContent = `${fmt(v)} EZL`;
          hojaEl.classList.toggle('entra', v > 0);
          firmar.classList.remove('escanea', 'ok'); firmar.querySelector('.ez-f-txt').textContent = 'Confirmar con Face ID';
          hojaEl.hidden = false; velo.hidden = false; void hojaEl.offsetWidth; hojaEl.classList.add('abierta'); velo.classList.add('abierto');
        });
        velo.addEventListener('click', cerrar);
        c.querySelector('.ez-cancelar').addEventListener('click', cerrar);
        firmar.addEventListener('click', async () => {
          if (!hoja || firmar.classList.contains('escanea')) return;
          const mio = ++turno, k = hoja, [, t, v] = OPS[k];
          firmar.classList.add('escanea'); firmar.querySelector('.ez-f-txt').textContent = 'Mirando…';
          await espera(650); if (mio !== turno || !x.vivo()) return;
          firmar.classList.replace('escanea', 'ok'); firmar.querySelector('.ez-f-txt').textContent = 'Firmado';
          await espera(300); if (mio !== turno || !x.vivo()) return;
          cerrar();
          saldo += v;
          contar(c.querySelector('.d-saldo'), saldo - v, saldo, miles); c.querySelector('.d-eur').textContent = euros(saldo);
          const m = { t, v, pend: true, nuevo: true, tx: hex() }; movs.unshift(m); pendientes++; pintaMovs(); pintaCadena(false);
          await espera(1100); if (!x.vivo()) return;
          altura++; bloques.push([altura, 1]); bloques.shift(); pendientes--;
          m.pend = false; m.b = altura; pintaMovs(); pintaCadena(true);
          c.querySelector('.d-alt').textContent = miles(altura);
          x.pista(`Operación ${m.tx} sellada en el bloque #${miles(altura)}: ya no se puede alterar.`); x.hecho();
        });
        c.querySelector('.ez-dir').addEventListener('click', (e) => {
          const b = e.currentTarget; b.classList.add('copiada'); b.firstChild.textContent = 'Dirección copiada ';
          setTimeout(() => { b.classList.remove('copiada'); b.firstChild.textContent = '0x7a3f…c91e '; }, 1300);
        });
        pintaMovs(); pintaCadena(false);
      },
    },

