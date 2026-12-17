import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

/**
 * Motion layer. Content is fully readable before (and without) this script:
 * every effect starts from the visible state the HTML already has.
 * Nothing runs when the visitor asks for reduced motion.
 */
export function initMotion() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;

  gsap.registerPlugin(ScrollTrigger, SplitText);
  const ease = 'power3.out';

  // Smooth scrolling, kept in sync with ScrollTrigger.
  const lenis = new Lenis({ lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Anchor links go through Lenis so they stay smooth.
  document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((a) => {
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    a.addEventListener('click', (e) => {
      const target = document.querySelector(url.hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -80 });
      history.replaceState(null, '', url.hash);
    });
  });

  document.fonts.ready.then(() => {
    // Headings marked data-lines rise line by line.
    document.querySelectorAll<HTMLElement>('[data-lines]').forEach((el) => {
      const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
      const intro = el.closest('[data-intro]');
      gsap.from(split.lines, {
        yPercent: 105, duration: 0.9, ease, stagger: 0.08,
        delay: intro ? 0.25 : 0,
        scrollTrigger: intro ? undefined : { trigger: el, start: 'top 85%', once: true },
      });
    });

    // Blocks marked data-reveal fade up when they enter.
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      once: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease, stagger: 0.1 }),
    });

    // Big numbers count up from zero when they enter (only plain integers).
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
      const to = Number(el.dataset.count);
      if (!Number.isFinite(to)) return;
      const fmt = el.dataset.format ?? '{n}';
      const o = { n: 0 };
      gsap.to(o, {
        n: to, duration: 1.2, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        onUpdate: () => { el.textContent = fmt.replace('{n}', String(Math.round(o.n))); },
      });
    });

    // Portrait: arrives softly, then drifts and fades as the page scrolls.
    const wide = matchMedia('(min-width: 761px)').matches;
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      // Two separate targets so the two tweens never fight over the same opacity:
      // the frame plays the arrival once, the image follows the scroll.
      const frame = (el.closest('[data-parallax-frame]') as HTMLElement | null) ?? el.parentElement!;
      gsap.fromTo(frame, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 1.2, ease, clearProps: 'transform' });
      if (!wide) return; // on phones the portrait sits below the text: no drift, no fade
      gsap.fromTo(el,
        { yPercent: 0, opacity: 1 },
        {
          yPercent: Number(el.dataset.parallax) || 18,
          opacity: 0.25,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
        });
    });

    ScrollTrigger.refresh();
  });

  // Name: a discreet width shift with the mouse, fine pointers only.
  const name = document.querySelector<HTMLElement>('[data-name]');
  if (name && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const [first, last] = name.querySelectorAll<HTMLElement>('[data-w]');
    const setFirst = gsap.quickTo(first, '--w', { duration: 0.6, ease });
    const setLast = gsap.quickTo(last, '--w', { duration: 0.6, ease });
    addEventListener('pointermove', (e) => {
      const t = e.clientX / innerWidth - 0.5; // -0.5 .. 0.5
      setFirst(100 + t * 16);
      setLast(100 - t * 16);
    }, { passive: true });
  }
}
