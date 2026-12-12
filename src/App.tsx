import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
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

  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const showNotFound = !isKnownHomePath(pathname);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {!showNotFound ? <ScrollProgress /> : null}

      <Navbar
        activeSection={showNotFound ? '' : activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {showNotFound ? (
        <NotFound />
      ) : (
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ExpertiseSection />
          <HighlightsSection />
          <EducationSection />
          <CertificationsSection />
          <ContactSection />
        </main>
      )}

      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
