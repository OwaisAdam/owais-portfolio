import { useRef } from 'react';
import { TECH_STACK_CONTENT } from '../../data/tools';
import { useGsapScroll } from '../../hooks/useGsapScroll';
import styles from './TechStack.module.css';

export function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);

  // Header reveal on scroll up and down
  useGsapScroll(sectionRef, {
    selector: '[data-reveal-stack-header]',
    y: 40,
    scale: 0.98,
    duration: 0.85,
    start: 'top 88%',
  });

  // 12 Tool tiles staggered reveal on scroll up and down
  useGsapScroll(sectionRef, {
    selector: '[data-reveal-stack-card]',
    y: 50,
    scale: 0.95,
    duration: 0.8,
    stagger: 0.05,
    start: 'top 85%',
  });

  return (
    <section
      ref={sectionRef}
      id="stack"
      className={styles.techStack}
      aria-labelledby="stack-heading"
    >
      <div className={styles.inner}>
        {/* Centered Editorial Header */}
        <div className={styles.header} data-reveal-stack-header>
          <span className={styles.label}>{TECH_STACK_CONTENT.eyebrow}</span>
          <h2 id="stack-heading" className={styles.heading}>
            {TECH_STACK_CONTENT.heading}
          </h2>
          <p className={styles.summary}>{TECH_STACK_CONTENT.summary}</p>
        </div>

        {/* 4x3 Grid of Rounded Cards — Matching Reference Screenshot */}
        <div className={styles.gridWrapper}>
          <ul className={styles.grid} aria-label="Core technologies and tools">
            {TECH_STACK_CONTENT.tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <li
                  key={tool.id}
                  className={styles.card}
                  data-reveal-stack-card
                >
                  <div className={styles.iconWrapper}>
                    <Icon className={styles.icon} />
                  </div>
                  <span className={styles.name}>{tool.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
