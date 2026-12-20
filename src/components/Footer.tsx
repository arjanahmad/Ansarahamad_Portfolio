import { ArrowUp, Linkedin, Mail, Phone } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { navigationItems, profileData } from '../data/portfolio';

interface FooterProps {
  onNavigateSection?: () => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-deep)]">
      {/* Subtle horizon champagne lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[540px] -translate-x-1/2 rounded-full blur-[90px]"
        style={{ background: 'radial-gradient(circle, var(--glow-champagne) 0%, transparent 72%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            {/* Brand Summary */}
            <div className="min-w-0 md:col-span-5">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--accent-primary)]/50 bg-[var(--bg-elevated)] font-display text-xs font-extrabold tracking-[0.12em] text-[var(--accent-primary)]"
                >
                  AA
                </span>
                <span className="font-display text-sm font-extrabold tracking-[0.18em] text-[var(--text-primary)]">
                  {profileData.wordmark}
                </span>
              </div>
              <p className="mt-3.5 text-sm font-semibold text-[var(--text-primary)]">
                {profileData.designation} — {profileData.organization}
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--accent-primary)]">
                {profileData.qualificationShort}
              </p>
              <p className="mt-3 max-w-sm font-serif-editorial text-base italic text-[var(--text-secondary)]">
                &ldquo;{profileData.footerTagline}&rdquo;
              </p>
            </div>

            {/* Navigation Shortcuts */}
            <div className="min-w-0 md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Navigation
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {navigationItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={onNavigateSection}
                      className="inline-block text-[var(--text-secondary)] transition-all duration-200 hover:translate-x-0.5 hover:text-[var(--accent-primary)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Channels + Back to Top */}
            <div className="min-w-0 md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Connect
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={profileData.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-primary)]"
                  >
                    <Linkedin
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>LinkedIn Profile</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profileData.contact.emailHref}
                    className="group inline-flex items-center gap-2 break-all text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-primary)]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>{profileData.contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profileData.contact.phoneHref}
                    className="group inline-flex items-center gap-2 text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-primary)]"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>{profileData.contact.phoneDisplay}</span>
                  </a>
                </li>
              </ul>

              <button
                type="button"
                onClick={scrollToTop}
                className="interactive-btn group mt-6 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
              >
                <ArrowUp
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {currentYear} {profileData.fullName}. All rights reserved.
            </p>
            <p>Banking · Microfinance Operations · Agri-Business</p>
          </div>
          <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
            {profileData.affiliationDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
