import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface RevealConfig {
  /** Target elements selector inside the container */
  selector?: string;
  /** Y offset to animate from when entering from bottom (default 50) */
  y?: number;
  /** X offset to animate from */
  x?: number;
  /** Scale offset (e.g. 0.96) */
  scale?: number;
  /** Duration in seconds (default 0.85) */
  duration?: number;
  /** Stagger interval between items in a batch (default 0.1) */
  stagger?: number;
  /** GSAP easing curve (default 'power4.out') */
  ease?: string;
  /** Viewport trigger start (default 'top 88%') */
  start?: string;
  /** Viewport trigger end (default 'bottom 10%') */
  end?: string;
  /** Delay in seconds */
  delay?: number;
}

/**
 * High-End Bidirectional Kinetic Scroll Reveal Hook
 * Animates on EVERY scroll UP and DOWN with hardware-accelerated transforms.
 * - When scrolling DOWN: elements glide UP into place with a luxurious easing curve.
 * - When scrolling UP: elements glide DOWN into place from above.
 * - Zero layout thrashing, 60/120fps GPU performance, zero website load.
 */
export function useGsapScroll(
  containerRef: RefObject<HTMLElement | null>,
  config: RevealConfig = {}
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const {
      selector,
      y = 50,
      scale = 0.96,
      duration = 0.85,
      stagger = 0.1,
      ease = 'power4.out',
      start = 'top 88%',
      end = 'bottom 10%',
      delay = 0,
    } = config;

    const ctx = gsap.context(() => {
      const targets = selector ? Array.from(el.querySelectorAll<HTMLElement>(selector)) : [el];
      if (!targets.length) return;

      // Set initial state for elements below or outside initial viewport
      gsap.set(targets, {
        opacity: 0,
        y,
        scale,
        willChange: 'transform, opacity',
      });

      // Use ScrollTrigger.batch for coordinated multi-item stagger and per-element tracking
      ScrollTrigger.batch(targets, {
        start,
        end,
        interval: 0.08,
        batchMax: 6,

        // 1. Scrolling DOWN: Element enters viewport from bottom -> Glides UP into place
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration,
            stagger,
            delay,
            ease,
            overwrite: 'auto',
          });
        },

        // 2. Scrolling DOWN past element: Element leaves through top of viewport
        onLeave: (batch) => {
          gsap.to(batch, {
            opacity: 0,
            y: -Math.round(y * 0.75),
            scale: 0.98,
            duration: 0.45,
            ease: 'power2.in',
            overwrite: 'auto',
          });
        },

        // 3. Scrolling UP: Element re-enters viewport from top -> Glides DOWN into place
        onEnterBack: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration,
            stagger,
            ease,
            overwrite: 'auto',
          });
        },

        // 4. Scrolling UP past element: Element leaves through bottom of viewport
        onLeaveBack: (batch) => {
          gsap.to(batch, {
            opacity: 0,
            y,
            scale,
            duration: 0.45,
            ease: 'power2.in',
            overwrite: 'auto',
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [
    containerRef,
    config.selector,
    config.y,
    config.scale,
    config.duration,
    config.stagger,
    config.ease,
    config.start,
    config.end,
    config.delay,
  ]);
}

/**
 * Subtle parallax scrub for images/media on scroll
 */
export function useParallaxImage(
  containerRef: RefObject<HTMLElement | null>,
  targetSelector: string,
  yOffset = 45
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const target = el.querySelector(targetSelector);
      if (!target) return;

      gsap.fromTo(
        target,
        { y: -yOffset / 2, scale: 1.05 },
        {
          y: yOffset / 2,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [containerRef, targetSelector, yOffset]);
}

/**
 * Monumental Hero Entrance & Up/Down Scroll Re-entry
 */
export function useHeroEntrance(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const meta = el.querySelector('[data-hero-meta]');
      const rows = el.querySelectorAll('[data-hero-row]');
      const lower = el.querySelector('[data-hero-lower]');
      const pillars = el.querySelectorAll('[data-hero-pillar]');

      // Initial load cinematic sequence
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        delay: 0.1,
      });

      if (meta) {
        tl.fromTo(
          meta,
          { opacity: 0, y: -24 },
          { opacity: 1, y: 0, duration: 0.8 }
        );
      }

      if (rows.length) {
        tl.fromTo(
          rows,
          { opacity: 0, y: 65, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.12,
            duration: 1.0,
            ease: 'power4.out',
          },
          meta ? '-=0.55' : '0'
        );
      }

      if (lower) {
        tl.fromTo(
          lower,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.85 },
          '-=0.6'
        );
      }

      if (pillars.length) {
        tl.fromTo(
          pillars,
          { opacity: 0, y: 30, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.08,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.5'
        );
      }

      // Up/Down Scroll Reactivity for Hero when scrolling down and returning to top
      ScrollTrigger.create({
        trigger: el,
        start: 'top 20%',
        end: 'bottom top',
        onLeave: () => {
          gsap.to([meta, rows, lower, pillars].filter(Boolean), {
            opacity: 0,
            y: -30,
            duration: 0.4,
            ease: 'power2.in',
            overwrite: 'auto',
          });
        },
        onEnterBack: () => {
          gsap.to([meta, rows, lower, pillars].filter(Boolean), {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            stagger: 0.06,
            ease: 'power4.out',
            overwrite: 'auto',
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [containerRef]);
}
