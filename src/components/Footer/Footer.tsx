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
