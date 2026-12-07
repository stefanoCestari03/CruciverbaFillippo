import { GRID, WORDS, QUIZ } from "./data.js";
import { icon, hydrateIcons } from "./icons.js";

const $ = (s, el = document) => el.querySelector(s);
const STORE = "cruciverba-filippo-v1";

/* ================= MODELLO ================= */
const cells = new Map(); // "r,c" -> {r,c,ans,val,el,words:{A,D},revealed}
WORDS.forEach((w, wi) => {
  w.id = wi;
  w.keys = [];
  for (let i = 0; i < w.w.length; i++) {
    const r = w.d === "D" ? w.r + i : w.r;
    const c = w.d === "A" ? w.c + i : w.c;
    const k = r + "," + c;
    if (!cells.has(k)) cells.set(k, { r, c, k, ans: w.w[i], val: "", words: {}, revealed: false });
    cells.get(k).words[w.d] = wi;
    w.keys.push(k);
  }
});
// ordine di navigazione: prima orizzontali poi verticali, per numero
const ORDER = [...WORDS].sort((a, b) => (a.d === b.d ? a.n - b.n : a.d === "A" ? -1 : 1)).map(w => w.id);

const state = { active: null, dir: "A", solved: new Set(), seen: new Set(), quiz: {} };

/* ================= PERSISTENZA ================= */
function save() {
  const vals = {}; const rev = [];
  cells.forEach((c, k) => { if (c.val) vals[k] = c.val; if (c.revealed) rev.push(k); });
  localStorage.setItem(STORE, JSON.stringify({ vals, rev, seen: [...state.seen], quiz: state.quiz }));
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) || "{}");
    Object.entries(s.vals || {}).forEach(([k, v]) => { if (cells.has(k)) cells.get(k).val = v; });
    (s.rev || []).forEach(k => cells.has(k) && (cells.get(k).revealed = true));
    (s.seen || []).forEach(i => state.seen.add(i));
    state.quiz = s.quiz || {};
  } catch { /* stato corrotto: si riparte */ }
}

/* ================= GRIGLIA ================= */
const gridEl = $("#grid");
const board = $("#board");
function buildGrid() {
  const starts = new Map();
  WORDS.forEach(w => starts.set(w.r + "," + w.c, w.n));
  for (let r = 0; r < GRID.rows; r++) for (let c = 0; c < GRID.cols; c++) {
    const k = r + "," + c; const d = document.createElement("div");
    d.className = "cell";
    const cell = cells.get(k);
    if (cell) {
      d.classList.add("on"); d.dataset.k = k;
      if (starts.has(k)) d.innerHTML = `<span class="num">${starts.get(k)}</span>`;
      d.append(document.createTextNode(""));
      cell.el = d; cell.txt = d.lastChild;
      d.addEventListener("click", () => tapCell(k));
    }
    gridEl.appendChild(d);
  }
}
function paintCell(cell) {
  cell.txt.nodeValue = cell.val;
  cell.el.classList.toggle("revealed", cell.revealed && cell.val === cell.ans);
}

function wordOf(k = state.active, dir = state.dir) {
  const c = cells.get(k); if (!c) return null;
  return WORDS[c.words[dir] ?? c.words[dir === "A" ? "D" : "A"]];
}
function isSolved(w) { return w.keys.every(k => cells.get(k).val === w.w[w.keys.indexOf(k)]); }

function render() {
  const w = wordOf();
  cells.forEach(c => {
    c.el.classList.toggle("active", c.k === state.active);
    c.el.classList.toggle("word", !!w && w.keys.includes(c.k));
    const solved = Object.values(c.words).some(i => state.solved.has(i));
    c.el.classList.toggle("solved", solved);
  });
  const ct = $("#clueText");
  if (w) ct.innerHTML = `<span><b>${w.n} ${w.d === "A" ? "→" : "↓"}</b>${w.clue} <small>(${w.w.length})</small></span>`;
  const n = state.solved.size;
  $("#progressTxt").textContent = `${n}/${WORDS.length}`;
  $("#progressFill").style.width = (n / WORDS.length * 100) + "%";
}

function setActive(k, dir) {
  const c = cells.get(k); if (!c) return;
  state.active = k;
  if (dir && c.words[dir] !== undefined) state.dir = dir;
  else if (c.words[state.dir] === undefined) state.dir = state.dir === "A" ? "D" : "A";
  board.classList.add("flat");
  render();
  if (board.classList.contains("zoom")) c.el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
}
function tapCell(k) {
  const c = cells.get(k);
  if (k === state.active && c.words.A !== undefined && c.words.D !== undefined) state.dir = state.dir === "A" ? "D" : "A";
  setActive(k);
}
function gotoWord(id, firstEmpty = true) {
  const w = WORDS[id];
  const k = (firstEmpty && w.keys.find(k => !cells.get(k).val)) || w.keys[0];
  state.dir = w.d; setActive(k, w.d);
}
function stepWord(delta) {
  const cur = wordOf();
  let i = cur ? ORDER.indexOf(cur.id) : -1;
  // salta le parole già risolte se possibile
  for (let t = 0; t < ORDER.length; t++) {
    i = (i + delta + ORDER.length) % ORDER.length;
    if (!state.solved.has(ORDER[i]) || state.solved.size === WORDS.length) break;
  }
  gotoWord(ORDER[i]);
}

/* ================= INPUT ================= */
function typeLetter(L) {
  if (!state.active) { gotoWord(ORDER[0]); }
  const c = cells.get(state.active); const w = wordOf();
  if (!(lockedBySolved(c) && c.val === c.ans)) { c.val = L; c.revealed = false; paintCell(c); }
  c.el.classList.remove("wrong");
  c.el.classList.remove("pop"); void c.el.offsetWidth; c.el.classList.add("pop");
  checkSolved(c);
  // avanza nella parola
  const i = w.keys.indexOf(c.k);
  const next = w.keys.slice(i + 1).find(k => !cells.get(k).val) || w.keys[i + 1];
  if (next) setActive(next, w.d);
  else if (isSolved(w)) setTimeout(() => !$("dialog[open]") && stepWord(1), 300);
  else render();
  save();
}
function backspace() {
  if (!state.active) return;
  const c = cells.get(state.active); const w = wordOf();
  if (c.val && !lockedBySolved(c)) { c.val = ""; paintCell(c); }
  else {
    const i = w.keys.indexOf(c.k);
    if (i > 0) {
      const p = cells.get(w.keys[i - 1]);
      if (!lockedBySolved(p)) { p.val = ""; paintCell(p); }
      setActive(p.k, w.d);
    }
  }
  render(); save();
}
const lockedBySolved = c => Object.values(c.words).some(i => state.solved.has(i));

function checkSolved(cell, silent = false) {
  Object.values(cell.words).forEach(id => {
    const w = WORDS[id];
    if (!state.solved.has(id) && isSolved(w)) {
      state.solved.add(id);
      if (!silent) onSolved(w);
    }
  });
}

function onSolved(w) {
  w.keys.forEach((k, i) => setTimeout(() => {
    const el = cells.get(k).el; el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
  }, i * 60));
  updateCard(w.id, true);
  if (!state.seen.has(w.id)) {
    state.seen.add(w.id);
    burst(60);
    setTimeout(() => openStory(w), 650);
  } else toast(`${w.w}: risolta`);
  if (state.solved.size === WORDS.length) setTimeout(() => { burst(300); $("#winDlg").showModal(); }, 1600);
  save();
}

/* ================= TASTIERA ================= */
function buildKeyboard() {
  const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM<"];
  rows.forEach(r => {
    const row = document.createElement("div"); row.className = "krow";
    [...r].forEach(ch => {
      const b = document.createElement("button"); b.className = "key"; b.type = "button";
      if (ch === "<") { b.innerHTML = icon("backspace"); b.classList.add("wide"); b.setAttribute("aria-label", "Cancella"); } else b.textContent = ch;
      b.addEventListener("pointerdown", e => { e.preventDefault(); vibrate(); ch === "<" ? backspace() : typeLetter(ch); });
      row.appendChild(b);
    });
    $("#keyboard").appendChild(row);
  });
  document.addEventListener("keydown", e => {
    if ($("dialog[open]") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!state.active) return;
    const c = cells.get(state.active);
    if (/^[a-z]$/i.test(e.key)) { typeLetter(e.key.toUpperCase()); e.preventDefault(); }
    else if (e.key === "Backspace") { backspace(); e.preventDefault(); }
    else if (e.key === "Tab" || e.key === "Enter") { stepWord(e.shiftKey ? -1 : 1); e.preventDefault(); }
    else if (e.key === " ") { tapCell(c.k); e.preventDefault(); }
    else {
      const m = { ArrowRight: [0, 1, "A"], ArrowLeft: [0, -1, "A"], ArrowDown: [1, 0, "D"], ArrowUp: [-1, 0, "D"] }[e.key];
      if (m) {
        e.preventDefault();
        const k = (c.r + m[0]) + "," + (c.c + m[1]);
        if (cells.has(k)) setActive(k, m[2]); else if (c.words[m[2]] !== undefined) setActive(c.k, m[2]);
      }
    }
  });
}
const vibrate = () => navigator.vibrate && navigator.vibrate(8);

/* ================= STRUMENTI ================= */
function bindTools() {
  $("#prevClue").onclick = () => stepWord(-1);
  $("#nextClue").onclick = () => stepWord(1);
  $("#zoomBtn").onclick = () => {
    board.classList.toggle("zoom");
    if (state.active) setTimeout(() => cells.get(state.active).el.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" }), 320);
  };
  $("#hintBtn").onclick = () => {
    const w = wordOf() || WORDS[ORDER.find(i => !state.solved.has(i))];
    if (!w) return;
    const k = w.keys.find(k => cells.get(k).val !== cells.get(k).ans);
    if (!k) return toast("Questa parola è già corretta");
    const c = cells.get(k); c.val = c.ans; c.revealed = true; paintCell(c);
    state.dir = w.d; setActive(k, w.d); checkSolved(c); render(); save();
  };
  $("#checkBtn").onclick = () => {
    const w = wordOf(); if (!w) return toast("Seleziona una parola");
    let wrong = 0;
    w.keys.forEach(k => { const c = cells.get(k); if (c.val && c.val !== c.ans) { wrong++; c.el.classList.add("wrong"); setTimeout(() => c.el.classList.remove("wrong"), 1400); } });
    toast(wrong ? `${wrong} ${wrong === 1 ? "lettera sbagliata" : "lettere sbagliate"}` : (isSolved(w) ? "Parola corretta" : "Finora tutto corretto"));
  };
  $("#revealBtn").onclick = () => {
    const w = wordOf(); if (!w) return toast("Seleziona una parola");
    w.keys.forEach(k => { const c = cells.get(k); if (c.val !== c.ans) { c.val = c.ans; c.revealed = true; paintCell(c); } });
    w.keys.forEach(k => checkSolved(cells.get(k))); render(); save();
  };
  $("#listBtn").onclick = () => { fillList(); $("#listDlg").showModal(); };
  $("#solveAll").onclick = () => {
    if (!confirm("Mostrare tutte le soluzioni? Si sbloccano anche tutte le storie.")) return;
    cells.forEach(c => { if (c.val !== c.ans) { c.val = c.ans; c.revealed = true; paintCell(c); } });
    WORDS.forEach(w => { state.solved.add(w.id); state.seen.add(w.id); updateCard(w.id, false); });
    render(); save(); burst(200);
  };
  $("#resetAll").onclick = () => {
    if (!confirm("Cancellare tutto e ricominciare?")) return;
    localStorage.removeItem(STORE); location.reload();
  };
  document.querySelectorAll("dialog").forEach(d => {
    d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
  });
}
function fillList() {
  ["A", "D"].forEach(d => {
    const ol = $("#list" + d); ol.innerHTML = "";
    WORDS.filter(w => w.d === d).sort((a, b) => a.n - b.n).forEach(w => {
      const li = document.createElement("li");
      li.innerHTML = `<b>${w.n}</b>${w.clue} <small>(${w.w.length})</small>`;
      if (state.solved.has(w.id)) li.className = "done";
      li.onclick = () => { $("#listDlg").close(); gotoWord(w.id); $("#gioco").scrollIntoView({ behavior: "smooth" }); };
      ol.appendChild(li);
    });
  });
}

/* ================= STORIE ================= */
const cardEls = [];
function buildStories() {
  const wrap = $("#stories");
  ORDER.forEach(id => {
    const w = WORDS[id];
    const card = document.createElement("article");
    card.className = "card locked";
    card.innerHTML = `
      <div class="face front">
        <div class="place"></div>
        <div class="emo">${icon(w.icon)}</div>
        <div><div class="w"></div><div class="hint"></div></div>
      </div>
      <div class="face back"><h4>${w.title}</h4><p>${w.story}</p></div>
      <div class="shine"></div>`;
    card.addEventListener("click", () => {
      if (card.classList.contains("locked")) {
        toast(`Risolvi prima il ${w.n} ${w.d === "A" ? "orizzontale" : "verticale"}`);
        gotoWord(id); $("#gioco").scrollIntoView({ behavior: "smooth" });
      } else card.classList.toggle("flip");
    });
    tilt(card);
    cardEls[id] = card; wrap.appendChild(card);
    updateCard(id, false);
  });
}
function updateCard(id, animate) {
  const card = cardEls[id]; if (!card) return;
  const w = WORDS[id]; const open = state.solved.has(id);
  card.classList.toggle("locked", !open);
  $(".place", card).textContent = open ? w.place : `${w.n} ${w.d === "A" ? "orizzontale" : "verticale"}`;
  $(".w", card).textContent = open ? w.w : "•".repeat(w.w.length);
  $(".hint", card).innerHTML = open ? `${icon("rotate")}Tocca per leggere` : `${icon("lock")}Da sbloccare`;
  if (animate) { card.classList.remove("just"); void card.offsetWidth; card.classList.add("just"); }
}
function tilt(el) {
  if (matchMedia("(hover:none)").matches) return;
  el.addEventListener("pointermove", e => {
    if (el.classList.contains("flip")) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
  });
  el.addEventListener("pointerleave", () => el.style.transform = "");
  el.addEventListener("click", () => el.style.transform = "");
}
function openStory(w) {
  $("#sdIcon").innerHTML = icon(w.icon);
  $("#sdPlace").innerHTML = icon("pin") + w.place;
  $("#sdWord").textContent = w.w;
  $("#sdTitle").textContent = w.title;
  $("#sdStory").textContent = w.story;
  $("#storyDlg").showModal();
}
$("#storyDlg")?.addEventListener("close", () => {
  const w = wordOf();
  if (w && isSolved(w) && state.solved.size < WORDS.length) stepWord(1);
});

/* ================= QUIZ ================= */
function buildQuiz() {
  const list = $("#quizList");
  QUIZ.forEach((q, i) => {
    const d = document.createElement("div"); d.className = "q reveal";
    d.innerHTML = `<p><b>${i + 1}.</b> ${q[0]}</p>`;
    // ordine stabile per domanda (così dopo il reload non cambia)
    const opts = [{ t: q[1], fake: false }, { t: q[2], fake: true }];
    if ((i * 7 + 3) % 2) opts.reverse();
    const fb = document.createElement("div"); fb.className = "fb";
    const btns = opts.map(o => {
      const b = document.createElement("button"); b.className = "opt"; b.type = "button";
      b.innerHTML = `<span class="lbl"></span>${o.t}`;
      b.onclick = () => answer(i, o.fake);
      d.appendChild(b); return b;
    });
    d.appendChild(fb); list.appendChild(d);
    const show = picked => {
      btns.forEach((b, k) => { b.classList.add(opts[k].fake ? "fake" : "real"); $(".lbl", b).textContent = opts[k].fake ? "Inventata" : "Vera"; });
      fb.className = "fb " + (picked ? "ok" : "ko");
      fb.innerHTML = picked ? `${icon("check")}Esatto, questa era inventata.` : `${icon("x")}No: quella è successa davvero.`;
    };
    d._show = show;
    if (i in state.quiz) show(state.quiz[i]);
  });
  updateScore();
  function answer(i, pickedFake) {
    if (i in state.quiz) return;
    state.quiz[i] = pickedFake; list.children[i]._show(pickedFake);
    if (pickedFake) burst(30);
    updateScore(); save();
  }
}
function updateScore() {
  const done = Object.keys(state.quiz).length, ok = Object.values(state.quiz).filter(Boolean).length;
  const el = $("#score");
  if (!done) { el.textContent = ""; return; }
  let msg = `Punteggio: ${ok}/${done}`;
  if (done === QUIZ.length) msg += ok === QUIZ.length ? " — Conosci Filippo meglio di sua madre." : ok >= Math.ceil(QUIZ.length * .6) ? " — Amico vero." : " — Ma lo conosci davvero?";
  el.textContent = msg;
}

/* ================= FX ================= */
let toastT;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 1800);
}

const cv = $("#confetti"), cx = cv.getContext("2d"); let parts = [], raf = 0;
function burst(n) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const dpr = Math.min(devicePixelRatio, 2);
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = ["#e63946", "#f4c95d", "#2ec4b6", "#fdf6e3", "#b5179e"];
  for (let i = 0; i < n; i++) parts.push({
    x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .45,
    vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 6,
    r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[i % cols.length], life: 0
  });
  if (!raf) raf = requestAnimationFrame(tick);
}
function tick() {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.y < innerHeight + 20 && p.life < 240);
  parts.forEach(p => {
    p.life++; p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, Math.cos(p.life * .2));
    cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore();
  });
  raf = parts.length ? requestAnimationFrame(tick) : (cx.clearRect(0, 0, innerWidth, innerHeight), 0);
}

function observeReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".reveal,.card").forEach((el, i) => {
    if (el.classList.contains("card")) el.style.transitionDelay = (i % 2) * 80 + "ms";
    io.observe(el);
  });
}

/* ================= AVVIO ================= */
hydrateIcons();
load();
buildGrid();
cells.forEach(c => { paintCell(c); checkSolved(c, true); });
buildKeyboard();
bindTools();
buildStories();
buildQuiz();
observeReveal();
render();
