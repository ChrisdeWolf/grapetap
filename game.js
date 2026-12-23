/* GrapeTap — daily wine map game. No build step, no server. */
(() => {
  "use strict";

  // ---------- Settings ----------
  const ROLLOVER_HOUR = 21;                    // new puzzle at 9pm...
  const ROLLOVER_ZONE = "America/New_York";    // ...New York time, all year
  const FIRST_DAY_UTC = Date.UTC(2026, 11, 15); // puzzle #1 (opens 9pm ET on 14 Dec 2026)
  const FALLOFF_KM = 1400;                     // bigger = more forgiving: about 90 points at 500 km off, 50 at 1,200 km
  const DEFAULT_RADIUS_KM = 50;                // taps this close score 100
  // Changing this name resets every player: old saved results, streaks and bests are ignored.
  const STORE_KEY = "grapetap-v3";
  try { ["cellar-rat-v1", "grapetap-v2"].forEach((k) => localStorage.removeItem(k)); } catch (e) { /* storage blocked */ }

  const LEVELS = [
    { min: 0,   name: "Cellar Rat" },
    { min: 100, name: "Vigneron" },
    { min: 200, name: "Enologist" },
    { min: 300, name: "Chef de Cave" },
    { min: 420, name: "Wine Critic" },
    { min: 480, name: "Master of Wine" },
  ];

  const $ = (id) => document.getElementById(id);

  // ---------- Which day is it? ----------
  function zoneNow() {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: ROLLOVER_ZONE, hourCycle: "h23",
      year: "numeric", month: "numeric", day: "numeric",
      hour: "numeric", minute: "numeric", second: "numeric",
    }).formatToParts(new Date());
    const o = {};
    for (const p of parts) if (p.type !== "literal") o[p.type] = Number(p.value);
    return o;
  }

  function todayNumber() {
    const z = zoneNow();
    let t = Date.UTC(z.year, z.month - 1, z.day);
    if (z.hour >= ROLLOVER_HOUR) t += 864e5;
    return Math.max(1, Math.round((t - FIRST_DAY_UTC) / 864e5) + 1);
  }

  function secondsToRollover() {
    const z = zoneNow();
    const now = z.hour * 3600 + z.minute * 60 + z.second;
    return ((ROLLOVER_HOUR * 3600 - now) + 86400) % 86400;
  }

  // ---------- Saved state ----------
  const params = new URLSearchParams(location.search);
  const previewDay = parseInt(params.get("day"), 10);
  const isPreview = Number.isFinite(previewDay) && previewDay > 0;
  const DAY = isPreview ? previewDay : todayNumber();
  const CLUES = cluesForDay(DAY);

  let store = { day: 0, results: [], streak: 0, best: 0, lastDone: 0 };
  if (!isPreview) {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY));
      if (raw && typeof raw === "object") store = Object.assign(store, raw);
    } catch (e) { /* first visit or storage blocked */ }
  }
  if (store.day !== DAY) { store.day = DAY; store.results = []; }
  if (!Array.isArray(store.results)) store.results = [];

  function save() {
    if (isPreview) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* ignore */ }
  }

  const total = () => store.results.reduce((s, r) => s + r.s, 0);
  const liveStreak = () => (store.lastDone >= todayNumber() - 1 ? store.streak : 0);

  // ---------- Scoring ----------
  function distanceKm(lat1, lng1, lat2, lng2) {
    const q = Math.PI / 180;
    const a = Math.sin((lat2 - lat1) * q / 2) ** 2 +
      Math.cos(lat1 * q) * Math.cos(lat2 * q) * Math.sin((lng2 - lng1) * q / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(a)));
  }

  function pointsFor(km, radius) {
    if (km <= radius) return 100;
    const d = (km - radius) / FALLOFF_KM;
    return Math.round(100 * Math.exp(-d * d));
  }

  // Per-clue emoji: 98+ = 🍾, 90+ = 🥂, 60+ = 🍷, 30+ = 🧃, 1+ = 🟧, 0 = ⬛
  const tier = (s) => (s >= 98 ? 5 : s >= 90 ? 4 : s >= 60 ? 3 : s >= 30 ? 2 : s > 0 ? 1 : 0);
  const EMOJI = ["⬛", "🟧", "🧃", "🍷", "🥂", "🍾"];

  function levelFor(score) {
    let i = 0;
    LEVELS.forEach((l, n) => { if (score >= l.min) i = n; });
    return i;
  }

  // ---------- Map ----------
  const canvas = $("map");
  const ctx = canvas.getContext("2d");
  const css = getComputedStyle(document.documentElement);
  const COLOR = {
    sea: css.getPropertyValue("--sea").trim(),
    land: css.getPropertyValue("--land").trim(),
    border: css.getPropertyValue("--border").trim(),
    gold: css.getPropertyValue("--gold").trim(),
    cream: css.getPropertyValue("--cream").trim(),
    wine: css.getPropertyValue("--wine").trim(),
  };

  // World coordinates: x and y both run 0..1 (Web Mercator).
  const wx = (lng) => (lng + 180) / 360;
  const wy = (lat) => 0.5 - Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) / (2 * Math.PI);
  const lngOf = (x) => x * 360 - 180;
  const latOf = (y) => (Math.atan(Math.exp((0.5 - y) * 2 * Math.PI)) * 360) / Math.PI - 90;
  const Y_TOP = wy(78), Y_BOTTOM = wy(-58);
  const K_MAX = 20000;                       // beyond this the terrain picture gets too soft

  let W = 1, H = 1, dpr = 1;
  const view = { k: 1, x: 0, y: 0 };      // screen = world * k + (x, y)
  let landPath = null;
  let relief = null;                       // terrain picture, fitted to the map
  let guess = null;                        // {lat, lng}
  let shown = null;                        // {lat, lng} answer once revealed
  let locked = false;
  let drawQueued = false;

  const kMin = () => Math.max(W, H / (Y_BOTTOM - Y_TOP));

  function clampView() {
    view.k = Math.min(K_MAX, Math.max(kMin(), view.k));
    view.x = Math.min(0, Math.max(W - view.k, view.x));
    view.y = Math.min(-Y_TOP * view.k, Math.max(H - Y_BOTTOM * view.k, view.y));
  }

  function centerOn(lng, lat, k) {
    view.k = k;
    view.x = W / 2 - wx(lng) * k;
    view.y = H / 2 - wy(lat) * k;
    clampView();
  }

  function zoomAt(px, py, factor) {
    const k0 = view.k;
    const k1 = Math.min(K_MAX, Math.max(kMin(), k0 * factor));
    view.x = px - ((px - view.x) * k1) / k0;
    view.y = py - ((py - view.y) * k1) / k0;
    view.k = k1;
    clampView();
    draw();
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const cx = (W / 2 - view.x) / view.k, cy = (H / 2 - view.y) / view.k;
    const first = W === 1 && H === 1;
    W = r.width; H = r.height;
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    if (first) centerOn(10, 25, kMin());
    else { view.x = W / 2 - cx * view.k; view.y = H / 2 - cy * view.k; clampView(); }
    draw();
  }

  function draw() {
    if (drawQueued) return;
    drawQueued = true;
    requestAnimationFrame(() => { drawQueued = false; paint(); });
  }

  function toScreen(p) { return [wx(p.lng) * view.k + view.x, wy(p.lat) * view.k + view.y]; }

  function paint() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = COLOR.sea;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr * view.k, 0, 0, dpr * view.k, dpr * view.x, dpr * view.y);
    if (relief) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(relief, 0, Y_TOP, 1, Y_BOTTOM - Y_TOP);
    }
    if (landPath) {
      if (!relief) { ctx.fillStyle = COLOR.land; ctx.fill(landPath); }
      ctx.strokeStyle = relief ? "rgba(45, 22, 30, .62)" : COLOR.border;
      ctx.lineWidth = (relief ? 1 : 0.8) / view.k;
      ctx.lineJoin = "round";
      ctx.stroke(landPath);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (guess && shown) {
      const [gx, gy] = toScreen(guess), [ax, ay] = toScreen(shown);
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(ax, ay);
      ctx.strokeStyle = "rgba(255, 255, 255, .75)"; ctx.lineWidth = 4; ctx.stroke();
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = "#2a1408"; ctx.lineWidth = 2; ctx.stroke();
      ctx.setLineDash([]);
    }
    if (shown) {
      const [ax, ay] = toScreen(shown);
      ctx.beginPath(); ctx.arc(ax, ay, 13, 0, 7);
      ctx.fillStyle = "rgba(163, 37, 74, .35)"; ctx.fill();
      ctx.beginPath(); ctx.arc(ax, ay, 7, 0, 7);
      ctx.fillStyle = COLOR.wine; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = COLOR.cream; ctx.stroke();
    }
    if (guess) {
      const [gx, gy] = toScreen(guess);
      // teardrop pin whose tip sits on the tapped point
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.bezierCurveTo(gx - 13, gy - 16, gx - 11, gy - 32, gx, gy - 32);
      ctx.bezierCurveTo(gx + 11, gy - 32, gx + 13, gy - 16, gx, gy);
      ctx.fillStyle = COLOR.gold; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = "#2a1408"; ctx.stroke();
      ctx.beginPath(); ctx.arc(gx, gy - 21, 4, 0, 7);
      ctx.fillStyle = "#2a1408"; ctx.fill();
    }
  }

  // Smoothly move the view (used to show guess and answer together).
  function flyTo(target, ms) {
    const from = { k: view.k, x: view.x, y: view.y };
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / ms);
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      // interpolate zoom on a log scale so it feels even
      view.k = Math.exp(Math.log(from.k) + (Math.log(target.k) - Math.log(from.k)) * e);
      const cx0 = (W / 2 - from.x) / from.k, cy0 = (H / 2 - from.y) / from.k;
      const cx1 = (W / 2 - target.x) / target.k, cy1 = (H / 2 - target.y) / target.k;
      view.x = W / 2 - (cx0 + (cx1 - cx0) * e) * view.k;
      view.y = H / 2 - (cy0 + (cy1 - cy0) * e) * view.k;
      clampView();
      paint();
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function frameFor(a, b) {
    const x0 = wx(a.lng), x1 = wx(b.lng), y0 = wy(a.lat), y1 = wy(b.lat);
    const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
    let k = Math.min(14000, (W * 0.42) / Math.max(dx, 1e-9), (H * 0.36) / Math.max(dy, 1e-9));
    k = Math.max(kMin(), k);
    const saved = { k: view.k, x: view.x, y: view.y };
    view.k = k;
    view.x = W / 2 - ((x0 + x1) / 2) * k;
    view.y = H / 2 + 10 - ((y0 + y1) / 2) * k;
    clampView();
    const target = { k: view.k, x: view.x, y: view.y };
    Object.assign(view, saved);
    return target;
  }

  // The terrain picture arrives as a plain latitude/longitude grid. Redraw it
  // row by row so it lines up with the map's projection.
  const RELIEF_TOP = 80, RELIEF_BOTTOM = -60; // latitudes covered by relief.jpg
  function fitRelief(img) {
    const c = document.createElement("canvas");
    c.width = Math.min(5400, img.naturalWidth);
    c.height = Math.round(c.width * (Y_BOTTOM - Y_TOP));
    const g = c.getContext("2d");
    for (let j = 0; j < c.height; j++) {
      const lat = latOf(Y_TOP + ((j + 0.5) / c.height) * (Y_BOTTOM - Y_TOP));
      const row = ((RELIEF_TOP - lat) / (RELIEF_TOP - RELIEF_BOTTOM)) * img.naturalHeight;
      g.drawImage(img, 0, Math.max(0, row - 0.5), img.naturalWidth, 1, 0, j, c.width, 1);
    }
    return c;
  }

  // Turn the bundled country outlines into one drawable shape.
  function buildLand(topo) {
    const s = topo.transform.scale, tr = topo.transform.translate;
    const arcs = topo.arcs.map((arc) => {
      let x = 0, y = 0;
      return arc.map((d) => {
        x += d[0]; y += d[1];
        const lat = Math.max(-85, Math.min(85, y * s[1] + tr[1]));
        return [wx(x * s[0] + tr[0]), wy(lat)];
      });
    });
    const path = new Path2D();
    const trace = (pts, shift) => {
      path.moveTo(pts[0][0] + shift, pts[0][1]);
      for (let i = 1; i < pts.length; i++) path.lineTo(pts[i][0] + shift, pts[i][1]);
      path.closePath();
    };
    const addRing = (ring) => {
      // Collect the ring, unwrapping any jump across the 180° date line so the
      // shape stays in one piece instead of streaking across the whole map.
      const pts = [];
      let off = 0, prev = null, lo = Infinity, hi = -Infinity;
      for (const idx of ring) {
        const arc = idx < 0 ? arcs[~idx] : arcs[idx];
        const n = arc.length;
        for (let i = 0; i < n; i++) {
          const p = idx < 0 ? arc[n - 1 - i] : arc[i];
          if (prev !== null) {
            if (p[0] - prev > 0.5) off -= 1;
            else if (p[0] - prev < -0.5) off += 1;
          }
          prev = p[0];
          const x = p[0] + off;
          if (x < lo) lo = x;
          if (x > hi) hi = x;
          pts.push([x, p[1]]);
        }
      }
      if (!pts.length) return;
      trace(pts, 0);
      if (lo < 0) trace(pts, 1);   // the part that spilled past the left edge
      if (hi > 1) trace(pts, -1);  // ...or the right edge
    };
    for (const g of topo.objects.countries.geometries) {
      if (g.id === "010") continue; // Antarctica is off the playable map
      const polys = g.type === "Polygon" ? [g.arcs] : g.type === "MultiPolygon" ? g.arcs : [];
      for (const poly of polys) for (const ring of poly) addRing(ring);
    }
    return path;
  }

  // ---------- Touch and mouse ----------
  const pointers = new Map();
  let gesture = null;

  canvas.addEventListener("pointerdown", (e) => {
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* not capturable; carry on */ }
    pointers.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
    if (pointers.size === 1) gesture = { moved: 0, multi: false, t: performance.now() };
    else if (gesture) gesture.multi = true;
  });

  canvas.addEventListener("pointermove", (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    const nx = e.offsetX, ny = e.offsetY;
    if (pointers.size === 1) {
      const dx = nx - p.x, dy = ny - p.y;
      if (gesture) gesture.moved += Math.abs(dx) + Math.abs(dy);
      if (!gesture || gesture.moved > 8) { view.x += dx; view.y += dy; clampView(); draw(); }
      p.x = nx; p.y = ny;
    } else if (pointers.size === 2) {
      const other = [...pointers.entries()].find(([id]) => id !== e.pointerId)[1];
      const d0 = Math.hypot(p.x - other.x, p.y - other.y);
      const d1 = Math.hypot(nx - other.x, ny - other.y);
      const mx0 = (p.x + other.x) / 2, my0 = (p.y + other.y) / 2;
      const mx1 = (nx + other.x) / 2, my1 = (ny + other.y) / 2;
      view.x += mx1 - mx0; view.y += my1 - my0;
      p.x = nx; p.y = ny;
      if (d0 > 0) zoomAt(mx1, my1, d1 / d0); else draw();
    }
  });

  const endPointer = (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    pointers.delete(e.pointerId);
    const g = gesture;
    if (pointers.size === 0) gesture = null;
    if (e.type === "pointerup" && g && !g.multi && g.moved <= 8 && pointers.size === 0 && !locked && landPath) {
      const lat = latOf((p.y - view.y) / view.k), lng = lngOf((p.x - view.x) / view.k);
      guess = { lat: Math.max(-85, Math.min(85, lat)), lng };
      $("confirmBtn").disabled = false;
      $("hint").textContent = "Tap again to move the pin";
      draw();
    }
  };
  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);

  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomAt(e.offsetX, e.offsetY, Math.exp(-e.deltaY * 0.0022));
  }, { passive: false });

  $("zoomIn").addEventListener("click", () => zoomAt(W / 2, H / 2, 2));
  $("zoomOut").addEventListener("click", () => zoomAt(W / 2, H / 2, 0.5));
  // stop iOS Safari's page pinch from fighting the map
  document.addEventListener("gesturestart", (e) => e.preventDefault());

  // ---------- Screens ----------
  function show(id) {
    for (const s of ["intro", "play", "end"]) $(s).hidden = s !== id;
  }

  function renderBar() {
    $("dayLabel").textContent = "#" + DAY + (isPreview ? " preview" : "");
    $("score").textContent = total();
    const pips = $("pips");
    pips.innerHTML = "";
    for (let i = 0; i < CLUES.length; i++) {
      const el = document.createElement("span");
      const r = store.results[i];
      el.className = "pip" + (r ? " s" + tier(r.s) : i === store.results.length ? " now" : "");
      pips.appendChild(el);
    }
  }

  const fmtKm = (km) => (km < 10 ? km.toFixed(1) : Math.round(km).toLocaleString()) + " km";

  function startClue() {
    const i = store.results.length;
    if (i >= CLUES.length) return finish(false);
    show("play");
    guess = null; shown = null; locked = false;
    $("clueNum").textContent = "Clue " + (i + 1) + " of " + CLUES.length;
    $("clueText").textContent = CLUES[i].c;
    $("reveal").hidden = true;
    $("guessBar").hidden = false;
    $("confirmBtn").disabled = true;
    $("hint").textContent = "Tap the map to drop your pin";
    renderBar();
    requestAnimationFrame(() => {
      resize();
      flyTo((() => {
        const saved = { k: view.k, x: view.x, y: view.y };
        const cx = (W / 2 - view.x) / view.k, cy = (H / 2 - view.y) / view.k;
        view.k = kMin(); view.x = W / 2 - cx * view.k; view.y = H / 2 - cy * view.k; clampView();
        const target = { k: view.k, x: view.x, y: view.y };
        Object.assign(view, saved);
        return target;
      })(), i === 0 ? 1 : 450);
    });
  }

  function confirmGuess() {
    if (!guess || locked) return;
    locked = true;
    const i = store.results.length;
    const clue = CLUES[i];
    const km = distanceKm(guess.lat, guess.lng, clue.lat, clue.lng);
    const s = pointsFor(km, clue.r || DEFAULT_RADIUS_KM);
    store.results.push({ s, km: Math.round(km * 10) / 10, lat: guess.lat, lng: guess.lng });
    save();
    shown = { lat: clue.lat, lng: clue.lng };

    $("revAnswer").textContent = clue.a;
    $("revDist").textContent = s === 100 ? "Spot on · " + fmtKm(km) + " away" : fmtKm(km) + " away";
    $("revPts").innerHTML = "+" + s + " <small>/100</small>";
    $("revFact").textContent = clue.f;
    $("revBg").textContent = clue.h || "";
    $("revMore").hidden = !clue.h;
    $("revMore").open = false;
    $("nextBtn").textContent = store.results.length >= CLUES.length ? "See your rank" : "Next clue";
    $("guessBar").hidden = true;
    $("reveal").hidden = false;
    renderBar();
    requestAnimationFrame(() => { resize(); flyTo(frameFor(guess, shown), 700); });
  }

  function finish(justNow) {
    const score = total();
    if (justNow && !isPreview) {
      store.streak = store.lastDone === DAY - 1 ? store.streak + 1 : 1;
      store.lastDone = DAY;
      store.best = Math.max(store.best || 0, score);
      save();
    }
    show("end");
    renderBar();
    const lvl = levelFor(score);
    $("endDay").textContent = "GrapeTap #" + DAY;
    $("endScore").innerHTML = score + "<small> / " + CLUES.length * 100 + "</small>";
    $("endLevel").textContent = "Your rank: " + LEVELS[lvl].name;
    $("endRow").textContent = store.results.map((r) => EMOJI[tier(r.s)]).join("");

    const shaft = $("shaft");
    shaft.innerHTML = "";
    LEVELS.map((l, n) => [l, n]).reverse().forEach(([l, n]) => {
      const li = document.createElement("li");
      li.className = n === lvl ? "here" : n < lvl ? "passed" : "";
      const who = document.createElement("span"); who.className = "who"; who.textContent = n === lvl ? "🍇" : n < lvl ? "✓" : "";
      const name = document.createElement("span"); name.textContent = l.name;
      const pts = document.createElement("span"); pts.className = "pts"; pts.textContent = l.min + "+";
      li.append(who, name, pts);
      shaft.appendChild(li);
    });

    $("statStreak").textContent = isPreview ? "–" : liveStreak();
    $("statBest").textContent = isPreview ? "–" : store.best || score;

    const list = $("recapList");
    list.innerHTML = "";
    const add = (parent, tag, cls, text) => {
      const el = document.createElement(tag);
      if (cls) el.className = cls;
      el.textContent = text;
      parent.appendChild(el);
      return el;
    };
    CLUES.forEach((c, i) => {
      const r = store.results[i];
      const item = document.createElement("details");
      const sum = document.createElement("summary");
      add(sum, "span", "", r ? EMOJI[tier(r.s)] : "");
      add(sum, "span", "ans", c.a);
      add(sum, "span", "pts", r ? String(r.s) : "");
      item.appendChild(sum);
      add(item, "div", "label", "Clue " + (i + 1));
      add(item, "p", "clue", c.c);
      if (r) add(item, "p", "dist", (r.s === 100 ? "Spot on · your tap was " : "Your tap was ") + fmtKm(r.km) + " away · " + r.s + "/100");
      add(item, "p", "", c.f);
      if (c.h) { add(item, "div", "label", "Background"); add(item, "p", "bg", c.h); }
      list.appendChild(item);
    });
    tick();
  }

  function shareText() {
    const score = total();
    // No "https://" on the link, so chat apps keep it in the same bubble.
    const url = (location.host + location.pathname).replace(/\/$/, "");
    return "GrapeTap #" + DAY + " 🍇 " + score + "/" + CLUES.length * 100 + "\n" +
      LEVELS[levelFor(score)].name + " " + store.results.map((r) => EMOJI[tier(r.s)]).join("") + "\n\n" +
      url;
  }

  let toastTimer = 0;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  async function share() {
    const text = shareText();
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share({ text }); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(text); toast("Result copied"); }
    catch (e) { window.prompt("Copy your result:", text); }
  }

  function tick() {
    if ($("end").hidden) return;
    const s = secondsToRollover();
    const pad = (n) => String(n).padStart(2, "0");
    $("countdown").textContent = pad(Math.floor(s / 3600)) + ":" + pad(Math.floor((s % 3600) / 60)) + ":" + pad(s % 60);
    if (!isPreview && todayNumber() !== DAY) location.reload();
  }
  setInterval(tick, 1000);

  // ---------- Wire up ----------
  $("startBtn").addEventListener("click", startClue);
  $("confirmBtn").addEventListener("click", confirmGuess);
  $("nextBtn").addEventListener("click", () => {
    if (store.results.length >= CLUES.length) finish(true); else startClue();
  });
  $("shareBtn").addEventListener("click", share);
  if (window.ResizeObserver) new ResizeObserver(resize).observe($("mapWrap"));
  window.addEventListener("resize", resize);

  fetch("map.json")
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((topo) => { landPath = buildLand(topo); draw(); })
    .catch(() => {
      $("mapMsg").hidden = false;
      $("mapMsg").textContent = "The map could not load. Check your connection and refresh.";
    });

  const reliefImg = new Image();
  reliefImg.onload = () => { try { relief = fitRelief(reliefImg); draw(); } catch (e) { /* keep the plain map */ } };
  reliefImg.src = "relief.jpg";

  renderBar();
  const played = store.results.length;
  if (played >= CLUES.length) {
    finish(false);
  } else {
    show("intro");
    if (played > 0) $("startBtn").textContent = "Continue (clue " + (played + 1) + ")";
    const st = liveStreak();
    $("introStats").textContent = st > 0 ? "Current streak: " + st + " day" + (st === 1 ? "" : "s") : "";
  }
})();
