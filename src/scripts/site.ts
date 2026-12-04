// Site-wide progressive enhancements. Everything works (content visible, links usable) without JS.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Header: solid background once the page scrolls
const header = document.querySelector<HTMLElement>('.site-header');
const onScroll = () => header?.setAttribute('data-scrolled', String(window.scrollY > 12));
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const setMenu = (open: boolean) => {
  if (!toggle || !menu) return;
  toggle.setAttribute('aria-expanded', String(open));
  menu.toggleAttribute('data-open', open);
  document.documentElement.classList.toggle('overflow-hidden', open);
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

// Scroll reveal
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealEls.forEach((el) => io.observe(el));
}

// Analytics: count WhatsApp / call / email clicks as leads (GA4 "generate_lead", by method).
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  const gtag = (window as any).gtag;
  if (!a || !gtag || a.hasAttribute('data-no-lead')) return; // e.g. "Share this quote" links Walaa sends to clients
  const href = a.getAttribute('href') || '';
  const method = href.startsWith('https://wa.me/') ? 'whatsapp' : href.startsWith('tel:') ? 'phone' : href.startsWith('mailto:') ? 'email' : '';
  if (method) gtag('event', 'generate_lead', { method, link_location: a.closest('header, footer, main, [aria-label]')?.tagName.toLowerCase() });
});

// Autoplay muted loop videos only while on screen (saves bandwidth & battery).
// Videos use preload="none" + poster, so nothing downloads until they are visible.
const loops = document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const vio = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        const v = target as HTMLVideoElement;
        if (isIntersecting) v.play().catch(() => {});
        else v.pause();
      }),
    { threshold: 0.25 },
  );
  loops.forEach((v) => vio.observe(v));
}

// ---------------------------------------------------------------------------
// Mouse effects — custom cursor, hover labels, magnetic buttons, 3D tilt.
// Only for a real mouse (fine pointer + hover) and when motion is allowed.
// Labels: add data-cursor="View" to any link/element. Buttons (.btn) are magnetic
// by default; tune with data-magnetic="0.2" or disable with data-magnetic="0".
// ---------------------------------------------------------------------------
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (finePointer && !reduceMotion) {
  const root = document.documentElement;
  const ring = document.querySelector<HTMLElement>('.cursor');
  const dot = document.querySelector<HTMLElement>('.cursor-dot');
  const label = ring?.querySelector<HTMLElement>('.cursor__label');
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  if (ring && dot && label) {
    root.classList.add('has-cursor');
    const pos = { ...mouse };
    let seen = false;
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!seen) { seen = true; pos.x = mouse.x; pos.y = mouse.y; }
    }, { passive: true });
    document.addEventListener('mouseleave', () => { ring.classList.add('is-hidden'); dot.classList.add('is-hidden'); });
    document.addEventListener('mouseenter', () => { ring.classList.remove('is-hidden'); dot.classList.remove('is-hidden'); });
    const tick = () => {
      pos.x = lerp(pos.x, mouse.x, 0.16);
      pos.y = lerp(pos.y, mouse.y, 0.16);
      ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      requestAnimationFrame(tick);
    };
    tick();
    document.addEventListener('pointerover', (e) => {
      const el = (e.target as Element | null)?.closest?.('[data-cursor], a, button, label, select, summary') as HTMLElement | null;
      const text = el?.dataset.cursor;
      ring.classList.toggle('is-hover', !!el);
      ring.classList.toggle('is-label', !!text);
      if (text) label.textContent = text;
    });
  }

  // Magnetic buttons
  document.querySelectorAll<HTMLElement>('.btn, [data-magnetic]').forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic ?? '0.2');
    if (!strength) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  // 3D tilt: cards turn toward the mouse like a product on a turntable, with a soft light glare.
  // Add data-tilt (max angle, default 8°) to any element; data-tilt="0" disables it.
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const max = parseFloat(el.dataset.tilt || '8');
    if (!max) return;
    let frame = 0;
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width; // 0 → 1
        const y = (e.clientY - r.top) / r.height;
        el.classList.add('is-tilting');
        el.style.setProperty('--mx', `${x * 100}%`);
        el.style.setProperty('--my', `${y * 100}%`);
        el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * max * 2}deg) rotateY(${(x - 0.5) * max * 2}deg) scale(1.02)`;
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      el.classList.remove('is-tilting');
      el.style.transform = '';
    });
  });
}
