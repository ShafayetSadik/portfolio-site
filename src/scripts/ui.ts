import { animate, spring, waapi } from 'animejs';

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme toggle -------------------------------------------------------------
document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
    if (!reduced) {
      animate(btn.querySelectorAll('svg'), { rotate: [-90, 0], scale: [0.6, 1], duration: 450, ease: 'outBack' });
    }
  });
});

// "Show all" for long experience lists on phones ----------------------------
document.querySelectorAll<HTMLButtonElement>('[data-expand]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const list = document.getElementById(btn.dataset.expand!);
    if (!list) return;
    list.dataset.expanded = '';
    btn.hidden = true;
    btn.setAttribute('aria-expanded', 'true');
    const extras = list.querySelectorAll<HTMLElement>('[data-extra]');
    extras[0]?.setAttribute('tabindex', '-1');
    extras[0]?.focus({ preventScroll: true });
    if (!reduced) {
      animate(extras, { opacity: [0, 1], y: [8, 0], delay: (_, i) => i * 50, duration: 400, ease: 'outQuart' });
    }
  });
});

// "Read more" in the intro: opens the rest of the summary with a soft spring --
document.querySelectorAll<HTMLButtonElement>('[data-more-toggle]').forEach((btn) => {
  const box = document.getElementById(btn.dataset.moreToggle!);
  const label = btn.querySelector('[data-more-label]');
  if (!box) return;
  btn.addEventListener('click', () => {
    const open = !box.hasAttribute('data-open');
    btn.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'Show less' : 'Read more';
    box.getAnimations().forEach((a) => a.cancel());
    if (open) box.setAttribute('data-open', '');
    if (reduced) {
      if (!open) box.removeAttribute('data-open');
      return;
    }
    const h = box.scrollHeight;
    const run = box.animate({ height: open ? ['0px', `${h}px`] : [`${h}px`, '0px'], opacity: open ? [0, 1] : [1, 0] }, { duration: open ? 520 : 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    if (open) {
      animate(box.querySelectorAll('p'), { y: [10, 0], delay: (_, i) => 60 + i * 60, duration: 600, ease: spring({ bounce: 0.3, duration: 600 }) });
    } else {
      run.onfinish = () => box.removeAttribute('data-open');
    }
  });
});

// Floating back-to-top button (phones) --------------------------------------
const toTop = document.getElementById('to-top');
const intro = document.getElementById('top');
if (toTop && intro) {
  let shown = false;
  new IntersectionObserver(([e]) => {
    const show = !e.isIntersecting;
    if (show === shown) return;
    shown = show;
    if (show) {
      toTop.dataset.show = '';
      if (!reduced) animate(toTop, { opacity: [0, 1], scale: [0.8, 1], duration: 300, ease: 'outBack' });
    } else if (reduced) {
      delete toTop.dataset.show;
    } else {
      animate(toTop, { opacity: 0, scale: 0.8, duration: 200, ease: 'inQuad', onComplete: () => { if (!shown) delete toTop.dataset.show; } });
    }
  }).observe(intro);
}

// Top bar: mark the section being read and slide the line under its link ------
const strip = document.querySelector<HTMLElement>('[data-nav]');
const line = document.querySelector<HTMLElement>('[data-nav-line]');
if (strip && line) {
  const links = [...strip.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  const targets = links.map((a) => document.getElementById(a.hash.slice(1)));
  let current = -1;
  // After a click the clicked link stays marked until the visitor scrolls themselves.
  let locked = false;

  const slide = spring({ bounce: 0.35, duration: 480 });
  let at = '';
  const placeLine = (glide = false) => {
    const a = links[current];
    if (!a) return;
    const to = `translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth})`;
    if (glide && at && !reduced) waapi.animate(line, { transform: [getComputedStyle(line).transform, to], ease: slide });
    else {
      line.getAnimations().forEach((x) => x.cancel());
      line.style.transform = to;
    }
    at = to;
  };
  const fades = () => {
    strip.toggleAttribute('data-more-left', strip.scrollLeft > 4);
    strip.toggleAttribute('data-more-right', strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 4);
  };
  const setCurrent = (i: number) => {
    if (i === current) return;
    links[current]?.removeAttribute('aria-current');
    current = i;
    const a = links[i];
    a.setAttribute('aria-current', 'true');
    placeLine(true);
    // On phones, keep the current link in the middle of the row.
    strip.scrollTo({ left: a.offsetLeft - (strip.clientWidth - a.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
  };
  let queued = false;
  const update = () => {
    queued = false;
    if (locked) return;
    const vh = innerHeight;
    const left = root.scrollHeight - vh - scrollY;
    // The reading line sits under the bar, then moves down over the last screen
    // so the short sections at the end of the page get their turn too.
    const start = 160;
    const probe = start + Math.max(0, 1 - left / vh) * (vh - start);
    let i = 0;
    targets.forEach((t, k) => {
      if (t && t.getBoundingClientRect().top <= probe) i = k;
    });
    setCurrent(scrollY < 8 ? 0 : i);
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  links.forEach((a, i) =>
    a.addEventListener('click', () => {
      locked = true;
      setCurrent(i);
    }),
  );
  const unlock = () => {
    locked = false;
  };
  for (const type of ['wheel', 'touchmove', 'pointerdown', 'keydown']) addEventListener(type, unlock, { passive: true });

  addEventListener('scroll', queue, { passive: true });
  strip.addEventListener('scroll', fades, { passive: true });
  const relayout = () => {
    placeLine();
    fades();
    queue();
  };
  addEventListener('resize', relayout);
  document.fonts?.ready.then(relayout);
  update();
  fades();
}
