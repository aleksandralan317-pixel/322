import React from 'react';
import { Globe2, GraduationCap, Handshake, Info, Plane } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/universityData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const InternationalPage: React.FC = () => {
  const partnerRegions = [
    {
      region: 'Страны СНГ и ЕАЭС',
      note: 'Точный перечень вузов-партнёров — [Требует уточнения]',
      focus: 'Совместные образовательные программы, научные консорциумы и обмен преподавателями в области экономики и финансов.',
    },
    {
      region: 'Страны Европейского союза',
      note: 'Программы академической мобильности — [Требует уточнения]',
      focus: 'Кредитная мобильность студентов и стажировки преподавателей в рамках международных образовательных грантов.',
    },
    {
      region: 'Страны Азии и Ближнего Востока',
      note: 'Договоры о сотрудничестве — [Требует уточнения]',
      focus: 'Исследования в сфере международной торговли, цифровой экономики, логистики и индустрии туризма.',
    },
  ];

  const exchangeFeatures = [
    {
      icon: Plane,
      title: 'Программы обмена студентами',
      text: 'Обучение в течение одного или двух семестров в зарубежном университете-партнёре с перезачётом кредитов (ECTS). Порядок конкурсного отбора и языковые требования публикуются отделом международных связей.',
    },
    {
      icon: Handshake,
      title: 'Международные проекты',
      text: 'Участие кафедр и исследовательских групп в международных грантовых проектах по модернизации высшего образования, устойчивому развитию и цифровым навыкам (конкретные проекты — [Требует уточнения]).',
    },
    {
      icon: GraduationCap,
      title: 'Обучение за рубежом и двойные дипломы',
      text: 'Информационная и методическая поддержка студентов при подаче заявок на международные стипендии, летние школы и совместные магистерские треки.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Международное сотрудничество"
        description="Зарубежные университеты-партнёры, программы обмена студентами, международные проекты и обучение за рубежом."
      />

      <PageHeader
        sectionLabel="Наука и мир"
        title="Международное сотрудничество"
        description="Академическая мобильность, зарубежные партнёрства и участие в международных образовательных проектах."
        breadcrumbs={[{ label: 'Международное сотрудничество' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-start gap-3 rounded-lg border border-[#C89B3C]/40 bg-[#F8F1E1]/60 p-4 text-sm text-[#0B1F3A]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7421]" aria-hidden="true" />
            <div>
              <span className="font-semibold">Справка по данным:</span> конкретные названия зарубежных вузов-партнёров и номера действующих соглашений (МОВ/MoU) вносятся отделом международных связей НИУ КЭУ им. М. Рыскулбекова и в данном макете обозначены как требующие уточнения.
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <span>Партнёрская сеть</span>
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
                Зарубежные университеты-партнёры
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                НИУ КЭУ им. М. Рыскулбекова развивает двусторонние и многосторонние связи с экономическими вузами, исследовательскими институтами и международными образовательными сетями.
              </p>

              <div className="mt-6 space-y-4">
                {partnerRegions.map((item) => (
                  <div
                    key={item.region}
                    className="rounded-lg border border-slate-200 bg-white p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                        {item.region}
                      </h3>
                      <span className="text-xs font-medium text-[#9E7421]">{item.note}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={MEDIA_ASSETS.academicWing.src}
                alt={MEDIA_ASSETS.academicWing.alt}
                caption={MEDIA_ASSETS.academicWing.caption}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#F8F9FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
              Мобильность и проекты
            </div>
            <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
              Возможности для студентов и исследователей
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {exchangeFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-lg border border-slate-200 bg-white p-7"
                >
                  <Icon className="mb-4 h-5 w-5 text-[#9E7421]" aria-hidden="true" />
                  <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#0B1F3A]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{feature.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
