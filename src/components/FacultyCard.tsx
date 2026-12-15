import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FacultyItem } from '../data/universityData';
import { SafeImage } from './SafeImage';

interface FacultyCardProps {
  faculty: FacultyItem;
  onSelect?: (faculty: FacultyItem) => void;
  detailHref?: string;
}

export const FacultyCard: React.FC<FacultyCardProps> = ({
  faculty,
  onSelect,
}) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-slate-300">
      <SafeImage
        src={faculty.image.src}
        alt={faculty.image.alt}
        aspectClassName="aspect-[16/10]"
      />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2.5 flex items-center gap-2 text-xs text-slate-500">
          <span className="font-mono font-semibold text-[#9E7421]">{faculty.code}</span>
          <span aria-hidden="true">·</span>
          <span>{faculty.statusNote}</span>
        </div>

        <h3 className="mb-3 font-[var(--font-display)] text-xl font-semibold leading-snug text-[#0B1F3A]">
          {faculty.title}
        </h3>

        <p className="mb-5 text-sm leading-relaxed text-slate-600">
          {faculty.shortDescription}
        </p>

        <div className="mb-6 flex-1 space-y-1.5 border-t border-slate-100 pt-4">
          <div className="text-xs font-semibold text-[#0B1F3A]">Направления подготовки:</div>
          <ul className="space-y-1 text-xs text-slate-600">
            {faculty.programs.map((program) => (
              <li key={program} className="leading-relaxed">
                — {program}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <button
            type="button"
            onClick={() => onSelect?.(faculty)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#0B1F3A] px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors duration-150 hover:bg-[#0B1F3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
          >
            <span>Подробнее</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
