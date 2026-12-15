import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, BookOpen, ArrowRight } from 'lucide-react';
import { FacultyItem } from '../data/universityData';
import { SafeImage } from './SafeImage';

interface FacultyDetailModalProps {
  faculty: FacultyItem | null;
  onClose: () => void;
}

export const FacultyDetailModal: React.FC<FacultyDetailModalProps> = ({
  faculty,
  onClose,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (faculty) {
      document.addEventListener('keydown', handleKey);
    }
    return () => document.removeEventListener('keydown', handleKey);
  }, [faculty, onClose]);

  if (!faculty) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061326]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="faculty-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0B1F3A] shadow-sm transition-colors hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        <SafeImage
          src={faculty.image.src}
          alt={faculty.image.alt}
          aspectClassName="aspect-[16/9]"
        />

        <div className="p-6 sm:p-8">
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono font-semibold text-[#9E7421]">{faculty.code}</span>
            <span aria-hidden="true">·</span>
            <span>{faculty.statusNote}</span>
          </div>

          <h2
            id="faculty-modal-title"
            className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]"
          >
            {faculty.title}
          </h2>

          <p className="mt-2 text-sm font-medium text-slate-700">{faculty.deanPlaceholder}</p>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">{faculty.fullDescription}</p>

          <div className="mt-6 border-t border-slate-200 pt-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]">
              <BookOpen className="h-4 w-4 text-[#9E7421]" aria-hidden="true" />
              <span>Направления подготовки</span>
            </div>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {faculty.programs.map((program) => (
                <li
                  key={program}
                  className="rounded-md border border-slate-200 bg-[#F8F9FB] px-3 py-2 text-xs font-medium text-slate-700"
                >
                  {program}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
            <Link
              to="/departments"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50"
            >
              Перейти к кафедрам
            </Link>
            <Link
              to="/admissions"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#132E53]"
            >
              <span>Подать заявку</span>
              <ArrowRight className="h-4 w-4 text-[#DFB961]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
