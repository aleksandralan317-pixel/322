import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

interface NavSubItem {
  label: string;
  to: string;
  description?: string;
}

interface NavGroup {
  id: string;
  label: string;
  to?: string;
  items?: NavSubItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'home',
    label: 'Главная',
    to: '/',
  },
  {
    id: 'university',
    label: 'Университет',
    items: [
      { label: 'Об университете', to: '/about', description: 'История, миссия, руководство и достижения' },
      { label: 'Факультеты', to: '/faculties', description: 'Учебные подразделения и направления' },
      { label: 'Кафедры', to: '/departments', description: 'Академические кафедры и дисциплины' },
    ],
  },
  {
    id: 'education',
    label: 'Обучение',
    items: [
      { label: 'Абитуриентам', to: '/admissions', description: 'Поступление, сроки и подача заявки' },
      { label: 'Студентам', to: '/students', description: 'Расписание, ресурсы и студенческая жизнь' },
      { label: 'Преподавателям', to: '/faculty-staff', description: 'Наука, методика и повышение квалификации' },
    ],
  },
  {
    id: 'science',
    label: 'Наука',
    items: [
      { label: 'Наука и исследования', to: '/research', description: 'Проекты, публикации и конференции' },
      { label: 'Международное сотрудничество', to: '/international', description: 'Партнёры, обмен и гранты' },
    ],
  },
  {
    id: 'news',
    label: 'Новости',
    to: '/news',
  },
  {
    id: 'contacts',
    label: 'Контакты',
    to: '/contacts',
  },
];

interface NavigationProps {
  variant?: 'desktop' | 'mobile-trigger';
}

export const Navigation: React.FC<NavigationProps> = ({ variant = 'desktop' }) => {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isGroupActive = (group: NavGroup): boolean => {
    if (group.to) {
      return group.to === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(group.to);
    }
    return group.items ? group.items.some((item) => location.pathname.startsWith(item.to)) : false;
  };

  if (variant === 'mobile-trigger') {
    return (
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Закрыть меню навигации' : 'Открыть меню навигации'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B1F3A] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {mobileOpen && (
          <div className="fixed inset-x-0 top-[68px] bottom-0 z-50 overflow-y-auto border-t border-slate-200 bg-white px-5 py-6 shadow-xl">
            <nav aria-label="Мобильная навигация" className="mx-auto max-w-lg space-y-6">
              {NAV_GROUPS.map((group) => (
                <div key={group.id} className="border-b border-slate-100 pb-4 last:border-none">
                  {group.to ? (
                    <Link
                      to={group.to}
                      className={`flex min-h-[44px] items-center justify-between text-base font-semibold ${
                        isGroupActive(group) ? 'text-[#9E7421]' : 'text-[#0B1F3A]'
                      }`}
                    >
                      <span>{group.label}</span>
                    </Link>
                  ) : (
                    <div>
                      <div className="mb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        {group.label}
                      </div>
                      <ul className="space-y-1">
                        {group.items?.map((item) => {
                          const active = location.pathname.startsWith(item.to);
                          return (
                            <li key={item.to}>
                              <Link
                                to={item.to}
                                className={`flex min-h-[44px] flex-col justify-center rounded-md px-3 py-2 transition-colors ${
                                  active
                                    ? 'bg-[#0B1F3A]/5 text-[#0B1F3A] font-semibold'
                                    : 'text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                <span className="text-sm">{item.label}</span>
                                {item.description && (
                                  <span className="text-xs text-slate-500">{item.description}</span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-2">
                <Link
                  to="/admissions"
                  className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#132E53]"
                >
                  Поступить в университет
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    );
  }

  return (
    <nav
      ref={navRef}
      aria-label="Основная навигация"
      className="hidden lg:flex items-center gap-6"
    >
      {NAV_GROUPS.map((group) => {
        const active = isGroupActive(group);
        if (group.to) {
          return (
            <Link
              key={group.id}
              to={group.to}
              className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B3C] ${
                active
                  ? 'text-[#0B1F3A] font-semibold'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {group.label}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C89B3C]"
                />
              )}
            </Link>
          );
        }

        const isOpen = openDropdown === group.id;
        return (
          <div
            key={group.id}
            className="relative"
            onMouseEnter={() => setOpenDropdown(group.id)}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(isOpen ? null : group.id)}
              aria-expanded={isOpen}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B3C] ${
                active
                  ? 'text-[#0B1F3A] font-semibold'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              <span>{group.label}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  isOpen ? 'rotate-180 text-[#9E7421]' : ''
                }`}
                aria-hidden="true"
              />
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C89B3C]"
                />
              )}
            </button>

            {isOpen && (
              <div className="absolute left-0 top-full z-40 w-72 pt-2">
                <div className="rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
                  {group.items?.map((item) => {
                    const itemActive = location.pathname.startsWith(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block rounded-md px-3.5 py-2.5 transition-colors duration-150 ${
                          itemActive
                            ? 'bg-[#0B1F3A]/5 text-[#0B1F3A]'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-[#0B1F3A]'
                        }`}
                      >
                        <div className="text-sm font-semibold">{item.label}</div>
                        {item.description && (
                          <div className="mt-0.5 text-xs text-slate-500">{item.description}</div>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
};
