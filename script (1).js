// ============================================
// KITTY FLOWERS - MENU + TEMA + ADMIN + RULETA
// ============================================

const root = document.documentElement;
const viewEls = document.querySelectorAll('.view');

// ---------- Navegación ----------
function go(v) {
  document.querySelectorAll('.nav-btn').forEach(b => {
    const on = b.dataset.view === v;
    b.classList.toggle('active', on);
    if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    if (on) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  });
  viewEls.forEach(s => s.classList.toggle('show', s.id === 'view-' + v));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('.nav-btn').forEach(b => b.onclick = () => go(b.dataset.view));

// ---------- Modo claro / oscuro ----------
function setTheme(t, save) {
  root.setAttribute('data-theme', t);
  const btn = document.getElementById('themeBtn');
  if (btn) btn.setAttribute('aria-pressed', t === 'dark');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#231520' : '#FFC9DA');
  if (save) { try { localStorage.setItem('kitty_theme', t); } catch (e) {} }
  drawWheel(); // el canvas usa los colores del tema
}
function toggleTheme() {
  root.classList.add('theme-anim');
  setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  clearTimeout(window._themeTimer);
  window._themeTimer = setTimeout(() => root.classList.remove('theme-anim'), 500);
}

// ---------- Admin ----------
function unlockAdmin() {
  let code = document.getElementById('adminCode').value.trim();
  if (code === 'Kitty') {
    document.getElementById('adminError').classList.add('hidden');
    document.getElementById('admin-lock').classList.add('hidden');
    document.getElementById('admin-panel').classList.remove('hidden');
  } else {
    document.getElementById('adminError').classList.remove('hidden');
  }
}
function lockAdmin() {
  document.getElementById('admin-panel').classList.add('hidden');
  document.getElementById('admin-lock').classList.remove('hidden');
  document.getElementById('adminCode').value = '';
}
document.getElementById('adminCode')?.addEventListener('keydown', e => { if (e.key === 'Enter') unlockAdmin(); });

// ---------- Ruleta ----------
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
    s.textContent = n; // textContent: nada de HTML raro en los nombres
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
  c.innerHTML = '';
  const cols = ['#FF6F9C', '#FFC9DA', '#FFE27A', '#FFFFFF'];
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

// ---------- Header compacto al bajar ----------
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

// ---------- Evento: calendario de adviento ----------
// Cada puerta es la imagen del día. Al tocarla se abre como puerta y aparece lo que hay detrás.
// Por ahora es prueba: no hay bloqueo por fecha, solo están tachados los días que ya pasaron.
const ADV_PASADOS = 8; // los días 1 al 8 salen tachados con X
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
// Imágenes que aparecen DETRÁS de cada puerta. Cuando las tengas, agregalas así:
//   1: 'https://i.postimg.cc/...jpg',
const ADV_PREMIOS = {
};

function renderEvento() {
  const grid = document.getElementById('advGrid');
  if (!grid) return;
  grid.innerHTML = '';
  ADV_IMGS.forEach((src, i) => {
    const d = i + 1;
    const pasado = d <= ADV_PASADOS;

    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'door3d' + (pasado ? ' pasado' : '');
    b.setAttribute('aria-label', 'Día ' + d + (pasado ? ' (ya pasó)' : ''));
    if (pasado) b.setAttribute('aria-disabled', 'true'); else b.setAttribute('aria-expanded', 'false');

    // lo que hay detrás de la puerta
    const back = document.createElement('div');
    back.className = 'door-back';
    if (ADV_PREMIOS[d]) {
      const pi = document.createElement('img');
      pi.src = ADV_PREMIOS[d]; pi.alt = 'Sorpresa del día ' + d; pi.loading = 'lazy';
      back.appendChild(pi);
    } else {
      back.innerHTML = '<span class="hand">Día ' + d + '</span><small>Pronto va a aparecer la sorpresa 💖</small>';
    }

    // la puerta (imagen del día)
    const face = document.createElement('div');
    face.className = 'door-face';
    const img = new Image();
    img.src = src; img.alt = 'Día ' + d; img.loading = 'lazy'; img.decoding = 'async';
    img.onerror = () => { face.innerHTML = '<span class="hand">' + d + '</span>'; };
    face.appendChild(img);

    b.appendChild(back);
    b.appendChild(face);
    b.onclick = () => {
      if (pasado) {
        b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
        return;
      }
      const abierta = b.classList.toggle('open');
      b.setAttribute('aria-expanded', abierta);
    };
    grid.appendChild(b);
  });
}

// ---------- Arranque ----------
renderEvento();
setTheme(root.getAttribute('data-theme') || 'light', false);
drawWheel();
renderPreview();
// redibuja cuando carguen las fuentes, para que el canvas use Patrick Hand
if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawWheel);
