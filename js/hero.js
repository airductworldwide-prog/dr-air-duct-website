/* Homepage hero animation. Needs GSAP + ScrollTrigger (3.13.0, in js/vendor, loaded just before this file).
   Opening: the headline fades in and the photo grows between its two lines.
   Scrolling: the photo grows to the full window, the lines part, then the message appears.
   With "reduce motion" on, the scrolling part still runs (the owner asked for it: it only moves with the finger),
   and the collage still drifts, but there is no opening, no notes drawing themselves. */
(() => {
  "use strict";
  const root = document.querySelector("[data-hero-expand]");
  if (!root) return;
  const q = (s) => root.querySelector(s);

  /* Photo collage: three columns drifting on endless loops, outer two up and the middle one down.
     Shuffled on every visit; each column gets its share of crew photos. The list is then doubled,
     so moving by exactly one copy hides the seam. Speeds are in css/hero.css. */
  const reels = [...root.querySelectorAll(".hx-reel")];
  const shuffle = (list) => {
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
  };
  const photos = shuffle([...root.querySelectorAll(".hx-reel img")]), isWork = (img) => img.src.includes("/work-");
  const work = photos.filter(isWork), dirty = photos.filter((img) => !isWork(img));
  reels.forEach((reel, c) => {
    const mine = (list) => list.filter((_, i) => i % reels.length === c), w = mine(work), d = mine(dirty);
    const order = [];
    while (d.length || w.length) order.push(...d.splice(0, 1), ...w.splice(0, 1), ...d.splice(0, 1));
    for (let i = 0; i < c; i++) order.push(order.shift()); // so crew photos don't line up across the columns
    reel.replaceChildren(...order, ...order.map((img) => img.cloneNode()));
  });

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!window.gsap || !window.ScrollTrigger) { root.classList.add("hx--static"); return; }

  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const frame = q("[data-frame]"), title = q("[data-title]"), media = q("[data-media]");
  const lineA = q("[data-line-a]"), lineB = q("[data-line-b]"), lines = [lineA, lineB];
  const content = q("[data-content]");
  const cta = q(".hx-actions .btn"), card = q("[data-collage]"), rule = q("[data-rule]");

  gsap.set(root.querySelectorAll("[data-note]"), { autoAlpha: 0 }); // until they draw themselves

  function setupScroll() {
    /* Smooth scrolling throws off ScrollTrigger's measurements whenever the page isn't at the top
       (a refresh or a resize partway down), so it's only on while a link glides to a section. */
    const page = document.documentElement;
    page.style.scrollBehavior = "auto";
    let glide = 0;
    document.addEventListener("click", (e) => {
      if (!e.target.closest?.('a[href*="#"]')) return;
      page.style.scrollBehavior = "";
      clearTimeout(glide);
      glide = setTimeout(() => { page.style.scrollBehavior = "auto"; }, 1500);
    });
    buildScroll();
  }
  function buildScroll() {
    /* exact start and end sizes: letting GSAP work them out can start the photo at full height */
    const small = (side) => () => {
      const now = frame.style[side];
      frame.style[side] = "";
      const size = parseFloat(getComputedStyle(frame)[side]);
      frame.style[side] = now;
      return size;
    };
    gsap.fromTo(frame, { width: small("width"), height: small("height") }, { width: () => frame.parentElement.clientWidth, height: () => frame.parentElement.clientHeight, ease: "power3.inOut",
      scrollTrigger: { trigger: root, start: "top top", end: "center+=20% center", scrub: true, invalidateOnRefresh: true } });

    const hide = (on) => gsap.to(lines, { opacity: on ? 0 : 1, filter: on ? "blur(2px)" : "blur(0px)", duration: 0.5, ease: "power2.inOut", overwrite: "auto" });
    ScrollTrigger.create({ trigger: root, start: "center+=10% bottom", end: "center+=10% bottom", onEnter: () => hide(true), onLeaveBack: () => hide(false) });

    const travel = () => parseFloat(getComputedStyle(title).fontSize) * 0.8 + 32;
    [[lineA, -1], [lineB, 1]].forEach(([line, dir]) => gsap.to(line, { y: () => dir * travel(), ease: "power2.inOut",
      scrollTrigger: { trigger: root, start: "top top", end: "center+=10% center", scrub: true, invalidateOnRefresh: true } }));

    gsap.fromTo(media, { scale: 1.2 }, { scale: 1, ease: "power2.inOut",
      scrollTrigger: { trigger: root, start: "center-=10% center", endTrigger: root, end: "bottom top+=10%", scrub: true } });

    const reveal = gsap.timeline({ paused: true });
    reveal.fromTo(rule, { width: "0%" }, { width: "100%", duration: 0.66, ease: "power2.inOut" }, 0);
    reveal.fromTo(card, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.1);
    root.querySelectorAll("[data-reveal]").forEach((el, i) => reveal.fromTo(el,
      { yPercent: 5, autoAlpha: 0, filter: `blur(${el.dataset.reveal}px)` },
      { yPercent: 0, autoAlpha: 1, filter: "blur(0px)", duration: 1, ease: "power4.inOut" }, 0.2 * i));
    const show = (on) => {
      cta.classList.toggle("btn-in", on); // the button pops in with the message
      if (on) window.drSweep?.(cta, 1700);
      gsap.to(content, { autoAlpha: on ? 1 : 0, duration: 0.33, ease: "power2.inOut", overwrite: "auto" });
      if (on) reveal.timeScale(1).play(); else reveal.timeScale(1.33).reverse();
    };
    ScrollTrigger.create({ trigger: root, start: "center+=5% center", end: "center+=5% center", onEnter: () => show(true), onLeaveBack: () => show(false) });

    if (reduced) { gsap.set(root.querySelectorAll("[data-note]"), { autoAlpha: 1 }); ScrollTrigger.refresh(); return; }

    /* the notes draw themselves each time they come into view */
    root.querySelectorAll("[data-note]").forEach((note, i) => {
      const strokes = note.querySelectorAll("[data-draw]"), words = note.querySelectorAll("[data-write] text");
      const draw = gsap.timeline({ paused: true });
      strokes.forEach((s) => s.setAttribute("pathLength", "1"));
      draw.fromTo(strokes, { strokeDasharray: "1 2", strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.12, ease: "power1.inOut" }, 0);
      draw.fromTo(words, { clipPath: "inset(-30% 100% -30% -5%)" }, { clipPath: "inset(-30% -5% -30% -5%)", duration: 0.45, stagger: 0.3, ease: "none" }, 0.2);
      gsap.delayedCall(0.25 + 0.5 * i, () => {
        gsap.set(note, { autoAlpha: 1 });
        ScrollTrigger.create({ trigger: note, start: "top bottom", end: "bottom top", onEnter: () => draw.restart(), onEnterBack: () => draw.restart() });
        draw.restart();
      });
    });
    ScrollTrigger.refresh();
  }

  function start() {
    if (reduced || window.scrollY > 4 || location.hash) {
      setupScroll();
      // the setup above can stop the browser's own glide to a section (index.html#faq), so go there directly
      const to = location.hash && document.getElementById(location.hash.slice(1));
      if (to) requestAnimationFrame(() => to.scrollIntoView({ behavior: "instant" }));
      return;
    }
    /* hold scrolling for the two-second opening */
    const block = (e) => e.preventDefault();
    const opts = { passive: false };
    gsap.timeline({
      onStart: () => ["wheel", "touchmove"].forEach((t) => root.addEventListener(t, block, opts)),
      onComplete: () => { ["wheel", "touchmove"].forEach((t) => root.removeEventListener(t, block, opts)); setupScroll(); },
    })
      .from(title, { scale: 0.99, filter: "blur(2px)", opacity: 0, duration: 0.55, ease: "power1.out", clearProps: "all" }, 0.25)
      .from(frame, { width: 0, height: 0, duration: 1.35, ease: "power4.inOut", clearProps: "width,height" }, 0.5);
  }

  /* wait for the headline font, but never longer than 1.5s */
  Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1500))]).then(start);
})();
