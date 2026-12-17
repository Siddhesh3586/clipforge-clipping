// ClipForge — lightweight interactions (no libraries)
const $ = (id) => document.getElementById(id);

// Mobile menu
const menuBtn = $("menuBtn"), navMenu = $("navMenu");
function setMenu(open) {
  navMenu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
document.querySelectorAll("#navMenu a").forEach((link) =>
  link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// Scroll-reveal animations
const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${(i % 4) * 70}ms`;
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;
document.querySelectorAll(".reveal").forEach((el) => {
  if (revealObserver) revealObserver.observe(el);
  else el.classList.add("in");
});

// Animated counters in the hero
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function animateCount(el) {
  const target = Number(el.dataset.count);
  if (prefersReducedMotion) { el.textContent = target; return; }
  const start = performance.now();
  const duration = 1400;
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const countObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 })
  : null;
document.querySelectorAll(".count").forEach((el) => {
  if (countObserver) countObserver.observe(el);
  else el.textContent = el.dataset.count;
});

// FAQ accordion
document.querySelectorAll(".faq-item button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((open) => {
      open.classList.remove("open");
      open.querySelector("button").setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

// Toast
let toastTimer;
function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

// WhatsApp contact (leads go straight to the owner's WhatsApp)
const WHATSAPP_NUMBER = "917021142262";
function openWhatsApp(text) {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}

// Automation link box: sends the client's long-video link to WhatsApp to start clipping
$("autoForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const link = $("autoLink").value.trim();
  openWhatsApp(`Hi ClipForge! Please turn this long video into viral clips (same-day delivery): ${link}`);
  toast("WhatsApp khul raha hai — bas Send dabana hai 💬");
});

// Booking form: opens WhatsApp with the client's details pre-filled
$("bookForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = [
    "Hi ClipForge! I want viral clips for my channel.",
    `Name: ${$("bkName").value.trim()}`,
    `Email: ${$("bkEmail").value.trim()}`,
    `Channel: ${$("bkChannel").value.trim()}`,
    `Plan: ${$("bkPlan").value}`,
    $("bkMsg").value.trim() ? `About my content: ${$("bkMsg").value.trim()}` : "",
  ].filter(Boolean).join("\n");
  openWhatsApp(text);
  $("formSuccess").hidden = false;
  toast("WhatsApp khul raha hai — bas Send dabana hai 💬");
});

// Scroll progress hairline + header depth on scroll
const progressBar = $("scrollProgress");
const headerEl = document.querySelector(".header");
let scrollTicking = false;
function updateScrollUI() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
  if (headerEl) headerEl.classList.toggle("scrolled", window.scrollY > 24);
  scrollTicking = false;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(updateScrollUI); }
}, { passive: true });
updateScrollUI();
