// ============================================
// KITTY FLOWERS - MENU + TEMA + EVENTO + AVISOS + ADMIN + RULETA
// ============================================

// ╔══════════════════════════════════════════╗
// ║   CONFIGURACIÓN: ACÁ PONÉS TUS COSAS     ║
// ╚══════════════════════════════════════════╝

// 1) BACKEND (opcional pero necesario para que sea "1 persona por casilla" de verdad y para que
//    los avisos los vean TODAS). Pegá acá la URL de tu Apps Script (te dejé backend-apps-script.gs).
//    Si lo dejás vacío, todo funciona en "modo local de prueba" (solo en tu dispositivo).
const API_URL = 'https://script.google.com/macros/s/AKfycbz6iUbqTzPqguVvIXF57W-awVs1VsUrpc4VY3cQqFlc1J0V8eIidTbRGqo80PthBJ_Y/exec';

// 2) WEBHOOK donde llega el número de quien reclama. Solo se usa si API_URL está vacío
//    (si usás el backend, el webhook se pone en el backend). Puede ser un webhook de Discord u otro.
const WEBHOOK_RECLAMO_URL = '';

// 3) Días que ya pasaron: del 1 al N quedan en gris y no se pueden abrir.
const ADV_PASADOS = 8;

// 4) HORA EXACTA en que se abre cada casilla. HORA DE PARAGUAY (termina en -03:00).
//    Formato: 'AAAA-MM-DDTHH:MM:SS-03:00'   Ejemplo: '2026-12-10T16:57:00-03:00' = 10 de diciembre, 4:57 pm.
//    (Esta hora NO se muestra en la página. Con el backend, ni siquiera viaja en el código.)
const ADV_APERTURA = {
   9: '2026-12-10T12:00:00-03:00',
  10: '2026-12-11T12:00:00-03:00',
  11: '2026-12-12T12:00:00-03:00',
  12: '2026-12-13T12:00:00-03:00',
  13: '2026-12-14T12:00:00-03:00',
  14: '2026-12-15T12:00:00-03:00',
  15: '2026-12-16T12:00:00-03:00',
  16: '2026-12-17T12:00:00-03:00',
  17: '2026-12-18T12:00:00-03:00',
  18: '2026-12-19T12:00:00-03:00',
  19: '2026-12-20T12:00:00-03:00',
  20: '2026-12-21T12:00:00-03:00',
  21: '2026-12-22T12:00:00-03:00',
  22: '2026-12-23T12:00:00-03:00',
  23: '2026-12-24T12:00:00-03:00',
  24: '2026-12-25T12:00:00-03:00'
};

// 5) IMAGEN QUE APARECE AL ABRIR cada casilla (la del premio). Pegá el link entre las comillas.
//    Si queda vacía, se muestra un mensaje de "es tuya".
const ADV_PREMIOS = {
   1: '',  2: '',  3: '',  4: '',  5: '',  6: '',  7: '',  8: '',
   9: '', 10: '', 11: '', 12: '', 13: '', 14: '', 15: '', 16: '',
  17: '', 18: '', 19: '', 20: '', 21: '', 22: '', 23: '', 24: ''
};

// 6) La imagen de cada puerta (la que se ve cerrada).
const ADV_IMGS = [
  'https://i.postimg.cc/CM6235VX/IMG-20261208-WA3414.jpg',
  'https://i.postimg.cc/sf0LkxR8/IMG-20261208-WA6039.jpg',
  'https://i.postimg.cc/T2Hsz1XC/IMG-20261208-WA8281.jpg',
  'https://i.postimg.cc/RCbYkhzR/IMG-20261208-WA0397.jpg',
  'https://i.postimg.cc/rsbYxnJr/IMG-20261208-WA0149.jpg',
  'https://i.postimg.cc/d3XSrHB1/IMG-20261208-WA1750.jpg',
  'https://i.postimg.cc/vTjSfqzG/IMG-20261208-WA7001.jpg',
  'https://i.postimg.cc/8c3nMKHG/IMG-20261208-WA8698.jpg',
  'https://i.postimg.cc/3NWcy5g5/IMG-20261208-WA6080.jpg',
  'https://i.postimg.cc/0jrB6Rpg/IMG-20261208-WA8628.jpg',
  'https://i.postimg.cc/mDLqsFkt/7-sin-titulo-20261208180553.png',
  'https://i.postimg.cc/brdBGc1F/IMG-20261208-WA9532.jpg',
  'https://i.postimg.cc/wvqPpsM6/IMG-20261208-WA5712.jpg',
  'https://i.postimg.cc/kGDpV3Wf/IMG-20261208-WA5729.jpg',
  'https://i.postimg.cc/brdBGc1x/IMG-20261208-WA9666.jpg',
  'https://i.postimg.cc/90zn45yG/IMG-20261208-WA2926.jpg',
  'https://i.postimg.cc/5yjRHd88/IMG-20261208-WA5490.jpg',
  'https://i.postimg.cc/TwtsYY5Q/IMG-20261208-WA7585.jpg',
  'https://i.postimg.cc/85p3SrcC/IMG-20261208-WA3990.jpg',
  'https://i.postimg.cc/V6KhLL0v/IMG-20261208-WA3676.jpg',
  'https://i.postimg.cc/rmfHFFRw/IMG-20261208-WA8342.jpg',
  'https://i.postimg.cc/hj2YPPQD/IMG-20261208-WA0795.jpg',
  'https://i.postimg.cc/PxXcj8JJ/IMG-20261208-WA3125.jpg',
  'https://i.postimg.cc/TwdS6W1h/IMG-20261208-WA6283.jpg'
];

// Claves guardadas como "huella" (hash), así no quedan escritas a la vista en el código.
const ADMIN_HASH  = '18de8b5135f55eb0b4530db42979b95c7e35471c476565bd23a6c02928649c4a';
const AVISOS_HASH = '937298e8e2d7b8092664624930490b04193066c2c41ea572395718fef9968953';

// ============================================
// Utilidades
// ============================================
const root = document.documentElement;
const viewEls = document.querySelectorAll('.view');

function cargarJSON(k, def) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
function guardarJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

async function sha256(t) {
  if (!window.crypto || !crypto.subtle) throw new Error('sin crypto');
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

let toastTimer;
function toast(t) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = t;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function hace(ts) {
  const s = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (s < 5) return 'justo ahora';
  if (s < 60) return 'hace ' + s + ' segundos';
  const m = Math.floor(s / 60);
  if (m < 60) return 'hace ' + m + (m === 1 ? ' minuto' : ' minutos');
  const h = Math.floor(m / 60);
  if (h < 24) return 'hace ' + h + (h === 1 ? ' hora' : ' horas');
  const d = Math.floor(h / 24);
  if (d < 30) return 'hace ' + d + (d === 1 ? ' día' : ' días');
  const mo = Math.floor(d / 30);
  if (mo < 12) return 'hace ' + mo + (mo === 1 ? ' mes' : ' meses');
  const a = Math.floor(mo / 12);
  return 'hace ' + a + (a === 1 ? ' año' : ' años');
}

// ============================================
// Navegación
// ============================================
function go(v) {
  document.querySelectorAll('.nav-btn').forEach(b => {
    const on = b.dataset.view === v;
    b.classList.toggle('active', on);
    if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    if (on) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  });
  viewEls.forEach(s => s.classList.toggle('show', s.id === 'view-' + v));
  if (v === 'evento') cerrarCalendario();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (v === 'evento' || v === 'actualizaciones') refrescarEstado();
  if (v === 'actualizaciones') cerrarBanner();
}
document.querySelectorAll('.nav-btn').forEach(b => b.onclick = () => go(b.dataset.view));

function abrirCalendario() {
  document.getElementById('eventosInicio').classList.add('hidden');
  document.getElementById('calendarioAdviento').classList.remove('hidden');
}
function cerrarCalendario() {
  const inicio = document.getElementById('eventosInicio');
  const calendario = document.getElementById('calendarioAdviento');
  if (!inicio || !calendario) return;
  inicio.classList.remove('hidden');
  calendario.classList.add('hidden');
}

// ============================================
// Modo claro / oscuro
// ============================================
function setTheme(t, save) {
  root.setAttribute('data-theme', t);
  const btn = document.getElementById('themeBtn');
  if (btn) btn.setAttribute('aria-pressed', t === 'dark');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#231520' : '#FFC9DA');
  if (save) { try { localStorage.setItem('kitty_theme', t); } catch (e) {} }
  drawWheel();
}
function toggleTheme() {
  root.classList.add('theme-anim');
  setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  clearTimeout(window._themeTimer);
  window._themeTimer = setTimeout(() => root.classList.remove('theme-anim'), 500);
}

// ============================================
// Nieve ❄
// ============================================
(function nieve() {
  const cont = document.getElementById('snow');
  if (!cont || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const n = window.innerWidth < 600 ? 22 : 38;
  const formas = ['❄', '❅', '❆', '•'];
  for (let i = 0; i < n; i++) {
    const f = document.createElement('span');
    f.className = 'flake';
    f.textContent = formas[i % formas.length];
    f.style.left = (Math.random() * 100) + '%';
    f.style.fontSize = (9 + Math.random() * 14) + 'px';
    f.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
    f.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
    f.style.animationDuration = (9 + Math.random() * 12) + 's';
    f.style.animationDelay = (-Math.random() * 20) + 's';
    cont.appendChild(f);
  }
})();

// ============================================
// Sonidos (se generan solos, no hace falta ningún archivo)
// ============================================
let audioCtx = null;
function getAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function clicMetal(ctx, t, fuerza) {
  // ruido filtrado = "clic" metálico del picaporte
  const len = Math.floor(ctx.sampleRate * 0.06);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 5;
  const g = ctx.createGain(); g.gain.setValueAtTime(0.9 * fuerza, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
  src.connect(bp); bp.connect(g); g.connect(ctx.destination);
  src.start(t);
}
function sonidoCerrado() {
  // llave trancada: 3 sacudidas del picaporte + "clonc" de la cerradura
  try {
    const ctx = getAudio(); if (!ctx) return;
    const t = ctx.currentTime + 0.02;
    [0, 0.13, 0.27].forEach((dt, i) => clicMetal(ctx, t + dt, i === 2 ? 0.8 : 1));
    const o = ctx.createOscillator(); o.type = 'triangle';
    o.frequency.setValueAtTime(150, t + 0.36); o.frequency.exponentialRampToValueAtTime(55, t + 0.5);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t + 0.36); g.gain.exponentialRampToValueAtTime(0.7, t + 0.375); g.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
    o.connect(g); g.connect(ctx.destination); o.start(t + 0.36); o.stop(t + 0.55);
    if (navigator.vibrate) navigator.vibrate([40, 40, 40, 40, 70]);
  } catch (e) {}
}
function sonidoExito() {
  try {
    const ctx = getAudio(); if (!ctx) return;
    const t = ctx.currentTime;
    [659, 784, 1047].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t + i * 0.1); g.gain.exponentialRampToValueAtTime(0.35, t + i * 0.1 + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.1 + 0.35);
      o.connect(g); g.connect(ctx.destination); o.start(t + i * 0.1); o.stop(t + i * 0.1 + 0.4);
    });
  } catch (e) {}
}

// ============================================
// Comunicación con el backend (si hay API_URL)
// ============================================
async function postAPI(obj) {
  try {
    const r = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(obj) });
    return await r.json();
  } catch (e) { return { ok: false, error: 'red' }; }
}

// ============================================
// EVENTO: calendario de adviento
// ============================================
const puertas = {};                                   // día -> botón
let misReclamos = cargarJSON('kitty_mis_reclamos', {}); // día -> imagen del premio (lo que YO reclamé en este dispositivo)
let srv = { abiertos: null, reclamados: {} };         // lo que dice el backend

function estaAbierta(d) {
  if (srv.abiertos) return srv.abiertos.includes(d);
  const t = ADV_APERTURA[d];
  return !!t && Date.now() >= Date.parse(t);
}
function estadoPuerta(d) {
  if (d <= ADV_PASADOS) return 'pasado';
  if (misReclamos[d] !== undefined) return 'mia';
  if (srv.reclamados[d]) return 'reclamada';
  return estaAbierta(d) ? 'listo' : 'cerrada';
}
const ESTADOS = ['pasado', 'reclamada', 'mia', 'cerrada', 'listo'];
function pintarPuerta(d) {
  const b = puertas[d]; if (!b) return;
  const e = estadoPuerta(d);
  if (b.dataset.estado === e) return;
  b.dataset.estado = e;
  ESTADOS.forEach(c => b.classList.toggle(c, c === e));
  if (e !== 'mia') b.classList.remove('open');
}
function pintarPuertas() { for (let d = 1; d <= 24; d++) pintarPuerta(d); }

function ponerPremio(d, url) {
  const b = puertas[d]; if (!b) return;
  const back = b.querySelector('.door-back');
  back.innerHTML = '';
  if (url && /^https?:\/\//i.test(url)) {
    const pi = document.createElement('img');
    pi.src = url; pi.alt = 'Tu sorpresa del día ' + d;
    back.appendChild(pi);
  } else {
    back.innerHTML = '<span class="hand">¡Tuya! 🎁</span><small>Día ' + d + '</small>';
  }
}
function sacudir(b) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }

function renderEvento() {
  const grid = document.getElementById('advGrid');
  if (!grid) return;
  grid.innerHTML = '';
  ADV_IMGS.forEach((src, i) => {
    const d = i + 1;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'door3d';
    b.setAttribute('aria-label', 'Casilla ' + d);

    const back = document.createElement('div');
    back.className = 'door-back';
    back.innerHTML = '<span class="hand">Día ' + d + '</span>';

    const face = document.createElement('div');
    face.className = 'door-face';
    const img = new Image();
    img.src = src; img.alt = 'Día ' + d; img.loading = 'lazy'; img.decoding = 'async';
    img.onerror = () => { face.innerHTML = '<span class="hand">' + d + '</span>'; };
    face.appendChild(img);

    b.appendChild(back);
    b.appendChild(face);
    for (let k = 0; k < 8; k++) { const s = document.createElement('i'); s.className = 'spark'; s.textContent = '✦'; b.appendChild(s); }

    b.onclick = () => {
      const e = estadoPuerta(d);
      if (e === 'pasado')    { sacudir(b); toast('Este día ya pasó 💤'); return; }
      if (e === 'reclamada') { sacudir(b); toast('Alguien ya la reclamó 💔'); return; }
      if (e === 'cerrada')   { sacudir(b); sonidoCerrado(); toast('🔒 Todavía está cerrada'); return; }
      if (e === 'mia') {
        if (!b.classList.contains('open')) ponerPremio(d, misReclamos[d] || ADV_PREMIOS[d]);
        b.classList.toggle('open');
        return;
      }
      abrirModalReclamo(d); // 'listo'
    };
    puertas[d] = b;
    grid.appendChild(b);
  });
  pintarPuertas();
}

// ---- Reclamar una casilla ----
let reclamoDia = 0, reclamando = false;
function abrirModalReclamo(d) {
  reclamoDia = d;
  document.getElementById('reclamoTitulo').textContent = '¡Es tu momento! 🎁';
  document.getElementById('reclamoMsg').classList.add('hidden');
  document.getElementById('reclamoNum').value = '';
  document.getElementById('modalReclamo').classList.remove('hidden');
  setTimeout(() => document.getElementById('reclamoNum').focus(), 120);
}
function cerrarModalReclamo() { document.getElementById('modalReclamo').classList.add('hidden'); reclamando = false; }
function reclamoError(t) { const m = document.getElementById('reclamoMsg'); m.textContent = t; m.classList.remove('hidden'); }

async function enviarReclamo() {
  if (reclamando) return;
  const d = reclamoDia;
  const numero = document.getElementById('reclamoNum').value.trim();
  const digitos = numero.replace(/\D/g, '');
  if (digitos.length < 6 || digitos.length > 16) { reclamoError('Escribí tu número completo 💖'); return; }
  reclamando = true;
  const btn = document.getElementById('reclamoBtn');
  btn.disabled = true; btn.textContent = 'Enviando...';

  const horaPY = new Date().toLocaleString('es-PY', { timeZone: 'America/Asuncion' });
  let r;
  if (API_URL) {
    r = await postAPI({ accion: 'reclamar', dia: d, numero: numero });
  } else if (WEBHOOK_RECLAMO_URL) {
    try {
      const esDiscord = /discord(app)?\.com\/api\/webhooks/i.test(WEBHOOK_RECLAMO_URL);
      const cuerpo = esDiscord
        ? { content: '🎁 **Casilla ' + d + '** reclamada por **' + numero + '** (hora Paraguay: ' + horaPY + ')' }
        : { dia: d, numero: numero, hora_paraguay: horaPY, iso: new Date().toISOString() };
      const resp = await fetch(WEBHOOK_RECLAMO_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
      r = resp.ok ? { ok: true } : { ok: false, error: 'red' };
    } catch (e) { r = { ok: false, error: 'red' }; }
  } else {
    r = { ok: true, local: true }; // prueba sin webhook
  }

  btn.disabled = false; btn.textContent = 'Listo ✨';
  reclamando = false;

  if (r.ok) {
    cerrarModalReclamo();
    misReclamos[d] = r.imagen || ADV_PREMIOS[d] || '';
    guardarJSON('kitty_mis_reclamos', misReclamos);
    pintarPuerta(d);
    ponerPremio(d, misReclamos[d]);
    sonidoExito();
    confetti('confettiGlobal');
    setTimeout(() => puertas[d].classList.add('open'), 150);
    toast(r.local ? '🎁 ¡Abierta! (prueba: no hay servidor configurado)' : '🎁 ¡Es tuya!');
  } else if (r.error === 'ocupado') {
    cerrarModalReclamo();
    srv.reclamados[d] = true; pintarPuerta(d);
    toast('Llegaste tarde: alguien ya la reclamó 💔');
  } else if (r.error === 'cerrado') {
    cerrarModalReclamo();
    sonidoCerrado(); toast('🔒 Todavía está cerrada');
  } else {
    reclamoError('No se pudo enviar. Probá de nuevo en un ratito 💖');
  }
}
document.getElementById('reclamoNum')?.addEventListener('keydown', e => { if (e.key === 'Enter') enviarReclamo(); });
document.getElementById('modalReclamo')?.addEventListener('click', e => { if (e.target.id === 'modalReclamo') cerrarModalReclamo(); });

// ---- Estado compartido (backend) ----
async function refrescarEstado() {
  if (!API_URL || document.hidden) return;
  try {
    const r = await fetch(API_URL + (API_URL.includes('?') ? '&' : '?') + 't=' + Date.now());
    const j = await r.json();
    srv.abiertos = Array.isArray(j.abiertos) ? j.abiertos.map(Number) : null;
    srv.reclamados = {};
    (j.reclamados || []).forEach(x => srv.reclamados[Number(x)] = true);
    if (Array.isArray(j.avisos)) { avisos = j.avisos.slice().sort((a, b) => b.ts - a.ts); renderAvisos(); renderBanner(); }
    pintarPuertas();
  } catch (e) {}
}

// ============================================
// ACTUALIZACIONES (avisos)
// ============================================
let avisos = [];
let claveAvisos = '';

function cargarAvisosLocal() { avisos = cargarJSON('kitty_avisos_local', []).sort((a, b) => b.ts - a.ts); }

function crearAviso(a) {
  const card = document.createElement('article');
  card.className = 'card aviso';
  if (a.imagen && /^https:\/\//i.test(a.imagen)) {
    const im = document.createElement('img');
    im.src = a.imagen; im.alt = ''; im.loading = 'lazy';
    card.appendChild(im);
  }
  if (a.texto) { const p = document.createElement('p'); p.className = 'aviso-texto'; p.textContent = a.texto; card.appendChild(p); }
  const pie = document.createElement('div');
  pie.className = 'aviso-pie';
  const t = document.createElement('small');
  t.className = 'hace'; t.dataset.ts = a.ts; t.textContent = hace(a.ts);
  pie.appendChild(t);
  if (claveAvisos) {
    const del = document.createElement('button');
    del.className = 'aviso-del'; del.textContent = '🗑 Borrar';
    del.onclick = () => borrarAviso(a.id);
    pie.appendChild(del);
  }
  card.appendChild(pie);
  return card;
}
function renderAvisos() {
  const box = document.getElementById('avisosList');
  if (!box) return;
  box.innerHTML = '';
  if (!avisos.length) { box.innerHTML = '<div class="card"><p class="center">Todavía no hay avisos 💖</p></div>'; return; }
  avisos.forEach(a => box.appendChild(crearAviso(a)));
}
function renderBanner() {
  const ban = document.getElementById('avisoBanner');
  if (!ban) return;
  const a = avisos[0];
  const visto = localStorage.getItem('kitty_aviso_visto');
  if (!a || String(a.id) === visto) { ban.classList.add('hidden'); return; }
  const img = document.getElementById('avisoBannerImg');
  if (a.imagen && /^https:\/\//i.test(a.imagen)) { img.src = a.imagen; img.classList.remove('hidden'); } else { img.classList.add('hidden'); }
  const txt = a.texto || 'Mirá la novedad 💖';
  document.getElementById('avisoBannerTxt').textContent = txt.length > 110 ? txt.slice(0, 110) + '…' : txt;
  const h = document.getElementById('avisoBannerHace'); h.dataset.ts = a.ts; h.textContent = hace(a.ts);
  ban.classList.remove('hidden');
}
function cerrarBanner() {
  const a = avisos[0];
  if (a) { try { localStorage.setItem('kitty_aviso_visto', String(a.id)); } catch (e) {} }
  document.getElementById('avisoBanner')?.classList.add('hidden');
}

async function entrarAvisos() {
  const v = document.getElementById('avClave').value;
  const err = document.getElementById('avError');
  if (!v) return;
  try {
    if ((await sha256(v)) !== AVISOS_HASH) { err.classList.remove('hidden'); return; }
  } catch (e) { err.textContent = 'Abrí la página con https:// para poder entrar'; err.classList.remove('hidden'); return; }
  err.classList.add('hidden');
  claveAvisos = v;
  document.getElementById('avClave').value = '';
  document.getElementById('avLogin').classList.add('hidden');
  document.getElementById('avForm').classList.remove('hidden');
  document.getElementById('avEstado').textContent = API_URL ? '' : 'Modo local de prueba: los avisos solo los ves vos hasta que configures el backend.';
  renderAvisos();
}
function salirAvisos() {
  claveAvisos = '';
  document.getElementById('avForm').classList.add('hidden');
  document.getElementById('avLogin').classList.remove('hidden');
  renderAvisos();
}
async function publicarAviso() {
  const texto = document.getElementById('avTexto').value.trim();
  const imagen = document.getElementById('avImagen').value.trim();
  const est = document.getElementById('avEstado');
  if (!texto && !imagen) { est.textContent = 'Escribí algo o agregá una imagen 💖'; return; }
  if (imagen && !/^https:\/\//i.test(imagen)) { est.textContent = 'El link de la imagen tiene que empezar con https://'; return; }
  est.textContent = 'Publicando...';
  if (API_URL) {
    const r = await postAPI({ accion: 'publicar', clave: claveAvisos, texto: texto, imagen: imagen });
    if (!r.ok) { est.textContent = r.error === 'clave' ? 'La clave no coincide con la del servidor.' : 'No se pudo publicar. Probá de nuevo.'; return; }
    await refrescarEstado();
  } else {
    avisos.unshift({ id: Date.now(), texto: texto, imagen: imagen, ts: Date.now() });
    guardarJSON('kitty_avisos_local', avisos);
    renderAvisos(); renderBanner();
  }
  document.getElementById('avTexto').value = '';
  document.getElementById('avImagen').value = '';
  est.textContent = '¡Publicado! 📣';
}
async function borrarAviso(id) {
  if (!confirm('¿Borrar este aviso?')) return;
  if (API_URL) {
    const r = await postAPI({ accion: 'eliminar', clave: claveAvisos, id: id });
    if (!r.ok) { toast('No se pudo borrar'); return; }
    await refrescarEstado();
  } else {
    avisos = avisos.filter(a => a.id !== id);
    guardarJSON('kitty_avisos_local', avisos);
    renderAvisos(); renderBanner();
  }
}

// ============================================
// Admin
// ============================================
async function unlockAdmin() {
  const code = document.getElementById('adminCode').value.trim().toLowerCase(); // no importa mayúsculas/minúsculas
  const err = document.getElementById('adminError');
  let ok = false;
  try { ok = (await sha256(code)) === ADMIN_HASH; } catch (e) { err.textContent = 'Abrí la página con https:// para poder entrar'; err.classList.remove('hidden'); return; }
  if (ok) {
    err.classList.add('hidden');
    document.getElementById('admin-lock').classList.add('hidden');
    document.getElementById('admin-panel').classList.remove('hidden');
  } else {
    err.textContent = 'Código incorrecto 😿';
    err.classList.remove('hidden');
  }
}
function lockAdmin() {
  document.getElementById('admin-panel').classList.add('hidden');
  document.getElementById('admin-lock').classList.remove('hidden');
  document.getElementById('adminCode').value = '';
}
document.getElementById('adminCode')?.addEventListener('keydown', e => { if (e.key === 'Enter') unlockAdmin(); });
document.getElementById('avClave')?.addEventListener('keydown', e => { if (e.key === 'Enter') entrarAvisos(); });

// ============================================
// Ruleta
// ============================================
let names = [], mode = 'ganadoras', spinning = false, currentRotation = 0;
const COLORS = ['#FF9EBB', '#FFE27A', '#FFC9DA', '#FFD1E3', '#FFF2B3', '#FFB6CE', '#FFF8E7', '#FFD9E8'];

function cssVar(n) { return getComputedStyle(root).getPropertyValue(n).trim(); }

function renderNames() {
  let list = document.getElementById('nameList');
  list.innerHTML = '';
  names.forEach((n, i) => {
    let d = document.createElement('div');
    d.className = 'chip';
    d.textContent = n;
    let b = document.createElement('button');
    b.textContent = '×';
    b.setAttribute('aria-label', 'Quitar ' + n);
    b.onclick = () => removeName(i);
    d.appendChild(b);
    list.appendChild(d);
  });
  document.getElementById('count').textContent = names.length + (names.length === 1 ? ' nombre' : ' nombres');
  drawWheel();
  renderPreview();
}

function renderPreview() {
  let p = document.getElementById('namesPreview');
  if (!p) return;
  if (names.length === 0) { p.innerHTML = '<p class="small">Agrega nombres y van a aparecer acá con su color 💖</p>'; return; }
  p.innerHTML = '';
  names.forEach((n, i) => {
    let s = document.createElement('span');
    s.className = 'name-dot';
    s.style.background = COLORS[i % COLORS.length];
    s.textContent = n;
    p.appendChild(s);
  });
}

function drawWheel() {
  let cv = document.getElementById('wheelCanvas');
  if (!cv) return;
  let ctx = cv.getContext('2d');
  let cx = 160, cy = 160, R = 155;
  ctx.clearRect(0, 0, 320, 320);

  if (names.length === 0) {
    ctx.fillStyle = cssVar('--pink-3') || '#FFEEF3';
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = cssVar('--pink-deep') || '#E9457C';
    ctx.textAlign = 'center';
    ctx.font = '700 28px "Patrick Hand", cursive';
    ctx.fillText('Agrega nombres', cx, cy - 6);
    ctx.font = '700 18px "Patrick Hand", cursive';
    ctx.fillText('💖 para girar 💖', cx, cy + 22);
    return;
  }

  let seg = Math.PI * 2 / names.length;
  let line = cssVar('--paper') || '#fff';
  names.forEach((n, i) => {
    let a0 = i * seg - Math.PI / 2, a1 = (i + 1) * seg - Math.PI / 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath();
    ctx.fillStyle = COLORS[i % COLORS.length]; ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 3; ctx.stroke();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a0 + seg / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#2b1d22';
    ctx.font = '700 16px "Patrick Hand", cursive';
    let short = n.length > 12 ? n.slice(0, 12) + '…' : n;
    ctx.fillText(short, R - 14, 6);
    ctx.restore();
  });
}

function addName() {
  let inp = document.getElementById('nameInput');
  let v = inp.value.trim();
  if (!v) return;
  names.push(v); inp.value = ''; renderNames(); inp.focus();
}
function addBulk() {
  let inp = document.getElementById('bulkInput');
  let parts = inp.value.split(',').map(s => s.trim()).filter(Boolean);
  if (!parts.length) return;
  names.push(...parts); inp.value = ''; renderNames();
}
function removeName(i) { names.splice(i, 1); renderNames(); }

function setMode(m) {
  mode = m;
  document.getElementById('modeGanadoras').className = 'btn flex1 ' + (m === 'ganadoras' ? 'pink' : 'white');
  document.getElementById('modeEliminatorias').className = 'btn flex1 ' + (m === 'eliminatorias' ? 'pink' : 'white');
}
function openRoulette() { document.getElementById('roulette').classList.remove('hidden'); document.body.style.overflow = 'hidden'; drawWheel(); }
function closeRoulette() { document.getElementById('roulette').classList.add('hidden'); document.body.style.overflow = ''; }

function clearAll() {
  names = []; renderNames();
  document.getElementById('winnersList').innerHTML = '<p class="small">Aún no hay ganadoras.</p>';
  document.getElementById('eliminatedList').innerHTML = '<p class="small">Aún no hay eliminadas.</p>';
  document.getElementById('result').textContent = '¡Acá va a salir la ganadora!';
  document.getElementById('winnerBig').classList.add('hidden');
}

function confetti(layerId) {
  let c = document.getElementById(layerId || 'confetti');
  if (!c) return;
  c.innerHTML = '';
  const cols = ['#FF6F9C', '#FFC9DA', '#FFE27A', '#FFFFFF', '#E23A4B', '#34a853'];
  for (let i = 0; i < 90; i++) {
    let d = document.createElement('div');
    d.className = 'confetti';
    d.style.left = Math.random() * 100 + '%';
    d.style.animationDelay = (Math.random() * 0.6) + 's';
    d.style.animationDuration = (2.4 + Math.random() * 1.4) + 's';
    d.style.background = cols[i % cols.length];
    d.style.width = (7 + Math.random() * 6) + 'px';
    c.appendChild(d);
  }
  setTimeout(() => c.innerHTML = '', 4200);
}

function addTo(listId, html) {
  let el = document.getElementById(listId);
  if (el.textContent.includes('Aún no hay')) el.innerHTML = '';
  let p = document.createElement('p');
  p.textContent = html;
  el.appendChild(p);
}

function spin() {
  let wrap = document.getElementById('wheelWrap');
  let res = document.getElementById('result');
  if (spinning) return;
  if (names.length === 0) {
    res.textContent = 'Agrega nombres primero 💖';
    wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake');
    return;
  }
  spinning = true;
  wrap.classList.add('spinning');
  document.getElementById('winnerBig').classList.add('hidden');

  let cv = document.getElementById('wheelCanvas');
  let extra = 360 * 5 + Math.floor(Math.random() * 360);
  currentRotation += extra;
  cv.style.transform = 'rotate(' + currentRotation + 'deg)';

  setTimeout(() => {
    let finalDeg = currentRotation % 360;
    let pointerDeg = (360 - finalDeg) % 360;
    let segDeg = 360 / names.length;
    let idx = Math.floor(pointerDeg / segDeg) % names.length;
    let picked = names[idx];
    let big = document.getElementById('winnerBig');

    if (mode === 'ganadoras') {
      res.textContent = '¡Ganadora!';
      big.textContent = '🎉 ' + picked + ' 🎉';
      big.classList.remove('hidden');
      addTo('winnersList', '🏆 ' + picked);
      confetti();
    } else {
      if (names.length === 2) {
        let winner = names.find(n => n !== picked);
        res.textContent = '¡Ganadora final!';
        big.textContent = '🎉 ' + winner + ' 🎉';
        big.classList.remove('hidden');
        addTo('eliminatedList', '💔 ' + picked);
        addTo('winnersList', '🏆 ' + winner);
        names = []; renderNames();
        confetti();
      } else if (names.length === 1) {
        res.textContent = '¡Ganadora!';
        big.textContent = '🎉 ' + picked + ' 🎉';
        big.classList.remove('hidden');
        confetti();
      } else {
        res.textContent = 'Eliminada: ' + picked;
        big.classList.add('hidden');
        addTo('eliminatedList', '💔 ' + picked);
        names.splice(idx, 1);
        renderNames();
      }
    }
    wrap.classList.remove('spinning');
    spinning = false;
  }, 2600);
}

document.getElementById('nameInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') addName(); });
document.getElementById('bulkInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') addBulk(); });

// ============================================
// Header compacto al bajar
// ============================================
(function () {
  const top = document.querySelector('.top');
  if (!top) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { top.classList.toggle('scrolled', window.scrollY > 40); ticking = false; });
  }, { passive: true });
})();

// ============================================
// Arranque
// ============================================
setTheme(root.getAttribute('data-theme') || 'light', false);
drawWheel();
renderPreview();
renderEvento();
cargarAvisosLocal();
renderAvisos();
renderBanner();
refrescarEstado();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawWheel);

// cada segundo: puertas que se abren a su hora + "hace X" de los avisos
setInterval(() => {
  pintarPuertas();
  document.querySelectorAll('.hace[data-ts]').forEach(el => { el.textContent = hace(Number(el.dataset.ts)); });
}, 1000);
// cada 15 segundos: pregunta al backend (quién reclamó, avisos nuevos)
setInterval(refrescarEstado, 15000);


// ============================================
// INTRO en blanco y negro: "Plevark Ecosystem" X "Kitty Flowers Community"
// ============================================
const INTRO_UNA_VEZ = false; // true = solo se muestra una vez por visita (al recargar no vuelve a salir)
(function intro() {
  const el = document.getElementById('intro');
  if (!el) return;
  try { if (INTRO_UNA_VEZ && sessionStorage.getItem('kitty_intro') === '1') { el.remove(); return; } } catch (e) {}

  document.body.style.overflow = 'hidden';

  // estrellitas
  const st = document.getElementById('introStars');
  for (let i = 0; i < 42; i++) {
    const s = document.createElement('i');
    s.className = 'intro-star';
    const z = 1 + Math.random() * 2.4;
    s.style.cssText = 'left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;width:' + z + 'px;height:' + z + 'px;--d:' + (2 + Math.random() * 3) + 's;--dl:' + (Math.random() * 3) + 's';
    st.appendChild(s);
  }

  let cerrada = false, timer;
  window.cerrarIntro = function () {
    if (cerrada) return;
    cerrada = true;
    clearTimeout(timer);
    el.classList.add('salida');
    document.body.style.overflow = '';
    try { sessionStorage.setItem('kitty_intro', '1'); } catch (e) {}
    setTimeout(() => el.remove(), 1000);
  };
  el.addEventListener('click', () => window.cerrarIntro());
  document.addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Enter') window.cerrarIntro(); });

  // si una imagen no carga, se muestra la inicial en un círculo
  function fallback(im) {
    const f = document.createElement('span');
    f.className = 'intro-fallback';
    f.textContent = (im.alt || '?').charAt(0);
    im.replaceWith(f);
  }
  const imgs = [...el.querySelectorAll('img')];
  const cargas = imgs.map(im => new Promise(res => {
    if (im.complete) { if (im.naturalWidth === 0) fallback(im); res(); return; }
    im.addEventListener('load', res, { once: true });
    im.addEventListener('error', () => { fallback(im); res(); }, { once: true });
  }));

  // arranca cuando cargan las imágenes (máximo 2.5 s de espera)
  const reducido = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  Promise.race([Promise.all(cargas), new Promise(r => setTimeout(r, 2500))]).then(() => {
    el.classList.add('go');
    timer = setTimeout(window.cerrarIntro, reducido ? 2200 : 7400);
  });
})();
