/* @ds-bundle: {"format":4,"namespace":"Portfolio_89bad4","components":[],"sourceHashes":{"archive/main.js":"d3b5f154371c","main.js":"6fe48988bcfe","ui_kits/portfolio/app.jsx":"b7de8f75b9d7","ui_kits/portfolio/components.jsx":"a82b2e879af4","ui_kits/portfolio/screens.jsx":"78c86409c716"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.Portfolio_89bad4 = window.Portfolio_89bad4 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// archive/main.js
try { (() => {
/* ==========================================================================
   Lance Sisante — Portfolio
   Vanilla JS: project list, smooth scroll, nav highlight, reveal-on-scroll,
   cursor follower, contact form, live clock.
   ========================================================================== */

/* ---------------- CONFIG — paste your Formspree form ID here ------------- */
// 1. Sign up at https://formspree.io with sisantelance@gmail.com (free tier).
// 2. Create a new form, copy the endpoint URL it gives you (looks like
//    https://formspree.io/f/abcdwxyz).
// 3. Paste it below, replacing the placeholder. Save. That's it — form is live.
// If you leave the placeholder, the form falls back to opening the user's mail
// client with the message pre-filled.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

/* ---------------- Projects (edit me) -------------------------------------- */
const PROJECTS = [{
  name: "Campus Event Booking",
  role: "full-stack",
  tech: ["Python", "MySQL", "JS"],
  year: "2024",
  href: "https://github.com/Lanzcyyy",
  summary: "Web app that lets students reserve campus venues for org events. Admin approval flow + email notifications."
}, {
  name: "Inventory Tracker",
  role: "back-end",
  tech: ["Python", "MySQL"],
  year: "2024",
  href: "https://github.com/Lanzcyyy",
  summary: "Small-business inventory system with stock-in / stock-out logging and low-stock alerts."
}, {
  name: "Restaurant Menu Site",
  role: "front-end",
  tech: ["HTML", "CSS", "JS"],
  year: "2023",
  href: "https://github.com/Lanzcyyy",
  summary: "Static menu and ordering page for a local restaurant. Responsive, no framework, fast on mobile."
}, {
  name: "Task Manager (PWA)",
  role: "personal",
  tech: ["HTML", "CSS", "JS"],
  year: "2023",
  href: "https://github.com/Lanzcyyy",
  summary: "Daily task tracker with offline support and localStorage. Built to learn the modern browser APIs."
}];

/* ---------------- Render project list ------------------------------------- */
(function renderProjects() {
  const list = document.getElementById("proj-list");
  if (!list) return;
  list.innerHTML = PROJECTS.map((p, i) => `
    <a href="${p.href}" target="_blank" rel="noreferrer" class="proj-row reveal" style="--d:${i * 60}ms">
      <span class="proj-row__idx">${String(i + 1).padStart(2, "0")}</span>
      <div class="proj-row__main">
        <span class="proj-row__name">${p.name} — <em>${p.role}</em></span>
        <p class="proj-row__summary">${p.summary}</p>
        <div class="proj-row__tags">
          ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
      </div>
      <span class="proj-row__year">${p.year}</span>
      <span class="proj-row__arrow">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
        </svg>
      </span>
    </a>
  `).join("");
})();

/* ---------------- Reveal on scroll ---------------------------------------- */
(function reveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    });
  }, {
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.05
  });
  els.forEach(el => io.observe(el));
})();

/* ---------------- Nav state ----------------------------------------------- */
(function navState() {
  const nav = document.getElementById("nav");
  const links = document.querySelectorAll(".nav__link");
  const sectionIds = ["home", "stack", "work", "about"];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 16);
    const y = window.scrollY + 120;
    let active = "home";
    for (const s of sections) {
      if (s.offsetTop <= y) active = s.id;
    }
    links.forEach(l => {
      l.classList.toggle("is-active", l.dataset.section === active);
    });
  };
  onScroll();
  window.addEventListener("scroll", onScroll, {
    passive: true
  });
})();

/* ---------------- Cursor follower ----------------------------------------- */
(function cursor() {
  if (matchMedia("(hover: none), (pointer: coarse)").matches) return;
  const dot = document.getElementById("cursor");
  if (!dot) return;
  const pos = {
    x: -50,
    y: -50
  };
  const target = {
    x: -50,
    y: -50
  };
  window.addEventListener("mousemove", e => {
    target.x = e.clientX;
    target.y = e.clientY;
  });
  const loop = () => {
    pos.x += (target.x - pos.x) * 0.18;
    pos.y += (target.y - pos.y) * 0.18;
    dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  };
  loop();
  const hoverables = "a, button, input, textarea, .proj-row, .stack-card";
  document.addEventListener("mouseover", e => {
    if (e.target.closest(hoverables)) dot.classList.add("is-hover");
  });
  document.addEventListener("mouseout", e => {
    if (e.target.closest(hoverables)) dot.classList.remove("is-hover");
  });
})();

/* ---------------- Contact form (Formspree + mailto fallback) -------------- */
(function contactForm() {
  const form = document.getElementById("contact-form");
  const btn = document.getElementById("submit-btn");
  if (!form || !btn) return;
  const label = btn.querySelector(".btn__label");
  const setBtn = (text, cls) => {
    label.textContent = text;
    btn.classList.remove("is-sent", "is-error");
    if (cls) btn.classList.add(cls);
  };
  const reset = (delay = 4000) => {
    setTimeout(() => {
      setBtn("Send message", null);
      btn.disabled = false;
    }, delay);
  };
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name || !data.email || !data.message) return;

    // No endpoint configured yet — fall back to mailto so the form still works.
    if (!FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      const subject = encodeURIComponent(`Portfolio enquiry — ${data.name}`);
      const body = encodeURIComponent(`From: ${data.name} <${data.email}>\n\n${data.message}`);
      window.location.href = `mailto:sisantelance@gmail.com?subject=${subject}&body=${body}`;
      setBtn("Opening mail…", "is-sent");
      reset(3000);
      return;
    }
    btn.disabled = true;
    setBtn("Sending…", null);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        setBtn("Sent — thank you", "is-sent");
        form.reset();
        reset(4000);
      } else {
        const json = await res.json().catch(() => ({}));
        console.error("Formspree error", res.status, json);
        setBtn("Couldn't send — try email", "is-error");
        reset(5000);
      }
    } catch (err) {
      console.error("Network error", err);
      setBtn("Network error — try email", "is-error");
      reset(5000);
    }
  });
})();

/* ---------------- Live clock (Manila / Laguna) ---------------------------- */
(function clock() {
  const el = document.getElementById("clock");
  if (!el) return;
  const tick = () => {
    const d = new Date();
    const time = d.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Manila"
    });
    el.textContent = `${time} LAGUNA`;
  };
  tick();
  setInterval(tick, 30 * 1000);
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "archive/main.js", error: String((e && e.message) || e) }); }

// main.js
try { (() => {
/* ==========================================================================
   Lance Sisante — Portfolio v2
   Vanilla JS: theme toggle, projects, certifications, reveal-on-scroll,
   nav highlight, cursor follower, contact form, live clock.
   ========================================================================== */

/* ---------------- CONFIG — paste your Formspree form ID here ------------- */
// 1. Sign up at https://formspree.io with sisantelance@gmail.com (free tier).
// 2. Create a new form, copy the endpoint URL it gives you (looks like
//    https://formspree.io/f/abcdwxyz).
// 3. Paste it below, replacing the placeholder. Save. That's it — form is live.
// If you leave the placeholder, the form falls back to opening the user's mail
// client with the message pre-filled.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

/* ---------------- Theme (light / dark) ------------------------------------ */
(function theme() {
  const KEY = "ls-theme";
  const root = document.documentElement;
  const saved = localStorage.getItem(KEY);
  if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(KEY, next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#121009" : "#FAF6EF");
  });
})();

/* ---------------- Projects (edit me) -------------------------------------- */
const PROJECTS = [{
  name: "Campus Event Booking",
  role: "full-stack",
  tech: ["Python", "MySQL", "JS"],
  year: "2024",
  href: "https://github.com/Lanzcyyy",
  summary: "Web app that lets students reserve campus venues for org events. Admin approval flow + email notifications."
}, {
  name: "Inventory Tracker",
  role: "back-end",
  tech: ["Python", "MySQL"],
  year: "2024",
  href: "https://github.com/Lanzcyyy",
  summary: "Small-business inventory system with stock-in / stock-out logging and low-stock alerts."
}, {
  name: "Restaurant Menu Site",
  role: "front-end",
  tech: ["HTML", "CSS", "JS"],
  year: "2023",
  href: "https://github.com/Lanzcyyy",
  summary: "Static menu and ordering page for a local restaurant. Responsive, no framework, fast on mobile."
}, {
  name: "Task Manager (PWA)",
  role: "personal",
  tech: ["HTML", "CSS", "JS"],
  year: "2023",
  href: "https://github.com/Lanzcyyy",
  summary: "Daily task tracker with offline support and localStorage. Built to learn the modern browser APIs."
}];

/* ---------------- Certifications (edit me) --------------------------------
   Add a new object per cert. `image` is optional — drop the file into
   assets/certs/ and reference it here. ------------------------------------ */
const CERTS = [{
  name: "Amazon Connect Chat and Messaging Fundamentals",
  issuer: "AWS Training & Certification",
  date: "May 2026",
  image: "assets/certs/aws-connect-chat.jpg"
}];

/* ---------------- Render project list ------------------------------------- */
(function renderProjects() {
  const list = document.getElementById("proj-list");
  if (!list) return;
  list.innerHTML = PROJECTS.map((p, i) => `
    <a href="${p.href}" target="_blank" rel="noreferrer" class="proj-row reveal" style="--d:${i * 60}ms">
      <span class="proj-row__idx">${String(i + 1).padStart(2, "0")}</span>
      <div class="proj-row__main">
        <span class="proj-row__name">${p.name} <em>/ ${p.role}</em></span>
        <p class="proj-row__summary">${p.summary}</p>
        <div class="proj-row__tags">
          ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
      </div>
      <span class="proj-row__year">${p.year}</span>
      <span class="proj-row__arrow">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline>
        </svg>
      </span>
    </a>
  `).join("");
})();

/* ---------------- Render certifications ----------------------------------- */
(function renderCerts() {
  const grid = document.getElementById("cert-grid");
  if (!grid) return;
  grid.innerHTML = CERTS.map((c, i) => `
    <article class="cert-card reveal" style="--d:${i * 80}ms">
      ${c.image ? `
      <div class="cert-card__media">
        <img src="${c.image}" alt="${c.name} — certificate" loading="lazy" />
      </div>` : ""}
      <div class="cert-card__body">
        <span class="cert-card__issuer">${c.issuer}</span>
        <h3 class="cert-card__name">${c.name}</h3>
        <span class="cert-card__date">Completed · ${c.date}</span>
      </div>
    </article>
  `).join("");
})();

/* ---------------- Reveal on scroll ---------------------------------------- */
(function reveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    });
  }, {
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.05
  });
  els.forEach(el => io.observe(el));
})();

/* ---------------- Nav state ----------------------------------------------- */
(function navState() {
  const links = document.querySelectorAll(".nav__link");
  const sectionIds = ["home", "stack", "work", "certs", "about"];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  const onScroll = () => {
    const y = window.scrollY + 140;
    let active = "home";
    for (const s of sections) {
      if (s.offsetTop <= y) active = s.id;
    }
    links.forEach(l => {
      l.classList.toggle("is-active", l.dataset.section === active);
    });
  };
  onScroll();
  window.addEventListener("scroll", onScroll, {
    passive: true
  });
})();

/* ---------------- Cursor follower ----------------------------------------- */
(function cursor() {
  if (matchMedia("(hover: none), (pointer: coarse)").matches) return;
  const dot = document.getElementById("cursor");
  if (!dot) return;
  const pos = {
    x: -50,
    y: -50
  };
  const target = {
    x: -50,
    y: -50
  };
  window.addEventListener("mousemove", e => {
    target.x = e.clientX;
    target.y = e.clientY;
  });
  const loop = () => {
    pos.x += (target.x - pos.x) * 0.18;
    pos.y += (target.y - pos.y) * 0.18;
    dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  };
  loop();
  const hoverables = "a, button, input, textarea, .proj-row, .bento-card, .cert-card";
  document.addEventListener("mouseover", e => {
    if (e.target.closest(hoverables)) dot.classList.add("is-hover");
  });
  document.addEventListener("mouseout", e => {
    if (e.target.closest(hoverables)) dot.classList.remove("is-hover");
  });
})();

/* ---------------- Contact form (Formspree + mailto fallback) -------------- */
(function contactForm() {
  const form = document.getElementById("contact-form");
  const btn = document.getElementById("submit-btn");
  if (!form || !btn) return;
  const label = btn.querySelector(".btn__label");
  const setBtn = (text, cls) => {
    label.textContent = text;
    btn.classList.remove("is-sent", "is-error");
    if (cls) btn.classList.add(cls);
  };
  const reset = (delay = 4000) => {
    setTimeout(() => {
      setBtn("Send message", null);
      btn.disabled = false;
    }, delay);
  };
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name || !data.email || !data.message) return;

    // No endpoint configured yet — fall back to mailto so the form still works.
    if (!FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      const subject = encodeURIComponent(`Portfolio enquiry — ${data.name}`);
      const body = encodeURIComponent(`From: ${data.name} <${data.email}>\n\n${data.message}`);
      window.location.href = `mailto:sisantelance@gmail.com?subject=${subject}&body=${body}`;
      setBtn("Opening mail…", "is-sent");
      reset(3000);
      return;
    }
    btn.disabled = true;
    setBtn("Sending…", null);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        setBtn("Sent — thank you", "is-sent");
        form.reset();
        reset(4000);
      } else {
        const json = await res.json().catch(() => ({}));
        console.error("Formspree error", res.status, json);
        setBtn("Couldn't send — try email", "is-error");
        reset(5000);
      }
    } catch (err) {
      console.error("Network error", err);
      setBtn("Network error — try email", "is-error");
      reset(5000);
    }
  });
})();

/* ---------------- Live clock (Manila / Laguna) ---------------------------- */
(function clock() {
  const el = document.getElementById("clock");
  if (!el) return;
  const tick = () => {
    const d = new Date();
    const time = d.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Manila"
    });
    el.textContent = `${time} LAGUNA`;
  };
  tick();
  setInterval(tick, 30 * 1000);
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "main.js", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/app.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React, ReactDOM, Nav, Footer, CursorFollower, Hero, Work, About, Contact */
const {
  useState,
  useEffect
} = React;
function App() {
  const [section, setSection] = useState("home");
  const [hovering, setHovering] = useState(false);
  const hoverProps = {
    onHover: () => setHovering(true),
    onLeave: () => setHovering(false)
  };

  // Smooth-scroll to a section
  const navigate = id => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 72,
        behavior: "smooth"
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }
  };

  // Track which section is in view for nav highlight
  useEffect(() => {
    const ids = ["home", "work", "about", "contact"];
    const onScroll = () => {
      const y = window.scrollY + 120;
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "app",
    "data-screen-label": "Portfolio"
  }, /*#__PURE__*/React.createElement(Nav, _extends({
    route: section,
    onNavigate: navigate
  }, hoverProps)), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    onNavigate: navigate,
    hoverProps: hoverProps
  }), /*#__PURE__*/React.createElement(Work, {
    hoverProps: hoverProps
  }), /*#__PURE__*/React.createElement(About, {
    hoverProps: hoverProps
  }), /*#__PURE__*/React.createElement(Contact, {
    hoverProps: hoverProps
  })), /*#__PURE__*/React.createElement(Footer, hoverProps), /*#__PURE__*/React.createElement(CursorFollower, {
    hovering: hovering
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/components.jsx
try { (() => {
/* global React */
const {
  useState,
  useEffect,
  useRef
} = React;

/* ============================================================
   Icon — Lucide-style inline SVGs, 1.5px stroke
   ============================================================ */
function Icon({
  name,
  size = 18,
  color = "currentColor"
}) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  const paths = {
    "arrow-up-right": /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "7",
      y1: "17",
      x2: "17",
      y2: "7"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "7 7 17 7 17 17"
    })),
    "arrow-right": /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "5",
      y1: "12",
      x2: "19",
      y2: "12"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "12 5 19 12 12 19"
    })),
    "arrow-left": /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
      x1: "19",
      y1: "12",
      x2: "5",
      y2: "12"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "12 19 5 12 12 5"
    })),
    github: /*#__PURE__*/React.createElement("path", {
      d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
    }),
    mail: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "2",
      y: "4",
      width: "20",
      height: "16",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m22 7-10 5L2 7"
    })),
    linkedin: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "2",
      y: "9",
      width: "4",
      height: "12"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "4",
      cy: "4",
      r: "2"
    })),
    twitter: /*#__PURE__*/React.createElement("path", {
      d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1.3 2.3-.2 3-1z"
    }),
    play: /*#__PURE__*/React.createElement("polygon", {
      points: "5 3 19 12 5 21 5 3"
    }),
    "chevron-down": /*#__PURE__*/React.createElement("polyline", {
      points: "6 9 12 15 18 9"
    })
  };
  return /*#__PURE__*/React.createElement("svg", props, paths[name] || null);
}

/* ============================================================
   Logomark — initial + cobalt dot
   ============================================================ */
function Logomark({
  initial = "M",
  size = 22,
  dark = false
}) {
  const dotSize = Math.max(3, Math.round(size * 0.18));
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 500,
      fontSize: `${size}px`,
      lineHeight: 0.9,
      letterSpacing: "-0.04em",
      color: dark ? "var(--paper-1)" : "var(--ink-1)",
      display: "inline-flex",
      alignItems: "baseline",
      gap: "2px"
    }
  }, initial, /*#__PURE__*/React.createElement("span", {
    style: {
      width: dotSize,
      height: dotSize,
      background: dark ? "var(--azure-300)" : "var(--azure-500)",
      borderRadius: 999,
      display: "inline-block",
      transform: `translateY(-${Math.round(size * 0.1)}px)`
    }
  }));
}

/* ============================================================
   Nav — sticky top, blur, route-aware
   ============================================================ */
function Nav({
  route,
  onNavigate,
  onHover,
  onLeave
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const Link = ({
    to,
    label
  }) => /*#__PURE__*/React.createElement("a", {
    href: `#${to}`,
    onClick: e => {
      e.preventDefault();
      onNavigate(to);
    },
    onMouseEnter: onHover,
    onMouseLeave: onLeave,
    className: `nav__link ${route === to ? "nav__link--active" : ""}`
  }, label);
  return /*#__PURE__*/React.createElement("nav", {
    className: `nav ${scrolled ? "nav--scrolled" : ""}`
  }, /*#__PURE__*/React.createElement("a", {
    href: "#home",
    onClick: e => {
      e.preventDefault();
      onNavigate("home");
    },
    onMouseEnter: onHover,
    onMouseLeave: onLeave,
    className: "nav__brand"
  }, /*#__PURE__*/React.createElement(Logomark, {
    initial: "M",
    size: 22
  })), /*#__PURE__*/React.createElement("div", {
    className: "nav__links"
  }, /*#__PURE__*/React.createElement(Link, {
    to: "home",
    label: "Index"
  }), /*#__PURE__*/React.createElement(Link, {
    to: "work",
    label: "Work"
  }), /*#__PURE__*/React.createElement(Link, {
    to: "about",
    label: "About"
  })), /*#__PURE__*/React.createElement("a", {
    href: "#contact",
    onClick: e => {
      e.preventDefault();
      onNavigate("contact");
    },
    onMouseEnter: onHover,
    onMouseLeave: onLeave,
    className: "nav__cta"
  }, "Get in touch ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 12
  })));
}

/* ============================================================
   Footer — status, socials, live clock
   ============================================================ */
function Footer({
  onHover,
  onLeave
}) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const h = d.getHours().toString().padStart(2, "0");
      const m = d.getMinutes().toString().padStart(2, "0");
      setTime(`${h}:${m} LISBON`);
    };
    tick();
    const id = setInterval(tick, 1000 * 30);
    return () => clearInterval(id);
  }, []);
  const Social = ({
    name,
    label,
    href
  }) => /*#__PURE__*/React.createElement("a", {
    href: href,
    target: "_blank",
    rel: "noreferrer",
    className: "footer__social",
    onMouseEnter: onHover,
    onMouseLeave: onLeave,
    "aria-label": label
  }, /*#__PURE__*/React.createElement(Icon, {
    name: name,
    size: 18
  }));
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer__status"
  }, "Available for work \xB7 2025"), /*#__PURE__*/React.createElement("div", {
    className: "footer__socials"
  }, /*#__PURE__*/React.createElement(Social, {
    name: "github",
    label: "GitHub",
    href: "#"
  }), /*#__PURE__*/React.createElement(Social, {
    name: "twitter",
    label: "Twitter",
    href: "#"
  }), /*#__PURE__*/React.createElement(Social, {
    name: "linkedin",
    label: "LinkedIn",
    href: "#"
  }), /*#__PURE__*/React.createElement(Social, {
    name: "mail",
    label: "Email",
    href: "#"
  })), /*#__PURE__*/React.createElement("div", {
    className: "footer__meta"
  }, /*#__PURE__*/React.createElement("span", null, time), /*#__PURE__*/React.createElement("span", null, "\xA9 Maren Ito")));
}

/* ============================================================
   Pill — status, tag
   ============================================================ */
function Pill({
  children,
  variant = "tag"
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: `pill pill--${variant}`
  }, children);
}

/* ============================================================
   Button — primary, secondary, ghost
   ============================================================ */
function Button({
  children,
  variant = "primary",
  onClick,
  onHover,
  onLeave,
  icon
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: `btn btn--${variant}`,
    onClick: onClick,
    onMouseEnter: onHover,
    onMouseLeave: onLeave
  }, children, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 14
  }));
}

/* ============================================================
   Field — underline input + textarea
   ============================================================ */
function Field({
  label,
  name,
  placeholder,
  value,
  onChange,
  textarea,
  onHover,
  onLeave
}) {
  const Tag = textarea ? "textarea" : "input";
  return /*#__PURE__*/React.createElement("label", {
    className: "field"
  }, /*#__PURE__*/React.createElement("span", {
    className: "field__label"
  }, label), /*#__PURE__*/React.createElement(Tag, {
    name: name,
    className: textarea ? "field__textarea" : "field__input",
    placeholder: placeholder,
    value: value || "",
    onChange: e => onChange && onChange(e.target.value),
    rows: textarea ? 4 : undefined,
    onMouseEnter: onHover,
    onMouseLeave: onLeave
  }));
}

/* ============================================================
   FadeWords — splits a string into spans that fade-up staggered
   ============================================================ */
function FadeWords({
  text,
  delay = 0,
  stagger = 60,
  className = ""
}) {
  const words = text.split(" ");
  return /*#__PURE__*/React.createElement("span", {
    className: className
  }, words.map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "fade-word",
    style: {
      animationDelay: `${delay + i * stagger}ms`
    }
  }, w), i < words.length - 1 ? " " : "")));
}

/* ============================================================
   ProjectMedia — placeholder image (warm gradient swatches)
   ============================================================ */
function ProjectMedia({
  palette,
  label
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      background: `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`,
      display: "flex",
      alignItems: "flex-end",
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 10,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "rgba(255,255,255,0.85)"
    }
  }, label));
}

/* ============================================================
   ProjectRow — the index pattern
   ============================================================ */
function ProjectRow({
  project,
  idx,
  onNavigate,
  onHover,
  onLeave
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: `#project/${project.slug}`,
    className: "proj-row",
    onClick: e => {
      e.preventDefault();
      onNavigate(`project/${project.slug}`);
    },
    onMouseEnter: onHover,
    onMouseLeave: onLeave
  }, /*#__PURE__*/React.createElement("span", {
    className: "proj-row__idx"
  }, String(idx + 1).padStart(3, "0")), /*#__PURE__*/React.createElement("span", {
    className: "proj-row__name"
  }, project.name, project.emph && /*#__PURE__*/React.createElement(React.Fragment, null, " — ", /*#__PURE__*/React.createElement("em", null, project.emph))), /*#__PURE__*/React.createElement("span", {
    className: "proj-row__cat"
  }, project.cat), /*#__PURE__*/React.createElement("span", {
    className: "proj-row__year"
  }, project.year), /*#__PURE__*/React.createElement("span", {
    className: "proj-row__arrow"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up-right",
    size: 18
  })));
}

/* ============================================================
   ProjectThumb — grid card with desaturate-on-rest
   ============================================================ */
function ProjectThumb({
  project,
  onNavigate,
  onHover,
  onLeave
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: `#project/${project.slug}`,
    className: "thumb",
    onClick: e => {
      e.preventDefault();
      onNavigate(`project/${project.slug}`);
    },
    onMouseEnter: onHover,
    onMouseLeave: onLeave
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb__media"
  }, /*#__PURE__*/React.createElement(ProjectMedia, {
    palette: project.palette,
    label: project.cat
  })), /*#__PURE__*/React.createElement("div", {
    className: "thumb__meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "thumb__name"
  }, project.name), /*#__PURE__*/React.createElement("span", {
    className: "thumb__year"
  }, project.year)));
}

/* ============================================================
   CursorFollower — ring that lags pointer ~100ms
   ============================================================ */
function CursorFollower({
  hovering
}) {
  const ref = useRef(null);
  const pos = useRef({
    x: -50,
    y: -50
  });
  const target = useRef({
    x: -50,
    y: -50
  });
  useEffect(() => {
    const onMove = e => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);
    let raf;
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;
      if (ref.current) {
        ref.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: `cursor ${hovering ? "cursor--hover" : ""}`
  });
}
Object.assign(window, {
  Icon,
  Logomark,
  Nav,
  Footer,
  Pill,
  Button,
  Field,
  FadeWords,
  ProjectMedia,
  ProjectRow,
  ProjectThumb,
  CursorFollower
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/components.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/screens.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React, Nav, Footer, Pill, Button, Field, FadeWords, ProjectMedia, Icon */
const {
  useState
} = React;
const PROJECTS = [{
  name: "Studio Mira",
  emph: "brand",
  cat: "Identity",
  year: "2024",
  palette: ["#c89a6e", "#a07854", "#6b4f3a"]
}, {
  name: "Field Notes",
  cat: "Product",
  year: "2023",
  palette: ["#9eb5d8", "#6a89b8", "#3a5a8c"]
}, {
  name: "Ground Coffee Co.",
  cat: "Packaging",
  year: "2023",
  palette: ["#b87d4f", "#8a5530", "#4f2f1a"]
}, {
  name: "Northwind",
  emph: "site",
  cat: "Web",
  year: "2022",
  palette: ["#b4c8d8", "#7a96b0", "#3a5060"]
}];

/* ---------- Hero ---------- */
function Hero({
  onNavigate,
  hoverProps
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "home",
    className: "container--narrow",
    style: {
      paddingTop: 64,
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Maren Ito \xB7 Lisbon"), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement(FadeWords, {
    text: "I design quiet interfaces",
    delay: 0
  }), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement(FadeWords, {
    text: "for companies who'd rather be",
    delay: 280
  }), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement(FadeWords, {
    text: "remembered for the",
    delay: 560
  }), " ", /*#__PURE__*/React.createElement("span", {
    className: "fade-word",
    style: {
      animationDelay: "820ms",
      fontWeight: 500,
      color: "var(--azure-500)"
    }
  }, "work"), "."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      alignItems: "center",
      flexWrap: "wrap",
      opacity: 0,
      animation: "fadeUp 800ms cubic-bezier(0.16, 1, 0.3, 1) 1200ms forwards"
    }
  }, /*#__PURE__*/React.createElement(Pill, {
    variant: "status"
  }, "Available \xB7 Q3"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      color: "var(--ink-3)",
      letterSpacing: "0.1em",
      textTransform: "uppercase"
    }
  }, "currently \u2014 Studio Mira")));
}

/* ---------- Work ---------- */
function Work({
  hoverProps
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "work",
    className: "container",
    style: {
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      margin: 0
    }
  }, "Selected work"), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      margin: 0
    }
  }, "2022 \u2014 now")), /*#__PURE__*/React.createElement("div", null, PROJECTS.map((p, i) => /*#__PURE__*/React.createElement("a", _extends({
    key: p.name,
    href: "#work"
  }, hoverProps, {
    className: "proj-row",
    onClick: e => e.preventDefault()
  }), /*#__PURE__*/React.createElement("span", {
    className: "proj-row__idx"
  }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", {
    className: "proj-row__name"
  }, p.name, p.emph && /*#__PURE__*/React.createElement(React.Fragment, null, " \u2014 ", /*#__PURE__*/React.createElement("em", null, p.emph))), /*#__PURE__*/React.createElement("span", {
    className: "proj-row__cat"
  }, p.cat), /*#__PURE__*/React.createElement("span", {
    className: "proj-row__year"
  }, p.year), /*#__PURE__*/React.createElement("span", {
    className: "proj-row__arrow"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up-right",
    size: 18
  }))))));
}

/* ---------- About ---------- */
function About({
  hoverProps
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "about",
    className: "container--narrow",
    style: {
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "About"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 22,
      lineHeight: 1.5,
      color: "var(--ink-1)",
      fontWeight: 300,
      letterSpacing: "-0.01em",
      margin: 0,
      maxWidth: 640
    }
  }, "I'm Maren \u2014 designer, sometimes builder. For nine years I've helped small companies make their first impression, usually as the only designer in the room."), /*#__PURE__*/React.createElement("div", {
    className: "facts",
    style: {
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "fact"
  }, /*#__PURE__*/React.createElement("span", {
    className: "fact__key"
  }, "Currently"), /*#__PURE__*/React.createElement("span", {
    className: "fact__val"
  }, "Independent \xB7 Studio Mira")), /*#__PURE__*/React.createElement("div", {
    className: "fact"
  }, /*#__PURE__*/React.createElement("span", {
    className: "fact__key"
  }, "Based"), /*#__PURE__*/React.createElement("span", {
    className: "fact__val"
  }, "Lisbon \xB7 GMT+1")), /*#__PURE__*/React.createElement("div", {
    className: "fact"
  }, /*#__PURE__*/React.createElement("span", {
    className: "fact__key"
  }, "Tools"), /*#__PURE__*/React.createElement("span", {
    className: "fact__val"
  }, "Figma, Cavalry, InDesign"))));
}

/* ---------- Contact ---------- */
function Contact({
  hoverProps
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [sent, setSent] = useState(false);
  const onSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({
      name: "",
      email: "",
      message: ""
    });
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "contact",
    className: "container--narrow",
    style: {
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Contact"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "clamp(36px, 5vw, 56px)",
      fontWeight: 300,
      letterSpacing: "-0.025em",
      marginBottom: 32
    }
  }, "Tell me about your ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--azure-500)",
      fontWeight: 500
    }
  }, "project"), "."), /*#__PURE__*/React.createElement("form", {
    onSubmit: onSubmit
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Field, _extends({
    label: "Name",
    name: "name",
    placeholder: "Your name",
    value: form.name,
    onChange: v => setForm({
      ...form,
      name: v
    })
  }, hoverProps)), /*#__PURE__*/React.createElement(Field, _extends({
    label: "Email",
    name: "email",
    placeholder: "you@example.com",
    value: form.email,
    onChange: v => setForm({
      ...form,
      email: v
    })
  }, hoverProps))), /*#__PURE__*/React.createElement(Field, _extends({
    label: "Message",
    name: "message",
    placeholder: "A few lines about the work\u2026",
    value: form.message,
    onChange: v => setForm({
      ...form,
      message: v
    }),
    textarea: true
  }, hoverProps)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 20,
      alignItems: "center",
      marginTop: 24,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, _extends({
    variant: "primary",
    icon: "arrow-right"
  }, hoverProps), sent ? "Sent — thank you" : "Send message"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      color: "var(--ink-3)",
      letterSpacing: "0.1em",
      textTransform: "uppercase"
    }
  }, "or \u2014 hello@marenito.studio"))));
}
Object.assign(window, {
  PROJECTS,
  Hero,
  Work,
  About,
  Contact
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/screens.jsx", error: String((e && e.message) || e) }); }

})();
