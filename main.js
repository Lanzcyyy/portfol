/* ==========================================================================
   Lance Sisante — Portfolio v2
   Vanilla JS: theme toggle, mobile menu, projects, certifications,
   reveal-on-scroll, nav highlight, contact form, live clock.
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
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#121009" : "#FAF6EF");
  });
})();

/* ---------------- Projects (edit me) --------------------------------------
   Give each project its OWN `href` — the real GitHub repo or a live demo URL.
   Right now they all point at the profile; recruiters expect the specific
   project when they click a row. ------------------------------------------- */
const PROJECTS = [
  {
    name: "Lorem Ipsum ",
    role: "full-stack",
    tech: ["Python", "MySQL", "JS"],
    year: "2024",
    href: "https://github.com/Lanzcyyy",
    summary: "Web app that lets students reserve campus venues for org events. Admin approval flow + email notifications.",
  },
  {
    name: "Lorem Ipsum",
    role: "back-end",
    tech: ["Python", "MySQL"],
    year: "2024",
    href: "https://github.com/Lanzcyyy",
    summary: "Small-business inventory system with stock-in / stock-out logging and low-stock alerts.",
  },
  {
    name: "Lorem Ipsum",
    role: "front-end",
    tech: ["HTML", "CSS", "JS"],
    year: "2023",
    href: "https://github.com/Lanzcyyy",
    summary: "Static menu and ordering page for a local restaurant. Responsive, no framework, fast on mobile.",
  },
  {
    name: "Lorem Ipsum",
    role: "personal",
    tech: ["HTML", "CSS", "JS"],
    year: "2023",
    href: "https://github.com/Lanzcyyy",
    summary: "Daily task tracker with offline support and localStorage. Built to learn the modern browser APIs.",
  },
];

/* ---------------- Certifications (edit me) --------------------------------
   Add a new object per cert. `image` is optional — drop the file into
   assets/certs/ and reference it here. ------------------------------------ */
const CERTS = [
  {
    name: "Amazon Connect Chat and Messaging Fundamentals",
    issuer: "AWS Training & Certification",
    date: "May 2026",
    image: "assets/certs/aws-connect-chat.jpg",
  },
];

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
          ${p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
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
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
  );
  els.forEach((el) => io.observe(el));
})();

/* ---------------- Nav state ----------------------------------------------- */
(function navState() {
  const links = document.querySelectorAll(".nav__link");
  const sectionIds = ["home", "stack", "work", "certs", "about"];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY + 140;
    let active = "home";
    for (const s of sections) {
      if (s.offsetTop <= y) active = s.id;
    }
    links.forEach((l) => {
      l.classList.toggle("is-active", l.dataset.section === active);
    });
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();

/* ---------------- Mobile menu toggle -------------------------------------- */
(function navMenu() {
  const nav = document.getElementById("nav");
  const btn = document.getElementById("nav-menu-btn");
  if (!nav || !btn) return;

  const close = () => {
    nav.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Open menu");
  };
  const toggle = () => {
    const open = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  btn.addEventListener("click", toggle);
  // Close after tapping a link, or on Escape.
  nav.querySelectorAll(".nav__link").forEach((l) => l.addEventListener("click", close));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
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

  form.addEventListener("submit", async (e) => {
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
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data),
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
      timeZone: "Asia/Manila",
    });
    el.textContent = `${time} LAGUNA`;
  };
  tick();
  setInterval(tick, 30 * 1000);
})();
