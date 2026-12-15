import React from 'react';
import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import { UNIVERSITY_CONTACTS } from '../data/universityData';
import { ContactForm } from '../components/ContactForm';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';

export const ContactsPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Контакты"
        description="Адрес, телефоны, электронная почта, схема расположения и форма обратной связи НИУ КЭУ им. М. Рыскулбекова."
      />

      <PageHeader
        sectionLabel="Связь с университетом"
        title="Контакты"
        description="Контактная информация, график приёма, схема расположения кампуса и электронная форма обратной связи."
        breadcrumbs={[{ label: 'Контакты' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-start gap-3 rounded-lg border border-[#C89B3C]/40 bg-[#F8F1E1]/60 p-4 text-sm text-[#0B1F3A]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7421]" aria-hidden="true" />
            <div>
              <span className="font-semibold">Примечание о контактных данных:</span> точный почтовый адрес корпусов, городские номера телефонов и официальные адреса электронной почты обозначены пометкой «Требует уточнения» во избежание указания непроверенных реквизитов.
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Контактные данные и карта */}
            <div className="space-y-8 lg:col-span-5">
              <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-7">
                <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
                  Контактные сведения
                </h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7421]" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0B1F3A]">Адрес университета</dt>
                      <dd className="mt-1 text-slate-600">{UNIVERSITY_CONTACTS.address}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7421]" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0B1F3A]">Номера телефонов</dt>
                      <dd className="mt-1 text-slate-600">{UNIVERSITY_CONTACTS.phoneMain}</dd>
                      <dd className="mt-1 text-slate-600">{UNIVERSITY_CONTACTS.phoneAdmissions}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7421]" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0B1F3A]">Электронная почта</dt>
                      <dd className="mt-1 text-slate-600">{UNIVERSITY_CONTACTS.email}</dd>
                      <dd className="mt-1 text-slate-600">{UNIVERSITY_CONTACTS.emailAdmissions}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7421]" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0B1F3A]">Режим работы</dt>
                      <dd className="mt-1 text-slate-600">{UNIVERSITY_CONTACTS.workingHours}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Схема расположения кампуса (устойчивый SVG-блок вместо внешнего iframe) */}
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-6 py-4">
                  <h2 className="font-[var(--font-display)] text-lg font-semibold text-[#0B1F3A]">
                    Карта расположения университета
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Схематичный макет расположения в г. Бишкек (координаты и ориентиры — [Требует уточнения])
                  </p>
                </div>

                <div className="relative bg-[#F8F9FB] p-4">
                  <svg
                    viewBox="0 0 480 260"
                    className="h-auto w-full rounded border border-slate-200 bg-white"
                    role="img"
                    aria-label="Схема расположения кампуса НИУ КЭУ им. М. Рыскулбекова"
                  >
                    <rect width="480" height="260" fill="#F8FAFC" />
                    {/* Сетка кварталов */}
                    <path
                      d="M0 65 H480 M0 135 H480 M0 205 H480 M95 0 V260 M230 0 V260 M365 0 V260"
                      stroke="#E2E8F0"
                      strokeWidth="8"
                    />
                    <path
                      d="M0 135 H480 M230 0 V260"
                      stroke="#CBD5E1"
                      strokeWidth="12"
                    />
                    {/* Парковая зона */}
                    <rect x="245" y="148" width="108" height="46" rx="4" fill="#ECFDF5" stroke="#A7F3D0" />
                    {/* Главный корпус */}
                    <rect x="148" y="80" width="68" height="42" rx="4" fill="#0B1F3A" />
                    <rect x="118" y="88" width="24" height="34" rx="3" fill="#1D3F6E" />
                    {/* Маркер */}
                    <circle cx="182" cy="70" r="10" fill="#C89B3C" />
                    <circle cx="182" cy="70" r="4" fill="#061326" />
                    <text x="198" y="74" fontSize="11" fontWeight="600" fill="#0B1F3A">
                      НИУ КЭУ им. М. Рыскулбекова
                    </text>
                    <text x="198" y="88" fontSize="9" fill="#64748B">
                      г. Бишкек · [Адрес уточняется]
                    </text>
                    <text x="255" y="175" fontSize="9" fill="#047857">
                      Сквер / ориентир
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Форма обратной связи */}
            <div className="lg:col-span-7">
              <ContactForm
                mode="contact"
                title="Обратная связь"
                subtitle="Заполните все обязательные поля формы. После проверки корректности данных система сохранит обращение в демонстрационном режиме."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
