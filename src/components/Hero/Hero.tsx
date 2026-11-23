import { useRef, useState, useEffect } from 'react';
import { HERO_CONTENT } from '../../data/site';
import { useHeroEntrance } from '../../hooks/useGsapScroll';
import styles from './Hero.module.css';

const ROLES = [
  'WORDPRESS & WEB DEVELOPER',
  'ELEMENTOR PRO SPECIALIST',
  'WOOCOMMERCE STORE BUILDER',
  'CUSTOM THEME & CSS EXPERT',
  'CLEAN FRONTEND CRAFTSMAN',
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useHeroEntrance(heroRef);

  const [roleIndex, setRoleIndex] = useState(0);
  const [animClass, setAnimClass] = useState(styles.roleEnter);

  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Current word slides UP and fades out (exit)
      setAnimClass(styles.roleExit);

      // 2. After exit finishes (420ms), prepare next word from below (+16px)
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        setAnimClass(styles.rolePrep);

        // 3. Smoothly slide up into place
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setAnimClass(styles.roleEnter);
          });
        });
      }, 420);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className={styles.hero}
      aria-labelledby="hero-heading"
    >
      {/* Main Editorial Typography Stage */}
      <div className={styles.stage}>
        <div className={styles.inner}>
          <div className={styles.metaBar} data-hero-meta>
            <span
              className={styles.metaItem}
              aria-label={`Role: ${ROLES[roleIndex]}`}
            >
              <span className={`${styles.roleSlot} ${animClass}`}>
                {ROLES[roleIndex]}
              </span>
            </span>
          </div>

          <h1 id="hero-heading" className={styles.headline} data-hero-title>
            <span className={styles.headlineRow}>
              <span className={styles.headlineRowInner} data-hero-row>
                {HERO_CONTENT.headlineLine1}
              </span>
            </span>
            <span className={styles.headlineRow}>
              <span className={styles.headlineRowInner} data-hero-row>
                {HERO_CONTENT.headlineLine2Prefix}
                <span className={styles.headlineTone}>
                  {HERO_CONTENT.headlineAccent}
                </span>
              </span>
            </span>
            <span className={styles.headlineRow}>
              <span className={styles.headlineRowInner} data-hero-row>
                {HERO_CONTENT.headlineLine3}
              </span>
            </span>
          </h1>

          <div className={styles.lowerGrid} data-hero-lower>
            <p className={styles.summary}>{HERO_CONTENT.summary}</p>

            <div className={styles.actions}>
              <a
                href={HERO_CONTENT.primaryCta.href}
                className={styles.primaryCta}
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <svg
                  className={styles.ctaArrow}
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8H13M13 8L8.75 3.75M13 8L8.75 12.25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </a>

              <a
                href={HERO_CONTENT.resumeCta.href}
                download="Owais-Adam-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.resumeCta}
                aria-label="Download Owais Adam CV in PDF format"
              >
                <span>{HERO_CONTENT.resumeCta.label}</span>
                <svg
                  className={styles.resumeIcon}
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 2.5V10.5M8 10.5L4.75 7.25M8 10.5L11.25 7.25M2.5 13.5H13.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </a>

              <a
                href={HERO_CONTENT.secondaryCta.href}
                className={styles.secondaryCta}
              >
                {HERO_CONTENT.secondaryCta.label}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Anchored Deep-Navy Architectural Discipline Strip (Zero Shadow) */}
      <div className={styles.pillarBand}>
        <div className={styles.pillarInner}>
          <ul className={styles.pillarList} aria-label="Core disciplines">
            {HERO_CONTENT.pillars.map((pillar) => (
              <li
                key={pillar.title}
                className={styles.pillarItem}
                data-hero-pillar
              >
                <span className={styles.pillarTitle}>{pillar.title}</span>
                <span className={styles.pillarDetail}>{pillar.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
