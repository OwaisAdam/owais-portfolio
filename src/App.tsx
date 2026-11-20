import { useEffect, useState } from 'react';
import { About } from './components/About/About';
import { TechStack } from './components/TechStack/TechStack';
import { Contact } from './components/Contact/Contact';
import { Experience } from './components/Experience/Experience';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Projects } from './components/Projects/Projects';
import { Skills } from './components/Skills/Skills';
import styles from './App.module.css';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    // Map each on-page section to its corresponding navbar item ID
    const sectionMap: readonly { id: string; navId: string }[] = [
      { id: 'home', navId: 'home' },
      { id: 'about', navId: 'about' },
      { id: 'stack', navId: 'about' }, // Tech Stack is part of About phase
      { id: 'skills', navId: 'skills' },
      { id: 'projects', navId: 'projects' },
      { id: 'experience', navId: 'experience' },
      { id: 'contact', navId: 'contact' },
    ];

    const updateActiveSection = () => {
      const scrollPos = window.scrollY + 220;

      for (let i = sectionMap.length - 1; i >= 0; i--) {
        const item = sectionMap[i];
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(item.navId);
            return;
          }
        }
      }

      setActiveSection('home');
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <div className={styles.pageShell}>
      <Header activeSection={activeSection} />

      <main id="main-content" className={styles.main}>
        <Hero />
        <About />
        <TechStack />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
