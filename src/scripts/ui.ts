import { spring, stagger, waapi } from 'animejs';

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Small UI motion uses the browser's own animations (no JS animation engine).
const OUT_BACK = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

// Before jumping to a section, lay out the whole page so the jump lands exactly
// (off-screen sections only have estimated heights until then; see .lazy-ok).
const layoutAll = () => root.classList.remove('lazy-ok');
document.addEventListener('click', (event) => {
  const link = event.target instanceof Element ? event.target.closest('a[href*="#"]') : null;
  if (link instanceof HTMLAnchorElement && link.pathname === location.pathname && link.hash) layoutAll();
}, { capture: true });
addEventListener('hashchange', layoutAll);

// Theme toggle -------------------------------------------------------------
document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
    if (!reduced) {
      btn.querySelectorAll('svg').forEach((svg) =>
        svg.animate({ rotate: ['-90deg', '0deg'], scale: [0.6, 1] }, { duration: 450, easing: OUT_BACK }),
      );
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
      // waapi keeps the end state, which also overrides the hidden-until-revealed style.
      waapi.animate(extras, { opacity: [0, 1], translate: ['0 8px', '0 0'], delay: stagger(50), duration: 400, ease: 'outQuart' });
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
      waapi.animate(box.querySelectorAll('p'), { translate: ['0 10px', '0 0'], delay: stagger(60, { start: 60 }), ease: spring({ bounce: 0.3, duration: 600 }) });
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
      if (!reduced) toTop.animate({ opacity: [0, 1], scale: [0.8, 1] }, { duration: 300, easing: OUT_BACK });
    } else if (reduced) {
      delete toTop.dataset.show;
    } else {
      const hide = toTop.animate({ opacity: [1, 0], scale: [1, 0.8] }, { duration: 200, easing: 'cubic-bezier(0.11, 0, 0.5, 0)', fill: 'forwards' });
      hide.onfinish = () => {
        if (!shown) delete toTop.dataset.show;
        hide.cancel();
      };
    }
  }).observe(intro);
}

// Top bar: mark the section being read and slide the line under its link ------
const strip = document.querySelector<HTMLElement>('[data-nav]');
const line = document.querySelector<HTMLElement>('[data-nav-line]');
if (strip && line) {
  const links = [...strip.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  const targets = links.map((a) => document.getElementById(a.hash.slice(1)));
  // Links inside a dropdown are shown in the bar by that dropdown's button.
  const menus = [...strip.querySelectorAll<HTMLElement>('[data-nav-menu]')];
  const triggers = menus.map((m) =>
    m.showPopover ? strip.querySelector<HTMLButtonElement>(`[popovertarget="${m.id}"]`) : null,
  );
  const menuOf = (link: HTMLAnchorElement) => menus.findIndex((m) => m.contains(link));
  const navItem = (link: HTMLAnchorElement) => triggers[menuOf(link)] ?? link;
  let current = -1;
  // After a click the clicked link stays marked until the visitor scrolls themselves.
  let locked = false;

  const placeMenu = (k: number) => {
    const trigger = triggers[k];
    if (!trigger) return;
    const { right, bottom } = trigger.getBoundingClientRect();
    menus[k].style.setProperty('--nav-menu-right', `${right}px`);
    menus[k].style.setProperty('--nav-menu-top', `${bottom + 4}px`);
  };
  menus.forEach((m, k) =>
    m.addEventListener('beforetoggle', (event) => {
      if (event.newState === 'open') placeMenu(k);
    }),
  );

  const slide = spring({ bounce: 0.35, duration: 480 });
  let at = '';
  const placeLine = (glide = false) => {
    const link = links[current];
    if (!link) return;
    const item = navItem(link);
    const to = `translateX(${item.offsetLeft}px) scaleX(${item.offsetWidth})`;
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
    menus.forEach((m, k) => triggers[k] && m.matches(':popover-open') && placeMenu(k));
  };
  const setCurrent = (i: number) => {
    if (i === current) return;
    links[current]?.removeAttribute('aria-current');
    current = i;
    const link = links[i];
    const item = navItem(link);
    link.setAttribute('aria-current', 'true');
    triggers.forEach((t) => t?.toggleAttribute('data-current', item === t));
    placeLine(true);
    // On phones, keep the current link in the middle of the row.
    strip.scrollTo({ left: item.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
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
  const select = (i: number) => {
    locked = true;
    setCurrent(i);
  };
  const syncHash = () => {
    const i = links.findIndex((link) => link.hash === location.hash);
    if (i >= 0) select(i);
    else {
      locked = false;
      queue();
    }
  };

  links.forEach((link, i) =>
    link.addEventListener('click', () => {
      const k = menuOf(link);
      if (triggers[k]) menus[k].hidePopover();
      select(i);
    }),
  );
  const unlock = () => {
    locked = false;
  };
  for (const type of ['wheel', 'touchmove', 'pointerdown', 'keydown']) addEventListener(type, unlock, { passive: true });

  addEventListener('hashchange', syncHash);
  addEventListener('scroll', queue, { passive: true });
  strip.addEventListener('scroll', fades, { passive: true });
  const relayout = () => {
    placeLine();
    fades();
    queue();
  };
  addEventListener('resize', relayout);
  document.fonts?.ready.then(relayout);
  if (location.hash) syncHash();
  update();
  fades();
}
