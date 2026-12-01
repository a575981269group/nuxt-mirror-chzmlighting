
  // ── Lenis smooth scroll ──
  if (window.Lenis && window.gsap && window.ScrollTrigger) {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;
  }

  // ── Custom cursor ──
  if (window.gsap && window.ScrollTrigger) {
  const dot  = document.getElementById('chzm-cursor-dot');
  const ring = document.getElementById('chzm-cursor-ring');
  if (dot && ring) {
    let rx = 0, ry = 0, mx = 0, my = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    function moveCursor() {
      gsap.set(dot, { x: mx, y: my });
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      gsap.set(ring, { x: rx, y: ry });
      requestAnimationFrame(moveCursor);
    }
    moveCursor();
  }

  // ── Scroll reveal animations ──
  gsap.registerPlugin(ScrollTrigger);

  // Sections fade-up
  document.querySelectorAll('.shopify-section > *:not(.header-wrapper):not(.footer)').forEach(el => {
    if (!el.closest('[data-chzm-skip]')) {
      gsap.from(el, {
        opacity: 0, y: 40, duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    }
  });

  // Product cards stagger
  document.querySelectorAll('.product-grid, .collection-list, .card-grid').forEach(grid => {
    gsap.from(grid.querySelectorAll('.card-wrapper, .collection-grid__item'), {
      opacity: 0, y: 30, stagger: 0.08, duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: grid, start: 'top 85%', once: true }
    });
  });

  // Headings slide-up
  document.querySelectorAll('.title, h2.title, .section-header__title').forEach(el => {
    gsap.from(el, {
      opacity: 0, y: 24, duration: 0.8,
      ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }
    });
  });

  // Gold divider line draw
  document.querySelectorAll('.section-header').forEach(el => {
    gsap.from(el, {
      '--chzm-line-w': '0px',
      duration: 0.6,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true }
    });
  });

  // Lazy image fade-in
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.addEventListener('load', () => img.classList.add('loaded'));
    if (img.complete) img.classList.add('loaded');
  });

  // Hero banner parallax
  document.querySelectorAll('.banner__media').forEach(el => {
    gsap.to(el, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: { trigger: el.closest('.banner'), scrub: true }
    });
  });

  // Counter animation for stats
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    gsap.from({ val: 0 }, {
      val: target, duration: 1.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate() { el.textContent = Math.round(this.targets()[0].val).toLocaleString(); }
    });
  });
  }
  