(() => {
  const header = document.querySelector('.nav-shell');
  const hero = document.querySelector('.hero');
  const stage = hero?.querySelector('.hero-sticky');
  const image = hero?.querySelector('.hero-image');
  const title = hero?.querySelector('.hero-center');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 901px)');
  let scheduled = false;
  let focusEnabled = false;

  function paint() {
    header?.classList.toggle('is-scrolled', scrollY > 48);
    if (focusEnabled && hero && stage && image && title) {
      const travel = Math.max(1, hero.offsetHeight - stage.offsetHeight);
      const progress = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / travel));
      image.style.filter = 'blur(' + ((1 - progress) * 3).toFixed(2) + 'px)';
      image.style.transform = 'scale(' + (1.06 - progress * .035).toFixed(4) + ')';
      title.style.opacity = String(1 - progress * .85);
      title.style.transform = 'translateY(' + (-progress * 28).toFixed(1) + 'px)';
      hero.style.setProperty('--hero-progress', String(progress));
    }
    scheduled = false;
  }
  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(paint);
    }
  }
  function configure() {
    focusEnabled = desktop.matches && !motion.matches;
    hero?.classList.toggle('has-focus-motion', focusEnabled);
    if (!focusEnabled) {
      image?.style.removeProperty('filter');
      image?.style.removeProperty('transform');
      title?.style.removeProperty('opacity');
      title?.style.removeProperty('transform');
      hero?.style.removeProperty('--hero-progress');
    }
    schedule();
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  motion.addEventListener('change', configure);
  desktop.addEventListener('change', configure);
  configure();

  // Content and links stay accessible without observers or JavaScript.
  if ('IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('.nav-shell nav a')];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const link = links.find(item => item.getAttribute('href') === '#' + entry.target.id);
        if (entry.isIntersecting) {
          links.forEach(item => item.removeAttribute('aria-current'));
          link?.setAttribute('aria-current', 'location');
        } else {
          link?.removeAttribute('aria-current');
        }
      }
    }, { rootMargin: '-18% 0px -55% 0px', threshold: 0 });
    links.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (section) observer.observe(section);
    });
  }
})();
