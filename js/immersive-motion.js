/* Immersive motion layer: no dependencies, touch-aware and reduced-motion safe. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const body = document.body;
  const progress = document.createElement('div');
  progress.className = 'motion-progress';
  progress.setAttribute('aria-hidden', 'true');
  body.appendChild(progress);

  const orb = document.createElement('div');
  orb.className = 'motion-orb';
  orb.setAttribute('aria-hidden', 'true');
  document.querySelector('.cinematic-hero')?.appendChild(orb);

  const nameParts = document.querySelectorAll('.hero-name .given, .hero-name .family');
  nameParts.forEach(part => {
    const text = part.textContent;
    part.textContent = '';
    [...text].forEach((char, index) => {
      const span = document.createElement('span');
      span.className = 'hero-char';
      span.style.setProperty('--char-index', index);
      span.textContent = char === ' ' ? '\u00a0' : char;
      part.appendChild(span);
    });
  });

  const revealTargets = document.querySelectorAll('.proof-item, .intro-main .editorial-heading, .featured-work, .values-list > div, .contact-banner h2');
  if (!reduce && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-reveal', 'is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .16, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(el => { el.classList.add('motion-reveal'); revealObserver.observe(el); });
  } else revealTargets.forEach(el => el.classList.add('is-in'));

  let ticking = false;
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; }
  }, { passive: true });
  updateProgress();

  if (reduce) return;

  if (finePointer && window.innerWidth > 900) {
    body.classList.add('motion-ready');
    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'motion-cursor';
    ring.className = 'motion-cursor-ring';
    dot.setAttribute('aria-hidden', 'true');
    ring.setAttribute('aria-hidden', 'true');
    body.append(dot, ring);
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    window.addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.style.left = x+'px'; dot.style.top = y+'px'; }, { passive:true });
    const follow = () => { rx += (x-rx)*.18; ry += (y-ry)*.18; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(follow); };
    follow();
    document.querySelectorAll('a,button,.featured-work').forEach(el => {
      el.addEventListener('pointerenter', () => ring.classList.add('is-hovering'));
      el.addEventListener('pointerleave', () => ring.classList.remove('is-hovering'));
    });
  }

  const visual = document.querySelector('.hero-visual');
  if (visual && finePointer && window.innerWidth > 900) {
    visual.addEventListener('pointermove', e => {
      const rect = visual.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - .5;
      const py = (e.clientY - rect.top) / rect.height - .5;
      visual.style.transform = 'perspective(900px) rotateY('+(px*7)+'deg) rotateX('+(-py*7)+'deg) translateY(-4px)';
    });
    visual.addEventListener('pointerleave', () => { visual.style.transform = ''; });
  }

  document.querySelectorAll('.featured-work').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX-r.left)/r.width, py = (e.clientY-r.top)/r.height;
      card.style.setProperty('--pointer-x', (px*100)+'%');
      card.style.setProperty('--pointer-y', (py*100)+'%');
      if (finePointer && window.innerWidth > 900) {
        card.style.transform = 'perspective(900px) rotateX('+((.5-py)*5)+'deg) rotateY('+((px-.5)*7)+'deg) translateY(-5px)';
      }
    });
    card.addEventListener('pointerleave', () => { card.style.transform=''; });
  });

  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('pointermove', e => {
      if (!finePointer || window.innerWidth <= 900) return;
      const r = button.getBoundingClientRect();
      const dx = (e.clientX-r.left-r.width/2)*.08;
      const dy = (e.clientY-r.top-r.height/2)*.12;
      button.style.transform = 'translate('+dx+'px,'+dy+'px)';
    });
    button.addEventListener('pointerleave', () => { button.style.transform=''; });
  });
})();
