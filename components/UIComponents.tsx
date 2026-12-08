import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Project, ProjectMetric } from '../types';

// Only measurements: values like "Alta" or "Padronizada" are not numbers and are not shown as metrics.
export const measuredMetrics = (metrics: ProjectMetric[] = []) => metrics.filter(m => /\d/.test(m.value));

// One wrap for every section, so left and right edges line up on every page.
export const Section: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className = '', id }) => (
  <section id={id} className={`py-20 md:py-28 ${className}`}>
    <div className="max-w-6xl mx-auto px-6 md:px-10">{children}</div>
  </section>
);

// The one list style for cases: a ruled row with the measured result first.
export const CaseRow: React.FC<{ project: Project }> = ({ project }) => {
  // Only a change in % leads the row; counts like "170 patches" need their sentence to make sense.
  const lead = measuredMetrics(project.metrics).find(m => m.value.includes('%'));
  return (
    <li className="border-t border-ink/20 last:border-b">
      <Link
        to={`/cases/${project.slug}`}
        className="lift group grid grid-cols-1 md:grid-cols-[9rem_1fr_auto] gap-x-8 gap-y-2 py-7 px-3 -mx-3 rounded-[10px]"
      >
        <span className="text-3xl md:text-4xl tracking-display tabular-nums">{lead ? lead.value : ''}</span>
        <span>
          <span className="block text-xl md:text-2xl tracking-display">
            <span className="draw">{project.title}</span>
          </span>
          <span className="block mt-2 text-muted max-w-2xl leading-relaxed">{project.shortDescription}</span>
          <span className="block mt-3 text-sm text-muted">
            {[project.category, project.timeline].filter(Boolean).join(' · ')}
          </span>
        </span>
        <ArrowUpRight aria-hidden className="hidden md:block mt-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={22} />
      </Link>
    </li>
  );
};
