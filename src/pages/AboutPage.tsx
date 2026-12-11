import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { Reveal, AmbientCyanBackdrop } from '../components/MotionPrimitives';
import { BRAND_IMAGES } from '../data/siteConfig';
import { ALL_FAQS, DIVISION_OVERVIEW_CATEGORIES } from '../data/servicesData';

const VALUES = [
  {
    title: 'Creativity',
    description:
      'Original visual thinking and thoughtful direction sit at the heart of every concept we shape.',
  },
  {
    title: 'Innovation',
    description:
      'We adopt emerging creative and technical capabilities purposefully, focusing on real utility rather than novelty.',
  },
  {
    title: 'Quality',
    description:
      'Careful attention to typography, visual lighting, performance, and reliability across every deliverable.',
  },
  {
    title: 'Simplicity',
    description:
      'Clear communication, understandable workflows, and uncluttered digital experiences that feel natural to use.',
  },
  {
    title: 'Reliability',
    description:
      'Honest timelines, consistent execution, and solutions built to serve everyday business needs dependably.',
  },
  {
    title: 'Adaptability',
    description:
      'Flexible collaboration shaped around each client’s specific goals, scale, and stage of growth.',
  },
] as const;

const DIVISIONS = [
  {
    kicker: 'We create',
    title: 'AI Production Studio',
    description:
      'AI-powered photography, video, visual content and creative production — spanning commercial photography, AI human models, advertising campaigns, commercial videos, personal photography, creative artwork, animation, music & audio, and image restoration.',
    categories: DIVISION_OVERVIEW_CATEGORIES['ai-production'],
    path: '/ai-production',
    cta: 'Explore AI Production Studio',
  },
  {
    kicker: 'We build',
    title: 'Digital Solutions',
    description:
      'Building websites, applications and digital products for modern businesses — including website development, e-commerce stores, web and mobile applications, dashboards, MVPs, and SEO, AEO & GEO optimisation.',
    categories: DIVISION_OVERVIEW_CATEGORIES['digital-solutions'],
    path: '/digital-solutions',
    cta: 'Explore Digital Solutions',
  },
  {
    kicker: 'We automate',
    title: 'AI & Automation',
    description:
      'Intelligent assistants, automated workflows and AI-powered business operations — covering custom AI agents, customer support and knowledge assistants, voice & screen assistance, Google Workspace, WhatsApp, CRM, and connected workflows.',
    categories: DIVISION_OVERVIEW_CATEGORIES['ai-automation'],
    path: '/ai-automation',
    cta: 'Explore AI & Automation',
  },
] as const;

export function AboutPage() {
  return (
    <div className="bg-white dark:bg-[#101E35] transition-colors">
      {/* Centered Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F8FC] to-[#EAF4FA]/70 dark:from-[#101E35] dark:via-[#101E35] dark:to-[#172B49] pt-16 pb-20 lg:pt-24 lg:pb-28">
        <AmbientCyanBackdrop variant="hero" />
        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
            About AXIOZENT
          </p>
          <h1
            data-speakable="true"
            className="mt-3 font-display text-4xl sm:text-6xl lg:text-[62px] font-semibold tracking-tight leading-[1.06] text-[#101E35] dark:text-white max-w-4xl mx-auto"
          >
            Driven by Creativity.{' '}
            <span className="ax-gradient-text">Guided by Innovation.</span>
          </h1>
          <p
            data-speakable="true"
            className="mt-6 text-lg sm:text-[20px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9] max-w-2xl mx-auto"
          >
            AXIOZENT is a creative production and digital technology company uniting artificial
            intelligence, design, web engineering, and workflow automation across three dedicated
            divisions.
          </p>

          <div className="mt-14 lg:mt-16 ax-glass-panel rounded-3xl p-2 sm:p-3">
            <div className="rounded-2xl overflow-hidden bg-[#F5F8FC] dark:bg-[#172B49]">
              <div className="aspect-[16/9] w-full">
                <SafeImage
                  src={BRAND_IMAGES.heroStudio}
                  alt="AXIOZENT creative technology glassmorphism 3D composition"
                  className="w-full h-full object-cover"
                  aspectClassName="aspect-[16/9]"
                  fallbackTitle="AXIOZENT"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 lg:py-32 bg-[#F5F8FC] dark:bg-[#172B49] transition-colors">
        <Reveal className="max-w-[920px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
            Our Story
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
            Why AXIOZENT Exists.
          </h2>
          <div className="mt-7 space-y-5 text-lg sm:text-[20px] leading-relaxed text-[#101E35] dark:text-[#EAF4FA]">
            <p>
              AXIOZENT was created around a simple belief: technology expands what people can
              imagine and achieve.
            </p>
            <p className="text-base sm:text-[18px] text-[#4D627B] dark:text-[#A9C4D9]">
              By combining AI-powered creative production, digital solutions and intelligent
              automation, we aim to help individuals and businesses turn their ideas into
              meaningful outcomes.
            </p>
            <p className="text-base sm:text-[18px] text-[#4D627B] dark:text-[#A9C4D9]">
              We focus on creativity, practical solutions and quality in everything we do — working
              directly with clients to deliver clear visual work, dependable digital platforms, and
              connected operational workflows without unnecessary complexity.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#101E35] transition-colors">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <Reveal delay={0.04}>
              <div className="h-full p-10 sm:p-12 rounded-3xl bg-gradient-to-br from-[#101E35] via-[#172B49] to-[#24517D] text-white border border-[#70E5FA]/20 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00C8F0]">
                  Our Mission
                </p>
                <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-white leading-snug">
                  To combine creativity and technology to deliver meaningful digital solutions and
                  creative work.
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full p-10 sm:p-12 rounded-3xl ax-glass-panel">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
                  Our Vision
                </p>
                <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#101E35] dark:text-white leading-snug">
                  To become a trusted creative and digital technology company known for quality,
                  innovation, reliability and thoughtful execution.
                </h2>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 lg:py-32 bg-[#EAF4FA]/55 dark:bg-[#172B49] transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Our Values
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Principles That Guide Our Work.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.04}>
                <div className="h-full bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15 p-8 rounded-3xl">
                  <h3 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Three Divisions */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#101E35] transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              One Brand · Three Equal Divisions
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              How Our Three Divisions Work Together.
            </h2>
            <p className="mt-4 text-base sm:text-[18px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
              Each AXIOZENT division stands on equal footing. Engage one division for a focused
              requirement or bring creative production, digital engineering, and automation together.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {DIVISIONS.map((division, idx) => (
              <Reveal key={division.title} delay={idx * 0.06}>
                <div className="h-full flex flex-col justify-between p-8 sm:p-10 rounded-3xl ax-glass-panel">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#008FB8] dark:text-[#00C8F0]">
                      {division.kicker}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                      {division.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                      {division.description}
                    </p>
                    <p className="mt-4 pt-4 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15 text-xs leading-relaxed text-[#101E35] dark:text-[#EAF4FA]">
                      {division.categories.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15">
                    <Link
                      to={division.path}
                      className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA] transition-colors"
                    >
                      <span>{division.cta}</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        items={ALL_FAQS}
        heading="Frequently Asked Questions"
        description="Honest, straightforward answers covering AXIOZENT's three divisions, project planning, timelines, and customised proposals."
        background="light"
      />

      <ProjectCtaSection />
    </div>
  );
}
