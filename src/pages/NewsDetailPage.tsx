import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/universityData';
import { NewsCard } from '../components/NewsCard';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const NewsDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = NEWS_ARTICLES.find((item) => item.id === id);

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <SeoHead title="Публикация не найдена" description="Запрошенная новость не найдена." />
        <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A]">
          Публикация не найдена
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          Возможно, материал был перемещён или удалён. Вернитесь к списку новостей университета.
        </p>
        <div className="mt-6">
          <Link
            to="/news"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E53]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Ко всем новостям</span>
          </Link>
        </div>
      </section>
    );
  }

  const related = NEWS_ARTICLES.filter((item) => item.id !== article.id).slice(0, 2);

  return (
    <>
      <SeoHead title={article.title} description={article.excerpt} />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/news"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:text-[#9E7421]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Назад к новостям</span>
          </Link>

          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#9E7421]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.date}</span>
            {article.isDemo && (
              <>
                <span aria-hidden="true">·</span>
                <span>Демонстрационный пример</span>
              </>
            )}
          </div>

          <h1 className="font-[var(--font-display)] text-3xl font-semibold leading-tight text-[#0B1F3A] sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-slate-600">{article.excerpt}</p>

          <div className="mt-8">
            <SafeImage
              src={article.image.src}
              alt={article.image.alt}
              caption={article.image.caption}
              aspectClassName="aspect-[16/9]"
              priority
            />
          </div>

          {article.isDemo && (
            <div className="mt-8 flex items-start gap-3 rounded-lg border border-[#C89B3C]/40 bg-[#F8F1E1]/60 p-4 text-xs leading-relaxed text-[#0B1F3A]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7421]" aria-hidden="true" />
              <span>
                Обратите внимание: это демонстрационный пример публикации, созданный для показа структуры новостной страницы НИУ КЭУ им. М. Рыскулбекова.
              </span>
            </div>
          )}

          <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
            {article.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-[#F8F9FB] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 font-[var(--font-display)] text-2xl font-semibold text-[#0B1F3A]">
              Другие публикации раздела
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((item) => (
                <NewsCard key={item.id} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
