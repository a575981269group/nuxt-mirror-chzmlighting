
document.addEventListener('DOMContentLoaded', function() {
  // Sticky header shadow on scroll
  const header = document.querySelector('.header-wrapper');
  if (header) {
    window.addEventListener('scroll', function() {
      header.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  // Lazy image fade-in
  document.querySelectorAll('img[loading="lazy"]').forEach(function(img) {
    if (img.complete) { img.classList.add('chzm-loaded'); }
    else { img.addEventListener('load', function() { img.classList.add('chzm-loaded'); }); }
  });

  // GSAP scroll reveal (non-blocking — graceful if GSAP loads after)
  function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // Sections fade-up
    document.querySelectorAll('.shopify-section').forEach(function(section) {
      var children = section.querySelectorAll('.section-header, .card-wrapper, .multicolumn-card, .image-with-text__content');
      if (children.length) {
        gsap.from(children, {
          y: 30, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 85%', once: true }
        });
      }
    });

    // Banner heading
    document.querySelectorAll('.banner__heading').forEach(function(el) {
      gsap.from(el, {
        y: 20, opacity: 0, duration: 0.9, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    });
  }

  // Try immediately, then after a short delay for deferred scripts
  initGSAP();
  setTimeout(initGSAP, 800);
});
