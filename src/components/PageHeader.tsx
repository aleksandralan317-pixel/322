import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  sectionLabel: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; to?: string }[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  sectionLabel,
  title,
  description,
  breadcrumbs = [],
}) => {
  return (
    <section className="border-b border-slate-200 bg-[#0B1F3A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Хлебные крошки" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
          <Link to="/" className="transition-colors hover:text-[#DFB961]">
            Главная
          </Link>
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={crumb.label + index}>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              {crumb.to ? (
                <Link to={crumb.to} className="transition-colors hover:text-[#DFB961]">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white/90">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="max-w-3xl">
          <div className="mb-3 text-xs font-semibold tracking-wider text-[#DFB961] uppercase">
            {sectionLabel}
          </div>
          <h1 className="font-[var(--font-display)] text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};
