import { useState, useRef, useEffect } from 'react';
import { PROJECTS_CONTENT, type ProjectItem } from '../../data/projects';
import { useGsapScroll } from '../../hooks/useGsapScroll';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Projects.module.css';

type CategoryFilter = 'All' | 'WordPress' | 'Elementor' | 'React';

interface FilterTab {
  key: CategoryFilter;
  label: string;
}

const FILTER_TABS: readonly FilterTab[] = [
  { key: 'All', label: 'All Work' },
  { key: 'WordPress', label: 'WordPress & Themes' },
  { key: 'Elementor', label: 'Elementor Pro' },
  { key: 'React', label: 'React' },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const sectionRef = useRef<HTMLElement>(null);

  // Masthead reveal on scroll up and down
  useGsapScroll(sectionRef, {
    selector: '[data-reveal-header]',
    y: 45,
    scale: 0.98,
    duration: 0.85,
    start: 'top 88%',
  });

  // Filter bar reveal on scroll up and down
  useGsapScroll(sectionRef, {
    selector: '[data-reveal-filter]',
    y: 35,
    scale: 0.98,
    duration: 0.75,
    start: 'top 88%',
  });

  // All Work grid project items reveal on scroll up and down
  useGsapScroll(sectionRef, {
    selector: '[data-reveal-project]',
    y: 60,
    scale: 0.96,
    duration: 0.85,
    stagger: 0.12,
    start: 'top 85%',
  });

  // Category Marquee slider reveal on scroll up and down
  useGsapScroll(sectionRef, {
    selector: '[data-reveal-marquee]',
    y: 45,
    scale: 0.98,
    duration: 0.85,
    start: 'top 85%',
  });

  // Refresh ScrollTrigger when tab changes to update DOM heights
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    return () => clearTimeout(timer);
  }, [activeFilter]);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS_CONTENT.projects
      : PROJECTS_CONTENT.projects.filter((p) => p.category === activeFilter);

  // Duplicate the list in each marquee group to ensure full width on all screen sizes
  const marqueeItems = [
    ...filteredProjects,
    ...filteredProjects,
  ];

  // Proportional duration so pixels-per-second velocity is exactly equal across all 3 tabs
  const SECONDS_PER_CARD = 3.2;
  const marqueeDuration = `${marqueeItems.length * SECONDS_PER_CARD}s`;

  const getTabCount = (key: CategoryFilter): number => {
    if (key === 'All') return PROJECTS_CONTENT.projects.length;
    return PROJECTS_CONTENT.projects.filter((p) => p.category === key).length;
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={styles.projects}
      aria-labelledby="projects-heading"
    >
      <div className={styles.inner}>
        {/* Editorial Section Masthead */}
        <div className={styles.header} data-reveal-header>
          <span className={styles.label}>{PROJECTS_CONTENT.label}</span>
          <h2 id="projects-heading" className={styles.heading}>
            {PROJECTS_CONTENT.heading}
          </h2>
        </div>

        {/* Modern Segmented Filter Bar — Tactile Pill Track for All Devices */}
        <div className={styles.filterBarWrapper} data-reveal-filter>
          <div
            className={styles.filterBar}
            role="tablist"
            aria-label="Project categories"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              const count = getTabCount(tab.key);
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={[
                    styles.filterTab,
                    isActive ? styles.filterTabActive : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => setActiveFilter(tab.key)}
                >
                  <span className={styles.tabLabel}>{tab.label}</span>
                  <span className={styles.tabBadge}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Conditional View:
            "All Work" -> 2-Column Editorial Grid
            Specific Categories -> Infinite Marquee Loop */}
        {activeFilter === 'All' ? (
          <div className={styles.grid}>
            {filteredProjects.map((project: ProjectItem) => (
              <article
                key={project.id}
                className={styles.item}
                data-reveal-project
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.imageLink}
                  aria-label={`Visit live website of ${project.name}`}
                >
                  <div className={styles.imageFrame}>
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className={styles.screenshot}
                    />
                  </div>
                </a>

                <div className={styles.meta}>
                  <div className={styles.titleRow}>
                    <div>
                      <span className={styles.categoryTag}>
                        {project.categoryLabel}
                      </span>
                      <h3 className={styles.name}>{project.name}</h3>
                    </div>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.liveLink}
                      aria-label={`Open ${project.name} in new tab`}
                    >
                      <span>Visit Live Site</span>
                      <svg
                        className={styles.arrowIcon}
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.5 10.5L10.5 3.5M10.5 3.5H5M10.5 3.5V9"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="square"
                        />
                      </svg>
                    </a>
                  </div>

                  <p className={styles.contribution}>{project.contribution}</p>

                  <div className={styles.techRow}>
                    <span className={styles.techText}>{project.technologies}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.marqueeContainer} data-reveal-marquee>
            <div className={styles.marqueeTrackWrapper}>
              <div
                key={activeFilter}
                className={styles.marqueeTrack}
                style={
                  {
                    '--marquee-duration': marqueeDuration,
                  } as React.CSSProperties
                }
              >
                {/* Group 1 */}
                <div className={styles.marqueeGroup}>
                  {marqueeItems.map((project: ProjectItem, idx: number) => (
                    <article
                      key={`g1-${project.id}-${idx}`}
                      className={styles.marqueeCard}
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.marqueeImageLink}
                        aria-label={`Visit live website of ${project.name}`}
                      >
                        <div className={styles.marqueeFrame}>
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            width={1440}
                            height={900}
                            loading="lazy"
                            decoding="async"
                            className={styles.marqueeScreenshot}
                          />
                        </div>
                      </a>

                      <div className={styles.marqueeFooter}>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.marqueeVisitBtn}
                          aria-label={`Visit live site of ${project.name}`}
                        >
                          <span>Visit Live Site</span>
                          <svg
                            className={styles.marqueeArrowIcon}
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
                    </article>
                  ))}
                </div>

                {/* Group 2 (Clone for infinite seamless loop) */}
                <div className={styles.marqueeGroup} aria-hidden="true">
                  {marqueeItems.map((project: ProjectItem, idx: number) => (
                    <article
                      key={`g2-${project.id}-${idx}`}
                      className={styles.marqueeCard}
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={-1}
                        className={styles.marqueeImageLink}
                        aria-label={`Visit live website of ${project.name}`}
                      >
                        <div className={styles.marqueeFrame}>
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            width={1440}
                            height={900}
                            loading="lazy"
                            decoding="async"
                            className={styles.marqueeScreenshot}
                          />
                        </div>
                      </a>

                      <div className={styles.marqueeFooter}>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={-1}
                          className={styles.marqueeVisitBtn}
                          aria-label={`Visit live site of ${project.name}`}
                        >
                          <span>Visit Live Site</span>
                          <svg
                            className={styles.marqueeArrowIcon}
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
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
