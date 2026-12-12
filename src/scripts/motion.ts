// Smooth scroll + scroll-triggered reveals. Fully disabled under prefers-reduced-motion.
// Usage in markup: data-reveal (fade-up), data-reveal-words (word-by-word), data-count="120" (counter).
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Runs after load so the hero paints first (the scroll setup was delaying LCP). Hero text has no reveal.
const init = () => {
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).__lenis = lenis; // used by modals to stop/start scrolling

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  gsap.utils.toArray<HTMLElement>('[data-reveal-words]').forEach((el) => {
    const words = el.textContent!.trim().split(/\s+/);
    // Words start in cream-dim (passes contrast) and settle to cream, instead of fading from opacity 0.15.
    const css = getComputedStyle(document.documentElement);
    const dim = css.getPropertyValue('--color-cream-dim').trim();
    const full = css.getPropertyValue('--color-cream').trim();
    el.innerHTML = words.map((w) => `<span class="inline-block">${w}</span>`).join(' ');
    gsap.fromTo(el.children, { color: dim }, { color: full, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });

  // Parallax: element drifts ±6% against its own frame (wrapper must be overflow-hidden, element scaled ~1.15).
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, { v: end, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = Math.round(obj.v).toString(); } });
  });
};

if (!reduce) {
  if (document.readyState === 'complete') init();
  else window.addEventListener('load', init);
}
