(function () {
  'use strict';

  // ======== PAGE LOADER ========
  var loader = document.getElementById('pageLoader');
  if (loader) {
    window.addEventListener('load', function () {
      loader.classList.add('loaded');
      setTimeout(function () {
        loader.style.display = 'none';
      }, 700);
    });
    // Fallback: hide loader after 5s
    setTimeout(function () {
      if (loader && !loader.classList.contains('loaded')) {
        loader.classList.add('loaded');
        setTimeout(function () { loader.style.display = 'none'; }, 700);
      }
    }, 5000);
  }

  var isGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';

  // ======== NAVBAR SCROLL ========
  var navbar = document.getElementById('mainNavbar');
  if (navbar) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          navbar.classList.toggle('scrolled', window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // ======== ACTIVE NAV LINK ========
  (function () {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === path) link.classList.add('active');
    });
  })();

  // ======== SMOOTH SCROLL FOR ANCHOR LINKS ========
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#' || !href) return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ======== FORM HANDLING ========
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = contactForm.querySelector('button[type="submit"]');
      if (btn) {
        var orig = btn.innerHTML;
        btn.innerHTML = 'Message Sent <i class="fas fa-check ms-2"></i>';
        btn.disabled = true;
        btn.style.opacity = '0.7';
        setTimeout(function () {
          btn.innerHTML = orig;
          btn.disabled = false;
          btn.style.opacity = '1';
          contactForm.reset();
        }, 3000);
      }
    });
  }

  // ======== AOS INIT ========
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: 'mobile',
    });
    // Refresh AOS on load
    window.addEventListener('load', function () { AOS.refresh(); });
  }

  // ======== GSAP ANIMATIONS ========
  function initGSAP() {
    if (!isGSAP) return;
    gsap.registerPlugin(ScrollTrigger);

    // ---- NAVBAR ENTRANCE (non-home) ----
    if (!document.querySelector('.hero')) {
      gsap.fromTo('.navbar-brand', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, delay: 0.2 });
      gsap.fromTo('.navbar .nav-link', { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, delay: 0.3 });
      gsap.fromTo('.navbar .btn-gold', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4, delay: 0.5 });
    }

    // ---- HERO CINEMATIC ENTRANCE ----
    var hero = document.querySelector('.hero');
    if (hero) {
      var tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      gsap.set('.hero-bg', { scale: 1.15 });
      tl.to('.hero-bg', { scale: 1, duration: 1.8, delay: 0.1 }, 0);
      tl.fromTo('.hero-overlay', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0);
      tl.fromTo('.hero-badge', { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.8 }, 0.3);

      // Split hero heading into words
      var heroH1 = document.querySelector('.hero h1');
      if (heroH1 && !heroH1.dataset.splitDone) {
        heroH1.dataset.splitDone = '1';
        var words = heroH1.textContent.trim().split(/\s+/);
        heroH1.innerHTML = words.map(function (w) {
          return '<span class="word" style="display:inline-block;white-space:nowrap">' + w + '</span>';
        }).join(' ');
      }
      tl.fromTo('.hero h1 .word', { opacity: 0, y: 80, rotateX: 25 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.7, stagger: 0.04 }, 0.5);
      tl.fromTo('.hero p', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, 0.9);
      tl.fromTo('.hero-actions .btn', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, 1.1);
      tl.fromTo('.hero-scroll-indicator', { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.6 }, 1.3);

      // Hero parallax
      gsap.to('.hero-bg', { y: '12%', ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1.5 } });
      gsap.to('.hero .container', { y: 60, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1 } });
    }

    // ---- SECTION SUBTITLES ----
    document.querySelectorAll('.section-subtitle').forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, x: -30 }, {
        opacity: 1, x: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    // ---- SECTION TITLES - split word stagger ----
    document.querySelectorAll('.section-title').forEach(function (el) {
      if (!el.dataset.splitDone) {
        el.dataset.splitDone = '1';
        var w = el.textContent.trim().split(/\s+/);
        el.innerHTML = w.map(function (wd) {
          return '<span class="word" style="display:inline-block;white-space:nowrap">' + wd + '</span>';
        }).join(' ');
      }
      gsap.fromTo(el.querySelectorAll('.word'), { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.03, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    // ---- SECTION DESCRIPTIONS ----
    document.querySelectorAll('.section-desc').forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 25 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    // ---- ABOUT IMAGE REVEAL ----
    var aboutImg = document.querySelector('.about-img-wrapper, .about-img-wrap');
    if (aboutImg) {
      gsap.fromTo(aboutImg, { opacity: 0, x: -60 }, {
        opacity: 1, x: 0, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: aboutImg, start: 'top 80%', once: true },
      });
      gsap.fromTo('.experience-badge', { opacity: 0, scale: 0.6, rotate: -5 }, {
        opacity: 1, scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2)',
        scrollTrigger: { trigger: '.experience-badge', start: 'top 90%', once: true },
      });
    }

    // ---- ABOUT LIST ----
    document.querySelectorAll('.about-info-list li').forEach(function (li, i) {
      gsap.fromTo(li, { opacity: 0, x: 40 }, {
        opacity: 1, x: 0, duration: 0.5, delay: i * 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: li, start: 'top 88%', once: true },
      });
    });

    // ---- STATS COUNTERS ----
    var statsSection = document.querySelector('.stats-section');
    if (statsSection) {
      gsap.fromTo('.stat-item', { opacity: 0, scale: 0.7 }, {
        opacity: 1, scale: 1, duration: 0.6, stagger: 0.12, ease: 'back.out(1.7)',
        scrollTrigger: { trigger: statsSection, start: 'top 80%', once: true },
      });
      gsap.fromTo('.stat-icon', { opacity: 0, scale: 0.5 }, {
        opacity: 1, scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(2)',
        scrollTrigger: { trigger: statsSection, start: 'top 80%', once: true },
      });
      document.querySelectorAll('.counter').forEach(function (counter) {
        var target = parseInt(counter.getAttribute('data-target'));
        if (isNaN(target)) return;
        gsap.fromTo(counter, { textContent: 0 }, {
          textContent: target, duration: 2.5, ease: 'power2.out', snap: { textContent: 1 },
          scrollTrigger: { trigger: statsSection, start: 'top 80%', once: true },
        });
      });
    }

    // ---- SERVICE CARDS ----
    document.querySelectorAll('#services .service-card').forEach(function (card, i) {
      gsap.fromTo(card, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.7, delay: i * 0.08, ease: 'power4.out',
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
      });
    });
    document.querySelectorAll('#services .icon-box').forEach(function (box, i) {
      gsap.fromTo(box, { scale: 0, rotate: -15 }, {
        scale: 1, rotate: 0, duration: 0.5, delay: i * 0.08 + 0.3, ease: 'back.out(2)',
        scrollTrigger: { trigger: box.closest('.service-card'), start: 'top 85%', once: true },
      });
    });
    document.querySelectorAll('#services .progress-bar').forEach(function (bar) {
      var w = bar.style.width;
      bar.style.width = '0%';
      gsap.to(bar, {
        width: w, duration: 1.5, ease: 'power3.inOut',
        scrollTrigger: { trigger: bar.closest('.service-card'), start: 'top 85%', once: true },
      });
    });

    // ---- OTHER SERVICE CARDS ----
    document.querySelectorAll('.service-card:not(#services .service-card)').forEach(function (card) {
      gsap.fromTo(card, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
      });
    });

    // ---- FEATURE BLOCKS ----
    document.querySelectorAll('.feature-block').forEach(function (block, i) {
      gsap.fromTo(block, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6, delay: i * 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: block, start: 'top 85%', once: true },
      });
    });

    // ---- PROCESS STEPS ----
    document.querySelectorAll('.process-step').forEach(function (step, i) {
      gsap.fromTo(step, { opacity: 0, x: 50 }, {
        opacity: 1, x: 0, duration: 0.7, delay: i * 0.15, ease: 'power4.out',
        scrollTrigger: { trigger: step, start: 'top 85%', once: true },
      });
      gsap.fromTo(step.querySelector('.step-number'), { opacity: 0, x: -20 }, {
        opacity: 1, x: 0, duration: 0.4, delay: i * 0.15 + 0.2, ease: 'power2.out',
        scrollTrigger: { trigger: step, start: 'top 85%', once: true },
      });
      var img = step.querySelector('.step-img img');
      if (img) {
        gsap.fromTo(img, { opacity: 0, scale: 1.1, clipPath: 'inset(0 0 100% 0)' }, {
          opacity: 1, scale: 1, clipPath: 'inset(0 0 0 0)', duration: 0.9, delay: i * 0.15 + 0.3, ease: 'power4.out',
          scrollTrigger: { trigger: step, start: 'top 82%', once: true },
        });
      }
    });

    // ---- CASE GRID / CASE CARDS ----
    document.querySelectorAll('.case-grid-item, .case-card').forEach(function (item, i) {
      gsap.fromTo(item, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.5, delay: i * 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 85%', once: true },
      });
    });

    // ---- CLIENT LOGOS ----
    gsap.fromTo('.client-logo', { opacity: 0, y: 20 }, {
      opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out',
      scrollTrigger: { trigger: '.client-logo', start: 'top 88%', once: true },
    });

    // ---- TESTIMONIALS ----
    document.querySelectorAll('.testimonial-card').forEach(function (card, i) {
      gsap.fromTo(card, { opacity: 0, y: 40, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.7, delay: i * 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
      });
    });

    // ---- FAQ ITEMS ----
    document.querySelectorAll('.accordion-item').forEach(function (item, i) {
      gsap.fromTo(item, { opacity: 0, x: 40 }, {
        opacity: 1, x: 0, duration: 0.5, delay: i * 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 88%', once: true },
      });
    });

    // ---- BLOG CARDS ----
    document.querySelectorAll('.blog-card').forEach(function (card, i) {
      gsap.fromTo(card, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.7, delay: i * 0.12, ease: 'power4.out',
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
      });
      var img = card.querySelector('.blog-img img');
      if (img) {
        gsap.fromTo(img, { scale: 1.15 }, {
          scale: 1, duration: 1.2, delay: i * 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%', once: true },
        });
      }
    });

    // ---- SERVICE DETAIL CARDS ----
    document.querySelectorAll('.service-detail-card').forEach(function (card, i) {
      gsap.fromTo(card, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6, delay: i * 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
      });
    });

    // ---- METHODOLOGY ITEMS ----
    document.querySelectorAll('.method-item').forEach(function (item, i) {
      gsap.fromTo(item, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.5, delay: i * 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 85%', once: true },
      });
    });

    // ---- MVV CARDS ----
    document.querySelectorAll('.mvv-card').forEach(function (card, i) {
      gsap.fromTo(card, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, delay: i * 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
      });
    });

    // ---- ABOUT IMAGE GRID ----
    document.querySelectorAll('.about-img-grid img').forEach(function (img, i) {
      gsap.fromTo(img, { opacity: 0, scale: 0.9, clipPath: 'inset(0 0 100% 0)' }, {
        opacity: 1, scale: 1, clipPath: 'inset(0 0 0 0)', duration: 0.7, delay: i * 0.08, ease: 'power4.out',
        scrollTrigger: { trigger: img.closest('.about-img-grid'), start: 'top 85%', once: true },
      });
    });

    // ---- TEAM CARDS ----
    document.querySelectorAll('.team-card-v2, .team-card').forEach(function (card, i) {
      gsap.fromTo(card, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6, delay: i * 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
      });
    });

    // ---- PRICING CARDS ----
    document.querySelectorAll('.pricing-card').forEach(function (card, i) {
      gsap.fromTo(card, { opacity: 0, y: 50, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.7, delay: i * 0.12, ease: 'power4.out',
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
      });
    });

    // ---- CTA SECTIONS ----
    document.querySelectorAll('.cta-section').forEach(function (cta) {
      gsap.fromTo(cta.querySelectorAll('h2, p, .btn, .section-subtitle'), { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: cta, start: 'top 85%', once: true },
      });
    });

    // ---- PAGE HEADER ----
    var pageTitle = document.querySelector('.page-title, .page-header-content h1');
    if (pageTitle) {
      gsap.fromTo(pageTitle, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out', delay: 0.2 });
      gsap.fromTo('.page-header-content p', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.5, ease: 'power3.out' });
    }

    // ---- CONTACT INFO CARDS ----
    document.querySelectorAll('.contact-info-card, .contact-info-item').forEach(function (card, i) {
      gsap.fromTo(card, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.5, delay: i * 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%', once: true },
      });
    });

    // ---- CONTACT FORM ----
    var formWrap = document.querySelector('.contact-form-wrapper, .contact-form-wrap');
    if (formWrap) {
      gsap.fromTo(formWrap, { opacity: 0, x: 40 }, {
        opacity: 1, x: 0, duration: 0.9, ease: 'power4.out',
        scrollTrigger: { trigger: formWrap, start: 'top 80%', once: true },
      });
      gsap.fromTo(formWrap.querySelectorAll('.form-control, .btn, .form-check, .form-select'), { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.4, stagger: 0.06, delay: 0.3, ease: 'power2.out',
        scrollTrigger: { trigger: formWrap, start: 'top 80%', once: true },
      });
    }

    // ---- LOCATION / OFFICE CARDS ----
    document.querySelectorAll('.location-card, .office-card').forEach(function (card, i) {
      gsap.fromTo(card, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.5, delay: i * 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
      });
    });

    // ---- CTA BOX ----
    document.querySelectorAll('.cta-box').forEach(function (box) {
      gsap.fromTo(box, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power4.out',
        scrollTrigger: { trigger: box, start: 'top 85%', once: true },
      });
    });

    // ---- COVERAGE STATS ----
    document.querySelectorAll('.coverage-item').forEach(function (item, i) {
      gsap.fromTo(item, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.4, delay: i * 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: item.closest('.coverage-stats'), start: 'top 85%', once: true },
      });
    });

    // ---- MAP PLACEHOLDER ----
    document.querySelectorAll('.map-placeholder').forEach(function (map) {
      gsap.fromTo(map, { opacity: 0, scale: 0.95 }, {
        opacity: 1, scale: 1, duration: 0.8, ease: 'power4.out',
        scrollTrigger: { trigger: map, start: 'top 85%', once: true },
      });
    });

    // ---- SKILL FILL BARS ----
    document.querySelectorAll('.skill-item .progress-bar, .skill-fill').forEach(function (fill) {
      var w = fill.getAttribute('data-width') || fill.style.width;
      if (!w) return;
      fill.style.width = '0%';
      gsap.to(fill, {
        width: w, duration: 1.5, ease: 'power3.inOut',
        scrollTrigger: { trigger: fill.closest('.skill-item'), start: 'top 85%', once: true },
      });
    });

    // ---- TIMELINE ITEMS ----
    document.querySelectorAll('.timeline-item').forEach(function (item, i) {
      gsap.fromTo(item, { opacity: 0, x: 40 }, {
        opacity: 1, x: 0, duration: 0.6, delay: i * 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 85%', once: true },
      });
    });

    // ---- AWARDS ----
    document.querySelectorAll('.award-item').forEach(function (item, i) {
      gsap.fromTo(item, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.4, delay: i * 0.06, ease: 'power2.out',
        scrollTrigger: { trigger: item, start: 'top 88%', once: true },
      });
    });

    // ---- NEWSLETTER ----
    document.querySelectorAll('.newsletter-section .newsletter-form').forEach(function (f) {
      gsap.fromTo(f, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: f, start: 'top 85%', once: true },
      });
    });

    // ---- SOCIAL SECTION ----
    document.querySelectorAll('.social-icons-lg a').forEach(function (a, i) {
      gsap.fromTo(a, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.4, delay: i * 0.06, ease: 'back.out(1.7)',
        scrollTrigger: { trigger: a.closest('.social-section'), start: 'top 85%', once: true },
      });
    });

    // ---- FOOTER ----
    gsap.fromTo('.footer', { opacity: 0 }, {
      opacity: 1, duration: 0.6,
      scrollTrigger: { trigger: '.footer', start: 'top 95%', once: true },
    });

    // ---- PARALLAX IMAGES ----
    function doParallax(sel, amt) {
      document.querySelectorAll(sel).forEach(function (img) {
        gsap.to(img, {
          y: amt + '%', ease: 'none',
          scrollTrigger: { trigger: img.closest('[class*="img"]') || img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }
    doParallax('.about-img-wrapper img, .about-img-wrap img', 8);
    doParallax('.faq-img img', 10);
    doParallax('.page-header-bg', 15);

    ScrollTrigger.refresh();
  }

  // ======== INIT ========
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGSAP);
  } else {
    initGSAP();
  }
  window.addEventListener('load', function () {
    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    if (typeof AOS !== 'undefined') AOS.refresh();
  });
})();

// ======== DASHBOARD SIDEBAR TOGGLE (mobile) ========
function toggleSidebar() {
  var sidebar = document.getElementById('dashboardSidebar');
  var overlay = document.getElementById('sidebarOverlay');
  var open = sidebar ? sidebar.classList.toggle('open') : false;
  if (overlay) overlay.classList.toggle('active');
  document.body.classList.toggle('sidebar-open', open);
}
