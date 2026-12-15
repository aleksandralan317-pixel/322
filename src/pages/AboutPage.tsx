import React from 'react';
import { Award, Compass, History, Target, Users } from 'lucide-react';
import { LEADERSHIP_SLOTS, MEDIA_ASSETS } from '../data/universityData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const AboutPage: React.FC = () => {
  const milestones = [
    {
      period: 'Основание и становление',
      description:
        'Формирование базового учебного заведения экономического и торгового профиля для подготовки кадров республики (точные архивные даты уточняются по исторической справке НИУ КЭУ).',
    },
    {
      period: 'Развитие университетского статуса',
      description:
        'Расширение перечня экономических, финансовых и управленческих направлений, создание профильных кафедр и научных школ.',
    },
    {
      period: 'Национальный исследовательский университет',
      description:
        'Укрепление статуса НИУ КЭУ им. М. Рыскулбекова как ведущего центра экономического образования, аналитики и международного академического сотрудничества.',
    },
  ];

  const values = [
    'Академическая честность и высокая культура научного поиска',
    'Практическая значимость экономических исследований для экономики Кыргызстана',
    'Открытость к международным образовательным стандартам и цифровым технологиям',
    'Уважение к традициям университета и поддержка инициативы студентов',
  ];

  const goals = [
    'Подготовка конкурентоспособных экономистов, финансистов, аналитиков и управленцев.',
    'Развитие фундаментальных и прикладных исследований по приоритетам социально-экономического развития страны.',
    'Расширение программ академической мобильности и партнёрства с зарубежными вузами.',
    'Цифровизация образовательного процесса и научной инфраструктуры кампуса.',
  ];

  return (
    <>
      <SeoHead
        title="Об университете"
        description="История, миссия, цели, руководство и достижения НИУ КЭУ им. М. Рыскулбекова."
      />

      <PageHeader
        sectionLabel="Университет"
        title="Об университете"
        description="Национальный исследовательский университет Кыргызской Республики «Кыргызский экономический университет имени М. Рыскулбекова»."
        breadcrumbs={[{ label: 'Об университете' }]}
      />

      {/* История университета */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                <History className="h-4 w-4" aria-hidden="true" />
                <span>История университета</span>
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
                Этапы развития и становления
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Университет носит имя видного государственного и экономического деятеля Мусы Рыскулбекова. Детальная хронология приказов, юбилейных дат и реорганизаций подлежит сверке с архивом университета.
              </p>

              <div className="mt-8 space-y-6 border-t border-slate-200 pt-6">
                {milestones.map((item, idx) => (
                  <div key={item.period} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                    <div className="font-[var(--font-mono)] text-xs font-semibold text-[#9E7421] sm:col-span-4">
                      0{idx + 1}. {item.period}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 sm:col-span-8">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={MEDIA_ASSETS.mainBuilding.src}
                alt={MEDIA_ASSETS.mainBuilding.alt}
                caption={MEDIA_ASSETS.mainBuilding.caption}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Миссия, ценности, цели и задачи */}
      <section className="border-y border-slate-200 bg-[#F8F9FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Миссия и ценности</span>
              </div>
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
                Служение науке, обществу и экономике
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Миссия НИУ КЭУ им. М. Рыскулбекова — формирование интеллектуального потенциала страны через качественное экономическое образование и результативные научные исследования.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700">
                {values.map((v) => (
                  <li key={v} className="leading-relaxed">
                    — {v}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                <Target className="h-4 w-4" aria-hidden="true" />
                <span>Цели и задачи</span>
              </div>
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
                Стратегические приоритеты
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Ключевые направления работы университета направлены на повышение качества обучения и интеграцию в мировое образовательное пространство.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700">
                {goals.map((g) => (
                  <li key={g} className="leading-relaxed">
                    — {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Руководство университета */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Администрация</span>
            </div>
            <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
              Руководство университета
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Персональные данные руководителей, учёные звания и график приёма вносятся после официального утверждения (сейчас отображены шаблонные поля).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {LEADERSHIP_SLOTS.map((slot) => (
              <div
                key={slot.role}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <div className="text-xs font-semibold text-[#9E7421]">{slot.role}</div>
                <h3 className="mt-1.5 font-[var(--font-display)] text-xl font-semibold text-[#0B1F3A]">
                  {slot.namePlaceholder}
                </h3>
                <div className="mt-1 text-xs text-slate-500">{slot.credentialsPlaceholder}</div>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600">
                  {slot.responsibilities}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Достижения и награды */}
      <section className="border-t border-slate-200 bg-[#F8F9FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>Признание</span>
          </div>
          <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
            Достижения и награды
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="text-xs font-medium text-slate-500">Статус · Официально</div>
              <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                Национальный исследовательский университет
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Подтверждение ключевой роли вуза в подготовке экономических кадров и развитии научных исследований в Кыргызской Республике.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="text-xs font-medium text-slate-500">Аккредитация · Требует уточнения</div>
              <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                Программная и институциональная аккредитация
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Место для размещения точных реквизитов сертификатов национальной и международной аккредитации образовательных программ.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="text-xs font-medium text-slate-500">Рейтинги · Требует уточнения</div>
              <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                Участие в национальных и региональных рейтингах
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Позиции в академических и отраслевых рейтингах публикуются по мере обновления официальных отчётов.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
