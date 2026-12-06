import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ArticleItem } from '../types/content';
import { formatCategoryLabel, formatEditorialDate } from '../utils/formatting';
import { Metadata } from './Metadata';
import { EmptyState } from './StateViews';

interface ArticleListProps {
  articles: ArticleItem[];
  onResetFilters?: () => void;
}

export function ArticleList({ articles, onResetFilters }: ArticleListProps) {
  if (articles.length === 0) {
    return (
      <EmptyState
        title="No matching articles found"
        description="No essays match your current search query or category filter. Clear the filters to browse all publications."
        actionLabel={onResetFilters ? 'Reset filters' : undefined}
        onAction={onResetFilters}
      />
    );
  }

  return (
    <div className="border-t border-[#E2E0D8]">
      {articles.map((article) => (
        <article
          key={article.id}
          className="group border-b border-[#E2E0D8] transition-colors duration-200 hover:bg-[#FDFCF9]"
        >
          <Link
            to={`/insights/${article.slug}`}
            className="py-7 sm:py-9 px-1 sm:px-2 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF]"
          >
            {/* Number + Category */}
            <div className="lg:col-span-3 flex items-baseline gap-3">
              <span className="font-mono text-xs tabular-nums text-[#0047FF] font-medium">
                {article.number}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#6C727D]">
                {formatCategoryLabel(article.category)}
              </span>
            </div>

            {/* Title & Excerpt */}
            <div className="lg:col-span-6 space-y-2.5">
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-[1.2] text-[#0E1014] group-hover:text-[#0047FF] transition-colors [text-wrap:balance]">
                {article.title}
              </h3>
              <p className="text-sm text-[#4A4F57] leading-relaxed">{article.excerpt}</p>
            </div>

            {/* Metadata + Arrow */}
            <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-3">
              <Metadata
                items={[formatEditorialDate(article.publishedAt), article.readingTime]}
                mono
              />
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E1014] group-hover:text-[#0047FF] transition-colors">
                <span>Read article</span>
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
