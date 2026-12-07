/* ============================================================
   ✏️  EDIT THIS BLOCK — name/email used across the whole page.
============================================================ */
const CONFIG = {
  name: "Kaunain Raza",
  email: "kaunain0514@gmail.com",
  phoneDisplay: "+91 9263832460",
};
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ---------------- tiny synth sounds ---------------- */
let audioCtx = null;
function ac() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}
function beep(freq = 700, dur = .08, type = "sine", vol = .1) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(vol, a.currentTime);
  g.gain.exponentialRampToValueAtTime(.001, a.currentTime + dur);
  o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + dur);
}
function jingle() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, .13, "triangle", .12), i * 75)); }

/* ---------------- toast + confetti ---------------- */
let toastTimer;
function toast(msg, ms = 2700) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), ms);
}
const confettiCanvas = $("#confettiCanvas"), cctx = confettiCanvas.getContext("2d");
let confetti = [], confettiRunning = false;
function sizeConfetti() { confettiCanvas.width = innerWidth; confettiCanvas.height = innerHeight; }
addEventListener("resize", sizeConfetti); sizeConfetti();
function drawHeartPath(g, s) {
  g.beginPath();
  g.arc(-s * .21, -s * .12, s * .27, 0, 7);
  g.arc(s * .21, -s * .12, s * .27, 0, 7);
  g.moveTo(-s * .48, -s * .04); g.lineTo(s * .48, -s * .04); g.lineTo(0, s * .55);
  g.closePath(); g.fill();
}
function drawStarPath(g, s) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? s * .45 : s, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    if (i === 0) g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  g.closePath(); g.fill();
}
let confettiLastTs = 0;
function ensureConfettiLoop() {
  if (confettiRunning) return;
  confettiRunning = true;
  confettiLastTs = 0;
  (function tick(ts = 0) {
    // delta-time normalisation: velocities are tuned per 60fps frame, scale by elapsed time
    const ff = confettiLastTs ? Math.max(.2, Math.min((ts - confettiLastTs) / 16.7, 3)) : 1;
    confettiLastTs = ts;
    cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confetti = confetti.filter(p => p.life > 0 && p.y < innerHeight + 50 && p.y > -90 && p.x > -90 && p.x < innerWidth + 90);
    confetti.forEach(p => {
      p.x += p.vx * ff + (p.float ? Math.sin(ts / 320 + (p.seed || 0)) * .7 * ff : 0);
      p.y += p.vy * ff; p.vy += (p.grav ?? .3) * ff; p.vx *= Math.pow(p.drag ?? .985, ff); p.rot += p.vr * ff; p.life -= (p.decay ?? .009) * ff;
      cctx.save(); cctx.globalAlpha = Math.max(Math.min(p.life, 1), 0);
      cctx.translate(p.x, p.y); cctx.rotate(p.rot); cctx.fillStyle = p.c;
      if (p.shape === "heart") drawHeartPath(cctx, p.w);
      else if (p.shape === "star") drawStarPath(cctx, p.w * .6);
      else if (p.shape === "shard") { cctx.beginPath(); cctx.moveTo(-p.w / 2, p.w * .35); cctx.lineTo(p.w * .45, -p.w * .35); cctx.lineTo(p.w * .12, p.w * .48); cctx.closePath(); cctx.fill(); }
      else if (p.round) { cctx.beginPath(); cctx.arc(0, 0, p.w / 2, 0, 7); cctx.fill(); }
      else cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cctx.restore();
    });
    if (confetti.length) requestAnimationFrame(tick);
    else { confettiRunning = false; cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height); }
  })();
}
function burst(n = 80, x = innerWidth / 2, y = innerHeight / 2) {
  if (reducedMotion) return;
  const cols = ["#ff6b57", "#ffc53d", "#2ec4b6", "#7c6ff0", "#ff8fab", "#5ec8e8"];
  for (let i = 0; i < n; i++) confetti.push({
    x, y, vx: (Math.random() - .5) * 12, vy: -Math.random() * 10 - 3,
    w: 6 + Math.random() * 8, h: 4 + Math.random() * 6,
    rot: Math.random() * Math.PI, vr: (Math.random() - .5) * .35, c: cols[i % cols.length], life: 1, round: Math.random() > .6
  });
  ensureConfettiLoop();
}
/* triangular shards flying out (sticker/button breaking effect) */
function shardBurst(cx, cy) {
  if (reducedMotion) { burst(30, cx, cy); return; }
  const cols = ["#ff6b57", "#ffc53d", "#2ec4b6", "#7c6ff0", "#23202b", "#ffd9e8"];
  for (let i = 0; i < 36; i++) confetti.push({
    x: cx, y: cy, vx: (Math.random() - .5) * 13, vy: -Math.random() * 11 - 2,
    w: 10 + Math.random() * 17, h: 10, rot: Math.random() * 3, vr: (Math.random() - .5) * .5,
    c: cols[Math.floor(Math.random() * cols.length)], life: 1, shape: "shard", grav: .32, decay: .011
  });
  ensureConfettiLoop();
  const a = ac();
  if (a) {
    try {
      const dur = .35, buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const src = a.createBufferSource(); src.buffer = buf;
      const f = a.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 1600;
      const g = a.createGain(); g.gain.setValueAtTime(.13, a.currentTime);
      g.gain.exponentialRampToValueAtTime(.001, a.currentTime + dur);
      src.connect(f).connect(g).connect(a.destination); src.start();
    } catch {}
  }
}
/* rain small hearts in from EVERY side of the screen */
function heartRain(cx, cy) {
  if (reducedMotion) { burst(40, cx, cy); return; }
  const cols = ["#ff5a76", "#ff8fab", "#ff6b57", "#ffb3c6", "#e63e6d"];
  for (let i = 0; i < 120; i++) {
    const side = Math.floor(Math.random() * 4), size = 11 + Math.random() * 13;
    let x, y, vx, vy;
    if (side === 0) { x = Math.random() * innerWidth; y = -26; vx = (Math.random() - .5) * 2; vy = 1.6 + Math.random() * 3; }
    else if (side === 1) { x = innerWidth + 26; y = Math.random() * innerHeight; vx = -(1.6 + Math.random() * 3); vy = (Math.random() - .5) * 1.6; }
    else if (side === 2) { x = Math.random() * innerWidth; y = innerHeight + 26; vx = (Math.random() - .5) * 2; vy = -(1.6 + Math.random() * 2.6); }
    else { x = -26; y = Math.random() * innerHeight; vx = 1.6 + Math.random() * 3; vy = (Math.random() - .5) * 1.6; }
    confetti.push({
      x, y, vx, vy, w: size, h: size, rot: (Math.random() - .5) * .8, vr: (Math.random() - .5) * .05,
      c: cols[Math.floor(Math.random() * cols.length)], life: 1, shape: "heart",
      grav: side === 2 ? .015 : .05, drag: .995, decay: .0032 + Math.random() * .0022, float: true, seed: Math.random() * 6
    });
  }
  for (let i = 0; i < 26; i++) confetti.push({
    x: cx, y: cy, vx: (Math.random() - .5) * 9, vy: -Math.random() * 8 - 1,
    w: 10 + Math.random() * 10, h: 12, rot: (Math.random() - .5), vr: (Math.random() - .5) * .15,
    c: cols[Math.floor(Math.random() * cols.length)], life: 1, shape: "heart", grav: .16, decay: .006, float: true, seed: Math.random() * 6
  });
  ensureConfettiLoop();
  [880, 1108, 1318].forEach((f, i) => setTimeout(() => beep(f, .12, "sine", .09), i * 90));
}
/* star burst from every side + the drop point */
function starBurst(cx, cy) {
  if (reducedMotion) { burst(50, cx, cy); return; }
  const cols = ["#ffc53d", "#2ec4b6", "#ff6b57", "#7c6ff0", "#ffe08a", "#ffffff"];
  for (let i = 0; i < 80; i++) {
    const side = Math.floor(Math.random() * 4);
    let x, y, vx, vy;
    // spawn just inside the edges, stream in fast, and always drift downwards —
    // no hovering at the edges (strong gravity below keeps them falling)
    if (side === 0) { x = Math.random() * innerWidth; y = -10; vx = (Math.random() - .5) * 2.4; vy = 2.6 + Math.random() * 3.2; }
    else if (side === 1) { x = innerWidth + 10; y = Math.random() * innerHeight * .7; vx = -(2.6 + Math.random() * 3.4); vy = 1.2 + Math.random() * 2.2; }
    else if (side === 2) { x = Math.random() * innerWidth; y = innerHeight + 10; vx = (Math.random() - .5) * 2.4; vy = -(2.2 + Math.random() * 2.4); }
    else { x = -10; y = Math.random() * innerHeight * .7; vx = 2.6 + Math.random() * 3.4; vy = 1.2 + Math.random() * 2.2; }
    confetti.push({
      x, y, vx, vy, w: 12 + Math.random() * 14, h: 12, rot: Math.random() * 3, vr: (Math.random() - .5) * .22,
      c: cols[Math.floor(Math.random() * cols.length)], life: 1, shape: "star",
      grav: .22, drag: .986, decay: .006 + Math.random() * .004
    });
  }
  burst(60, cx, cy);
  [1046, 1318, 1568, 2093].forEach((f, i) => setTimeout(() => beep(f, .1, "triangle", .09), i * 60));
}
/* lightning strike: screen flash + jagged bolt SVG + shake + thunder */
function thunderSound() {
  const a = ac(); if (!a) return;
  try {
    const dur = .8, buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = a.createBufferSource(); src.buffer = buf;
    const f = a.createBiquadFilter(); f.type = "lowpass";
    f.frequency.setValueAtTime(900, a.currentTime);
    f.frequency.exponentialRampToValueAtTime(110, a.currentTime + dur);
    const g = a.createGain();
    g.gain.setValueAtTime(.0001, a.currentTime);
    g.gain.exponentialRampToValueAtTime(.3, a.currentTime + .05);
    g.gain.exponentialRampToValueAtTime(.001, a.currentTime + dur);
    src.connect(f).connect(g).connect(a.destination); src.start();
  } catch {}
}
function strikeOnce(tx, ty) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${innerWidth} ${innerHeight}`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1400";
  const pts = [];
  let px = Math.max(30, Math.min(innerWidth - 30, tx + (Math.random() - .5) * 160)), py = -10, stepI = 0;
  while (py < ty) {
    pts.push([px, py]);
    // hard zigzag: alternate direction each segment for a classic bolt shape
    px += (stepI++ % 2 ? -1 : 1) * (58 + Math.random() * 78);
    px = Math.max(14, Math.min(innerWidth - 14, px));
    py += 30 + Math.random() * 30;
  }
  pts.push([tx, ty + 24]);
  const line = pts.map(p => p.join(",")).join(" ");
  const mk = (w, stroke, op) => {
    const p = document.createElementNS(NS, "polyline");
    p.setAttribute("points", line); p.setAttribute("fill", "none");
    p.setAttribute("stroke", stroke); p.setAttribute("stroke-width", w);
    p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round");
    p.setAttribute("opacity", op);
    p.style.filter = "drop-shadow(0 0 6px rgba(255,149,5,.9))";
    svg.appendChild(p);
  };
  mk(6, "#ff9505", .98); mk(2.5, "#ffffff", 1);
  // a forked branch
  const bi = Math.floor(pts.length / 2);
  if (pts[bi]) {
    const bp = [pts[bi].join(",")]; let bx = pts[bi][0], by = pts[bi][1];
    for (let i = 0; i < 3; i++) { bx += (Math.random() > .5 ? 1 : -1) * (40 + Math.random() * 50); by += 45 + Math.random() * 40; bp.push(bx + "," + by); }
    const b = document.createElementNS(NS, "polyline");
    b.setAttribute("points", bp.join(" ")); b.setAttribute("fill", "none");
    b.setAttribute("stroke", "#ff9505"); b.setAttribute("stroke-width", 4);
    b.setAttribute("stroke-linecap", "round"); b.style.filter = "drop-shadow(0 0 6px rgba(255,149,5,.9))";
    svg.appendChild(b);
  }
  document.body.appendChild(svg);
  svg.animate(
    [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: .2, offset: .35 }, { opacity: 1, offset: .55 }, { opacity: 0 }],
    { duration: 560, easing: "ease-out" });
  setTimeout(() => svg.remove(), 620);
  // sparks where it lands
  for (let i = 0; i < 34; i++) confetti.push({
    x: tx, y: ty, vx: (Math.random() - .5) * 11, vy: -Math.random() * 9 - 1,
    w: 8 + Math.random() * 8, h: 8, rot: Math.random() * 3, vr: (Math.random() - .5) * .3,
    c: ["#ffd83d", "#ffffff", "#ffc53d"][Math.floor(Math.random() * 3)], life: 1, shape: "star", grav: .3, decay: .012
  });
  ensureConfettiLoop();
}
function lightningStrike(cx, cy) {
  if (reducedMotion) { burst(40, cx, cy); return; }
  const flash = document.createElement("div");
  flash.style.cssText = `position:fixed;inset:0;z-index:1390;pointer-events:none;background:radial-gradient(circle at ${cx}px ${cy}px, rgba(255,246,190,.95), rgba(255,255,255,.5) 38%, transparent 75%)`;
  document.body.appendChild(flash);
  flash.animate(
    [{ opacity: 0 }, { opacity: .55, offset: .16 }, { opacity: .08, offset: .38 }, { opacity: .45, offset: .55 }, { opacity: 0 }],
    { duration: 540, easing: "ease-out" });
  setTimeout(() => flash.remove(), 600);
  strikeOnce(cx, cy);
  setTimeout(() => strikeOnce(cx + (Math.random() - .5) * 220, cy - 30), 230);
  document.documentElement.animate(
    [{ transform: "translate(0,0)" }, { transform: "translate(2px,-1px)" }, { transform: "translate(-3px,2px)" }, { transform: "translate(1px,1px)" }, { transform: "translate(0,0)" }],
    { duration: 300 });
  thunderSound();
}

/* ---------------- paint splatter on click ---------------- */
const paintCv = $("#paintCanvas"), pctx = paintCv.getContext("2d");
function sizePaint() { paintCv.width = innerWidth; paintCv.height = innerHeight; }
addEventListener("resize", sizePaint); sizePaint();
addEventListener("pointerdown", e => {
  ac();
  const cols = ["#ff6b57", "#ffc53d", "#2ec4b6", "#7c6ff0", "#ff8fab"];
  for (let i = 0; i < 8; i++) {
    pctx.globalAlpha = .55; pctx.fillStyle = cols[Math.floor(Math.random() * cols.length)];
    pctx.beginPath();
    pctx.arc(e.clientX + (Math.random() - .5) * 52, e.clientY + (Math.random() - .5) * 52, Math.random() * 5 + 2, 0, 7);
    pctx.fill();
  }
  pctx.globalAlpha = 1;
}, { passive: true });
setInterval(() => {
  pctx.globalCompositeOperation = "destination-out";
  pctx.fillStyle = "rgba(0,0,0,0.05)"; pctx.fillRect(0, 0, paintCv.width, paintCv.height);
  pctx.globalCompositeOperation = "source-over";
}, 60);

/* ---------------- chrome ---------------- */
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progressBar").style.width = (h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1) * 100) + "%";
}, { passive: true });

const revealIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in-view");
  $$(".bar i", e.target).forEach(b => b.style.width = b.dataset.w + "%");
  revealIO.unobserve(e.target);
}), { threshold: .12 });
$$(".reveal").forEach(el => revealIO.observe(el));

$("#menuBtn").addEventListener("click", () => {
  const open = $("#navLinks").classList.toggle("open");
  $("#menuBtn").setAttribute("aria-expanded", String(open));
});
$$("#navLinks a").forEach(a => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));

/* magnetic buttons + hero mock tilt */
if (matchMedia("(hover:hover)").matches && !reducedMotion) {
  $$(".magnetic").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .16}px, ${(e.clientY - r.top - r.height / 2) * .22}px) rotate(-1deg)`;
    });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });
  const mock = $("#heroMock");
  addEventListener("mousemove", e => {
    if (!mock) return;
    const r = mock.getBoundingClientRect(); if (!r.width) return;
    const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
    mock.style.transform = `rotate(2deg) perspective(820px) rotateY(${dx * 9}deg) rotateX(${-dy * 9}deg)`;
  }, { passive: true });
}

/* ---------------- draggable stickers with drop targets ----------------
   Drag each sticker onto its matching emoji inside the mock box:
     💖 heart sticker → ♥ card (yellow)  = hearts rain from every side
     ⚡ bolt sticker  → ✦ card (blue)    = lightning strikes the site
     ⭐ star sticker  → 🎨 card (pink)   = star burst everywhere        */
function setPageTheme(theme) {
  document.body.dataset.theme = theme;
  try { localStorage.setItem("kr-page-theme", theme); } catch {}
}
const STICKER_TARGETS = [
  { cls: "s-heart", sel: ".mc3", effect: heartRain,       msg: "💖 Burst into little hearts — the whole page turned light pink! 🎨 palette restores it." },
  { cls: "s-bolt",  sel: ".mc2", effect: lightningStrike, msg: "⚡ ZAP! Lightning shattered that button — the page turned light yellow! 🎨 palette restores it." },
  { cls: "s-star",  sel: ".mc1", effect: starBurst,       msg: "⭐ Burst into sparkles — the page turned dark! 🎨 badge palette restores it." },
];
let stickerHintShown = false;
$$(".sticker-drag").forEach(st => {
  const target = STICKER_TARGETS.find(t => st.classList.contains(t.cls));
  const targetEl = target ? $(target.sel) : null;
  let startX = 0, startY = 0, baseX = 0, baseY = 0, dragging = false;

  function overTarget(pad = 24) {
    if (!targetEl) return false;
    const r = st.getBoundingClientRect(), t = targetEl.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    return cx > t.left - pad && cx < t.right + pad && cy > t.top - pad && cy < t.bottom + pad;
  }
  function snapToTarget() {
    if (!targetEl) return;
    const p = $("#heroArt").getBoundingClientRect(), t = targetEl.getBoundingClientRect();
    st.style.left = (t.left - p.left + t.width / 2 - st.offsetWidth / 2) + "px";
    st.style.top = (t.top - p.top + t.height / 2 - st.offsetHeight / 2) + "px";
  }
  // remember this sticker's home spot, then normalise to left/top px
  const heroRect0 = $("#heroArt").getBoundingClientRect(), rect0 = st.getBoundingClientRect();
  const homePos = { left: rect0.left - heroRect0.left, top: rect0.top - heroRect0.top };
  st.style.left = homePos.left + "px"; st.style.top = homePos.top + "px";
  st.style.right = "auto"; st.style.bottom = "auto";
  // on a correct drop: burst into particles, disappear, then pop back home
  function consumeSticker(cx, cy) {
    if (target.cls === "s-heart") {
      for (let i = 0; i < 24; i++) confetti.push({
        x: cx, y: cy, vx: (Math.random() - .5) * 10, vy: -Math.random() * 9 - 2,
        w: 12 + Math.random() * 12, h: 12, rot: (Math.random() - .5), vr: (Math.random() - .5) * .2,
        c: ["#ff5a76", "#ff8fab", "#ff6b57"][Math.floor(Math.random() * 3)], life: 1, shape: "heart",
        grav: .18, decay: .007, float: true, seed: Math.random() * 6
      });
      ensureConfettiLoop();
    }
    st.style.opacity = "0"; st.style.pointerEvents = "none"; st.classList.add("consumed");
    setTimeout(() => {
      st.style.left = homePos.left + "px"; st.style.top = homePos.top + "px";
      st.style.opacity = "1"; st.style.pointerEvents = "";
      st.animate(
        [{ transform: "scale(.3) rotate(-30deg)" }, { transform: "scale(1.18) rotate(6deg)" }, { transform: "scale(1) rotate(0deg)" }],
        { duration: 540, easing: "cubic-bezier(.34,1.56,.64,1)" });
      setTimeout(() => st.classList.remove("consumed"), 560);
    }, 2800);
  }

  st.addEventListener("pointerdown", e => {
    e.preventDefault();
    try { st.setPointerCapture(e.pointerId); } catch {}
    dragging = true;
    $$(".mock-card").forEach(c => c.classList.remove("target-hot"));
    startX = e.clientX; startY = e.clientY;
    const r = st.getBoundingClientRect(), p = $("#heroArt").getBoundingClientRect();
    baseX = r.left - p.left; baseY = r.top - p.top;
    st.style.left = baseX + "px"; st.style.top = baseY + "px"; st.style.right = "auto"; st.style.bottom = "auto";
    st.style.zIndex = 10; beep(880, .05, "triangle", .07);
  });
  st.addEventListener("pointermove", e => {
    if (!dragging) return;
    const p = $("#heroArt").getBoundingClientRect();
    let nx = baseX + (e.clientX - startX), ny = baseY + (e.clientY - startY);
    nx = Math.max(-10, Math.min(p.width - st.offsetWidth + 10, nx));
    ny = Math.max(-16, Math.min(p.height - st.offsetHeight + 16, ny));
    st.style.left = nx + "px"; st.style.top = ny + "px";
    const hot = overTarget(26);
    if (targetEl) targetEl.classList.toggle("target-hot", hot);
    st.classList.toggle("sticker-hot", hot);
  });
  const end = cancelled => {
    if (!dragging) return; dragging = false;
    const hot = !cancelled && overTarget(26);
    st.classList.remove("sticker-hot");
    if (targetEl) targetEl.classList.remove("target-hot");
    if (hot && target && targetEl) {
      const t = targetEl.getBoundingClientRect();
      const cx = t.left + t.width / 2, cy = t.top + t.height / 2;
      snapToTarget();
      targetEl.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.12) rotate(-2deg)" }, { transform: "scale(1)" }],
        { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" });
      target.effect(cx, cy);
      if (target.cls === "s-heart") setPageTheme("pink");
      else if (target.cls === "s-bolt") setPageTheme("yellow");
      else if (target.cls === "s-star") setPageTheme("dark");
      if (target.cls === "s-bolt") {
        // lightning also BREAKS the button it struck
        shardBurst(cx, cy);
        targetEl.classList.add("broken");
        setTimeout(() => targetEl.classList.remove("broken"), 1700);
      }
      consumeSticker(cx, cy);
      toast(target.msg, 3200);
    } else {
      beep(660, .06, "triangle", .07);
      if (!stickerHintShown) {
        stickerHintShown = true;
        toast("✋ Nice dragging! Now try dropping 💖 on the ♥, ⚡ on the ✦, and ⭐ on the 🎨 inside the box…");
      }
    }
  };
  st.addEventListener("pointerup", () => end(false));
  st.addEventListener("pointercancel", () => end(true));
});

/* ---------------- work ---------------- */
// Exactly one project has been shipped so far — Hdpeduct, live on Render.
const projects = [
  { t: "Hdpeduct", cat: "live", catLabel: "Live website · Saudi Arabia", glyph: "H", bg: "linear-gradient(135deg,#f3ead9,#e8b07d)", img: "assets/hdpeduct-live.jpg", url: "https://hdpeduct-w8oa.onrender.com/#home", d: "My first shipped project: a full “engineering dossier” website for a Saudi HDPE pipe & duct supplier — a searchable product catalogue powered by Supabase, an admin dashboard, classifications, blog and enquiry flows, all in a warm drafting-paper design with a dark blueprint mode. Responsive at every width, live on Render.", specs: ["Live on Render ↗", "Vite + Supabase", "Catalogue + Admin"] },
];
$("#workGrid").innerHTML = projects.map((p, i) => `
  <a class="work-card reveal in-view" data-cat="${p.cat}" data-i="${i}" href="${p.url}" target="_blank" rel="noopener" aria-label="Visit the live ${p.t} website">
    <div class="work-art" style="background:${p.bg}"><span class="glyph">${p.glyph}</span>
      ${p.img ? `<img class="work-shot" src="${p.img}" alt="Screenshot of the live ${p.t} website homepage" loading="lazy" onerror="this.remove()">` : ""}
      <span class="device-lines"><i style="width:26px"></i><i style="width:16px"></i><i style="width:34px"></i></span></div>
    <div class="work-meta"><span class="cat">${p.catLabel}</span><h3>${p.t}</h3><p>${p.d}</p>
      <div class="work-spec">${p.specs.map(s => `<span>${s}</span>`).join("")}</div>
      <span class="live-cta">Visit live site ↗</span></div>
  </a>`).join("");
$$(".work-card").forEach(c => c.addEventListener("click", () => {
  const p = projects[+c.dataset.i], r = c.getBoundingClientRect();
  burst(55, r.left + r.width / 2, r.top + 95); beep(990, .09, "triangle", .1);
  toast(`🚀 Opening the live ${p.t} website…`);
}));
$$(".chip-f").forEach(ch => ch.addEventListener("click", () => {
  $$(".chip-f").forEach(x => x.classList.toggle("active", x === ch));
  const f = ch.dataset.filter;
  $$(".work-card").forEach(c => c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f));
  beep(720, .05, "sine", .06);
}));

/* ---------------- responsive demo ---------------- */
const vpRange = $("#vpRange"), vpFrame = $("#vpFrame");
function vpUpdate() {
  const v = +vpRange.value;
  $("#vpWidth").textContent = v;
  const mode = v <= 640 ? "Phone" : v <= 900 ? "Tablet" : "Desktop";
  $("#vpMode").textContent = mode;
  vpFrame.classList.remove("is-phone", "is-tablet", "is-desktop");
  vpFrame.classList.add(mode === "Phone" ? "is-phone" : mode === "Tablet" ? "is-tablet" : "is-desktop");
  vpFrame.style.width = v + "px";
  $$(".vp-btn").forEach(b => b.classList.toggle("active-device", +b.dataset.vp === v));
}
vpRange.addEventListener("input", vpUpdate);
$$(".vp-btn").forEach(b => b.addEventListener("click", () => { vpRange.value = b.dataset.vp; vpUpdate(); beep(760, .05, "sine", .06); }));
vpUpdate();

/* ---------------- fluid motion playground ---------------- */
let currentEase = "cubic-bezier(.22,1,.36,1)";
function motionReplay() {
  const dot = $("#motionDot"), track = $(".motion-track");
  dot.style.transition = "none"; dot.style.transform = "translateX(0)";
  void dot.offsetWidth;
  const travel = Math.max(track.clientWidth - 74, 60);
  dot.style.transition = `transform ${+$("#motionDur").value}ms ${currentEase}`;
  dot.style.transform = `translateX(${travel}px)`;
}
$$(".ease-pill").forEach(p => p.addEventListener("click", () => {
  $$(".ease-pill").forEach(x => x.classList.toggle("active", x === p));
  currentEase = p.dataset.ease; motionReplay();
}));
$("#motionDur").addEventListener("change", motionReplay);
$("#motionReplay").addEventListener("click", motionReplay);
addEventListener("resize", motionReplay);
setTimeout(motionReplay, 700);

/* ---------------- contact ---------------- */
$("#contactEmail").textContent = CONFIG.email;
$("#contactPhone").textContent = CONFIG.phoneDisplay;
$("#year").textContent = new Date().getFullYear();
$("#brandName").textContent = CONFIG.name; $("#heroName").textContent = CONFIG.name;
$("#aboutName").textContent = CONFIG.name; $("#footName").textContent = CONFIG.name;
document.title = `${CONFIG.name} — Web Designer · ArtCraft-Style Creative Portfolio`;
$$(".logo-badge").forEach(b => b.textContent = CONFIG.name.trim()[0] || "A");

/* budget meter */
const BUDGETS = [
  { label: "Under ₹10,000", desc: "A simple one-page starter — perfect for a quick launch." },
  { label: "₹10,000 – ₹25,000", desc: "A polished small static site with a few sections." },
  { label: "₹25,000 – ₹50,000", desc: "A complete static site, designed & built by me." },
  { label: "₹50,000 – ₹1,00,000", desc: "A larger multi-page static site with rich responsive layouts and motion." },
  { label: "₹1,00,000+", desc: "A premium build — extensive pages, custom illustration/motion, priority polish." },
];
const budgetRange = $("#budgetRange");
function updateBudget() {
  const level = +budgetRange.value;
  $$("#budgetMeter .seg").forEach((s, i) => s.classList.toggle("filled", i < level));
  $("#budgetLabel").textContent = BUDGETS[level - 1].label;
  $("#budgetDesc").textContent = BUDGETS[level - 1].desc;
  $("#budgetLabel").animate([{ transform: "rotate(-1.5deg) scale(1.12)" }, { transform: "rotate(-1.5deg) scale(1)" }], { duration: 220 });
}
budgetRange.addEventListener("input", updateBudget);
budgetRange.addEventListener("change", () => beep(620 + (+budgetRange.value) * 90, .06, "sine", .07));
updateBudget();

/* email card is a direct Gmail compose link (see index.html) */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = (f.get("name") || "").toString().trim();
  const email = (f.get("email") || "").toString().trim();
  const msg = (f.get("message") || "").toString().trim();
  const out = $("#formMsg");
  if (!name || !email.includes("@") || !msg) {
    out.className = "form-msg err"; out.textContent = "Please add your name, a valid email and a few words about the project.";
    e.target.classList.remove("shake"); void e.target.offsetWidth; e.target.classList.add("shake");
    beep(220, .14, "square", .08); return;
  }
  const budgetLabel = BUDGETS[+f.get("budget") - 1].label;
  const subject = `New ${f.get("kind")} enquiry — ${name}`;
  const body = `Hi ${CONFIG.name},\n\n${msg}\n\n— — —\nName: ${name}\nEmail: ${email}\nProject type: ${f.get("kind")}\nBudget: ${budgetLabel}\nAbout the project:\n${msg}\n`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  out.className = "form-msg ok";
  out.textContent = `🎉 Thanks, ${name}! Opening Gmail to ${CONFIG.email} with everything filled in…`;
  // open synchronously inside the submit gesture so popup blockers allow it
  const win = window.open(gmailUrl, "_blank", "noopener");
  if (!win) location.href = gmailUrl;
  // also copy the full enquiry as a backup the visitor can paste anywhere
  try { navigator.clipboard?.writeText(`To: ${CONFIG.email}\nSubject: ${subject}\n\n${body}`)?.catch(() => {}); } catch {}
  burst(120); jingle();
});

/* ---------------- thought bubble over the portrait ---------------- */
const THOUGHTS = [
  "Make it pop — but keep it calm…",
  "Less, but better. Then a little sparkle.",
  "Colour is a feeling, not decoration.",
  "If it doesn't load fast, it doesn't ship.",
  "Every pixel should earn its place.",
  "Motion should feel like water, not wires.",
  "Curiosity first, pixels second.",
  "Good design whispers… then winks.",
];
const SAD_LINES = [
  "Hey! My face is not a notebook! 😖",
  "Ouch — I'm ticklish!",
  "My portrait! The horror! 😱",
  "Careful, careful — that's my good side!",
  "I felt that in 3D…",
  "I'm melting like a crayon candle…",
];
const WORRIED_LINES = [
  "Umm… that's my face you're drawing on…",
  "Hey… careful with the hair!",
  "Is that… a moustache?",
  "I'm trying to stay handsome here…",
];
const HAPPY_LINES = [
  "Fresh canvas, fresh ideas! ✨",
  "Erased! Brand new face, who dis?",
  "Clean slate, happy face.",
  "See? Mistakes can be redrawn.",
  "Back to handsome. You're welcome.",
  "Creativity: 1 — Mess: 0.",
];
let avatarMood = "happy", inkAmount = 0, thoughtHoldUntil = 0;
function showCustomThought(text) {
  thoughtTextEl.textContent = text;
  if (!reducedMotion) thoughtTextEl.animate(
    [{ opacity: 0, transform: "translateY(7px) rotate(-2deg)" }, { opacity: 1, transform: "translateY(0) rotate(0deg)" }],
    { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" });
}
function setAvatarMood(mood, lines) {
  avatarMood = mood;
  const mouth = document.getElementById("mouth");
  if (mouth) mouth.setAttribute("d", mood === "sad" ? "M88 101 Q100 91 114 101" : mood === "worried" ? "M89 98 L113 98" : "M88 94 Q100 104 114 94");
  const brows = document.getElementById("brows");
  if (brows) brows.style.opacity = mood === "happy" ? "0" : "1";
  const tear = document.getElementById("tearDrop");
  if (tear) tear.style.opacity = mood === "sad" ? "1" : "0";
  $$(".cheek").forEach(c => c.style.opacity = mood === "sad" ? ".2" : mood === "worried" ? ".5" : ".85");
  if (lines?.length) {
    showCustomThought(lines[Math.floor(Math.random() * lines.length)]);
    thoughtHoldUntil = Date.now() + 3200;
  }
}
let thoughtIdx = 0;
const thoughtTextEl = $("#thoughtText");
function showThought(next) {
  thoughtIdx = ((next % THOUGHTS.length) + THOUGHTS.length) % THOUGHTS.length;
  thoughtTextEl.textContent = THOUGHTS[thoughtIdx];
  if (!reducedMotion) thoughtTextEl.animate(
    [{ opacity: 0, transform: "translateY(7px) rotate(-2deg)" }, { opacity: 1, transform: "translateY(0) rotate(0deg)" }],
    { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" });
}
const thoughtGuard = () => { if (avatarMood !== "happy" || Date.now() < thoughtHoldUntil) return; showThought(thoughtIdx + 1); };
const thoughtTimer = setInterval(thoughtGuard, 3800);
$("#thoughtBubble").addEventListener("click", () => {
  if (avatarMood === "sad") {
    showCustomThought(SAD_LINES[Math.floor(Math.random() * SAD_LINES.length)]);
    thoughtHoldUntil = Date.now() + 3200;
  } else if (Date.now() < thoughtHoldUntil) {
    showCustomThought(HAPPY_LINES[Math.floor(Math.random() * HAPPY_LINES.length)]);
    thoughtHoldUntil = Date.now() + 3200;
  } else {
    showThought(thoughtIdx + 1);
  }
  clearInterval(thoughtTimer);
  setInterval(thoughtGuard, 3800);
  const av = document.querySelector(".avatar");
  if (av && !reducedMotion) av.animate(
    [{ transform: "translateX(-50%) translateY(0)" }, { transform: "translateX(-50%) translateY(-10px)" }, { transform: "translateX(-50%) translateY(0)" }],
    { duration: 430, easing: "cubic-bezier(.34,1.56,.64,1)" });
  beep(990, .07, "triangle", .08);
});

/* ---------------- fluid cursor background + creative scroll wheel ---------------- */
const bgTargetN = { x: 0, y: 0 }, bgCurrentN = { x: 0, y: 0 };
const glowTarget = { x: innerWidth / 2, y: innerHeight / 2 }, glowCurrent = { x: innerWidth / 2, y: innerHeight / 2 };
addEventListener("mousemove", e => {
  bgTargetN.x = (e.clientX / Math.max(innerWidth, 1) - .5) * 2;
  bgTargetN.y = (e.clientY / Math.max(innerHeight, 1) - .5) * 2;
  glowTarget.x = e.clientX; glowTarget.y = e.clientY;
}, { passive: true });
addEventListener("touchmove", e => {
  const t = e.touches[0]; if (!t) return;
  bgTargetN.x = (t.clientX / Math.max(innerWidth, 1) - .5) * 2;
  bgTargetN.y = (t.clientY / Math.max(innerHeight, 1) - .5) * 2;
}, { passive: true });
const bgBlobs = $$(".blob");
const blobDepths = [48, -34, 66];
const glowEl = $("#cursorGlow"), swPct = $("#swPct"), swEl = $("#scrollWheel");
const trailFill = $("#trailFill"), trailMarker = $("#trailMarker");
const swIcon = $("#swIcon"), swLabel = $("#swLabel");
const WHEEL_SECTIONS = [
  { id: "top", icon: "🎨", label: "top" },
  { id: "about", icon: "👀", label: "about" },
  { id: "services", icon: "🛠️", label: "craft" },
  { id: "work", icon: "💼", label: "work" },
  { id: "studio", icon: "🧪", label: "studio" },
  { id: "contact", icon: "💌", label: "contact" },
];
let wheelOffsets = WHEEL_SECTIONS.map(() => 0);
function refreshWheelOffsets() {
  WHEEL_SECTIONS.forEach((s, i) => {
    const el = document.getElementById(s.id);
    wheelOffsets[i] = el ? el.getBoundingClientRect().top + window.scrollY : 0;
  });
  if (typeof layoutTrailDots === "function") layoutTrailDots();
}
function wheelSectionIndex() {
  let idx = 0;
  WHEEL_SECTIONS.forEach((s, i) => { if (window.scrollY >= wheelOffsets[i] - innerHeight * .45) idx = i; });
  const maxScroll = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
  if (window.scrollY >= maxScroll - 4) idx = WHEEL_SECTIONS.length - 1;
  return idx;
}
function nextWheelSection() {
  const nextIdx = (wheelSectionIndex() + 1) % WHEEL_SECTIONS.length;
  refreshWheelOffsets();
  const target = nextIdx === 0 ? 0 : Math.max(0, wheelOffsets[nextIdx] - 84);
  window.scrollTo({ top: target, behavior: reducedMotion ? "auto" : "smooth" });
  beep(840, .06, "triangle", .06);
}
refreshWheelOffsets();
setTimeout(refreshWheelOffsets, 900);
addEventListener("resize", refreshWheelOffsets);
// paint-trail setup: dashed fill + section splat-dots along the squiggle
const TRAIL_LEN = 300;
if (trailFill) { trailFill.style.strokeDasharray = TRAIL_LEN; trailFill.style.strokeDashoffset = TRAIL_LEN; }
function layoutTrailDots() {
  const docH = Math.max(document.documentElement.scrollHeight, 1);
  WHEEL_SECTIONS.forEach((s, i) => {
    if (!s.trailDot) return;
    const ratio = Math.max(0, Math.min(1, (wheelOffsets[i] || 0) / docH));
    s.trailDot.style.top = (ratio * 100) + "%";
    s.trailDot.style.left = `calc(50% + ${Math.sin(ratio * Math.PI * 4) * 16}%)`;
  });
}
WHEEL_SECTIONS.forEach(s => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "trail-dot"; b.dataset.label = s.label;
  b.setAttribute("aria-label", "Go to " + s.label);
  b.addEventListener("click", e => {
    e.stopPropagation();
    refreshWheelOffsets();
    const i = WHEEL_SECTIONS.indexOf(s);
    window.scrollTo({ top: i === 0 ? 0 : Math.max(0, wheelOffsets[i] - 84), behavior: reducedMotion ? "auto" : "smooth" });
    beep(840, .06, "triangle", .06);
  });
  swEl.appendChild(b); s.trailDot = b;
});
layoutTrailDots();
setTimeout(layoutTrailDots, 900);
addEventListener("resize", layoutTrailDots);
let swDrag = null, swMomentum = 0, lastFluidTs = 0, lastPctText = "";
swEl.addEventListener("pointerdown", e => {
  if (e.target.closest(".trail-dot")) return; // dots handle their own clicks
  e.preventDefault();
  try { swEl.setPointerCapture(e.pointerId); } catch {}
  swDrag = { y: e.clientY, startY: e.clientY, startT: performance.now(), scroll: window.scrollY, lastY: e.clientY, lastT: performance.now(), vy: 0 };
  swMomentum = 0;
  beep(700, .05, "sine", .05);
});
swEl.addEventListener("pointermove", e => {
  if (!swDrag) return;
  const now = performance.now(), dt = Math.max(now - swDrag.lastT, 1);
  const inst = ((e.clientY - swDrag.lastY) / dt * 16.7) * 2.4;
  swDrag.vy += (inst - swDrag.vy) * .5;
  swDrag.lastY = e.clientY; swDrag.lastT = now;
  window.scrollTo({ top: swDrag.scroll + (e.clientY - swDrag.y) * 2.4, behavior: "auto" });
});
const swEnd = () => {
  if (!swDrag) return;
  const d = swDrag; swDrag = null;
  // a tap (not a drag) on the wheel glides to the next section
  if (Math.abs(d.lastY - d.startY) < 8 && performance.now() - d.startT < 450) { nextWheelSection(); return; }
  swMomentum = reducedMotion ? 0 : d.vy;
};
swEl.addEventListener("pointerup", swEnd);
swEl.addEventListener("pointercancel", swEnd);
swEl.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); nextWheelSection(); return; }
  if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); window.scrollBy({ top: 420, behavior: "smooth" }); }
  if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); window.scrollBy({ top: -420, behavior: "smooth" }); }
});
addEventListener("wheel", () => { swMomentum = 0; }, { passive: true });
function fluidLoop(ts) {
  requestAnimationFrame(fluidLoop);
  const dtMs = lastFluidTs ? Math.min(ts - lastFluidTs, 100) : 16.7;
  lastFluidTs = ts;
  const ff = Math.max(Math.min(dtMs / 16.667, 3), .2);
  if (!reducedMotion) {
    const f = 1 - Math.pow(1 - .055, ff);
    bgCurrentN.x += (bgTargetN.x - bgCurrentN.x) * f;
    bgCurrentN.y += (bgTargetN.y - bgCurrentN.y) * f;
    bgBlobs.forEach((b, i) => {
      const d = blobDepths[i] ?? 40;
      b.style.transform = `translate3d(${(-bgCurrentN.x * d).toFixed(1)}px, ${(-bgCurrentN.y * d).toFixed(1)}px, 0)`;
    });
    const gf = 1 - Math.pow(1 - .05, ff);
    glowCurrent.x += (glowTarget.x - glowCurrent.x) * gf;
    glowCurrent.y += (glowTarget.y - glowCurrent.y) * gf;
    glowEl.style.transform = `translate(${glowCurrent.x - 270}px, ${glowCurrent.y - 270}px)`;
  }
  if (swMomentum && !swDrag) {
    window.scrollBy(0, swMomentum * ff);
    swMomentum *= Math.pow(.94, ff);
    if (Math.abs(swMomentum) < 1.2) swMomentum = 0;
  }
  const maxScroll = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
  const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  if (trailFill) trailFill.style.strokeDashoffset = (TRAIL_LEN * (1 - progress)).toFixed(1);
  if (trailMarker) {
    const travel = Math.max(swEl.clientHeight - 52, 20);
    const tmx = Math.sin(progress * Math.PI * 4) * 9;
    const tilt = Math.max(-24, Math.min(24, (fluidLoop._vel || 0) * .04));
    trailMarker.style.transform = `translate(calc(-50% + ${tmx.toFixed(1)}px), ${(progress * travel).toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;
  }
  const pct = Math.round(progress * 100) + "%";
  if (pct !== lastPctText) { lastPctText = pct; swPct.textContent = pct; }
  // velocity pulse: the whole wheel swells a touch the faster you scroll
  const scrollDelta = Math.abs(window.scrollY - (fluidLoop._lastY || 0));
  fluidLoop._lastY = window.scrollY;
  fluidLoop._vel = ((fluidLoop._vel || 0) + scrollDelta) / 2;
  const wheelScale = 1 + Math.min(fluidLoop._vel / 260, 1) * .1;
  swEl.style.transform = `translateY(-50%) scale(${wheelScale.toFixed(3)})`;
  // section-aware hub: icon + label swap as you pass each section
  fluidLoop._frame = (fluidLoop._frame || 0) + 1;
  if (fluidLoop._frame % 45 === 0) refreshWheelOffsets();
  const secIdx = wheelSectionIndex();
  if (secIdx !== fluidLoop._secIdx) {
    fluidLoop._secIdx = secIdx;
    swIcon.textContent = WHEEL_SECTIONS[secIdx].icon;
    swLabel.textContent = WHEEL_SECTIONS[secIdx].label;
    $$(".trail-dot").forEach((d, i) => d.classList.toggle("active", i === secIdx));
    if (!reducedMotion) swEl.animate(
      [{ transform: swEl.style.transform }, { transform: swEl.style.transform + " rotate(-9deg)" }, { transform: swEl.style.transform }],
      { duration: 380, easing: "cubic-bezier(.34,1.56,.64,1)" });
  }
}
requestAnimationFrame(fluidLoop);

/* ---------------- pencil drawing canvas (the portrait is your paper) ---------------- */
const drawCanvasEl = $("#drawCanvas"), dctx = drawCanvasEl.getContext("2d");
const portraitWrap = $(".portrait-wrap"), pencilEl = $("#drawPencil");
let drawStrokes = [], currentStroke = null;
let pencilColor = "#ff6b57", eraseMode = false, pencilDragging = false;
let pencilLast = null, pencilLastT = 0, pencilGrabDX = 0, pencilGrabDY = 0, pencilRot = -12, drawnOnce = false;
function redrawStrokes() {
  dctx.clearRect(0, 0, drawCanvasEl.width, drawCanvasEl.height);
  drawStrokes.forEach(s => {
    dctx.globalCompositeOperation = s.erase ? "destination-out" : "source-over";
    dctx.strokeStyle = s.color; dctx.lineCap = "round"; dctx.lineJoin = "round";
    s.points.forEach((p, i) => {
      dctx.lineWidth = p.w;
      dctx.beginPath();
      if (i === 0) { dctx.moveTo(p.x, p.y); dctx.lineTo(p.x + .01, p.y + .01); }
      else { const prev = s.points[i - 1]; dctx.moveTo(prev.x, prev.y); dctx.lineTo(p.x, p.y); }
      dctx.stroke();
    });
  });
  dctx.globalCompositeOperation = "source-over";
}
function sizeDrawCanvas(preserve = true) {
  const r = portraitWrap.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  drawCanvasEl.width = Math.max(1, Math.round(r.width * dpr));
  drawCanvasEl.height = Math.max(1, Math.round(r.height * dpr));
  dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (preserve) redrawStrokes();
}
function drawSegment(a, b, width, color, erase) {
  dctx.globalCompositeOperation = erase ? "destination-out" : "source-over";
  dctx.strokeStyle = color; dctx.lineWidth = width; dctx.lineCap = "round"; dctx.lineJoin = "round";
  dctx.beginPath(); dctx.moveTo(a.x, a.y); dctx.lineTo(b.x, b.y); dctx.stroke();
  dctx.globalCompositeOperation = "source-over";
}
(function initPencilPos() {
  const wr = portraitWrap.getBoundingClientRect(), pr = pencilEl.getBoundingClientRect();
  pencilEl.style.left = (pr.left - wr.left) + "px";
  pencilEl.style.top = (pr.top - wr.top) + "px";
  pencilEl.style.right = "auto"; pencilEl.style.bottom = "auto";
})();
sizeDrawCanvas(false);
setTimeout(() => sizeDrawCanvas(true), 900);
addEventListener("resize", () => sizeDrawCanvas(true));
pencilEl.addEventListener("pointerdown", e => {
  e.preventDefault(); ac();
  try { pencilEl.setPointerCapture(e.pointerId); } catch {}
  pencilDragging = true; pencilEl.classList.add("drawing");
  const wr = portraitWrap.getBoundingClientRect(), pr = pencilEl.getBoundingClientRect();
  pencilGrabDX = e.clientX - pr.left; pencilGrabDY = e.clientY - pr.top;
  const tip = { x: e.clientX - wr.left, y: e.clientY - wr.top, w: eraseMode ? 26 : 5 };
  currentStroke = { color: eraseMode ? "#000000" : pencilColor, erase: eraseMode, points: [tip] };
  drawStrokes.push(currentStroke);
  pencilLast = { x: tip.x, y: tip.y }; pencilLastT = performance.now();
  drawSegment(tip, tip, tip.w, currentStroke.color, eraseMode);
  beep(760, .04, "sine", .05);
});
addEventListener("pointermove", e => {
  if (!pencilDragging || !currentStroke) return;
  const wr = portraitWrap.getBoundingClientRect();
  const tip = { x: e.clientX - wr.left, y: e.clientY - wr.top };
  const dx = tip.x - pencilLast.x, dy = tip.y - pencilLast.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 2) return;
  const now = performance.now(), dt = Math.max(now - pencilLastT, 1);
  const speed = dist / dt * 16.7;
  tip.w = eraseMode ? 26 : Math.max(2.5, Math.min(9, 9 - speed * .35));
  // scratching on the canvas wears his mood down; erasing brings it back up
  if (currentStroke.erase) inkAmount = Math.max(0, inkAmount - dist * 1.4);
  else inkAmount += dist;
  const moodNow = inkAmount > 200 ? "sad" : inkAmount > 45 ? "worried" : "happy";
  if (moodNow !== avatarMood) setAvatarMood(moodNow, moodNow === "sad" ? SAD_LINES : moodNow === "worried" ? WORRIED_LINES : HAPPY_LINES);
  drawSegment(pencilLast, tip, tip.w, currentStroke.color, eraseMode);
  currentStroke.points.push(tip);
  const targetRot = -12 + Math.max(-32, Math.min(32, dx * 1.1));
  pencilRot += (targetRot - pencilRot) * .5;
  pencilLast = { x: tip.x, y: tip.y }; pencilLastT = now;
  pencilEl.style.left = (e.clientX - wr.left - pencilGrabDX) + "px";
  pencilEl.style.top = (e.clientY - wr.top - pencilGrabDY) + "px";
  pencilEl.style.transform = `rotate(${pencilRot.toFixed(1)}deg)`;
  const av = document.querySelector(".avatar")?.getBoundingClientRect();
  if (av) {
    const acx = av.left + av.width / 2, acy = av.top + av.height * .35;
    const pdx = Math.max(-3.5, Math.min(3.5, (e.clientX - acx) / 70));
    const pdy = Math.max(-2.5, Math.min(3.5, (e.clientY - acy) / 70));
    document.getElementById("pupils")?.setAttribute("transform", `translate(${pdx.toFixed(2)} ${pdy.toFixed(2)})`);
  }
});
const endPencil = () => {
  if (!pencilDragging) return;
  pencilDragging = false; currentStroke = null;
  pencilEl.classList.remove("drawing");
  beep(620, .05, "triangle", .06);
  if (!drawnOnce) { drawnOnce = true; toast("✏️ Nice sketching! Pick a colour from the 🎨 palette on the right — or tap 🧽 to erase."); }
};
addEventListener("pointerup", endPencil);
addEventListener("pointercancel", endPencil);
/* right-side colour palette: slides out from under the 🎨 handle */
const paletteDock = $("#paletteDock"), paletteHandle = $("#paletteHandle"), palettePanel = $("#palettePanel");
function setPaletteOpen(open) {
  paletteDock.classList.toggle("open", open);
  paletteHandle.setAttribute("aria-expanded", String(open));
  paletteHandle.setAttribute("aria-label", open ? "Close colour palette" : "Open colour palette");
  palettePanel.setAttribute("aria-hidden", String(!open));
}
paletteHandle.addEventListener("click", () => {
  const open = !paletteDock.classList.contains("open");
  setPaletteOpen(open);
  beep(open ? 880 : 620, .05, "sine", .05);
});
/* the 🎨 in the centre of the spinning hero badge restores the default page theme
   (this is separate from the portrait's drawing palette above) */
const badgePalette = $("#badgePalette");
function restoreDefaultTheme() {
  setPageTheme("default");
  toast("🎨 Default theme restored");
  beep(880, .07, "triangle", .07);
  const r = badgePalette?.getBoundingClientRect();
  if (r) burst(26, r.left + r.width / 2, r.top + r.height / 2);
  document.querySelector(".s-badge")?.animate(
    [{ transform: "rotate(0deg) scale(1)" }, { transform: "rotate(360deg) scale(1.08)" }, { transform: "rotate(360deg) scale(1)" }],
    { duration: 650, easing: "cubic-bezier(.34,1.56,.64,1)" });
}
badgePalette?.addEventListener("click", restoreDefaultTheme);
badgePalette?.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); restoreDefaultTheme(); }
});
palettePanel.addEventListener("click", e => {
  if (e.target.closest(".swatch, #eraserBtn, #clearCanvasBtn")) setTimeout(() => setPaletteOpen(false), 180);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && paletteDock.classList.contains("open")) setPaletteOpen(false);
});

$$(".swatch").forEach(sw => sw.addEventListener("click", () => {
  pencilColor = sw.dataset.color; eraseMode = false;
  pencilEl.textContent = "✏️";
  $("#eraserBtn").classList.remove("active");
  $$(".swatch").forEach(s => s.classList.toggle("active", s === sw));
  beep(880, .05, "sine", .06);
}));
$("#eraserBtn").addEventListener("click", () => {
  eraseMode = !eraseMode;
  $("#eraserBtn").classList.toggle("active", eraseMode);
  pencilEl.textContent = eraseMode ? "🧽" : "✏️";
  beep(560, .06, "sine", .06);
});
$("#clearCanvasBtn").addEventListener("click", () => {
  drawStrokes = [];
  dctx.clearRect(0, 0, drawCanvasEl.width, drawCanvasEl.height);
  inkAmount = 0;
  setAvatarMood("happy", HAPPY_LINES);
  toast("🧹 Canvas cleared — fresh paper!");
  beep(520, .08, "triangle", .07);
});

/* ---------------- boot ---------------- */
try {
  const savedTheme = localStorage.getItem("kr-page-theme");
  if (savedTheme === "pink" || savedTheme === "yellow" || savedTheme === "dark") document.body.dataset.theme = savedTheme;
} catch {}
setTimeout(() => toast(`👋 Welcome to ${CONFIG.name}'s studio — drag the stickers!`), 700);
