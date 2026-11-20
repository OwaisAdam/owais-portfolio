import { useRef } from 'react';
import aboutCodePhoto from '../../assets/about-code.jpg';
import { ABOUT_CONTENT, SITE_INFO } from '../../data/site';
import { useGsapScroll, useParallaxImage } from '../../hooks/useGsapScroll';
import styles from './About.module.css';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  // Masthead reveal on scroll up and down
  useGsapScroll(sectionRef, {
    selector: '[data-reveal-masthead]',
    y: 50,
    scale: 0.98,
    duration: 0.9,
    start: 'top 88%',
  });

  // Media photograph reveal on scroll up and down
  useGsapScroll(sectionRef, {
    selector: '[data-reveal-media]',
    y: 60,
    scale: 0.95,
    duration: 0.95,
    start: 'top 85%',
  });

  // Photo parallax scrub
  useParallaxImage(sectionRef, '.' + styles.photo, 40);

  // Narrative prose reveal on scroll up and down
  useGsapScroll(sectionRef, {
    selector: '[data-reveal-story]',
    y: 45,
    scale: 0.98,
    duration: 0.85,
    stagger: 0.12,
    start: 'top 85%',
  });

  // Architectural spec rows stagger reveal on scroll up and down
  useGsapScroll(sectionRef, {
    selector: '[data-reveal-spec]',
    y: 35,
    scale: 0.98,
    duration: 0.75,
    stagger: 0.08,
    start: 'top 82%',
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      className={styles.about}
      aria-labelledby="about-heading"
    >
      <div className={styles.inner}>
        {/* Top Asymmetric Editorial Masthead */}
        <div className={styles.masthead} data-reveal-masthead>
          <span className={styles.sectionLabel}>{ABOUT_CONTENT.eyebrow}</span>

          <div className={styles.leadBlock}>
            <h2 id="about-heading" className={styles.leadStatement}>
              {ABOUT_CONTENT.leadStatement}
            </h2>

            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.quoteBtn}
              aria-label="Get a Quote via WhatsApp"
            >
              <span>Get a Quote</span>
              <svg
                className={styles.quoteArrow}
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 10.5L10.5 3.5M10.5 3.5H5M10.5 3.5V9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Lower Asymmetric Editorial Spread */}
        <div className={styles.spread}>
          {/* Pure Uncluttered Photograph — Zero Text, Zero Overlay, Zero Shadow */}
          <div className={styles.mediaWrap} data-reveal-media>
            <img
              src={aboutCodePhoto}
              alt={ABOUT_CONTENT.imageAlt}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className={styles.photo}
            />
          </div>

          {/* Concise Story + Structured Architectural Specification Rows */}
          <div className={styles.narrative}>
            <div className={styles.prose}>
              {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                <p key={idx} className={styles.paragraph} data-reveal-story>
                  {text}
                </p>
              ))}
            </div>

            <dl className={styles.detailList}>
              {ABOUT_CONTENT.details.map((row) => (
                <div key={row.label} className={styles.detailRow} data-reveal-spec>
                  <dt className={styles.detailLabel}>{row.label}</dt>
                  <dd className={styles.detailValue}>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
