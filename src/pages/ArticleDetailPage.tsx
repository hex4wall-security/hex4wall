import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import { articles, getArticleBySlug } from '../data/articles';
import { getTeamMemberById } from '../data/team';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Metadata } from '../components/Metadata';
import { Button } from '../components/Button';
import { Newsletter } from '../components/Newsletter';
import { formatCategoryLabel, formatEditorialDate } from '../utils/formatting';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;
  const author = article ? getTeamMemberById(article.authorId) : undefined;
  const [readProgress, setReadProgress] = useState(0);
  const [copiedBlockIndex, setCopiedBlockIndex] = useState<number | null>(null);

  useDocumentMeta({
    title: article
      ? `${article.title} — Hexawall Insights`
      : 'Article Not Found — Hexawall Security',
    description: article ? article.excerpt : 'The requested article could not be found.',
    type: 'article',
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  const headings = useMemo(() => {
    if (!article) return [];
    return article.content.filter(
      (block): block is { type: 'heading'; id: string; text: string } => block.type === 'heading'
    );
  }, [article]);

  if (!article) {
    return (
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1014]">
          Article not found.
        </h1>
        <Button to="/insights">Browse all insights</Button>
      </section>
    );
  }

  const currentIdx = articles.findIndex((a) => a.slug === article.slug);
  const prevArticle = currentIdx > 0 ? articles[currentIdx - 1] : undefined;
  const nextArticle =
    currentIdx >= 0 && currentIdx < articles.length - 1 ? articles[currentIdx + 1] : undefined;
  const related = articles.filter((a) => article.relatedSlugs.includes(a.slug));

  const copyCode = async (code: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedBlockIndex(idx);
      window.setTimeout(() => setCopiedBlockIndex(null), 1800);
    } catch {
      // ignore clipboard denial
    }
  };

  return (
    <div>
      {/* Thin reading depth progress indicator */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-[2px] z-30 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#0047FF] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${readProgress / 100})` }}
        />
      </div>

      {/* Header */}
      <header className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-14 sm:pb-18">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Insights', to: '/insights' },
              { label: article.title },
            ]}
          />

          <div className="max-w-[820px] space-y-6">
            <Metadata
              items={[
                formatCategoryLabel(article.category),
                formatEditorialDate(article.publishedAt),
                article.readingTime,
              ]}
              mono
            />

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1014] [text-wrap:balance]">
              {article.title}
            </h1>

            <p className="text-lg sm:text-xl text-[#4A4F57] leading-relaxed">{article.excerpt}</p>

            <div className="pt-4 border-t border-[#E2E0D8] flex flex-wrap items-center justify-between gap-4">
              {author && (
                <div className="text-sm">
                  <span className="text-[#6C727D]">By </span>
                  <Link
                    to={`/team/${author.slug}`}
                    className="font-medium text-[#0E1014] hover:text-[#0047FF]"
                  >
                    {author.name}
                  </Link>
                  <span className="text-[#6C727D]"> · {author.role}</span>
                </div>
              )}
              <Metadata items={article.tags} />
            </div>
          </div>
        </div>
      </header>

      {/* Main editorial reading layout with TOC margin rail */}
      <article className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Margin TOC */}
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <div className="lg:sticky lg:top-24 space-y-6">
              {headings.length > 0 && (
                <div className="border-t border-[#E2E0D8] pt-4 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                    Contents
                  </p>
                  <nav aria-label="Table of contents">
                    <ul className="space-y-2.5 text-xs">
                      {headings.map((h) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                            className="text-[#4A4F57] hover:text-[#0047FF] leading-snug block transition-colors"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              )}

              {article.coverCaption && (
                <div className="border-t border-[#E2E0D8] pt-4 space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                    Note
                  </p>
                  <p className="text-xs text-[#4A4F57] leading-relaxed">{article.coverCaption}</p>
                </div>
              )}
            </div>
          </aside>

          {/* 700–760px reading column */}
          <div className="lg:col-span-8 order-1 lg:order-2 max-w-[740px] space-y-7">
            {article.content.map((block, idx) => {
              if (block.type === 'paragraph') {
                return (
                  <p key={idx} className="text-base sm:text-[17px] text-[#22262E] leading-[1.78]">
                    {block.text}
                  </p>
                );
              }

              if (block.type === 'heading') {
                return (
                  <h2
                    key={idx}
                    id={block.id}
                    className="scroll-mt-24 pt-6 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#0E1014]"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === 'subheading') {
                return (
                  <h3
                    key={idx}
                    className="pt-3 font-display text-xl font-semibold text-[#0E1014]"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === 'quote') {
                return (
                  <blockquote
                    key={idx}
                    className="my-8 py-6 border-y border-[#E2E0D8] space-y-2"
                  >
                    <p className="font-display text-xl sm:text-2xl font-medium leading-snug text-[#0E1014]">
                      &ldquo;{block.text}&rdquo;
                    </p>
                    {block.attribution && (
                      <footer className="font-mono text-xs text-[#6C727D]">
                        — {block.attribution}
                      </footer>
                    )}
                  </blockquote>
                );
              }

              if (block.type === 'code') {
                const isCopied = copiedBlockIndex === idx;
                return (
                  <div key={idx} className="my-6 border border-[#242933] bg-[#0D0F12] text-[#F7F6F2]">
                    <div className="px-4 py-2.5 border-b border-[#242933] flex items-center justify-between text-xs font-mono text-[#9CA3B0]">
                      <span>{block.filename ?? block.language}</span>
                      <button
                        type="button"
                        onClick={() => copyCode(block.code, idx)}
                        className="inline-flex items-center gap-1.5 text-xs hover:text-white cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check size={12} aria-hidden="true" className="text-[#60A5FA]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono">
                      <code>{block.code}</code>
                    </pre>
                  </div>
                );
              }

              if (block.type === 'list') {
                return (
                  <ul key={idx} className="space-y-3 py-2 border-y border-[#E2E0D8]/60">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-base text-[#22262E] leading-relaxed"
                      >
                        <span aria-hidden="true" className="font-mono text-xs text-[#0047FF] pt-1.5">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              if (block.type === 'callout') {
                return (
                  <div
                    key={idx}
                    className="my-6 p-6 border border-[#E2E0D8] bg-[#FDFCF9] space-y-2"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#0047FF]">
                      {block.title}
                    </p>
                    <p className="text-sm sm:text-base text-[#0E1014] leading-relaxed">
                      {block.text}
                    </p>
                  </div>
                );
              }

              return null;
            })}

            {/* Previous / Next Navigation */}
            <nav
              aria-label="Article navigation"
              className="mt-14 pt-8 border-t border-[#E2E0D8] grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <div>
                {prevArticle && (
                  <Link
                    to={`/insights/${prevArticle.slug}`}
                    className="group block space-y-1.5"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6C727D] group-hover:text-[#0047FF]">
                      <ArrowLeft size={13} aria-hidden="true" />
                      <span>Previous</span>
                    </span>
                    <p className="font-display text-base font-semibold text-[#0E1014] group-hover:text-[#0047FF]">
                      {prevArticle.title}
                    </p>
                  </Link>
                )}
              </div>

              <div className="sm:text-right">
                {nextArticle && (
                  <Link
                    to={`/insights/${nextArticle.slug}`}
                    className="group inline-block space-y-1.5"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6C727D] group-hover:text-[#0047FF]">
                      <span>Next</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                    <p className="font-display text-base font-semibold text-[#0E1014] group-hover:text-[#0047FF]">
                      {nextArticle.title}
                    </p>
                  </Link>
                )}
              </div>
            </nav>
          </div>
        </div>
      </article>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="border-b border-[#E2E0D8] bg-[#FDFCF9]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">
              Related Insights
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E2E0D8]">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/insights/${item.slug}`}
                  className="p-6 border-r border-b border-[#E2E0D8] bg-[#F7F6F2]/50 hover:bg-[#FDFCF9] transition-colors space-y-2"
                >
                  <Metadata
                    items={[formatCategoryLabel(item.category), item.readingTime]}
                    mono
                  />
                  <h3 className="font-display text-lg font-semibold text-[#0E1014] hover:text-[#0047FF]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </div>
  );
}
