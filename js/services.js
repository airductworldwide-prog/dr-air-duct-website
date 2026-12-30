/* Services cards: drift in a 3D row, flip when tapped, and shrink into the first of four boxes on scroll.
   Phones start with the four boxes: the cards drift inside the first one and never fill the screen (owner's choice).
   With "reduce motion" on, bigger screens get a row that only moves when it is swiped, above the four boxes.
   Styles: css/services.css. Cards and words: servicesGuide in src/data.mjs. */
(() => {
  "use strict";
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-sc]").forEach(start);

  function start(root) {
  const q = (s) => root.querySelector(s);
  if (calm && !q(".sc__slot")) return; // no boxes under it: a plain grid of cards
  const scene = q(".sc__scene"), view = q(".sc__view"), head = q(".sc__head"), stage = q(".sc__cards"), grid = q(".sc__grid"), slot = q(".sc__slot"), tag = q(".sc__tag"), sticky = q(".sc__sticky");
  const small = window.matchMedia("(max-height: 560px) and (orientation: landscape)"), phone = window.matchMedia("(max-width: 680px)");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t), smoother = (t) => t * t * t * (t * (6 * t - 15) + 10);
  const cubicIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
  const hash = (x) => { const v = Math.sin(x * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

  /* the tallest the window gets: on phones it stays the same while the browser's toolbar slides in and out */
  const ruler = document.createElement("div");
  ruler.style.cssText = "position:absolute;top:0;width:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none";
  root.append(ruler);
  const fullHeight = () => ruler.offsetHeight || innerHeight;

  const still = calm && !phone.matches;
  root.classList.add("is-live");
  if (still) { root.classList.add("is-calm"); tag.className = "sc-box sc-box--cards"; slot.replaceWith(tag);
    const list = document.createElement("span"); // a few of the cards' titles, standing in for the shrunken row
    list.className = "sc-mini"; list.setAttribute("aria-hidden", "true");
    [...stage.querySelectorAll("h3")].slice(0, 3).forEach((h) => { const b = document.createElement("b"); b.textContent = h.textContent; list.append(b); });
    tag.prepend(list);
  }
  const cards = [...stage.children].map((el, i) => {
    [-1.5, 0, 1.5].forEach((z) => { const e = document.createElement("span"); e.className = "sc-edge"; e.style.transform = `translateZ(${z}px)`; el.prepend(e); });
    const c = { el, front: el.querySelector(".sc-front"), back: el.querySelector(".sc-back"), logical: i, x: 0, flip: 0, from: 0, to: 0, start: 0, dur: 1,
      phase: hash(i + 7) * 6.28, bias: (hash(i + 9) > 0.5 ? 1 : -1) * 0.1, roll: (2 * hash(3.9 * i + 1.3) - 1) * 0.03 };
    if (c.back) c.back.inert = true;
    return c;
  });
  const N = cards.length;
  const st = { offset: 0, time: 0, vel: 0, drift: 0, holdUntil: 0, dragging: false, hover: false, seek: null, last: 0 };

  /* ---------- sizes ---------- */
  let vw = 0, vh = 0, D = 1, target = null, rowY = 0, cw = 0, ch = 0, unit = 1, flow = false, lastP = -1, p = 0;
  const layout = () => {
    flow = still || small.matches || !slot; // no boxes under it: the row stays an ordinary block
    const boxed = flow && !!slot && !still; // short sideways screens: the row starts as the first of the four boxes and opens its own page
    root.classList.toggle("is-morph", !flow);
    root.classList.toggle("is-boxed", boxed);
    stage.inert = boxed || (!flow && phone.matches); head.inert = false;
    if (slot && !still) (phone.matches && !flow ? slot : sticky).append(scene); // phones: the scene lives in the first box
    vw = root.clientWidth;
    D = phone.matches ? 0 : Math.max(1, 0.56 * fullHeight()); // how far you scroll while the scene shrinks
    const set = (k, v) => root.style.setProperty(k, v);
    if (flow) {
      const tall = vw < 700;
      cw = tall ? Math.min(vw - 56, 380) : Math.min(vw * 0.62, 620); ch = Math.round(tall ? (root.classList.contains("sc--path") ? 250 : 345) : cw / 1.586); rowY = 0;
      if (boxed) { cw = Math.min(scene.clientWidth * 0.7, 300); ch = Math.round(cw * 0.5); rowY = -36; }
      root.classList.toggle("is-tall", tall && !boxed);
      set("--cw", cw + "px"); set("--ch", ch + "px");
      vh = Math.max(560, ch + 90); target = null;
    } else {
      const tall = phone.matches;
      root.classList.toggle("is-tall", tall);
      vh = fullHeight();
      set("--sc-vw", vw + "px"); set("--sc-vh", vh + "px"); set("--sc-scrub", D + "px"); set("--sc-aspect", `${vw} / ${vh}`);
      const top = 100, bottom = head.offsetTop;
      ch = Math.round(clamp(Math.min(0.46 * vh, bottom - top - 40), 200, 400)); cw = Math.round(ch * 1.586);
      rowY = (top + bottom) / 2 - vh / 2;
      if (tall) { cw = 334; ch = 230; rowY = 0; } // drawn at this size, then scaled into the box
      set("--cw", cw + "px"); set("--ch", ch + "px");
      const s = slot.getBoundingClientRect(), r = root.getBoundingClientRect();
      target = { x: s.left - r.left, y: s.top - r.top - D, w: s.width, h: s.height, s: Math.max(s.width / vw, s.height / vh), dy: 0 };
      if (tall) { target.x = target.y = 0; target.s = (s.width * 0.8) / cw; target.dy = s.height * -0.18; } // a whole card, above the label
    }
    unit = vh / (24 * Math.tan((17 * Math.PI) / 180));
    stage.style.perspective = 12 * unit + "px";
    stage.style.perspectiveOrigin = "50% 50%";
    lastP = -1; apply(); wake();
  };

  /* ---------- scroll: the scene shrinks into box one ---------- */
  const apply = () => {
    p = flow ? 0 : !D ? 1 : clamp(-root.getBoundingClientRect().top / D);
    if (p === lastP) return;
    lastP = p;
    if (flow) {
      [scene, view, head, grid, tag].forEach((e) => e?.removeAttribute("style"));
      head.inert = false;
      return;
    }
    const e = smoother(p), w = mix(vw, target.w, e), h = mix(vh, target.h, e);
    scene.style.transform = `translate3d(${target.x * e}px, ${target.y * e}px, 0)`;
    scene.style.width = w + "px"; scene.style.height = h + "px"; scene.style.borderRadius = 14 * e + "px";
    view.style.transform = `translate(-50%, calc(-50% + ${target.dy * e}px)) scale(${phone.matches ? mix(1, target.s, e) : Math.max(w / vw, h / vh)})`;
    grid.style.opacity = e;
    grid.style.pointerEvents = e > 0.5 ? "" : "none";
    const f = smooth(clamp(p / 0.22));
    head.style.opacity = 1 - f; head.style.transform = `translateY(${-30 * f}px)`; head.style.visibility = f === 1 ? "hidden" : "";
    const t = smooth(clamp((p - 0.7) / 0.3));
    tag.style.opacity = t; tag.style.visibility = t ? "visible" : "hidden";
  };

  /* ---------- the row ---------- */
  const flippedNear = () => cards.some((c) => c.to && Math.abs(c.x) < 1.2);
  const advance = (now) => {
    const last = st.last; st.last = now;
    if (!last) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    st.time += dt;
    if (st.seek) {
      const k = st.seek, r = clamp((now - k.start) / k.dur);
      st.offset = k.from + k.delta * cubicIO(r);
      if (r >= 1) { st.seek = null; st.drift = 0; }
      return;
    }
    if (Math.abs(st.vel) > 0.08) { st.offset += st.vel * dt; st.vel *= Math.exp(-3.4 * dt); return; }
    if (st.dragging) return;
    const rest = st.hover || now < st.holdUntil || flippedNear() || stage.contains(document.activeElement);
    st.drift += ((rest || still ? 0 : 0.14) - st.drift) * (1 - Math.exp(-dt / 0.42));
    st.offset += st.drift * dt;
  };
  const render = (now) => {
    advance(now);
    const spread = cw * 1.146, near0 = 9.8 / 12;
    cards.forEach((c, i) => {
      const rel = i - st.offset, laps = Math.floor((rel + N / 2) / N), a = rel - laps * N;
      c.logical = i - laps * N; c.x = a;
      if (c.flip !== c.to) { const r = clamp((now - c.start) / c.dur); c.flip = r >= 1 ? c.to : mix(c.from, c.to, cubicIO(r)); }
      const shown = Math.abs(a) < Math.min(2.9, N / 2 - 0.02);
      c.el.style.visibility = shown ? "visible" : "hidden";
      if (!shown) { if (c.to) { c.flip = c.to = 0; face(c); } return; }
      const near = smooth(clamp(1 - Math.abs(a) / 1.35)), orbit = clamp(a / 2.8, -1, 1) * 1.15, edge = Math.cos(1.15);
      const depth = (Math.cos(orbit) - edge) / (1 - edge), turn = clamp(a / 1.9, -1, 1), tilt = clamp(a / 1.8, -1, 1);
      const yaw = orbit * 0.32 + Math.sign(turn) * smooth(Math.abs(turn)) * 0.38 + 0.12 * a + c.flip;
      const roll = Math.sign(tilt) * smooth(Math.abs(tilt)) * 0.14 + c.roll * (1 - 0.6 * near);
      const pitch = c.bias * (1 - near * 0.7) + (still ? 0 : Math.sin(st.time * 0.42 + c.phase) * 0.03);
      const y = rowY * near0 + 1.05 * (1 - depth) * unit, z = (-4.2 + 6.4 * depth) * unit;
      c.el.style.transform = `translate3d(${a * spread}px, ${y}px, ${z}px) scale3d(${near0}, ${near0}, ${near0}) rotateX(${-pitch}rad) rotateY(${yaw}rad) rotateZ(${-roll}rad)`;
    });
  };

  let raf = 0, seen = false;
  const tick = (now) => { raf = 0; if (document.hidden || !seen) { st.last = 0; return; } render(now); raf = requestAnimationFrame(tick); };
  const wake = () => { raf ||= requestAnimationFrame(tick); };
  new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; if (seen) wake(); }, { rootMargin: "100px" }).observe(scene);
  document.addEventListener("visibilitychange", () => { st.last = 0; wake(); });
  addEventListener("scroll", apply, { passive: true });
  small.addEventListener("change", layout); phone.addEventListener("change", layout);
  new ResizeObserver(() => { if (Math.abs(root.clientWidth - vw) > 1 || (!flow && Math.abs(fullHeight() - vh) > 1)) layout(); }).observe(document.documentElement);
  if (slot) new ResizeObserver(() => { if (!flow && target && Math.abs(slot.offsetWidth - target.w) + Math.abs(slot.offsetHeight - target.h) > 1) layout(); }).observe(slot);
  addEventListener("resize", () => { if (!flow && (Math.abs(root.clientWidth - vw) > 1 || Math.abs(fullHeight() - vh) > 1)) layout(); });
  document.fonts?.ready.then(layout);

  /* ---------- flip, buttons, drag ---------- */
  const seekTo = (to) => {
    const delta = to - st.offset;
    st.vel = 0;
    st.seek = { from: st.offset, delta, start: performance.now(), dur: clamp(600 + Math.abs(delta) * 200, 600, 1200) };
    st.holdUntil = performance.now() + 7000;
    wake();
  };
  const face = (c) => { if (!c.back) return; c.front.inert = !!c.to; c.back.inert = !c.to; };
  const flip = (c, keyboard) => {
    if (Math.abs(c.x) > 0.1) seekTo(c.logical);
    if (!c.back) return;
    cards.forEach((o) => { if (o !== c && o.to) turn(o, 0); });
    turn(c, c.to ? 0 : Math.PI);
    if (keyboard) (c.to ? c.back.querySelector("a") : c.front.querySelector("button")).focus({ preventScroll: true });
  };
  const turn = (c, to) => { c.from = c.flip; c.to = to; c.start = performance.now(); c.dur = calm ? 1 : 700; face(c); wake(); };

  let drag = null, dragged = false;
  stage.addEventListener("click", (e) => {
    if (dragged) { dragged = false; e.preventDefault(); return; }
    const el = e.target.closest(".sc-card");
    if (!el) return;
    const c = cards.find((x) => x.el === el);
    if (p > 0.5) { e.preventDefault(); location.href = tag.href; return; } // small in its box: open the box
    if (e.target.closest("a")) return;
    flip(c, e.detail === 0);
  });
  stage.addEventListener("focusin", (e) => {
    if (!e.target.matches(":focus-visible")) return;
    const c = cards.find((x) => x.el.contains(e.target));
    if (c && Math.abs(c.x) > 0.1) seekTo(c.logical);
  });
  stage.addEventListener("pointerover", (e) => { if (e.pointerType === "mouse") st.hover = !!e.target.closest(".sc-card"); });
  stage.addEventListener("pointerleave", () => { st.hover = false; });
  stage.addEventListener("dragstart", (e) => e.preventDefault());
  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    dragged = false;
    drag = { id: e.pointerId, sx: e.clientX, x: e.clientX, t: performance.now(), v: 0, on: false };
  });
  addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on) {
      if (Math.abs(e.clientX - drag.sx) < (e.pointerType === "touch" ? 12 : 6)) return;
      drag.on = st.dragging = dragged = true; st.seek = null; st.vel = 0; drag.x = e.clientX; root.classList.add("is-dragging");
    }
    const now = performance.now(), step = -(e.clientX - drag.x) / (cw * 1.1 * (p > 0.5 ? target.s : 1));
    st.offset += step; drag.v = 0.6 * drag.v + 0.4 * (step / Math.max(0.001, (now - drag.t) / 1000));
    drag.x = e.clientX; drag.t = now;
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.on) { st.dragging = false; st.vel = performance.now() - drag.t < 80 ? clamp(drag.v, -6, 6) : 0; st.holdUntil = performance.now() + 5000; root.classList.remove("is-dragging"); setTimeout(() => { dragged = false; }, 50); }
    drag = null;
  };
  addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
  stage.addEventListener("wheel", (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    st.seek = null; st.vel = 0; st.offset += e.deltaX / 400; st.holdUntil = performance.now() + 5000; wake();
  }, { passive: false });
  root.querySelectorAll("[data-sc-step]").forEach((b) => b.addEventListener("click", () => seekTo(Math.round(st.seek ? st.seek.from + st.seek.delta : st.offset) + Number(b.dataset.scStep))));

  layout();
  }
})();
