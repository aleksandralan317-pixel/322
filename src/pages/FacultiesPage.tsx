import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { FACULTIES, FacultyItem } from '../data/universityData';
import { FacultyCard } from '../components/FacultyCard';
import { FacultyDetailModal } from '../components/FacultyDetailModal';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';

export const FacultiesPage: React.FC = () => {
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyItem | null>(null);

  return (
    <>
      <SeoHead
        title="Факультеты"
        description="Факультеты, направления подготовки и образовательная структура НИУ КЭУ им. М. Рыскулбекова."
      />

      <PageHeader
        sectionLabel="Университет"
        title="Факультеты"
        description="Учебные подразделения и образовательные направления подготовки бакалавров и магистров."
        breadcrumbs={[
          { label: 'Об университете', to: '/about' },
          { label: 'Факультеты' },
        ]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-start gap-3 rounded-lg border border-[#C89B3C]/40 bg-[#F8F1E1]/60 p-4 text-sm text-[#0B1F3A]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7421]" aria-hidden="true" />
            <div>
              <span className="font-semibold">Примечание о структуре:</span> приведённый перечень факультетов и направлений является демонстрационным примером оформления. Точные названия факультетов, коды специальностей и контактные данные деканатов подлежат уточнению согласно актуальному уставу НИУ КЭУ им. М. Рыскулбекова.
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {FACULTIES.map((faculty) => (
              <FacultyCard
                key={faculty.id}
                faculty={faculty}
                onSelect={setSelectedFaculty}
              />
            ))}
          </div>
        </div>
      </section>

      <FacultyDetailModal
        faculty={selectedFaculty}
        onClose={() => setSelectedFaculty(null)}
      />
    </>
  );
};
