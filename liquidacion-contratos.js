// ── DATA ──
const slides = document.querySelectorAll(".slide");
const nav = document.getElementById("side-nav");
const progressBar = document.getElementById("progress-bar");
const scrollHint = document.getElementById("scroll-hint");
const cursor = document.getElementById("cursor");
const modal = document.getElementById("modal");

// ── NAV DOTS ──
slides.forEach((slide, i) => {
  const dot = document.createElement("div");
  dot.className = "nav-dot" + (i === 0 ? " active" : "");
  dot.title = slide.dataset.label || "";
  dot.addEventListener("click", () => scrollToSlide(i + 1));
  nav.appendChild(dot);
});

function scrollToSlide(n) {
  const s = document.getElementById("slide-" + n);
  if (s) s.scrollIntoView({behavior: "smooth"});
}
window.scrollToSlide = scrollToSlide;

// ── SCROLL ──
let ticking = false;
window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(updateScroll);
    ticking = true;
  }
});

function updateScroll() {
  const scrollTop = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = (scrollTop / docH) * 100;
  progressBar.style.width = pct + "%";

  // Hide scroll hint after first scroll
  if (scrollTop > 100) scrollHint.classList.add("hidden");

  // Active dot
  slides.forEach((s, i) => {
    const rect = s.getBoundingClientRect();
    const dots = nav.querySelectorAll(".nav-dot");
    if (
      rect.top <= window.innerHeight / 2 &&
      rect.bottom >= window.innerHeight / 2
    ) {
      dots.forEach((d) => d.classList.remove("active"));
      dots[i].classList.add("active");
    }
  });

  // Reveal animations
  const reveals = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right",
  );
  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      el.classList.add("visible");
    }
  });

  ticking = false;
}

// Initial reveal trigger
setTimeout(updateScroll, 100);

// ── CURSOR ──
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

document
  .querySelectorAll(
    "a, button, .toc-item, .clase-card, .juris-card, .jcard, .btn-download, .pilar, .beneficio, .ley-card, .art-card, .conc-card, .tl-card, .resumen-item, .norma-chip, .law-tag",
  )
  .forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("big"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("big"));
  });

// ── MODAL ──
function openModal(title, tag, body) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-tag").textContent = tag;
  document.getElementById("modal-body").innerHTML = body.replace(/\n/g, "<br>");
  modal.classList.add("open");
}
window.openModal = openModal;

document
  .getElementById("modal-close")
  .addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.classList.remove("open");
});

// ── DOWNLOAD HANDLER ──
// Tries to open the official URL. If the browser blocks it (CORS / file not found),
// shows a helper modal with the URL so the user can copy it.
function handleDownload(e, name, url) {
  e.preventDefault();
  // Try opening in new tab
  const win = window.open(url, "_blank", "noopener");
  if (!win || win.closed || typeof win.closed === "undefined") {
    // Popup blocked — show helper
    openModal(
      "📥 Descargar: " + name,
      "Documento oficial",
      "Copia el siguiente enlace y pégalo en tu navegador para acceder al documento:<br><br>" +
        '<code style="word-break:break-all;background:rgba(255,255,255,.1);padding:8px 10px;border-radius:4px;font-size:11px;display:block;margin-top:6px;color:var(--gold2)">' +
        url +
        "</code>" +
        '<br><small style="color:var(--lgray)">Nota: Los documentos oficiales del Consejo de Estado y la Corte Constitucional están disponibles de forma gratuita en sus portales web.</small>',
    );
  }
}
window.handleDownload = handleDownload;

// ── PARTICLES ──
const particlesContainer = document.getElementById("particles");
function createParticle() {
  const p = document.createElement("div");
  p.className = "particle";
  p.style.left = Math.random() * 100 + "vw";
  p.style.bottom = "0";
  p.style.animationDuration = 4 + Math.random() * 6 + "s";
  p.style.animationDelay = Math.random() * 4 + "s";
  p.style.opacity = Math.random() * 0.4;
  particlesContainer.appendChild(p);
  setTimeout(() => p.remove(), 12000);
}
setInterval(createParticle, 600);
