/* ============================================================
   RIYA SEN PORTFOLIO — SCRIPT.JS
   ============================================================ */

// ── 1. LOADING SCREEN ────────────────────────────────────────
const loader = document.getElementById("loader");
window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
    document.body.style.overflow = "";
  }, 1200);
});
document.body.style.overflow = "hidden";

// ── 3. DYNAMIC YEAR ──────────────────────────────────────────
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── 4. TYPING EFFECT ─────────────────────────────────────────
const words = ["Engineer", "Web Developer", "Python Programmer", "Designer", "Problem Solver"];
const emojis = ["🚀", "💻", "🐍", "✨", "🧠"];
let wi = 0, ci = 0, deleting = false;
function type() {
  const el = document.querySelector(".typing");
  if (!el) return;
  const word = words[wi] + " " + emojis[wi];
  el.textContent = word.substring(0, ci);
  if (!deleting && ci === word.length) { deleting = true; setTimeout(type, 1400); return; }
  if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
  ci += deleting ? -1 : 1;
  setTimeout(type, deleting ? 60 : 130);
}
type();

// ── 5. NAVBAR SCROLL SHRINK ───────────────────────────────────
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// ── 6. HAMBURGER ─────────────────────────────────────────────
const toggle = document.getElementById("menu-toggle");
const menu   = document.getElementById("menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("open");
    menu.classList.toggle("open");
  });
  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      toggle.classList.remove("open");
      menu.classList.remove("open");
    });
  });
}

// ── 7. ACTIVE NAV ON SCROLL ───────────────────────────────────
const allSections = document.querySelectorAll("section, header");
const navLinks    = document.querySelectorAll("#menu li a");
const secObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.toggle("active",
        l.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { threshold: 0.35 });
allSections.forEach(s => secObserver.observe(s));

// ── 8. PROFILE IMAGE TILT ─────────────────────────────────────
const profileImg = document.querySelector(".header-img img");
if (profileImg) {
  profileImg.addEventListener("mousemove", e => {
    const r = profileImg.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    profileImg.style.transform = `rotateY(${x*20}deg) rotateX(${-y*20}deg) scale(1.04)`;
  });
  profileImg.addEventListener("mouseleave", () => {
    profileImg.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  });
}

// ── 9. SKILL BAR ANIMATION ────────────────────────────────────
const fills = document.querySelectorAll(".fill");
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.animationPlayState = "running"; barObs.unobserve(e.target); }
  });
}, { threshold: 0.3 });
fills.forEach(f => { f.style.animationPlayState = "paused"; barObs.observe(f); });

// ── 10. SCROLL-TO-TOP ─────────────────────────────────────────
const scrollTopBtn = document.getElementById("scroll-top");
window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ── 11. DARK/LIGHT MODE ───────────────────────────────────────
const themeToggle = document.getElementById("theme-toggle");
const themeIcon   = document.getElementById("theme-icon");
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeIcon.textContent = "🌙";
}
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeIcon.textContent = isLight ? "🌙" : "☀️";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// ── 12. FADE-IN ON SCROLL ─────────────────────────────────────
document.querySelectorAll("section > *, .work, .edu-card, .stat-card, .contact-item").forEach((el, i) => {
  if (el.classList.contains("section-label")) return;
  el.classList.add("fade-in");
  const inGrid = el.closest(".work-list, .edu-list, .about-stats, .contact-info");
  if (inGrid) el.classList.add("delay-" + ((i % 3) + 1));
});
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); fadeObs.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll(".fade-in").forEach(el => fadeObs.observe(el));

// ── 13. CONTACT FORM ──────────────────────────────────────────
const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const btnText    = contactForm.querySelector(".btn-text");
    const btnSending = contactForm.querySelector(".btn-sending");
    btnText.style.display    = "none";
    btnSending.style.display = "inline";
    // Swap with real EmailJS / Formspree for production
    setTimeout(() => {
      btnText.style.display    = "inline";
      btnSending.style.display = "none";
      formSuccess.classList.add("show");
      contactForm.reset();
      setTimeout(() => formSuccess.classList.remove("show"), 5000);
    }, 1800);
  });
}
