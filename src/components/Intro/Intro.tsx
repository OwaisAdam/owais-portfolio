import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Intro.module.css';

interface IntroProps {
  onComplete?: () => void;
}

export function Intro({ onComplete }: IntroProps) {
  const [isComplete, setIsComplete] = useState(false);
  const [percent, setPercent] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Lock scrolling during the 3-second cinematic intro
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = originalOverflow;
          setIsComplete(true);
          onComplete?.();
        },
      });

      timelineRef.current = tl;

      // 1. Text reveals with editorial slide up
      tl.fromTo(
        '[data-intro-item]',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
        }
      );

      // 2. Linear progress bar 0% -> 100% over 1.8s
      const counterObj = { val: 0 };
      tl.to(
        counterObj,
        {
          val: 100,
          duration: 1.8,
          ease: 'power2.inOut',
          onUpdate: () => {
            setPercent(Math.round(counterObj.val));
          },
        },
        '-=0.6'
      );

      tl.fromTo(
        progressBarRef.current,
        { width: '0%' },
        { width: '100%', duration: 1.8, ease: 'power2.inOut' },
        '<'
      );

      // 3. Gentle fade out of text
      tl.to(
        '[data-intro-item]',
        {
          opacity: 0,
          y: -25,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.in',
        },
        '+=0.15'
      );

      // 4. Dark curtain slides UP with luxury ease (unveiling portfolio)
      tl.to(
        overlayRef.current,
        {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut',
        },
        '-=0.1'
      );
    }, overlayRef);

    return () => {
      document.body.style.overflow = originalOverflow;
      ctx.revert();
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (timelineRef.current) {
      timelineRef.current.progress(1);
    } else {
      document.body.style.overflow = '';
      setIsComplete(true);
      onComplete?.();
    }
  };

  if (isComplete) return null;

  return (
    <div
      ref={overlayRef}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome Introduction"
    >
      {/* Top Meta Bar */}
      <div className={styles.topBar}>
        <span className={styles.brandLabel}>Owais Adam &mdash; 2026</span>
        <button
          type="button"
          className={styles.skipBtn}
          onClick={handleSkip}
          aria-label="Skip introduction"
        >
          Skip &rarr;
        </button>
      </div>

      {/* Central Editorial Message */}
      <div className={styles.centerStage}>
        <span className={styles.eyebrow} data-intro-item>
          Welcome
        </span>

        <h1 className={styles.greeting} data-intro-item>
          Thank you for stopping by.
        </h1>

        <div className={styles.profileRow} data-intro-item>
          <span className={styles.name}>Owais Adam</span>
          <span className={styles.dot} aria-hidden="true">&bull;</span>
          <span className={styles.role}>WordPress &amp; Web Developer</span>
        </div>
      </div>

      {/* Bottom Progress Bar & Percentage */}
      <div className={styles.bottomBar}>
        <div className={styles.progressHeader}>
          <span>Loading Portfolio</span>
          <span>{percent}%</span>
        </div>

        <div className={styles.progressTrack}>
          <div ref={progressBarRef} className={styles.progressBar} />
        </div>
      </div>
    </div>
  );
}
