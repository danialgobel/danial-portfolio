import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CreativeSection } from './components/CreativeSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { initDiscordTracker } from './services/discordTracker';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { ToastProvider } from './components/Toast';

const SECTION_IDS = ['hero', 'projects', 'skills', 'creative', 'about', 'contact'];

const SECTION_THEMES: Record<string, { bg: string; bar: string }> = {
  hero: { bg: '#F7F3EB', bar: '#FFD646' },
  projects: { bg: '#FFF5D1', bar: '#7EE0A3' },
  skills: { bg: '#E0EEFF', bar: '#9EC5FE' },
  creative: { bg: '#FFE8DE', bar: '#FFA883' },
  about: { bg: '#EDE2FF', bar: '#D4B5FF' },
  contact: { bg: '#DCF6E6', bar: '#FFD646' },
};

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const timer = globalThis.setTimeout(() => initDiscordTracker(), 800);
    return () => globalThis.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -40% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    restDelta: 0.001,
  });

  const activeTheme = SECTION_THEMES[activeSection] || SECTION_THEMES.hero;

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <div
          id="app-root"
          style={{ backgroundColor: activeTheme.bg }}
          className="scroll-canvas relative min-h-screen flex flex-col font-sans overflow-x-clip text-[#141414]"
        >
          <motion.div
            style={{ scaleX, backgroundColor: activeTheme.bar }}
            className="fixed top-0 left-0 right-0 h-[4px] border-b border-[#141414] origin-left z-[100] pointer-events-none transition-colors duration-500"
          />

          <Navbar activeSection={activeSection} />

          <main className="relative z-10 flex-1 w-full">
            <HeroSection />
            <ProjectsSection />
            <SkillsSection />
            <CreativeSection />
            <AboutSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </ToastProvider>
    </MotionConfig>
  );
};

export default App;
