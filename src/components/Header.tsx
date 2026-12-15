import React from 'react';
import { Link } from 'react-router-dom';
import { UniversityEmblem } from './UniversityEmblem';
import { Navigation } from './Navigation';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 h-[68px] w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B3C]"
          aria-label="НИУ КЭУ им. М. Рыскулбекова — на главную"
        >
          <UniversityEmblem className="h-8 w-8 shrink-0" />
          <span className="font-[var(--font-display)] text-base sm:text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0">
            НИУ КЭУ им. М. Рыскулбекова
          </span>
        </Link>

        <Navigation variant="desktop" />

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/admissions"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#132E53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
          >
            Поступить
          </Link>
          <Navigation variant="mobile-trigger" />
        </div>
      </div>
    </header>
  );
};
