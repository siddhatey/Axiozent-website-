import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '../data/siteConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#F5F8FC] dark:bg-[#172B49] text-[#101E35] dark:text-white border-t border-[#24517D]/12 dark:border-[#70E5FA]/15 transition-colors">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="pb-8 border-b border-[#24517D]/12 dark:border-[#70E5FA]/15 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-md">
            <BrandLogo />
            <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
              AXIOZENT brings together AI-powered creative production, digital solutions, and
              intelligent automation to transform ideas into meaningful outcomes.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/full-size-logo_92c33ad2.png"
              alt=""
              aria-hidden="true"
              className="w-6 h-6 object-contain opacity-95 dark:[filter:drop-shadow(0_0_1px_rgba(234,244,250,0.7))_drop-shadow(0_0_8px_rgba(0,200,240,0.3))]"
            />
            <p className="font-display text-sm font-medium text-[#101E35] dark:text-[#EAF4FA]">
              {SITE_CONFIG.tagline}
            </p>
          </div>
        </div>

        <div className="py-10 grid grid-cols-2 sm:grid-cols-4 gap-8 text-[13px]">
          <div>
            <h3 className="font-semibold text-[#101E35] dark:text-white mb-3">Divisions</h3>
            <ul className="space-y-2.5 text-[#4D627B] dark:text-[#A9C4D9]">
              <li>
                <Link
                  to="/ai-production"
                  className="hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                >
                  AI Production Studio
                </Link>
              </li>
              <li>
                <Link
                  to="/digital-solutions"
                  className="hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                >
                  Digital Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-automation"
                  className="hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                >
                  AI &amp; Automation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#101E35] dark:text-white mb-3">Company</h3>
            <ul className="space-y-2.5 text-[#4D627B] dark:text-[#A9C4D9]">
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/insights"
                  className="hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#101E35] dark:text-white mb-3">Connect</h3>
            <ul className="space-y-2.5 text-[#4D627B] dark:text-[#A9C4D9]">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              {SITE_CONFIG.socialLinks.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#101E35] dark:text-white mb-3">Legal</h3>
            <ul className="space-y-2.5 text-[#4D627B] dark:text-[#A9C4D9]">
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4D627B] dark:text-[#A9C4D9]">
          <p>
            Copyright © {currentYear} {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}). All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/privacy-policy"
              className="hover:text-[#101E35] dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-[#24517D]/25 dark:text-[#70E5FA]/25">
              |
            </span>
            <Link
              to="/terms-and-conditions"
              className="hover:text-[#101E35] dark:hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
