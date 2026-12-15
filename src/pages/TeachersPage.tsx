import React from 'react';
import { Award, BookMarked, FileSpreadsheet, Microscope, Users } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/universityData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const TeachersPage: React.FC = () => {
  const methodologicalDocs = [
    'Шаблон учебно-методического комплекса дисциплины (УМКД) — [Требует загрузки файла]',
    'Методические указания по руководству курсовыми и выпускными работами',
    'Регламент проведения промежуточного и итогового контроля знаний',
    'Требования к оформлению научных статей для сборников и вестника вуза',
  ];

  const trainingPrograms = [
    {
      title: 'Цифровые инструменты в преподавании экономики',
      format: 'Семинары и практикумы · График уточняется',
      description: 'Внедрение интерактивных систем обучения, эконометрических пакетов и онлайн-ресурсов в учебные курсы.',
    },
    {
      title: 'Подготовка научных публикаций в международных базах',
      format: 'Академический интенсив · График уточняется',
      description: 'Методика подготовки и рецензирования исследований для публикаций в рецензируемых экономических журналах.',
    },
    {
      title: 'Академическое наставничество и руководство НИРС',
      format: 'Методический модуль · График уточняется',
      description: 'Организация научно-исследовательской работы студентов, подготовка к олимпиадам и грантовым конкурсам.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Преподавателям"
        description="Информация о профессорско-преподавательском составе, научной деятельности, методических материалах и повышении квалификации."
      />

      <PageHeader
        sectionLabel="Обучение"
        title="Преподавателям"
        description="Ресурсы для профессорско-преподавательского состава, научная работа, учебно-методическое обеспечение и программы повышения квалификации."
        breadcrumbs={[{ label: 'Преподавателям' }]}
      />

      {/* Преподавательский состав */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Академическое сообщество</span>
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
                Информация о преподавательском составе
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Кадровый потенциал НИУ КЭУ им. М. Рыскулбекова формируют профессора, доктора и кандидаты наук, доктора PhD и специалисты-практики финансового и реального секторов экономики.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Поимённый каталог преподавателей, их наукометрические профили, расписание консультаций и контактные данные кафедр размещаются на страницах соответствующих подразделений после верификации отделом кадров (статус: <span className="font-semibold text-[#0B1F3A]">Требует уточнения</span>).
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-[#F8F9FB] p-4">
                  <div className="font-[var(--font-mono)] text-base font-semibold text-[#0B1F3A]">
                    [Данные уточняются]
                  </div>
                  <div className="mt-1 text-xs text-slate-600">Доля преподавателей с учёными степенями</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F8F9FB] p-4">
                  <div className="font-[var(--font-mono)] text-base font-semibold text-[#0B1F3A]">
                    [Данные уточняются]
                  </div>
                  <div className="mt-1 text-xs text-slate-600">Штатных преподавателей и исследователей</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={MEDIA_ASSETS.auditorium.src}
                alt={MEDIA_ASSETS.auditorium.alt}
                caption={MEDIA_ASSETS.auditorium.caption}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Научная деятельность и методические материалы */}
      <section className="border-y border-slate-200 bg-[#F8F9FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <Microscope className="mb-3 h-5 w-5 text-[#9E7421]" aria-hidden="true" />
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
                Научная деятельность преподавателей
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Преподаватели университета ведут инициативные и грантовые исследования по проблемам макроэкономической политики, зелёной экономики, налогового администрирования и цифрового менеджмента, участвуют в диссертационных советах и экспертных комиссиях.
              </p>
              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                <li>— Подача заявок на внутренние и государственные научные гранты</li>
                <li>— Регистрация результатов интеллектуальной деятельности</li>
                <li>— Ежегодный рейтинг научной активности кафедр (критерии уточняются)</li>
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <BookMarked className="mb-3 h-5 w-5 text-[#9E7421]" aria-hidden="true" />
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
                Методические материалы
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Унифицированные требования и шаблоны для разработки рабочих программ, силлабусов, фондов оценочных средств и электронных курсов.
              </p>
              <ul className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm text-slate-700">
                {methodologicalDocs.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <FileSpreadsheet className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Повышение квалификации */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Профессиональное развитие</span>
            </div>
            <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
              Повышение квалификации
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Программы методического и исследовательского совершенствования преподавательских кадров (демонстрационный перечень модулей).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {trainingPrograms.map((item) => (
              <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="text-xs font-medium text-[#9E7421]">{item.format}</div>
                <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
