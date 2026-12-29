import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CreativeSection } from './components/CreativeSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AnimatedBackground } from './components/AnimatedBackground';
import { initDiscordTracker } from './services/discordTracker';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { ToastProvider } from './components/Toast';

const SECTION_IDS = ['hero', 'projects', 'skills', 'creative', 'about', 'contact'];

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    // Defer analytics tracker initialization so initial render stays unblocked
    const timer = window.setTimeout(() => initDiscordTracker(), 800);
    return () => window.clearTimeout(timer);
  }, []);

  // Track active nav section with IntersectionObserver (no layout thrashing on scroll)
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
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <div
          id="app-theme-root"
          className="relative min-h-screen flex flex-col font-sans overflow-x-clip"
        >
          <AnimatedBackground />

          <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[2.5px] bg-[var(--theme-accent)] origin-left z-[100] pointer-events-none"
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

          <div className="relative z-10">
            <Footer />
          </div>
        </div>
      </ToastProvider>
    </MotionConfig>
  );
};

export default App;
