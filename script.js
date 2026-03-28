/* ==========================================
   Glamour Studio — script.js
   All interactive features & effects
   ========================================== */

'use strict';

/* ---- Navbar: sticky + opaque on scroll ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

/* ---- Mobile Menu Drawer ---- */
const menuToggle   = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileOverlay = document.getElementById('mobileOverlay');

function openMenu() {
  menuToggle.classList.add('active');
  mobileDrawer.classList.add('active');
  mobileOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  menuToggle.classList.remove('active');
  mobileDrawer.classList.remove('active');
  mobileOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

menuToggle.addEventListener('click', () => {
  menuToggle.classList.contains('active') ? closeMenu() : openMenu();
});
mobileOverlay.addEventListener('click', closeMenu);

// Close on nav link click
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ---- Smooth scroll for all anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---- Active nav link on scroll ---- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-menu a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}, { passive: true });

/* ---- AOS: Animate on Scroll ---- */
AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
});

/* ---- Animated Counters ---- */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const suffix = el.getAttribute('data-suffix') || '+';
  const duration = 1800;
  const step = Math.ceil(target / (duration / 16));
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current.toLocaleString() + suffix;
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stat-number[data-target]').forEach(el => {
  counterObserver.observe(el);
});

/* ---- Gallery Tab Filtering ---- */
function initGalleryTabs(tabsContainer) {
  const tabs = tabsContainer.querySelectorAll('.gallery-tab');
  const galleryId = tabs[0]?.getAttribute('data-gallery-id');
  const gallery   = document.getElementById(galleryId);
  if (!gallery) return;

  const items = gallery.querySelectorAll('.gallery-item');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // update active state
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');
      items.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = '';
          // re-trigger small fade
          item.style.opacity = '0';
          item.style.transform = 'scale(0.96)';
          requestAnimationFrame(() => {
            item.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          });
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

document.querySelectorAll('.gallery-tabs').forEach(tabsContainer => {
  initGalleryTabs(tabsContainer);
});

/* ---- Swiper: Testimonials Carousel ---- */
new Swiper('.testimonial-swiper', {
  loop: true,
  autoplay: {
    delay: 4500,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  slidesPerView: 1,
  spaceBetween: 30,
  breakpoints: {
    640: { slidesPerView: 1 },
    900: { slidesPerView: 2 },
    1200: { slidesPerView: 3 },
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  grabCursor: true,
  speed: 700,
  effect: 'slide',
});

/* ---- GLightbox: Portfolio Lightbox ---- */
GLightbox({
  selector: '.glightbox',
  touchNavigation: true,
  loop: true,
  autoplayVideos: true,
  skin: 'clean',
  openEffect: 'fade',
  closeEffect: 'fade',
  plyr: { css: 'https://cdn.plyr.io/3.6.8/plyr.css', js: 'https://cdn.plyr.io/3.6.8/plyr.js' },
});

/* ---- Application Form Validation + Toast ---- */
const form  = document.getElementById('applicationForm');
const toast = document.getElementById('toast');

function showToast(msg) {
  toast.querySelector('span').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function validateField(input) {
  const fg = input.closest('.form-group');
  if (!fg) return true;

  let valid = true;

  if (input.type === 'email') {
    valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  } else if (input.type === 'tel') {
    valid = /^[6-9]\d{9}$/.test(input.value.trim()) || input.value.trim().length >= 7;
  } else if (input.tagName === 'SELECT') {
    valid = input.value !== '';
  } else {
    valid = input.value.trim().length > 0;
  }

  if (valid) {
    fg.classList.remove('has-error');
    input.style.borderColor = '';
  } else {
    fg.classList.add('has-error');
    input.style.borderColor = '#e74c3c';
  }
  return valid;
}

// Live validation
document.querySelectorAll('#applicationForm input, #applicationForm select').forEach(input => {
  input.addEventListener('blur', () => validateField(input));
  input.addEventListener('input', () => {
    if (input.closest('.form-group')?.classList.contains('has-error')) {
      validateField(input);
    }
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = form.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], select');
  let allValid = true;
  fields.forEach(field => {
    if (!validateField(field)) allValid = false;
  });

  if (allValid) {
    form.reset();
    document.querySelectorAll('#applicationForm .form-group').forEach(fg => fg.classList.remove('has-error'));
    showToast('✨ Application submitted! We\'ll contact you within 24 hours.');
  } else {
    // scroll first invalid into view
    const firstError = form.querySelector('.has-error input, .has-error select');
    if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});

/* ---- Testimonial avatar styles (inline injection) ---- */
const avatarStyle = document.createElement('style');
avatarStyle.textContent = `
  .testimonial-avatar-placeholder {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--rose-gold), var(--champagne));
    margin: 0 auto 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    color: var(--gold-dark);
    border: 3px solid var(--gold);
  }
`;
document.head.appendChild(avatarStyle);

/* ---- Parallax hero subtle enhancement (rAF-based) ---- */
const heroBg = document.querySelector('.hero-bg');
if (heroBg && window.innerWidth > 768) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
    }
  }, { passive: true });
}

/* ---- Floating CTA — hide temporarily after click scroll ---- */
document.querySelectorAll('.floating-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    if (!this.classList.contains('whatsapp')) {
      this.style.transform = 'scale(0.9)';
      setTimeout(() => { this.style.transform = ''; }, 300);
    }
  });
});

/* ---- Page Load: small entrance for hero content ---- */
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  AOS.refresh();
});
