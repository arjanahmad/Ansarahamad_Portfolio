import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BackToTop } from './components/BackToTop';
import { AmbientBackdrop } from './components/CinematicBackground';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { PageEntranceLine } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { ScrollProgress } from './components/ScrollProgress';
import { navigationItems } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { AboutSection } from './sections/AboutSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ExpertiseSection } from './sections/ExpertiseSection';
import { HeroSection } from './sections/HeroSection';
import { HighlightsSection } from './sections/HighlightsSection';

const SECTION_IDS = navigationItems.map((item) => item.id);

function isKnownHomePath(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html';
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const [navPulseId, setNavPulseId] = useState(0);

  const handleNavigateSection = useCallback(() => {
    setNavPulseId((prev) => prev + 1);
  }, []);

  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const showNotFound = !isKnownHomePath(pathname);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <PageEntranceLine />
        <AmbientBackdrop />
        <CustomCursor />

        {!showNotFound ? <ScrollProgress /> : null}

        {/* Non-blocking section navigation transition sweep */}
        {navPulseId > 0 ? (
          <div
            key={navPulseId}
            aria-hidden="true"
            className="nav-transition-beam pointer-events-none fixed inset-x-0 top-16 z-[55] h-[2px] bg-[var(--accent-primary)]"
          />
        ) : null}

        <Navbar
          activeSection={showNotFound ? '' : activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigateSection={handleNavigateSection}
        />

        {showNotFound ? (
          <NotFound />
        ) : (
          <main id="main-content" className="relative z-10">
            <HeroSection theme={theme} onNavigateSection={handleNavigateSection} />
            <AboutSection />
            <ExperienceSection />
            <ExpertiseSection />
            <HighlightsSection />
            <EducationSection />
            <CertificationsSection />
            <ContactSection />
          </main>
        )}

        <Footer onNavigateSection={handleNavigateSection} />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
