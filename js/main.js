/* ════════════════════════════════════════════════════════════
   DannyByte Portfolio - Main JavaScript
   HTML/CSS/JS Version
   ════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── Helpers ─── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const on = (el, evt, fn, opts) => el && el.addEventListener(evt, fn, opts);

  /* ─── Window State ─── */
  let isMobile = window.matchMedia('(max-width: 768px)').matches;

  /* ════════════════════════════════════════════════════════════
     1. Loading Screen
     ════════════════════════════════════════════════════════════ */
  function initLoader() {
    const loader = $('#loader');
    const progress = $('#loaderProgress');
    const percent = $('#loaderPercent');
    if (!loader) return;

    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 15;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          loader.classList.add('hidden');
          startAnimations();
        }, 400);
      }
      progress.style.width = current + '%';
      percent.textContent = Math.floor(current);
    }, 150);
  }

  /* ════════════════════════════════════════════════════════════
     2. Custom Cursor
     ════════════════════════════════════════════════════════════ */
  function initCustomCursor() {
    if (isMobile) return;

    const ring = $('#cursorRing');
    const dot = $('#cursorDot');
    const glow = $('#cursorGlow');
    if (!ring || !dot) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
    });

    function animate() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
      glow.style.transform = `translate(${glowX - 16}px, ${glowY - 16}px)`;
      requestAnimationFrame(animate);
    }
    animate();

    // Hover effect on interactive elements
    const hoverTargets = 'a, button, [data-cursor-hover], input, textarea, .tech-tag, .testimonial-dot';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) {
        ring.classList.add('hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) {
        ring.classList.remove('hover');
      }
    });

    // Resize detection
    window.addEventListener('resize', () => {
      isMobile = window.matchMedia('(max-width: 768px)').matches;
      if (isMobile) {
        ring.style.display = 'none';
        dot.style.display = 'none';
        glow.style.display = 'none';
      } else {
        ring.style.display = '';
        dot.style.display = '';
        glow.style.display = '';
      }
    });
  }

  /* ════════════════════════════════════════════════════════════
     3. Theme Toggle
     ════════════════════════════════════════════════════════════ */
  function initThemeToggle() {
    const toggle = $('#themeToggle');
    const toggleMobile = $('#themeToggleMobile');
    const html = document.documentElement;

    // Load saved theme
    const saved = localStorage.getItem('theme');
    if (saved) {
      html.setAttribute('data-theme', saved);
    }

    function toggleTheme() {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    }

    on(toggle, 'click', toggleTheme);
    on(toggleMobile, 'click', toggleTheme);
  }

  /* ════════════════════════════════════════════════════════════
     4. Navbar Scroll + Active Link + Progress
     ════════════════════════════════════════════════════════════ */
  function initNavbar() {
    const navbar = $('#navbar');
    const progress = $('#scrollProgress');
    const navLinks = $$('.nav-link');
    const sections = navLinks
      .map(link => link.getAttribute('href').replace('#', ''))
      .map(id => document.getElementById(id))
      .filter(Boolean);

    function handleScroll() {
      const scrollY = window.scrollY;

      // Navbar background
      if (scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      // Scroll progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      progress.style.width = pct + '%';

      // Active section
      const reversed = [...sections].reverse();
      for (const section of reversed) {
        if (scrollY >= section.offsetTop - 200) {
          const id = section.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
          break;
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ════════════════════════════════════════════════════════════
     5. Mobile Menu
     ════════════════════════════════════════════════════════════ */
  function initMobileMenu() {
    const btn = $('#mobileMenuBtn');
    const menu = $('#mobileMenu');
    if (!btn || !menu) return;

    function closeMenu() {
      menu.classList.remove('open');
      btn.classList.remove('open');
      document.body.style.overflow = '';
    }

    btn.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      btn.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    $$('.mobile-link', menu).forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close on outside click
    menu.addEventListener('click', (e) => {
      if (e.target === menu) closeMenu();
    });
  }

  /* ════════════════════════════════════════════════════════════
     6. Particles Background
     ════════════════════════════════════════════════════════════ */
  function initParticles() {
    if (typeof particlesJS === 'undefined') return;
    particlesJS('particles', {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 900 } },
        color: { value: ['#00eeff', '#7b2ff7', '#ff3366'] },
        shape: { type: 'circle' },
        opacity: {
          value: 0.5,
          random: true,
          anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
        },
        size: {
          value: 3,
          random: true,
          anim: { enable: true, speed: 2, size_min: 0.5, sync: false }
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: '#00eeff',
          opacity: 0.2,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: true,
          straight: false,
          out_mode: 'out',
          bounce: false
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.5 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }

  /* ════════════════════════════════════════════════════════════
     7. Typewriter Effect
     ════════════════════════════════════════════════════════════ */
  function initTypewriter() {
    const el = $('#typewriter');
    if (!el) return;

    const roles = ['Full Stack Developer', 'UI/UX Designer', 'Backend Developer', 'Frontend Developer'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const current = roles[roleIndex];
      if (!isDeleting) {
        el.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(type, 2000);
          return;
        }
      } else {
        el.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(type, isDeleting ? 40 : 80);
    }
    type();
  }

  /* ════════════════════════════════════════════════════════════
     8. Code Terminal Animation
     ════════════════════════════════════════════════════════════ */
  function initTerminal() {
    const body = $('#terminalBody');
    if (!body) return;

    const lines = [
      { html: '<span class="terminal-comment">// DannyByte Developer Profile</span>' },
      { html: '<span class="terminal-keyword">const</span> <span class="terminal-variable">developer</span> = {' },
      { html: '  <span class="terminal-variable">name</span>: <span class="terminal-string">\'DannyByte\'</span>,' },
      { html: '  <span class="terminal-variable">role</span>: <span class="terminal-string">\'Full Stack\'</span>,' },
      { html: '  <span class="terminal-variable">experience</span>: <span class="terminal-number">3</span>,' },
      { html: '  <span class="terminal-variable">skills</span>: [<span class="terminal-string">\'React\'</span>, <span class="terminal-string">\'Node\'</span>, <span class="terminal-string">\'TS\'</span>],' },
      { html: '  <span class="terminal-variable">available</span>: <span class="terminal-keyword">true</span>,' },
      { html: '  <span class="terminal-function">build</span>(<span class="terminal-variable">idea</span>) {' },
      { html: '    <span class="terminal-keyword">return</span> <span class="terminal-keyword">new</span> <span class="terminal-function">Project</span>(<span class="terminal-variable">idea</span>);' },
      { html: '  },' },
      { html: '};' },
      { html: '' },
      { html: '<span class="terminal-comment">// Ready to build something amazing!</span>' },
      { html: '<span class="terminal-variable">developer</span>.<span class="terminal-function">build</span>(<span class="terminal-string">\'your-idea\'</span>);' },
      { html: '<span class="terminal-comment">// Let\'s code! 🚀</span>' }
    ];

    let index = 0;
    function addLine() {
      if (index >= lines.length) return;
      const line = document.createElement('div');
      line.className = 'terminal-line';
      line.innerHTML = lines[index].html;
      body.appendChild(line);
      index++;
      setTimeout(addLine, 200);
    }
    setTimeout(addLine, 1500);
  }

  /* ════════════════════════════════════════════════════════════
     9. Scroll Animations (IntersectionObserver)
     ════════════════════════════════════════════════════════════ */
  function initScrollAnimations() {
    const elements = $$('[data-animate]');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, parseInt(delay));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach(el => observer.observe(el));
  }

  /* ════════════════════════════════════════════════════════════
     10. Animated Counters
     ════════════════════════════════════════════════════════════ */
  function initCounters() {
    const counters = $$('.stat-number');
    if (!counters.length) return;

    const animateCounter = (el) => {
      const target = parseInt(el.dataset.target);
      const duration = 2000;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        el.textContent = Math.floor(eased * target) + '+';
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(c => observer.observe(c));
  }

  /* ════════════════════════════════════════════════════════════
     11. Skill Bars Animation
     ════════════════════════════════════════════════════════════ */
  function initSkillBars() {
    const bars = $$('.skill-progress-fill');
    if (!bars.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const progress = entry.target.dataset.progress;
            entry.target.style.width = progress + '%';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    bars.forEach(bar => observer.observe(bar));
  }

  /* ════════════════════════════════════════════════════════════
     12. Service Card Spotlight (mouse follow)
     ════════════════════════════════════════════════════════════ */
  function initServiceSpotlight() {
    if (isMobile) return;

    $$('.service-card').forEach(card => {
      const spotlight = $('.service-spotlight', card);
      if (!spotlight) return;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        spotlight.style.left = x + 'px';
        spotlight.style.top = y + 'px';
      });
    });
  }

  /* ════════════════════════════════════════════════════════════
     13. Project Cards 3D Tilt
     ════════════════════════════════════════════════════════════ */
  function init3DTilt() {
    if (isMobile) return;

    $$('[data-tilt]').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ════════════════════════════════════════════════════════════
     14. Project Modals
     ════════════════════════════════════════════════════════════ */
  function initModals() {
    const modals = $$('.modal');

    $$('[data-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.modal;
        const modal = $('#' + id);
        if (modal) {
          modal.classList.add('open');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    modals.forEach(modal => {
      const close = $('[data-close-modal]', modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal || (close && close.contains(e.target))) {
          modal.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        modals.forEach(m => m.classList.remove('open'));
        document.body.style.overflow = '';
      }
    });
  }

  /* ════════════════════════════════════════════════════════════
     15. Testimonials Carousel
     ════════════════════════════════════════════════════════════ */
  function initTestimonials() {
    const track = $('#testimonialsTrack');
    const dotsContainer = $('#testimonialsDots');
    if (!track || !dotsContainer) return;

    const cards = $$('.testimonial-card', track);
    const total = cards.length;
    let current = 0;
    let autoplay;

    // Create dots
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });

    const dots = $$('.testimonial-dot', dotsContainer);

    function goTo(index) {
      current = (index + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
      restartAutoplay();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function startAutoplay() {
      autoplay = setInterval(next, 6000);
    }
    function restartAutoplay() {
      clearInterval(autoplay);
      startAutoplay();
    }

    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoplay));
    track.addEventListener('mouseleave', startAutoplay);

    // Touch swipe
    let startX = 0;
    track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      clearInterval(autoplay);
    });
    track.addEventListener('touchend', (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) next(); else prev();
      }
      startAutoplay();
    });

    startAutoplay();
  }

  /* ════════════════════════════════════════════════════════════
     16. Contact Form (FormSubmit.co)
     ════════════════════════════════════════════════════════════ */
  function initContactForm() {
    const form = $('#contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = $('button[type="submit"]', form);
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      try {
        const formData = new FormData(form);
        const response = await fetch('https://formsubmit.co/ajax/ceballosdaniel505@gmail.com', {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: formData
        });

        if (response.ok) {
          showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
          form.reset();
        } else {
          throw new Error('Failed to send');
        }
      } catch (err) {
        showToast('Something went wrong. Please try again or email me directly.', 'error');
      } finally {
        btn.textContent = originalText;
        btn.disabled = false;
      }
    });
  }

  /* ════════════════════════════════════════════════════════════
     17. Toast Notifications
     ════════════════════════════════════════════════════════════ */
  function showToast(message, type = 'success') {
    const container = $('#toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icon = type === 'success'
      ? '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
      : '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';

    toast.innerHTML = `${icon}<span class="toast-message">${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  /* ════════════════════════════════════════════════════════════
     18. Back to Top Button
     ════════════════════════════════════════════════════════════ */
  function initBackToTop() {
    const btn = $('#backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ════════════════════════════════════════════════════════════
     19. Smooth Scroll for Anchor Links
     ════════════════════════════════════════════════════════════ */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.offsetTop - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  /* ════════════════════════════════════════════════════════════
     20. Start Animations (after loader)
     ════════════════════════════════════════════════════════════ */
  function startAnimations() {
    initParticles();
    initTypewriter();
    initTerminal();
    initScrollAnimations();
    initCounters();
    initSkillBars();
    initServiceSpotlight();
    init3DTilt();
    initModals();
    initTestimonials();
    initContactForm();
    initBackToTop();
    initSmoothScroll();
  }

  /* ════════════════════════════════════════════════════════════
     Initialize on DOM Ready
     ════════════════════════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCustomCursor();
    initThemeToggle();
    initNavbar();
    initMobileMenu();
  });

})();
