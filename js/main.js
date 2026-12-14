// ---------------------------------------------------------------
// Content. To add a work: export assets/work/<slug>-1600.webp and
// <slug>-800.webp (16:9), then add a line below.
// "Redesign · <Channel>" = self-initiated redesign, "Concept" = own concept.
// Source files live in works/single (not published). Grid rhythm: rows of 2, then 3.
// ---------------------------------------------------------------
const WORK = [
  { slug: "just-1-folder",        title: "Just 1 Folder",               meta: "Redesign · Grace Leung" },
  { slug: "nvidia-puppet-master", title: "NVIDIA",                      meta: "Concept" },
  { slug: "claude-os",            title: "The New Claude OS",           meta: "Redesign · Chase AI" },
  { slug: "something-on-board",   title: "Something On Board",          meta: "Redesign · Bhankas Podcast" },
  { slug: "i-almost-died",        title: "I Almost Died",               meta: "Concept" },
  { slug: "inside-openai",        title: "Inside OpenAI",               meta: "Concept" },
  { slug: "i-hired-grok",         title: "I Hired Grok",                meta: "Redesign · Sabrina Ramonov" },
  { slug: "insane-combo",         title: "Insane Combo",                meta: "Redesign · AI Jason" },
  { slug: "price-of-parenthood",  title: "The Price of Parenthood",     meta: "Concept" },
  { slug: "1-in-4-million",       title: "1 in 4,000,000",              meta: "Concept" },
  { slug: "100m-diamond",         title: "$100,000,000",                meta: "Concept" },
  { slug: "moomin-winter",        title: "Moomintroll: Winter's Warmth", meta: "Redesign · Gab Smolders" },
  { slug: "fast-food-battle",     title: "Fast Food Battle",            meta: "Concept" },
  { slug: "too-expensive",        title: "Too Expensive",               meta: "Concept" },
  { slug: "i-fired-my-editor",    title: "I Fired My Editor",           meta: "Concept" },
  { slug: "us-china-ai",          title: "US and China AI Domination?", meta: "Concept" },
  { slug: "24h-rich",             title: "24H Rich",                    meta: "Concept" },
  { slug: "no-limits",            title: "No Limits",                   meta: "Concept" },
  { slug: "dark-corridor",        title: "The Corridor",                meta: "Concept" },
  { slug: "sonic",                title: "Sonic",                       meta: "Concept" },
  { slug: "7-days-to-hours",      title: "7 Days → Hours",              meta: "Concept" },
  { slug: "resume-rejected",      title: "С таким не берут",            meta: "Concept · Russian" },
];

// The work the page "dives into" under the hero, with a dark tone of its key colour
const HERO = Object.assign(WORK.find(w => w.slug === "nvidia-puppet-master"), { color: "#121d0e" });

// Portrait retouching: before/after pairs from works/retouch/pairs, aligned and cropped 4:5 on export
const RETOUCH = ["office", "podcast", "gab"];

// Row sizes 2, 3, 2, 3… with no single orphan at the end (e.g. 19 → 2,3,2,3,2,3,2,2)
function rowSizes(n) {
  const rows = []; let next = 2;
  while (n > 0) {
    let size = n === 4 ? 2 : n === 3 ? 3 : Math.min(next, n);
    rows.push(size); n -= size; next = next === 2 ? 3 : 2;
  }
  return rows;
}

const MAKEOVERS = [
  {
    name: "Grace Leung",
    views: 420000,
    original: "assets/makeovers/grace-original.webp",
    redesign: "assets/work/just-1-folder-1600.webp",
    desc: "Simplified a busy composition by bringing three AI tools together in one visual metaphor. A larger portrait and a clearer headline make the idea easier to grasp at a glance.",
  },
  {
    name: "Sabrina Ramonov",
    views: 310000,
    original: "assets/makeovers/sabrina-original.webp",
    redesign: "assets/work/i-hired-grok-1600.webp",
    desc: "Preserved the original concept while refining the portrait, simplifying the background and turning flat icons into tactile 3D characters for a more premium, playful look.",
  },
  {
    name: "Chase AI",
    views: 260000,
    original: "assets/makeovers/chase-original.webp",
    redesign: "assets/work/claude-os-1600.webp",
    desc: "Replaced abstract interface graphics with a recognizable Claude symbol and an expressive portrait. Strengthened product recognition, emotional engagement and headline readability.",
  },
  {
    name: "Bhankas Podcast",
    views: 180000,
    original: "assets/makeovers/bhankas-original.webp",
    redesign: "assets/work/something-on-board-1600.webp",
    desc: "Made the hosts part of the story rather than secondary elements. Replaced explicit horror imagery with cinematic suspense and a mysterious scene that invites curiosity.",
  },
];

// ---------- gallery ----------
const grid = document.getElementById("grid");

const GALLERY = WORK.filter(w => w !== HERO);
const perRow = rowSizes(GALLERY.length).flatMap(size => Array(size).fill(size));

// on small screens, collapse the grid after this work and reveal the rest on tap
const CUTOFF = GALLERY.findIndex(w => w.slug === "too-expensive");
GALLERY.forEach((w, i) => {
  const el = document.createElement("article");
  // the first row is on the first screen: no reveal animation there
  el.className = `card card--${perRow[i]}up` + (i < 2 ? "" : " reveal") + (CUTOFF >= 0 && i > CUTOFF ? " card--extra" : "");
  el.innerHTML = `
    <button class="card__media" aria-label="Open ${w.title}">
      <img src="assets/work/${w.slug}-800.webp"
           srcset="assets/work/${w.slug}-800.webp 800w, assets/work/${w.slug}-1600.webp 1600w"
           sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, ${Math.round(100 / perRow[i])}vw"
           alt="${w.title} — YouTube thumbnail" width="1600" height="900"
           ${i < 2 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
      <span class="card__label" aria-hidden="true">${w.title}<span class="muted">${w.meta}</span></span>
    </button>`;
  el.querySelector("button").addEventListener("click", () => openLightbox(WORK.indexOf(w)));
  grid.appendChild(el);
  if (CUTOFF >= 0 && i === CUTOFF) {
    const more = document.createElement("button");
    more.type = "button";
    more.className = "more-works";
    more.innerHTML = `More works <span aria-hidden="true">↓</span>`;
    more.addEventListener("click", () => { grid.classList.add("show-all"); more.remove(); });
    grid.appendChild(more);
  }
});

// ---------- before / after (paired two-up); views graph kept but paused ----------
const SHOW_CHART = false; // graph on hold — keep the code to bring it back later
const list = document.getElementById("makeovers-list");
const fmtViews = n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + "M" : Math.round(n / 1e3) + "K";
const CURVE = "M0,58 C22,52 36,42 52,30 C70,17 86,9 100,4";
MAKEOVERS.forEach(m => {
  const el = document.createElement("article");
  el.className = "makeover reveal";
  const chartHTML = `
    <div class="chart" aria-hidden="true">
      <div class="chart__head"><span class="chart__label">Views</span><span class="chart__num">0</span></div>
      <svg class="chart__svg" viewBox="0 0 100 60" preserveAspectRatio="none">
        <g class="chart__grow">
          <path class="chart__area" d="${CURVE} L100,60 L0,60 Z"/>
          <path class="chart__line" d="${CURVE}" vector-effect="non-scaling-stroke"/>
        </g>
      </svg>
      <span class="chart__foot muted">Illustrative</span>
    </div>`;
  el.innerHTML = `
    <div class="makeover__left">
      <h3 class="makeover__name">${m.name}</h3>
      <div class="makeover__media">
        <div class="compare compare--makeover">
          <img src="${m.redesign}" alt="${m.name} — redesign" width="1600" height="900" loading="lazy" decoding="async">
          <img class="compare__before" src="${m.original}" alt="${m.name} — original thumbnail" width="1600" height="900" loading="lazy" decoding="async">
          <div class="compare__handle"></div>
          <input type="range" min="0" max="100" value="50" step="0.5" aria-label="Compare original and redesign for ${m.name}">
          <span class="compare__tag compare__tag--before">Before</span>
          <span class="compare__tag compare__tag--after">After</span>
        </div>
      </div>
      <p class="makeover__desc muted">${m.desc}</p>
    </div>
    ${SHOW_CHART ? chartHTML : ""}`;
  const box = el.querySelector(".compare");
  const chart = el.querySelector(".chart");
  const num = chart && chart.querySelector(".chart__num");
  const base = Math.round(m.views * 0.15);
  const update = v => {
    const p = v / 100;
    box.style.setProperty("--pos", v + "%");
    // hide the unneeded tag once the relevant image is >= 60% open
    box.classList.toggle("at-after", v <= 40);
    box.classList.toggle("at-before", v >= 60);
    if (chart) { chart.style.setProperty("--g", p.toFixed(3)); num.textContent = fmtViews(base + (m.views - base) * p); }
  };
  const input = el.querySelector("input");
  input.addEventListener("input", e => update(+e.target.value));
  input.value = 50;
  update(50);
  list.appendChild(el);
});

// ---------- portrait retouching: same slider, frames aligned in export ----------
const retouchList = document.getElementById("retouch-list");
RETOUCH.forEach((id, i) => {
  const el = document.createElement("figure");
  el.className = "pair reveal";
  el.innerHTML = `
    <div class="compare compare--portrait">
      <img src="assets/retouch/${id}-after.webp" alt="Portrait after retouching" width="4" height="5" loading="lazy" decoding="async">
      <img class="compare__before" src="assets/retouch/${id}-before.webp" alt="Portrait before retouching" loading="lazy" decoding="async">
      <div class="compare__handle"></div>
      <input type="range" min="0" max="100" value="50" step="0.5" aria-label="Compare portrait ${i + 1} before and after retouching">
      <span class="compare__tag compare__tag--before">Before</span>
      <span class="compare__tag compare__tag--after">After</span>
    </div>`;
  const box = el.querySelector(".compare");
  el.querySelector("input").addEventListener("input", e => {
    const v = +e.target.value;
    box.style.setProperty("--pos", v + "%");
    box.classList.toggle("at-after", v <= 40);
    box.classList.toggle("at-before", v >= 60);
  });
  retouchList.appendChild(el);
});

// ---------- reel: scroll immersion into one hero work ----------
// The page takes a dark tone of the work's key colour while you're inside it.
const reel = document.getElementById("reel");
const frame = document.getElementById("reel-frame");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;

const heroImg = new Image();
heroImg.src = `assets/work/${HERO.slug}-1600.webp`;
heroImg.alt = `${HERO.title} — YouTube thumbnail`;
heroImg.decoding = "async";
heroImg.fetchPriority = "high";
frame.appendChild(heroImg);
frame.addEventListener("click", () => openLightbox(WORK.indexOf(HERO)));

const ease = t => 1 - Math.pow(1 - t, 3);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const mobileReel = matchMedia("(max-width: 640px)");

function updateReel() {
  if (mobileReel.matches) return; // mobile uses a simple zoom-in reveal instead of the sticky scroll
  const vh = innerHeight;
  const rect = reel.getBoundingClientRect();
  const p = clamp(-rect.top / (reel.offsetHeight - vh), 0, 1);

  // the frame grows from a framed card to full width, then holds for a moment
  const g = reduceMotion ? 1 : ease(clamp(p / 0.75, 0, 1));
  const s0 = innerWidth < 640 ? 0.84 : 0.6;
  const ty0 = -(vh - frame.offsetHeight) / 2;     // the small frame sits at the top of the stage
  frame.style.setProperty("--s", (s0 + (1 - s0) * g).toFixed(4));
  frame.style.setProperty("--ty", `${(ty0 * (1 - g)).toFixed(1)}px`);

  const immersed = g > 0.5 && rect.bottom > vh * 0.5;
  root.style.setProperty("--bg-live", immersed ? HERO.color : "");
}
let ticking = false;
addEventListener("scroll", () => {
  if (!ticking) { requestAnimationFrame(() => { updateReel(); ticking = false; }); ticking = true; }
}, { passive: true });
addEventListener("resize", updateReel);
updateReel();

// ---------- reveal on scroll ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
}, { rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
// mobile: zoom the reel thumbnail in once when it scrolls into view
if (mobileReel.matches) { if (reduceMotion) frame.classList.add("is-in"); else io.observe(frame); }

// ---------- services: thumbnail follows the cursor ----------
const svcList = document.querySelector(".services");
if (svcList && matchMedia("(hover: hover)").matches) {
  const preview = document.createElement("img");
  preview.className = "svc-preview";
  preview.alt = "";
  preview.decoding = "async";
  document.body.appendChild(preview);
  let mx = null, my = null; // last known cursor position in the viewport
  const showAt = li => {
    if (li && li.dataset.img && mx != null) {
      if (preview.getAttribute("src") !== li.dataset.img) preview.src = li.dataset.img;
      preview.style.setProperty("--rot", li.dataset.rot || "-3deg");
      preview.style.left = mx + "px";
      preview.style.top = my + "px";
      preview.classList.add("is-on");
    } else {
      preview.classList.remove("is-on");
    }
  };
  // moving the cursor over the list: follow it
  svcList.addEventListener("pointermove", e => {
    mx = e.clientX; my = e.clientY;
    showAt(e.target.closest("li"));
  }, { passive: true });
  svcList.addEventListener("pointerleave", () => preview.classList.remove("is-on"));
  // remember the cursor even when it's not moving, so scroll can reuse it
  addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  // scrolling with a still cursor: re-check which row sits under it (at the real cursor spot, not the corner)
  let navTick = false;
  addEventListener("scroll", () => {
    if (mx == null || navTick) return;
    navTick = true;
    requestAnimationFrame(() => {
      navTick = false;
      const el = document.elementFromPoint(mx, my);
      showAt(el && el.closest ? el.closest(".services li") : null);
    });
  }, { passive: true });
}
// mobile: no cursor preview, so show each row's thumbnail inline under its text
if (svcList && matchMedia("(max-width: 640px)").matches) {
  svcList.querySelectorAll("li").forEach(li => {
    if (!li.dataset.img) return;
    const img = document.createElement("img");
    img.className = "svc-thumb";
    img.src = li.dataset.img;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    li.appendChild(img);
  });
}

// ---------- statement: stays yellow until it scrolls off the top into the black ----------
const statement = document.querySelector(".statement");
if (statement) {
  let ticking2 = false;
  const litStatement = () => {
    const r = statement.getBoundingClientRect();
    // yellow once it has entered, and held until its bottom edge leaves the top of the screen
    statement.classList.toggle("is-lit", r.top < innerHeight * 0.55 && r.bottom > 0);
  };
  addEventListener("scroll", () => {
    if (!ticking2) { requestAnimationFrame(() => { litStatement(); ticking2 = false; }); ticking2 = true; }
  }, { passive: true });
  addEventListener("resize", litStatement);
  litStatement();
}

// ---------- statement: infinite thumbnail marquee ----------
const marquee = document.getElementById("marquee-track");
if (marquee) {
  const row = WORK.map(w => `<div class="marquee__item"><img src="assets/work/${w.slug}-800.webp" alt="" loading="lazy" decoding="async"></div>`).join("");
  marquee.innerHTML = row + row; // duplicate for a seamless -50% loop
  marquee.style.setProperty("--dur", (WORK.length * 3.2).toFixed(0) + "s");
}

// ---------- flashing words: colour + random weight ("curiosity", "impossible") ----------
const makeFlash = (el) => {
  if (!el || reduceMotion) return;
  const colors = ["#c2ff1f", "#ff4b3e", "#ff8a1f", "#3da9ff", "#b06bff", "#ffffff"];
  // lock the word's width at its heaviest weight so the rest of the line never shifts
  const lockWidth = () => {
    el.style.width = "auto";
    const prev = el.style.fontWeight;
    el.style.fontWeight = "700";
    const w = el.getBoundingClientRect().width;
    el.style.fontWeight = prev;
    el.style.width = Math.ceil(w) + "px";
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(lockWidth);
  addEventListener("resize", lockWidth);
  let last = -1;
  setInterval(() => {
    let c; do { c = Math.floor(Math.random() * colors.length); } while (c === last);
    last = c;
    el.style.color = colors[c];
    el.style.fontWeight = 300 + Math.floor(Math.random() * 5) * 100; // 300–700
  }, 560);
};
makeFlash(document.getElementById("hero-flash"));
makeFlash(document.getElementById("contact-flash"));

// ---------- "What I do?" — the question mark flashes colour only (weight unchanged) ----------
const q = document.getElementById("services-flash");
if (q && !reduceMotion) {
  const qColors = ["#c2ff1f", "#ff4b3e", "#ff8a1f", "#3da9ff", "#b06bff", "#ffd60a", "#ffffff"];
  let lastQ = -1;
  setInterval(() => {
    let c; do { c = Math.floor(Math.random() * qColors.length); } while (c === lastQ);
    lastQ = c;
    q.style.color = qColors[c];
  }, 560);
}

// ---------- lightbox ----------
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbTitle = document.getElementById("lightbox-title");
const lbMeta = document.getElementById("lightbox-meta");
let lbIndex = 0;

function show(i) {
  lbIndex = (i + WORK.length) % WORK.length;
  const w = WORK[lbIndex];
  lbImg.src = `assets/work/${w.slug}-1600.webp`;
  lbImg.alt = `${w.title} — YouTube thumbnail`;
  lbTitle.textContent = w.title;
  lbMeta.textContent = w.meta;
}
function openLightbox(i) { show(i); lb.showModal(); }

lb.querySelector("[data-close]").addEventListener("click", () => lb.close());
lb.querySelector("[data-prev]").addEventListener("click", () => show(lbIndex - 1));
lb.querySelector("[data-next]").addEventListener("click", () => show(lbIndex + 1));
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
document.addEventListener("keydown", e => {
  if (!lb.open) return;
  if (e.key === "ArrowLeft") show(lbIndex - 1);
  if (e.key === "ArrowRight") show(lbIndex + 1);
});

// ---------- header: border appears on scroll ----------
const navEl = document.querySelector(".nav");
if (navEl) {
  const onNavScroll = () => navEl.classList.toggle("is-scrolled", scrollY > 8);
  addEventListener("scroll", onNavScroll, { passive: true });
  onNavScroll();
}

// ---------- mobile burger menu ----------
const burger = document.getElementById("nav-burger");
if (burger && navEl) {
  const setMenu = open => {
    navEl.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  };
  burger.addEventListener("click", () => setMenu(!navEl.classList.contains("menu-open")));
  navEl.querySelectorAll(".nav__links a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", e => {
    if (navEl.classList.contains("menu-open") && !navEl.contains(e.target)) setMenu(false);
  });
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
}
