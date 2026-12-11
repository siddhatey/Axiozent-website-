import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Check } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ServiceVisualDiagram } from '../components/ServiceVisualDiagram';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { Reveal, AmbientCyanBackdrop } from '../components/MotionPrimitives';
import { BRAND_IMAGES } from '../data/siteConfig';
import {
  AI_AUTOMATION_SERVICES,
  AUTOMATION_USE_CASES,
  ALL_FAQS,
} from '../data/servicesData';

export function AiAutomationPage() {
  const [selectedUseCaseId, setSelectedUseCaseId] = useState<string>(
    AUTOMATION_USE_CASES[0].id
  );

  const selectedUseCase =
    AUTOMATION_USE_CASES.find((u) => u.id === selectedUseCaseId) ||
    AUTOMATION_USE_CASES[0];

  const automationFaqs = ALL_FAQS.filter(
    (faq) =>
      faq.category === 'ai-automation' ||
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
            AI &amp; Automation
          </p>
          <h1
            data-speakable="true"
            className="mt-3 font-display text-4xl sm:text-6xl lg:text-[62px] font-semibold tracking-tight leading-[1.06] text-[#101E35] dark:text-white max-w-4xl mx-auto"
          >
            Intelligent Assistants, Automated Workflows &amp;{' '}
            <span className="ax-gradient-text">Smarter Operations.</span>
          </h1>
          <p
            data-speakable="true"
            className="mt-6 text-lg sm:text-[20px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9] max-w-2xl mx-auto"
          >
            We build practical customer support assistants, knowledge tools, voice and screen
            guidance, and connected workflows across Google Workspace, WhatsApp, CRM, and daily
            business operations.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact?division=ai-automation"
              className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-semibold ax-btn-primary rounded-xl transition-all whitespace-nowrap shrink-0"
            >
              Discuss Your Workflow
            </Link>
            <a
              href="#services"
              className="inline-flex items-center gap-1.5 px-6 py-3.5 text-[15px] font-semibold ax-btn-secondary rounded-xl transition-all whitespace-nowrap shrink-0"
            >
              <span>Explore Categories</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-14 lg:mt-16 ax-glass-panel rounded-3xl p-2 sm:p-3">
            <div className="rounded-2xl overflow-hidden bg-[#F5F8FC] dark:bg-[#172B49]">
              <div className="aspect-[16/9] w-full">
                <SafeImage
                  src={BRAND_IMAGES.aiAutomationWorkspace}
                  alt="Minimalist 3D composition of connected Midnight Blue nodes and Electric Cyan workflow ribbons"
                  className="w-full h-full object-cover"
                  aspectClassName="aspect-[16/9]"
                  fallbackTitle="AI & Automation"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plain-Language Overview */}
      <section className="py-24 lg:py-32 bg-[#F5F8FC] dark:bg-[#172B49] transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Practical Automation Without the Jargon.
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal delay={0.04}>
              <div className="h-full bg-white dark:bg-[#101E35]/80 border border-[#24517D]/10 dark:border-[#70E5FA]/15 p-8 rounded-3xl">
                <h3 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                  Remove Manual Copying
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                  Stop moving the same enquiry details by hand between emails, messages,
                  spreadsheets, and folders.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full bg-white dark:bg-[#101E35]/80 border border-[#24517D]/10 dark:border-[#70E5FA]/15 p-8 rounded-3xl">
                <h3 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                  Respond Consistently
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                  Give customers helpful, accurate answers quickly while keeping your team in control
                  of key decisions.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="h-full bg-white dark:bg-[#101E35]/80 border border-[#24517D]/10 dark:border-[#70E5FA]/15 p-8 rounded-3xl">
                <h3 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                  Fit Your Existing Tools
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                  Connect the everyday workspace apps your staff already use, rather than forcing
                  complex new habits.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8 Automation Categories */}
      <section
        id="services"
        className="py-24 lg:py-32 bg-white dark:bg-[#101E35] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              What We Automate
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Assistants, Integrations &amp; Connected Operations.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-7">
            {AI_AUTOMATION_SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.04}>
                <article className="h-full flex flex-col justify-between p-8 sm:p-10 rounded-3xl ax-glass-panel transition-transform duration-300 hover:-translate-y-0.5">
                  <div>
                    <ServiceVisualDiagram type={service.visualType} />
                    <h3 className="mt-5 font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-2">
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

                  <div className="mt-8 pt-5 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15">
                    <Link
                      to={`/contact?division=ai-automation&service=${encodeURIComponent(
                        service.title
                      )}`}
                      className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA] transition-colors"
                    >
                      <span>Explore {service.title}</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Real-World Business Use Cases Explorer */}
      <section className="py-24 lg:py-32 bg-[#EAF4FA]/60 dark:bg-[#172B49] transition-colors">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Real-World Use Cases
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Examples of Repetitive Work We Simplify.
            </h2>
            <p className="mt-4 text-base sm:text-[18px] text-[#4D627B] dark:text-[#A9C4D9]">
              Select an everyday business area to see how manual steps become a connected
              workflow.
            </p>
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {AUTOMATION_USE_CASES.map((useCase) => (
              <button
                key={useCase.id}
                type="button"
                onClick={() => setSelectedUseCaseId(useCase.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedUseCase.id === useCase.id
                    ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35] shadow-sm'
                    : 'bg-white dark:bg-[#101E35]/70 text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white border border-[#24517D]/10 dark:border-[#70E5FA]/15'
                }`}
              >
                {useCase.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15 p-8 sm:p-10 rounded-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4D627B] dark:text-[#A9C4D9]">
                Common Repetitive Bottleneck
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                Manual Day-to-Day Effort
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                {selectedUseCase.repetitiveTask}
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#101E35] via-[#172B49] to-[#24517D] p-8 sm:p-10 rounded-3xl border border-[#70E5FA]/20 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#00C8F0]">
                Connected AXIOZENT Workflow
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                Simplified Automated Process
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#EAF4FA]">
                {selectedUseCase.automatedFlow}
              </p>
              <p className="mt-6 pt-4 border-t border-[#70E5FA]/20 text-xs font-medium text-[#A9C4D9]">
                Connected Tools: {selectedUseCase.toolsConnected}
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        items={automationFaqs}
        heading="AI & Automation Questions"
        description="Helpful answers on custom AI agents, workspace connections, WhatsApp, CRM, and practical workflow setup."
        background="white"
      />

      <ProjectCtaSection
        heading="Ready to Simplify Repetitive Workflows?"
        description="Tell us which daily tasks take up your team's time and we will design a practical, easy-to-manage automation plan."
        divisionParam="ai-automation"
      />
    </div>
  );
}
