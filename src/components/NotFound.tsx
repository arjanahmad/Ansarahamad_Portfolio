import { ArrowLeft, Download } from 'lucide-react';
import { profileData } from '../data/portfolio';

export function NotFound() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-8">
      <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
        404 — Page Not Found
      </span>
      <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        The requested page could not be found.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
        The address you entered does not correspond to a section on {profileData.fullName}&apos;s
        executive portfolio. Return to the main portfolio or download the verified resume directly.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3.5">
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Portfolio</span>
        </a>
        <a
          href={profileData.resume.url}
          download={profileData.resume.fileName}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download Resume</span>
        </a>
      </div>
    </main>
  );
}
