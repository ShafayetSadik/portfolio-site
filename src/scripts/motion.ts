import { waapi, spring, stagger, utils } from 'animejs';

// Springy motion. Everything uses waapi.animate on `transform`/`opacity`, so the
// browser runs it off the main thread; the springs become native easing curves.
const root = document.documentElement;
const phone = matchMedia('(max-width: 767.98px)').matches;
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const SHIFT = phone ? 14 : 24;
const STEP = phone ? 40 : 60;
const FADE = 'outQuad';

const pop = spring({ bounce: 0.45, duration: 620 }); // playful: portrait
const settle = spring({ bounce: 0.28, duration: 560 }); // calmer: page content
const snap = spring({ bounce: 0.6, duration: 480 }); // pointer reactions

type Targets = Parameters<typeof waapi.animate>[0];
const rise = (els: Targets, delay: number | ReturnType<typeof stagger> = 0, ease = settle) => {
  waapi.animate(els, { transform: [`translateY(${SHIFT}px)`, 'translateY(0px)'], delay, ease });
  waapi.animate(els, { opacity: [0, 1], duration: 420, delay, ease: FADE });
};
// A quick squash and stretch, like pressing on something soft.
const wobble = (el: Element, k = 1) =>
  waapi.animate(el as HTMLElement, {
    transform: [
      'scale(1, 1)',
      `scale(${1 + 0.045 * k}, ${1 - 0.045 * k})`,
      `scale(${1 - 0.03 * k}, ${1 + 0.03 * k})`,
      `scale(${1 + 0.015 * k}, ${1 - 0.015 * k})`,
      'scale(1, 1)',
    ],
    duration: 700,
    ease: 'inOutSine',
  });

function initIntro() {
  rise(document.querySelectorAll<HTMLElement>('[data-hero-item]'), stagger(80, { start: 80 }));
  // The name only fades in: no movement.
  waapi.animate('[data-hero-name]', { opacity: [0, 1], duration: 500, ease: FADE });

  const portrait = document.querySelector<HTMLElement>('[data-hero-portrait]');
  const figure = document.querySelector<HTMLElement>('[data-figure]');
  const wrap = document.querySelector<HTMLElement>('[data-blob-wrap]');
  if (portrait) waapi.animate(portrait, { opacity: [0, 1], duration: 400, ease: FADE });
  if (figure) waapi.animate(figure, { transform: ['translateY(12%)', 'translateY(0%)'], delay: 160, ease: settle });
  if (wrap) waapi.animate(wrap, { transform: ['scale(0.55)', 'scale(1)'], delay: 60, ease: pop });

  initBlob(portrait, figure, wrap);
}

// The soft shape behind the portrait: slow turning, plus a nudge from the pointer.
function initBlob(portrait: HTMLElement | null, figure: HTMLElement | null, wrap: HTMLElement | null) {
  const blob = document.querySelector<HTMLElement>('[data-blob]');
  const ring = document.querySelector<HTMLElement>('[data-blob-ring]');
  if (!portrait || !figure || !wrap || !blob || !ring) return;

  const loops = [
    waapi.animate(blob, {
      transform: ['rotate(0deg) scale(1, 1)', 'rotate(120deg) scale(1.04, 0.97)', 'rotate(240deg) scale(0.97, 1.04)', 'rotate(360deg) scale(1, 1)'],
      duration: 18000, loop: true, ease: 'linear',
    }),
    waapi.animate(ring, {
      transform: ['rotate(0deg) scale(1.02, 0.98)', 'rotate(-180deg) scale(0.98, 1.03)', 'rotate(-360deg) scale(1.02, 0.98)'],
      duration: 26000, loop: true, ease: 'linear',
    }),
  ];
  // Nothing to turn while it is off screen.
  new IntersectionObserver(([e]) => loops.forEach((l) => (e.isIntersecting ? l.resume() : l.pause()))).observe(portrait);

  const squish = wrap.querySelector('[data-blob-squish]');
  portrait.addEventListener('pointerdown', () => {
    if (squish) wobble(squish, 1.8);
    wobble(figure.firstElementChild!, 0.6);
  });

  if (!canHover) return;
  let queued = false;
  let px = 0;
  let py = 0;
  const header = document.getElementById('top')!;
  const move = (x: number, y: number) => {
    waapi.animate(wrap, { transform: `translate(${x * 22}px, ${y * 16}px)`, duration: 900, ease: 'outExpo' });
    waapi.animate(figure, { transform: `translate(${x * -7}px, 0px)`, duration: 900, ease: 'outExpo' });
  };
  let ready = false;
  setTimeout(() => (ready = true), 1800); // let the entrance finish first
  header.addEventListener('pointermove', (e) => {
    px = e.clientX / innerWidth - 0.5;
    py = e.clientY / innerHeight - 0.5;
    if (queued || !ready) return;
    queued = true;
    setTimeout(() => {
      queued = false;
      move(px, py);
    }, 90);
  }, { passive: true });
  header.addEventListener('pointerleave', () => {
    if (!ready) return;
    waapi.animate(wrap, { transform: 'translate(0px, 0px)', ease: snap });
    waapi.animate(figure, { transform: 'translate(0px, 0px)', ease: snap });
  });
}

// Small reactions to the mouse. Skipped on touch screens.
function initPointer() {
  document.querySelectorAll<HTMLElement>('[data-jelly]').forEach((el) => {
    el.addEventListener('pointerenter', () => wobble(el, el.classList.contains('thumb') ? 1.1 : 0.45));
  });
  // Buttons lean toward the pointer, then spring back.
  document.querySelectorAll<HTMLElement>('[data-magnet]').forEach((el) => {
    let box: DOMRect;
    el.addEventListener('pointerenter', () => (box = el.getBoundingClientRect()));
    el.addEventListener('pointermove', (e) => {
      const x = utils.clamp((e.clientX - box.left) / box.width - 0.5, -0.5, 0.5);
      const y = utils.clamp((e.clientY - box.top) / box.height - 0.5, -0.5, 0.5);
      el.style.transform = `translate(${x * 10}px, ${y * 8}px)`;
    });
    el.addEventListener('pointerleave', () => {
      const from = el.style.transform || 'translate(0px, 0px)';
      el.style.transform = '';
      waapi.animate(el, { transform: [from, 'translate(0px, 0px)'], ease: snap });
    });
  });
}

// Runs `play` once the element's top passes a little above the viewport bottom.
// The huge top margin makes anything *above* the viewport count as seen too,
// so elements the visitor jumped past (anchor links, fast scrolls, reload
// mid-page) still reveal. IntersectionObserver avoids layout reads on scroll.
const pending = new Map<Element, () => void>();
const seen = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      seen.unobserve(entry.target);
      pending.get(entry.target)?.();
      pending.delete(entry.target);
    }
  },
  { rootMargin: phone ? '100000px 0px -30px 0px' : '100000px 0px -60px 0px' },
);
function whenSeen(el: Element, play: () => void) {
  pending.set(el, play);
  seen.observe(el);
}

// Sections spring in as they come into view.
function initReveals() {
  document.querySelectorAll<HTMLElement>('[data-rule]').forEach((el) => {
    whenSeen(el, () => waapi.animate(el, { transform: ['scaleX(0)', 'scaleX(1)'], duration: 1100, ease: 'outExpo' }));
  });
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => whenSeen(el, () => rise(el)));
  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
    whenSeen(group, () => {
      rise(items, stagger(STEP));
      // Tiles inside the rows wobble once as they land.
      group.querySelectorAll('.thumb').forEach((t, i) => setTimeout(() => wobble(t), 220 + i * STEP));
    });
  });
}

// The head script only sets .motion when the visitor allows motion.
// .motion-ready cancels the CSS fallback reveal, so it is only set once setup succeeded.
if (root.classList.contains('motion')) {
  try {
    initIntro();
    initReveals();
    if (canHover) initPointer();
    root.classList.add('motion-ready');
  } catch (err) {
    root.classList.remove('motion');
    console.error(err);
  }
}
