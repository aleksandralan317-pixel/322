import React, { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import { NEWS_ARTICLES, NewsCategory } from '../data/universityData';
import { NewsCard } from '../components/NewsCard';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';

const CATEGORIES: NewsCategory[] = ['Все', 'Новости', 'Мероприятия', 'Объявления', 'Конференции'];

export const NewsPage: React.FC = () => {
  const [category, setCategory] = useState<NewsCategory>('Все');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    return NEWS_ARTICLES.filter((article) => {
      const matchesCategory = category === 'Все' || article.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <>
      <SeoHead
        title="Новости и объявления"
        description="Новости университета, мероприятия, официальные объявления и научные конференции НИУ КЭУ им. М. Рыскулбекова."
      />

      <PageHeader
        sectionLabel="Пресс-центр"
        title="Новости и объявления"
        description="События университетской жизни, научные конференции, официальные объявления и анонсы мероприятий."
        breadcrumbs={[{ label: 'Новости и объявления' }]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-[#C89B3C]/40 bg-[#F8F1E1]/60 p-4 text-sm text-[#0B1F3A]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7421]" aria-hidden="true" />
            <div>
              <span className="font-semibold">Демонстрационный раздел:</span> представленные публикации являются примерами структуры новостной ленты. Реальные пресс-релизы, даты событий и фоторепортажи публикуются пресс-службой НИУ КЭУ им. М. Рыскулбекова.
            </div>
          </div>

          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div role="tablist" aria-label="Категории новостей" className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#0B1F3A] text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск по публикациям..."
                aria-label="Поиск по новостям"
                className="w-full rounded-md border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/50"
              />
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-slate-200 bg-[#F8F9FB] p-12 text-center">
              <p className="text-base font-semibold text-[#0B1F3A]">Публикации не найдены</p>
              <p className="mt-1 text-sm text-slate-600">
                Попробуйте выбрать другую категорию или изменить поисковый запрос.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
