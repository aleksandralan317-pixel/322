import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NewsArticle } from '../data/universityData';
import { SafeImage } from './SafeImage';

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-slate-300">
      <Link to={`/news/${article.id}`} className="block focus-visible:outline-2 focus-visible:outline-[#C89B3C]">
        <SafeImage
          src={article.image.src}
          alt={article.image.alt}
          aspectClassName="aspect-[4/3]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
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

        <h3 className="mb-3 font-[var(--font-display)] text-lg font-semibold leading-snug text-[#0B1F3A] group-hover:text-[#1D3F6E]">
          <Link to={`/news/${article.id}`}>{article.title}</Link>
        </h3>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>

        <div className="pt-3 border-t border-slate-100">
          <Link
            to={`/news/${article.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:text-[#9E7421]"
          >
            <span>Читать далее</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};
