import React, { useState } from 'react';
import {
  ArrowDown,
  Calendar,
  CheckSquare,
  ChevronDown,
  FileText,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Phone,
  Square,
} from 'lucide-react';
import { MEDIA_ASSETS, UNIVERSITY_CONTACTS } from '../data/universityData';
import { ContactForm } from '../components/ContactForm';
import { SeoHead } from '../components/SeoHead';

type DegreeLevel = 'Все' | 'Бакалавриат' | 'Магистратура' | 'Колледж' | 'Аспирантура / PhD';

interface ProgramEntry {
  name: string;
  level: Exclude<DegreeLevel, 'Все'>;
  duration: string;
  format: string;
}

const DEMO_PROGRAMS: ProgramEntry[] = [
  {
    name: 'Экономика (профили уточняются)',
    level: 'Бакалавриат',
    duration: '4 года',
    format: 'Очная / Заочная (уточняется)',
  },
  {
    name: 'Финансы и кредит',
    level: 'Бакалавриат',
    duration: '4 года',
    format: 'Очная / Заочная (уточняется)',
  },
  {
    name: 'Менеджмент',
    level: 'Бакалавриат',
    duration: '4 года',
    format: 'Очная / Дистанционная (уточняется)',
  },
  {
    name: 'Бизнес-информатика',
    level: 'Бакалавриат',
    duration: '4 года',
    format: 'Очная (уточняется)',
  },
  {
    name: 'Туризм и гостеприимство',
    level: 'Бакалавриат',
    duration: '4 года',
    format: 'Очная (уточняется)',
  },
  {
    name: 'Экономика и управление (магистерская программа)',
    level: 'Магистратура',
    duration: '2 года',
    format: 'Очная / Модульная (уточняется)',
  },
  {
    name: 'Корпоративные финансы и аудит',
    level: 'Магистратура',
    duration: '2 года',
    format: 'Очная (уточняется)',
  },
  {
    name: 'Среднее профессиональное экономическое образование',
    level: 'Колледж',
    duration: '1 год 10 мес. – 2 года 10 мес.',
    format: 'Очная (на базе 9 и 11 классов)',
  },
  {
    name: 'Экономические науки (исследовательская подготовка)',
    level: 'Аспирантура / PhD',
    duration: '3 года',
    format: 'Очная / Соискательство (уточняется)',
  },
];

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Выбор образовательной программы',
    description:
      'Ознакомьтесь с направлениями подготовки, условиями конкурса (сертификат ОРТ или вступительные испытания) и формой обучения.',
  },
  {
    step: '02',
    title: 'Подготовка пакета документов',
    description:
      'Соберите аттестат или диплом, удостоверение личности, результаты тестирования и необходимые справки.',
  },
  {
    step: '03',
    title: 'Подача заявления в сроки приёмной кампании',
    description:
      'Зарегистрируйте заявку в приёмной комиссии университета или через электронную систему приёма (уточняется).',
  },
  {
    step: '04',
    title: 'Подтверждение зачисления',
    description:
      'При прохождении по конкурсу предоставьте оригиналы документов, подпишите договор и получите статус студента НИУ КЭУ.',
  },
];

const REQUIRED_DOCUMENTS = [
  'Заявление на имя ректора по установленной форме (выдаётся в приёмной комиссии)',
  'Оригинал документа о среднем общем, среднем профессиональном или высшем образовании',
  'Сертификат Общереспубликанского тестирования (ОРТ) установленного образца (для бакалавриата)',
  'Паспорт или иной документ, удостоверяющий личность (копия и оригинал для сверки)',
  'Фотографии 3×4 см (количество уточняется в приёмной комиссии)',
  'Медицинская справка и военный билет / приписное свидетельство (при необходимости по регламенту)',
];

const FAQ_ITEMS = [
  {
    question: 'Какие вступительные экзамены требуются для поступления?',
    answer:
      'Для поступления на программы бакалавриата в вузах Кыргызской Республики учитываются результаты Общереспубликанского тестирования (ОРТ) по основному и профильным предметам, а также дополнительные испытания в случаях, предусмотренных правилами приёма. Точные пороговые баллы утверждаются на каждый учебный год.',
  },
  {
    question: 'В какие сроки принимаются заявления абитуриентов?',
    answer:
      'Приём документов проводится в рамках ежегодных туров приёмной кампании в летний период (обычно июль–август; точные даты туров и дополнительного набора подлежат уточнению по графику МОН КР и университета).',
  },
  {
    question: 'Есть ли возможность обучения в магистратуре после другого вуза?',
    answer:
      'Да, на программы магистратуры могут поступать выпускники, имеющие диплом бакалавра или специалиста, по итогам вступительных испытаний и собеседования согласно правилам приёма.',
  },
  {
    question: 'Предоставляется ли иногородним студентам общежитие?',
    answer:
      'Порядок и условия предоставления мест в студенческом общежитии уточняются в приёмной комиссии и отделе по работе со студентами при подаче документов.',
  },
];

export const AdmissionsPage: React.FC = () => {
  const [degreeFilter, setDegreeFilter] = useState<DegreeLevel>('Все');
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredPrograms =
    degreeFilter === 'Все'
      ? DEMO_PROGRAMS
      : DEMO_PROGRAMS.filter((p) => p.level === degreeFilter);

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <>
      <SeoHead
        title="Абитуриентам"
        description="Правила поступления, сроки приёма, необходимые документы, направления подготовки и заявка в НИУ КЭУ им. М. Рыскулбекова."
      />

      {/* Большой баннер для абитуриентов */}
      <section className="relative overflow-hidden bg-[#061326] text-white">
        <div className="absolute inset-0">
          <img
            src={MEDIA_ASSETS.students.src}
            alt={MEDIA_ASSETS.students.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#061326]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/55"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-3 text-xs font-semibold tracking-wider text-[#DFB961] uppercase">
              Приёмная кампания · НИУ КЭУ им. М. Рыскулбекова
            </div>
            <h1 className="font-[var(--font-display)] text-3xl font-semibold leading-tight text-white sm:text-5xl">
              Стань частью нашего университета!
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              Откройте для себя качественное экономическое, финансовое и управленческое образование в одном из ведущих исследовательских университетов Кыргызской Республики.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#apply-form"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#C89B3C] px-6 py-3 text-sm font-semibold text-[#061326] transition-colors hover:bg-[#DFB961]"
              >
                <span>Оставить заявку</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#directions"
                className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-white/35 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                Направления обучения
              </a>
            </div>
            <p className="mt-6 text-xs text-slate-300/80">{MEDIA_ASSETS.students.caption}</p>
          </div>
        </div>
      </section>

      {/* Правила поступления, сроки и вступительные испытания */}
      <section className="border-b border-slate-200 bg-[#F8F9FB] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <FileText className="mb-3 h-5 w-5 text-[#9E7421]" aria-hidden="true" />
              <h2 className="font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                Правила поступления
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Зачисление осуществляется на конкурсной основе на бюджетную (грантовую) и контрактную формы обучения в соответствии с нормами МОН КР. Детали регламента подлежат уточнению.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <Calendar className="mb-3 h-5 w-5 text-[#9E7421]" aria-hidden="true" />
              <h2 className="font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                Сроки подачи заявлений
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Регистрация абитуриентов проводится по турам приёмной комиссии в летний период. Точный календарь туров, крайние сроки и часы приёма — [Требует уточнения].
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <GraduationCap className="mb-3 h-5 w-5 text-[#9E7421]" aria-hidden="true" />
              <h2 className="font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                Вступительные экзамены
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Поступление на бакалавриат осуществляется по результатам ОРТ (пороговые баллы уточняются). Для магистратуры и аспирантуры предусмотрены профильные испытания и собеседование.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Этапы поступления */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
              Порядок действий
            </div>
            <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
              Этапы поступления
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((item) => (
              <div key={item.step} className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="mb-3 font-[var(--font-mono)] text-sm font-semibold text-[#9E7421]">
                  Этап {item.step}
                </div>
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Образовательные направления */}
      <section id="directions" className="border-y border-slate-200 bg-[#F8F9FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                Программы подготовки
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
                Образовательные направления
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Демонстрационный перечень · Актуальные шифры и стоимость уточняются
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Уровни образования"
            className="mb-8 flex flex-wrap gap-2"
          >
            {(['Все', 'Бакалавриат', 'Магистратура', 'Колледж', 'Аспирантура / PhD'] as DegreeLevel[]).map(
              (level) => {
                const active = degreeFilter === level;
                return (
                  <button
                    key={level}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDegreeFilter(level)}
                    className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#0B1F3A] text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {level}
                  </button>
                );
              }
            )}
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                  <tr>
                    <th className="px-6 py-3.5">Направление подготовки</th>
                    <th className="px-6 py-3.5">Уровень</th>
                    <th className="px-6 py-3.5">Срок обучения</th>
                    <th className="px-6 py-3.5">Форма обучения</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPrograms.map((program) => (
                    <tr key={program.name} className="hover:bg-slate-50/70">
                      <td className="px-6 py-4 font-semibold text-[#0B1F3A]">{program.name}</td>
                      <td className="px-6 py-4 text-[#9E7421] font-medium">{program.level}</td>
                      <td className="px-6 py-4 tabular-nums text-slate-600">{program.duration}</td>
                      <td className="px-6 py-4 text-slate-600">{program.format}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Необходимые документы и FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Документы */}
            <div className="lg:col-span-6">
              <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                Чек-лист абитуриента
              </div>
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                Необходимые документы
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Отмечайте пункты по мере подготовки. Окончательный перечень уточняется в приёмной комиссии.
              </p>

              <ul className="mt-6 space-y-3">
                {REQUIRED_DOCUMENTS.map((doc, idx) => {
                  const checked = Boolean(checkedDocs[idx]);
                  return (
                    <li key={doc}>
                      <button
                        type="button"
                        onClick={() => toggleDoc(idx)}
                        className={`flex w-full items-start gap-3 rounded-lg border p-4 text-left text-sm transition-colors ${
                          checked
                            ? 'border-[#C89B3C] bg-[#F8F1E1]/40 text-[#0B1F3A]'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7421]" aria-hidden="true" />
                        ) : (
                          <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                        )}
                        <span className={checked ? 'line-through decoration-slate-400' : ''}>{doc}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* FAQ */}
            <div className="lg:col-span-6">
              <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                Ответы на вопросы
              </div>
              <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                Часто задаваемые вопросы (FAQ)
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Справочная информация по поступлению в НИУ КЭУ им. М. Рыскулбекова.
              </p>

              <div className="mt-6 space-y-3">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.question}
                      className="rounded-lg border border-slate-200 bg-white"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                            isOpen ? 'rotate-180 text-[#9E7421]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Заявка и контакты приёмной комиссии */}
      <section id="apply-form" className="border-t border-slate-200 bg-[#F8F9FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                Приёмная комиссия
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
                Контакты для абитуриентов
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Заполните форму справа, чтобы оставить демонстрационную заявку на консультацию, или воспользуйтесь контактными полями приёмной комиссии.
              </p>

              <div className="mt-8 space-y-4 rounded-lg border border-slate-200 bg-white p-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#0B1F3A]">Адрес приёмной комиссии</div>
                    <div className="mt-0.5 text-slate-600">{UNIVERSITY_CONTACTS.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#0B1F3A]">Телефон</div>
                    <div className="mt-0.5 text-slate-600">{UNIVERSITY_CONTACTS.phoneAdmissions}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#0B1F3A]">Электронная почта</div>
                    <div className="mt-0.5 text-slate-600">{UNIVERSITY_CONTACTS.emailAdmissions}</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5 text-xs text-slate-500">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
                <span>Телефоны, кабинет и e-mail приёмной комиссии указаны как шаблоны и требуют уточнения.</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                mode="admissions"
                title="Подать заявку абитуриента"
                subtitle="Укажите ваши контактные данные и интересующую образовательную программу."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
