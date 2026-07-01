/* =========================================================
   UTKARSH ACADEMY — script.js
   Loader · Particles · Navbar · Scroll reveal · Counters
   Testimonial slider · Accordion · Lightbox · Cursor · Form
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Loader ---------------- */
  window.addEventListener('load', function () {
    var loader = document.getElementById('loader');
    setTimeout(function () {
      loader.classList.add('is-hidden');
      document.body.style.overflow = '';
    }, 650);
  });

  /* ---------------- Scroll progress bar ---------------- */
  var progressBar = document.getElementById('scrollProgress');
  function updateProgress() {
    var h = document.documentElement;
    var scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    progressBar.style.width = scrolled + '%';
  }

  /* ---------------- Navbar ---------------- */
  var nav = document.getElementById('siteNav');
  var navLinks = document.getElementById('navLinks');
  var navToggle = document.getElementById('navToggle');
  var navBackdrop = document.getElementById('navBackdrop');

  function updateNav() {
    if (window.scrollY > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  }

  function openMenu() {
    navLinks.classList.add('is-open');
    navToggle.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navBackdrop.hidden = false;
    requestAnimationFrame(function () { navBackdrop.classList.add('is-open'); });
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navLinks.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(function () { navBackdrop.hidden = true; }, 400);
  }

  navToggle.addEventListener('click', function () {
    if (navLinks.classList.contains('is-open')) closeMenu();
    else openMenu();
  });

  navBackdrop.addEventListener('click', closeMenu);

  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('is-open')) closeMenu();
  });

  window.addEventListener('scroll', function () {
    updateNav();
    updateProgress();
  }, { passive: true });
  updateNav();
  updateProgress();

  /* ---------------- Scroll reveal (Intersection Observer) ---------------- */
  var revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          setTimeout(function () {
            el.classList.add('is-visible');
          }, (i % 6) * 90);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------------- Animated counters ---------------- */
  var counters = document.querySelectorAll('.stat__num');
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var duration = 1600;
    var startTime = null;

    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('en-IN');
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var counterIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterIO.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------------- Testimonial slider ---------------- */
  var track = document.getElementById('testiTrack');
  var dotsWrap = document.getElementById('testiDots');
  if (track) {
    var slides = Array.prototype.slice.call(track.children);
    var current = 0;
    var autoTimer;

    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
      if (i === 0) dot.classList.add('is-active');
      dot.addEventListener('click', function () { goTo(i); resetAuto(); });
      dotsWrap.appendChild(dot);
    });
    var dots = Array.prototype.slice.call(dotsWrap.children);

    function goTo(i) {
      current = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      dots.forEach(function (d, di) { d.classList.toggle('is-active', di === current); });
    }

    function resetAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(function () { goTo(current + 1); }, 5500);
    }

    resetAuto();

    var startX = null;
    track.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var diff = e.changedTouches[0].clientX - startX;
      if (diff > 50) goTo(current - 1);
      else if (diff < -50) goTo(current + 1);
      startX = null;
      resetAuto();
    }, { passive: true });
  }

  /* ---------------- FAQ Accordion ---------------- */
  var accordionItems = document.querySelectorAll('.accordion__item');
  accordionItems.forEach(function (item) {
    var trigger = item.querySelector('.accordion__trigger');
    var panel = item.querySelector('.accordion__panel');

    trigger.addEventListener('click', function () {
      var isOpen = item.getAttribute('data-open') === 'true';

      accordionItems.forEach(function (other) {
        other.setAttribute('data-open', 'false');
        other.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.accordion__panel').style.maxHeight = null;
      });

      if (!isOpen) {
        item.setAttribute('data-open', 'true');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ---------------- Gallery lightbox ---------------- */
  var galleryItems = document.querySelectorAll('.gallery-item');
  var lightbox = document.getElementById('lightbox');
  var lightboxContent = document.getElementById('lightboxContent');
  var lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var caption = item.getAttribute('data-caption');
      var g1 = getComputedStyle(item).getPropertyValue('--g1');
      var g2 = getComputedStyle(item).getPropertyValue('--g2');
      lightboxContent.style.background = 'linear-gradient(135deg,' + g1 + ',' + g2 + ')';
      lightboxContent.textContent = caption;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });

  /* ---------------- Contact form (client-side only) ---------------- */
  var form = document.getElementById('contactForm');
  var formStatus = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        formStatus.textContent = 'Please fill in all required fields correctly.';
        formStatus.classList.remove('is-success');
        return;
      }
      formStatus.textContent = 'Thank you! Your enquiry has been received — our counsellor will call you shortly.';
      formStatus.classList.add('is-success');
      form.reset();
    });
  }

  /* ---------------- Custom cursor ---------------- */
  var cursorDot = document.getElementById('cursorDot');
  var cursorRing = document.getElementById('cursorRing');
  var isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  if (!isTouch) {
    var ringX = 0, ringY = 0, targetX = 0, targetY = 0;
    window.addEventListener('mousemove', function (e) {
      targetX = e.clientX; targetY = e.clientY;
      cursorDot.style.left = targetX + 'px';
      cursorDot.style.top = targetY + 'px';
    });

    function animateRing() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .why-card, .course-card, .gallery-item, input, textarea, select').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursorRing.classList.add('is-active'); });
      el.addEventListener('mouseleave', function () { cursorRing.classList.remove('is-active'); });
    });
  } else {
    if (cursorDot) cursorDot.style.display = 'none';
    if (cursorRing) cursorRing.style.display = 'none';
  }

  /* ---------------- Hero particles (lightweight canvas) ---------------- */
  var canvas = document.getElementById('particles');
  if (canvas && !reduceMotion) {
    var ctx = canvas.getContext('2d');
    var particles = [];
    var particleCount = window.innerWidth < 700 ? 34 : 70;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeCanvas() {
      var rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createParticles() {
      particles = [];
      var w = canvas.width / dpr, h = canvas.height / dpr;
      for (var i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.6 + 0.6,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          o: Math.random() * 0.5 + 0.2
        });
      }
    }

    function drawParticles() {
      var w = canvas.width / dpr, h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);
      particles.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(253,181,21,' + p.o + ')';
        ctx.fill();
      });
      requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    createParticles();
    drawParticles();

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resizeCanvas();
        createParticles();
      }, 200);
    });
  }

})();