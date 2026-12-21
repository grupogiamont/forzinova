/* Forzinova · contenido compartido por las tres propuestas.
   Proyectos públicos, capacidades,
   fragmentos de interfaz dibujados en HTML y la intro tipo vídeo. */

const CAPACIDADES = {
  ia:   { nombre: 'IA aplicada',          frase: 'Modelos que clasifican, redactan, transcriben y deciden dentro del producto.' },
  d3:   { nombre: 'Experiencias 3D',      frase: 'Gemelos digitales y escenas en tiempo real que corren en el navegador.' },
  pago: { nombre: 'Pagos',                frase: 'Cobros con tarjeta, Apple Pay y Google Pay, repartos y conciliación.' },
  movil:{ nombre: 'Apps móviles',         frase: 'iOS y Android desde una base de código, publicadas en las tiendas.' },
  auto: { nombre: 'Automatización',       frase: 'Flujos que trabajan solos: WhatsApp, correo, CRM y avisos.' },
  nube: { nombre: 'Nube propia',          frase: 'Servidores, copias y despliegue continuo en infraestructura nuestra.' },
  cont: { nombre: 'Contenido y editorial',frase: 'Libros, informes, audio y vídeo generados y maquetados a escala.' },
};

const PROYECTOS = [
  { id: 'gmit', nombre: 'GM IT', tipo: 'Plataforma ITSM', estado: 'En producción',
    frase: 'Tickets, inventario, SLA y un asistente IA para equipos de soporte, en una sola consola.',
    puntos: ['Más de 15 módulos: incidencias, activos, contratos y base de conocimiento', 'El asistente IA clasifica cada ticket y propone la solución', 'Acceso remoto y monitorización integrados', 'Multiempresa, como servicio'],
    caps: ['ia', 'auto', 'nube'], color: '#e8c44a' },
  { id: 'shercoit', nombre: 'ShercoIT', tipo: 'Ecosistema IT para un grupo hotelero', estado: 'Creado y entregado',
    frase: 'Más de quince aplicaciones conectadas para las empresas y hoteles de un grupo: soporte, inventario, personal, acceso remoto e IA.',
    puntos: ['Tickets, inventario, personal, guardias y compras', 'Intranet con inicio de sesión único, 2FA y passkeys', 'Agente IA, monitorización y ciberseguridad propias', 'Entregado en noviembre de 2026 con su documentación'],
    caps: ['ia', 'nube', 'auto'], color: '#facc15' },
  { id: 'gmbar', nombre: 'GM Bar', tipo: 'Sistema operativo para ocio nocturno', estado: 'En producción',
    frase: 'El local entero en un gemelo digital 3D: mesas, barra, TPV, cashless y aforo en directo.',
    puntos: ['Gemelo digital 3D del local, mesa a mesa', 'TPV y pulseras cashless', 'Reservas, listas y aforo en tiempo real', 'Nueve módulos conectados'],
    caps: ['d3', 'pago', 'movil'], color: '#5ee1ff' },
  { id: 'agentes', nombre: 'Forzinova Automation', tipo: 'Fábrica de agentes para redes y chats', estado: 'En producción',
    frase: 'Una fábrica que monta agentes de IA para redes sociales y chats: publican, responden y pasan a una persona cuando hace falta.',
    puntos: ['Agentes para Instagram, Facebook, TikTok y WhatsApp', 'Cada agente nace de una plantilla de la fábrica', 'Campañas y publicaciones programadas', 'Respuestas en chat con IA y paso a una persona'],
    caps: ['auto', 'ia', 'cont'], color: '#ff6b6b' },
  { id: 'scan2tips', nombre: 'Scan2Tips', tipo: 'Pagos B2B y propinas por QR', estado: 'Beta',
    frase: 'El cliente escanea, elige la propina y paga en segundos. El equipo la recibe al momento.',
    puntos: ['Un QR por empleado o por mesa', 'Tarjeta, Apple Pay y Google Pay', 'Hostelería, belleza, reparto y más sectores', 'Panel de reparto para el equipo'],
    caps: ['pago', 'movil'], color: '#7cf29a' },
  { id: 'trismosim', nombre: 'Trismosim', tipo: 'Astrología y coaching holístico', estado: 'En desarrollo',
    frase: 'Cartas astrales calculadas al instante, consultas con cobro en línea e informes de coaching en PDF y web móvil.',
    puntos: ['Motor astrológico propio: carta natal y revolución solar', 'Reserva y cobro de consultas con Stripe', 'De la consulta grabada a un informe en PDF y una web interactiva', 'Área privada del cliente, sobre Payload CMS'],
    caps: ['pago', 'cont', 'ia'], color: '#ff9ecf' },
  { id: 'novalearn', nombre: 'NovaLearn', tipo: 'Plataforma de formación', estado: 'En desarrollo',
    frase: 'Cursos, rutas de aprendizaje y evaluación con un tutor IA que responde dentro de cada lección.',
    puntos: ['Rutas por nivel y progreso guardado', 'Tutor IA en cada lección', 'Evaluaciones y certificados', 'Panel para el formador'],
    caps: ['ia', 'cont'], color: '#b9a4ff' },
  { id: 'ventas', nombre: 'Sell2Auto', tipo: 'Automatización de ventas', estado: 'En producción',
    frase: 'Cada contacto de WhatsApp o de la web entra, se clasifica y recibe seguimiento sin que nadie lo toque.',
    puntos: ['Entrada desde WhatsApp, web y correo', 'Clasificación y respuesta con IA', 'Seguimiento y recordatorios', 'Informe diario de oportunidades'],
    caps: ['auto', 'ia'], color: '#4fd1c5' },
  { id: 'easylink', nombre: 'easylink', tipo: 'Blockchain y tokenización en PWA', estado: 'Prototipo',
    frase: 'Una blockchain propia para tokenizar activos, en una app web instalable con verificación de identidad y auditoría.',
    puntos: ['Desarrollo de blockchain y emisión de tokens', 'App web instalable (PWA) en móvil y escritorio', 'Alta de usuarios con KYC y controles AML', 'Panel de administración con registro de auditoría'],
    caps: ['pago', 'movil', 'nube'], color: '#34d399' },
  { id: 'print3d', nombre: 'Print3D', tipo: 'Marketplace de impresión 3D', estado: 'Publicado',
    frase: 'Catálogo de modelos, pedidos a medida y una red de fabricantes 3D que imprimen y envían a domicilio.',
    puntos: ['Modelos físicos, digitales y personalizados por categorías', 'Pedido personalizado a partir de tu idea', 'Red de fabricantes con sus materiales y capacidad diaria', 'Carrito, cuenta de cliente y seguimiento del envío'],
    caps: ['d3', 'pago', 'movil'], color: '#a78bfa' },
  { id: 'archivo', nombre: 'El Archivo de Ozain', tipo: 'Contenido y vídeo con IA', estado: 'En desarrollo',
    frase: 'Setenta y dos relatos convertidos en Reels, Shorts y vídeos de YouTube, con voz, subtítulos y montaje automáticos.',
    puntos: ['72 relatos narrados con voz de IA', 'Reel, Short y vídeo largo desde el mismo guion', 'Subtítulos y montaje automáticos', 'Vídeos para Instagram y YouTube; dos libros y ebook publicados en Amazon'],
    caps: ['cont', 'ia', 'auto'], color: '#d4a373' },
  { id: 'hogar', nombre: 'Digitaliza tu hogar', tipo: 'Domótica e IoT', estado: 'En producción',
    frase: 'Luces, clima, consumo y alarmas de la casa en un panel, con rutinas que se ejecutan solas.',
    puntos: ['Dispositivos de cualquier marca', 'Rutinas por hora, presencia o sensor', 'Consumo eléctrico en directo', 'Todo en local, sin depender de terceros'],
    caps: ['auto', 'movil', 'nube'], color: '#9ae66e' },
  { id: 'mt5', nombre: 'MT5 Signal Bridge', tipo: 'Puente de señales para MetaTrader 5', estado: 'En marcha',
    frase: 'Recibe señales y las convierte en órdenes en MetaTrader 5 mediante un asesor experto propio, con panel de control.',
    puntos: ['Asesor experto (EA) escrito en MQL5', 'Corre en una máquina virtual del clúster', 'Panel de control por túnel seguro', 'Copia diaria en el servidor de backups'],
    caps: ['auto', 'nube'], color: '#60a5fa' },
  { id: 'nube', nombre: 'Nube Forzinova', tipo: 'Infraestructura propia', estado: 'En producción',
    frase: 'Clúster de tres servidores, copias verificadas, Git y despliegue continuo. Todo nuestro.',
    puntos: ['Clúster Proxmox de tres nodos', 'Copias diarias con Proxmox Backup Server', 'Git y CI propios', 'PostgreSQL y monitorización'],
    caps: ['nube'], color: '#c9a227' },
  { id: 'appfactory', nombre: 'App Factory', tipo: 'Tu idea de app, de la conversación al presupuesto', estado: 'Próximamente',
    frase: 'Cuéntanos tu idea por texto o por audio. Una persona la revisa, te citamos a una reunión y te enviamos una propuesta con presupuesto.',
    puntos: ['Formulario público para describir la idea escribiendo o grabando audio', 'Seguimiento por un enlace privado, sin crear cuenta', 'Revisión por una persona antes de que la IA prepare el resumen', 'Reunión de 30 a 60 minutos y propuesta con precio'],
    caps: ['ia', 'auto'], color: '#ffc857' },
  { id: 'astra', nombre: 'Astra Studio', tipo: 'Plataforma para estudios de animación y producción audiovisual', estado: 'En desarrollo',
    frase: 'Un solo lugar para llevar un estudio de animación: proyectos, biblioteca, entregas y renderizado.',
    puntos: ['Proyectos, biblioteca y entregables de cada producción en un solo sitio', 'Trabajo de renderizado repartido entre equipos propios', 'Acceso protegido, solo para el equipo del estudio', 'Desarrollada y alojada en infraestructura propia'],
    caps: ['cont', 'nube'], color: '#4de0cf' },
  { id: 'clinico360', nombre: 'Clínico 360', tipo: 'Acompañamiento clínico con IA para la consulta', estado: 'En desarrollo',
    frase: 'La consulta se escucha, la IA prepara la historia, el récipe y las órdenes, el médico los revisa y firma, y el paciente sigue su tratamiento desde el móvil.',
    puntos: ['Borrador de historia, récipe y órdenes a partir de la consulta', 'El médico revisa y edita antes de firmar', 'Revisión del récipe contra alergias e interacciones', 'App del paciente: tratamiento, estudios, alergias y alarmas de cada toma'],
    caps: ['ia', 'movil'], color: '#8ab4ff' },
];

const APPS_SHERCO = ['Tickets','Inventario','Personal','Guardias','Clientes','Hoteles','Agenda','Tareas','Compras','Agente IA','Remoto','Despliegue','Sentinel','Monitor','Dash','Brain','ID','Nube','Cibersec','Intranet','Auth'];

/* ---------- Fragmentos de interfaz (dibujados en HTML, contenido de cada producto) ---------- */
function fragmento(id) {
  const f = {
    gmit: `<div class="ui ui-gmit" data-ui>
      <div class="ui-barra"><b>GM IT</b><span>Incidencias · hoy</span></div>
      <table><tr><th>N.º</th><th>Asunto</th><th>IA</th><th>SLA</th></tr>
      <tr><td>4812</td><td>VPN no conecta en portátil</td><td class="ok">Red · 92 %</td><td>1 h 40</td></tr>
      <tr><td>4811</td><td>Alta de usuario en ERP</td><td class="ok">Accesos · 97 %</td><td>3 h 05</td></tr>
      <tr class="aviso"><td>4809</td><td>Impresora planta 2 sin tóner</td><td class="ok">Hardware · 88 %</td><td>0 h 12</td></tr>
      <tr><td>4807</td><td>Correo rebota a cliente</td><td class="ok">Correo · 81 %</td><td>5 h 30</td></tr></table>
      <p class="ui-ia">Sugerencia IA para 4812: reinstalar el perfil VPN desde la base de conocimiento (art. 112).</p></div>`,
    gmbar: `<div class="ui ui-gmbar" data-ui>
      <div class="ui-barra"><b>GM Bar</b><span>Sábado · 01:24 · aforo 312 / 400</span></div>
      <div class="plano">${Array.from({length: 18}, (_, i) => `<i class="${[2,5,6,9,13,16].includes(i) ? 'ocupada' : [11].includes(i) ? 'pide' : ''}">${i + 1}</i>`).join('')}<em class="barra-plano">Barra</em></div>
      <div class="ui-fila"><span>Caja</span><b>8.940 €</b><span>Cashless</span><b>71 %</b><span>Mesa 12</span><b>pide</b></div></div>`,
    scan2tips: `<div class="ui ui-movil" data-ui>
      <div class="movil-top">Bar La Ribera · Lucía</div>
      <p class="movil-t">¿Cuánta propina?</p>
      <div class="propinas"><span>1 €</span><span class="sel">2 €</span><span>5 €</span><span>Otra</span></div>
      <div class="movil-btn">Pagar 2,00 € con Apple Pay</div>
      <p class="movil-nota">Lucía la recibe al momento</p></div>`,
    novalearn: `<div class="ui ui-curso" data-ui>
      <div class="ui-barra"><b>NovaLearn</b><span>Automatización con IA · nivel 2</span></div>
      <ol class="lecciones"><li class="hecha">Qué es un flujo</li><li class="hecha">Disparadores y acciones</li><li class="actual">Conectar WhatsApp</li><li>Respuestas con IA</li><li>Proyecto final</li></ol>
      <div class="tutor"><b>Tutor IA</b> El disparador se activa con cada mensaje entrante; prueba a filtrar por palabra clave.</div></div>`,
    trismosim: `<div class="ui ui-carta" data-ui>
      <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" stroke-width="1.5"/>${Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${100 + 64 * Math.cos(a)}" y1="${100 + 64 * Math.sin(a)}" x2="${100 + 92 * Math.cos(a)}" y2="${100 + 92 * Math.sin(a)}" stroke="currentColor" stroke-width="1.5"/>`; }).join('')}<polyline points="60,70 140,82 112,150 60,70" fill="none" stroke="#ff9ecf" stroke-width="2"/></svg>
      <div><b>Carta natal</b><p>Sol en Leo · Luna en Piscis · Ascendente Escorpio</p><div class="movil-btn">Reservar consulta · 60 €</div></div></div>`,
    archivo: `<div class="ui ui-video" data-ui><div class="ui-barra"><b>Autocast</b><span>Relato 07 · listo para subir</span></div>
      <div class="vfila"><div class="vfotograma"><small>Relato 07</small><p><b>Aquella casa</b> tenía un pasillo…</p><i></i></div>
      <div class="vdestinos"><span class="ig">Instagram · Reel</span><span class="yt">YouTube · Short y vídeo</span><span class="az">Amazon · 2 libros y ebook</span></div></div></div>`,
    ventas: `<div class="ui ui-chat" data-ui><div class="ui-barra"><b>Ventas</b><span>WhatsApp · entrante</span></div>
      <p class="burbuja">Hola, ¿hacéis apps para restaurantes?</p><p class="burbuja yo">¡Hola! Sí. ¿Es para reservas, carta digital o pagos en mesa?</p>
      <div class="ui-fila"><span>Etiqueta IA</span><b>Hostelería · caliente</b><span>Seguimiento</span><b>mañana 10:00</b></div></div>`,
    agentes: `<div class="ui ui-chat" data-ui><div class="ui-barra"><b>Fábrica de agentes</b><span>4 agentes activos</span></div>
      <div class="interruptores"><span class="on">Instagram</span><span class="on">WhatsApp</span><span class="on">Facebook</span><span class="on">TikTok</span></div>
      <p class="burbuja">¿Tenéis hueco esta semana?</p><p class="burbuja yo">Sí: jueves a las 17:00. ¿Te lo reservo?</p>
      <p class="ui-ia">Agente «Citas» · respondió en 4 s · pasa a una persona si hay dudas</p></div>`,
    shercoit: `<div class="ui ui-bigbang" data-ui><div class="bb-nucleo"><b>ShercoIT</b></div>${APPS_SHERCO.map((n, i) => { const fuera = i >= 9, k = fuera ? i - 9 : i, tot = fuera ? APPS_SHERCO.length - 9 : 9, a = (k + (fuera ? .5 : 0)) / tot * Math.PI * 2 - Math.PI / 2; return `<span class="bb-app${fuera ? ' fuera' : ''}" style="--tx:${(Math.cos(a) * (fuera ? 41 : 24)).toFixed(1)}cqw;--ty:${(Math.sin(a) * (fuera ? 39 : 25)).toFixed(1)}cqh;--i:${i}">${n}</span>`; }).join('')}</div>`,
    mt5: `<div class="ui ui-nodos" data-ui><div class="ui-barra"><b>Signal Bridge</b><span>v1.6.9 · conectado</span></div>
      <div class="ui-fila"><span>Origen</span><b>señal recibida</b><span>EA MQL5</span><b>en línea</b></div>
      <div class="nodo"><b>VM</b><span class="carga" style="--c:34%"></span><em>34 %</em></div>
      <p class="ui-ia">Última señal procesada hace 2 min · copia de las 03:00 verificada</p></div>`,
    easylink: `<div class="ui ui-nodos" data-ui><div class="ui-barra"><b>easylink</b><span>Cadena · bloque 18.204</span></div>
      <div class="bloques">${[18201, 18202, 18203, 18204].map((n, i) => `<span${i === 3 ? ' class="nuevo"' : ''}>#${n}<em>${['3 tx', '5 tx', '2 tx', '4 tx'][i]}</em></span>`).join('')}</div>
      <div class="ui-fila"><span>Token</span><b>EZL · emitido</b><span>KYC</span><b>verificado</b></div></div>`,
    print3d: `<div class="ui ui-print" data-ui><div class="ui-barra"><b>Print3D</b><span>Pedido · imprimiendo</span></div>
      <div class="capas">${Array.from({length: 12}, (_, i) => `<i style="--w:${60 + Math.sin(i * .6) * 25}%"></i>`).join('')}</div>
      <div class="ui-fila"><span>Macetero geométrico</span><b>18,00 €</b><span>Fabricante</span><b>PETG · asignado</b></div></div>`,
    hogar: `<div class="ui ui-hogar" data-ui><div class="ui-barra"><b>Casa</b><span>21,4 °C · 1,2 kW ahora</span></div>
      <div class="interruptores"><span class="on">Salón</span><span>Cocina</span><span class="on">Terraza</span><span>Alarma</span></div>
      <p class="ui-ia">Rutina «Salgo de casa»: apagar luces, bajar persianas, armar alarma.</p></div>`,
    nube: `<div class="ui ui-nodos" data-ui><div class="ui-barra"><b>Clúster</b><span>3 nodos · en línea</span></div>
      ${['nodo-a', 'nodo-b', 'nodo-c'].map((n, i) => `<div class="nodo"><b>${n}</b><span class="carga" style="--c:${[38, 61, 24][i]}%"></span><em>${[38, 61, 24][i]} %</em></div>`).join('')}
      <p class="ui-ia">Copia de las 03:00 verificada · último despliegue hace 12 min</p></div>`,
    appfactory: `<div class="ui ui-af" data-ui><div class="ui-barra"><b>App Factory</b><span>Nueva idea · borrador</span></div>
      <div class="af-tarjeta"><p class="af-t">Cuéntanos tu idea</p>
        <p class="af-texto">Una app para que los socios de mi gimnasio reserven clases y reciban avisos…</p>
        <div class="af-voz"><span class="af-mic"><i></i></span><span class="af-onda">${[5, 9, 14, 8, 12, 17, 10, 6, 13, 9, 15, 7, 11, 5].map(h => `<i style="--h:${h}px"></i>`).join('')}</span><em>0:42</em></div></div>
      <ol class="af-pasos"><li class="hecho">Idea</li><li class="actual">Reunión</li><li>Propuesta</li></ol></div>`,
    astra: `<div class="ui ui-astra" data-ui><div class="ui-barra"><b>Astra Studio</b><span>Corto «Faro» · secuencia 03</span></div>
      <div class="as-tira">${['3A', '3B', '3C', '3D', '3E', '3F'].map((n, i) => `<span class="as-f${i === 2 ? ' sel' : ''}" style="--i:${i}"><i></i><em>${n}</em></span>`).join('')}</div>
      <div class="as-render"><span>Render · plano 3C</span><span class="as-barra" style="--c:64%"></span><em>64 %</em></div></div>`,
    clinico360: `<div class="ui ui-c360" data-ui><div class="ui-barra"><b>Clínico 360</b><span>Consulta · paciente demo</span></div>
      <div class="c3-escucha"><span class="c3-punto"></span><em>Escuchando la consulta</em><span class="c3-onda">${[6, 12, 8, 16, 10, 5, 14, 9, 17, 7, 12, 6].map(h => `<i style="--h:${h}px"></i>`).join('')}</span></div>
      <ul class="c3-lista"><li><b>Historia</b><span>borrador listo</span></li><li><b>Récipe</b><span>alergias revisadas ✓</span></li><li><b>Órdenes</b><span>2 por revisar</span></li></ul>
      <div class="c3-firma"><span>Revisa y firma</span><span class="c3-gema">Firmar</span></div></div>`,
  };
  return f[id] || '';
}

/* ---------- Coincidencia de una idea con capacidades y proyectos (la «cosa viva») ---------- */
const CLAVES = {
  ia: ['ia', 'inteligencia', 'chat', 'agente', 'redes', 'instagram', 'tiktok', 'asistente', 'bot', 'gpt', 'claude', 'clasific', 'transcrib', 'voz', 'tutor', 'automát'],
  d3: ['3d', 'impres', 'pieza', 'gemelo', 'virtual', 'inmersiv', 'realidad', 'mapa', 'plano', 'juego', 'metaverso'],
  pago: ['pago', 'blockchain', 'token', 'cripto', 'pagos', 'cobr', 'tienda', 'propina', 'reserva', 'stripe', 'factur', 'suscrip', 'venta', 'ecommerce', 'tpv'],
  movil: ['app', 'móvil', 'movil', 'android', 'iphone', 'ios', 'qr'],
  auto: ['automat', 'whatsapp', 'crm', 'correo', 'flujo', 'aviso', 'lead', 'domótic', 'domotic', 'casa', 'hogar'],
  nube: ['servidor', 'nube', 'hosting', 'infra', 'copia', 'backup', 'seguridad', 'datos'],
  cont: ['libro', 'curso', 'formación', 'formacion', 'contenido', 'informe', 'pdf', 'vídeo', 'video', 'podcast', 'blog', 'editorial'],
};
function analizarIdea(texto) {
  const t = (texto || '').toLowerCase();
  const caps = Object.keys(CLAVES).filter(c => CLAVES[c].some(k => t.includes(k)));
  if (!caps.length && t.trim()) caps.push('ia', 'movil');
  const proyectos = PROYECTOS.map(p => ({ p, n: p.caps.filter(c => caps.includes(c)).length }))
    .filter(x => x.n).sort((a, b) => b.n - a.n).slice(0, 3).map(x => x.p);
  return { caps, proyectos };
}
function enlaceCorreo(idea, caps) {
  const asunto = 'Quiero construir algo con Forzinova';
  const cuerpo = `Mi idea: ${idea}\n\nCapacidades que necesitaría: ${caps.map(c => CAPACIDADES[c].nombre).join(', ')}\n\n`;
  return `mailto:contacto@forzinova.com?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
}

/* ---------- Logo ---------- */
/* Logo maestro: medios/marca/forzinova-logo.svg (se genera con medios/marca/logo.py) */
const LOGO = `<img class="logo-fz" src="/medios/marca/forzinova-logo.svg" alt="" aria-hidden="true">`;

/* ---------- Intro tipo vídeo (guion común; cada propuesta pinta su propio fondo) ----------
   Escenas: logo → idea → reel de proyectos → capacidades → final con botón.
   Botón «Saltar», barra de progreso, se ve una vez por sesión y se puede repetir. */
const ESCENAS = [
  { id: 'logo',  ms: 3200 },
  { id: 'idea',  ms: 3400 },
  { id: 'reel',  ms: 19200 },
  { id: 'caps',  ms: 3600 },
  { id: 'final', ms: 0 },
];
function montarIntro({ onEscena, onFin, clave = 'fz-intro' } = {}) {
  const raiz = document.getElementById('intro');
  if (!raiz) return;
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* El carrusel enseña la misma pantalla de iPhone que la demo «Ver app» de cada proyecto (si demos.js está cargado) */
  const ESCAPARATE = ['agentes', 'gmbar', 'shercoit', 'print3d', 'scan2tips', 'gmit', 'hogar', 'trismosim', 'clinico360'];
  const vista = (id) => (window.pantallaDemo && pantallaDemo(id)) || (window.miniaturaWeb && miniaturaWeb(id)) || '';
  const conIphone = window.pantallaDemo ? ESCAPARATE.map(id => PROYECTOS.find(p => p.id === id)).filter(p => p && vista(p.id)) : [];
  const reel = conIphone.length ? conIphone : PROYECTOS.filter(p => p.id !== 'nube').slice(0, 6);
  raiz.querySelectorAll(':scope > :not(.in-fondo)').forEach(n => n.remove());
  raiz.insertAdjacentHTML('beforeend', `
    <div class="in-escena" data-e="logo"><div class="in-logo">${LOGO}</div><p class="in-marca">FORZINOVA</p></div>
    <div class="in-escena" data-e="idea"><p class="in-grande">Ideas que aún no existen.</p><p class="in-grande in-oro">Las construimos.</p></div>
    <div class="in-escena" data-e="reel">${reel.map((p, i) => `<div class="in-reel" data-i="${i}" style="--c:${p.color}"><div class="in-reel-ui">${(conIphone.length && vista(p.id)) || fragmento(p.id)}</div><div class="in-reel-txt"><b>${p.nombre}</b><span>${p.tipo}</span></div></div>`).join('')}</div>
    <div class="in-escena" data-e="caps"><div class="in-caps">${Object.values(CAPACIDADES).map((c, i) => `<span style="--i:${i}">${c.nombre}</span>`).join('')}</div></div>
    <div class="in-escena" data-e="final"><div class="in-logo pequeño">${LOGO}</div><p class="in-grande">¿Qué construimos contigo?</p><button class="in-entrar" type="button">Entrar</button></div>
    <button class="in-saltar" type="button">Saltar intro</button>
    <div class="in-progreso"><i></i></div>`);
  const barra = raiz.querySelector('.in-progreso i');
  const total = ESCENAS.reduce((s, e) => s + e.ms, 0);
  let t0 = performance.now(), idx = -1, vivo = true, timerReel;
  const cerrar = () => {
    if (!vivo) return; vivo = false; clearInterval(timerReel);
    sessionStorage.setItem(clave, '1');
    raiz.classList.add('fuera');
    setTimeout(() => { raiz.hidden = true; raiz.classList.remove('fuera'); const v = raiz.querySelector('video'); v && v.pause(); }, reducido ? 0 : 900);
    onFin && onFin();
  };
  raiz.querySelector('.in-saltar').onclick = cerrar;
  raiz.querySelector('.in-entrar').onclick = cerrar;
  addEventListener('keydown', function esc(e) { if (e.key === 'Escape' && vivo) { cerrar(); removeEventListener('keydown', esc); } });
  const ir = (i) => {
    idx = i;
    raiz.querySelectorAll('.in-escena').forEach(s => s.classList.toggle('activa', s.dataset.e === ESCENAS[i].id));
    onEscena && onEscena(ESCENAS[i].id, i);
    if (ESCENAS[i].id === 'reel') {
      const tarjetas = raiz.querySelectorAll('.in-reel'); let k = 0;
      const pon = () => tarjetas.forEach((t, j) => t.classList.toggle('activa', j === k));
      pon(); timerReel = setInterval(() => { k = (k + 1) % tarjetas.length; pon(); }, ESCENAS[i].ms / tarjetas.length);
    } else clearInterval(timerReel);
    if (ESCENAS[i].ms) setTimeout(() => vivo && ir(i + 1), ESCENAS[i].ms);
    else raiz.querySelector('.in-entrar').focus();
  };
  const tic = () => { if (!vivo) return; barra.style.transform = `scaleX(${Math.min(1, (performance.now() - t0) / total)})`; requestAnimationFrame(tic); };
  raiz.hidden = false;
  /* el vídeo de fondo se pide solo cuando la intro se muestra (preload="none"): quien no la ve no lo descarga */
  const vid = raiz.querySelector('video'); if (vid && vid.getClientRects().length) vid.play().catch(() => {});
  if (reducido) { ir(ESCENAS.length - 1); barra.style.transform = 'scaleX(1)'; return; }
  ir(0); tic();
}
function introSiToca(opciones) {
  const forzar = location.hash === '#intro';
  if (!forzar && sessionStorage.getItem(opciones.clave || 'fz-intro')) { document.getElementById('intro').hidden = true; opciones.onFin && opciones.onFin(); return; }
  montarIntro(opciones);
}

/* ---------- Entradas al hacer scroll (cabecera, texto, imagen escalonados) ---------- */
function entradas() {
  const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: 0.18 });
  document.querySelectorAll('[data-entra]').forEach(el => {
    [...el.children].forEach((h, i) => h.style.setProperty('--d', `${i * 80}ms`));
    io.observe(el);
  });
}
