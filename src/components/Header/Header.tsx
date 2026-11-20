import { useEffect, useRef, useState } from 'react';
import logoDark from '../../assets/owais-adam-logo-dark.png';
import logoLight from '../../assets/owais-adam-logo-light.png';
import { NAV_ITEMS, SITE_INFO } from '../../data/site';
import styles from './Header.module.css';

interface HeaderProps {
  activeSection?: string;
}

export function Header({ activeSection = 'home' }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900 && menuOpen) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
    return undefined;
  }, [menuOpen]);

  const handleLinkClick = () => {
    if (menuOpen) {
      setMenuOpen(false);
    }
  };

  const headerClassName = [
    styles.header,
    isScrolled ? styles.headerScrolled : '',
    menuOpen ? styles.headerMenuOpen : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <a href="#main-content" className="oa-skip-link">
        Skip to content
      </a>

      <header className={headerClassName}>
        <div className={styles.inner}>
          <a
            href="#home"
            className={styles.wordmark}
            aria-label={`${SITE_INFO.name} — Home`}
            onClick={handleLinkClick}
          >
            <img
              src={menuOpen ? logoLight : logoDark}
              alt={SITE_INFO.name}
              width={468}
              height={84}
              className={styles.logoImage}
              decoding="async"
            />
          </a>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => {
                const isContact = item.id === 'contact';
                const isActive = activeSection === item.id;

                if (isContact) {
                  return (
                    <li key={item.id} className={styles.navItem}>
                      <a
                        href={item.href}
                        className={[
                          styles.contactLink,
                          isActive ? styles.contactLinkActive : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                }

                return (
                  <li key={item.id} className={styles.navItem}>
                    <a
                      href={item.href}
                      className={[
                        styles.navLink,
                        isActive ? styles.navLinkActive : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuToggle}
            aria-expanded={menuOpen}
            aria-controls="oa-mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={styles.menuToggleLabel}>
              {menuOpen ? 'Close' : 'Menu'}
            </span>
            <span className={styles.menuIcon} aria-hidden="true">
              <span className={styles.menuLine} />
              <span className={styles.menuLine} />
            </span>
          </button>
        </div>
      </header>

      <div
        id="oa-mobile-navigation"
        className={[
          styles.mobileDrawer,
          menuOpen ? styles.mobileDrawerOpen : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileDrawerInner}>
          <nav className={styles.mobileNav} aria-label="Mobile navigation">
            <ul className={styles.mobileNavList}>
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className={styles.mobileNavItem}>
                    <a
                      href={item.href}
                      tabIndex={menuOpen ? 0 : -1}
                      className={[
                        styles.mobileNavLink,
                        isActive ? styles.mobileNavLinkActive : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={handleLinkClick}
                    >
                      <span className={styles.mobileNavText}>{item.label}</span>
                      <svg
                        className={styles.mobileNavArrow}
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 10H16M16 10L11 5M16 10L11 15"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="square"
                        />
                      </svg>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.mobileMeta}>
            <div className={styles.mobileMetaGroup}>
              <span className={styles.mobileMetaLabel}>Direct Email</span>
              <a
                href={SITE_INFO.mailto}
                tabIndex={menuOpen ? 0 : -1}
                className={styles.mobileMetaEmail}
                onClick={handleLinkClick}
              >
                {SITE_INFO.email}
              </a>
            </div>
            <div className={styles.mobileMetaGroup}>
              <span className={styles.mobileMetaLabel}>Based In</span>
              <span className={styles.mobileMetaValue}>{SITE_INFO.location}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
