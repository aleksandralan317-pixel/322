import React, { useState } from 'react';
import { Briefcase, CalendarClock, GraduationCap, Info, Laptop, Users } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/universityData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

type ScheduleGroup = 'ЭК-1-25 (пример)' | 'ФК-2-24 (пример)' | 'БИ-1-25 (пример)';

const DEMO_SCHEDULE: Record<
  ScheduleGroup,
  { day: string; time: string; subject: string; room: string; type: string }[]
> = {
  'ЭК-1-25 (пример)': [
    { day: 'Понедельник', time: '08:30 – 09:50', subject: 'Микроэкономика', room: 'Ауд. уточняется', type: 'Лекция' },
    { day: 'Понедельник', time: '10:00 – 11:20', subject: 'Высшая математика для экономистов', room: 'Ауд. уточняется', type: 'Практика' },
    { day: 'Вторник', time: '08:30 – 09:50', subject: 'История экономических учений', room: 'Ауд. уточняется', type: 'Семинар' },
    { day: 'Среда', time: '11:35 – 12:55', subject: 'Академическое письмо и коммуникации', room: 'Ауд. уточняется', type: 'Практика' },
  ],
  'ФК-2-24 (пример)': [
    { day: 'Понедельник', time: '10:00 – 11:20', subject: 'Деньги, кредит, банки', room: 'Ауд. уточняется', type: 'Лекция' },
    { day: 'Вторник', time: '11:35 – 12:55', subject: 'Финансовый учёт по МСФО', room: 'Ауд. уточняется', type: 'Практика' },
    { day: 'Четверг', time: '08:30 – 09:50', subject: 'Корпоративные финансы', room: 'Ауд. уточняется', type: 'Лекция' },
    { day: 'Пятница', time: '10:00 – 11:20', subject: 'Эконометрика', room: 'Комп. класс (уточняется)', type: 'Лабораторная' },
  ],
  'БИ-1-25 (пример)': [
    { day: 'Понедельник', time: '08:30 – 09:50', subject: 'Алгоритмы и анализ данных', room: 'Комп. класс (уточняется)', type: 'Лабораторная' },
    { day: 'Среда', time: '10:00 – 11:20', subject: 'Основы цифровой экономики', room: 'Ауд. уточняется', type: 'Лекция' },
    { day: 'Четверг', time: '11:35 – 12:55', subject: 'Моделирование бизнес-процессов', room: 'Ауд. уточняется', type: 'Практика' },
    { day: 'Пятница', time: '08:30 – 09:50', subject: 'Макроэкономика', room: 'Ауд. уточняется', type: 'Семинар' },
  ],
};

export const StudentsPage: React.FC = () => {
  const [group, setGroup] = useState<ScheduleGroup>('ЭК-1-25 (пример)');

  return (
    <>
      <SeoHead
        title="Студентам"
        description="Расписание занятий, учебный процесс, электронные ресурсы, практика и студенческая жизнь в НИУ КЭУ им. М. Рыскулбекова."
      />

      <PageHeader
        sectionLabel="Обучение"
        title="Студентам"
        description="Академические сервисы, расписание занятий, электронная образовательная среда, стажировки и внеучебная жизнь."
        breadcrumbs={[{ label: 'Студентам' }]}
      />

      {/* Расписание занятий */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                <span>Учебное расписание</span>
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
                Расписание занятий (демонстрационный макет)
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(DEMO_SCHEDULE) as ScheduleGroup[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroup(g)}
                  className={`min-h-[38px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    group === g
                      ? 'bg-[#0B1F3A] text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6 flex items-start gap-3 rounded-lg border border-[#C89B3C]/40 bg-[#F8F1E1]/60 p-4 text-xs text-[#0B1F3A]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
            <span>
              Представлена демонстрационная таблица расписания. Актуальное расписание по учебным группам интегрируется с системой электронного университета (AVN / LMS — уточняется).
            </span>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                  <tr>
                    <th className="px-6 py-3.5">День недели</th>
                    <th className="px-6 py-3.5">Время</th>
                    <th className="px-6 py-3.5">Дисциплина</th>
                    <th className="px-6 py-3.5">Формат</th>
                    <th className="px-6 py-3.5">Аудитория</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DEMO_SCHEDULE[group].map((row, idx) => (
                    <tr key={`${row.day}-${idx}`} className="hover:bg-slate-50/70">
                      <td className="px-6 py-4 font-semibold text-[#0B1F3A]">{row.day}</td>
                      <td className="px-6 py-4 font-[var(--font-mono)] text-xs tabular-nums text-slate-600">
                        {row.time}
                      </td>
                      <td className="px-6 py-4 text-slate-800">{row.subject}</td>
                      <td className="px-6 py-4 text-[#9E7421] font-medium">{row.type}</td>
                      <td className="px-6 py-4 text-slate-500">{row.room}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Учебный процесс и электронные ресурсы */}
      <section className="border-y border-slate-200 bg-[#F8F9FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-7">
              <GraduationCap className="mb-3 h-5 w-5 text-[#9E7421]" aria-hidden="true" />
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
                Учебный процесс
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Образовательный процесс организован по кредитной технологии обучения (ECTS), обеспечивающей прозрачную систему оценки знаний, модульно-рейтинговый контроль и возможность построения индивидуальной образовательной траектории.
              </p>
              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                <li>— График учебного процесса и сессий (ссылка на документ уточняется)</li>
                <li>— Положение о балльно-рейтинговой системе</li>
                <li>— Справка о порядке перевода и восстановления</li>
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-7">
              <Laptop className="mb-3 h-5 w-5 text-[#9E7421]" aria-hidden="true" />
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
                Электронные образовательные ресурсы
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Информационная среда для доступа к учебно-методическим комплексам, электронным учебникам, научным журналам и личному кабинету студента.
              </p>
              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                <li>— Образовательный портал и личный кабинет (адрес сервиса уточняется)</li>
                <li>— Электронный каталог научной библиотеки НИУ КЭУ</li>
                <li>— Репозиторий научных трудов и выпускных работ</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Практика, стажировки и студенческая жизнь */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-6">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span>Карьера и опыт</span>
                </div>
                <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                  Практика и стажировки
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Учебная, производственная и преддипломная практика организуется в финансовых учреждениях, государственных ведомствах, аудиторских и коммерческих компаниях. Перечень актуальных баз практик и партнёров уточняется в Центре карьеры университета.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-8">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Внеучебная деятельность</span>
                </div>
                <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                  Студенческая жизнь
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Студенческое самоуправление, научные кружки, дебатные клубы, кейс-чемпионаты, культурные и спортивные секции помогают студентам раскрыть организаторский и исследовательский потенциал.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={MEDIA_ASSETS.library.src}
                alt={MEDIA_ASSETS.library.alt}
                caption={MEDIA_ASSETS.library.caption}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
