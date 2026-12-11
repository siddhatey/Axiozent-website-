import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { Reveal, AmbientCyanBackdrop } from '../components/MotionPrimitives';
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  InsightCategory,
} from '../data/insightsData';

export function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState<InsightCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredArticles = INSIGHT_ARTICLES.filter((article) => article.featured);

  const filteredArticles = INSIGHT_ARTICLES.filter((article) => {
    const matchesCategory =
      activeCategory === 'All' || article.category === activeCategory;
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !normalizedQuery ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="bg-white dark:bg-[#101E35] transition-colors">
      {/* Centered Editorial Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F8FC] to-[#EAF4FA]/70 dark:from-[#101E35] dark:via-[#101E35] dark:to-[#172B49] pt-16 pb-14 lg:pt-24 lg:pb-16">
        <AmbientCyanBackdrop variant="hero" />
        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
            AXIOZENT Publication
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-semibold tracking-tight text-[#101E35] dark:text-white">
            Ideas, Insights &amp; Perspectives
          </h1>
          <p className="mt-5 text-lg sm:text-[19px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9] max-w-2xl mx-auto">
            Explore useful ideas, information and perspectives on creativity, artificial
            intelligence, digital development and emerging technology.
          </p>

          <div className="mt-8 max-w-md mx-auto">
            <label htmlFor="insights-search" className="sr-only">
              Search articles
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#4D627B] dark:text-[#A9C4D9] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="insights-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics or articles..."
                className="w-full pl-11 pr-4 py-3 text-sm ax-glass-panel rounded-xl text-[#101E35] dark:text-white placeholder:text-[#4D627B] dark:placeholder:text-[#A9C4D9] focus:outline-none focus:ring-2 focus:ring-[#00C8F0] transition-colors"
              />
            </div>
          </div>

          <div
            className="mt-8 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Article categories"
          >
            {INSIGHT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35]'
                    : 'bg-white/85 dark:bg-[#172B49] text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white border border-[#24517D]/10 dark:border-[#70E5FA]/15'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Perspectives */}
      {activeCategory === 'All' && searchQuery.trim() === '' && (
        <section className="py-16 lg:py-20 bg-[#F5F8FC] dark:bg-[#172B49] transition-colors">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <h2 className="font-display text-2xl font-semibold text-[#101E35] dark:text-white mb-8">
              Featured Perspectives
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {featuredArticles.map((article, idx) => (
                <Reveal key={article.slug} delay={idx * 0.05}>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="group h-full flex flex-col bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15 rounded-3xl overflow-hidden shadow-[0_14px_38px_-20px_rgba(16,30,53,0.1)]"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAF4FA] dark:bg-[#172B49]">
                      <SafeImage
                        src={article.coverImage}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        aspectClassName="aspect-[16/9]"
                        fallbackTitle={article.category}
                      />
                    </div>
                    <div className="p-8 sm:p-10 flex flex-col flex-1 justify-between">
                      <div>
                        <p className="text-xs text-[#4D627B] dark:text-[#A9C4D9]">
                          <span className="font-semibold text-[#008FB8] dark:text-[#00C8F0]">
                            {article.category}
                          </span>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span>{article.readingTime}</span>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span>{article.publishedDate}</span>
                        </p>
                        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#101E35] dark:text-white group-hover:text-[#008FB8] dark:group-hover:text-[#00C8F0] transition-colors">
                          {article.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="mt-6 inline-flex items-center gap-1 text-[15px] font-semibold text-[#008FB8] dark:text-[#00C8F0]">
                        <span>Read article</span>
                        <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Articles */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#101E35] transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101E35] dark:text-white">
              {activeCategory === 'All' ? 'Latest Articles' : activeCategory}
            </h2>
            <p className="text-sm text-[#4D627B] dark:text-[#A9C4D9] tabular-nums">
              {filteredArticles.length}{' '}
              {filteredArticles.length === 1 ? 'article' : 'articles'}
            </p>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="p-12 rounded-3xl ax-glass-panel text-center">
              <p className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                No matching articles found.
              </p>
              <p className="mt-2 text-sm text-[#4D627B] dark:text-[#A9C4D9]">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-6 px-6 py-2.5 text-sm font-semibold ax-btn-primary rounded-xl transition-all"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article, idx) => (
                <Reveal key={article.slug} delay={idx * 0.03}>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="group h-full flex flex-col justify-between p-8 rounded-3xl ax-glass-panel hover:border-[#00C8F0]/45 transition-all hover:-translate-y-0.5"
                  >
                    <div>
                      <p className="text-xs text-[#4D627B] dark:text-[#A9C4D9]">
                        <span className="font-semibold text-[#008FB8] dark:text-[#00C8F0]">
                          {article.category}
                        </span>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span>{article.readingTime}</span>
                      </p>
                      <h3 className="mt-3 font-display text-xl font-semibold text-[#101E35] dark:text-white group-hover:text-[#008FB8] dark:group-hover:text-[#00C8F0] transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-7 pt-4 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15 flex items-center justify-between text-sm">
                      <span className="text-xs text-[#4D627B] dark:text-[#A9C4D9]">
                        {article.publishedDate}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#008FB8] dark:text-[#00C8F0]">
                        <span>Read</span>
                        <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProjectCtaSection />
    </div>
  );
}
