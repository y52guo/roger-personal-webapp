import { I18N } from "./i18n.js?v=34";

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
// Frame-rate-independent exponential damping toward a target.
const damp = (cur, tgt, lambda, dt) =>
  cur + (tgt - cur) * (1 - Math.exp(-lambda * dt));

// Always open on the hero (top). Don't let the browser restore scroll or jump
// to a leftover #section — the default landing is ALWAYS home. (Clicking a nav
// link still works: that scrolls at runtime, not on load.)
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
function goHomeTop() {
  if (location.hash)
    history.replaceState(null, "", location.pathname + location.search);
  window.scrollTo(0, 0);
}
goHomeTop(); // runs as soon as this module executes (end of <body>)
addEventListener("DOMContentLoaded", goHomeTop);
addEventListener("load", goHomeTop);
addEventListener("pageshow", goHomeTop); // Safari bfcache restore

// Header and navigation
const header = $(".site-header");
const menuButton = $(".menu-button");
const mobileMenu = $(".mobile-menu");
const navLinks = $$('a[href^="#"]');

addEventListener(
  "scroll",
  () => header.classList.toggle("scrolled", scrollY > 24),
  { passive: true },
);
menuButton?.addEventListener("click", () => {
  const open = !mobileMenu.classList.contains("open");
  mobileMenu.classList.toggle("open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.forEach((link) =>
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuButton?.setAttribute("aria-expanded", "false");
  }),
);

// "Back to top" targets #top on the fixed header, which the browser can't
// scroll into view (it never leaves the viewport). Scroll to 0 explicitly.
$$('a[href="#top"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }),
);

// Reveal on scroll
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px" },
);
$$(".reveal").forEach((el) => revealObserver.observe(el));

// Fallback: force-reveal anything already in view (covers browsers/headless where
// the IntersectionObserver callback is slow or doesn't fire for above-the-fold).
function revealInView() {
  $$(".reveal:not(.visible)").forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight * 0.92) {
      el.classList.add("visible");
      revealObserver.unobserve(el);
    }
  });
}
revealInView();
addEventListener("load", () => {
  revealInView();
  setTimeout(revealInView, 300);
});

// Active section navigation — highlight the section crossing ~40% of the
// viewport. (An IntersectionObserver intersectionRatio threshold never fires
// for sections taller than the viewport — e.g. Work/Projects — so those tabs
// would never light up. Checking each section's top is height-independent.)
const sections = $$("main section[id]");
function updateActiveNav() {
  const line = innerHeight * 0.4;
  let current = "";
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= line) current = section.id;
    else break; // sections are in document order top→bottom
  }
  $$(".desktop-nav a").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`),
  );
}
addEventListener("scroll", updateActiveNav, { passive: true });
addEventListener("resize", updateActiveNav, { passive: true });
updateActiveNav();

// Section highlight: add .in-view as each section scrolls into/out of view.
const sectionHighlight = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) =>
      entry.target.classList.toggle("in-view", entry.isIntersecting),
    );
  },
  { threshold: 0.25, rootMargin: "-10% 0px -10% 0px" },
);
sections.forEach((section) => sectionHighlight.observe(section));

// Type cycle. `typePhrases` is mutated in place (never reassigned) so the
// language switch can swap the phrase list live without restarting the loop.
const typeTarget = $(".type-target");
const typePhrases = [];
const typeSizer = $(".type-sizer");
function setTypePhrases(arr) {
  if (!Array.isArray(arr) || !arr.length) return;
  typePhrases.length = 0;
  typePhrases.push(...arr);
  if (typeSizer)
    typeSizer.textContent = typePhrases.reduce(
      (a, b) => (a.length > b.length ? a : b),
      "",
    );
}
if (typeTarget) {
  setTypePhrases(JSON.parse(typeTarget.dataset.phrases || "[]"));
  if (!reduceMotion) {
    let phraseIndex = 0,
      charIndex = typePhrases[0].length,
      deleting = true;
    const tick = () => {
      const phrase = typePhrases[phraseIndex % typePhrases.length] || "";
      charIndex += deleting ? -1 : 1;
      if (charIndex > phrase.length) charIndex = phrase.length;
      typeTarget.textContent = phrase.slice(0, Math.max(0, charIndex));
      let delay = deleting ? 38 : 62;
      if (!deleting && charIndex === phrase.length) {
        deleting = true;
        delay = 1500;
      }
      if (deleting && charIndex <= 0) {
        charIndex = 0;
        deleting = false;
        phraseIndex = (phraseIndex + 1) % typePhrases.length;
        delay = 260;
      }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 1400);
  }
}

// Project card tilt
if (!reduceMotion && matchMedia("(pointer:fine)").matches) {
  $$(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 5}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => (card.style.transform = ""));
  });
}

/* ============================================================================
   COSMIC HERO SYSTEM
   One requestAnimationFrame loop drives two canvases — a full-screen starfield
   (#cosmos) and the layered orbital emblem (#galaxy-canvas) — plus eased,
   hero-scoped pointer parallax on the nebula glow, keyword labels and the
   orbital tilt. Config-driven: every orbital layer shares one draw routine.
   ========================================================================== */
const heroSection = $("#home");
const cosmos = $("#cosmos");
const galaxyStage = $("#galaxy-stage");
const galaxyCanvas = $("#galaxy-canvas");
const nebulaA = $(".nebula-a");
const nebulaB = $(".nebula-b");
const keywordLabels = $$(".galaxy-label");

if (cosmos && galaxyStage && galaxyCanvas) {
  const bgCtx = cosmos.getContext("2d", { alpha: true });
  const emCtx = galaxyCanvas.getContext("2d", { alpha: true });

  // ---- Quality detection --------------------------------------------------
  function detectQualityLevel() {
    const w = innerWidth;
    const coarse = matchMedia("(pointer: coarse)").matches;
    if (w < 700 || (coarse && w < 900)) return "low"; // mobile
    if (w < 1024) return "medium"; // tablet
    return "high"; // desktop
  }
  // Per-tier knobs: particle multiplier, dust count, constellation on/off,
  // max orbital tilt (deg, separate X/Y for stronger perspective compression),
  // pointer-parallax multiplier, core spark count.
  const QUALITY = {
    high: {
      star: 1.0,
      dust: 20,
      constellation: true,
      tiltX: 6, // base stage pitch (deg)
      tiltY: 9, // base stage yaw (deg)
      parallax: 1.0,
      sparks: 12,
    },
    medium: {
      star: 0.66,
      dust: 11,
      constellation: true,
      tiltX: 3.5,
      tiltY: 5,
      parallax: 0.82,
      sparks: 8,
    },
    low: {
      star: 0.42,
      dust: 0,
      constellation: false,
      tiltX: 2,
      tiltY: 3,
      parallax: 0.45,
      sparks: 4,
    },
  };
  let quality = detectQualityLevel();
  let Q = QUALITY[quality];

  // Debug/calibration overlay — activated only by ?debugCosmos=1. Shows the
  // normalized + eased pointer, the live rotateX/Y, and a colored marker per
  // layer at its effective parallax position so distinct transforms are visible.
  const DEBUG = new URLSearchParams(location.search).get("debugCosmos") === "1";

  // ---- Eased, hero-scoped pointer ----------------------------------------
  // targetX/Y are normalized to roughly [-1, 1] within the hero box; x/y chase
  // them with light easing so every layer lags the cursor smoothly.
  // a/aTarget = eased pointer "presence" (0 outside hero → 1 active), used to
  // emphasize the geometry and highlights on entry. Active movement eases faster
  // than the return-to-neutral so the cursor link is immediately discoverable.
  // Hover-only pointer state — set entirely from pointermove (no click / drag /
  // pointerdown / button / capture). tx/ty = normalized target vector relative
  // to the EMBLEM center; x/y = eased position (for tiny translation/labels);
  // yaw/pitch/roll = eased GLOBAL plane orientation (radians) scaled per-layer.
  const pointer = {
    tx: 0,
    ty: 0,
    x: 0,
    y: 0,
    a: 0, // presence 0..1 (hover, never "pressed")
    aTarget: 0,
    yaw: 0, // eased global orientation (radians)
    pitch: 0,
    roll: 0,
    tYaw: 0, // targets (debug)
    tPitch: 0,
    tRoll: 0,
    buttons: 0, // last event button mask — stays 0 (proves hover-only)
    inside: false,
    lastCX: 0,
    lastCY: 0,
    lastMoveTs: 0,
  };
  let pointerMoveCount = 0; // proves hover events arrive without clicking
  // Max pointer-driven plane orientation. Per-layer *Response scales these, so
  // outer rings clearly overshoot the base (visible ±10–22° per ring).
  const MAX_YAW = (18 * Math.PI) / 180; // ±18°
  const MAX_PITCH = (13 * Math.PI) / 180; // ±13°
  const MAX_ROLL = (5 * Math.PI) / 180; // ±5°
  // Damping rates (per second): active follow ~250–450ms, slower return.
  const DAMP_ACTIVE = 6.0;
  const DAMP_RETURN = 3.0;
  const DAMP_PRESENCE = 4.0;
  const GEO_BASE_PITCH = 0.5;
  // AUTONOMOUS plane-orientation oscillation (no pointer). Each ring wobbles its
  // pitch/yaw through its own range at its own slow rate + phase, so the orbital
  // planes continuously move in different orientations on their own. Amps are in
  // radians; speeds are radians/sec inside the sine (period ≈ 2π/speed seconds).
  const ORIENT_OSC = {
    disk: { pA: 0.16, pS: 0.13, pP: 0.0, yA: 0.34, yS: 0.11, yP: 0.0 },
    ring: { pA: 0.3, pS: 0.09, pP: 1.1, yA: 0.46, yS: 0.15, yP: 2.0 },
    band: { pA: 0.28, pS: 0.17, pP: 2.3, yA: 0.5, yS: 0.12, yP: 0.7 },
    constellation: { pA: 0.36, pS: 0.07, pP: 3.0, yA: 0.56, yS: 0.09, yP: 4.2 },
  };
  // Emblem client-space center + interaction radius (cached on resize).
  const emblemClient = { cx: 0, cyDoc: 0, rInteract: 1 };
  // Cache the hero's *document* geometry; recompute only on resize. The current
  // viewport-top is derived from scrollY each move, so no getBoundingClientRect
  // runs inside the pointer handler or the animation loop.
  let heroBox = { top: 0, left: 0, width: 1, height: 1 };
  let scrollProgress = 0;
  function cacheHeroBox() {
    const r = heroSection.getBoundingClientRect();
    heroBox = {
      top: r.top + scrollY,
      left: r.left,
      width: r.width || 1,
      height: r.height || 1,
    };
  }

  // ---- Background starfield: three depth groups --------------------------
  const bg = { w: 0, h: 0, cx: 0, cy: 0, dpr: 1, stars: [], meteors: [] };
  // parallax (px) is capped in the 3–10px band the spec asks for; far drifts
  // slowest and twinkles least, near strongest — nothing pulses in unison.
  const STAR_GROUPS = [
    {
      key: "far",
      parallax: 3,
      sizeMul: 0.7,
      alphaMul: 0.7,
      twMul: 0.65,
      share: 0.5,
    },
    {
      key: "mid",
      parallax: 6,
      sizeMul: 1.0,
      alphaMul: 0.9,
      twMul: 1.0,
      share: 0.32,
    },
    {
      key: "near",
      parallax: 10,
      sizeMul: 1.35,
      alphaMul: 1.0,
      twMul: 1.35,
      share: 0.18,
    },
  ];
  function pickStarGroup() {
    const r = Math.random();
    let acc = 0;
    for (let i = 0; i < STAR_GROUPS.length; i++) {
      acc += STAR_GROUPS[i].share;
      if (r <= acc) return i;
    }
    return STAR_GROUPS.length - 1;
  }
  // Star tint follows the active theme: warm/blue sparks on the dark cosmos,
  // dark indigo/violet motes on the light parchment (a re-tinted "star system").
  const isLightTheme = () =>
    document.documentElement.getAttribute("data-theme") === "light";
  function starHue(dist) {
    if (isLightTheme())
      return dist < 0.15
        ? "150,110,40"
        : dist < 0.4
          ? "70,84,150"
          : Math.random() < 0.7
            ? "60,80,150"
            : "108,80,158";
    return dist < 0.15
      ? "255,235,200"
      : dist < 0.4
        ? "160,200,255"
        : Math.random() < 0.7
          ? "143,210,255"
          : "190,170,255";
  }
  function initializeStarGroups() {
    const base = quality === "high" ? 1250 : quality === "medium" ? 780 : 430;
    const count = reduceMotion ? 180 : base;
    const arms = 5,
      maxR = Math.max(bg.w, bg.h) * 0.55;
    bg.stars.length = 0;
    for (let i = 0; i < count; i++) {
      const gi = pickStarGroup();
      const grp = STAR_GROUPS[gi];
      const arm = Math.floor(Math.random() * arms);
      const tt = Math.random() * Math.PI * 6;
      const angle =
        tt * 0.55 + arm * ((Math.PI * 2) / arms) + (Math.random() - 0.5) * 1.2;
      const radius = Math.pow(tt / 7, 1.1) * maxR;
      const dist = radius / maxR;
      bg.stars.push({
        radius,
        angle,
        z: 0.35 + Math.random(),
        spin:
          (Math.random() * 0.00012 + 0.00002) * (Math.random() < 0.5 ? -1 : 1),
        size: (Math.random() * 1.3 + 0.2) * (1 - dist * 0.3) * grp.sizeMul,
        baseOpacity:
          (Math.random() * 0.6 + 0.14) * (1 - dist * 0.2) * grp.alphaMul,
        twPhase: Math.random() * 6.28,
        twSpeed: (0.0009 + Math.random() * 0.0008) * grp.twMul,
        parallax: grp.parallax,
        hue: starHue(dist),
      });
    }
  }

  // Re-tint and redraw the starfield when the theme changes.
  addEventListener("themechange", () => {
    initializeStarGroups();
    drawStarField(performance.now(), false, 0);
  });

  // ---- Orbital emblem: config-driven 3D layers ---------------------------
  // Each ring is a real circle rendered in 3D. Its RESTING plane =
  // basePitch (about X) + baseYaw (about Y) + baseRoll (in-screen) — spread far
  // apart so the shells occupy clearly different planes, NOT concentric. The
  // POINTER rotates the plane, not the phase: yaw/pitch/rollResponse scale how
  // this ring leans as the cursor moves (signed → planes lean independently).
  // speed/dir drive slow self-spin (自转); precess slowly drifts the roll.
  // parallax = tiny per-layer translation; depthScale = subtle near/far zoom.
  //   self-spin directions alternate: disk CW, ring CCW, band CW, const. CCW.
  const LAYER_CONFIG = [
    {
      role: "disk", // main galaxy disk — dense, compact, nearly edge-on
      radius: 0.175,
      basePitch: 1.15, // ~66° resting tilt about X
      baseYaw: 0.1,
      baseRoll: -0.1,
      yawResponse: 0.55, // pointer → plane orientation (signed, per-layer)
      pitchResponse: 0.45,
      rollResponse: -0.2,
      count: 20, // a few big planets on the track
      speed: 0.1265, // self-spin (fastest, inner disk) — +15%
      dir: 1, // CW
      precess: 0.0015,
      opacity: 0.98,
      pointSize: 2.2,
      parallax: 2.5, // tiny translation — orientation is the primary effect
      depthScale: 0.012,
      twinkle: 0.55,
      clusters: 3,
      clusterFrac: 0.12, // spread evenly around the ring, not clumped
      rJitter: 0.04,
      colorInner: "214,224,255",
      colorOuter: "196,170,255",
      colorInnerLight: "58,70,168",
      colorOuterLight: "132,74,182",
    },
    {
      role: "ring", // counter-rotating shell — different plane, opens more
      radius: 0.27,
      basePitch: 0.8, // ~46°
      baseYaw: -0.55,
      baseRoll: 0.82,
      yawResponse: -0.8,
      pitchResponse: 0.72,
      rollResponse: 0.38,
      count: 15, // a few big planets
      speed: 0.086, // counter-rotating — +15%
      dir: -1, // CCW
      precess: -0.0025,
      opacity: 0.92,
      pointSize: 2.4,
      parallax: 3.5,
      depthScale: 0.016,
      twinkle: 0.6,
      clusters: 3,
      clusterFrac: 0.12,
      rJitter: 0.05,
      colorInner: "170,208,255",
      colorOuter: "150,170,255",
      colorInnerLight: "44,104,150",
      colorOuterLight: "78,72,168",
    },
    {
      role: "band", // ASTEROID BELT — many small bodies, thick + clumpy
      radius: 0.375,
      basePitch: 1.02, // ~58°
      baseYaw: 0.45,
      baseRoll: -0.52,
      yawResponse: 1.05,
      pitchResponse: -0.9,
      rollResponse: -0.52,
      count: 150, // dense belt
      speed: 0.06, // +15%
      dir: 1, // CW
      precess: 0.002,
      opacity: 0.8,
      pointSize: 0.62, // tiny asteroids
      parallax: 4.5,
      depthScale: 0.022,
      twinkle: 0.7,
      clusters: 5,
      clusterFrac: 0.5, // clumps = belt density variation
      rJitter: 0.16, // wider radial spread = belt thickness
      colorInner: "186,212,255",
      colorOuter: "188,152,255",
      colorInnerLight: "70,82,168",
      colorOuterLight: "150,80,172",
    },
    {
      role: "constellation", // bright outer star-chart shell — leans the most
      radius: 0.45,
      basePitch: 0.66, // ~38°, roundest
      baseYaw: -0.32,
      baseRoll: 0.34,
      yawResponse: -1.25,
      pitchResponse: 1.1,
      rollResponse: 0.65,
      count: 16, // a few big bright outer planets
      speed: 0.039, // slowest (outer ring) — +15%
      dir: -1, // CCW
      precess: -0.003,
      opacity: 1.0,
      pointSize: 2.7,
      parallax: 6,
      depthScale: 0.028,
      twinkle: 0.8,
      clusters: 3,
      clusterFrac: 0.12,
      rJitter: 0.05,
      colorInner: "198,220,255",
      colorOuter: "232,201,121",
      colorInnerLight: "56,92,162",
      colorOuterLight: "176,120,32",
    },
  ];

  // Tiny translation for the non-particle layers (plane orientation, not
  // sliding, is the primary effect now). Geometry keeps a small opposite drift.
  const CORE_PARALLAX = 1.5;
  const GEO_PARALLAX = -4;
  const DUST_PARALLAX = 6;
  const PARALLAX_Y = 0.6;

  const em = { size: 0, dpr: 1, cx: 0, cy: 0 };
  let geoAngle = 0,
    haloAngle = 0;
  const coreSparks = [];
  const dust = [];

  function initializeOrbitalLayers() {
    for (const layer of LAYER_CONFIG) {
      // Preserve the autonomous phase across rebuilds so motion never snaps.
      layer.angle = layer.angle || 0;
      const n = Math.max(6, Math.round(layer.count * Q.star));
      // A handful of random cluster centers create density pockets + sparse
      // zones so the distribution reads as irregular, not mathematically even.
      const nc = layer.clusters || 4;
      const clusterAngles = [];
      for (let c = 0; c < nc; c++)
        clusterAngles.push(Math.random() * Math.PI * 2);
      const clusterFrac = layer.clusterFrac ?? 0.4;
      const rJitter = layer.rJitter ?? 0.06;
      const particles = [];
      for (let i = 0; i < n; i++) {
        // Bias ~clusterFrac of points toward a cluster center (tight gaussian),
        // the rest are spread uniformly → clumps, gaps and brighter pockets.
        let a;
        const inCluster = Math.random() < clusterFrac;
        if (inCluster) {
          const cc = clusterAngles[(Math.random() * nc) | 0];
          const g = (Math.random() + Math.random() + Math.random() - 1.5) * 0.5; // ~gaussian
          a = cc + g * 0.6;
        } else {
          a = Math.random() * Math.PI * 2;
        }
        const outer = Math.random() < 0.4;
        const bright = Math.random() < 0.14; // brighter "planet" pockets
        particles.push({
          a,
          rJit: 1 + (Math.random() - 0.5) * rJitter,
          size:
            layer.pointSize *
            (0.72 + Math.random() * 0.7) *
            (bright ? 1.5 : 1) *
            (layer.role === "band" && Math.random() < 0.12 ? 1.7 : 1),
          alpha: (0.55 + Math.random() * 0.45) * (bright ? 1.35 : 1),
          tw: Math.random() * 6.28,
          color: outer ? layer.colorOuter : layer.colorInner,
          colorLight: outer ? layer.colorOuterLight : layer.colorInnerLight,
          trail: layer.role === "band" && Math.random() < 0.12,
        });
      }
      layer.particles = particles;
    }
  }

  function initializeCoreParticles() {
    coreSparks.length = 0;
    const n = reduceMotion ? 0 : Q.sparks;
    for (let i = 0; i < n; i++) {
      coreSparks.push({
        a: Math.random() * Math.PI * 2,
        r: Math.random(),
        speed: 0.35 + Math.random() * 0.5,
        life: Math.random(),
        size: 0.6 + Math.random() * 0.8,
      });
    }
  }

  function initializeForegroundDust() {
    dust.length = 0;
    const n = reduceMotion ? 0 : Q.dust;
    for (let i = 0; i < n; i++) {
      dust.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.012,
        vy: (Math.random() - 0.5) * 0.012,
        size:
          Math.random() < 0.12
            ? 1.8 + Math.random() * 1.6
            : 0.5 + Math.random() * 0.9,
        alpha: 0.08 + Math.random() * 0.16,
      });
    }
  }

  // ---- Resize handling ----------------------------------------------------
  function resizeCosmosCanvas() {
    bg.dpr = Math.min(devicePixelRatio || 1, 1.5);
    bg.w = innerWidth;
    bg.h = innerHeight;
    bg.cx = bg.w * 0.68;
    bg.cy = bg.h * 0.42;
    cosmos.width = Math.round(bg.w * bg.dpr);
    cosmos.height = Math.round(bg.h * bg.dpr);
    cosmos.style.width = `${bg.w}px`;
    cosmos.style.height = `${bg.h}px`;
    bgCtx.setTransform(bg.dpr, 0, 0, bg.dpr, 0, 0);
  }
  function resizeEmblemCanvas() {
    const rect = galaxyStage.getBoundingClientRect();
    em.size = Math.round(rect.width);
    if (em.size < 10) return;
    em.dpr = Math.min(devicePixelRatio || 1, 2);
    em.cx = em.size / 2;
    em.cy = em.size / 2;
    galaxyCanvas.width = Math.round(em.size * em.dpr);
    galaxyCanvas.height = Math.round(em.size * em.dpr);
    emCtx.setTransform(em.dpr, 0, 0, em.dpr, 0, 0);
    refreshEmblemBounds(rect);
  }
  // Cache the emblem's client-space center + interaction radius so the pointer
  // direction is measured against the VISIBLE system, not the whole page.
  // cyDoc is document-space (scroll-independent); client-Y = cyDoc − scrollY.
  function refreshEmblemBounds(rect) {
    const r = rect || galaxyStage.getBoundingClientRect();
    if (r.width < 10) return;
    emblemClient.cx = r.left + r.width / 2;
    emblemClient.cyDoc = r.top + scrollY + r.height / 2;
    emblemClient.rInteract = Math.max(r.width, r.height) * 0.65;
  }

  // Full (re)build — used on load and whenever the quality tier changes.
  function rebuild() {
    quality = detectQualityLevel();
    Q = QUALITY[quality];
    resizeCosmosCanvas();
    resizeEmblemCanvas();
    initializeStarGroups();
    initializeOrbitalLayers();
    initializeCoreParticles();
    initializeForegroundDust();
    cacheHeroBox();
  }

  // ---- Drawing: background ------------------------------------------------
  function drawNebulaHaze() {
    const haze = bgCtx.createRadialGradient(
      bg.cx,
      bg.cy,
      0,
      bg.cx,
      bg.cy,
      Math.min(bg.w, bg.h) * 0.6,
    );
    haze.addColorStop(0, "rgba(255,224,170,0.05)");
    haze.addColorStop(0.14, "rgba(150,140,255,0.05)");
    haze.addColorStop(0.4, "rgba(96,80,210,0.035)");
    haze.addColorStop(1, "rgba(0,0,0,0)");
    bgCtx.fillStyle = haze;
    bgCtx.fillRect(0, 0, bg.w, bg.h);
  }

  function drawStarField(t, running, dtScale) {
    bgCtx.clearRect(0, 0, bg.w, bg.h);
    drawNebulaHaze();
    const px = pointer.x,
      py = pointer.y;
    for (const s of bg.stars) {
      if (running) s.angle += s.spin * dtScale;
      const depth = 0.35 + s.z;
      const x =
        bg.cx + (Math.cos(s.angle) * s.radius) / depth + px * s.parallax;
      const y =
        bg.cy +
        (Math.sin(s.angle) * s.radius * 0.45) / depth +
        py * s.parallax * 0.7;
      if (x < -30 || x > bg.w + 30 || y < -30 || y > bg.h + 30) continue;
      const pulse = running
        ? 0.7 + Math.sin(t * s.twSpeed + s.twPhase) * 0.3
        : 1;
      const size = Math.max(0.25, s.size * (1.6 - s.z * 0.55) * pulse);
      bgCtx.beginPath();
      bgCtx.fillStyle = `rgba(${s.hue},${s.baseOpacity * pulse})`;
      bgCtx.arc(x, y, size, 0, Math.PI * 2);
      bgCtx.fill();
    }
    // Rare, faint meteor (high/medium only).
    if (
      running &&
      Q.dust > 0 &&
      bg.meteors.length < 1 &&
      Math.random() < 0.004
    ) {
      bg.meteors.push({
        x: Math.random() * bg.w * 0.7,
        y: Math.random() * bg.h * 0.3,
        vx: 7 + Math.random() * 4,
        vy: 2.6 + Math.random() * 2.4,
        life: 1,
      });
    }
    for (let i = bg.meteors.length - 1; i >= 0; i--) {
      const m = bg.meteors[i];
      m.x += m.vx * dtScale;
      m.y += m.vy * dtScale;
      m.life -= 0.016 * dtScale;
      const grad = bgCtx.createLinearGradient(m.x - 90, m.y - 45, m.x, m.y);
      const mRGB = isLightTheme() ? "96,96,150" : "180,200,255";
      grad.addColorStop(0, `rgba(${mRGB},0)`);
      grad.addColorStop(1, `rgba(${mRGB},${Math.max(0, m.life) * 0.7})`);
      bgCtx.strokeStyle = grad;
      bgCtx.lineWidth = 1.1;
      bgCtx.beginPath();
      bgCtx.moveTo(m.x - 90, m.y - 45);
      bgCtx.lineTo(m.x, m.y);
      bgCtx.stroke();
      if (m.life <= 0 || m.x > bg.w + 100) bg.meteors.splice(i, 1);
    }
  }

  // ---- Drawing: emblem ----------------------------------------------------
  // Emblem colors + blend mode by theme. On the dark cosmos the emblem is
  // built from pale sparks blended additively ("lighter"); on the light
  // parchment that is invisible, so light mode uses darker jewel tones drawn
  // with normal ("source-over") compositing.
  function embPalette() {
    const light = isLightTheme();
    return {
      light,
      blend: light ? "source-over" : "lighter",
      ring: light ? "96,84,170" : "158,200,255",
      ringSoft: light ? "108,92,176" : "150,178,240",
      node: light ? "88,76,162" : "180,208,255",
      gold: light ? "170,118,28" : "232,201,121",
      goldNode: light ? "182,130,42" : "236,206,132",
      constell: light ? "104,90,172" : "202,222,255",
      dust: light ? "120,108,178" : "210,224,255",
      spark: light ? "128,96,196" : "255,238,205",
    };
  }
  function drawCelestialGeometry(t) {
    const P = embPalette();
    // A muted Bagua / armillary compass rendered as a REAL 3D plane so it tilts
    // with the pointer like the orbital rings (its own signed responses). Thin
    // rings, eight radial divisions, minor ticks, nodes and measurement arcs.
    const g = em.size;
    const outer = g * 0.47,
      inner = g * 0.3;
    const pa = pointer.a;
    const emph = 1 + 0.45 * pa;
    // Geometry plane orientation — autonomous slow wobble + spin (no pointer).
    const got = t * 0.001;
    const gp = GEO_BASE_PITCH + 0.12 * Math.sin(got * 0.08 + 0.5);
    const gy = 0.18 * Math.sin(got * 0.06 + 1.5);
    const grl = geoAngle;
    const cgp = Math.cos(gp),
      sgp = Math.sin(gp);
    const cgy = Math.cos(gy),
      sgy = Math.sin(gy);
    const cgr = Math.cos(grl),
      sgr = Math.sin(grl);
    const ox = em.cx + pointer.x * GEO_PARALLAX * Q.parallax;
    const oy = em.cy + pointer.y * GEO_PARALLAX * PARALLAX_Y * Q.parallax;
    // Project a plane-angle/radius onto the tilted 3D geometry plane.
    const gproj = (phi, r) => {
      const x0 = Math.cos(phi) * r,
        y0 = Math.sin(phi) * r;
      const y1 = y0 * cgp,
        z1 = y0 * sgp;
      const x2 = x0 * cgy + z1 * sgy,
        z2 = -x0 * sgy + z1 * cgy;
      const sx = x2 * cgr - y1 * sgr,
        sy = x2 * sgr + y1 * cgr;
      const persp = 1 + (z2 / g) * 0.18;
      return [ox + sx * persp, oy + sy * persp];
    };
    const pang = Math.atan2(pointer.y, pointer.x);
    const pmag = Math.min(1, Math.hypot(pointer.x, pointer.y));
    const quadAt = (px, py) =>
      1 +
      pa *
        pmag *
        0.9 *
        Math.max(0, Math.cos(Math.atan2(py - oy, px - ox) - pang)) ** 2;
    const strokeRing = (r, style, lw) => {
      emCtx.lineWidth = lw;
      emCtx.strokeStyle = style;
      emCtx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const [px, py] = gproj((i / 64) * Math.PI * 2, r);
        i ? emCtx.lineTo(px, py) : emCtx.moveTo(px, py);
      }
      emCtx.stroke();
    };
    emCtx.save();
    strokeRing(outer, `rgba(${P.ring},${0.26 * emph})`, 1.3);
    strokeRing(inner, `rgba(${P.ringSoft},${0.2 * emph})`, 1.2);
    // Eight principal directions + nodes (even = pale-gold, else purple-blue).
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const [ix, iy] = gproj(a, inner);
      const [oxp, oyp] = gproj(a, outer);
      const gold = i % 2 === 0;
      const q = quadAt(oxp, oyp);
      emCtx.lineWidth = gold ? 1.35 : 1.2;
      emCtx.strokeStyle = gold
        ? `rgba(${P.gold},${clamp(0.2 * emph * q, 0, 0.5)})`
        : `rgba(${P.ring},${clamp(0.17 * emph * q, 0, 0.5)})`;
      emCtx.beginPath();
      emCtx.moveTo(ix, iy);
      emCtx.lineTo(oxp, oyp);
      emCtx.stroke();
      emCtx.fillStyle = gold
        ? `rgba(${P.goldNode},${clamp(0.34 * emph * q, 0, 0.6)})`
        : `rgba(${P.node},${clamp(0.28 * emph * q, 0, 0.6)})`;
      emCtx.beginPath();
      emCtx.moveTo(oxp, oyp - 3.0);
      emCtx.lineTo(oxp + 3.0, oyp);
      emCtx.lineTo(oxp, oyp + 3.0);
      emCtx.lineTo(oxp - 3.0, oyp);
      emCtx.closePath();
      emCtx.fill();
    }
    // 48 minor compass ticks just inside the outer ring.
    emCtx.lineWidth = 1.0;
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const [x1, y1] = gproj(a, outer);
      const [x2, y2] = gproj(a, outer - g * 0.022);
      emCtx.strokeStyle = `rgba(${P.ring},${clamp(0.14 * emph * quadAt(x1, y1), 0, 0.4)})`;
      emCtx.beginPath();
      emCtx.moveTo(x1, y1);
      emCtx.lineTo(x2, y2);
      emCtx.stroke();
    }
    // Two short segmented measurement arcs (projected polylines).
    emCtx.strokeStyle = `rgba(${P.gold},${0.19 * emph})`;
    emCtx.lineWidth = 1.2;
    for (const [a0, a1] of [
      [-0.5, 0.35],
      [Math.PI - 0.35, Math.PI + 0.5],
    ]) {
      emCtx.beginPath();
      const steps = 14;
      for (let i = 0; i <= steps; i++) {
        const [px, py] = gproj(a0 + ((a1 - a0) * i) / steps, g * 0.385);
        i ? emCtx.lineTo(px, py) : emCtx.moveTo(px, py);
      }
      emCtx.stroke();
    }
    emCtx.restore();
  }

  function drawEnergyCore(t, running) {
    const P = embPalette();
    const g = em.size;
    const pulse = running ? 1 + Math.sin(t * 0.0009) * 0.05 : 1;
    const depth = 1 + pointer.y * 0.006; // gentlest near/far of all layers
    const cr = g * 0.15 * pulse * depth;
    // The core reacts least to the cursor.
    const ox = em.cx + pointer.x * CORE_PARALLAX * Q.parallax,
      oy = em.cy + pointer.y * CORE_PARALLAX * PARALLAX_Y * Q.parallax;
    // Soft, edge-free glow: warm-white core → pale gold → purple halo.
    const core = emCtx.createRadialGradient(ox, oy, 0, ox, oy, cr);
    if (P.light) {
      core.addColorStop(0, "rgba(255,238,200,0.95)");
      core.addColorStop(0.1, "rgba(250,202,116,0.8)");
      core.addColorStop(0.24, "rgba(234,148,56,0.42)");
      core.addColorStop(0.48, "rgba(120,80,192,0.22)");
      core.addColorStop(0.74, "rgba(82,52,150,0.09)");
      core.addColorStop(1, "rgba(0,0,0,0)");
    } else {
      core.addColorStop(0, "rgba(255,252,244,0.95)");
      core.addColorStop(0.1, "rgba(255,236,196,0.72)");
      core.addColorStop(0.24, "rgba(255,204,140,0.34)");
      core.addColorStop(0.48, "rgba(150,120,240,0.16)");
      core.addColorStop(0.74, "rgba(70,50,140,0.05)");
      core.addColorStop(1, "rgba(0,0,0,0)");
    }
    emCtx.fillStyle = core;
    emCtx.beginPath();
    emCtx.arc(ox, oy, cr, 0, Math.PI * 2);
    emCtx.fill();
    // Structural halo ring — a thin luminous shell that gives the core body.
    emCtx.globalCompositeOperation = P.blend;
    const ring = emCtx.createRadialGradient(
      ox,
      oy,
      cr * 0.5,
      ox,
      oy,
      cr * 0.92,
    );
    if (P.light) {
      ring.addColorStop(0, "rgba(228,168,88,0)");
      ring.addColorStop(0.78, "rgba(220,150,66,0.16)");
      ring.addColorStop(0.92, `rgba(140,104,206,${0.18 + 0.06 * pointer.a})`);
      ring.addColorStop(1, "rgba(120,90,200,0)");
    } else {
      ring.addColorStop(0, "rgba(255,214,150,0)");
      ring.addColorStop(0.78, "rgba(255,206,140,0.1)");
      ring.addColorStop(0.92, `rgba(200,170,255,${0.12 + 0.05 * pointer.a})`);
      ring.addColorStop(1, "rgba(150,120,240,0)");
    }
    emCtx.fillStyle = ring;
    emCtx.beginPath();
    emCtx.arc(ox, oy, cr * 0.92, 0, Math.PI * 2);
    emCtx.fill();
    // Rotating inner sheen — a brighter, clearly visible highlight that orbits
    // the core and, when the pointer is active, leans toward it and intensifies.
    const hx = ox + Math.cos(haloAngle) * cr * 0.3 + pointer.x * 8 * pointer.a;
    const hy = oy + Math.sin(haloAngle) * cr * 0.3 + pointer.y * 7 * pointer.a;
    const sheen = P.light ? "252,212,150" : "255,246,214";
    const hl = emCtx.createRadialGradient(hx, hy, 0, hx, hy, cr * 0.72);
    hl.addColorStop(0, `rgba(${sheen},${0.18 + 0.1 * pointer.a})`);
    hl.addColorStop(1, `rgba(${sheen},0)`);
    emCtx.fillStyle = hl;
    emCtx.beginPath();
    emCtx.arc(hx, hy, cr * 0.72, 0, Math.PI * 2);
    emCtx.fill();
    emCtx.globalCompositeOperation = "source-over";
    // Tiny outward sparks that fade and respawn.
    if (running && coreSparks.length) {
      emCtx.globalCompositeOperation = P.blend;
      for (const sp of coreSparks) {
        const rr = cr * (0.5 + sp.r * 1.4);
        const x = ox + Math.cos(sp.a) * rr;
        const y = oy + Math.sin(sp.a) * rr * 0.7;
        emCtx.fillStyle = `rgba(${P.spark},${Math.max(0, sp.life) * 0.5})`;
        emCtx.beginPath();
        emCtx.arc(x, y, sp.size, 0, Math.PI * 2);
        emCtx.fill();
      }
      emCtx.globalCompositeOperation = "source-over";
    }
  }

  function updateCoreParticles(dt) {
    for (const sp of coreSparks) {
      sp.r += sp.speed * dt;
      sp.life -= dt * 0.6;
      if (sp.life <= 0 || sp.r > 1.6) {
        sp.a = Math.random() * Math.PI * 2;
        sp.r = 0;
        sp.life = 0.7 + Math.random() * 0.4;
        sp.speed = 0.35 + Math.random() * 0.5;
      }
    }
  }

  // One routine draws every particle ring as a TRUE 3D circle. Each ring keeps
  // its own slow self-spin (自转, layer.angle) and sits on its own plane. The
  // PRIMARY interaction is plane ORIENTATION: the eased pointer pitch/yaw/roll
  // rotates the whole ring plane (per-layer signed response) before projection.
  // The pointer never touches particle phase — clusters keep their orbital slot
  // while the ring's shape/orientation changes with the cursor.
  function drawOrbitalLayer(layer, t, running) {
    const P = embPalette();
    const orbitCol = P.light ? layer.colorInnerLight : layer.colorInner;
    const zoom = 1 + pointer.y * layer.depthScale; // gentle overall near/far
    const R = layer.radius * em.size * zoom;
    const par = Q.parallax;
    const activeBoost = 1 + (0.1 + layer.parallax * 0.004) * pointer.a;
    // AUTONOMOUS plane orientation — pitch/yaw wobble on their own (no pointer),
    // each ring at its own rate + phase; roll drifts via precession (in loop).
    const ot = t * 0.001; // seconds
    const osc = ORIENT_OSC[layer.role] || ORIENT_OSC.disk;
    const ax = layer.basePitch + osc.pA * Math.sin(ot * osc.pS + osc.pP); // pitch
    const ay = layer.baseYaw + osc.yA * Math.sin(ot * osc.yS + osc.yP); // yaw
    const rollA = layer.baseRoll; // continuous precession applied in the loop
    if (DEBUG) layer._pyr = [ax, ay, rollA];
    const cax = Math.cos(ax),
      sax = Math.sin(ax);
    const cay = Math.cos(ay),
      say = Math.sin(ay);
    const cr = Math.cos(rollA),
      sr = Math.sin(rollA);
    const ox = em.cx + pointer.x * layer.parallax * par;
    const oy = em.cy + pointer.y * layer.parallax * PARALLAX_Y * par;
    const pang = Math.atan2(pointer.y, pointer.x);
    const pmag = Math.min(1, Math.hypot(pointer.x, pointer.y));
    const quadK = pointer.a * pmag * 0.6;
    // Project a ring-plane angle to screen space: spin → Rx → Ry → roll.
    // Returns [screenX, screenY, normalizedZ, localSX, localSY].
    const project = (phi, rj) => {
      const x0 = Math.cos(phi) * R * rj;
      const y0 = Math.sin(phi) * R * rj;
      // z0 = 0; Rx about X
      const y1 = y0 * cax;
      const z1 = y0 * sax;
      // Ry about Y
      const x2 = x0 * cay + z1 * say;
      const z2 = -x0 * say + z1 * cay;
      // roll in the screen plane
      const sx = x2 * cr - y1 * sr;
      const sy = x2 * sr + y1 * cr;
      const nz = z2 / R; // -1 (far) .. +1 (near)
      const persp = 1 + nz * 0.16; // mild perspective foreshortening
      return [ox + sx * persp, oy + sy * persp, nz, sx, sy];
    };
    emCtx.save();
    emCtx.globalCompositeOperation = P.blend;
    // Orbit track — the ring PATH drawn as a line so the orbit is clearly legible
    // and its tilt is obvious. Near half brighter than the far half for depth.
    emCtx.lineWidth = 1.2;
    for (let i = 0; i < 96; i++) {
      const [ax0, ay0, nz0] = project((i / 96) * Math.PI * 2, 1);
      const [ax1, ay1] = project(((i + 1) / 96) * Math.PI * 2, 1);
      emCtx.strokeStyle = `rgba(${orbitCol},${(0.14 + (nz0 * 0.5 + 0.5) * 0.16) * layer.opacity})`;
      emCtx.beginPath();
      emCtx.moveTo(ax0, ay0);
      emCtx.lineTo(ax1, ay1);
      emCtx.stroke();
    }
    const links = layer.role === "constellation" && Q.constellation ? [] : null;
    let idx = 0;
    for (const p of layer.particles) {
      // phase = base + slow autonomous self-spin ONLY (no pointer contribution)
      const ang = p.a + layer.angle;
      const [px, py, nz, sx, sy] = project(ang, p.rJit);
      if (DEBUG && idx++ === 0) {
        layer.refXY = [px, py]; // reference particle (plane-orientation proof)
        layer.refPhase = ang;
      }
      const depthA = 0.58 + (nz * 0.5 + 0.5) * 0.72; // far side dimmer (brighter floor)
      const depthS = 0.72 + (nz * 0.5 + 0.5) * 0.72; // far side smaller
      const tw = running
        ? 0.65 + Math.sin(t * 0.0018 + p.tw) * 0.35 * layer.twinkle
        : 0.85;
      // Brighten the quadrant the cursor points at (screen-space direction).
      const quad = quadK
        ? 1 + quadK * Math.max(0, Math.cos(Math.atan2(sy, sx) - pang))
        : 1;
      const alpha = clamp(
        p.alpha * layer.opacity * tw * activeBoost * depthA * quad,
        0,
        1,
      );
      const pc = P.light ? p.colorLight : p.color;
      if (p.trail) {
        const [tx, ty] = project(ang - 0.16 * layer.dir, p.rJit);
        const grad = emCtx.createLinearGradient(tx, ty, px, py);
        grad.addColorStop(0, `rgba(${pc},0)`);
        grad.addColorStop(1, `rgba(${pc},${alpha * 0.5})`);
        emCtx.strokeStyle = grad;
        emCtx.lineWidth = p.size * 0.9 * depthS;
        emCtx.beginPath();
        emCtx.moveTo(tx, ty);
        emCtx.lineTo(px, py);
        emCtx.stroke();
      }
      emCtx.fillStyle = `rgba(${pc},${alpha})`;
      emCtx.beginPath();
      emCtx.arc(px, py, Math.max(0.3, p.size * depthS), 0, Math.PI * 2);
      emCtx.fill();
      if (links) links.push(px, py);
    }
    // Constellation links: a few short, low-opacity connections between nearby
    // bright points — an astronomical chart, not a neural network. Capped.
    if (links) {
      const maxLinks = 16,
        threshold = em.size * 0.11;
      let drawn = 0;
      emCtx.lineWidth = 0.8;
      for (let i = 0; i < links.length && drawn < maxLinks; i += 2) {
        for (let j = i + 2; j < links.length && drawn < maxLinks; j += 2) {
          const dx = links[i] - links[j],
            dy = links[i + 1] - links[j + 1];
          const d = Math.hypot(dx, dy);
          if (d < threshold) {
            emCtx.strokeStyle = `rgba(${P.constell},${0.22 * (1 - d / threshold)})`;
            emCtx.beginPath();
            emCtx.moveTo(links[i], links[i + 1]);
            emCtx.lineTo(links[j], links[j + 1]);
            emCtx.stroke();
            drawn++;
          }
        }
      }
    }
    emCtx.globalCompositeOperation = "source-over";
    emCtx.restore();
  }

  function drawForegroundDust(running) {
    if (!dust.length) return;
    const P = embPalette();
    emCtx.save();
    emCtx.globalCompositeOperation = P.blend;
    const par = Q.parallax;
    const ds = 1 + pointer.y * 0.045; // nearest layer → strongest depth zoom
    for (const d of dust) {
      const x =
        em.cx + (d.x * em.size - em.cx) * ds + pointer.x * DUST_PARALLAX * par;
      const y =
        em.cy +
        (d.y * em.size - em.cy) * ds +
        pointer.y * DUST_PARALLAX * PARALLAX_Y * par;
      emCtx.fillStyle = `rgba(${P.dust},${d.alpha})`;
      emCtx.beginPath();
      emCtx.arc(x, y, d.size, 0, Math.PI * 2);
      emCtx.fill();
    }
    emCtx.globalCompositeOperation = "source-over";
    emCtx.restore();
  }

  function updateForegroundDust(dt) {
    for (const d of dust) {
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.x < -0.05) d.x = 1.05;
      else if (d.x > 1.05) d.x = -0.05;
      if (d.y < -0.05) d.y = 1.05;
      else if (d.y > 1.05) d.y = -0.05;
    }
  }

  function drawOrbitalSystem(t, running) {
    if (em.size < 10) return;
    emCtx.clearRect(0, 0, em.size, em.size);
    drawCelestialGeometry(t); // muted chart behind everything
    drawEnergyCore(t, running); // compact breathing core
    for (const layer of LAYER_CONFIG) drawOrbitalLayer(layer, t, running); // disk → ring → band → constellation
    drawForegroundDust(running); // near dust in front
    if (DEBUG) drawDebugMarkers();
  }

  // ---- Debug / calibration (?debugCosmos=1 only) --------------------------
  const roleColor = {
    core: "#ffd86a",
    disk: "#a8c8ff",
    ring: "#7aa8ff",
    band: "#b48cff",
    constellation: "#ffe0a0",
    geometry: "#59c8a0",
    dust: "#ffffff",
  };
  // name → effective per-layer parallax (matches the draw routines exactly).
  function debugLayers() {
    return [
      { name: "geometry", parallax: GEO_PARALLAX },
      { name: "core", parallax: CORE_PARALLAX },
      ...LAYER_CONFIG.map((l) => ({ name: l.role, parallax: l.parallax })),
      { name: "dust", parallax: DUST_PARALLAX },
    ];
  }
  function effectiveOffset(parallax) {
    return {
      dx: pointer.x * parallax * Q.parallax,
      dy: pointer.y * parallax * PARALLAX_Y * Q.parallax,
    };
  }
  function drawDebugMarkers() {
    emCtx.save();
    emCtx.globalCompositeOperation = "source-over";
    emCtx.font = "9px monospace";
    for (const L of debugLayers()) {
      const { dx, dy } = effectiveOffset(L.parallax);
      const x = em.cx + dx,
        y = em.cy + dy;
      emCtx.strokeStyle = roleColor[L.name] || "#fff";
      emCtx.fillStyle = roleColor[L.name] || "#fff";
      emCtx.lineWidth = 1;
      emCtx.beginPath();
      emCtx.arc(x, y, 7, 0, Math.PI * 2);
      emCtx.stroke();
      emCtx.beginPath();
      emCtx.arc(x, y, 2, 0, Math.PI * 2);
      emCtx.fill();
      emCtx.fillText(L.name.slice(0, 5), x + 9, y + 3);
    }
    // Reference particle on every orbital ring — a highlighted circle so its
    // full 360° travel around the ring can be verified as the pointer circles.
    for (const layer of LAYER_CONFIG) {
      if (!layer.refXY) continue;
      const [rx, ry] = layer.refXY;
      emCtx.strokeStyle = roleColor[layer.role] || "#fff";
      emCtx.fillStyle = roleColor[layer.role] || "#fff";
      emCtx.lineWidth = 1.5;
      emCtx.beginPath();
      emCtx.arc(rx, ry, 6, 0, Math.PI * 2);
      emCtx.stroke();
      emCtx.beginPath();
      emCtx.arc(rx, ry, 2.5, 0, Math.PI * 2);
      emCtx.fill();
      emCtx.fillText("◆" + layer.role.slice(0, 4), rx + 8, ry - 6);
    }
    emCtx.restore();
  }
  let debugPanel = null;
  function updateDebugPanel() {
    if (!debugPanel) {
      debugPanel = document.createElement("div");
      debugPanel.style.cssText =
        "position:fixed;top:88px;left:12px;z-index:99999;font:11px/1.5 monospace;" +
        "color:#9effc9;background:rgba(0,0,0,.62);padding:10px 12px;border:1px solid rgba(255,255,255,.16);" +
        "white-space:pre;pointer-events:none;max-width:340px;border-radius:4px;";
      document.body.appendChild(debugPanel);
    }
    const deg = (r) => (r * 180) / Math.PI;
    const wrap = (d) => (((d % 360) + 360) % 360).toFixed(1);
    const layers = LAYER_CONFIG.map((l) => {
      const pyr = l._pyr || [l.basePitch, l.baseYaw, l.baseRoll];
      return {
        name: l.role,
        pitchDeg: deg(pyr[0]),
        yawDeg: deg(pyr[1]),
        rollDeg: deg(pyr[2]),
        autonomousDeg: +wrap(deg(l.angle)),
        autonomousSpeed: l.speed * l.dir,
      };
    });
    const lines = [
      `debugCosmos · quality=${quality}  (autonomous · no pointer)`,
      `RAF running: ${rafId != null}   rafId: ${rafId}`,
      `pointer interaction: DISABLED   phase contribution = 0`,
      `— per-layer plane P/Y/R (deg) · autoSpeed · autoPhase —`,
      ...layers.map(
        (o) =>
          `${o.name.padEnd(6)} P${o.pitchDeg.toFixed(0).padStart(4)} Y${o.yawDeg.toFixed(0).padStart(4)} R${o.rollDeg.toFixed(0).padStart(4)}  ${o.autonomousSpeed.toFixed(3)}  ${o.autonomousDeg.toFixed(0).padStart(3)}°`,
      ),
    ];
    debugPanel.textContent = lines.join("\n");
    window.__cosmosDebug = {
      mode: "autonomous",
      pointerInteraction: false,
      rafRunning: rafId != null,
      rafId,
      pointerPhaseContribution: 0,
      emCenterCanvas: { cx: em.cx, cy: em.cy },
      layers,
    };
  }

  // ---- Keyword labels -----------------------------------------------------
  // Each label sits at its own depth: slow float + small cursor parallax, kept
  // well clear of the bright center and the left-side text.
  const labelState = keywordLabels.map((el, i) => ({
    el,
    depth: Number(el.dataset.depth || i),
    phase: i * 1.7,
    ampX: 3 + (i % 2) * 1.5,
    ampY: 2.5 + ((i + 1) % 2) * 1.5,
    par: 5 + Number(el.dataset.depth || i) * 1.3, // ~5–9px, depth-ordered
  }));
  function updateKeywordLabels(t, running) {
    for (const l of labelState) {
      const fx = running ? Math.sin(t * 0.00045 + l.phase) * l.ampX : 0;
      const fy = running ? Math.cos(t * 0.00038 + l.phase) * l.ampY : 0;
      const dx = clamp(fx + pointer.x * l.par, -9, 9);
      const dy = clamp(fy + pointer.y * l.par, -9, 9);
      l.el.style.translate = `${dx.toFixed(2)}px ${dy.toFixed(2)}px`;
    }
  }

  // ---- DOM parallax: nebula + stage tilt ---------------------------------
  function updateDomParallax() {
    // Nebula uses the independent `translate` property so it composes with its
    // CSS keyframe `transform` drift instead of fighting it.
    if (nebulaA)
      nebulaA.style.translate = `${(pointer.x * -10).toFixed(2)}px ${(pointer.y * -8).toFixed(2)}px`;
    if (nebulaB)
      nebulaB.style.translate = `${(pointer.x * 12).toFixed(2)}px ${(pointer.y * 9).toFixed(2)}px`;
    // Orbital tilt (separate X/Y maxima for visible perspective compression)
    // + gentle recession as the hero scrolls away.
    const scale = 1 - scrollProgress * 0.12;
    galaxyStage.style.transform = `rotateX(${(-pointer.y * Q.tiltX).toFixed(2)}deg) rotateY(${(pointer.x * Q.tiltY).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    galaxyStage.style.opacity = clamp(1 - scrollProgress * 0.9, 0, 1).toFixed(
      3,
    );
  }

  // ---- Main loop ----------------------------------------------------------
  let rafId = null,
    lastTime = 0,
    paused = false;
  const animating = !reduceMotion;

  function renderCosmosFrame(t) {
    const dt = Math.min((t - lastTime) / 1000, 0.05);
    lastTime = t;
    const dtScale = clamp(dt * 60, 0, 3);

    // FULLY AUTONOMOUS — no pointer input. Every frame, unconditionally:
    //  1) particles advance their own orbital phase (self-spin, 自转);
    //  2) each ring's plane slowly precesses (roll) — the pitch/yaw wobble is
    //     computed from time at draw. Nothing here reads the mouse.
    geoAngle += dt * 0.02;
    haloAngle += dt * 0.25;
    for (const layer of LAYER_CONFIG) {
      layer.angle += layer.speed * layer.dir * dt; // autonomous phase
      if (layer.precess) layer.baseRoll += layer.precess * dt; // slow precession
    }
    updateCoreParticles(dt);
    updateForegroundDust(dt);

    drawStarField(t, true, dtScale);
    drawOrbitalSystem(t, true);
    updateKeywordLabels(t, true);
    updateDomParallax();
    if (DEBUG) updateDebugPanel();

    rafId = requestAnimationFrame(renderCosmosFrame);
  }

  // Draw exactly one composed frame (reduced-motion / paused states).
  function renderStaticFrame() {
    pointer.x = 0;
    pointer.y = 0;
    drawStarField(performance.now(), false, 0);
    drawOrbitalSystem(performance.now(), false);
    updateKeywordLabels(performance.now(), false);
    updateDomParallax();
    if (DEBUG) updateDebugPanel();
  }

  function pauseCosmos() {
    if (rafId != null) cancelAnimationFrame(rafId);
    rafId = null; // sentinel so ensureCosmosAnimationRunning() can restart it
    paused = true;
  }
  function resumeCosmos() {
    paused = false;
    ensureCosmosAnimationRunning();
  }
  // Restart the single rAF loop if it isn't running (visible + not reduced).
  // Called on boot, visibility resume, AND every pointermove as a safety net so
  // hover can never be left without a running loop to chase the new target.
  function ensureCosmosAnimationRunning() {
    if (rafId == null && animating && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderCosmosFrame);
    }
  }

  // ---- Events -------------------------------------------------------------
  if (animating) {
    galaxyStage.classList.add("pointer-driven"); // drop the CSS transform transition (JS drives it)
    // No pointer interaction — the cosmos is fully autonomous (self-spin +
    // slowly wobbling orbital planes). No pointermove/enter/leave listeners.

    addEventListener(
      "scroll",
      () => {
        scrollProgress = clamp(scrollY / heroBox.height, 0, 1);
      },
      { passive: true },
    );
    addEventListener("orientationchange", refreshEmblemBounds);

    // Rebuild only when the quality tier actually changes; otherwise just resize.
    let resizeTimer = 0;
    addEventListener(
      "resize",
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          const next = detectQualityLevel();
          if (next !== quality) rebuild();
          else {
            resizeCosmosCanvas();
            resizeEmblemCanvas();
            initializeStarGroups();
            cacheHeroBox();
          }
        }, 150);
      },
      { passive: true },
    );

    // The emblem box can change size without a window resize (font load, layout).
    const ro = new ResizeObserver(() => {
      resizeEmblemCanvas();
    });
    ro.observe(galaxyStage);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pauseCosmos();
      else resumeCosmos();
    });
  }

  // ---- Boot ---------------------------------------------------------------
  function boot() {
    rebuild();
    if (animating) resumeCosmos();
    else renderStaticFrame();
  }
  boot();
  addEventListener(
    "load",
    () => {
      rebuild();
      if (!animating) renderStaticFrame();
    },
    { once: true },
  );
}

$("#year").textContent = new Date().getFullYear();

// ---- Auto-playing Tetris demo (Projects → Tetris Engine card) ------------
// A tiny self-playing Tetris: a lightweight heuristic AI picks each piece's
// rotation + column, the piece drops, full lines clear, repeat. Autonomous
// (no input); pauses off-screen / when hidden; static under reduced-motion.
const tetrisCanvas = $(".tetris-board");
if (tetrisCanvas) {
  const tctx = tetrisCanvas.getContext("2d");
  const COLS = 10,
    ROWS = 16,
    CELL = 9,
    GAP = 1;
  const W = COLS * CELL,
    H = ROWS * CELL;
  const tdpr = Math.min(devicePixelRatio || 1, 2);
  tetrisCanvas.width = W * tdpr;
  tetrisCanvas.height = H * tdpr;
  tetrisCanvas.style.width = W + "px";
  tetrisCanvas.style.height = H + "px";
  tctx.scale(tdpr, tdpr);

  // Pieces as small matrices + a palette colour (matches the site accents).
  const PIECES = [
    { c: "90,209,255", m: [[1, 1, 1, 1]] }, // I
    {
      c: "232,201,121",
      m: [
        [1, 1],
        [1, 1],
      ],
    }, // O
    {
      c: "196,139,221",
      m: [
        [0, 1, 0],
        [1, 1, 1],
      ],
    }, // T
    {
      c: "87,230,167",
      m: [
        [0, 1, 1],
        [1, 1, 0],
      ],
    }, // S
    {
      c: "216,87,79",
      m: [
        [1, 1, 0],
        [0, 1, 1],
      ],
    }, // Z
    {
      c: "116,210,238",
      m: [
        [1, 0, 0],
        [1, 1, 1],
      ],
    }, // J
    {
      c: "232,201,121",
      m: [
        [0, 0, 1],
        [1, 1, 1],
      ],
    }, // L
  ];
  const rot = (m) => m[0].map((_, i) => m.map((r) => r[i]).reverse()); // 90° CW
  const cellsOf = (m) => {
    const o = [];
    for (let r = 0; r < m.length; r++)
      for (let c = 0; c < m[r].length; c++) if (m[r][c]) o.push([c, r]);
    return o;
  };
  const newBoard = () =>
    Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  let board = newBoard();
  let piece = null;

  const collides = (m, px, py) =>
    cellsOf(m).some(([c, r]) => {
      const x = px + c,
        y = py + r;
      return x < 0 || x >= COLS || y >= ROWS || (y >= 0 && board[y][x]);
    });
  const landingY = (m, px) => {
    let y = -2;
    while (!collides(m, px, y + 1)) y++;
    return y;
  };
  function evaluate(tb) {
    const heights = Array(COLS).fill(0);
    let holes = 0;
    for (let c = 0; c < COLS; c++) {
      let seen = false;
      for (let r = 0; r < ROWS; r++) {
        if (tb[r][c]) {
          if (!seen) {
            heights[c] = ROWS - r;
            seen = true;
          }
        } else if (seen) holes++;
      }
    }
    const agg = heights.reduce((a, b) => a + b, 0);
    let bump = 0;
    for (let c = 0; c < COLS - 1; c++)
      bump += Math.abs(heights[c] - heights[c + 1]);
    let lines = 0;
    for (let r = 0; r < ROWS; r++) if (tb[r].every((x) => x)) lines++;
    return -0.51 * agg + 0.76 * lines - 0.36 * holes - 0.18 * bump;
  }
  function bestPlacement(idx) {
    const base = PIECES[idx].m;
    let m = base,
      best = null,
      bestScore = -1e9;
    for (let r = 0; r < 4; r++) {
      const cells = cellsOf(m);
      const maxC = Math.max(...cells.map((c) => c[0]));
      for (let px = 0; px + maxC < COLS; px++) {
        const py = landingY(m, px);
        const tb = board.map((row) => row.slice());
        let ok = true;
        for (const [c, rr] of cells) {
          const y = py + rr;
          if (y < 0) {
            ok = false;
            break;
          }
          tb[y][px + c] = 1;
        }
        if (!ok) continue;
        const score = evaluate(tb);
        if (score > bestScore) {
          bestScore = score;
          best = { m, px, py };
        }
      }
      m = rot(m);
      if (JSON.stringify(m) === JSON.stringify(base)) break; // symmetric piece
    }
    return best;
  }
  function spawn() {
    const idx = (Math.random() * PIECES.length) | 0;
    const best = bestPlacement(idx);
    if (!best) {
      board = newBoard();
      return spawn();
    }
    piece = {
      m: best.m,
      x: best.px,
      y: -1,
      targetY: best.py,
      c: PIECES[idx].c,
    };
  }
  function lockAndClear() {
    for (const [c, r] of cellsOf(piece.m)) {
      const y = piece.y + r;
      if (y >= 0) board[y][piece.x + c] = piece.c;
    }
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r].every((x) => x)) {
        board.splice(r, 1);
        board.unshift(Array(COLS).fill(null));
        r++;
      }
    }
    spawn();
  }
  function step() {
    if (piece.y < piece.targetY && !collides(piece.m, piece.x, piece.y + 1))
      piece.y++;
    else lockAndClear();
  }
  function cell(c, r, col) {
    const x = c * CELL + GAP,
      y = r * CELL + GAP,
      s = CELL - GAP * 2;
    tctx.fillStyle = `rgba(${col},0.9)`;
    tctx.fillRect(x, y, s, s);
    tctx.fillStyle = "rgba(255,255,255,0.18)";
    tctx.fillRect(x, y, s, 1.5); // top highlight
  }
  function draw() {
    tctx.clearRect(0, 0, W, H);
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) if (board[r][c]) cell(c, r, board[r][c]);
    if (piece)
      for (const [c, r] of cellsOf(piece.m)) {
        const y = piece.y + r;
        if (y >= 0) cell(piece.x + c, y, piece.c);
      }
  }

  let tRaf = 0,
    lastStep = 0,
    inView = false;
  const STEP_MS = 60;
  function loop(t) {
    if (t - lastStep >= STEP_MS) {
      step();
      draw();
      lastStep = t;
    }
    if (inView && !document.hidden) tRaf = requestAnimationFrame(loop);
    else tRaf = 0;
  }
  function startTetris() {
    if (!tRaf && inView && !document.hidden && !reduceMotion) {
      lastStep = performance.now();
      tRaf = requestAnimationFrame(loop);
    }
  }

  spawn();
  if (reduceMotion) {
    // Static: drop ~24 pieces so a partial board is shown at rest.
    for (let i = 0; i < 24; i++) {
      piece.y = piece.targetY;
      lockAndClear();
    }
    draw();
  } else {
    draw();
    new IntersectionObserver(
      (es) => {
        inView = es[0].isIntersecting;
        if (inView) startTetris();
      },
      { threshold: 0.15 },
    ).observe(tetrisCanvas);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) startTetris();
    });
  }
}

// ---- Auto LRU cache demo (Projects → LRU Cache card) --------------------
// A self-running least-recently-used cache: get() moves a block to the front
// (MRU), put() inserts at the front and evicts the back (LRU) when full — the
// O(1) move-to-front the card describes. Autonomous; pauses off-screen/hidden;
// static under reduced-motion.
const lruCanvas = $(".lru-board");
if (lruCanvas) {
  const lctx = lruCanvas.getContext("2d");
  const CAP = 5;
  const box = lruCanvas.parentElement;
  const w = Math.max(220, Math.round(box.getBoundingClientRect().width - 34));
  const h = 120;
  const ldpr = Math.min(devicePixelRatio || 1, 2);
  lruCanvas.width = w * ldpr;
  lruCanvas.height = h * ldpr;
  lruCanvas.style.height = h + "px";
  lctx.scale(ldpr, ldpr);

  const PAL = [
    "87,230,167",
    "116,210,238",
    "196,139,221",
    "232,201,121",
    "143,210,255",
    "216,140,120",
  ];
  const colorFor = (k) => PAL[(k * 3) % PAL.length];
  const gap = 8;
  const slotW = Math.min(58, (w - 24 - gap * (CAP - 1)) / CAP);
  const slotH = 44;
  const topY = 40;
  const totalW = CAP * slotW + (CAP - 1) * gap;
  const x0 = (w - totalW) / 2;
  const slotX = (i) => x0 + i * (slotW + gap);
  const rr = (x, y, ww, hh, r) => {
    lctx.beginPath();
    lctx.moveTo(x + r, y);
    lctx.arcTo(x + ww, y, x + ww, y + hh, r);
    lctx.arcTo(x + ww, y + hh, x, y + hh, r);
    lctx.arcTo(x, y + hh, x, y, r);
    lctx.arcTo(x, y, x + ww, y, r);
    lctx.closePath();
  };

  let entries = []; // {key, x, alpha}  (MRU first)
  let ghosts = []; // evicted, fading + drifting down
  let caption = "put(3)";
  let capColor = "170,200,255";

  function operate() {
    const present = entries.map((e) => e.key);
    const r = Math.random();
    if (entries.length >= 2 && r < 0.55) {
      // GET hit — pull a non-front key to the front
      const idx = 1 + ((Math.random() * (entries.length - 1)) | 0);
      const k = entries[idx].key;
      const [e] = entries.splice(idx, 1);
      entries.unshift(e);
      caption = `get(${k}) → HIT · O(1)`;
      capColor = "120,225,170";
    } else if (entries.length && r < 0.72) {
      let k;
      do {
        k = 1 + ((Math.random() * 9) | 0);
      } while (present.includes(k));
      caption = `get(${k}) → MISS`;
      capColor = "150,165,185";
    } else {
      let k;
      do {
        k = 1 + ((Math.random() * 9) | 0);
      } while (present.includes(k));
      if (entries.length >= CAP) {
        const ev = entries.pop();
        ghosts.push({ key: ev.key, x: ev.x, alpha: 1, yoff: 0, vy: 0 });
        caption = `put(${k}) → evict ${ev.key}`;
        capColor = "232,201,121";
      } else {
        caption = `put(${k})`;
        capColor = "170,200,255";
      }
      entries.unshift({ key: k, x: slotX(0) - slotW * 0.5, alpha: 0 });
    }
  }

  function drawSlot(x, key, alpha, yoff) {
    const col = colorFor(key);
    lctx.globalAlpha = alpha;
    rr(x, topY + yoff, slotW, slotH, 6);
    lctx.fillStyle = `rgba(${col},0.16)`;
    lctx.fill();
    lctx.strokeStyle = `rgba(${col},0.72)`;
    lctx.lineWidth = 1.2;
    lctx.stroke();
    lctx.fillStyle = `rgba(${col},0.95)`;
    lctx.font = "600 16px 'JetBrains Mono', monospace";
    lctx.textAlign = "center";
    lctx.textBaseline = "middle";
    lctx.fillText(String(key), x + slotW / 2, topY + slotH / 2 + yoff);
    lctx.globalAlpha = 1;
  }

  function draw() {
    lctx.clearRect(0, 0, w, h);
    // MRU / LRU markers
    lctx.font = "500 8px 'JetBrains Mono', monospace";
    lctx.fillStyle = "rgba(120,140,160,0.85)";
    lctx.textAlign = "center";
    lctx.textBaseline = "alphabetic";
    lctx.fillText("MRU", slotX(0) + slotW / 2, 22);
    lctx.fillText("LRU", slotX(CAP - 1) + slotW / 2, 22);
    for (const g of ghosts) drawSlot(g.x, g.key, g.alpha, g.yoff);
    entries.forEach((e, i) => drawSlot(e.x, e.key, e.alpha, 0));
    lctx.font = "500 11px 'JetBrains Mono', monospace";
    lctx.textAlign = "center";
    lctx.fillStyle = `rgba(${capColor},0.92)`;
    lctx.fillText(caption, w / 2, 104);
  }

  function tick() {
    entries.forEach((e, i) => {
      e.x += (slotX(i) - e.x) * 0.2;
      e.alpha += (1 - e.alpha) * 0.16;
    });
    for (let i = ghosts.length - 1; i >= 0; i--) {
      const g = ghosts[i];
      g.alpha -= 0.045;
      g.vy += 0.7;
      g.yoff += g.vy;
      if (g.alpha <= 0) ghosts.splice(i, 1);
    }
  }

  let lRaf = 0,
    lastOp = 0,
    inView = false;
  const OP_MS = 1450;
  function loop(t) {
    if (t - lastOp >= OP_MS) {
      operate();
      lastOp = t;
    }
    tick();
    draw();
    if (inView && !document.hidden) lRaf = requestAnimationFrame(loop);
    else lRaf = 0;
  }
  function startLru() {
    if (!lRaf && inView && !document.hidden && !reduceMotion) {
      lastOp = performance.now();
      lRaf = requestAnimationFrame(loop);
    }
  }

  // Seed a few entries so it opens with a partly-full cache.
  for (const k of [3, 7, 1])
    entries.push({ key: k, x: slotX(entries.length), alpha: 1 });
  entries.reverse(); // MRU first
  entries.forEach((e, i) => (e.x = slotX(i)));

  if (reduceMotion) {
    for (const k of [5, 9]) entries.unshift({ key: k, x: 0, alpha: 1 });
    entries = entries.slice(0, CAP);
    entries.forEach((e, i) => (e.x = slotX(i)));
    caption = "get(1) → HIT · O(1)";
    capColor = "120,225,170";
    draw();
  } else {
    draw();
    new IntersectionObserver(
      (es) => {
        inView = es[0].isIntersecting;
        if (inView) startLru();
      },
      { threshold: 0.15 },
    ).observe(lruCanvas);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) startLru();
    });
  }
}

// ---- Small autonomous canvas mocks in the project cards ------------------
// Shared runner: sizes the canvas to its box, pauses off-screen / when hidden,
// and draws a single static frame under reduced-motion. `frame(api,t)` does the
// per-frame update + draw; t is the rAF timestamp (mocks track their own time).
function autoCanvas(sel, hgt, frame) {
  const canvas = $(sel);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const box = canvas.parentElement;
  const w = Math.max(220, Math.round(box.getBoundingClientRect().width - 34));
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = w * dpr;
  canvas.height = hgt * dpr;
  canvas.style.height = hgt + "px";
  ctx.scale(dpr, dpr);
  const api = { ctx, w, h: hgt };
  let raf = 0,
    inView = false;
  const loop = (t) => {
    frame(api, t);
    if (inView && !document.hidden) raf = requestAnimationFrame(loop);
    else raf = 0;
  };
  const start = () => {
    if (!raf && inView && !document.hidden && !reduceMotion)
      raf = requestAnimationFrame(loop);
  };
  if (reduceMotion) {
    frame(api, 0);
    return;
  }
  frame(api, 0);
  new IntersectionObserver(
    (es) => {
      inView = es[0].isIntersecting;
      if (inView) start();
    },
    { threshold: 0.15 },
  ).observe(canvas);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) start();
  });
}
function rrect(ctx, x, y, ww, hh, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + ww, y, x + ww, y + hh, r);
  ctx.arcTo(x + ww, y + hh, x, y + hh, r);
  ctx.arcTo(x, y + hh, x, y, r);
  ctx.arcTo(x, y, x + ww, y, r);
  ctx.closePath();
}

// (1) Token-bucket rate limiter — System Design card ----------------------
(() => {
  let tokens = 5,
    lastT = 0,
    reqAcc = 0,
    ticks = [],
    cap = "steady 2 req/s · burst 8",
    capC = "150,165,185";
  autoCanvas(".rl-board", 120, ({ ctx, w }, t) => {
    const dt = lastT ? Math.min((t - lastT) / 1000, 0.1) : 0;
    lastT = t;
    tokens = Math.min(8, tokens + dt * 2.1);
    reqAcc += dt;
    if (reqAcc >= 0.4) {
      reqAcc = 0;
      if (tokens >= 1) {
        tokens -= 1;
        ticks.push(1);
        cap = "request → allow";
        capC = "120,225,170";
      } else {
        ticks.push(0);
        cap = "request → 429 · rate-limited";
        capC = "216,120,110";
      }
      if (ticks.length > 16) ticks.shift();
    }
    ctx.clearRect(0, 0, w, 120);
    ctx.font = "500 9px 'JetBrains Mono', monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "rgba(130,150,170,0.85)";
    ctx.fillText("TOKEN BUCKET", 6, 16);
    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(87,230,167,0.85)";
    ctx.fillText(`${Math.floor(tokens)}/8`, w - 6, 16);
    const n = 8,
      pad = 6,
      pw = (w - 12 - pad * (n - 1)) / n,
      py = 24,
      ph = 16;
    for (let i = 0; i < n; i++) {
      const x = 6 + i * (pw + pad),
        filled = i < Math.floor(tokens);
      rrect(ctx, x, py, pw, ph, 4);
      ctx.fillStyle = filled
        ? "rgba(87,230,167,0.82)"
        : "rgba(120,140,160,0.08)";
      ctx.fill();
      if (!filled) {
        ctx.strokeStyle = "rgba(120,140,160,0.28)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(130,150,170,0.85)";
    ctx.fillText("REQUESTS", 6, 62);
    const sq = 12,
      sg = 4,
      sy = 70;
    for (let i = 0; i < ticks.length; i++) {
      const x = 6 + i * (sq + sg);
      rrect(ctx, x, sy, sq, sq, 3);
      ctx.fillStyle = ticks[i]
        ? "rgba(87,230,167,0.8)"
        : "rgba(216,110,100,0.85)";
      ctx.fill();
    }
    ctx.textAlign = "center";
    ctx.font = "500 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = `rgba(${capC},0.92)`;
    ctx.fillText(cap, w / 2, 106);
  });
})();

// (2) URL shortener — encode + Redis cache hit ----------------------------
(() => {
  const URLS = [
    "/articles/2026/q3/genomics-ingestion-pipeline?ref=news",
    "/press/insmed-phase-3-topline-results-2026",
    "/investors/events/webcast-2026-08-14?src=ir",
    "/regulatory/nmpa/cde/acceptance-9F2A?lang=en",
  ];
  const CODES = ["aB3xK9", "7fQ2mL", "Zx91Rd", "kP4wYt"];
  let cyc = 0,
    start = 0,
    barW = 0;
  autoCanvas(".url-board", 122, ({ ctx, w }, t) => {
    if (!start) start = t;
    let tp = (t - start) / 1000;
    if (tp > 3.4) {
      cyc++;
      start = t;
      tp = 0;
    }
    const url = URLS[cyc % URLS.length],
      code = CODES[cyc % CODES.length];
    const hit = cyc % 2 === 1; // first store MISS, then served from cache
    const fit = (s, mw) => {
      if (ctx.measureText(s).width <= mw) return s;
      while (s.length > 1 && ctx.measureText(s + "…").width > mw)
        s = s.slice(0, -1);
      return s + "…";
    };
    ctx.clearRect(0, 0, w, 122);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    // method
    ctx.font = "600 9px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(87,230,167,0.9)";
    ctx.fillText("POST", 6, 16);
    ctx.fillStyle = "rgba(150,165,185,0.85)";
    ctx.fillText("/shorten", 40, 16);
    // long url
    ctx.font = "500 10px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(150,175,205,0.9)";
    ctx.fillText(fit(url, w - 12), 6, 40);
    // hash step (phase 1+)
    if (tp > 0.9) {
      ctx.fillStyle = "rgba(120,140,160,0.8)";
      ctx.fillText("↓ hash · base62", 6, 60);
    }
    // short code (phase 2)
    if (tp > 1.5) {
      ctx.font = "600 15px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(143,255,208,0.95)";
      ctx.fillText("sho.rt/", 6, 84);
      const px = 6 + ctx.measureText("sho.rt/").width;
      ctx.fillStyle = "rgba(232,201,121,0.95)";
      ctx.fillText(code, px, 84);
    }
    // latency bar + label (phase 2)
    if (tp > 1.7) {
      const targetW = hit ? w * 0.08 : w * 0.62;
      barW += (targetW - barW) * 0.12;
      const col = hit ? "87,230,167" : "216,150,90";
      rrect(ctx, 6, 100, w - 12, 8, 4);
      ctx.fillStyle = "rgba(120,140,160,0.08)";
      ctx.fill();
      rrect(ctx, 6, 100, Math.max(6, barW), 8, 4);
      ctx.fillStyle = `rgba(${col},0.85)`;
      ctx.fill();
      ctx.font = "500 10px 'JetBrains Mono', monospace";
      ctx.fillStyle = `rgba(${col},0.95)`;
      ctx.textAlign = "right";
      ctx.fillText(
        hit ? "HIT · Redis · 3 ms" : "MISS · stored · 118 ms",
        w - 6,
        116,
      );
    } else {
      barW = 0;
    }
  });
})();

// (3) CoopPilot — live job-match scoring + re-ranking ---------------------
(() => {
  const roles = [
    { name: "Software Engineer", d: 94, t: 94, y: 0, ty: 0 },
    { name: "Backend Developer", d: 91, t: 91, y: 0, ty: 0 },
    { name: "Data Engineer", d: 87, t: 87, y: 0, ty: 0 },
    { name: "Platform / Infra", d: 82, t: 82, y: 0, ty: 0 },
  ];
  const rowY = (i) => 34 + i * 22;
  roles.forEach((r, i) => (r.y = r.ty = rowY(i)));
  let lastOp = 0;
  autoCanvas(".match-board", 124, ({ ctx, w }, t) => {
    if (!lastOp) lastOp = t;
    if (t - lastOp > 2200) {
      lastOp = t;
      for (const r of roles)
        r.t = Math.max(64, Math.min(97, r.t + (Math.random() * 12 - 6)));
      const order = [...roles].sort((a, b) => b.t - a.t);
      order.forEach((r, i) => (r.ty = rowY(i)));
    }
    for (const r of roles) {
      r.d += (r.t - r.d) * 0.12;
      r.y += (r.ty - r.y) * 0.18;
    }
    ctx.clearRect(0, 0, w, 124);
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.font = "500 9px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(130,150,170,0.85)";
    ctx.fillText("MATCH SCORE · 1,000+ postings", 6, 16);
    const bx = 150,
      bw = w - 150 - 44;
    for (const r of roles) {
      ctx.fillStyle = "rgba(180,196,210,0.92)";
      ctx.font = "500 11px 'DM Sans', sans-serif";
      ctx.fillText(r.name, 6, r.y);
      rrect(ctx, bx, r.y - 4, bw, 8, 4);
      ctx.fillStyle = "rgba(120,140,160,0.1)";
      ctx.fill();
      const frac = (r.d - 55) / 45;
      rrect(ctx, bx, r.y - 4, Math.max(6, bw * Math.max(0, frac)), 8, 4);
      ctx.fillStyle = "rgba(87,230,167,0.8)";
      ctx.fill();
      ctx.fillStyle = "rgba(143,255,208,0.95)";
      ctx.font = "600 11px 'JetBrains Mono', monospace";
      ctx.textAlign = "right";
      ctx.fillText(`${Math.round(r.d)}%`, w - 6, r.y);
      ctx.textAlign = "left";
    }
  });
})();

// (4) Data-quality scan — records flagged by severity ---------------------
(() => {
  const STAT = [
    { k: "OK", c: "87,230,167" },
    { k: "WARN", c: "232,201,121" },
    { k: "CRIT", c: "216,110,100" },
  ];
  let rows = [],
    scan = 0,
    lastT = 0;
  function reseed() {
    rows = Array.from({ length: 5 }, () => ({
      id: "KPI-" + (1000 + ((Math.random() * 8999) | 0)),
      s: Math.random() < 0.5 ? 0 : Math.random() < 0.6 ? 1 : 2,
      shown: -1,
    }));
    scan = 0;
  }
  reseed();
  autoCanvas(".dq-board", 122, ({ ctx, w }, t) => {
    const dt = lastT ? Math.min((t - lastT) / 1000, 0.1) : 0;
    lastT = t;
    scan += dt * 3.2; // rows revealed per second
    for (let i = 0; i < rows.length; i++)
      if (scan > i + 1 && rows[i].shown < 0) rows[i].shown = rows[i].s;
    if (scan > rows.length + 2.5) reseed();
    const crit = rows.filter((r) => r.shown === 2).length;
    const issues = rows.filter((r) => r.shown >= 1).length;
    ctx.clearRect(0, 0, w, 122);
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.font = "500 9px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(130,150,170,0.85)";
    ctx.fillText("DATA-QUALITY SCAN", 6, 14);
    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(216,150,120,0.95)";
    ctx.fillText(`${issues} issues · ${crit} critical`, w - 6, 14);
    const ry = (i) => 34 + i * 17;
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i],
        y = ry(i),
        scanning = scan > i && scan < i + 1;
      ctx.textAlign = "left";
      ctx.font = "500 10px 'JetBrains Mono', monospace";
      ctx.fillStyle = scanning
        ? "rgba(143,255,208,0.95)"
        : "rgba(150,165,185,0.8)";
      ctx.fillText(r.id, 6, y);
      if (r.shown >= 0) {
        const st = STAT[r.shown];
        const label = st.k,
          lw = 40;
        rrect(ctx, w - lw - 6, y - 7, lw, 14, 4);
        ctx.fillStyle = `rgba(${st.c},0.16)`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${st.c},0.6)`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = `rgba(${st.c},0.95)`;
        ctx.font = "600 8px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(label, w - lw / 2 - 6, y);
      } else if (scanning) {
        ctx.fillStyle = "rgba(120,140,160,0.7)";
        ctx.textAlign = "right";
        ctx.fillText("scanning…", w - 6, y);
      }
    }
  });
})();

// ============================================================================
// Theme toggle — persists to localStorage and re-tints the star system.
// ============================================================================
(function themeControls() {
  const root = document.documentElement;
  const btn = $(".theme-toggle");
  const meta = $('meta[name="theme-color"]');
  const colorFor = (t) => (t === "light" ? "#f4f1ea" : "#050807");
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    try {
      localStorage.setItem("theme", t);
    } catch (e) {}
    if (meta) meta.setAttribute("content", colorFor(t));
    dispatchEvent(new Event("themechange"));
  }
  // Animate the swap as a circular reveal growing from the toggle button.
  // Falls back to an instant swap without View Transitions / with reduced motion.
  function setTheme(t) {
    if (!document.startViewTransition || reduceMotion) {
      applyTheme(t);
      return;
    }
    const r = btn.getBoundingClientRect();
    root.style.setProperty(
      "--vt-x",
      `${(100 * (r.left + r.width / 2)) / innerWidth}%`,
    );
    root.style.setProperty(
      "--vt-y",
      `${(100 * (r.top + r.height / 2)) / innerHeight}%`,
    );
    document.startViewTransition(() => applyTheme(t));
  }
  // Reflect the current theme-color meta on first load.
  if (meta) meta.setAttribute("content", colorFor(root.getAttribute("data-theme")));
  btn?.addEventListener("click", () =>
    setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light"),
  );
})();

// ============================================================================
// Language switch — EN / FR / 中文. Persists to localStorage, sets <html lang>,
// and swaps the animated hero phrases.
// ============================================================================
(function langControls() {
  const root = document.documentElement;
  const btn = $(".lang-switch");
  const menu = $(".lang-menu");
  const current = $(".lang-current");
  const labels = { en: "EN", fr: "FR", zh: "中文" };
  const supported = ["en", "fr", "zh"];

  function applyLang(lang) {
    if (!supported.includes(lang)) lang = "en";
    const dict = I18N[lang] || I18N.en;
    $$("[data-i18n]").forEach((el) => {
      const v = dict[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    const phrases = dict["hero.phrases"];
    if (Array.isArray(phrases)) setTypePhrases(phrases);
    root.setAttribute("lang", lang);
    if (current) current.textContent = labels[lang] || "EN";
    menu
      ?.querySelectorAll("button[data-lang]")
      .forEach((b) =>
        b.setAttribute("aria-checked", String(b.dataset.lang === lang)),
      );
    try {
      localStorage.setItem("lang", lang);
    } catch (e) {}
  }

  function openMenu(open) {
    menu?.classList.toggle("open", open);
    menu?.setAttribute("aria-hidden", String(!open));
    btn?.setAttribute("aria-expanded", String(open));
  }
  btn?.addEventListener("click", (e) => {
    e.stopPropagation();
    openMenu(!menu.classList.contains("open"));
  });
  menu?.querySelectorAll("button[data-lang]").forEach((b) =>
    b.addEventListener("click", () => {
      applyLang(b.dataset.lang);
      openMenu(false);
    }),
  );
  document.addEventListener("click", (e) => {
    if (menu?.classList.contains("open") && !e.target.closest(".header-actions"))
      openMenu(false);
  });

  let saved = "en";
  try {
    saved = localStorage.getItem("lang") || "en";
  } catch (e) {}
  applyLang(saved);
})();
