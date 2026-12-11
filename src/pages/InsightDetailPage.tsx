import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { INSIGHT_ARTICLES } from '../data/insightsData';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="bg-white dark:bg-[#101E35] py-28 px-5 text-center">
        <div className="max-w-xl mx-auto">
          <h1 className="font-display text-3xl font-semibold text-[#101E35] dark:text-white">
            Article Not Found
          </h1>
          <p className="mt-3 text-[#4D627B] dark:text-[#A9C4D9]">
            The insight you are looking for may have moved or is unavailable.
          </p>
          <Link
            to="/insights"
            className="mt-7 inline-flex items-center gap-1.5 px-6 py-2.5 text-sm font-semibold ax-btn-primary rounded-xl"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Insights</span>
          </Link>
        </div>
      </div>
    );
  }

  const relatedArticles = INSIGHT_ARTICLES.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 3);

  return (
    <div className="bg-white dark:bg-[#101E35] transition-colors">
      <article className="pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8">
          <Link
            to="/insights"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Insights</span>
          </Link>

          <header className="mt-8">
            <p className="text-sm text-[#4D627B] dark:text-[#A9C4D9]">
              <span className="font-semibold text-[#008FB8] dark:text-[#00C8F0]">
                {article.category}
              </span>
              <span className="mx-2.5" aria-hidden="true">
                ·
              </span>
              <span>{article.readingTime}</span>
              <span className="mx-2.5" aria-hidden="true">
                ·
              </span>
              <time>{article.publishedDate}</time>
            </p>
            <h1
              data-speakable="true"
              className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-[#101E35] dark:text-white"
            >
              {article.title}
            </h1>
            <p
              data-speakable="true"
              className="mt-5 text-lg sm:text-[20px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]"
            >
              {article.excerpt}
            </p>
          </header>

          {article.coverImage && (
            <div className="mt-10 ax-glass-panel rounded-3xl p-2">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#F5F8FC] dark:bg-[#172B49]">
                <SafeImage
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover"
                  aspectClassName="aspect-[16/9]"
                  fallbackTitle={article.title}
                />
              </div>
            </div>
          )}

          <div className="mt-12 space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl sm:text-[28px] font-semibold text-[#101E35] dark:text-white">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base sm:text-[17px] leading-[1.75] text-[#101E35]/90 dark:text-[#EAF4FA]/90"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <aside className="mt-14 p-8 sm:p-10 rounded-3xl ax-glass-panel">
            <h2 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
              Key Takeaways
            </h2>
            <ul className="mt-5 space-y-3">
              {article.keyTakeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="flex items-start gap-2.5 text-[15px] text-[#101E35] dark:text-[#EAF4FA]"
                >
                  <Check
                    className="w-4 h-4 text-[#00C8F0] mt-1 shrink-0"
                    strokeWidth={2.2}
                  />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </article>

      <section className="py-20 lg:py-24 bg-[#F5F8FC] dark:bg-[#172B49] transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101E35] dark:text-white mb-8">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                to={`/insights/${related.slug}`}
                className="group flex flex-col justify-between p-8 rounded-3xl bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15 hover:border-[#00C8F0]/45 transition-colors"
              >
                <div>
                  <p className="text-xs text-[#4D627B] dark:text-[#A9C4D9]">
                    <span className="font-semibold text-[#008FB8] dark:text-[#00C8F0]">
                      {related.category}
                    </span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{related.readingTime}</span>
                  </p>
                  <h3 className="mt-2.5 font-display text-lg font-semibold text-[#101E35] dark:text-white group-hover:text-[#008FB8] dark:group-hover:text-[#00C8F0] transition-colors">
                    {related.title}
                  </h3>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#008FB8] dark:text-[#00C8F0]">
                  <span>Read article</span>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProjectCtaSection />
    </div>
  );
}
