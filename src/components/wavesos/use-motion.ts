import { useEffect, type RefObject } from 'react';

export function useScrollTilt(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const node = ref.current;
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!node || reduceMotion) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (viewport - rect.top) / (viewport + rect.height)),
      );
      node.style.setProperty('--scroll', progress.toFixed(3));
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, [ref]);
}

const revealed = new WeakSet<Element>();

export function useRevealOnScroll() {
  useEffect(() => {
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    );

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealed.add(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    targets.forEach((el) => {
      if (!revealed.has(el)) observer.observe(el);
    });

    requestAnimationFrame(() => {
      document.documentElement.classList.add('reveal-ready');
    });

    return () => observer.disconnect();
  }, []);
}

export function useBouncyScroll() {
  useEffect(() => {
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let frame = 0;
    let lastY = window.scrollY;
    let velocity = 0;
    const atom = document.querySelector<HTMLElement>('.hero-atom');
    const wallpaper = document.querySelector<HTMLElement>('.hero-wallpaper');

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      velocity = (y - lastY) * 0.4 + velocity * 0.7;
      lastY = y;
      const v = Math.max(-40, Math.min(40, velocity));

      if (atom) {
        const baseY = -50;
        const bob = -v * 0.35;
        const sway = Math.sin(y * 0.004) * 8;
        atom.style.transform = `translateY(calc(${baseY}% + ${bob.toFixed(2)}px)) translateX(${sway.toFixed(2)}px)`;
        atom.classList.toggle('is-hidden', y > window.innerHeight * 0.85);
      }
      if (wallpaper) {
        const parallax = y * 0.12;
        const drift = Math.sin(y * 0.002) * 10;
        wallpaper.style.transform = `translateY(${parallax.toFixed(2)}px) translateX(${drift.toFixed(2)}px)`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);
}
