import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { Reveal, AmbientCyanBackdrop } from '../components/MotionPrimitives';
import { BRAND_IMAGES } from '../data/siteConfig';
import { DIVISION_OVERVIEW_CATEGORIES } from '../data/servicesData';

const DIVISIONS = [
  {
    id: 'ai-production' as const,
    kicker: 'We create',
    title: 'AI Production Studio',
    description:
      'AI-powered photography, video, visual content and creative production.',
    categories: DIVISION_OVERVIEW_CATEGORIES['ai-production'],
    image: BRAND_IMAGES.aiProductionProduct,
    imageAlt: 'Minimalist 3D studio render of frosted skincare serum, Midnight Blue jar, and lens',
    ctaLabel: 'Explore AI Production Studio',
    path: '/ai-production',
  },
  {
    id: 'digital-solutions' as const,
    kicker: 'We build',
    title: 'Digital Solutions',
    description:
      'Building websites, applications and digital products for modern businesses.',
    categories: DIVISION_OVERVIEW_CATEGORIES['digital-solutions'],
    image: BRAND_IMAGES.digitalSolutionsDesk,
    imageAlt: 'Minimalist 3D render of translucent interface panes and Midnight Blue display frame',
    ctaLabel: 'Explore Digital Solutions',
    path: '/digital-solutions',
  },
  {
    id: 'ai-automation' as const,
    kicker: 'We automate',
    title: 'AI & Automation',
    description:
      'Intelligent assistants, automated workflows and AI-powered business operations.',
    categories: DIVISION_OVERVIEW_CATEGORIES['ai-automation'],
    image: BRAND_IMAGES.aiAutomationWorkspace,
    imageAlt: 'Minimalist 3D render of Midnight Blue nodes connected by luminous Electric Cyan ribbons',
    ctaLabel: 'Explore AI & Automation',
    path: '/ai-automation',
  },
] as const;

const QUALITIES = [
  {
    title: 'Creative-first thinking',
    description:
      'Every project begins with clarity of taste, storytelling, and human perspective before selecting the tools to deliver it.',
  },
  {
    title: 'Modern technology',
    description:
      'We apply current web engineering, creative production, and practical automation thoughtfully where they add real value.',
  },
  {
    title: 'Customised solutions',
    description:
      'No rigid templates or fixed packages. Every piece of work is scoped around your actual objectives, audience, and pace.',
  },
  {
    title: 'Quality-focused execution',
    description:
      'From visual lighting and typography to clean code and reliable workflows, details are checked carefully before delivery.',
  },
  {
    title: 'Practical problem-solving',
    description:
      'We focus on solving real business bottlenecks clearly, avoiding unnecessary complexity or technical jargon.',
  },
  {
    title: 'Flexible collaboration',
    description:
      'Whether you need a single creative campaign, a complete website, or an integrated workflow, we adapt smoothly to your team.',
  },
] as const;

const APPROACH_STAGES = [
  {
    title: 'Discover',
    description: 'Understand the idea, requirements and objectives.',
  },
  {
    title: 'Plan',
    description: 'Identify the right approach and creative direction.',
  },
  {
    title: 'Create',
    description: 'Develop the solution with attention to detail.',
  },
  {
    title: 'Deliver',
    description: 'Present the completed work and support the agreed requirements.',
  },
] as const;

export function HomePage() {
  return (
    <div className="bg-white dark:bg-[#101E35] transition-colors">
      {/* Apple-Inspired Atmospheric Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F8FC] to-[#EAF4FA]/70 dark:from-[#101E35] dark:via-[#101E35] dark:to-[#172B49] pt-16 pb-20 lg:pt-24 lg:pb-28">
        <AmbientCyanBackdrop variant="hero" />

        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#008FB8] dark:text-[#70E5FA]">
            AI Production Studio · Digital Solutions · AI &amp; Automation
          </p>

          <h1
            data-speakable="true"
            className="mt-4 font-display text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-tight leading-[1.05] text-[#101E35] dark:text-white max-w-4xl mx-auto"
          >
            Ideas Into Reality.{' '}
            <span className="ax-gradient-text">Powered by Creativity and Technology.</span>
          </h1>

          <p
            data-speakable="true"
            className="mt-6 text-lg sm:text-[20px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9] max-w-2xl mx-auto"
          >
            AXIOZENT brings together AI-powered creative production, digital development and
            intelligent automation to help individuals and businesses turn ideas into meaningful
            outcomes.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#divisions"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold ax-btn-primary rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00C8F0]"
            >
              <span>Explore Our Divisions</span>
              <ChevronRight className="w-4 h-4" />
            </a>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 text-[15px] font-semibold ax-btn-secondary rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00C8F0]"
            >
              <span>About AXIOZENT</span>
            </Link>
          </div>

          <div className="mt-14 lg:mt-16 ax-glass-panel rounded-3xl p-2 sm:p-3">
            <div className="rounded-2xl overflow-hidden bg-[#F5F8FC] dark:bg-[#172B49]">
              <div className="aspect-[16/9] w-full">
                <SafeImage
                  src={BRAND_IMAGES.heroStudio}
                  alt="AXIOZENT architectural glass and Midnight Blue 3D composition illuminated by Electric Cyan light"
                  className="w-full h-full object-cover"
                  aspectClassName="aspect-[16/9]"
                  fallbackTitle="AXIOZENT Studio"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="relative py-24 lg:py-32 bg-[#F5F8FC] dark:bg-[#172B49] transition-colors">
        <Reveal className="max-w-[960px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
            Who We Are
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
            Creativity Meets Technology.
          </h2>
          <p className="mt-6 text-lg sm:text-[21px] leading-relaxed text-[#101E35] dark:text-[#EAF4FA] max-w-3xl mx-auto">
            At AXIOZENT, we believe great ideas deserve the right combination of creativity and
            technology. We unite creative production, digital development and intelligent automation
            across three dedicated divisions.
          </p>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9] max-w-2xl mx-auto">
            Whether you engage a single division or combine all three, our focus stays on what we
            create and deliver for your goals.
          </p>
          <div className="mt-8">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA] transition-colors"
            >
              <span>Learn more about AXIOZENT</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* What We Do — Three Equal Showcase Divisions */}
      <section
        id="divisions"
        className="relative py-24 lg:py-32 bg-white dark:bg-[#101E35] transition-colors"
      >
        <AmbientCyanBackdrop variant="section" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Service Structure
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Three Divisions. Clear Deliverables.
            </h2>
            <p className="mt-4 text-base sm:text-[18px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
              Explore how AXIOZENT organises creative production, digital development, and
              automation across three equal divisions.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
            {DIVISIONS.map((division, idx) => (
              <Reveal key={division.id} delay={idx * 0.08}>
                <article className="group h-full flex flex-col justify-between ax-glass-panel rounded-3xl overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                  <div className="p-8 sm:p-9 pb-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#008FB8] dark:text-[#00C8F0]">
                      {division.kicker}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-semibold text-[#101E35] dark:text-white">
                      {division.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                      {division.description}
                    </p>

                    <p className="mt-5 pt-4 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15 text-[13px] leading-relaxed text-[#101E35] dark:text-[#EAF4FA]">
                      {division.categories.join(' · ')}
                    </p>

                    <div className="mt-6">
                      <Link
                        to={division.path}
                        className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA] transition-colors"
                      >
                        <span>{division.ctaLabel}</span>
                        <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-white dark:bg-[#101E35]">
                      <SafeImage
                        src={division.image}
                        alt={division.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        aspectClassName="aspect-[4/3]"
                        fallbackTitle={division.title}
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why AXIOZENT */}
      <section className="py-24 lg:py-32 bg-[#EAF4FA]/55 dark:bg-[#172B49] transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Why AXIOZENT
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              A Thoughtful Approach to Every Idea.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {QUALITIES.map((quality, idx) => (
              <Reveal key={quality.title} delay={idx * 0.04}>
                <div className="h-full bg-white dark:bg-[#101E35]/80 border border-[#24517D]/10 dark:border-[#70E5FA]/15 p-8 rounded-3xl shadow-[0_12px_32px_-18px_rgba(16,30,53,0.08)]">
                  <h3 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                    {quality.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                    {quality.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#101E35] transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Our Approach
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              From Idea to Execution.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_STAGES.map((stage, idx) => (
              <Reveal key={stage.title} delay={idx * 0.06}>
                <div className="h-full p-8 rounded-3xl bg-[#F5F8FC] dark:bg-[#172B49]/75 border border-[#24517D]/10 dark:border-[#70E5FA]/15 flex flex-col justify-between">
                  <div>
                    <div className="w-8 h-1 rounded-full bg-gradient-to-r from-[#00C8F0] to-[#39D9FF] mb-5" />
                    <h3 className="font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectCtaSection />
    </div>
  );
}
