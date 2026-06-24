
// =====================================================
// COOKIE SETUP FOR TRUSTARC SCAN
// =====================================================

// Helper function
function setCookie(name, value, days, sameSite = "Lax") {
  const date = new Date();
  date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));

  let cookie =
    `${name}=${value}; expires=${date.toUTCString()}; path=/; SameSite=${sameSite}`;

  if (sameSite === "None") {
    cookie += "; Secure";
  }

  document.cookie = cookie;
}

// ===== Essential Cookies =====
setCookie("session_id", crypto.randomUUID(), 1);
setCookie("csrf_token", crypto.randomUUID(), 1);

// ===== Functional Cookies =====
setCookie("theme", "light", 365);
setCookie("language", "en", 365);

// ===== Advertising Cookies =====
setCookie("ad_tracking", "enabled", 365, "None");
setCookie("marketing_id", crypto.randomUUID(), 365, "None");

// ===== Third Party Style Cookie =====
setCookie("klid", crypto.randomUUID(), 365, "None");

console.log("Cookies created for TrustArc scan");
// ===== general site behaviour =====
document.getElementById('year').textContent = new Date().getFullYear();

// mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.querySelector('.main-nav');
navToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});

// animated stat counters (run once, on first scroll into view)
const statEls = document.querySelectorAll('.stat-num');
let countersRun = false;
function animateCounters(){
  if (countersRun) return;
  countersRun = true;
  statEls.forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1100;
    const start = performance.now();
    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}
const heroStats = document.querySelector('.hero-stats');
if (heroStats){
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) animateCounters(); });
  }, { threshold: 0.4 });
  io.observe(heroStats);
}

// demo form validation (front-end only, no backend in this assignment)
const demoForm = document.getElementById('demoForm');
const formSuccess = document.getElementById('formSuccess');

function setRowValid(row, valid){
  row.classList.toggle('invalid', !valid);
}

demoForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const nameRow = document.getElementById('fullName').closest('.form-row');
  const nameOk = document.getElementById('fullName').value.trim().length > 0;
  setRowValid(nameRow, nameOk);
  if (!nameOk) valid = false;

  const emailInput = document.getElementById('email');
  const emailRow = emailInput.closest('.form-row');
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
  setRowValid(emailRow, emailOk);
  if (!emailOk) valid = false;

  const policyInput = document.getElementById('policyConsent');
  const policyRow = policyInput.closest('.form-row');
  setRowValid(policyRow, policyInput.checked);
  if (!policyInput.checked) valid = false;

  if (!valid){
    formSuccess.classList.remove('show');
    return;
  }

  // No backend wired up — this is where an API call would go.
  formSuccess.classList.add('show');
  demoForm.reset();
  showToast('Request submitted. Thanks for reaching out!');
});

// shared toast helper
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
