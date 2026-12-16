    /* ---------- Nube Forzinova: desplegar sin cortes y aguantar la caída de un nodo ---------- */
    nube: {
      pista: 'Despliega una versión o simula la caída de un nodo: el servicio no se corta.',
      pintar(c, x) {
        const nodos = [{ n: 'nodo-a', cpu: 38, ok: true, v: '2.3' }, { n: 'nodo-b', cpu: 61, ok: true, v: '2.3' }, { n: 'nodo-c', cpu: 24, ok: true, v: '2.3' }];
        let version = '2.3', ocupado = false, rps = 412, p95 = 84, min = 22;
        const R = 13, CIRC = 2 * Math.PI * R;
        c.innerHTML = `<div class="ui nb">
          <div class="ui-barra"><b>Clúster</b><span>producción · <span class="nb-ver">v2.3</span></span></div>
          <div class="nb-topo"><header><span class="nb-estado"><i></i><b>Operativo</b></span><small class="nb-vivos">3 de 3 nodos</small></header>
            <svg class="nb-lineas" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">${[50, 150, 250].map((xx, i) => `<path data-l="${i}" d="M150 22 C150 55 ${xx} 45 ${xx} 78" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
            <span class="nb-lb">Balanceador</span>
            <div class="nb-nodos"></div></div>
          <div class="nb-metricas"><div><small>Peticiones/s</small><b class="nb-rps">412</b></div><div><small>Latencia p95</small><b class="nb-p95">84 ms</b></div><div><small>Errores</small><b class="nb-err">0,00 %</b></div></div>
          <div class="nb-acciones"><button type="button" class="nb-desplegar" data-a="desplegar">Desplegar v2.4</button><button type="button" class="nb-caida" data-a="caida">Simular fallo</button></div>
          <div class="nb-uptime"><div><b>Disponibilidad</b><small>últimas 24 h</small></div><em>99,98 %</em><span>${Array.from({ length: 24 }, (_, i) => `<i${i === 14 ? ' class="aviso"' : ''}></i>`).join('')}</span></div>
          <ol class="nb-log" aria-live="polite"><li><time>03:00</time>Copia verificada en el almacén externo</li><li><time>02:14</time>Certificados renovados automáticamente</li></ol></div>`;
        const log = c.querySelector('.nb-log');
        const apunta = (t, tipo) => { min++; const li = document.createElement('li'); li.className = 'nuevo ' + (tipo || ''); li.innerHTML = `<time>14:${String(min).padStart(2, '0')}</time>`; li.append(t); log.prepend(li); while (log.children.length > 2) log.lastChild.remove(); };
        function pinta(activo) {
          c.querySelector('.nb-nodos').innerHTML = nodos.map((k, i) => `<div class="nb-nodo${k.ok ? '' : ' caido'}${i === activo ? ' actualiza' : ''}"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="${R}" fill="none" stroke="#e5e5ea" stroke-width="3.5"/><circle class="nb-aro" cx="16" cy="16" r="${R}" fill="none" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="${CIRC.toFixed(1)}" style="stroke-dashoffset:${(CIRC * (1 - (k.ok ? k.cpu : 0) / 100)).toFixed(1)}" transform="rotate(-90 16 16)"/></svg><b>${k.n}</b><small>${!k.ok ? 'sin respuesta' : i === activo ? 'actualizando…' : `CPU ${k.cpu} % · v${k.v}`}</small></div>`).join('');
          c.querySelectorAll('.nb-lineas path').forEach((p, i) => p.classList.toggle('cortada', !nodos[i].ok));
          const vivos = nodos.filter(k => k.ok).length, est = c.querySelector('.nb-estado');
          est.classList.toggle('degradado', vivos < 3); est.querySelector('b').textContent = vivos < 3 ? 'Degradado · sin cortes' : 'Operativo';
          c.querySelector('.nb-vivos').textContent = `${vivos} de 3 nodos`;
          c.querySelector('.nb-ver').textContent = 'v' + version;
          c.querySelector('.nb-rps').textContent = rps; c.querySelector('.nb-p95').textContent = p95 + ' ms';
        }
        c.querySelector('.nb-acciones').addEventListener('click', async (e) => {
          const b = e.target.closest('button'); if (!b || b.disabled || ocupado) return;
          if (b.dataset.a === 'desplegar') {
            ocupado = true; b.disabled = true; b.textContent = 'Desplegando…';
            for (let i = 0; i < nodos.length; i++) {
              if (!nodos[i].ok) continue;
              const antes = nodos[i].cpu; nodos[i].cpu = 0; p95 += 6; pinta(i); await espera(700); if (!x.vivo()) return;
              nodos[i].cpu = antes; nodos[i].v = '2.4'; p95 -= 6; pinta(-1);
            }
            version = '2.4'; pinta(-1); b.textContent = 'v2.4 desplegada'; b.classList.add('ok');
            apunta('v2.4 desplegada nodo a nodo · 0 s sin servicio', 'ok'); ocupado = false;
          } else {
            const k = nodos[1];
            if (k.ok) { k.ok = false; nodos[0].cpu = Math.min(95, nodos[0].cpu + 30); nodos[2].cpu = Math.min(95, nodos[2].cpu + 31); p95 = 97; b.textContent = 'Recuperar'; apunta('nodo-b no responde · tráfico redirigido', 'mal'); }
            else { k.ok = true; k.v = version; nodos[0].cpu = 38; nodos[2].cpu = 24; p95 = 84; b.textContent = 'Simular fallo'; apunta('nodo-b recuperado y sincronizado', 'ok'); }
            pinta(-1);
          }
          x.pista('Infraestructura propia: despliegues sin cortes y tolerante a fallos.'); x.hecho();
        });
        pinta(-1);
      },
    },
