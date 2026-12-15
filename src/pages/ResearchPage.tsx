import React from 'react';
import { BookOpenCheck, Calendar, Compass, FileText, Info } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/universityData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const ResearchPage: React.FC = () => {
  const researchDirections = [
    {
      code: '01',
      title: 'Макроэкономическая политика и устойчивое развитие',
      description:
        'Исследование факторов экономического роста, региональной интеграции и институциональных реформ в Кыргызской Республике.',
    },
    {
      code: '02',
      title: 'Финансовые рынки, банковский сектор и фискальная устойчивость',
      description:
        'Анализ денежно-кредитной политики, инвестиционного климата, государственного бюджета и развития финансовых инструментов.',
    },
    {
      code: '03',
      title: 'Цифровая трансформация экономики и бизнес-аналитика',
      description:
        'Применение эконометрических моделей, цифровых платформ и систем поддержки управленческих решений на предприятиях.',
    },
    {
      code: '04',
      title: 'Зелёная экономика, туризм и продовольственная безопасность',
      description:
        'Научное сопровождение проектов устойчивого природопользования, кластерного развития и туристического потенциала регионов.',
    },
  ];

  const projectsAndGrants = [
    {
      title: 'Государственные и отраслевые исследовательские темы',
      status: 'Перечень тем НИР — [Требует уточнения]',
      text: 'Фундаментальные и прикладные научные работы, выполняемые кафедрами и научными лабораториями университета.',
    },
    {
      title: 'Прикладная аналитика для бизнеса и госорганов',
      status: 'Хоздоговорные проекты — [Требует уточнения]',
      text: 'Экспертные заключения, экономическое обоснование стратегий развития и консалтинговые исследования.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Наука и исследования"
        description="Научные направления, исследовательские проекты, научные публикации, конференции и семинары НИУ КЭУ им. М. Рыскулбекова."
      />

      <PageHeader
        sectionLabel="Наука"
        title="Наука и исследования"
        description="Ключевые исследовательские направления, научные проекты, рецензируемые публикации и академические форумы университета."
        breadcrumbs={[{ label: 'Наука и исследования' }]}
      />

      {/* Научные направления */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Приоритеты НИУ</span>
            </div>
            <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
              Научные направления
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Обобщённые тематические векторы исследований (конкретные шифры научных школ уточняются в научном департаменте).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {researchDirections.map((item) => (
              <div key={item.code} className="rounded-lg border border-slate-200 bg-white p-7">
                <div className="mb-2 font-[var(--font-mono)] text-sm font-semibold text-[#9E7421]">
                  {item.code}.
                </div>
                <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Исследовательские проекты и конференции */}
      <section className="border-y border-slate-200 bg-[#F8F9FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SafeImage
                src={MEDIA_ASSETS.conference.src}
                alt={MEDIA_ASSETS.conference.alt}
                caption={MEDIA_ASSETS.conference.caption}
                aspectClassName="aspect-[4/3]"
              />
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div>
                <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                  Проектная база
                </div>
                <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
                  Исследовательские проекты
                </h2>
              </div>

              {projectsAndGrants.map((proj) => (
                <div
                  key={proj.title}
                  className="rounded-lg border border-slate-200 bg-white p-6"
                >
                  <div className="text-xs font-medium text-[#9E7421]">{proj.status}</div>
                  <h3 className="mt-1.5 font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{proj.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Научные публикации и конференции/семинары */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <BookOpenCheck className="mb-3 h-5 w-5 text-[#9E7421]" aria-hidden="true" />
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
                Научные публикации
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Раздел предназначен для архива научного вестника университета, монографий, сборников трудов и индексируемых публикаций сотрудников и докторантов.
              </p>
              <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                <div className="flex items-start gap-2">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
                  <span>Научный журнал / Вестник университета — [ISSN и архив выпусков уточняются]</span>
                </div>
                <div className="flex items-start gap-2">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
                  <span>Правила оформления и подачи рукописей для авторов — [Требует уточнения]</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <Calendar className="mb-3 h-5 w-5 text-[#9E7421]" aria-hidden="true" />
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
                Конференции и семинары
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Ежегодные международные научно-практические конференции, круглые столы, методологические семинары для аспирантов и студенческие научные форумы.
              </p>
              <div className="mt-5 flex items-start gap-2.5 rounded-md border border-[#C89B3C]/40 bg-[#F8F1E1]/60 p-3.5 text-xs text-[#0B1F3A]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
                <span>
                  Календарь предстоящих конференций и формы регистрации участников размещаются по мере утверждения программ мероприятий.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
