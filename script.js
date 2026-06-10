/* =====================================================
   NADEEN PORTFOLIO – script.js
   Language toggle · Theme · Typed · Tabs · Nav · Scroll
   ===================================================== */

/* ══════════════════════════════════════════
   1. LANGUAGE TOGGLE  (EN ↔ AR + RTL/LTR)
══════════════════════════════════════════ */
let currentLang = localStorage.getItem('lang') || 'en';

const langToggleBtn  = document.getElementById('langToggle');
const langEnLabel    = langToggleBtn.querySelector('.lang-en');
const langArLabel    = langToggleBtn.querySelector('.lang-ar');

function applyLanguage(lang) {
  const isAr = lang === 'ar';

  /* ── direction & lang attr ── */
  document.documentElement.setAttribute('lang', isAr ? 'ar' : 'en');
  document.documentElement.setAttribute('dir',  isAr ? 'rtl' : 'ltr');

  /* ── show/hide toggle label ── */
  langEnLabel.style.display = isAr ? 'none'   : 'inline';
  langArLabel.style.display = isAr ? 'inline' : 'none';

  /* ── translate every [data-en] / [data-ar] element ── */
  document.querySelectorAll('[data-en]').forEach(el => {
    const text = isAr ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    if (!text) return;

    /* elements that hold HTML (bold tags etc.) */
    const htmlEls = ['P', 'SPAN', 'H1', 'H2', 'H3', 'H4', 'H5', 'A', 'BUTTON', 'LABEL'];
    if (htmlEls.includes(el.tagName)) {
      el.innerHTML = text;
    } else {
      el.textContent = text;
    }
  });

  /* ── placeholder text for inputs / textareas ── */
  document.querySelectorAll('[data-placeholder-en]').forEach(el => {
    el.placeholder = isAr
      ? el.getAttribute('data-placeholder-ar')
      : el.getAttribute('data-placeholder-en');
  });

  /* ── restart typed animation in correct language ── */
  if (typedInterval) clearInterval(typedInterval);
  typedEl.textContent = '';
  charIndex = 0;
  wordIndex = 0;
  isDeleting = false;
  startTyped(lang);
}

langToggleBtn.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  localStorage.setItem('lang', currentLang);
  applyLanguage(currentLang);
});

/* ══════════════════════════════════════════
   2. THEME TOGGLE  (Dark ↔ Light)
══════════════════════════════════════════ */
const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon      = document.getElementById('themeIcon');
let currentTheme     = localStorage.getItem('theme') || 'dark';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  localStorage.setItem('theme', theme);
}

themeToggleBtn.addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(currentTheme);
});

/* ══════════════════════════════════════════
   3. TYPED TEXT ANIMATION
══════════════════════════════════════════ */
const typedEl = document.getElementById('typedText');

const wordsEn = ['Tester', 'QC Engineer', 'Bug Hunter', 'Quality Guard'];
const wordsAr = ['مختبِرة برمجيات', 'مهندسة جودة', 'صائدة الأخطاء', 'حارسة الجودة'];

let wordIndex   = 0;
let charIndex   = 0;
let isDeleting  = false;
let typedInterval = null;

function startTyped(lang) {
  const words = lang === 'ar' ? wordsAr : wordsEn;

  function type() {
    const current = words[wordIndex % words.length];
    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 60 : 100;

    if (!isDeleting && charIndex === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex++;
      delay = 300;
    }

    typedInterval = setTimeout(type, delay);
  }

  typedInterval = setTimeout(type, 500);
}

/* ══════════════════════════════════════════
   4. SKILLS TABS
══════════════════════════════════════════ */
const tabBtns     = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-tab');

    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));

    btn.classList.add('active');
    const targetContent = document.getElementById(`tab-content-${target}`);
    if (targetContent) targetContent.classList.add('active');
  });
});

/* ══════════════════════════════════════════
   5. MOBILE DRAWER
══════════════════════════════════════════ */
const hamburger     = document.getElementById('hamburger');
const mobileDrawer  = document.getElementById('mobileDrawer');
const mobileOverlay = document.getElementById('mobileOverlay');
const drawerClose   = document.getElementById('drawerClose');
const drawerLinks   = document.querySelectorAll('.drawer-link');

function openDrawer() {
  mobileDrawer.classList.add('open');
  mobileOverlay.classList.add('active');
  hamburger.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  mobileDrawer.classList.remove('open');
  mobileOverlay.classList.remove('active');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openDrawer);
drawerClose.addEventListener('click', closeDrawer);
mobileOverlay.addEventListener('click', closeDrawer);
drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

/* ══════════════════════════════════════════
   6. HEADER SCROLL + ACTIVE NAV
══════════════════════════════════════════ */
const header   = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('section[id]');

function updateHeader() {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

function updateActiveNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav__link[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active-link'));
        link.classList.add('active-link');
      }
    }
  });
}

/* ══════════════════════════════════════════
   7. SCROLL TO TOP
══════════════════════════════════════════ */
const scrollTopBtn = document.getElementById('scrollTop');

function updateScrollTop() {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
}

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ══════════════════════════════════════════
   8. REVEAL ON SCROLL (Intersection Observer)
══════════════════════════════════════════ */
function setupReveal() {
  const revealTargets = document.querySelectorAll(
    '.glow-card, .timeline__card, .project__card, .cert__card, .edu__card, .skill-chip, .section__header, .about__text, .volunteer__card'
  );

  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => observer.observe(el));
}



/* ══════════════════════════════════════════
  9. SMOOTH SCROLL for anchor links
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ══════════════════════════════════════════
   10. SCROLL LISTENER (single handler)
══════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  updateHeader();
  updateActiveNav();
  updateScrollTop();
}, { passive: true });

/* ══════════════════════════════════════════
   11. INIT
══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  /* Apply saved preferences */
  applyTheme(currentTheme);
  applyLanguage(currentLang);

  /* Kick off reveal */
  setupReveal();

  /* Initial scroll state */
  updateHeader();
  updateActiveNav();
  updateScrollTop();
});
