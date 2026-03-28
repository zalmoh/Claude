/* =========================================
   FIBERLIT NETWORKS — JAVASCRIPT
   ========================================= */

// ---- NAVBAR SCROLL EFFECT ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- MOBILE HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
});

// ---- PLANS TOGGLE ----
const toggleBtns = document.querySelectorAll('.toggle-btn');
const allPlanCards = document.querySelectorAll('.plan-card');

toggleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    toggleBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const type = btn.dataset.type;
    allPlanCards.forEach(card => {
      if (card.dataset.category === type) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---- COVERAGE CHECK ----
const coveredAreas = [
  'westlands', 'kilimani', 'karen', 'lavington', 'upperhill',
  'parklands', 'kileleshwa', 'ruaka', 'gigiri', 'runda',
  'nyali', 'mombasa', 'bamburi', 'nakuru', 'kisumu'
];
const comingSoonAreas = [
  'kasarani', 'embakasi', 'langata', 'shanzu', 'malindi',
  'eldoret', 'thika', 'nyeri'
];

function checkCoverage() {
  const input = document.getElementById('addressInput').value.trim().toLowerCase();
  const resultEl = document.getElementById('coverageResult');

  if (!input) {
    resultEl.textContent = 'Please enter your location.';
    resultEl.className = 'coverage-result unavailable';
    resultEl.classList.remove('hidden');
    return;
  }

  const isLive = coveredAreas.some(area => input.includes(area));
  const isSoon = comingSoonAreas.some(area => input.includes(area));

  resultEl.classList.remove('hidden', 'available', 'unavailable');

  if (isLive) {
    resultEl.innerHTML = '&#10003; Great news! Fiber is available in your area. <a href="#contact" style="color:inherit;text-decoration:underline">Contact us to get connected today.</a>';
    resultEl.classList.add('available');
  } else if (isSoon) {
    resultEl.innerHTML = '&#9200; We\'re coming to your area soon! <a href="#contact" style="color:inherit;text-decoration:underline">Join the waitlist</a> to be first in line.';
    resultEl.classList.add('unavailable');
  } else {
    resultEl.innerHTML = 'We don\'t cover this area yet. <a href="#contact" style="color:inherit;text-decoration:underline">Join the waitlist</a> — we\'re expanding fast!';
    resultEl.classList.add('unavailable');
  }
}

// Allow pressing Enter in coverage input
document.getElementById('addressInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') checkCoverage();
});

// ---- CONTACT FORM SUBMISSION ----
function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  // Animate submit button
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate async submission
  setTimeout(() => {
    form.classList.add('hidden');
    success.classList.remove('hidden');
  }, 1200);
}

// ---- INTERSECTION OBSERVER: ANIMATE ELEMENTS ON SCROLL ----
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add animation base styles and observe cards
const animatables = document.querySelectorAll(
  '.plan-card, .feature-card, .testimonial-card, .about-card, .info-item, .coverage-region'
);

animatables.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
  observer.observe(el);
});

// Animated class triggers visibility
document.head.insertAdjacentHTML('beforeend', `
  <style>
    .animated { opacity: 1 !important; transform: none !important; }
  </style>
`);

// ---- SMOOTH SCROLL FOR ANCHOR LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- STAT COUNTER ANIMATION ----
function animateCounter(el, target, suffix) {
  const duration = 1800;
  const start = performance.now();
  const isFloat = target % 1 !== 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = isFloat ? (target * ease).toFixed(1) : Math.floor(target * ease);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(num => {
        const text = num.textContent;
        if (text.includes('K+')) animateCounter(num, 10, 'K+');
        else if (text.includes('%')) animateCounter(num, 99.9, '%');
        else if (text.includes('Gbps')) { /* static */ }
        else if (text === '24/7') { /* static */ }
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statObserver.observe(heroStats);
