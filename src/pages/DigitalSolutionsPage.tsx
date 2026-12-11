import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Check } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ServiceVisualDiagram } from '../components/ServiceVisualDiagram';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { Reveal, AmbientCyanBackdrop } from '../components/MotionPrimitives';
import { BRAND_IMAGES } from '../data/siteConfig';
import { DIGITAL_SOLUTIONS_SERVICES, ALL_FAQS } from '../data/servicesData';

const DIGITAL_FILTERS = [
  { id: 'all', label: 'All Categories' },
  { id: 'web-seo', label: 'Websites & SEO/AEO/GEO' },
  { id: 'ecommerce', label: 'E-commerce & Online Stores' },
  { id: 'apps', label: 'Apps, Dashboards & MVPs' },
] as const;

type DigitalFilter = (typeof DIGITAL_FILTERS)[number]['id'];

export function DigitalSolutionsPage() {
  const [filter, setFilter] = useState<DigitalFilter>('all');

  const filteredServices = DIGITAL_SOLUTIONS_SERVICES.filter((service) => {
    if (filter === 'all') return true;
    if (filter === 'web-seo') {
      return service.id === 'website-development' || service.id === 'seo-aeo-geo';
    }
    if (filter === 'ecommerce') {
      return service.id === 'ecommerce-online-stores';
    }
    return (
      service.id === 'web-application-development' ||
      service.id === 'mobile-application-development' ||
      service.id === 'dashboard-development' ||
      service.id === 'mvp-prototype-development'
    );
  });

  const digitalFaqs = ALL_FAQS.filter(
    (faq) =>
      faq.category === 'digital-solutions' ||
      faq.id === 'faq-12' ||
      faq.id === 'faq-13' ||
      faq.id === 'faq-14'
  );

  return (
    <div className="bg-white dark:bg-[#101E35] transition-colors">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F8FC] to-[#EAF4FA]/70 dark:from-[#101E35] dark:via-[#101E35] dark:to-[#172B49] pt-16 pb-20 lg:pt-24 lg:pb-28">
        <AmbientCyanBackdrop variant="hero" />
        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
            Digital Solutions
          </p>
          <h1
            data-speakable="true"
            className="mt-3 font-display text-4xl sm:text-6xl lg:text-[62px] font-semibold tracking-tight leading-[1.06] text-[#101E35] dark:text-white max-w-4xl mx-auto"
          >
            Websites, Applications &amp;{' '}
            <span className="ax-gradient-text">Digital Products Built for Modern Businesses.</span>
          </h1>
          <p
            data-speakable="true"
            className="mt-6 text-lg sm:text-[20px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9] max-w-2xl mx-auto"
          >
            From corporate websites and online stores to custom web applications, mobile apps,
            dashboards, MVPs, and search visibility.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold ax-btn-primary rounded-xl transition-all whitespace-nowrap shrink-0"
            >
              <span>Explore Categories</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-14 lg:mt-16 ax-glass-panel rounded-3xl p-2 sm:p-3">
            <div className="rounded-2xl overflow-hidden bg-[#F5F8FC] dark:bg-[#172B49]">
              <div className="aspect-[16/9] w-full">
                <SafeImage
                  src={BRAND_IMAGES.digitalSolutionsDesk}
                  alt="Digital Solutions 3D composition of layered frosted glass interface panes"
                  className="w-full h-full object-cover"
                  aspectClassName="aspect-[16/9]"
                  fallbackTitle="Digital Solutions"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-24 lg:py-32 bg-[#F5F8FC] dark:bg-[#172B49] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              What We Build
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Websites, Online Stores &amp; Custom Digital Products.
            </h2>
          </Reveal>

          <div className="mt-10 flex justify-center">
            <div
              role="group"
              aria-label="Filter digital services"
              className="inline-flex flex-wrap justify-center items-center gap-1 p-1.5 ax-glass-panel rounded-xl"
            >
              {DIGITAL_FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 ${
                    filter === item.id
                      ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35] shadow-sm'
                      : 'text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-7">
            {filteredServices.map((service, idx) => {
              const isEcommerce = service.id === 'ecommerce-online-stores';
              return (
                <Reveal
                  key={service.id}
                  delay={idx * 0.04}
                  className={isEcommerce && filter === 'all' ? 'lg:col-span-2' : ''}
                >
                  <article className="h-full flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15 shadow-[0_14px_38px_-20px_rgba(16,30,53,0.1)]">
                    <div
                      className={`grid grid-cols-1 gap-7 ${
                        isEcommerce && filter === 'all' ? 'lg:grid-cols-12 items-start' : ''
                      }`}
                    >
                      <div className={isEcommerce && filter === 'all' ? 'lg:col-span-5' : ''}>
                        <ServiceVisualDiagram type={service.visualType} />
                        <h3 className="mt-6 font-display text-2xl sm:text-[26px] font-semibold text-[#101E35] dark:text-white">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                          {service.description}
                        </p>
                      </div>

                      <div className={isEcommerce && filter === 'all' ? 'lg:col-span-7 lg:pt-2' : ''}>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#4D627B] dark:text-[#70E5FA] mb-3">
                          Deliverables
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-[#101E35] dark:text-[#EAF4FA]"
                            >
                              <Check
                                className="w-4 h-4 text-[#00C8F0] mt-0.5 shrink-0"
                                strokeWidth={2.2}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15">
                      <Link
                        to={`/contact?division=digital-solutions&service=${encodeURIComponent(
                          service.title
                        )}`}
                        className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA] transition-colors"
                      >
                        <span>Enquire about {service.title}</span>
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <FaqAccordion
        items={digitalFaqs}
        heading="Digital Solutions Questions"
        description="Answers on business websites, online stores, custom apps, dashboards, MVPs, and search visibility."
        background="white"
      />

      <ProjectCtaSection
        heading="Planning a Website, Online Store, or Custom Application?"
        description="Share what you are building and we will help shape the structure, design, and technical roadmap around your goals."
        divisionParam="digital-solutions"
      />
    </div>
  );
}
