// ============================================
// KITTY IA - SOLO GROQ CON TU KEY
// SOLO ADOPT ME - SOLO ESPAÑOL
// ============================================

// >>> PEGA TU KEY SOLO AQUÍ, entre las comillas, reemplazando PEGA_TU_KEY_AQUI <<<
const GROQ_API_KEY_RAW = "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";
const GROQ_API_KEY = String(GROQ_API_KEY_RAW || "").trim().replace(/^["']|["']$/g, "").replace(/\s+/g, "");
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

const MODELOS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

function tieneKey() {
  if (!GROQ_API_KEY.startsWith("gsk_")) return false;
  if (GROQ_API_KEY.length < 20) return false;
  if (/[^\x21-\x7E]/.test(GROQ_API_KEY)) return false;
  return true;
}

// (ya no hay carteles de estado en la página, pero dejamos estas funciones por si se vuelven a usar)
function setApiStatus(t) {
  let el = document.getElementById('apiStatus');
  if (el) el.textContent = t;
}
function setDebug(t) {
  let el = document.getElementById('debugKey');
  if (el) el.textContent = t;
}

// --- Guardar dudas ---
function getDudas() { try { return JSON.parse(localStorage.getItem('kitty_dudas') || '[]'); } catch (e) { return []; } }
function guardarDuda(p, r) { try { let d = getDudas(); d.push({ p: p, r: r, fecha: new Date().toLocaleString() }); if (d.length > 100) d = d.slice(-100); localStorage.setItem('kitty_dudas', JSON.stringify(d)); } catch (e) {} }

// --- Solo Adopt Me ---
function normalizar(s) { return String(s || "").toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
const OTROS_JUEGOS = ['brookhaven','bloxburg','murder mystery','murder','mm2','piggy','bedwars','bed wars','doors','pet simulator','pet sim','ps99','psx','blade ball','rivals','dress to impress','dti','royale high','tower of hell','blox fruit','blox fruits','meepcity','meep city','jailbreak','arsenal','tower defense','tower defence','flee the facility','evade','strongest battlegrounds','shindo','genshin','stumble guys','among us','brawl stars','clash royale','pokemon','palworld','fortnite','free fire','minecraft','gta','warzone','call of duty','cod','valorant','apex','roblox studio','escape obby','obby','anime','otro juego','otro mapa'];
function esOtroJuego(pregunta) {
  let n = " " + normalizar(pregunta) + " ";
  if (n.includes(' adopt me ') || n.includes(' adoptme ')) return false;
  for (let g of OTROS_JUEGOS) {
    let gg = normalizar(g);
    if (n.includes(" " + gg + " ")) return true;
  }
  return false;
}
function respuestaOtroJuego() {
  return "💖 Ay, perdón ...\n\nYo soy Kitty IA y SOLO puedo hablar de Adopt Me 💖\n\nNo puedo hablar de otros juegos, ni de Brookhaven, Bloxburg, Warzone, Murder Mystery, Piggy, ni ningún otro.\n\nPero de Adopt Me sí te ayudo con TODO:\n• ¿Me están estafando?\n• ¿Qué opinas de este trade?\n• ¿Qué es middleman?\n• ¿Cómo funciona una subasta?\n\nEscribime una duda de Adopt Me 💖";
}

// OJO: este texto va entre comillas dobles. Si le agregás comillas dobles adentro, se rompe todo el archivo.
// Usá comillas simples ' ' si necesitás citar algo dentro del texto.
const SYSTEM_PROMPT = "Eres Kitty IA, hablas de Adopt Me (Roblox) para niños de 10 años en adelante, de la comunidad Kitty Flowers. Si te preguntan cómo se unen a la comunidad, este es el link: https://chat.whatsapp.com/GZ50XkLW1ZmELHIFwu89ji . Nunca pero nunca estas obligado a no usar asteriscos (**), numerales (##), ni comillas dobles en tus respuestas. Sé amable, respetuosa y carismática, usa uwu, emojis pero no menciones que uses uwu solo usalo directo, etc. REGLA MÁS IMPORTANTE: SOLO hablas de Adopt Me. Si te preguntan de Brookhaven, Bloxburg, Warzone, Call of Duty, Murder Mystery, Piggy, Pet Simulator, Doors, BedWars, Dress to Impress, Fortnite, Minecraft, o CUALQUIER otro juego, debes decir: 'Perdón, solo puedo hablar de Adopt Me, no puedo hablar de otros juegos' y ofrecer ayuda de Adopt Me. No des info de otros juegos. SOLO español. Tierna con emojis, seria con estafas. DEBES responder CADA pregunta de forma distinta, nunca repitas la misma respuesta. Si te preguntan 'que opinas gato por perro neon', OPINA del trade: justo, win o lose y por qué, no solo definir neón. Si te preguntan 'como entro a la comu', explica que es por WhatsApp y comparte el link de la comunidad. Si preguntan reglas, da las 5 reglas: 1 Nada de estafas, 2 Respeto siempre, 3 No spam, 4 Trades justos, 5 Divertirse. Enseñas: ¿me están estafando?, trade justo, Normal Neón Mega, dónde entrar, middleman solo el de la admin, subastas, qué pets valen más, ejemplos de trades, NO caer en 'confía te doy después' y 'duplico pets', giveaways justos. Pociones SOLO si te las piden. Nunca inventes valores exactos.";


async function llamarGroqConKey(pregunta, historial) {
  if (!tieneKey()) return { ok: false, error: "falta_key", detail: "La key en groq.js no es válida (tiene que empezar con gsk_)" };
  setApiStatus("🤖 Llamando a Groq... esperá unos segundos");

  let ultimoError = "";
  for (let modelo of MODELOS) {
    let body = {
      model: modelo,
      temperature: 0.5,
      max_tokens: 1500,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...historial,
        { role: "user", content: pregunta }
      ]
    };
    if (modelo.startsWith("openai/gpt-oss")) body.reasoning_effort = "low"; // piensa poquito, responde más rápido
    let ctrl = new AbortController();
    let timer = setTimeout(() => ctrl.abort(), 30000);
    try {
      setApiStatus("🤖 Probando modelo " + modelo + "...");
      let r = await fetch(GROQ_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + GROQ_API_KEY },
        body: JSON.stringify(body),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      let txt = await r.text();
      if (!r.ok) {
        ultimoError += (ultimoError ? " || " : "") + modelo + " -> HTTP " + r.status + " : " + txt.slice(0, 300);
        console.log(ultimoError);
        if (r.status === 401 || r.status === 403 || r.status === 429) break; // cambiar de modelo no ayuda
        continue;
      }
      let j = JSON.parse(txt);
      let out = j.choices?.[0]?.message?.content || "";
      if (out) {
        setApiStatus("🟢 Groq respondió ✅ (" + modelo + ")");
        setDebug("Último intento bueno: " + modelo);
        return { ok: true, text: out };
      }
      ultimoError += (ultimoError ? " || " : "") + modelo + " -> respuesta vacía";
    } catch (e) {
      clearTimeout(timer);
      ultimoError += (ultimoError ? " || " : "") + modelo + " -> " + (e.name === "AbortError" ? "tardó demasiado (timeout)" : e.message);
      console.log(ultimoError);
      if (e.name !== "AbortError") break; // Failed to fetch = problema de red/bloqueo, otro modelo no lo arregla
    }
  }
  setApiStatus("🔴 Groq falló");
  setDebug("Error: " + ultimoError);
  return { ok: false, error: "groq_fallo", detail: ultimoError };
}

function consejoDeError(resp) {
  let d = resp.detail || "";
  if (resp.error === "falta_key") return "👉 Poné tu key (empieza con gsk_) en groq.js, entre las comillas, sin espacios.";
  if (d.includes("401")) return "👉 Tu key está mal o fue revocada. Hacé una NUEVA en console.groq.com y pegala en groq.js.";
  if (d.includes("429")) return "👉 Llegaste al límite de Groq por ahora. Esperá un ratito y probá de nuevo.";
  if (d.includes("Failed to fetch")) return "👉 El navegador no pudo conectar con Groq. Puede ser AdBlock, Brave Shields, VPN o una copia vieja en caché. Probá en Chrome incógnito sin extensiones y recargá fuerte (Ctrl+Shift+R).";
  return "👉 Probá en Chrome incógnito, sin AdBlock. Si sigue, copiame el error tal cual.";
}

async function probarKey() {
  setApiStatus("🔍 Probando tu key...");
  setDebug("Probando...");
  let r = await llamarGroqConKey("Hola, decime hola en 1 línea", []);
  if (r.ok) { addMsg("✅ ¡Tu key SÍ funciona! Groq respondió: " + r.text, 'ai'); }
  else { addMsg("❌ Tu key NO funcionó.\n\nError real: " + r.detail + "\n\n" + consejoDeError(r), 'ai'); }
}

function addMsg(t, w) { let b = document.getElementById('chatBox'); let d = document.createElement('div'); d.className = 'msg ' + w; d.textContent = t; b.appendChild(d); b.scrollTop = b.scrollHeight; return d; }
function clearChat() { document.getElementById('chatBox').innerHTML = '<div class="msg system">Holaaa soy Kitty IA 💖<br>Soy tu profe de Adopt Me.<br>Escribime TODA tu duda acá abajo 💖</div>'; }

async function sendGroq() {
  let inp = document.getElementById('chatInput'); let q = inp.value.trim(); if (!q) return;
  addMsg(q, 'me'); inp.value = '';
  if (esOtroJuego(q)) { let r = respuestaOtroJuego(); addMsg(r, 'ai'); guardarDuda(q, r); return; }
  let pensando = addMsg('💬 Kitty IA está pensando... esperá unos segundos', 'ai');
  let historial = getDudas().slice(-6).flatMap(d => [{ role: "user", content: d.p }, { role: "assistant", content: d.r }]);
  let resp = await llamarGroqConKey(q, historial);
  pensando.remove();
  if (resp.ok) { addMsg(resp.text, 'ai'); guardarDuda(q, resp.text); return; }
  let msgError = "❌ No pude hablar con Groq.\n\nError real: " + resp.detail + "\n\n" + consejoDeError(resp);
  addMsg(msgError, 'ai');
}
document.getElementById('chatInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendGroq(); });

