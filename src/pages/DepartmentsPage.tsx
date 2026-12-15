import React, { useMemo, useState } from 'react';
import { BookOpen, Info, Users } from 'lucide-react';
import { DEPARTMENTS } from '../data/universityData';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';

export const DepartmentsPage: React.FC = () => {
  const [selectedFaculty, setSelectedFaculty] = useState<string>('all');

  const facultyFilters = [
    { id: 'all', label: 'Все факультеты' },
    { id: 'economics-management', label: 'Экономика и менеджмент' },
    { id: 'finance-accounting', label: 'Финансы и учёт' },
    { id: 'digital-commerce', label: 'Цифровая экономика' },
    { id: 'international-tourism', label: 'Международные отношения' },
  ];

  const filteredDepartments = useMemo(() => {
    if (selectedFaculty === 'all') return DEPARTMENTS;
    return DEPARTMENTS.filter((dept) => dept.facultyId === selectedFaculty);
  }, [selectedFaculty]);

  return (
    <>
      <SeoHead
        title="Кафедры"
        description="Академические кафедры, основные дисциплины и информация о преподавателях НИУ КЭУ им. М. Рыскулбекова."
      />

      <PageHeader
        sectionLabel="Университет"
        title="Кафедры университета"
        description="Академические кафедры, направления методической работы и основные учебные дисциплины."
        breadcrumbs={[
          { label: 'Об университете', to: '/about' },
          { label: 'Кафедры' },
        ]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-[#C89B3C]/40 bg-[#F8F1E1]/60 p-4 text-sm text-[#0B1F3A]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7421]" aria-hidden="true" />
            <div>
              <span className="font-semibold">Демонстрационный каталог кафедр:</span> перечень кафедр и состав преподавателей представлены как типовой шаблон и требуют уточнения в учебном отделе НИУ КЭУ им. М. Рыскулбекова.
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Фильтр кафедр по факультетам"
            className="mb-10 flex flex-wrap gap-2"
          >
            {facultyFilters.map((filter) => {
              const active = selectedFaculty === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFaculty(filter.id)}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#0B1F3A] text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredDepartments.map((dept) => (
              <article
                key={dept.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div className="mb-2 text-xs font-semibold text-[#9E7421]">
                  {dept.facultyLabel}
                </div>
                <h2 className="font-[var(--font-display)] text-xl font-semibold text-[#0B1F3A]">
                  {dept.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {dept.description}
                </p>

                <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <div className="flex items-start gap-2">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1F3A]" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#0B1F3A]">{dept.headPlaceholder}</div>
                      <div className="mt-0.5 text-slate-500">{dept.staffInfo}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A]">
                    <BookOpen className="h-3.5 w-3.5 text-[#9E7421]" aria-hidden="true" />
                    <span>Основные дисциплины</span>
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
                    {dept.disciplines.map((disc, index) => (
                      <React.Fragment key={disc}>
                        <span>{disc}</span>
                        {index < dept.disciplines.length - 1 && (
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
