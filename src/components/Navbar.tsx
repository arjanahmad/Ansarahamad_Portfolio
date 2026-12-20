import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { navigationItems, profileData } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';
import { ActionButton } from './ActionButton';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigateSection?: () => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onNavigateSection,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
    onNavigateSection?.();
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--nav-glass)] shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-[var(--bg-primary)]/90 backdrop-blur-xs'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[70] focus:rounded-md focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-on-primary)]"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8"
      >
        {/* Left Signature Wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="group flex shrink-0 items-center gap-2.5 text-[var(--text-primary)] cursor-pointer sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--accent-primary)]/50 bg-[var(--bg-elevated)] font-display text-xs font-extrabold tracking-[0.12em] text-[var(--accent-primary)] transition-all duration-200 group-hover:scale-[1.05] group-hover:border-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-on-primary)] sm:h-9 sm:w-9"
          >
            AA
          </span>
          <span className="flex flex-col">
            <span className="font-display text-sm font-extrabold tracking-[0.15em] text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-primary)] sm:text-[15px] sm:tracking-[0.18em]">
              {profileData.wordmark}
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.15em] text-[var(--text-muted)] xl:block">
              {profileData.designation}
            </span>
          </span>
        </a>

        {/* Desktop Links with Sliding Motion Active Indicator */}
        <ul className="hidden items-center gap-0 lg:flex xl:gap-1">
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative inline-block rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-200 xl:px-3 xl:text-sm ${
                    isActive
                      ? 'text-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>

                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-x-2.5 -bottom-[1px] h-[2px] rounded-full bg-[var(--accent-primary)]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 -bottom-[1px] h-[2px] origin-left scale-x-0 rounded-full bg-[var(--accent-primary)]/60 transition-transform duration-200 group-hover:scale-x-100"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <div className="hidden sm:block">
            <ActionButton
              as="a"
              variant="primary"
              href={profileData.resume.url}
              download={profileData.resume.fileName}
              className="!px-3.5 !py-2 text-xs xl:!px-4 xl:text-[13px]"
            >
              <Download
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>Download Resume</span>
            </ActionButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="interactive-btn inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-menu"
            key="mobile-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] shadow-xl lg:hidden"
          >
            <div className="px-4 pb-5 pt-3">
              <ul className="space-y-1">
                {navigationItems.map((item, index) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: index * 0.03 }}
                    >
                      <a
                        href={item.href}
                        onClick={handleNavClick}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                <ActionButton
                  as="a"
                  variant="primary"
                  href={profileData.resume.url}
                  download={profileData.resume.fileName}
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-2.5 text-sm"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </ActionButton>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
