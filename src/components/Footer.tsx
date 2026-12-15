import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { UniversityEmblem } from './UniversityEmblem';
import { UNIVERSITY_CONTACTS } from '../data/universityData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-[#061326] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <UniversityEmblem className="h-9 w-9 shrink-0" />
              <span className="font-[var(--font-display)] text-lg font-bold leading-snug">
                НИУ КЭУ им. М. Рыскулбекова
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Национальный исследовательский университет Кыргызской Республики «Кыргызский экономический университет имени М. Рыскулбекова».
            </p>
            <p className="text-xs leading-relaxed text-slate-500">
              Портал содержит демонстрационные шаблоны разделов там, где официальные реквизиты и статистика требуют подтверждения администрацией.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Университет</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-slate-400 transition-colors hover:text-[#DFB961]">
                  Об университете
                </Link>
              </li>
              <li>
                <Link to="/faculties" className="text-slate-400 transition-colors hover:text-[#DFB961]">
                  Факультеты
                </Link>
              </li>
              <li>
                <Link to="/departments" className="text-slate-400 transition-colors hover:text-[#DFB961]">
                  Кафедры
                </Link>
              </li>
              <li>
                <Link to="/research" className="text-slate-400 transition-colors hover:text-[#DFB961]">
                  Наука и исследования
                </Link>
              </li>
              <li>
                <Link to="/international" className="text-slate-400 transition-colors hover:text-[#DFB961]">
                  Международное сотрудничество
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Обучение и события</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/admissions" className="text-slate-400 transition-colors hover:text-[#DFB961]">
                  Абитуриентам
                </Link>
              </li>
              <li>
                <Link to="/students" className="text-slate-400 transition-colors hover:text-[#DFB961]">
                  Студентам
                </Link>
              </li>
              <li>
                <Link to="/faculty-staff" className="text-slate-400 transition-colors hover:text-[#DFB961]">
                  Преподавателям
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-slate-400 transition-colors hover:text-[#DFB961]">
                  Новости и объявления
                </Link>
              </li>
              <li>
                <Link to="/contacts" className="text-slate-400 transition-colors hover:text-[#DFB961]">
                  Контакты и обратная связь
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Контакты</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" aria-hidden="true" />
                <span>{UNIVERSITY_CONTACTS.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" aria-hidden="true" />
                <span>{UNIVERSITY_CONTACTS.phoneMain}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" aria-hidden="true" />
                <span>{UNIVERSITY_CONTACTS.email}</span>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-white/10">
              <div className="mb-2 text-xs font-medium text-slate-400">
                Официальные каналы (ссылки уточняются)
              </div>
              <div className="flex items-center gap-3">
                <Link
                  to="/contacts"
                  aria-label="Связаться через веб-форму"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-slate-300 transition-colors hover:border-[#C89B3C] hover:text-[#DFB961]"
                >
                  <Globe className="h-4 w-4" />
                </Link>
                <Link
                  to="/news"
                  aria-label="Пресс-центр и новости"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-slate-300 transition-colors hover:border-[#C89B3C] hover:text-[#DFB961]"
                >
                  <Share2 className="h-4 w-4" />
                </Link>
                <Link
                  to="/contacts"
                  aria-label="Электронная почта"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-slate-300 transition-colors hover:border-[#C89B3C] hover:text-[#DFB961]"
                >
                  <Mail className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} НИУ КЭУ им. М. Рыскулбекова. Все права защищены.</p>
          <p>Демонстрационная веб-платформа университета</p>
        </div>
      </div>
    </footer>
  );
};
