/**
 * ═══════════════════════════════════════════════════
 *  BrightPath Academy — script.js
 *  Handles:
 *    - Loading screen
 *    - Sticky navbar
 *    - Mobile hamburger menu
 *    - Smooth scroll + active nav link
 *    - Scroll reveal animations
 *    - Counter animation
 *    - Testimonial slider
 *    - Enquiry form validation + WhatsApp redirect
 *    - Scroll-to-top button
 *    - Footer year
 * ═══════════════════════════════════════════════════
 *
 *  ⚡ TO CUSTOMISE:
 *     1. Replace WHATSAPP_NUMBER with your number (digits only, with country code)
 *     2. Replace INSTITUTE_NAME if needed
 */

/* ─── CONFIGURATION ────────────────────────────── */
const WHATSAPP_NUMBER = '919876543210'; // ← Change this to your number
const INSTITUTE_NAME  = 'BrightPath Academy';

/* ─── DOM READY ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  initLoader();
  initNavbar();
  initHamburger();
  initSmoothScroll();
  initRevealAnimations();
  initCounterAnimation();
  initTestimonialSlider();
  initEnquiryForm();
  initScrollTop();
  setFooterYear();

});

/* ═══════════════════════════════════════════════════
   1. LOADING SCREEN
═══════════════════════════════════════════════════ */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Hide loader after bar animation completes (~1.6s) or window loads
  const hideLoader = () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 300);
  };

  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader);
    // Fallback: hide after 2.5s regardless
    setTimeout(() => loader.classList.add('hidden'), 2500);
  }
}

/* ═══════════════════════════════════════════════════
   2. STICKY NAVBAR
═══════════════════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight active nav link based on scroll position
    updateActiveNavLink();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run on load
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const scrollPos = window.scrollY + 120;

  let currentId = '';

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentId}`) {
      link.classList.add('active');
    }
  });
}

/* ═══════════════════════════════════════════════════
   3. HAMBURGER MENU
═══════════════════════════════════════════════════ */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

const navbar = document.getElementById('navbar'); // needed for outside click check

/* ═══════════════════════════════════════════════════
   4. SMOOTH SCROLL
═══════════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navbarHeight = document.getElementById('navbar')?.offsetHeight || 80;
      const targetPos    = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    });
  });
}

/* ═══════════════════════════════════════════════════
   5. SCROLL REVEAL ANIMATIONS
═══════════════════════════════════════════════════ */
function initRevealAnimations() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════════════════
   6. COUNTER ANIMATION (Hero Stats)
═══════════════════════════════════════════════════ */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1800; // ms
  const step     = 16;   // ms per frame (~60fps)
  const increment = target / (duration / step);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, step);
}

/* ═══════════════════════════════════════════════════
   7. TESTIMONIAL SLIDER
═══════════════════════════════════════════════════ */
function initTestimonialSlider() {
  const wrapper = document.getElementById('testimonialWrapper');
  const prevBtn = document.getElementById('tPrev');
  const nextBtn = document.getElementById('tNext');
  const dotsWrap = document.getElementById('tDots');

  if (!wrapper || !prevBtn || !nextBtn) return;

  const cards = wrapper.querySelectorAll('.testimonial-card');
  let totalCards = cards.length;

  /* Determine visible cards per slide based on viewport */
  const getVisible = () => window.innerWidth <= 768 ? 1 : 2;

  let current = 0;
  let visibleCount = getVisible();
  let maxIndex = Math.max(0, totalCards - visibleCount);
  let autoplayTimer = null;

  /* Build dots */
  const buildDots = () => {
    dotsWrap.innerHTML = '';
    const dotCount = maxIndex + 1;
    for (let i = 0; i <= maxIndex; i++) {
      const dot = document.createElement('button');
      dot.className = 't-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  };

  const goTo = (index) => {
    current = Math.max(0, Math.min(index, maxIndex));

    // Each card is 50% width on desktop, 85% on mobile
    const cardWidthPercent = visibleCount === 1 ? 90 : 50;
    const gapPx = 24;
    const containerWidth = wrapper.parentElement.offsetWidth;
    const cardWidth = (containerWidth * cardWidthPercent) / 100;
    const offset = current * (cardWidth + gapPx);

    wrapper.style.transform = `translateX(-${offset}px)`;

    // Update dots
    dotsWrap.querySelectorAll('.t-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  };

  const goNext = () => goTo(current >= maxIndex ? 0 : current + 1);
  const goPrev = () => goTo(current <= 0 ? maxIndex : current - 1);

  nextBtn.addEventListener('click', () => { goNext(); resetAutoplay(); });
  prevBtn.addEventListener('click', () => { goPrev(); resetAutoplay(); });

  const startAutoplay = () => {
    autoplayTimer = setInterval(goNext, 4500);
  };

  const resetAutoplay = () => {
    clearInterval(autoplayTimer);
    startAutoplay();
  };

  /* Touch/swipe support */
  let touchStartX = 0;
  wrapper.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  wrapper.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? goNext() : goPrev();
      resetAutoplay();
    }
  }, { passive: true });

  /* Re-init on resize */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      visibleCount = getVisible();
      maxIndex = Math.max(0, totalCards - visibleCount);
      current  = Math.min(current, maxIndex);
      buildDots();
      goTo(current);
    }, 200);
  });

  /* Init */
  visibleCount = getVisible();
  maxIndex = Math.max(0, totalCards - visibleCount);
  buildDots();
  goTo(0);
  startAutoplay();

  // Pause on hover
  wrapper.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
  wrapper.addEventListener('mouseleave', startAutoplay);
}

/* ═══════════════════════════════════════════════════
   8. ENQUIRY FORM → WHATSAPP
═══════════════════════════════════════════════════ */
function initEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Grab field values
    const name    = form.querySelector('#name');
    const phone   = form.querySelector('#phone');
    const course  = form.querySelector('#course');
    const message = form.querySelector('#message');

    // Clear previous errors
    clearErrors();

    // Validate
    let hasError = false;

    if (!name.value.trim() || name.value.trim().length < 2) {
      showError('nameErr', name, 'Please enter your full name (at least 2 characters).');
      hasError = true;
    }

    const phoneVal = phone.value.trim().replace(/\s|-/g, '');
    if (!phoneVal || !/^[6-9]\d{9}$/.test(phoneVal)) {
      showError('phoneErr', phone, 'Please enter a valid 10-digit Indian mobile number.');
      hasError = true;
    }

    if (!course.value) {
      showError('courseErr', course, 'Please select a course.');
      hasError = true;
    }

    if (hasError) return;

    // Build WhatsApp message
    const msgParts = [
      `*New Enquiry from ${INSTITUTE_NAME} Website*`,
      ``,
      `*Name:* ${name.value.trim()}`,
      `*Phone:* ${phoneVal}`,
      `*Course:* ${course.value}`,
    ];

    if (message.value.trim()) {
      msgParts.push(`*Message:* ${message.value.trim()}`);
    }

    msgParts.push(``, `_(Sent from website enquiry form)_`);

    const encodedMsg = encodeURIComponent(msgParts.join('\n'));
    const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;

    // Open WhatsApp in new tab
    window.open(waURL, '_blank', 'noopener,noreferrer');

    // Show success feedback
    showSuccessMessage(form);

    // Reset form
    form.reset();
  });

  // Live validation — clear error on input
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.classList.remove('error');
      const errEl = field.closest('.form-group')?.querySelector('.form-error');
      if (errEl) errEl.textContent = '';
    });
  });
}

function showError(errId, field, msg) {
  const errEl = document.getElementById(errId);
  if (errEl) errEl.textContent = msg;
  if (field) field.classList.add('error');
  if (field) field.focus();
}

function clearErrors() {
  document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
  document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
}

function showSuccessMessage(form) {
  // Create or update success banner
  let banner = form.querySelector('.form-success-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.className = 'form-success-banner';
    banner.style.cssText = `
      background: #d1fae5;
      border: 1px solid #6ee7b7;
      color: #065f46;
      border-radius: 10px;
      padding: 14px 18px;
      font-size: 0.9rem;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 16px;
      animation: fadeInUp 0.4s ease;
    `;
    form.appendChild(banner);
  }
  banner.innerHTML = `<i class="fas fa-check-circle" style="color:#059669;font-size:1.1rem;"></i> Thank you! WhatsApp is opening with your enquiry. We'll respond shortly!`;
  banner.style.display = 'flex';

  setTimeout(() => { banner.style.display = 'none'; }, 6000);
}

/* ═══════════════════════════════════════════════════
   9. SCROLL TO TOP BUTTON
═══════════════════════════════════════════════════ */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ═══════════════════════════════════════════════════
   10. FOOTER YEAR
═══════════════════════════════════════════════════ */
function setFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ═══════════════════════════════════════════════════
   11. COURSE CARD — Enquire button pre-selects course
═══════════════════════════════════════════════════ */
document.querySelectorAll('.card-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const card    = btn.closest('.course-card');
    const heading = card?.querySelector('h3')?.textContent?.trim() || '';
    const select  = document.getElementById('course');

    if (!select || !heading) return;

    // Find matching option
    const options = Array.from(select.options);
    const match = options.find(opt =>
      opt.value.toLowerCase().includes(heading.toLowerCase().split(' ')[0])
    );

    if (match) {
      select.value = match.value;
    }
  });
});
