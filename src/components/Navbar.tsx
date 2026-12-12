import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navigationItems, profileData } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--nav-glass)] shadow-xs backdrop-blur-md'
          : 'border-b border-transparent bg-[var(--bg-primary)]'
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
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Left Personal Wordmark */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 text-[var(--text-primary)] cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--accent-secondary)]/35 bg-[var(--accent-primary)] font-display text-xs font-extrabold tracking-wider text-[var(--accent-on-primary)] transition-transform duration-200 group-hover:scale-[1.04]"
          >
            AA
          </span>
          <span className="flex flex-col">
            <span className="font-display text-sm font-extrabold tracking-[0.16em] text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-primary)] sm:text-[15px]">
              {profileData.wordmark}
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] xl:block">
              {profileData.designation}
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative inline-block rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-200 xl:px-3 xl:text-sm ${
                    isActive
                      ? 'text-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2.5 -bottom-[1px] h-[2px] origin-left rounded-full bg-[var(--accent-primary)] transition-transform duration-200 ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100 group-hover:opacity-60'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <a
            href={profileData.resume.url}
            download={profileData.resume.fileName}
            className="interactive-btn group hidden items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] sm:inline-flex xl:px-4 xl:text-[13px]"
          >
            <Download
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="interactive-btn inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5 transition-transform duration-200" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5 transition-transform duration-200" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-navigation-menu"
        className={`grid overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] transition-all duration-250 ease-out lg:hidden ${
          mobileOpen ? 'grid-rows-[1fr] opacity-100 shadow-lg' : 'pointer-events-none grid-rows-[0fr] border-t-transparent opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="overflow-hidden px-4 pb-5 pt-3">
          <ul className="space-y-1">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={handleNavClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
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
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
            <a
              href={profileData.resume.url}
              download={profileData.resume.fileName}
              tabIndex={mobileOpen ? 0 : -1}
              onClick={handleNavClick}
              className="interactive-btn flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
