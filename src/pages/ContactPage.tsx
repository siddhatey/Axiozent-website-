import { useState, useEffect, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, MessageCircle, ChevronRight, AlertCircle } from 'lucide-react';
import { AmbientCyanBackdrop } from '../components/MotionPrimitives';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  COMMERCIAL_CATEGORIES,
  PERSONAL_PHOTOGRAPHY_GROUPS,
  MUSIC_AUDIO_GROUPS,
  DIGITAL_SOLUTIONS_SERVICES,
  AI_AUTOMATION_SERVICES,
} from '../data/servicesData';

const SERVICE_GROUPS = [
  {
    divisionId: 'ai-production',
    divisionLabel: 'AI Production Studio',
    options: [
      'Commercial Photography & Product Visuals',
      ...COMMERCIAL_CATEGORIES.map((c) => c.title),
      'AI Human Models & Model Photography',
      'Advertising & Campaign Production',
      'Commercial AI Video Production',
      'Personal Photography & Portraits',
      ...PERSONAL_PHOTOGRAPHY_GROUPS.map((g) => g.title),
      'Creative Image & Art Production',
      'Animation & Motion Production',
      'Music, Audio & Voice Production',
      ...MUSIC_AUDIO_GROUPS.map((g) => g.title),
      'Image Enhancement & Restoration',
    ],
  },
  {
    divisionId: 'digital-solutions',
    divisionLabel: 'Digital Solutions',
    options: DIGITAL_SOLUTIONS_SERVICES.map((s) => s.title),
  },
  {
    divisionId: 'ai-automation',
    divisionLabel: 'AI & Automation',
    options: AI_AUTOMATION_SERVICES.map((s) => s.title),
  },
] as const;

const BUDGET_OPTIONS = [
  'Prefer to discuss after scoping',
  'Small / Focused Project',
  'Medium Business Project',
  'Comprehensive / Multi-Division Project',
] as const;

const CONTACT_METHODS = ['Email', 'WhatsApp', 'Video or Voice Call'] as const;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialDivision = searchParams.get('division') || '';
  const initialService = searchParams.get('service') || '';

  const getDefaultServiceValue = () => {
    if (initialService) return initialService;
    if (initialDivision === 'ai-production') return 'AI Production Studio — General Enquiry';
    if (initialDivision === 'digital-solutions') return 'Digital Solutions — General Enquiry';
    if (initialDivision === 'ai-automation') return 'AI & Automation — General Enquiry';
    return '';
  };

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [serviceRequired, setServiceRequired] = useState(getDefaultServiceValue);
  const [projectDescription, setProjectDescription] = useState('');
  const [approximateBudget, setApproximateBudget] = useState('');
  const [preferredContactMethod, setPreferredContactMethod] = useState<string>('Email');

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    fullName: string;
    email: string;
    serviceRequired: string;
    preferredContactMethod: string;
  } | null>(null);

  useEffect(() => {
    const updatedDefault = getDefaultServiceValue();
    if (updatedDefault) {
      setServiceRequired(updatedDefault);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialDivision, initialService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    if (!serviceRequired) {
      setErrorMessage('Please select the service or division you are interested in.');
      return;
    }

    if (projectDescription.trim().length < 15) {
      setErrorMessage(
        'Please share a brief description of your project or idea (at least 15 characters).'
      );
      return;
    }

    setSubmittedData({
      fullName: fullName.trim(),
      email: email.trim(),
      serviceRequired,
      preferredContactMethod,
    });
  };

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(
      `Project Enquiry: ${serviceRequired || 'AXIOZENT'} — ${fullName || 'New Enquiry'}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${fullName}`,
        `Email: ${email}`,
        companyName ? `Company: ${companyName}` : null,
        `Service Required: ${serviceRequired}`,
        approximateBudget ? `Budget Scope: ${approximateBudget}` : null,
        `Preferred Contact Method: ${preferredContactMethod}`,
        '',
        'Project Description:',
        projectDescription,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Hello AXIOZENT, I would like to discuss a project${
        serviceRequired ? ` regarding ${serviceRequired}` : ''
      }.${fullName ? ` My name is ${fullName}.` : ''}`
    );
    return `${SITE_CONFIG.whatsappBaseUrl}?text=${text}`;
  };

  return (
    <div className="bg-white dark:bg-[#101E35] transition-colors">
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F8FC] to-[#EAF4FA]/70 dark:from-[#101E35] dark:via-[#101E35] dark:to-[#172B49] pt-16 pb-16 lg:pt-24 lg:pb-20">
        <AmbientCyanBackdrop variant="hero" />
        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
            Contact AXIOZENT
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-semibold tracking-tight text-[#101E35] dark:text-white">
            Let&apos;s Start a Conversation.
          </h1>
          <p className="mt-5 text-lg sm:text-[19px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9] max-w-2xl mx-auto">
            Have an idea, a project or a business requirement? Tell us what you are looking to
            create. We&apos;d be happy to discuss it.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F5F8FC] dark:bg-[#172B49] transition-colors">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15 rounded-3xl p-8 sm:p-11 shadow-[0_18px_46px_-22px_rgba(16,30,53,0.12)]">
              {submittedData ? (
                <div className="py-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#EAF4FA] dark:bg-[#172B49] flex items-center justify-center text-[#00C8F0]">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-semibold text-[#101E35] dark:text-white">
                    Thank you, {submittedData.fullName}.
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                    Your project enquiry regarding{' '}
                    <span className="font-semibold text-[#101E35] dark:text-white">
                      {submittedData.serviceRequired}
                    </span>{' '}
                    has been prepared. We will respond via{' '}
                    <span className="font-semibold text-[#101E35] dark:text-white">
                      {submittedData.preferredContactMethod}
                    </span>{' '}
                    using{' '}
                    <span className="font-semibold text-[#101E35] dark:text-white">
                      {submittedData.email}
                    </span>
                    .
                  </p>

                  <div className="mt-8 p-6 rounded-2xl bg-[#F5F8FC] dark:bg-[#172B49] border border-[#24517D]/10 dark:border-[#70E5FA]/15 space-y-4">
                    <p className="text-sm font-medium text-[#101E35] dark:text-white">
                      Want to send a copy directly through your email or WhatsApp right away?
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={buildMailtoLink()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold ax-btn-primary rounded-xl transition-all"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open in Email App</span>
                      </a>
                      <a
                        href={buildWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold ax-btn-secondary rounded-xl transition-all"
                      >
                        <MessageCircle className="w-4 h-4 text-[#00C8F0]" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setFullName('');
                      setEmail('');
                      setCompanyName('');
                      setProjectDescription('');
                      setApproximateBudget('');
                    }}
                    className="mt-7 text-sm font-medium text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white underline underline-offset-4"
                  >
                    Start another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                      Project Enquiry
                    </h2>
                    <p className="mt-1 text-sm text-[#4D627B] dark:text-[#A9C4D9]">
                      Share a few details and we will arrange a tailored discussion.
                    </p>
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#EAF4FA] dark:bg-[#172B49] border border-[#00C8F0]/40 text-sm text-[#101E35] dark:text-white"
                    >
                      <AlertCircle className="w-4 h-4 text-[#00C8F0] mt-0.5 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#101E35] dark:text-[#EAF4FA] mb-1.5"
                      >
                        Full Name <span className="text-[#008FB8] dark:text-[#00C8F0]">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm bg-[#F5F8FC] dark:bg-[#172B49] border border-[#24517D]/12 dark:border-[#70E5FA]/15 rounded-xl text-[#101E35] dark:text-white placeholder:text-[#4D627B]/70 dark:placeholder:text-[#A9C4D9]/70 focus:outline-none focus:ring-2 focus:ring-[#00C8F0] focus:bg-white dark:focus:bg-[#101E35] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#101E35] dark:text-[#EAF4FA] mb-1.5"
                      >
                        Email Address <span className="text-[#008FB8] dark:text-[#00C8F0]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 text-sm bg-[#F5F8FC] dark:bg-[#172B49] border border-[#24517D]/12 dark:border-[#70E5FA]/15 rounded-xl text-[#101E35] dark:text-white placeholder:text-[#4D627B]/70 dark:placeholder:text-[#A9C4D9]/70 focus:outline-none focus:ring-2 focus:ring-[#00C8F0] focus:bg-white dark:focus:bg-[#101E35] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-sm font-medium text-[#101E35] dark:text-[#EAF4FA] mb-1.5"
                      >
                        Company Name{' '}
                        <span className="text-[#4D627B] dark:text-[#A9C4D9] font-normal">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Your organisation or brand"
                        className="w-full px-4 py-3 text-sm bg-[#F5F8FC] dark:bg-[#172B49] border border-[#24517D]/12 dark:border-[#70E5FA]/15 rounded-xl text-[#101E35] dark:text-white placeholder:text-[#4D627B]/70 dark:placeholder:text-[#A9C4D9]/70 focus:outline-none focus:ring-2 focus:ring-[#00C8F0] focus:bg-white dark:focus:bg-[#101E35] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="serviceRequired"
                        className="block text-sm font-medium text-[#101E35] dark:text-[#EAF4FA] mb-1.5"
                      >
                        Service Required <span className="text-[#008FB8] dark:text-[#00C8F0]">*</span>
                      </label>
                      <select
                        id="serviceRequired"
                        required
                        value={serviceRequired}
                        onChange={(e) => setServiceRequired(e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-[#F5F8FC] dark:bg-[#172B49] border border-[#24517D]/12 dark:border-[#70E5FA]/15 rounded-xl text-[#101E35] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00C8F0] focus:bg-white dark:focus:bg-[#101E35] transition-colors"
                      >
                        <option value="">Select a division or service</option>
                        <option value="Multiple Divisions / Combined Project">
                          Multiple Divisions / Combined Project
                        </option>
                        {SERVICE_GROUPS.map((group) => (
                          <optgroup key={group.divisionId} label={group.divisionLabel}>
                            <option value={`${group.divisionLabel} — General Enquiry`}>
                              {group.divisionLabel} (General Enquiry)
                            </option>
                            {group.options.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectDescription"
                      className="block text-sm font-medium text-[#101E35] dark:text-[#EAF4FA] mb-1.5"
                    >
                      Project Description <span className="text-[#008FB8] dark:text-[#00C8F0]">*</span>
                    </label>
                    <textarea
                      id="projectDescription"
                      required
                      rows={5}
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      placeholder="Tell us what you want to create, build, or automate, along with any helpful timeline notes..."
                      className="w-full px-4 py-3 text-sm bg-[#F5F8FC] dark:bg-[#172B49] border border-[#24517D]/12 dark:border-[#70E5FA]/15 rounded-xl text-[#101E35] dark:text-white placeholder:text-[#4D627B]/70 dark:placeholder:text-[#A9C4D9]/70 focus:outline-none focus:ring-2 focus:ring-[#00C8F0] focus:bg-white dark:focus:bg-[#101E35] transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="approximateBudget"
                        className="block text-sm font-medium text-[#101E35] dark:text-[#EAF4FA] mb-1.5"
                      >
                        Approximate Budget{' '}
                        <span className="text-[#4D627B] dark:text-[#A9C4D9] font-normal">
                          (optional)
                        </span>
                      </label>
                      <select
                        id="approximateBudget"
                        value={approximateBudget}
                        onChange={(e) => setApproximateBudget(e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-[#F5F8FC] dark:bg-[#172B49] border border-[#24517D]/12 dark:border-[#70E5FA]/15 rounded-xl text-[#101E35] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00C8F0] focus:bg-white dark:focus:bg-[#101E35] transition-colors"
                      >
                        <option value="">Select an option (optional)</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#101E35] dark:text-[#EAF4FA] mb-1.5">
                        Preferred Contact Method
                      </span>
                      <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F5F8FC] dark:bg-[#172B49] border border-[#24517D]/12 dark:border-[#70E5FA]/15 rounded-xl">
                        {CONTACT_METHODS.map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPreferredContactMethod(method)}
                            className={`px-2 py-2 text-xs font-medium rounded-lg transition-colors ${
                              preferredContactMethod === method
                                ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35]'
                                : 'text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-[15px] font-semibold ax-btn-primary rounded-xl transition-all"
                    >
                      Submit Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="ax-glass-panel rounded-3xl p-8 sm:p-9">
                <h2 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                  Direct Enquiry Options
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                  Prefer a direct message? Reach out by email or prepare a WhatsApp enquiry with
                  your topic pre-filled.
                </p>

                <div className="mt-6 space-y-3.5">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center justify-between p-4 rounded-2xl bg-[#F5F8FC] dark:bg-[#101E35]/80 hover:border-[#00C8F0]/50 border border-[#24517D]/10 dark:border-[#70E5FA]/15 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-[#00C8F0] shrink-0" />
                      <div>
                        <p className="text-xs font-medium text-[#4D627B] dark:text-[#A9C4D9]">
                          Email
                        </p>
                        <p className="text-sm font-semibold text-[#101E35] dark:text-white">
                          {SITE_CONFIG.email}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#4D627B] dark:text-[#A9C4D9]" />
                  </a>

                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-2xl bg-[#EAF4FA] dark:bg-[#101E35] hover:border-[#00C8F0] border border-[#00C8F0]/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle className="w-5 h-5 text-[#00C8F0] shrink-0" />
                      <div>
                        <p className="text-xs font-medium text-[#4D627B] dark:text-[#A9C4D9]">
                          WhatsApp Enquiry
                        </p>
                        <p className="text-sm font-semibold text-[#101E35] dark:text-white">
                          Start a WhatsApp Conversation
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#00C8F0]" />
                  </a>
                </div>

                <div className="mt-7 pt-6 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4D627B] dark:text-[#A9C4D9] mb-3">
                    Configured Social Channels
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SITE_CONFIG.socialLinks.map((social) => (
                      <a
                        key={social.key}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-4 py-2 text-xs font-medium text-[#101E35] dark:text-white bg-[#F5F8FC] dark:bg-[#101E35] hover:border-[#00C8F0] border border-[#24517D]/12 dark:border-[#70E5FA]/15 rounded-lg transition-colors"
                      >
                        <span>{social.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="ax-glass-panel rounded-3xl p-8 sm:p-9">
                <h3 className="font-display text-lg font-semibold text-[#101E35] dark:text-white">
                  Tailored Scope &amp; Proposals
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                  We do not publish fixed service packages or one-size-fits-all pricing. Every
                  project is discussed individually and proposed around your specific requirements,
                  creative direction, and delivery preferences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
