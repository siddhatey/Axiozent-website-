import {
  ALL_FAQS,
  AI_PRODUCTION_NAV_CATEGORIES,
  COMMERCIAL_CATEGORIES,
  DIGITAL_SOLUTIONS_SERVICES,
  AI_AUTOMATION_SERVICES,
  FaqItem,
} from './servicesData';
import { INSIGHT_ARTICLES, InsightArticle } from './insightsData';
import { SITE_CONFIG } from './siteConfig';

export interface RouteSeoMetadata {
  title: string;
  description: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  articleSection?: string;
  publishedTime?: string;
  keywords: string[];
  jsonLd: Record<string, unknown>;
}

const CANONICAL_SITE_URL = 'https://axiozent.com';
const ORG_ID = `${CANONICAL_SITE_URL}/#organization`;
const WEBSITE_ID = `${CANONICAL_SITE_URL}/#website`;

const MONTH_MAP: Record<string, string> = {
  January: '01',
  February: '02',
  March: '03',
  April: '04',
  May: '05',
  June: '06',
  July: '07',
  August: '08',
  September: '09',
  October: '10',
  November: '11',
  December: '12',
};

function toIsoDate(publishedDate: string): string {
  const parts = publishedDate.trim().split(/\s+/);
  if (parts.length === 2 && MONTH_MAP[parts[0]]) {
    return `${parts[1]}-${MONTH_MAP[parts[0]]}-01`;
  }
  return '2026-12-01';
}

function clampMetaText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 20 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function buildFaqEntity(faqs: FaqItem[], pageUrl: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function buildBreadcrumbs(
  origin: string,
  items: { name: string; path: string }[]
) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}

function buildSpeakableSpec() {
  return {
    '@type': 'SpeakableSpecification',
    cssSelector: ['[data-speakable="true"]', 'h1', 'main header p'],
  };
}

function resolveArticleSocialImage(article: InsightArticle): string {
  if (
    article.coverImage &&
    article.coverImage.startsWith('/src/assets/images/')
  ) {
    return article.coverImage;
  }
  return '/brand/axiozent-og.jpg';
}

export function getRouteSeoMetadata(
  pathname: string,
  origin: string = CANONICAL_SITE_URL
): RouteSeoMetadata {
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const currentUrl = `${origin}${normalizedPath}`;

  if (normalizedPath.startsWith('/insights/')) {
    const slug = normalizedPath.replace('/insights/', '');
    const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);

    if (article) {
      const titleSuffix = ' | AXIOZENT';
      const maxHeadline = 60 - titleSuffix.length;
      const pageTitle = `${clampMetaText(article.title, maxHeadline)}${titleSuffix}`;
      const description = clampMetaText(article.excerpt, 158);
      const imagePath = resolveArticleSocialImage(article);
      const isoDate = toIsoDate(article.publishedDate);

      return {
        title: pageTitle,
        description,
        ogType: 'article',
        ogImage: imagePath,
        ogImageAlt: article.title,
        articleSection: article.category,
        publishedTime: isoDate,
        keywords: [
          'AXIOZENT',
          article.category,
          'Creative Technology',
          'AI Production Studio',
          'Digital Solutions',
          'AI & Automation',
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              '@id': `${currentUrl}#article`,
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': currentUrl,
              },
              headline: article.title,
              description: article.excerpt,
              articleSection: article.category,
              datePublished: isoDate,
              dateModified: isoDate,
              inLanguage: 'en',
              image: `${origin}${imagePath}`,
              keywords: [article.category, 'AXIOZENT', ...article.keyTakeaways.slice(0, 2)],
              author: {
                '@type': 'Organization',
                '@id': ORG_ID,
                name: SITE_CONFIG.brandName,
              },
              publisher: {
                '@type': 'Organization',
                '@id': ORG_ID,
                name: SITE_CONFIG.brandName,
                logo: {
                  '@type': 'ImageObject',
                  url: `${origin}/assets/aistudio/full-size-logo_92c33ad2.png`,
                },
              },
              speakable: buildSpeakableSpec(),
            },
            buildBreadcrumbs(origin, [
              { name: 'Home', path: '/' },
              { name: 'Insights', path: '/insights' },
              { name: article.category, path: normalizedPath },
            ]),
          ],
        },
      };
    }
  }

  switch (normalizedPath) {
    case '/ai-production': {
      const faqs = ALL_FAQS.filter(
        (faq) =>
          faq.category === 'ai-production' ||
          faq.id === 'faq-12' ||
          faq.id === 'faq-13' ||
          faq.id === 'faq-14'
      );
      return {
        title: 'AI Production Studio — Visuals & Models | AXIOZENT',
        description:
          'Create commercial photography, AI human models, ad campaigns, videos, music, and photo restoration in HD, 2K, and 4K with AXIOZENT.',
        ogType: 'website',
        ogImage: '/src/assets/images/ai_production_cyan_1797006671735.jpg',
        ogImageAlt: 'AXIOZENT AI Production Studio commercial photography and AI visuals',
        keywords: [
          'AI Production Studio',
          'AI Commercial Photography',
          'AI Human Models',
          'AI Fashion Photography',
          'Commercial AI Video Production',
          'AXIOZENT',
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${currentUrl}#webpage`,
              url: currentUrl,
              name: 'AI Production Studio | AXIOZENT',
              isPartOf: { '@id': WEBSITE_ID },
              about: { '@id': `${currentUrl}#service` },
              speakable: buildSpeakableSpec(),
              inLanguage: 'en',
            },
            {
              '@type': 'Service',
              '@id': `${currentUrl}#service`,
              name: 'AXIOZENT AI Production Studio',
              serviceType: 'AI Creative Production, Commercial Photography & Video',
              provider: { '@id': ORG_ID },
              description:
                'AI-powered commercial photography, realistic AI human models, advertising campaigns, commercial videos, personal portraits, artwork, animation, music, and image restoration.',
              areaServed: 'Worldwide',
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'AI Production Studio Deliverables',
                itemListElement: [
                  ...AI_PRODUCTION_NAV_CATEGORIES.map((cat) => ({
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: cat.label,
                    },
                  })),
                  ...COMMERCIAL_CATEGORIES.map((sub) => ({
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: sub.title,
                      description: sub.summary,
                    },
                  })),
                ],
              },
            },
            buildBreadcrumbs(origin, [
              { name: 'Home', path: '/' },
              { name: 'AI Production Studio', path: '/ai-production' },
            ]),
            buildFaqEntity(faqs, currentUrl),
          ],
        },
      };
    }

    case '/digital-solutions': {
      const faqs = ALL_FAQS.filter(
        (faq) =>
          faq.category === 'digital-solutions' ||
          faq.id === 'faq-12' ||
          faq.id === 'faq-13' ||
          faq.id === 'faq-14'
      );
      return {
        title: 'Digital Solutions — Web, Apps & SEO/GEO | AXIOZENT',
        description:
          'Build custom websites, e-commerce stores, web and mobile apps, dashboards, MVPs, and SEO, AEO & GEO foundations with AXIOZENT.',
        ogType: 'website',
        ogImage: '/src/assets/images/digital_solutions_cyan_1797006670885.jpg',
        ogImageAlt: 'AXIOZENT Digital Solutions web applications and SEO/AEO/GEO architecture',
        keywords: [
          'Digital Solutions',
          'Website Development',
          'E-commerce Online Stores',
          'Web and Mobile Applications',
          'SEO AEO GEO Optimisation',
          'AXIOZENT',
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${currentUrl}#webpage`,
              url: currentUrl,
              name: 'Digital Solutions | AXIOZENT',
              isPartOf: { '@id': WEBSITE_ID },
              about: { '@id': `${currentUrl}#service` },
              speakable: buildSpeakableSpec(),
              inLanguage: 'en',
            },
            {
              '@type': 'Service',
              '@id': `${currentUrl}#service`,
              name: 'AXIOZENT Digital Solutions',
              serviceType: 'Websites, E-commerce, Custom Applications & Search Optimisation',
              provider: { '@id': ORG_ID },
              description:
                'Websites, e-commerce online stores, web applications, Android mobile apps, dashboards, MVPs, and technical SEO, AEO & GEO optimisation.',
              areaServed: 'Worldwide',
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Digital Solutions Services',
                itemListElement: DIGITAL_SOLUTIONS_SERVICES.map((svc) => ({
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: svc.title,
                    description: svc.description,
                  },
                })),
              },
            },
            buildBreadcrumbs(origin, [
              { name: 'Home', path: '/' },
              { name: 'Digital Solutions', path: '/digital-solutions' },
            ]),
            buildFaqEntity(faqs, currentUrl),
          ],
        },
      };
    }

    case '/ai-automation': {
      const faqs = ALL_FAQS.filter(
        (faq) =>
          faq.category === 'ai-automation' ||
          faq.id === 'faq-12' ||
          faq.id === 'faq-13' ||
          faq.id === 'faq-14'
      );
      return {
        title: 'AI & Automation — Agents & Workflows | AXIOZENT',
        description:
          'Deploy custom AI agents, support and knowledge assistants, and Google Workspace, WhatsApp & CRM automation with AXIOZENT.',
        ogType: 'website',
        ogImage: '/src/assets/images/ai_automation_cyan_1797006672866.jpg',
        ogImageAlt: 'AXIOZENT AI & Automation intelligent assistants and connected workflows',
        keywords: [
          'AI & Automation',
          'Custom AI Agents',
          'Customer Support AI Assistants',
          'Google Workspace Automation',
          'WhatsApp Business Automation',
          'CRM Lead Automation',
          'AXIOZENT',
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${currentUrl}#webpage`,
              url: currentUrl,
              name: 'AI & Automation | AXIOZENT',
              isPartOf: { '@id': WEBSITE_ID },
              about: { '@id': `${currentUrl}#service` },
              speakable: buildSpeakableSpec(),
              inLanguage: 'en',
            },
            {
              '@type': 'Service',
              '@id': `${currentUrl}#service`,
              name: 'AXIOZENT AI & Automation',
              serviceType: 'Custom AI Assistants & Connected Business Workflow Automation',
              provider: { '@id': ORG_ID },
              description:
                'Custom AI agents, customer support and knowledge assistants, live voice/screen guidance, and Google Workspace, WhatsApp Business, and CRM workflow automation.',
              areaServed: 'Worldwide',
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'AI & Automation Services',
                itemListElement: AI_AUTOMATION_SERVICES.map((svc) => ({
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: svc.title,
                    description: svc.description,
                  },
                })),
              },
            },
            buildBreadcrumbs(origin, [
              { name: 'Home', path: '/' },
              { name: 'AI & Automation', path: '/ai-automation' },
            ]),
            buildFaqEntity(faqs, currentUrl),
          ],
        },
      };
    }

    case '/about':
      return {
        title: 'About AXIOZENT — Creative Technology Company',
        description:
          'Learn how AXIOZENT unites AI Production Studio, Digital Solutions, and AI & Automation to deliver thoughtful digital and creative work.',
        ogType: 'website',
        ogImage: '/brand/axiozent-og.jpg',
        ogImageAlt: 'About AXIOZENT creative technology company',
        keywords: ['About AXIOZENT', 'Creative Technology Company', 'AI Production', 'Digital Solutions', 'AI Automation'],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'AboutPage',
              '@id': `${currentUrl}#webpage`,
              url: currentUrl,
              name: 'About AXIOZENT',
              mainEntity: { '@id': ORG_ID },
              speakable: buildSpeakableSpec(),
              inLanguage: 'en',
            },
            buildBreadcrumbs(origin, [
              { name: 'Home', path: '/' },
              { name: 'About Us', path: '/about' },
            ]),
            buildFaqEntity(ALL_FAQS, currentUrl),
          ],
        },
      };

    case '/insights':
      return {
        title: 'Insights & Perspectives on AI & Tech | AXIOZENT',
        description:
          'Read practical articles on AI creative direction, SEO, AEO & GEO, e-commerce clarity, and business automation from AXIOZENT.',
        ogType: 'website',
        ogImage: '/brand/axiozent-og.jpg',
        ogImageAlt: 'AXIOZENT Insights and perspectives publication',
        keywords: ['AXIOZENT Insights', 'SEO AEO GEO Guide', 'AI Art Direction', 'Business Automation'],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': `${currentUrl}#webpage`,
              url: currentUrl,
              name: 'Insights & Perspectives | AXIOZENT',
              description:
                'Ideas, insights and perspectives on creativity, artificial intelligence, digital development and emerging technology.',
              isPartOf: { '@id': WEBSITE_ID },
              inLanguage: 'en',
              mainEntity: {
                '@type': 'Blog',
                name: 'AXIOZENT Insights',
                publisher: { '@id': ORG_ID },
                blogPost: INSIGHT_ARTICLES.map((article) => ({
                  '@type': 'BlogPosting',
                  headline: article.title,
                  description: article.excerpt,
                  articleSection: article.category,
                  datePublished: toIsoDate(article.publishedDate),
                  url: `${origin}/insights/${article.slug}`,
                })),
              },
            },
            buildBreadcrumbs(origin, [
              { name: 'Home', path: '/' },
              { name: 'Insights', path: '/insights' },
            ]),
          ],
        },
      };

    case '/contact':
      return {
        title: 'Contact AXIOZENT — Discuss Your Project',
        description:
          'Share your idea with AXIOZENT across AI Production Studio, Digital Solutions, or AI & Automation via enquiry form, email, or WhatsApp.',
        ogType: 'website',
        ogImage: '/brand/axiozent-og.jpg',
        ogImageAlt: 'Contact AXIOZENT for creative, digital, and AI automation enquiries',
        keywords: ['Contact AXIOZENT', 'Project Enquiry', 'AI Production Enquiry', 'Digital Solutions Contact'],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              '@id': `${currentUrl}#webpage`,
              url: currentUrl,
              name: 'Contact AXIOZENT',
              mainEntity: {
                '@type': 'ContactPoint',
                contactType: 'customer service',
                email: SITE_CONFIG.email,
                availableLanguage: ['English'],
              },
              inLanguage: 'en',
            },
            buildBreadcrumbs(origin, [
              { name: 'Home', path: '/' },
              { name: 'Contact', path: '/contact' },
            ]),
          ],
        },
      };

    case '/privacy-policy':
      return {
        title: 'Privacy Policy & Data Care | AXIOZENT',
        description:
          'Read how AXIOZENT collects, protects, and handles project enquiry information shared through axiozent.com, email, or direct messages.',
        ogType: 'website',
        ogImage: '/brand/axiozent-og.jpg',
        ogImageAlt: 'AXIOZENT Privacy Policy',
        keywords: ['AXIOZENT Privacy Policy', 'Data Privacy'],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${currentUrl}#webpage`,
              url: currentUrl,
              name: 'Privacy Policy | AXIOZENT',
              isPartOf: { '@id': WEBSITE_ID },
              inLanguage: 'en',
            },
            buildBreadcrumbs(origin, [
              { name: 'Home', path: '/' },
              { name: 'Privacy Policy', path: '/privacy-policy' },
            ]),
          ],
        },
      };

    case '/terms-and-conditions':
      return {
        title: 'Terms & Conditions | AXIOZENT Website',
        description:
          'Review AXIOZENT website terms, custom project proposal scope, and intellectual property guidelines covering all three business divisions.',
        ogType: 'website',
        ogImage: '/brand/axiozent-og.jpg',
        ogImageAlt: 'AXIOZENT Terms and Conditions',
        keywords: ['AXIOZENT Terms and Conditions', 'Project Terms'],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${currentUrl}#webpage`,
              url: currentUrl,
              name: 'Terms & Conditions | AXIOZENT',
              isPartOf: { '@id': WEBSITE_ID },
              inLanguage: 'en',
            },
            buildBreadcrumbs(origin, [
              { name: 'Home', path: '/' },
              { name: 'Terms & Conditions', path: '/terms-and-conditions' },
            ]),
          ],
        },
      };

    case '/':
    default: {
      const generalFaqs = ALL_FAQS.filter((faq) => faq.category === 'general');
      return {
        title: 'AXIOZENT — AI Production, Digital & Automation',
        description:
          'Transform ideas into reality with AXIOZENT. Explore AI Production Studio, Digital Solutions, and AI & Automation tailored to your goals.',
        ogType: 'website',
        ogImage: '/brand/axiozent-og.jpg',
        ogImageAlt: 'AXIOZENT architectural glass and Midnight Blue 3D composition illuminated by Electric Cyan light',
        keywords: [
          'AXIOZENT',
          'Creative Technology Company',
          'AI Production Studio',
          'Digital Solutions',
          'AI & Automation',
          'Intelligent Creativity Limitless Possibilities',
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${currentUrl}#webpage`,
              url: currentUrl,
              name: 'AXIOZENT — AI Production, Digital & Automation',
              isPartOf: { '@id': WEBSITE_ID },
              about: { '@id': ORG_ID },
              speakable: buildSpeakableSpec(),
              inLanguage: 'en',
            },
            {
              '@type': 'ItemList',
              '@id': `${currentUrl}#divisions`,
              name: 'AXIOZENT Business Divisions',
              numberOfItems: 3,
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'AI Production Studio',
                  url: `${origin}/ai-production`,
                  description:
                    'AI-powered photography, realistic AI human models, video, visual content and creative production.',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Digital Solutions',
                  url: `${origin}/digital-solutions`,
                  description:
                    'Websites, e-commerce online stores, custom applications, dashboards, MVPs, and SEO, AEO & GEO.',
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: 'AI & Automation',
                  url: `${origin}/ai-automation`,
                  description:
                    'Custom AI agents, customer support and knowledge assistants, and automated business workflows.',
                },
              ],
            },
            buildFaqEntity(generalFaqs, currentUrl),
          ],
        },
      };
    }
  }
}
