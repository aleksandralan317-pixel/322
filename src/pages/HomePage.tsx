import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import {
  FACULTIES,
  FacultyItem,
  MEDIA_ASSETS,
  NEWS_ARTICLES,
  UNIVERSITY_ADVANTAGES,
  UNIVERSITY_CONTACTS,
  UNIVERSITY_STATS,
} from '../data/universityData';
import { FacultyCard } from '../components/FacultyCard';
import { FacultyDetailModal } from '../components/FacultyDetailModal';
import { NewsCard } from '../components/NewsCard';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const HomePage: React.FC = () => {
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyItem | null>(null);

  const galleryItems = [
    MEDIA_ASSETS.mainBuilding,
    MEDIA_ASSETS.academicWing,
    MEDIA_ASSETS.library,
    MEDIA_ASSETS.auditorium,
    MEDIA_ASSETS.students,
    MEDIA_ASSETS.conference,
  ];

  return (
    <>
      <SeoHead
        title="Главная"
        description="Официальный портал Национального исследовательского университета «Кыргызский экономический университет имени М. Рыскулбекова»."
      />

      {/* Главный баннер */}
      <section className="relative overflow-hidden bg-[#061326] text-white">
        <div className="absolute inset-0">
          <img
            src={MEDIA_ASSETS.mainBuilding.src}
            alt={MEDIA_ASSETS.mainBuilding.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#061326]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/45"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold tracking-wider text-[#DFB961] uppercase">
              Национальный исследовательский университет Кыргызской Республики
            </p>
            <h1 className="font-[var(--font-display)] text-3xl font-semibold leading-[1.15] text-white sm:text-5xl lg:text-[3.25rem]">
              Добро пожаловать в Кыргызский экономический университет имени М. Рыскулбекова
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              НИУ КЭУ им. М. Рыскулбекова объединяет традиции фундаментального экономического образования, научные исследования и подготовку востребованных специалистов для государственного сектора, финансов и бизнеса.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/admissions"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#C89B3C] px-6 py-3 text-sm font-semibold text-[#061326] transition-colors duration-150 hover:bg-[#DFB961] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Поступить в университет</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-white/35 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
              >
                Подробнее об университете
              </Link>
            </div>

            <p className="mt-8 text-xs text-slate-300/80">
              {MEDIA_ASSETS.mainBuilding.caption}
            </p>
          </div>
        </div>
      </section>

      {/* Статистика университета */}
      <section aria-label="Ключевые показатели" className="border-b border-slate-200 bg-[#F8F9FB]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {UNIVERSITY_STATS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-lg border border-slate-200 bg-white p-5"
              >
                <div className="font-[var(--font-mono)] text-xl font-semibold text-[#0B1F3A] tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#0B1F3A]">{stat.label}</div>
                <div className="mt-1 text-xs text-slate-500">{stat.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* О нашем университете */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="mb-3 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                О нашем университете
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold leading-tight text-[#0B1F3A] sm:text-4xl">
                Академическая преемственность и научный подход
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Кыргызский экономический университет имени М. Рыскулбекова в статусе национального исследовательского университета формирует современную образовательную среду, ориентированную на аналитику, экономическую науку и прикладные компетенции.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                На портале представлена структура подразделений, направлений подготовки, исследовательских центров и сервисов для абитуриентов, студентов и преподавателей. Сведения, отмеченные пометкой «Требует уточнения», подготовлены к заполнению официальными данными университета.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132E53]"
                >
                  <span>История и миссия</span>
                  <ArrowRight className="h-4 w-4 text-[#DFB961]" aria-hidden="true" />
                </Link>
                <Link
                  to="/research"
                  className="inline-flex min-h-[42px] items-center rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50"
                >
                  Научная деятельность
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SafeImage
                src={MEDIA_ASSETS.library.src}
                alt={MEDIA_ASSETS.library.alt}
                caption={MEDIA_ASSETS.library.caption}
                aspectClassName="aspect-[4/3] lg:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Основные преимущества университета */}
      <section className="border-y border-slate-200 bg-[#F8F9FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
              Преимущества обучения
            </div>
            <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
              Почему выбирают НИУ КЭУ им. М. Рыскулбекова
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {UNIVERSITY_ADVANTAGES.map((item) => (
              <div
                key={item.number}
                className="rounded-lg border border-slate-200 bg-white p-7"
              >
                <div className="mb-3 font-[var(--font-mono)] text-sm font-semibold text-[#9E7421]">
                  {item.number}.
                </div>
                <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Наши факультеты */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                Академическая структура
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
                Наши факультеты
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Демонстрационная структура факультетов. Точные наименования и программы подлежат подтверждению по официальному перечню университета.
              </p>
            </div>
            <Link
              to="/faculties"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] whitespace-nowrap shrink-0 hover:text-[#9E7421]"
            >
              <span>Все факультеты</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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

      {/* Новости и события */}
      <section className="border-y border-slate-200 bg-[#F8F9FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
                Пресс-центр
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
                Новости и события
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Демонстрационные примеры публикаций, объявлений и научных мероприятий университета.
              </p>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] whitespace-nowrap shrink-0 hover:text-[#9E7421]"
            >
              <span>Все новости</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {NEWS_ARTICLES.slice(0, 3).map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Фотогалерея университета */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 text-xs font-semibold tracking-wider text-[#9E7421] uppercase">
              Жизнь кампуса
            </div>
            <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
              Университетская среда и аудитории
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Иллюстративные изображения академической тематики. В рабочей версии заменяются на официальные фотографии корпусов и мероприятий НИУ КЭУ им. М. Рыскулбекова.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <div key={item.src} className="group">
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  caption={item.caption}
                  aspectClassName="aspect-[4/3]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Контактная информация */}
      <section className="border-t border-slate-200 bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-2 text-xs font-semibold tracking-wider text-[#DFB961] uppercase">
                Связь с университетом
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-semibold text-white">
                Контактная информация и приёмная комиссия
              </h2>
              <div className="mt-6 space-y-3 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB961]" aria-hidden="true" />
                  <span>{UNIVERSITY_CONTACTS.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB961]" aria-hidden="true" />
                  <span>{UNIVERSITY_CONTACTS.phoneAdmissions}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB961]" aria-hidden="true" />
                  <span>{UNIVERSITY_CONTACTS.email}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
              <Link
                to="/contacts"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C89B3C] px-6 py-3 text-sm font-semibold text-[#061326] transition-colors hover:bg-[#DFB961]"
              >
                Написать обращение
              </Link>
              <Link
                to="/admissions"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Раздел абитуриентам
              </Link>
            </div>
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
