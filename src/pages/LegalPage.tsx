import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="bg-white dark:bg-[#101E35] py-14 lg:py-20 transition-colors">
      <div className="max-w-[820px] mx-auto px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
          Legal Information
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101E35] dark:text-white">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
        <p className="mt-3 text-sm text-[#4D627B] dark:text-[#A9C4D9]">
          Applies to {SITE_CONFIG.brandName} ({SITE_CONFIG.domain})
        </p>

        <div className="mt-10 space-y-8 text-[15px] sm:text-base leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
          {isPrivacy ? (
            <>
              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                  1. Information You Share With Us
                </h2>
                <p>
                  When you submit a project enquiry or contact {SITE_CONFIG.brandName} by email or
                  messaging, we collect only the details you choose to provide — such as your
                  name, email address, company name, service interest, and project notes.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                  2. How We Use Enquiry Information
                </h2>
                <p>
                  We use the information you provide solely to respond to your enquiry, discuss
                  potential collaboration across our divisions, and prepare project proposals
                  tailored to your requirements. We do not sell or rent contact details to third
                  parties.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                  3. Questions or Deletion Requests
                </h2>
                <p>
                  If you would like to review, update, or request deletion of information shared
                  with us, please contact{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium text-[#101E35] dark:text-white underline underline-offset-4 hover:text-[#008FB8] dark:hover:text-[#00C8F0]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                  1. Website Purpose
                </h2>
                <p>
                  This website provides general information about {SITE_CONFIG.brandName} and its
                  three divisions: AI Production Studio, Digital Solutions, and AI &amp; Automation.
                  Content published here does not constitute a binding service agreement.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                  2. Custom Project Proposals
                </h2>
                <p>
                  All creative production, digital development, and automation engagements are
                  scoped individually and governed by mutually agreed project proposals, timelines,
                  and deliverables established directly with each client.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                  3. Intellectual Property &amp; Contact
                </h2>
                <p>
                  All branding, visual layouts, and written materials on {SITE_CONFIG.domain}{' '}
                  belong to {SITE_CONFIG.brandName} unless otherwise noted. For any questions
                  regarding these terms, please{' '}
                  <Link
                    to="/contact"
                    className="font-medium text-[#101E35] dark:text-white underline underline-offset-4 hover:text-[#008FB8] dark:hover:text-[#00C8F0]"
                  >
                    contact us
                  </Link>
                  .
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
