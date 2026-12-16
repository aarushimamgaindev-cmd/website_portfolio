/* =========================================================
   Aarushi Mamgain — Portfolio script
   ---------------------------------------------------------
   ► To add a project: add ONE object to the PROJECTS array below.
   ► To enable the contact form via Formspree: set CONFIG.formspreeId.
   ========================================================= */

const CONFIG = {
  email: "aarushi.mamgain.dev@gmail.com",
  // Formspree form ID, e.g. "xyzabcd" from https://formspree.io/f/xyzabcd
  // Leave empty ("") to send via FormSubmit.co straight to CONFIG.email (no email app opens).
  formspreeId: "",
};

/* ---------------------------------------------------------
   PROJECTS: the single source of truth for the Work section,
   the hero previews and the "View Details" modal.

   Fields:
     name, type, url, description   – text shown in the panel
     highlights []                  – bullet points in "View Details"
     stack []                       – tech tags
     color                          – brand accent (glow, number, progress)
     desktop                        – tall full-page screenshot (1440px wide WebP)
     mobile                         – tall mobile screenshot (390px wide WebP), optional
     video                          – OPTIONAL short muted screen recording (.mp4/.webm).
                                      If set, the video plays inside the browser frame
                                      INSTEAD of the scrolling screenshot. Example:
                                      video: "assets/projects/orbit.mp4",
     placeholder { bg, ink }        – colors for the auto-generated placeholder shown
                                      until your real screenshot file exists
   --------------------------------------------------------- */
const PROJECTS = [
  {
    name: "Orbit",
    type: "B2B SaaS · Product site + interactive demo",
    url: "https://orbit-sap.vercel.app/",
    description:
      "Procurement intelligence for ERP users. It records why each purchase order was placed and flags it when those reasons stop holding true.",
    highlights: [
      "Interactive rule simulator with live sliders",
      "Deterministic checks with AI-written explanations",
      "ERP integration with encrypted credentials",
      "~370 automated tests",
      "Runs on a server (Docker) or as a desktop app",
    ],
    stack: ["React 18", "Vite", "FastAPI", "PostgreSQL", "SQLAlchemy", "Docker", "MCP"],
    color: "#8fd3ff",
    desktop: "assets/projects/orbit-desktop.webp",
    mobile: "assets/projects/orbit-mobile.webp",
    video: "",
    placeholder: { bg: "#000000", ink: "#f2f6fb" },
  },
  {
    name: "PlacementOS",
    type: "AI-powered SaaS platform",
    url: "https://placementos-neon.vercel.app",
    description:
      "An AI placement platform that puts job discovery, company research, application tracking, interview prep, networking and analytics in one place.",
    highlights: [
      "AI-assisted company research and interview prep (Gemini)",
      "Application tracking pipeline",
      "Analytics dashboard",
      "Full TypeScript stack",
    ],
    stack: ["React", "TypeScript", "Express", "Supabase", "PostgreSQL", "Gemini AI"],
    color: "#2fd4a7", // TODO: swap for PlacementOS's real brand hex
    desktop: "assets/projects/placementos-desktop.webp",
    mobile: "assets/projects/placementos-mobile.webp",
    video: "",
    placeholder: { bg: "#0b1414", ink: "#eafaf5" },
  },
  {
    name: "Bakeaura",
    type: "Full-stack marketplace · E-commerce",
    url: "https://bakeaura.vercel.app/",
    description:
      "A marketplace connecting people with nearby home bakers and bake shops, with creator-led discovery, real-time order tracking and AI-generated custom cake designs.",
    highlights: [
      "Razorpay payments with secure webhooks",
      "Live order tracking and notifications over WebSockets",
      "AI custom cake design generation (Gemini)",
      "Location-based nearby sellers and reels/video content",
      "Email and SMS notifications",
      "Rate limiting and circuit breakers for reliability",
    ],
    stack: ["React 18", "Vite", "Java 21", "Spring Boot", "PostgreSQL", "Redis", "WebSockets", "Razorpay", "Gemini AI"],
    color: "#d4a24c", // gold from the Bakeaura palette; TODO: swap for exact hex
    desktop: "assets/projects/bakeaura-desktop.webp",
    mobile: "assets/projects/bakeaura-mobile.webp",
    video: "",
    placeholder: { bg: "#f6eee3", ink: "#3b2a20" },
  },
  {
    name: "Lilac",
    type: "Front-end showcase · Marketing website",
    url: "https://lilac-clone-three.vercel.app/",
    description:
      "A responsive marketing website in Next.js, focused on pixel-precise layout, smooth animations and clean component architecture.",
    highlights: [
      "Pixel-accurate responsive layout",
      "Scroll and hover animations",
      "Reusable component structure",
      "Performance-optimized",
    ],
    stack: ["Next.js", "React", "CSS"],
    color: "#c4a7ff", // TODO: swap for exact brand hex
    desktop: "assets/projects/lilac-desktop.webp",
    mobile: "assets/projects/lilac-mobile.webp",
    video: "",
    placeholder: { bg: "#f7f3ff", ink: "#2a2140" },
  },
];

/* =========================================================
   Setup
   ========================================================= */
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pad = (n) => String(n).padStart(2, "0");
const prettyUrl = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
const smooth = (x) => x * x * (3 - 2 * x); // smoothstep easing

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

window.__ready = true;
// No animation library (CDN blocked) or reduced motion → show everything statically.
if (!hasGSAP || reducedMotion) root.classList.remove("js");
if (!hasGSAP) root.classList.add("fallback");

/* ---------- Placeholder image generator ----------
   Until you drop real screenshots into assets/projects/, each project shows
   a generated "mock page" in its own colors. Remove nothing: once the real
   file exists, it is used automatically. */
function makePlaceholder(p, kind) {
  const mobile = kind === "mobile";
  const W = mobile ? 390 : 1440;
  const H = mobile ? 2600 : 4200;
  const { bg, ink } = p.placeholder || { bg: "#111", ink: "#eee" };
  const c = p.color;
  const m = mobile ? 20 : 96; // page margin
  const cw = W - m * 2;
  const soft = `${ink}14`;
  const softer = `${ink}0b`;
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let y = 0;
  let out = "";

  // Nav
  out += `<rect width="${W}" height="${mobile ? 64 : 84}" fill="${softer}"/>`;
  out += `<text x="${m}" y="${mobile ? 40 : 52}" font-family="Arial" font-weight="700" font-size="${mobile ? 20 : 26}" fill="${ink}">${esc(p.name)}</text>`;
  if (!mobile) {
    for (let i = 0; i < 4; i++) out += `<rect x="${W - m - 520 + i * 110}" y="36" width="80" height="12" rx="6" fill="${ink}" opacity=".35"/>`;
    out += `<rect x="${W - m - 70}" y="26" width="70" height="32" rx="16" fill="${c}"/>`;
  } else {
    out += `<rect x="${W - m - 26}" y="26" width="26" height="3" fill="${ink}"/><rect x="${W - m - 26}" y="35" width="26" height="3" fill="${ink}"/>`;
  }
  y = mobile ? 120 : 200;

  // Hero
  const hs = mobile ? 44 : 104;
  out += `<text x="${m}" y="${y + hs}" font-family="Arial" font-weight="800" font-size="${hs}" fill="${ink}" letter-spacing="-2">${esc(p.name)}</text>`;
  y += hs + (mobile ? 30 : 50);
  const lines = mobile ? 4 : 2;
  for (let i = 0; i < lines; i++) out += `<rect x="${m}" y="${y + i * (mobile ? 22 : 34)}" width="${cw * (i === lines - 1 ? 0.5 : mobile ? 1 : 0.62)}" height="${mobile ? 10 : 16}" rx="5" fill="${ink}" opacity=".3"/>`;
  y += lines * (mobile ? 22 : 34) + (mobile ? 24 : 40);
  out += `<rect x="${m}" y="${y}" width="${mobile ? 150 : 210}" height="${mobile ? 44 : 58}" rx="${mobile ? 22 : 29}" fill="${c}"/>`;
  out += `<rect x="${m + (mobile ? 164 : 230)}" y="${y}" width="${mobile ? 130 : 180}" height="${mobile ? 44 : 58}" rx="${mobile ? 22 : 29}" fill="none" stroke="${ink}" stroke-opacity=".35"/>`;
  y += mobile ? 90 : 130;
  // Hero visual
  const hv = mobile ? 300 : 680;
  out += `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".9"/><stop offset="1" stop-color="${c}" stop-opacity=".15"/></linearGradient></defs>`;
  out += `<rect x="${m}" y="${y}" width="${cw}" height="${hv}" rx="${mobile ? 16 : 28}" fill="url(#g)"/>`;
  out += `<text x="${W / 2}" y="${y + hv / 2 - 8}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="${mobile ? 15 : 26}" fill="${bg}">SCREENSHOT PLACEHOLDER</text>`;
  out += `<text x="${W / 2}" y="${y + hv / 2 + (mobile ? 16 : 30)}" text-anchor="middle" font-family="Arial" font-size="${mobile ? 11 : 18}" fill="${bg}" opacity=".85">Add ${esc(mobile ? p.mobile : p.desktop)}</text>`;
  y += hv + (mobile ? 60 : 140);

  // Repeating content sections until the page is full
  let k = 0;
  while (y < H - (mobile ? 360 : 520)) {
    out += `<rect x="${m}" y="${y}" width="${mobile ? 80 : 120}" height="${mobile ? 10 : 14}" rx="5" fill="${c}"/>`;
    out += `<rect x="${m}" y="${y + (mobile ? 26 : 40)}" width="${cw * (mobile ? 0.9 : 0.5)}" height="${mobile ? 26 : 44}" rx="8" fill="${ink}" opacity=".75"/>`;
    y += mobile ? 80 : 130;
    if (k % 2 === 0) {
      const cols = mobile ? 1 : 3;
      const rows = mobile ? 3 : 1;
      const gap = mobile ? 14 : 32;
      const cwid = (cw - gap * (cols - 1)) / cols;
      const ch = mobile ? 170 : 380;
      for (let r = 0; r < rows; r++)
        for (let col = 0; col < cols; col++) {
          const x = m + col * (cwid + gap);
          const yy = y + r * (ch + gap);
          out += `<rect x="${x}" y="${yy}" width="${cwid}" height="${ch}" rx="${mobile ? 14 : 22}" fill="${soft}"/>`;
          out += `<rect x="${x + 24}" y="${yy + 28}" width="48" height="48" rx="12" fill="${c}" opacity=".85"/>`;
          out += `<rect x="${x + 24}" y="${yy + 100}" width="${cwid * 0.55}" height="14" rx="7" fill="${ink}" opacity=".7"/>`;
          out += `<rect x="${x + 24}" y="${yy + 128}" width="${cwid * 0.75}" height="10" rx="5" fill="${ink}" opacity=".25"/>`;
        }
      y += rows * (ch + gap) + (mobile ? 50 : 110);
    } else {
      const bh = mobile ? 240 : 520;
      const half = mobile ? cw : cw / 2 - 20;
      out += `<rect x="${m}" y="${y}" width="${half}" height="${bh}" rx="${mobile ? 14 : 24}" fill="${c}" opacity=".22"/>`;
      if (!mobile) {
        for (let i = 0; i < 5; i++) out += `<rect x="${m + half + 60}" y="${y + 60 + i * 44}" width="${half * (i % 2 ? 0.7 : 0.9)}" height="14" rx="7" fill="${ink}" opacity=".28"/>`;
        out += `<rect x="${m + half + 60}" y="${y + 320}" width="180" height="52" rx="26" fill="${c}"/>`;
      }
      y += bh + (mobile ? 60 : 130);
    }
    k++;
  }

  // Footer
  out += `<rect y="${H - (mobile ? 260 : 360)}" width="${W}" height="${mobile ? 260 : 360}" fill="${soft}"/>`;
  out += `<text x="${m}" y="${H - (mobile ? 180 : 250)}" font-family="Arial" font-weight="800" font-size="${mobile ? 28 : 56}" fill="${ink}">${esc(p.name)}</text>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${bg}"/>${out}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

/* Creates the media element for a project: <video> if p.video is set, else <img>
   that falls back to the generated placeholder if the file is missing. */
function createMedia(p, kind, { lazy = true, onLoad } = {}) {
  if (p.video && kind === "desktop") {
    const v = document.createElement("video");
    Object.assign(v, { muted: true, loop: true, autoplay: true, playsInline: true, preload: "metadata" });
    v.setAttribute("muted", "");
    v.src = p.video;
    v.setAttribute("aria-label", `${p.name} website screen recording`);
    if (onLoad) v.addEventListener("loadedmetadata", onLoad);
    return v;
  }
  const img = new Image();
  img.alt = `${p.name} ${kind === "mobile" ? "mobile" : "full-page"} website screenshot`;
  img.decoding = "async";
  if (lazy) img.loading = "lazy";
  img.addEventListener("error", function onErr() {
    img.removeEventListener("error", onErr);
    img.src = makePlaceholder(p, kind);
  });
  if (onLoad) img.addEventListener("load", onLoad);
  img.src = kind === "mobile" ? p.mobile || p.desktop : p.desktop;
  return img;
}

/* =========================================================
   Smooth scrolling (Lenis) wired to GSAP ScrollTrigger
   ========================================================= */
let lenis = null;
if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

if (hasGSAP && !reducedMotion && typeof window.Lenis !== "undefined") {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function scrollToY(y) {
  if (lenis) lenis.scrollTo(y, { duration: 1.4 });
  else window.scrollTo({ top: y, behavior: reducedMotion ? "auto" : "smooth" });
}

// In-page anchor links
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id === "#" || id.length < 2) return;
    const target = id === "#top" ? document.body : $(id);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    const y = id === "#top" ? 0 : target.getBoundingClientRect().top + window.scrollY - (id === "#contact" ? 40 : 0);
    scrollToY(y);
    // Move focus for keyboard + screen reader users
    if (id !== "#top") {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });
});

/* =========================================================
   Header: background on scroll, hide on scroll down
   ========================================================= */
const header = $(".header");
let lastY = 0;
function onScrollHeader() {
  const y = window.scrollY;
  header.classList.toggle("is-scrolled", y > 20);
  const goingDown = y > lastY && y > window.innerHeight * 0.8;
  header.classList.toggle("is-hidden", goingDown && !$(".nav__list").classList.contains("is-open"));
  lastY = y;
}
window.addEventListener("scroll", onScrollHeader, { passive: true });
onScrollHeader();
// Keep the header visible while keyboard users tab through it
header.addEventListener("focusin", () => header.classList.remove("is-hidden"));

/* Mobile menu */
const navToggle = $(".nav__toggle");
const navList = $(".nav__list");
function closeMenu() {
  if (!navList.classList.contains("is-open")) return;
  navList.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  lenis && lenis.start();
}
navToggle.addEventListener("click", () => {
  const open = !navList.classList.contains("is-open");
  navList.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  if (open) lenis && lenis.stop();
  else lenis && lenis.start();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

/* =========================================================
   Hero: floating previews, cursor-reactive glow, text reveal
   ========================================================= */
const heroPreviews = $("#hero-previews");
PROJECTS.slice(0, 3).forEach((p) => {
  const card = document.createElement("div");
  card.className = "mini";
  card.innerHTML = `<div class="mini__bar"><i></i><i></i><i></i></div>`;
  card.appendChild(createMedia({ ...p, video: "" }, "desktop", { lazy: false }));
  card.querySelector("img").alt = "";
  heroPreviews.appendChild(card);
});

if (hasGSAP && !reducedMotion) {
  // Entrance
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.fromTo(".hero__title .line__inner", { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.2, stagger: 0.1 })
    .fromTo([".hero__eyebrow", ".hero__sub", ".hero__ctas"], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.35)
    .fromTo(".mini", { opacity: 0, y: 80, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 1.4, stagger: 0.12 }, 0.3);

  // Gentle idle float
  $$(".mini").forEach((m, i) => {
    gsap.to(m, { y: i % 2 ? 14 : -14, duration: 3 + i * 0.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.2 });
  });

  // Cursor-reactive glow + parallax previews (desktop only)
  if (finePointer) {
    const glow = $(".hero__glow");
    const hero = $(".hero");
    const minis = $$(".mini");
    const xTo = minis.map((m) => gsap.quickTo(m, "x", { duration: 1, ease: "power3.out" }));
    const rTo = minis.map((m) => gsap.quickTo(m, "rotationY", { duration: 1, ease: "power3.out" }));
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      glow.style.setProperty("--gx", `${nx * 100}%`);
      glow.style.setProperty("--gy", `${ny * 100}%`);
      minis.forEach((_, i) => {
        const depth = (i + 1) * 12;
        xTo[i]((nx - 0.5) * depth);
        rTo[i]((nx - 0.5) * 8);
      });
    });
  }

  // Previews drift up slightly as you scroll past the hero
  gsap.to(".hero__previews", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
}

/* =========================================================
   WORK SHOWCASE — desktop pinned scroll
   ========================================================= */
const N = PROJECTS.length;
const showcase = $("#showcase");
const viewport = $("#sc-viewport");
const phoneVp = $("#sc-phone");
const urlEl = $("#sc-url");
const urlBox = urlEl.parentElement;
const dotsList = $("#sc-dots");
$("#sc-total").textContent = pad(N);

// Build one layer per project inside the browser frame and the phone
const layers = [];
const phoneLayers = [];
PROJECTS.forEach((p, i) => {
  const layer = document.createElement("div");
  layer.className = "layer";
  layer.appendChild(createMedia(p, "desktop", { lazy: i > 1, onLoad: () => measureShowcase() }));
  viewport.appendChild(layer);
  layers.push(layer);

  const pl = document.createElement("div");
  pl.className = "layer";
  pl.appendChild(createMedia({ ...p, video: "" }, "mobile", { lazy: i > 1, onLoad: () => measureShowcase() }));
  pl.querySelector("img").alt = "";
  phoneVp.appendChild(pl);
  phoneLayers.push(pl);

  // Progress dots
  const li = document.createElement("li");
  li.innerHTML = `<button type="button" aria-label="Show project ${i + 1}: ${p.name}">${pad(i + 1)}</button>`;
  li.firstChild.addEventListener("click", () => jumpTo(i));
  dotsList.appendChild(li);
});
const dotBtns = $$("button", dotsList);

// How far each screenshot can scroll inside its frame
let overflow = [];
let phoneOverflow = [];
function measureShowcase() {
  const vh = viewport.clientHeight;
  const ph = phoneVp.clientHeight;
  overflow = layers.map((l) => {
    const m = l.firstChild;
    return m.tagName === "VIDEO" ? 0 : Math.max(0, m.offsetHeight - vh);
  });
  phoneOverflow = phoneLayers.map((l) => Math.max(0, l.firstChild.offsetHeight - ph));
  if (lastP >= 0) render(lastP);
}

// Fill the text panel for project i
const panelEls = ["#sc-type", "#sc-name", "#sc-desc", "#sc-tags", ".showcase__ctas"].map((s) => $(s));
let current = -1;
function fillPanel(i) {
  const p = PROJECTS[i];
  $("#sc-num").textContent = pad(i + 1);
  $("#sc-type").textContent = p.type;
  $("#sc-name").textContent = p.name;
  $("#sc-desc").textContent = p.description;
  $("#sc-tags").innerHTML = p.stack.map((t) => `<li>${t}</li>`).join("");
  const live = $("#sc-live");
  live.href = p.url;
  live.setAttribute("aria-label", `Visit ${p.name} live site (opens in a new tab)`);
  $("#sc-details").setAttribute("aria-label", `View details for ${p.name}`);
  $("#sc-details").dataset.index = i;
}

// Animate the address bar: delete old URL, type new one
let urlTween;
function typeUrl(text) {
  if (!hasGSAP || reducedMotion) return (urlEl.textContent = text);
  urlTween && urlTween.kill();
  const from = urlEl.textContent;
  const obj = { n: 0 };
  const total = from.length + text.length;
  urlBox.classList.add("is-typing");
  urlTween = gsap.to(obj, {
    n: total,
    duration: 0.25 + total * 0.012,
    ease: "none",
    onUpdate: () => {
      const k = Math.round(obj.n);
      urlEl.textContent = k <= from.length ? from.slice(0, from.length - k) : text.slice(0, k - from.length);
    },
    onComplete: () => urlBox.classList.remove("is-typing"),
  });
}

function setActive(i, animate = true) {
  if (i === current) return;
  const first = current === -1;
  current = i;
  const p = PROJECTS[i];
  showcase.style.setProperty("--project-color", p.color);
  dotBtns.forEach((b, k) => b.setAttribute("aria-current", k === i ? "true" : "false"));
  if (first || !animate || !hasGSAP) {
    fillPanel(i);
    urlEl.textContent = prettyUrl(p.url);
    return;
  }
  typeUrl(prettyUrl(p.url));
  gsap.killTweensOf(panelEls);
  gsap.to(panelEls, {
    opacity: 0, y: -14, duration: 0.22, stagger: 0.03, ease: "power2.in",
    onComplete: () => {
      fillPanel(i);
      gsap.fromTo(panelEls, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.05, ease: "power3.out" });
    },
  });
}

/* Scroll math.
   The pinned distance is split into N equal segments, one per project.
   In each segment: the screenshot scrolls top → bottom, then during the
   last T fraction the next project fades/slides in on top. */
const T = 0.2;
let lastP = -1;
function render(p) {
  lastP = p;
  const t = p * N;
  for (let i = 0; i < N; i++) {
    const op = i === 0 ? 1 : smooth(clamp((t - (i - T)) / T, 0, 1));
    const next = i < N - 1 ? smooth(clamp((t - (i + 1 - T)) / T, 0, 1)) : 0;
    const s = smooth(clamp((t - i) / (1 - T), 0, 1)) * 0.15 + clamp((t - i) / (1 - T), 0, 1) * 0.85;
    const layerStyle = `opacity:${op};transform:translate3d(0,${(1 - op) * 50}px,0) scale(${1 - next * 0.04})`;
    layers[i].style.cssText = layerStyle;
    phoneLayers[i].style.cssText = `opacity:${op}`;
    const media = layers[i].firstChild;
    if (media.tagName !== "VIDEO") media.style.transform = `translate3d(0,${-(overflow[i] || 0) * s}px,0)`;
    phoneLayers[i].firstChild.style.transform = `translate3d(0,${-(phoneOverflow[i] || 0) * s}px,0)`;
  }
  let active = 0;
  for (let i = 1; i < N; i++) if (t >= i - T / 2) active = i;
  setActive(active);
  $("#sc-fill").style.transform = `scaleY(${p})`;
}

let showcaseST = null;
function jumpTo(i) {
  if (!showcaseST) return;
  const y = showcaseST.start + ((i + 0.001) / N) * (showcaseST.end - showcaseST.start);
  scrollToY(Math.ceil(y));
}

setActive(0, false);
render(0);

if (hasGSAP) {
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    measureShowcase();
    const state = { p: 0 };
    const tween = gsap.to(state, {
      p: 1,
      ease: "none",
      onUpdate: () => render(state.p),
      scrollTrigger: {
        trigger: showcase,
        start: "top top",
        // ~1.15 screen-heights of scrolling per project
        end: () => "+=" + Math.round(window.innerHeight * 1.15 * N),
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: measureShowcase,
      },
    });
    showcaseST = tween.scrollTrigger;
    return () => {
      showcaseST = null;
    };
  });
}

// "View Details" in the showcase
$("#sc-details").addEventListener("click", (e) => openDetails(+e.currentTarget.dataset.index || 0));

/* =========================================================
   WORK STACK — mobile / reduced motion cards
   ========================================================= */
const stack = $("#work-stack");
PROJECTS.forEach((p, i) => {
  const card = document.createElement("article");
  card.className = "m-card";
  card.style.setProperty("--c", p.color);
  card.innerHTML = `
    <div class="browser">
      <div class="browser__bar">
        <span class="browser__dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <div class="browser__url"><span>${prettyUrl(p.url)}</span></div>
        <span aria-hidden="true"></span>
      </div>
      <div class="m-card__viewport"></div>
    </div>
    <span class="m-card__num">${pad(i + 1)} / ${pad(N)}</span>
    <p class="showcase__type">${p.type}</p>
    <h3>${p.name}</h3>
    <p>${p.description}</p>
    <ul class="tags">${p.stack.map((t) => `<li>${t}</li>`).join("")}</ul>
    <div class="showcase__ctas">
      <a class="btn btn--accent" href="${p.url}" target="_blank" rel="noopener" aria-label="Visit ${p.name} live site (opens in a new tab)">Visit Live Site <span aria-hidden="true">↗</span></a>
      <button class="btn btn--ghost" type="button" aria-label="View details for ${p.name}">View Details</button>
    </div>`;
  const vp = $(".m-card__viewport", card);
  // Phones get the mobile screenshot; tablets the desktop one
  const kind = window.innerWidth < 640 ? "mobile" : "desktop";
  const media = createMedia(p, kind, { onLoad: () => sizeAutoScroll(vp) });
  vp.appendChild(media);
  $("button", card).addEventListener("click", () => openDetails(i));
  stack.appendChild(card);
});

// Gentle auto-scroll: shift = how far the screenshot can travel
function sizeAutoScroll(vp) {
  const m = vp.firstChild;
  if (!m || m.tagName === "VIDEO") return;
  const shift = Math.max(0, m.offsetHeight - vp.clientHeight);
  vp.style.setProperty("--shift", shift);
  // Slower for taller pages so it always feels calm
  m.style.animationDuration = `${clamp(shift / 120, 8, 26)}s`;
  vp.classList.toggle("is-auto", shift > 0 && !reducedMotion);
}
// Only animate cards that are on screen (saves battery)
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.target.classList.toggle("in-view", e.isIntersecting)),
  { threshold: 0.25 }
);
$$(".m-card__viewport").forEach((vp) => io.observe(vp));

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    $$(".m-card__viewport").forEach(sizeAutoScroll);
    measureShowcase();
  }, 200);
});

/* =========================================================
   Details modal
   ========================================================= */
const modal = $("#project-modal");
function openDetails(i) {
  const p = PROJECTS[i];
  $("#modal-type").textContent = p.type;
  $("#modal-title").textContent = p.name;
  $("#modal-desc").textContent = p.description;
  $("#modal-highlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
  $("#modal-tags").innerHTML = p.stack.map((t) => `<li>${t}</li>`).join("");
  $("#modal-live").href = p.url;
  modal.showModal();
  lenis && lenis.stop();
}
modal.addEventListener("close", () => lenis && lenis.start());
$(".modal__close", modal).addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close(); // click on backdrop
});

/* =========================================================
   Section reveals + process stacking cards
   ========================================================= */
if (hasGSAP && !reducedMotion) {
  ScrollTrigger.batch(".reveal", {
    start: "top 88%",
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }),
  });

  // Process: each card shrinks and dims slightly as the next one stacks on top
  const pcards = $$(".pcard");
  pcards.forEach((card, i) => {
    const next = pcards[i + 1];
    if (!next) return;
    gsap.to(card.querySelector(".pcard__inner"), {
      scale: 0.92 + i * 0.015,
      "--dim": 0.22,
      ease: "none",
      scrollTrigger: { trigger: next, start: "top bottom", end: "top 25%", scrub: true },
    });
  });
  // Mark a card as "in view" so its little visual animates in
  pcards.forEach((card) =>
    ScrollTrigger.create({ trigger: card, start: "top 70%", onEnter: () => card.classList.add("is-in") })
  );
} else {
  $$(".pcard").forEach((c) => c.classList.add("is-in"));
}

/* =========================================================
   Microinteractions: magnetic buttons, card spotlight
   ========================================================= */
if (finePointer && !reducedMotion && hasGSAP) {
  $$(".magnetic").forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.3);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
    });
  });

  $$(".service").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--sx", `${e.clientX - r.left}px`);
      card.style.setProperty("--sy", `${e.clientY - r.top}px`);
    });
  });
}

/* =========================================================
   Contact form — Formspree or mailto fallback
   ========================================================= */
const form = $("#contact-form");
const statusEl = $("#form-status");
function setStatus(msg, type) {
  statusEl.textContent = msg;
  statusEl.className = "form__status" + (type ? ` is-${type}` : "");
}
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (form.elements._gotcha?.value) return; // bot

  // Validate
  let firstBad = null;
  $$("[required]", form).forEach((f) => {
    const bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
    f.closest(".field").classList.toggle("has-error", bad);
    f.setAttribute("aria-invalid", String(bad));
    if (bad && !firstBad) firstBad = f;
  });
  if (firstBad) {
    setStatus("Please fill in your name, a valid email, the project type and a short message.", "err");
    firstBad.focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  delete data._gotcha;
  const btn = $("button[type=submit]", form);

  // Sends in the background — never opens the visitor's email app.
  // Uses Formspree if an ID is set, otherwise FormSubmit (no account needed).
  const endpoint = CONFIG.formspreeId
    ? `https://formspree.io/f/${CONFIG.formspreeId}`
    : `https://formsubmit.co/ajax/${CONFIG.email}`;
  const payload = CONFIG.formspreeId
    ? data
    : {
        ...data,
        _subject: `New project enquiry: ${data.project_type} (${data.name})`,
        _replyto: data.email,
        _template: "table",
        _captcha: "false",
      };

  btn.disabled = true;
  setStatus("Sending…");

  // The mail service can take minutes to answer. The request keeps running in
  // the background (keepalive survives the visitor leaving the page), but the
  // visitor only waits up to FAST_MS: a real error before then is shown,
  // otherwise the message is treated as sent.
  const FAST_MS = 4000;
  const request = fetch(endpoint, {
    method: "POST",
    keepalive: true,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(async (res) => {
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.success === "false" || json.success === false) {
      throw new Error(json.message || json.error || `HTTP ${res.status}`);
    }
  });
  request.catch((err) => console.error("Contact form (background) error:", err));

  try {
    await Promise.race([request, new Promise((r) => setTimeout(r, FAST_MS))]);
    form.reset();
    setStatus("Thanks! Your message has been sent. I'll reply within 24 hours.", "ok");
  } catch (err) {
    console.error("Contact form error:", err);
    const msg = String(err && err.message || "");
    if (/activat/i.test(msg)) {
      setStatus("Form not activated yet: check the inbox (and spam) of " + CONFIG.email + " for the FormSubmit 'Activate Form' email, click it, then try again.", "err");
    } else if (location.protocol === "file:" || /web server|html file/i.test(msg)) {
      setStatus("The form only works when the site is opened from a web address (http/https), not as a local file.", "err");
    } else {
      setStatus(`Something went wrong${msg ? ` (${msg})` : ""}. Please email me directly at ${CONFIG.email}.`, "err");
    }
  } finally {
    btn.disabled = false;
  }
});
$$("input, select, textarea", form).forEach((f) =>
  f.addEventListener("input", () => f.closest(".field")?.classList.remove("has-error"))
);

/* Footer year */
$("#year").textContent = new Date().getFullYear();

// Recalculate trigger positions once fonts and images have settled
if (hasGSAP) {
  window.addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
}
