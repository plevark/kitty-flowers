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

// ---------- Calendario de adviento ----------
// MODO_PRUEBA = true  -> todas las puertitas se pueden abrir siempre (para probar)
// MODO_PRUEBA = false -> cada puertita se abre desde su día de diciembre (1 al 24)
const MODO_PRUEBA = true;
const ADV_KEY = 'kitty_advent';
let advent = { open: {}, text: {} };
let advSel = 0;

function loadAdvent() {
  try {
    const d = JSON.parse(localStorage.getItem(ADV_KEY) || '{}');
    advent.open = d.open || {};
    advent.text = d.text || {};
  } catch (e) {}
}
function saveAdvent() { try { localStorage.setItem(ADV_KEY, JSON.stringify(advent)); } catch (e) {} }
function adventUnlocked(day) {
  if (MODO_PRUEBA) return true;
  const now = new Date();
  return now.getMonth() === 11 && now.getDate() >= day;
}
function doorText(day) { return advent.text[day] || ('Sorpresa del día ' + day + ' 🎁'); }

function renderAdvent(flipDay) {
  const grid = document.getElementById('advGrid');
  grid.innerHTML = '';
  let abiertas = 0;
  for (let d = 1; d <= 24; d++) {
    const isOpen = !!advent.open[d];
    if (isOpen) abiertas++;
    const b = document.createElement('button');
    b.className = 'door' + (isOpen ? ' open' : '') + (adventUnlocked(d) ? '' : ' locked') + (d === advSel ? ' selected' : '') + (d === flipDay ? ' flip' : '');
    b.setAttribute('aria-label', 'Puertita ' + d);
    b.innerHTML = '<span class="n">' + d + '</span><span class="ico">' + (isOpen ? '✨' : (adventUnlocked(d) ? '🎁' : '🔒')) + '</span>';
    b.onclick = () => openDoor(d);
    grid.appendChild(b);
  }
  document.getElementById('advCount').textContent = 'Abiertas: ' + abiertas + ' de 24';
  document.getElementById('advMode').textContent = MODO_PRUEBA
    ? 'Modo prueba: todas las puertitas se pueden abrir sin esperar al día.'
    : 'Cada puertita se abre desde su día de diciembre.';
}

function openDoor(d) {
  const title = document.getElementById('advTitle');
  const text = document.getElementById('advText');
  const edit = document.getElementById('advEdit');
  advSel = d;
  if (!adventUnlocked(d)) {
    title.textContent = 'Puertita ' + d + ' 🔒';
    text.textContent = 'Todavía no es el día ' + d + ' de diciembre 💖';
    edit.classList.add('hidden');
    renderAdvent();
    return;
  }
  const primeraVez = !advent.open[d];
  advent.open[d] = true;
  saveAdvent();
  title.textContent = 'Puertita ' + d + ' 🎁';
  text.textContent = doorText(d);
  document.getElementById('advInput').value = advent.text[d] || '';
  edit.classList.remove('hidden');
  renderAdvent(primeraVez ? d : 0);
  if (primeraVez) confetti('confettiAdv');
}

function saveDoorText() {
  if (!advSel) return;
  const v = document.getElementById('advInput').value.trim();
  if (v) advent.text[advSel] = v; else delete advent.text[advSel];
  saveAdvent();
  document.getElementById('advText').textContent = doorText(advSel);
}

function resetAdvent() {
  if (!confirm('¿Cerrar todas las puertitas? Las sorpresas que escribiste se quedan guardadas.')) return;
  advent.open = {};
  advSel = 0;
  saveAdvent();
  document.getElementById('advTitle').textContent = 'Tocá una puertita 💖';
  document.getElementById('advText').textContent = 'Acá va a aparecer la sorpresa del día.';
  document.getElementById('advEdit').classList.add('hidden');
  renderAdvent();
}

function openAdvent() { document.getElementById('advent').classList.remove('hidden'); document.body.style.overflow = 'hidden'; renderAdvent(); }
function closeAdvent() { document.getElementById('advent').classList.add('hidden'); document.body.style.overflow = ''; }
document.getElementById('advInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') saveDoorText(); });

// ---------- Arranque ----------
loadAdvent();
setTheme(root.getAttribute('data-theme') || 'light', false);
drawWheel();
renderPreview();
// redibuja cuando carguen las fuentes, para que el canvas use Patrick Hand
if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawWheel);
