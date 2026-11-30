(function () {
  const targets = '.section-header, .card, .about-body, .about-photo, .timeline-item, .skills-section, .contact-grid, .rec-grid, .projects-grid, .events-grid, .certs-grid';
  document.querySelectorAll(targets).forEach((item, index) => {
    item.classList.add('reveal');
    if (index % 3 === 1) item.classList.add('reveal-delay');
  });
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(item => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  items.forEach(item => observer.observe(item));
})();