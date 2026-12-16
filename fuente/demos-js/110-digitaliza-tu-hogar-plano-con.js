    /* ---------- Digitaliza tu hogar: plano con luz real, tarjetas tipo Casa, dial de clima y energía ---------- */
    hogar: {
      pista: 'Toca una estancia del plano o una tarjeta, gira el clima o lanza una escena.',
      pintar(c, x) {
        const est = { salon: true, cocina: false, terraza: true, alarma: false };
        let temp = 21.5, kwh = 8.4, turno = 0;
        const hist = [0.8, 0.7, 0.9, 1.3, 1.6, 1.1, 0.9, 1.0, 1.4, 1.7, 1.3, 1.2];
        const ico = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        const I = {
          luz: ico('M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z'),
          escudo: ico('M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6zM9 12l2 2 4-4'),
          termo: ico('M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0zM12 9v7'),
          rayo: ico('M13 3L5 13h6l-1 8 8-10h-6z'),
          salir: ico('M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10'),
          casa: ico('M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5'),
        };
        // [clave, estancia, dispositivo, icono, sala (izq, arriba, ancho, alto %), luz dentro de la sala (x, y %), pin en el plano (x, y %)]
        const Z = [
          ['salon', 'Salón', 'Lámpara de pie', 'luz', [0, 0, 60, 60], [80, 78], [48, 48]],
          ['cocina', 'Cocina', 'Plafón LED', 'luz', [60, 0, 40, 60], [36, 61], [74, 37]],
          ['alarma', 'Entrada', 'Sensor de puerta', 'escudo', [0, 60, 36, 40], [44, 50], [20, 78]],
          ['terraza', 'Terraza', 'Guirnalda', 'luz', [36, 60, 64, 40], [54, 50], [70, 80]],
        ];
        const m = (forma) => `<g transform="translate(1.2 1.6)" class="m-sombra">${forma}</g>${forma}`;
        const tablas = (x0, x1, y0, y1, paso, vertical) => { let d = ''; if (vertical) for (let v = x0 + paso; v < x1; v += paso) d += `M${v} ${y0}V${y1}`; else for (let v = y0 + paso; v < y1; v += paso) d += `M${x0} ${v}H${x1}`; return d; };
        const muebles = `<svg class="hg-muebles" viewBox="0 0 300 150" aria-hidden="true">
          <rect x="0" y="0" width="300" height="150" fill="#2b2724"/>
          <rect x="4" y="4" width="174" height="84" fill="#e9d6b8"/><path d="${tablas(4, 178, 4, 88, 11, true)}" stroke="#dcc6a2" stroke-width=".8"/>
          <rect x="182" y="4" width="114" height="84" fill="#eef0f3"/><path d="${tablas(182, 296, 4, 88, 12, true)}${tablas(182, 296, 4, 88, 12, false)}" stroke="#dde1e6" stroke-width=".8"/>
          <rect x="4" y="92" width="102" height="54" fill="#dedad4"/>
          <rect x="110" y="92" width="186" height="54" fill="#b98c60"/><path d="${tablas(110, 296, 92, 146, 6.5, false)}" stroke="#a47750" stroke-width=".9"/>
          <g class="m-ob">
            <rect x="30" y="20" width="96" height="54" rx="5" fill="#d9d0e8"/>
            <rect x="42" y="6" width="72" height="6" rx="2" fill="#3a3633"/>
            ${m('<path d="M24 60h104a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V40a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v20z" fill="#c4cbd8"/>')}
            <path d="M20 78h112M26 40v38M58 62v16M94 62v16" stroke="#aab3c3" stroke-width="1"/>
            ${m('<rect x="58" y="32" width="40" height="18" rx="6" fill="#b88f63"/>')}
            ${m('<rect x="138" y="24" width="24" height="22" rx="6" fill="#c4cbd8"/>')}<path d="M138 30h24" stroke="#aab3c3"/>
            ${m('<circle cx="166" cy="76" r="7" fill="#5aa86f"/>')}<circle cx="166" cy="76" r="3" fill="#3f8a55"/>
            ${m('<path d="M184 6h110v52h-14V20h-96z" fill="#fafafa"/>')}<path d="M184 20h96v38" stroke="#d4d6da" fill="none"/>
            <rect x="212" y="8" width="24" height="10" rx="2" fill="#2c2c2e"/><circle cx="218" cy="13" r="2.6" fill="none" stroke="#77777c"/><circle cx="230" cy="13" r="2.6" fill="none" stroke="#77777c"/>
            <rect x="248" y="8" width="20" height="10" rx="3" fill="#c9d4de"/>
            ${m('<rect x="204" y="34" width="8" height="7" rx="2" fill="#8e8e93"/>')}${m('<rect x="232" y="34" width="8" height="7" rx="2" fill="#8e8e93"/>')}${m('<rect x="204" y="71" width="8" height="7" rx="2" fill="#8e8e93"/>')}${m('<rect x="232" y="71" width="8" height="7" rx="2" fill="#8e8e93"/>')}
            ${m('<rect x="198" y="42" width="48" height="27" rx="4" fill="#c29a6c"/>')}
            ${m('<rect x="68" y="96" width="32" height="9" rx="2" fill="#b88f63"/>')}<rect x="24" y="132" width="22" height="10" rx="2" fill="#8d7b66"/>
            ${m('<circle cx="96" cy="136" r="5" fill="#6e6259"/>')}
            ${m('<circle cx="160" cy="119" r="12" fill="#f3ead9"/>')}
            ${m('<circle cx="143" cy="119" r="4.5" fill="#55555a"/>')}${m('<circle cx="177" cy="119" r="4.5" fill="#55555a"/>')}${m('<circle cx="160" cy="102" r="4.5" fill="#55555a"/>')}${m('<circle cx="160" cy="136" r="4.5" fill="#55555a"/>')}
            ${m('<rect x="236" y="100" width="14" height="38" rx="4" fill="#f4f4f6"/>')}${m('<rect x="256" y="100" width="14" height="38" rx="4" fill="#f4f4f6"/>')}
            <path d="M236 108h14M256 108h14" stroke="#d1d1d6"/>
            ${m('<circle cx="285" cy="103" r="7" fill="#5aa86f"/>')}${m('<circle cx="285" cy="136" r="6" fill="#5aa86f"/>')}${m('<circle cx="120" cy="137" r="6" fill="#5aa86f"/>')}
          </g>
          <g class="m-muro" fill="none" stroke="#2b2724" stroke-width="4" stroke-linecap="square">
            <path d="M180 0V48M180 72V90M0 90H58M84 90H118M174 90H300M108 90V150"/>
          </g>
          <path d="M120 90H172" stroke="#9fd3f0" stroke-width="2.5"/>
          <rect x="20" y="146" width="26" height="4" fill="#dedad4"/>
          <path d="M20 146V121A25 25 0 0 1 45 146" fill="none" stroke="#6e6259" stroke-width="1" stroke-dasharray="2 2"/><path d="M20 146V121" stroke="#6e6259" stroke-width="2"/>
        </svg>`;
        c.innerHTML = `<div class="ui hg"><div class="ui-barra"><b>Mi casa</b><span>Buenas tardes · fuera 14 °C</span></div>
          <div class="hg-chips">
            <span class="hg-chip"><i>${I.termo}</i><b><span class="d-t">21,5</span> °C</b></span>
            <span class="hg-chip"><i>${I.rayo}</i><b><span class="d-kw">1,2</span> kW</b></span>
            <span class="hg-chip hg-seg"><i>${I.escudo}</i><b class="d-seg">Desarmada</b></span>
          </div>
          <div class="hg-plano" role="group" aria-label="Plano de la casa">
            ${Z.map(([k, n, , , [l, t, w, h], [lx, ly]]) => `<div class="hg-sala hg-${k}" data-z="${k}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"><i class="hg-luz" style="left:${lx}%;top:${ly}%"></i><em>${n}</em></div>`).join('')}
            ${muebles}
            <span class="hg-temp"><span class="d-t">21,5</span>°</span>
            ${Z.map(([k, n, , i, , , [px, py]]) => `<button type="button" class="hg-pin hg-pin-${i}" data-n="${k}" style="left:${px}%;top:${py}%" aria-label="${i === 'luz' ? 'Luz' : 'Alarma'} · ${n}">${I[i]}</button>`).join('')}
          </div>
          <div class="hg-disps">${Z.map(([k, n, d, i]) => `<button type="button" class="hg-disp hg-d-${i}" data-n="${k}" aria-label="${n} · ${d}"><span class="hg-ico">${I[i]}</span><b>${n}</b><small><span class="hg-est"></span></small></button>`).join('')}</div>
          <div class="hg-fila">
            <div class="hg-clima"><div class="hg-cab"><b>Clima</b><small class="d-modo">Calefacción</small></div>
              <div class="hg-mando"><button type="button" data-d="-0.5" aria-label="Bajar medio grado">−</button><div class="hg-dial"><output aria-live="polite"><span class="d-t">21,5</span>°</output><small>Salón</small></div><button type="button" data-d="0.5" aria-label="Subir medio grado">+</button></div></div>
            <div class="hg-energia"><div class="hg-cab"><b>Energía</b><small>hoy</small></div><b class="hg-kwh"><span class="d-kwh">8,4</span> kWh</b><small class="d-coste">≈ 1,26 €</small><div class="hg-barras"></div></div>
          </div>
          <div class="hg-escenas"><button type="button" data-r="sale"><span class="hg-ico">${I.salir}</span><b>Salgo de casa</b><small>Apaga y arma</small></button><button type="button" data-r="llega"><span class="hg-ico">${I.casa}</span><b>Llego a casa</b><small>Luz y 22 °C</small></button></div>
          <p class="ui-ia" aria-live="polite">Toca una estancia, una tarjeta o una escena.</p></div>`;
        const ia = c.querySelector('.ui-ia'), barras = c.querySelector('.hg-barras'), dial = c.querySelector('.hg-dial');
        const coma = (n, d = 1) => n.toFixed(d).replace('.', ',');
        const nombre = Object.fromEntries(Z.map(z => [z[0], z[1]]));
        const pintaBarras = () => { const m = Math.max(...hist); barras.innerHTML = hist.map((v, i) => `<i style="--v:${(v / m * 100).toFixed(0)}"${i === hist.length - 1 ? ' class="ahora"' : ''}></i>`).join(''); };
        const pinta = (energia) => {
          c.querySelectorAll('[data-n]').forEach(b => { const on = est[b.dataset.n]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
          c.querySelectorAll('.hg-sala').forEach(z => z.classList.toggle('on', !!est[z.dataset.z]));
          c.querySelectorAll('.hg-disp').forEach(b => { const k = b.dataset.n, on = est[k]; b.querySelector('.hg-est').textContent = k === 'alarma' ? (on ? 'Armada' : 'Desarmada') : (on ? 'Encendida' : 'Apagada'); });
          const luces = ['salon', 'cocina', 'terraza'].filter(k => est[k]).length;
          const kw = 0.35 + luces * 0.28 + Math.max(0, temp - 19) * 0.12;
          c.querySelectorAll('.d-kw').forEach(e => { e.textContent = coma(kw); });
          c.querySelectorAll('.d-t').forEach(e => { e.textContent = coma(temp); });
          const calor = temp >= 20;
          dial.style.setProperty('--p', ((temp - 16) / 10 * 75).toFixed(1));
          dial.classList.toggle('eco', !calor);
          c.querySelector('.d-modo').textContent = calor ? 'Calefacción' : 'Modo eco';
          const seg = c.querySelector('.d-seg'); seg.textContent = est.alarma ? 'Armada' : 'Desarmada';
          c.querySelector('.hg-seg').classList.toggle('armada', est.alarma);
          if (energia) { kwh += kw * 0.05; hist.push(kw); hist.shift(); pintaBarras(); }
          c.querySelector('.d-kwh').textContent = coma(kwh);
          c.querySelector('.d-coste').textContent = `≈ ${coma(kwh * 0.15, 2)} €`;
        };
        const escena = async (r) => {
          const mio = ++turno;
          r.classList.add('activa'); setTimeout(() => r.classList.remove('activa'), 900);
          if (r.dataset.r === 'sale') {
            ia.textContent = 'Escena «Salgo de casa»: apagando luces…';
            for (const k of ['cocina', 'salon', 'terraza']) { if (!est[k]) continue; est[k] = false; pinta(true); await espera(170); if (mio !== turno) return; }
            est.alarma = true; temp = 18; pinta(true);
            ia.textContent = 'Escena «Salgo de casa»: luces apagadas, clima en eco y alarma armada.';
          } else {
            est.alarma = false; pinta(true); await espera(170); if (mio !== turno) return;
            est.salon = true; temp = 22; pinta(true);
            ia.textContent = 'Escena «Llego a casa»: alarma desarmada, luz del salón y 22 °C.';
          }
          x.pista('El plano, el consumo y la seguridad cambian al momento.'); x.hecho();
        };
        c.addEventListener('click', (e) => {
          const s = e.target.closest('[data-n], .hg-sala'), t = e.target.closest('.hg-mando button'), r = e.target.closest('[data-r]');
          if (r) { escena(r); return; }
          if (s) {
            turno++;
            const k = s.dataset.n || s.dataset.z; est[k] = !est[k];
            ia.textContent = k === 'alarma' ? `Alarma ${est[k] ? 'armada: el sensor de la puerta vigila la entrada' : 'desarmada'}.` : `${nombre[k]}: luz ${est[k] ? 'encendida' : 'apagada'}.`;
          } else if (t) {
            const antes = temp; temp = Math.min(26, Math.max(16, temp + Number(t.dataset.d)));
            if (temp === antes) { dial.classList.remove('tope'); void dial.offsetWidth; dial.classList.add('tope'); ia.textContent = `Límite de ${coma(temp)} °C.`; return; }
            ia.textContent = temp >= 20 ? `Calefacción del salón a ${coma(temp)} °C.` : `Modo eco a ${coma(temp)} °C.`;
          } else return;
          pinta(true); x.pista('El plano, el consumo y la seguridad cambian al momento.'); x.hecho();
        });
        pintaBarras(); pinta(false);
      },
    },

