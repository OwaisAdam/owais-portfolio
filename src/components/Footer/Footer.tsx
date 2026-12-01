import { useRef } from 'react';
import logoLight from '../../assets/owais-adam-logo-light.png';
import { NAV_ITEMS, SITE_INFO } from '../../data/site';
import { useGsapScroll } from '../../hooks/useGsapScroll';
import styles from './Footer.module.css';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGsapScroll(footerRef, {
    selector: '[data-reveal-footer]',
    y: 35,
    scale: 0.98,
    duration: 0.8,
    stagger: 0.12,
    start: 'top 92%',
  });

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} className={styles.footer} aria-label="Site footer">
      <div className={styles.inner}>
        {/* Top Editorial Identity & Direct Email Band */}
        <div className={styles.topBand} data-reveal-footer>
          <div className={styles.identity}>
            <a
              href="#home"
              className={styles.brandWordmark}
              aria-label={`${SITE_INFO.name} — Back to top`}
            >
              <img
                src={logoLight}
                alt={SITE_INFO.name}
                width={468}
                height={84}
                loading="lazy"
                decoding="async"
                className={styles.brandLogo}
              />
            </a>
            <p className={styles.brandMeta}>{SITE_INFO.role}</p>
          </div>

          <div className={styles.contactBlock}>
            <span className={styles.sectionLabel}>Direct Email</span>
            <a href={SITE_INFO.mailto} className={styles.emailLink}>
              <span className={styles.emailText}>{SITE_INFO.email}</span>
              <svg
                className={styles.emailArrow}
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4.5 13.5L13.5 4.5M13.5 4.5H6.5M13.5 4.5V11.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </a>
            <div className={styles.socialRow}>
              <a
                href={SITE_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Owais Adam on LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Owais Adam on GitHub"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Middle Structured Navigation Band */}
        <div className={styles.navBand} data-reveal-footer>
          <span className={styles.navLabel}>Navigation</span>

          <nav className={styles.footerNav} aria-label="Footer navigation">
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id} className={styles.navItem}>
                  <a href={item.href} className={styles.navLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className={styles.backToTop}
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <svg
              className={styles.topArrow}
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 11.5V2.5M7 2.5L3 6.5M7 2.5L11 6.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
              />
            </svg>
          </button>
        </div>

        {/* Bottom Copyright & Colophon Strip */}
        <div className={styles.bottomBand} data-reveal-footer>
          <p className={styles.copyright}>
            &copy; {SITE_INFO.copyrightYear} {SITE_INFO.name}. All rights reserved.
          </p>
          <p className={styles.locationNote}>{SITE_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
