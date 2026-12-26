/* GrapeTap party mode: several players or teams on one screen (party.html).
   A separate page from the daily game: it shares the look (style.css) and the
   map files, but none of the daily game's code or saved data. The map and
   scoring code below is a copy of the daily game's, so the two can change apart. */
(() => {
  "use strict";

  const FALLOFF_KM = 1400;        // same scoring curve as the daily game
  const DEFAULT_RADIUS_KM = 50;
  const $ = (id) => document.getElementById(id);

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
  let others = [];                         // every player's pin, drawn at the reveal
  let pinColor = "#e0ab4a", pinLabel = ""; // colour and initial of the pin being placed
  const PIN_SCALE = () => (W >= 900 ? 1.35 : 1); // bigger pins on a TV or laptop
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

    // Every pin on show: all players' pins at the reveal, otherwise the pin being placed.
    const pins = others.length ? others : guess ? [{ lat: guess.lat, lng: guess.lng, color: pinColor, label: pinLabel }] : [];
    if (shown) {
      for (const p of pins) {
        const [gx, gy] = toScreen(p), [ax, ay] = toScreen(shown);
        ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(ax, ay);
        ctx.strokeStyle = "rgba(255, 255, 255, .75)"; ctx.lineWidth = 4; ctx.stroke();
        ctx.setLineDash([7, 6]);
        ctx.strokeStyle = "#2a1408"; ctx.lineWidth = 2; ctx.stroke();
        ctx.setLineDash([]);
      }
      const [ax, ay] = toScreen(shown);
      ctx.beginPath(); ctx.arc(ax, ay, 13, 0, 7);
      ctx.fillStyle = "rgba(163, 37, 74, .35)"; ctx.fill();
      ctx.beginPath(); ctx.arc(ax, ay, 7, 0, 7);
      ctx.fillStyle = COLOR.wine; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = COLOR.cream; ctx.stroke();
    }
    const z = PIN_SCALE();
    for (const p of pins) {
      const [gx, gy] = toScreen(p);
      // teardrop pin whose tip sits on the tapped point, with the player's initial
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.bezierCurveTo(gx - 13 * z, gy - 16 * z, gx - 11 * z, gy - 32 * z, gx, gy - 32 * z);
      ctx.bezierCurveTo(gx + 11 * z, gy - 32 * z, gx + 13 * z, gy - 16 * z, gx, gy);
      ctx.fillStyle = p.color; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = "#2a1408"; ctx.stroke();
      ctx.fillStyle = "#2a1408";
      ctx.font = "700 " + Math.round(11 * z) + "px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(p.label, gx, gy - 21 * z);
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

  // The view that fits a set of points (every pin plus the answer).
  function frameFor(pts) {
    const xs = pts.map((p) => wx(p.lng)), ys = pts.map((p) => wy(p.lat));
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    let k = Math.min(14000, (W * 0.6) / Math.max(x1 - x0, 1e-9), (H * 0.5) / Math.max(y1 - y0, 1e-9));
    k = Math.max(kMin(), k);
    const saved = { k: view.k, x: view.x, y: view.y };
    view.k = k;
    view.x = W / 2 - ((x0 + x1) / 2) * k;
    view.y = H / 2 + 14 - ((y0 + y1) / 2) * k;
    clampView();
    const target = { k: view.k, x: view.x, y: view.y };
    Object.assign(view, saved);
    return target;
  }

  // The view zoomed all the way out, keeping the current centre.
  function zoomedOut() {
    const saved = { k: view.k, x: view.x, y: view.y };
    const cx = (W / 2 - view.x) / view.k, cy = (H / 2 - view.y) / view.k;
    view.k = kMin(); view.x = W / 2 - cx * view.k; view.y = H / 2 - cy * view.k; clampView();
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


  // ---------- The party game ----------
  const SAVE_KEY = "grapetap-party-v1";       // game in progress, so a refresh doesn't end the night
  const USED_KEY = "grapetap-party-used-v1";  // answers already played on this device
  const COLORS = ["#e0ab4a", "#ff6b9a", "#45d0e6", "#b68cff", "#ff8c42", "#f4e8d6"];
  const MIX = { 5: [2, 1, 1, 1], 10: [3, 3, 2, 2] }; // easy, medium, picture, hard clues per game length
  const MAX_PLAYERS = 6;
  const RANKS = [[0, "Cellar Rat"], [20, "Vigneron"], [40, "Enologist"], [60, "Chef de Cave"], [84, "Wine Critic"], [96, "Master of Wine"]]; // % of the maximum score

  // names: player or team names. clues: this game's clues. results[clue][player] = {s, km, lat, lng}.
  // done: how many clues are finished (revealed and moved past).
  let game = null;
  let turn = -1;
  let gameLength = 10;
  let timerSecs = 30;                          // seconds per turn; 0 = no timer

  const readJSON = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } };

  function saveGame() {
    writeJSON(SAVE_KEY, { names: game.names, answers: game.clues.map((c) => c.a), results: game.results, done: game.done, timer: game.timer });
  }

  function loadGame() {
    const raw = readJSON(SAVE_KEY);
    if (!raw || !Array.isArray(raw.names) || raw.names.length < 2 || !Array.isArray(raw.answers)) return null;
    const all = PARTY_CLUES.flat();
    const clues = raw.answers.map((a) => all.find((c) => c.a === a));
    if (!clues.length || clues.some((c) => !c)) return null;
    return { names: raw.names.map(String), clues, results: Array.isArray(raw.results) ? raw.results : [], done: Number(raw.done) || 0, timer: Number(raw.timer) || 0 };
  }

  // New clues each game: skip anything already played here until a tier runs out.
  function pickClues(n) {
    const used = new Set(readJSON(USED_KEY) || []);
    const out = [];
    MIX[n].forEach((need, t) => {
      let pool = PARTY_CLUES[t].filter((c) => !used.has(c.a));
      if (pool.length < need) { PARTY_CLUES[t].forEach((c) => used.delete(c.a)); pool = PARTY_CLUES[t].slice(); }
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      pool.slice(0, need).forEach((c) => { used.add(c.a); out.push(c); });
    });
    writeJSON(USED_KEY, [...used]);
    return out;
  }

  const isLast = (i) => i === game.clues.length - 1;      // the final clue scores double
  const maxScore = () => (game.clues.length + 1) * 100;
  const totalFor = (p) => game.results.reduce((s, row) => s + ((row && row[p] && row[p].s) || 0), 0);
  const initial = (p) => (game.names[p].trim()[0] || "?").toUpperCase();
  const fmtKm = (km) => (km < 10 ? km.toFixed(1) : Math.round(km).toLocaleString()) + " km";

  function show(id) {
    stopTimer();
    for (const s of ["setup", "play", "over"]) $(s).hidden = s !== id;
  }

  function el(parent, tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  // ----- Setup screen -----
  function nameRows(names) {
    const box = $("names");
    box.innerHTML = "";
    names.forEach((name, i) => {
      const row = el(box, "div", "nameRow");
      row.style.setProperty("--c", COLORS[i]);
      el(row, "i");
      const input = el(row, "input");
      input.type = "text"; input.maxLength = 14; input.value = name;
      input.placeholder = "Player or team " + (i + 1);
      input.setAttribute("aria-label", "Name " + (i + 1));
      input.autocomplete = "off";
      if (names.length > 2) {
        const x = el(row, "button", "", "×");
        x.type = "button";
        x.setAttribute("aria-label", "Remove");
        x.addEventListener("click", () => { const now = typedNames(); now.splice(i, 1); nameRows(now); });
      }
    });
    $("addName").hidden = names.length >= MAX_PLAYERS;
  }

  const typedNames = () => [...$("names").querySelectorAll("input")].map((n) => n.value);

  function setLength(n) {
    gameLength = n;
    for (const b of $("lengths").querySelectorAll("button")) b.classList.toggle("on", Number(b.dataset.n) === n);
  }

  function setTimer(n) {
    timerSecs = n;
    for (const b of $("timers").querySelectorAll("button")) b.classList.toggle("on", Number(b.dataset.s) === n);
  }

  function showSetup(names) {
    show("setup");
    nameRows(names || ["", ""]);
    setLength(gameLength);
    setTimer(timerSecs);
    const saved = loadGame();
    $("resume").hidden = !(saved && saved.done < saved.clues.length);
    renderBar();
  }

  function newGame(names) {
    game = { names, clues: pickClues(gameLength), results: [], done: 0, timer: timerSecs };
    for (const c of game.clues) if (c.img) new Image().src = c.img; // fetch the photos ahead of time
    saveGame();
    nextTurn();
  }

  // ----- Playing -----
  function renderBar() {
    const pips = $("pips");
    pips.innerHTML = "";
    if (!game) return;
    for (let i = 0; i < game.clues.length; i++) {
      el(pips, "span", "pip" + (i < game.done ? " s4" : i === game.done ? " now" : ""));
    }
  }

  function renderBoard(now) {
    const board = $("board");
    board.innerHTML = "";
    game.names.forEach((name, p) => {
      const chip = el(board, "div", "chip" + (p === now ? " now" : ""));
      chip.style.setProperty("--c", COLORS[p]);
      el(chip, "i");
      el(chip, "span", "", name);
      el(chip, "b", "", String(totalFor(p)));
    });
  }

  // ----- Turn timer -----
  let timerId = 0, deadline = 0, lastBeep = 0;

  function beep(high) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      beep.ctx = beep.ctx || new AC();
      const o = beep.ctx.createOscillator(), g = beep.ctx.createGain();
      o.frequency.value = high ? 880 : 520;
      g.gain.setValueAtTime(0.12, beep.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, beep.ctx.currentTime + (high ? 0.5 : 0.12));
      o.connect(g); g.connect(beep.ctx.destination);
      o.start(); o.stop(beep.ctx.currentTime + (high ? 0.5 : 0.12));
    } catch (e) { /* no sound available */ }
  }

  function stopTimer() {
    clearInterval(timerId); timerId = 0;
    $("timeBar").hidden = true;
    $("timeNum").hidden = true;
  }

  function startTimer() {
    stopTimer();
    if (!game.timer) return;
    deadline = performance.now() + game.timer * 1000;
    lastBeep = 0;
    $("timeBar").hidden = false;
    $("timeNum").hidden = false;
    const tick = () => {
      const left = Math.max(0, deadline - performance.now());
      const secs = Math.ceil(left / 1000), hurry = secs <= 5;
      $("timeFill").style.width = (left / (game.timer * 1000)) * 100 + "%";
      $("timeNum").textContent = secs;
      $("timeBar").classList.toggle("hurry", hurry);
      $("timeNum").classList.toggle("hurry", hurry);
      if (hurry && secs > 0 && secs !== lastBeep) { lastBeep = secs; beep(false); }
      if (left <= 0) timeUp();
    };
    tick();
    timerId = setInterval(tick, 100);
  }

  // Out of time: a pin already on the map counts; no pin scores nothing.
  function timeUp() {
    stopTimer();
    beep(true);
    if (locked || turn < 0) return;
    if (guess) return lockIn();
    locked = true;
    game.results[game.done][turn] = { s: 0, km: null, lat: null, lng: null };
    saveGame();
    nextTurn();
  }

  // Whose go is it? The order rotates each clue so nobody always goes last.
  function nextTurn() {
    const i = game.done, n = game.names.length;
    if (i >= game.clues.length) return gameOver();
    const clue = game.clues[i];
    const row = game.results[i] || (game.results[i] = []);
    turn = -1;
    for (let j = 0; j < n; j++) {
      const p = (i + j) % n;
      if (!row[p]) { turn = p; break; }
    }
    show("play");
    $("clueNum").textContent = isLast(i) ? "Final clue · double points" : (clue.img ? "Picture clue " : "Clue ") + (i + 1) + " of " + game.clues.length;
    $("clueText").textContent = clue.c;
    $("clueImg").hidden = !clue.img;
    if (clue.img && !$("clueImg").src.endsWith(clue.img)) $("clueImg").src = clue.img;
    $("clueImg").classList.remove("big");
    $("play").classList.toggle("revealed", turn < 0);
    renderBar();
    renderBoard(turn);
    if (turn < 0) return reveal();

    guess = null; shown = null; others = []; locked = true;
    pinColor = COLORS[turn]; pinLabel = initial(turn);
    $("reveal").hidden = true;
    $("guessBar").hidden = false;
    $("confirmBtn").disabled = true;
    $("hint").textContent = game.names[turn] + ": tap the map to drop your pin";
    // Cover the map between turns, so the last pin and the zoomed-in view are not a giveaway.
    $("handoff").style.setProperty("--c", COLORS[turn]);
    $("handoffName").textContent = game.names[turn];
    $("handoff").hidden = false;
    requestAnimationFrame(() => { resize(); flyTo(zoomedOut(), 1); });
  }

  function lockIn() {
    if (!guess || locked || turn < 0) return;
    locked = true;
    stopTimer();
    const i = game.done, clue = game.clues[i];
    const km = distanceKm(guess.lat, guess.lng, clue.lat, clue.lng);
    const s = pointsFor(km, clue.r || DEFAULT_RADIUS_KM) * (isLast(i) ? 2 : 1);
    game.results[i][turn] = { s, km: Math.round(km * 10) / 10, lat: guess.lat, lng: guess.lng };
    saveGame();
    nextTurn();
  }

  function reveal() {
    const i = game.done, clue = game.clues[i], row = game.results[i];
    locked = true; guess = null;
    shown = { lat: clue.lat, lng: clue.lng };
    stopTimer();
    others = row.map((r, p) => ({ lat: r.lat, lng: r.lng, color: COLORS[p], label: initial(p) })).filter((o) => o.lat != null);
    const far = (r) => (r.km == null ? Infinity : r.km);   // no pin in time counts as furthest
    const order = row.map((r, p) => p).sort((a, b) => far(row[a]) - far(row[b]));

    const rows = $("rows");
    $("revAnswer").textContent = clue.a;
    $("revDist").textContent = others.length ? "Closest: " + game.names[order[0]] : "Nobody dropped a pin in time";
    $("revFact").textContent = clue.f;
    $("revCredit").hidden = !clue.credit;
    $("revCredit").textContent = clue.credit ? "Photo: " + clue.credit + ", via Wikimedia Commons" : "";
    rows.classList.toggle("none", !others.length);
    rows.innerHTML = "";
    order.forEach((p) => {
      const li = el(rows, "li");
      li.style.setProperty("--c", COLORS[p]);
      el(li, "i");
      el(li, "span", "who", game.names[p]);
      el(li, "span", "km", row[p].km == null ? "out of time" : fmtKm(row[p].km));
      el(li, "span", "pts", "+" + row[p].s);
    });
    $("nextBtn").textContent = isLast(i) ? "See the winner" : "Next clue";
    $("handoff").hidden = true;
    $("guessBar").hidden = true;
    $("reveal").hidden = false;
    requestAnimationFrame(() => { resize(); flyTo(frameFor(others.concat([shown])), 900); });
  }

  // ----- Final scores -----
  function gameOver() {
    show("over");
    renderBar();
    const order = game.names.map((n, p) => p).sort((a, b) => totalFor(b) - totalFor(a));
    const top = totalFor(order[0]);
    const winners = order.filter((p) => totalFor(p) === top).map((p) => game.names[p]);
    $("winner").textContent = winners.length > 1 ? winners.join(" & ") : winners[0];
    $("winLine").textContent = (winners.length > 1 ? "share the win with " : "wins with ") + top + " of " + maxScore() + " points";
    const list = $("finalList");
    list.innerHTML = "";
    order.forEach((p) => {
      const score = totalFor(p), pct = (score / maxScore()) * 100;
      let rank = RANKS[0][1];
      for (const [min, name] of RANKS) if (pct >= min) rank = name;
      const li = el(list, "li", score === top ? "top" : "");
      li.style.setProperty("--c", COLORS[p]);
      el(li, "i");
      const who = el(li, "span", "who", game.names[p]);
      el(who, "small", "", rank);
      el(li, "span", "pts", String(score));
    });
  }

  // ---------- Wire up ----------
  $("addName").addEventListener("click", () => nameRows(typedNames().concat("")));
  for (const b of $("lengths").querySelectorAll("button")) b.addEventListener("click", () => setLength(Number(b.dataset.n)));
  $("startBtn").addEventListener("click", () => {
    newGame(typedNames().map((n, i) => n.trim() || "Player " + (i + 1)));
  });
  $("resume").addEventListener("click", () => { game = loadGame(); if (game) nextTurn(); });
  for (const b of $("timers").querySelectorAll("button")) b.addEventListener("click", () => setTimer(Number(b.dataset.s)));
  $("handoff").addEventListener("click", () => { $("handoff").hidden = true; locked = false; startTimer(); });
  $("clueImg").addEventListener("click", () => $("clueImg").classList.toggle("big"));
  $("confirmBtn").addEventListener("click", lockIn);
  $("nextBtn").addEventListener("click", () => { game.done++; saveGame(); nextTurn(); });
  $("againBtn").addEventListener("click", () => newGame(game.names));
  $("changeBtn").addEventListener("click", () => showSetup(game.names));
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

  showSetup();
})();
