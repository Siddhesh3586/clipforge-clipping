// ClipForge — lightweight interactions (no libraries)
const $ = (id) => document.getElementById(id);

// Mobile menu
$("menuBtn").addEventListener("click", () => $("navMenu").classList.toggle("open"));
document.querySelectorAll("#navMenu a").forEach((link) =>
  link.addEventListener("click", () => $("navMenu").classList.remove("open")));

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
function animateCount(el) {
  const target = Number(el.dataset.count);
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
    document.querySelectorAll(".faq-item.open").forEach((open) => open.classList.remove("open"));
    if (!wasOpen) item.classList.add("open");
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

// Booking form (demo: saved in this browser only)
$("bookForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const leads = JSON.parse(localStorage.getItem("clipforge-leads") || "[]");
  leads.unshift({
    name: $("bkName").value.trim(),
    email: $("bkEmail").value.trim(),
    channel: $("bkChannel").value.trim(),
    plan: $("bkPlan").value,
    message: $("bkMsg").value.trim(),
    date: new Date().toISOString(),
  });
  localStorage.setItem("clipforge-leads", JSON.stringify(leads));
  event.target.reset();
  $("bkPlan").selectedIndex = 1;
  $("formSuccess").hidden = false;
  toast("Request sent! We'll reply within 24 hours 🚀");
});
