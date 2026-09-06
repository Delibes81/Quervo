(() => {
  const root = document.documentElement;
  const overlay = document.getElementById('intro');
  if (!root.classList.contains('intro-pending') || !overlay) return;
  const word = overlay.querySelector('.intro-word');
  const q = overlay.querySelector('.intro-q');
  const tail = overlay.querySelector('.intro-tail');
  const caption = overlay.querySelector('.intro-caption');
  const skip = overlay.querySelector('.intro-skip');
  const content = [...document.querySelectorAll('body > header, body > main, body > .skip-link')];
  const previousInert = content.map(element => element.inert);
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const animations = new Set();
  const timers = new Map();
  let stopped = false;

  function finish() {
    if (stopped) return;
    stopped = true;
    const restoreFocus = overlay.contains(document.activeElement);
    animations.forEach(animation => animation.cancel());
    timers.forEach((resolve, timer) => { clearTimeout(timer); resolve(); });
    timers.clear();
    clearTimeout(window.quervoIntroFallback);
    root.classList.remove('intro-pending');
    overlay.hidden = true;
    content.forEach((element, index) => { element.inert = previousInert[index]; });
    preference.removeEventListener('change', onPreference);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('pagehide', finish);
    window.removeEventListener('pageshow', onPageShow);
    if (restoreFocus) {
      const main = document.getElementById('contenido');
      main?.setAttribute('tabindex', '-1');
      main?.focus({ preventScroll: true });
    }
    delete window.quervoFinishIntro;
  }
  function onPreference(event) { if (event.matches) finish(); }
  function onKey(event) { if (event.key === 'Escape') finish(); }
  function onPageShow(event) { if (event.persisted) finish(); }
  function wait(ms) {
    return new Promise(resolve => {
      const timer = setTimeout(() => { timers.delete(timer); resolve(); }, ms);
      timers.set(timer, resolve);
    });
  }
  function animate(element, frames, options) {
    if (stopped) return Promise.resolve();
    const animation = element.animate(frames, { fill: 'forwards', ...options });
    animations.add(animation);
    return animation.finished.catch(() => {});
  }
  window.quervoFinishIntro = finish;
  if (preference.matches || typeof q?.animate !== 'function' || !word || !tail) {
    finish();
    return;
  }
  overlay.hidden = false;
  content.forEach(element => { element.inert = true; });
  skip.addEventListener('click', finish);
  document.addEventListener('keydown', onKey);
  preference.addEventListener('change', onPreference);
  window.addEventListener('pagehide', finish);
  window.addEventListener('pageshow', onPageShow);
  // The boot watchdog also restores the page if an animation ever stalls.
  const letters = [...tail.children];
  const final = 'UERVO';
  const intermediate = 'UEXVO';

  async function fold(letter, value) {
    await animate(letter, [
      { transform: 'perspective(350px) rotateX(0deg)' },
      { transform: 'perspective(350px) rotateX(-90deg)' }
    ], { duration: 95, easing: 'ease-in' });
    if (stopped) return;
    letter.textContent = value;
    await animate(letter, [
      { transform: 'perspective(350px) rotateX(90deg)' },
      { transform: 'perspective(350px) rotateX(0deg)' }
    ], { duration: 135, easing: 'ease-out' });
  }

  async function run() {
    await wait(650);
    if (stopped) return;
    overlay.dataset.phase = 'split';
    await Promise.all(letters.map(async (letter, index) => {
      await wait(index < 5 ? index * 65 : (index - 5) * 35);
      if (stopped) return;
      if (index < 5) {
        await fold(letter, intermediate[index]);
        if (stopped) return;
        await fold(letter, final[index]);
      } else {
        await animate(letter, [
          { width: '.72em', opacity: 1, transform: 'rotateX(0)' },
          { width: '0em', opacity: 0, transform: 'rotateX(-90deg)' }
        ], { duration: 470, easing: 'cubic-bezier(.65,0,.2,1)' });
        if (!stopped) letter.remove();
      }
    }));
    if (stopped) return;
    overlay.dataset.phase = 'quervo';
    await wait(500);
    if (stopped) return;
    overlay.dataset.phase = 'absorb';
    const width = tail.getBoundingClientRect().width;
    tail.style.overflow = 'hidden';
    await Promise.all([
      animate(tail, [
        { width: width + 'px' },
        { width: '0px' }
      ], { duration: 720, easing: 'cubic-bezier(.7,0,.2,1)' }),
      ...[...tail.children].map((letter, index) => animate(letter, [
        { transform: 'translateX(0)', opacity: 1 },
        { transform: 'translateX(' + (-width) + 'px)', opacity: 0 }
      ], { duration: 600, delay: index * 22, easing: 'cubic-bezier(.7,0,.2,1)' })),
      animate(caption, [{ opacity: 1 }, { opacity: 0 }], { duration: 350 }),
      animate(skip, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, delay: 300 })
    ]);
    if (stopped) return;
    overlay.dataset.phase = 'q';
    await wait(180);
    if (stopped) return;
    overlay.dataset.phase = 'reveal';
    const bounds = q.getBoundingClientRect();
    const scale = Math.max(innerWidth / bounds.width, innerHeight / bounds.height) * 2.6;
    await Promise.all([
      animate(q, [
        { transform: 'scale(1)', opacity: 1, offset: 0 },
        { transform: 'scale(2)', opacity: 1, offset: .22 },
        { transform: 'scale(' + scale + ')', opacity: 0, offset: 1 }
      ], { duration: 900, easing: 'cubic-bezier(.65,0,.25,1)' }),
      animate(overlay, [
        { opacity: 1, offset: 0 },
        { opacity: 1, offset: .25 },
        { opacity: 0, offset: 1 }
      ], { duration: 900, easing: 'ease-in-out' })
    ]);
    finish();
  }
  run().catch(finish);
})();
