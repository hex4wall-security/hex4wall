import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { articleCategories, articles } from '../data/articles';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ArticleList } from '../components/ArticleList';
import { Metadata } from '../components/Metadata';
import { Newsletter } from '../components/Newsletter';
import { formatCategoryLabel, formatEditorialDate } from '../utils/formatting';

type SortMode = 'latest' | 'oldest' | 'shortest';

export function InsightsPage() {
  useDocumentMeta({
    title: 'Insights — Hexawall Security',
    description:
      'Technical articles and field notes on web development, API testing, quality assurance, and web application security.',
  });

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<SortMode>('latest');

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    articles.forEach((article) => article.tags.forEach((tag) => tagSet.add(tag)));
    return ['ALL', ...Array.from(tagSet).sort()];
  }, []);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matched = articles.filter((article) => {
      const categoryMatches =
        selectedCategory === 'ALL' || article.category === selectedCategory;
      const tagMatches = selectedTag === 'ALL' || article.tags.includes(selectedTag);
      const queryMatches =
        normalizedQuery === '' ||
        article.title.toLowerCase().includes(normalizedQuery) ||
        article.excerpt.toLowerCase().includes(normalizedQuery) ||
        article.tags.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
        article.category.toLowerCase().includes(normalizedQuery);

      return categoryMatches && tagMatches && queryMatches;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'latest') {
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      }
      if (sortBy === 'oldest') {
        return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      }
      return a.readingMinutes - b.readingMinutes;
    });
  }, [query, selectedCategory, selectedTag, sortBy]);

  const featured = useMemo(() => articles.find((a) => a.featured), []);

  const hasActiveFilters =
    query.trim() !== '' || selectedCategory !== 'ALL' || selectedTag !== 'ALL';

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('ALL');
    setSelectedTag('ALL');
    setSortBy('latest');
  };

  return (
    <div>
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pb-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Insights' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                Publication
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1014] [text-wrap:balance]">
                Technical notes on building, testing, and securing web software.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[#4A4F57] leading-relaxed">
                Practical engineering essays focused on API boundaries, input validation, QA
                discipline, and application security fundamentals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured lead story when no search/filter is active */}
      {featured && !hasActiveFilters && (
        <section className="border-b border-[#E2E0D8] bg-[#FDFCF9]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                Featured Essay
              </p>
              <Metadata
                items={[
                  formatCategoryLabel(featured.category),
                  formatEditorialDate(featured.publishedAt),
                  featured.readingTime,
                ]}
                mono
              />
            </div>
            <div className="lg:col-span-8 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#0E1014] [text-wrap:balance]">
                <Link to={`/insights/${featured.slug}`} className="hover:text-[#0047FF]">
                  {featured.title}
                </Link>
              </h2>
              <p className="text-base text-[#4A4F57] leading-relaxed max-w-2xl">
                {featured.excerpt}
              </p>
              <Link
                to={`/insights/${featured.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E1014] hover:text-[#0047FF]"
              >
                <span>Read featured essay</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Search, category, tag & sort controls */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Search input */}
            <div className="lg:col-span-5 relative">
              <label htmlFor="insights-search" className="sr-only">
                Search articles
              </label>
              <Search
                size={16}
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6C727D]"
              />
              <input
                id="insights-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, topic, or tag..."
                className="w-full min-h-[44px] pl-10 pr-10 py-2.5 text-sm bg-[#FDFCF9] text-[#0E1014] placeholder:text-[#888E99] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6C727D] hover:text-[#0E1014] p-1 cursor-pointer"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Tag filter */}
            <div className="lg:col-span-4 flex items-center gap-3">
              <label htmlFor="insights-tag" className="font-mono text-xs text-[#6C727D] shrink-0">
                Tag
              </label>
              <select
                id="insights-tag"
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FDFCF9] text-[#0E1014] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF]"
              >
                {allTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag === 'ALL' ? 'All tags' : tag}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort selector */}
            <div className="lg:col-span-3 flex items-center gap-3">
              <label htmlFor="insights-sort" className="font-mono text-xs text-[#6C727D] shrink-0">
                Sort
              </label>
              <select
                id="insights-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FDFCF9] text-[#0E1014] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF]"
              >
                <option value="latest">Latest first</option>
                <option value="oldest">Oldest first</option>
                <option value="shortest">Shortest read</option>
              </select>
            </div>
          </div>

          {/* Category segmented filter */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter articles by category"
              className="inline-flex flex-wrap items-center gap-1 border border-[#E2E0D8] bg-[#FDFCF9] p-1"
            >
              {articleCategories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-2 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                      isActive
                        ? 'bg-[#0E1014] text-[#F7F6F2]'
                        : 'text-[#4A4F57] hover:text-[#0E1014]'
                    }`}
                  >
                    {cat === 'ALL' ? 'All' : formatCategoryLabel(cat)}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-[#6C727D]">
              <span>
                {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[#0047FF] hover:underline cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <ArticleList articles={filteredArticles} onResetFilters={resetFilters} />
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
