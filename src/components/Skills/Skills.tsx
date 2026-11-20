import { useRef } from 'react';
import { SKILLS_CONTENT } from '../../data/site';
import { useGsapScroll } from '../../hooks/useGsapScroll';
import styles from './Skills.module.css';

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapScroll(sectionRef, {
    selector: '[data-reveal-header]',
    y: 45,
    scale: 0.98,
    duration: 0.85,
    start: 'top 88%',
  });

  useGsapScroll(sectionRef, {
    selector: '[data-reveal-cell]',
    y: 55,
    scale: 0.96,
    duration: 0.85,
    stagger: 0.12,
    start: 'top 85%',
  });

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={styles.skills}
      aria-labelledby="skills-heading"
    >
      <div className={styles.inner}>
        <div className={styles.header} data-reveal-header>
          <h2 id="skills-heading" className={styles.heading}>
            {SKILLS_CONTENT.heading}
          </h2>
          <span className={styles.label}>{SKILLS_CONTENT.label}</span>
        </div>

        <ul className={styles.grid}>
          {SKILLS_CONTENT.capabilities.map((item) => (
            <li
              key={item.title}
              className={styles.cell}
              data-reveal-cell
            >
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.description}>{item.description}</p>
              <p className={styles.stack} aria-label={`${item.title} technologies`}>
                {item.stack.map((tech, idx) => (
                  <span key={tech} className={styles.stackEntry}>
                    {idx > 0 ? (
                      <span className={styles.stackSlash} aria-hidden="true">
                        /
                      </span>
                    ) : null}
                    <span>{tech}</span>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
