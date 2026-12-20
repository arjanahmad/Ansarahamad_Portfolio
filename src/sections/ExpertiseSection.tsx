import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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
import { InteractiveCard } from '../components/InteractiveCard';
import { Reveal, SectionStage } from '../components/MotionPrimitives';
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
    <SectionStage
      id="expertise"
      ariaLabelledBy="expertise-heading"
      className="relative z-10 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div id="expertise-heading" className="min-w-0 lg:max-w-xl">
            <SectionHeader
              chapter="03"
              eyebrow="Core Capabilities"
              title="Areas of Expertise"
              description="Operational, supervisory, governance, and rural market competencies developed through banking leadership and agri-business training."
            />
          </div>

          {/* Interactive Sliding-Pill Category Filter */}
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
                    className={`interactive-btn relative overflow-hidden rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                      active
                        ? 'text-[var(--accent-on-primary)]'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="expertise-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg bg-[var(--accent-primary)]"
                      />
                    ) : null}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Animated Grid */}
        <div className="mt-10 min-h-[210px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredItems.map((item, index) => {
                const Icon = getSkillIcon(item.id);
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.26,
                      delay: index * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <InteractiveCard
                      as="article"
                      className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 shadow-[var(--shadow-card)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-primary)]/25 bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
                            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                          </span>
                          <span className="rounded-md bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-muted)]">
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
                    </InteractiveCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionStage>
  );
}
