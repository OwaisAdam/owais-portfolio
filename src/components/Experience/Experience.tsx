import { useRef } from 'react';
import { EXPERIENCE_CONTENT, type ExperienceItem } from '../../data/experience';
import { useGsapScroll } from '../../hooks/useGsapScroll';
import styles from './Experience.module.css';

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapScroll(sectionRef, {
    selector: '[data-reveal-header]',
    y: 45,
    scale: 0.98,
    duration: 0.85,
    start: 'top 88%',
  });

  useGsapScroll(sectionRef, {
    selector: '[data-reveal-entry]',
    y: 55,
    scale: 0.97,
    duration: 0.85,
    stagger: 0.14,
    start: 'top 85%',
  });

  return (
    <section
      ref={sectionRef}
      id="experience"
      className={styles.experience}
      aria-labelledby="experience-heading"
    >
      <div className={styles.inner}>
        {/* Section Masthead */}
        <div className={styles.header} data-reveal-header>
          <span className={styles.label}>{EXPERIENCE_CONTENT.label}</span>
          <h2 id="experience-heading" className={styles.heading}>
            {EXPERIENCE_CONTENT.heading}
          </h2>
        </div>

        {/* Timeline Ledger */}
        <div className={styles.timeline}>
          {EXPERIENCE_CONTENT.roles.map((item: ExperienceItem) => (
            <article
              key={item.company}
              className={styles.entry}
              data-reveal-entry
            >
              <div className={styles.sideCol}>
                <h3 className={styles.company}>{item.company}</h3>
                <span className={styles.period}>{item.period}</span>
                <span className={styles.location}>{item.location}</span>
              </div>

              <div className={styles.mainCol}>
                <h4 className={styles.role}>{item.role}</h4>
                <ul className={styles.bulletList}>
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx} className={styles.bulletItem}>
                      <span className={styles.bulletDot} aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
