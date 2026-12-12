import { useState } from 'react';
import {
  BarChart3,
  Briefcase,
  ClipboardCheck,
  Compass,
  GitBranch,
  Handshake,
  Layers,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Users,
  Wheat,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { expertiseList, type ExpertiseCategory } from '../data/portfolio';

const CATEGORIES: ExpertiseCategory[] = [
  'All',
  'Operations',
  'Leadership',
  'Governance',
  'Agri-Business',
];

function getSkillIcon(id: string) {
  switch (id) {
    case 'microfinance-operations':
      return Briefcase;
    case 'portfolio-collection-monitoring':
      return BarChart3;
    case 'team-handling':
      return Users;
    case 'field-operations':
      return Compass;
    case 'branch-coordination':
      return GitBranch;
    case 'crm':
      return Handshake;
    case 'audit-compliance':
      return ShieldCheck;
    case 'mis-reporting':
      return ClipboardCheck;
    case 'jlg-cgt-grt':
      return Layers;
    case 'farmer-engagement':
      return Wheat;
    case 'sales-marketing':
      return TrendingUp;
    case 'demand-generation':
      return Sprout;
    default:
      return Briefcase;
  }
}

export function ExpertiseSection() {
  const [selectedCategory, setSelectedCategory] = useState<ExpertiseCategory>('All');

  const filteredItems =
    selectedCategory === 'All'
      ? expertiseList
      : expertiseList.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div id="expertise-heading" className="min-w-0 lg:max-w-xl">
            <SectionHeader
              eyebrow="Core Capabilities"
              title="Areas of Expertise"
              description="Operational, supervisory, governance, and rural market competencies developed through banking leadership and agri-business training."
            />
          </div>

          {/* Interactive Category Filter */}
          <Reveal delayMs={80}>
            <div
              role="group"
              aria-label="Filter areas of expertise"
              className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`interactive-btn rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-sm'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Stabilized grid prevents abrupt layout collapse across filter switches */}
        <div className="mt-10 min-h-[210px]">
          <div
            key={selectedCategory}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item, index) => {
              const Icon = getSkillIcon(item.id);
              return (
                <article
                  key={item.id}
                  style={{ animationDelay: `${index * 40}ms` }}
                  className="animate-filter-card interactive-card group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="rounded-md bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-muted)]">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
