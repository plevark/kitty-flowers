// ============================================
// KITTY IA - SOLO GROQ CON TU KEY
// SOLO ADOPT ME - SOLO ESPAÑOL
// Este archivo es PERMANENTE, vive en GitHub
// ============================================

const GROQ_API_KEY_RAW = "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";
const GROQ_API_KEY = String(GROQ_API_KEY_RAW || "").trim().replace(/^["']|["']$/g, "").replace(/\s+/g, "");

function tieneKey() {
  if (!GROQ_API_KEY) return false;
  if (GROQ_API_KEY === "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") return false;
  if (GROQ_API_KEY.length < 20) return false;
  return true;
}

function setApiStatus(t) {
  let el = document.getElementById('apiStatus');
  if (el) el.textContent = t;
}
function setDebug(t) {
  let el = document.getElementById('debugKey');
  if (el) el.textContent = t;
}

setTimeout(() => {
  let el = document.getElementById('keyStatus');
  if (!el) return;
  if (tieneKey()) {
    el.textContent = "🟢 Key puesta • Empieza con " + GROQ_API_KEY.slice(0, 4) + "... • Largo: " + GROQ_API_KEY.length;
    el.style.background = "#FFE88A";
  } else {
    el.textContent = "🔴 Falta key • Todavía dice PEGA_TU_KEY_AQUI en groq.js";
    el.style.background = "#FFC7D9";
    setApiStatus("🔴 API: falta key en groq.js");
  }
}, 300);

// --- Guardar dudas ---
function getDudas() { try { return JSON.parse(localStorage.getItem('kitty_dudas') || '[]'); } catch (e) { return []; } }
function guardarDuda(p, r) { try { let d = getDudas(); d.push({ p: p, r: r, fecha: new Date().toLocaleString() }); if (d.length > 100) d = d.slice(-100); localStorage.setItem('kitty_dudas', JSON.stringify(d)); } catch (e) {} }

// --- Solo Adopt Me ---
function normalizar(s) { return String(s || "").toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
const OTROS_JUEGOS = ['brookhaven','bloxburg','murder mystery','murder','mm2','piggy','bedwars','bed wars','doors','pet simulator','pet sim','ps99','psx','blade ball','rivals','dress to impress','dti','royale high','tower of hell','blox fruit','blox fruits','meepcity','meep city','jailbreak','arsenal','tower defense','tower defence','flee the facility','evade','strongest battlegrounds','shindo','【entity-genshin¦canonical_name=genshin】','stumble guys','among us','【entity-brawl stars¦canonical_name=brawl stars】','【entity-clash royale¦canonical_name=clash royale】','【entity-pokemon¦canonical_name=pokemon】','palworld','【entity-fortnite¦canonical_name=fortnite】','【entity-free fire¦canonical_name=free fire】','【entity-minecraft¦canonical_name=minecraft】','gta','warzone','【entity-call of duty¦canonical_name=call of duty】','cod','【entity-valorant¦canonical_name=valorant】','【entity-apex¦canonical_name=Apex Legends】','【entity-roblox¦canonical_name=Roblox】 studio','escape obby','obby','anime','otro juego','otro mapa'];
function esOtroJuego(pregunta) {
  let n = " " + normalizar(pregunta) + " ";
  if (n.includes(' 【entity-adopt me¦canonical_name=Adopt Me】 ') || n.includes(' adoptme ')) return false;
  for (let g of OTROS_JUEGOS) { let gg = normalizar(g); if (n.includes(" " + gg + " ") || n.includes(" " + gg)) return true; }
  return false;
}
function respuestaOtroJuego() {
  return "💖 Ay, perdón preciosa...\n\nYo soy Kitty IA y SOLO puedo hablar de 【entity-Adopt Me¦canonical_name=Adopt Me】 💖\n\nNo puedo hablar de otros juegos, ni de Brookhaven, Bloxburg, Warzone, Murder Mystery, Piggy, ni ningún otro.\n\nPero de 【entity-Adopt Me¦canonical_name=Adopt Me】 sí te ayudo con TODO:\n• ¿Me están estafando?\n• ¿Qué opinas de este trade?\n• ¿Qué es middleman?\n• ¿Cómo funciona una subasta?\n\nEscribime una duda de 【entity-Adopt Me¦canonical_name=Adopt Me】 💖";
}

// --- LLAMAR A GROQ CON TU KEY ---
async function llamarGroqConKey(pregunta, historial) {
  if (!tieneKey()) return { ok: false, error: "falta_key", detail: "Todavía dice PEGA_TU_KEY_AQUI en groq.js" };
  setApiStatus("🤖 Llamando a Groq con tu key... esperá 20s");

  let body = {
    model: "llama-3.3-70b-versatile",
    temperature: 0.5,
    max_tokens: 800,
    messages: [
      { role: "system", content: "Eres Kitty IA, profe tierna de 【entity-Adopt Me¦canonical_name=Adopt Me】 【entity-Roblox¦canonical_name=Roblox】 para niñas de 10 años en adelante, comunidad Kitty Flowers. REGLA MÁS IMPORTANTE: SOLO hablas de 【entity-Adopt Me¦canonical_name=Adopt Me】. Si te preguntan de Brookhaven, Bloxburg, Warzone, 【entity-Call of Duty¦canonical_name=call of duty】, Murder Mystery, Piggy, Pet Simulator, Doors, BedWars, Dress to Impress, 【entity-Fortnite¦canonical_name=fortnite】, 【entity-Minecraft¦canonical_name=minecraft】, o CUALQUIER otro juego, debes decir: 'Perdón, solo puedo hablar de 【entity-Adopt Me¦canonical_name=Adopt Me】, no puedo hablar de otros juegos' y ofrecer ayuda de 【entity-Adopt Me¦canonical_name=Adopt Me】. No des info de otros juegos. SOLO español. Tierna con emojis, seria con estafas. DEBES responder CADA pregunta de forma distinta, nunca repitas la misma respuesta. Si te preguntan 'que opinas gato por perro neon', OPINA del trade: justo, win o lose y por qué, no solo definir neón. Si te preguntan 'como entro a la comu', explica WhatsApp y pedir link a admin. Si preguntan reglas, da las 5 reglas: 1 Nada de estafas, 2 Respeto siempre, 3 No spam, 4 Trades justos, 5 Divertirse. Enseñas: ¿me están estafando?, trade justo, Normal Neón Mega, dónde entrar, middleman solo el de la admin, subastas, qué pets valen más, ejemplos de trades, NO caer en 'confía te doy después' y 'duplico pets', giveaways justos. Pociones SOLO si te las piden. Nunca inventes valores exactos." },
      ...historial,
      { role: "user", content: pregunta }
    ]
  };

  let GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
  // Intentamos directo primero (Groq ya permite navegador), después puentes si tu celu bloquea el directo
  let intentos = [
    { name: "directo Groq", url: GROQ_URL },
    { name: "corsproxy.io", url: "https://corsproxy.io/?url=" + encodeURIComponent(GROQ_URL) },
    { name: "codetabs", url: "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(GROQ_URL) },
    { name: "allorigins", url: "https://api.allorigins.win/raw?url=" + encodeURIComponent(GROQ_URL) }
  ];

  let ultimoError = "";
  for (let intento of intentos) {
    try {
      setApiStatus("🤖 Probando " + intento.name + "... no toques nada");
      let r = await fetch(intento.url, { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + GROQ_API_KEY }, body: JSON.stringify(body) });
      let txt = await r.text();
      if (!r.ok) { ultimoError = intento.name + " -> HTTP " + r.status + " : " + txt.slice(0, 300); console.log(ultimoError); continue; }
      let j = JSON.parse(txt);
      let out = j.choices?.[0]?.message?.content || "";
      if (out) {
        setApiStatus("🟢 Groq respondió ✅ con " + intento.name);
        setDebug("Último intento bueno: " + intento.name);
        return { ok: true, text: out };
      }
    } catch (e) { ultimoError = intento.name + " -> " + e.message; console.log(ultimoError); continue; }
  }
  setApiStatus("🔴 Groq falló en todos los intentos");
  setDebug("Error: " + ultimoError);
  return { ok: false, error: "groq_fallo", detail: ultimoError };
}

async function probarKey() {
  setApiStatus("🔍 Probando tu key... esperá 20s");
  setDebug("Probando...");
  let r = await llamarGroqConKey("Hola, decime hola en 1 línea", []);
  if (r.ok) { addMsg("✅ ¡Tu key SÍ funciona! Groq respondió: " + r.text, 'ai'); }
  else { addMsg("❌ Tu key NO funcionó.\n\nError real: " + r.detail + "\n\nSi dice 401, hacé una NUEVA en console.groq.com. Si dice Failed to fetch en todos, probá en Chrome incógnito, sin AdBlock, con datos.", 'ai'); }
}

function addMsg(t, w) { let b = document.getElementById('chatBox'); let d = document.createElement('div'); d.className = 'msg ' + w; d.textContent = t; b.appendChild(d); b.scrollTop = b.scrollHeight; return d; }
function clearChat() { document.getElementById('chatBox').innerHTML = '<div class="msg system">Holaaa soy Kitty IA 💖 Soy tu profe de Adopt Me y uso Groq con tu key. Escribime TODA tu duda acá abajo 💖</div>'; }

async function sendGroq() {
  let inp = document.getElementById('chatInput'); let q = inp.value.trim(); if (!q) return;
  addMsg(q, 'me'); inp.value = '';
  if (esOtroJuego(q)) { let r = respuestaOtroJuego(); addMsg(r, 'ai'); guardarDuda(q, r); return; }
  let pensando = addMsg('💬 Kitty IA está hablando con Groq con tu key... esperá 20s, no toques nada', 'ai');
  let historial = getDudas().slice(-6).flatMap(d => [{ role: "user", content: d.p }, { role: "assistant", content: d.r }]);
  let resp = await llamarGroqConKey(q, historial);
  pensando.remove();
  if (resp.ok) { addMsg(resp.text, 'ai'); guardarDuda(q, resp.text); return; }
  let msgError = "❌ No pude hablar con Groq.\n\nError real: " + resp.detail + "\n\n";
  if (resp.error === "falta_key") msgError += "👉 Poné tu key NUEVA en groq.js donde dice PEGA_TU_KEY_AQUI.";
  else if ((resp.detail || "").includes("401")) msgError += "👉 Tu key está mal o la revocaron. Hacé una NUEVA en console.groq.com y pegala solo en groq.js.";
  else if ((resp.detail || "").includes("429")) msgError += "👉 Te quedaste sin crédito en Groq por hoy. Esperá un ratito.";
  else msgError += "👉 Probá en Chrome incógnito, sin AdBlock, con datos. Si sigue, copiame el error tal cual.";
  addMsg(msgError, 'ai'); guardarDuda(q, msgError);
}
document.getElementById('chatInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendGroq(); });
