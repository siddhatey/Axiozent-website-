export const INSIGHT_CATEGORIES = [
  'All',
  'AI Images & Video',
  'Creative AI Tools',
  'AI Advertising',
  'Digital Creativity',
  'Website Development',
  'E-commerce Websites',
  'SEO / AEO / GEO',
  'Business Automation',
  'Artificial Intelligence',
  'Emerging Technology',
] as const;

export type InsightCategory = (typeof INSIGHT_CATEGORIES)[number];

export interface InsightArticle {
  slug: string;
  title: string;
  category: Exclude<InsightCategory, 'All'>;
  readingTime: string;
  publishedDate: string;
  featured?: boolean;
  excerpt: string;
  coverImage?: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'art-direction-in-ai-image-and-video-production',
    title: 'Why Human Art Direction Still Defines Great AI Image and Video Production',
    category: 'AI Images & Video',
    readingTime: '5 min read',
    publishedDate: 'December 2026',
    featured: true,
    coverImage: 'svg:3d-insights-editorial',
    excerpt:
      'Generative tools expand visual possibilities rapidly, yet consistent brand quality still depends on lighting discipline, composition, and thoughtful editorial taste.',
    sections: [
      {
        heading: 'From Raw Output to Visual Direction',
        paragraphs: [
          'Generating an isolated image takes seconds, but building a coherent visual world for a brand requires deliberate decisions around framing, colour temperature, surface texture, and proportion.',
          'When creative direction leads the workflow, AI tools act like an adaptable studio rather than an unpredictable lottery. Teams start with mood, visual references, and clear commercial context before generating a single frame.',
        ],
      },
      {
        heading: 'Consistency Across Campaigns and Motion',
        paragraphs: [
          'Modern campaigns rarely live in one frame. A product visual often needs to extend smoothly into horizontal banners, vertical social reels, and clean catalogue crops without losing light direction or material realism.',
          'Pairing careful AI generation with dedicated retouching, colour matching, and pacing ensures the final result feels intentional and trustworthy to your audience.',
        ],
      },
    ],
    keyTakeaways: [
      'Start every AI visual project with clear lighting, composition, and material references.',
      'Treat post-production refinement and colour consistency as essential stages, not afterthoughts.',
      'Align image and video framing early with the exact channels where the campaign will run.',
    ],
  },
  {
    slug: 'understanding-seo-aeo-and-geo-for-modern-websites',
    title: 'SEO, AEO and GEO Explained Simply for Business Websites',
    category: 'SEO / AEO / GEO',
    readingTime: '6 min read',
    publishedDate: 'November 2026',
    featured: true,
    coverImage: '/src/assets/images/digital_solutions_cyan_1797006670885.jpg',
    excerpt:
      'How traditional search optimisation works alongside Answer Engine Optimisation and Generative Engine Optimisation to keep your website discoverable.',
    sections: [
      {
        heading: 'Three Layers of Modern Search Visibility',
        paragraphs: [
          'For years, website visibility centred on Search Engine Optimisation (SEO): clean page speed, crawlable architecture, clear headings, and relevant keywords.',
          'Today, people increasingly ask direct questions through featured snippets and AI-powered search interfaces. That makes Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO) practical extensions of good web structure.',
        ],
      },
      {
        heading: 'Writing and Structuring for Clarity',
        paragraphs: [
          'Both traditional crawlers and generative answer systems reward straightforward explanations, well-organised headings, structured schema markup, and honest service pages that answer real customer questions plainly.',
          'Rather than stuffing pages with repetitive phrases, focus on clear definitions, transparent service scope, and fast technical performance.',
        ],
      },
    ],
    keyTakeaways: [
      'SEO ensures your site is technically fast, accessible, and indexed cleanly.',
      'AEO structures direct, accurate answers to common customer questions.',
      'GEO helps generative systems accurately understand and cite what your business offers.',
    ],
  },
  {
    slug: 'practical-workflow-automation-without-disrupting-your-team',
    title: 'Practical Business Automation: Starting With the Repetitive Tasks That Slow Teams Down',
    category: 'Business Automation',
    readingTime: '5 min read',
    publishedDate: 'November 2026',
    coverImage: '/src/assets/images/ai_automation_cyan_1797006672866.jpg',
    excerpt:
      'How connecting everyday tools like Gmail, Google Sheets, WhatsApp, and CRM records saves hours each week without replacing human judgement.',
    sections: [
      {
        heading: 'Identify Friction Before Picking Tools',
        paragraphs: [
          'Effective automation rarely begins with complex software. It starts by observing where people copy the same customer name three times across an inbox, a spreadsheet, and a document.',
          'Mapping those small handoffs reveals quick, reliable wins that free staff to focus on client conversations and quality work.',
        ],
      },
      {
        heading: 'Keep Humans in Control of Key Decisions',
        paragraphs: [
          'The best business workflows automate structured data movement — logging enquiries, preparing draft documents, and organising files — while leaving final approvals and nuanced client replies with your team.',
        ],
      },
    ],
    keyTakeaways: [
      'Audit recurring copy-paste steps across email, sheets, and messaging first.',
      'Connect existing workspace tools rather than forcing teams into unfamiliar habits.',
      'Build clear notification and review points into every automated workflow.',
    ],
  },
  {
    slug: 'designing-ecommerce-stores-for-clarity-and-conversion',
    title: 'Designing High-Clarity E-commerce Websites: Product Presentation, Speed, and Checkout Flow',
    category: 'E-commerce Websites',
    readingTime: '5 min read',
    publishedDate: 'October 2026',
    coverImage: '/src/assets/images/ai_production_cyan_1797006671735.jpg',
    excerpt:
      'Why visual hierarchy, mobile layout ergonomics, and distraction-free checkout pages matter more than flashy store templates.',
    sections: [
      {
        heading: 'Let the Product Speak First',
        paragraphs: [
          'Visitors arrive on an online store to evaluate a product quickly. Clean white space, crisp product photography, readable typography, and clear variant selectors build immediate confidence.',
        ],
      },
      {
        heading: 'Frictionless Mobile Cart and Checkout',
        paragraphs: [
          'Since a majority of browsing happens on phones, category filters, cart drawers, and payment steps must stay lightweight, fast-loading, and effortless to complete with one hand.',
        ],
      },
    ],
    keyTakeaways: [
      'Invest in consistent, well-lit product and lifestyle imagery across catalogue pages.',
      'Keep category navigation, cart summaries, and checkout forms concise on mobile.',
      'Pair clean store UI with fast page loading and structured product metadata.',
    ],
  },
  {
    slug: 'choosing-the-right-creative-ai-tools-for-your-workflow',
    title: 'Choosing Creative AI Tools Around Real Production Needs',
    category: 'Creative AI Tools',
    readingTime: '4 min read',
    publishedDate: 'October 2026',
    excerpt:
      'A grounded guide to evaluating image, video, and audio AI tools based on consistency, editing control, and output quality.',
    sections: [
      {
        heading: 'Look Beyond One-Click Demos',
        paragraphs: [
          'Demo reels often showcase best-case moments. In commercial production, what matters is controllability: whether a tool respects brand colours, framing ratios, lighting direction, and iterative revisions.',
        ],
      },
    ],
    keyTakeaways: [
      'Prioritise tools that integrate smoothly with standard editing and retouching pipelines.',
      'Test aspect ratios and typography legibility before committing to a campaign workflow.',
    ],
  },
  {
    slug: 'visual-storytelling-in-modern-ai-advertising',
    title: 'Visual Storytelling in AI Advertising: Standing Out Without Visual Clutter',
    category: 'AI Advertising',
    readingTime: '4 min read',
    publishedDate: 'September 2026',
    coverImage: 'svg:3d-campaign-grid',
    excerpt:
      'Why restrained composition, clear subject focus, and authentic lighting outperform busy, over-styled synthetic ad visuals.',
    sections: [
      {
        heading: 'Restraint Builds Brand Trust',
        paragraphs: [
          'Audiences scroll past visually noisy graphics instantly. Advertising visuals crafted with clear negative space, believable lighting, and a single focal message communicate authority and care.',
        ],
      },
    ],
    keyTakeaways: [
      'Use one strong focal subject per advertisement frame.',
      'Keep typography legible across both mobile feeds and desktop placements.',
    ],
  },
  {
    slug: 'bridging-digital-creativity-and-engineering',
    title: 'Where Digital Creativity Meets Thoughtful Engineering',
    category: 'Digital Creativity',
    readingTime: '4 min read',
    publishedDate: 'September 2026',
    coverImage: '/src/assets/images/hero_axiozent_cyan_1797006671278.jpg',
    excerpt:
      'Exploring how visual craft and clean technical implementation reinforce each other when creative production and web engineering work side by side.',
    sections: [
      {
        heading: 'One Conversation From Visuals to Live Site',
        paragraphs: [
          'Often, businesses hire one team for visuals, another for their website, and a third for automation — losing cohesion at every handoff. Uniting those disciplines under one shared plan keeps tone, pacing, and user experience aligned.',
        ],
      },
    ],
    keyTakeaways: [
      'Plan visual assets alongside website layout proportions from day one.',
      'Shared creative direction eliminates inconsistent styling across channels.',
    ],
  },
  {
    slug: 'foundations-of-fast-maintainable-business-websites',
    title: 'What Makes a Modern Business Website Feel Effortless to Visitors',
    category: 'Website Development',
    readingTime: '5 min read',
    publishedDate: 'August 2026',
    excerpt:
      'Clear navigation, predictable visual hierarchy, responsive spacing, and honest copy remain the backbone of effective corporate websites.',
    sections: [
      {
        heading: 'Clarity Over Complexity',
        paragraphs: [
          'A business website should answer three questions within seconds: what you do, who you help, and how to start a conversation. Clean layout rhythm and legible typography accomplish far more than heavy animations.',
        ],
      },
    ],
    keyTakeaways: [
      'Structure pages around natural reading order and clear calls to action.',
      'Ensure mobile layouts feel deliberate rather than squeezed.',
    ],
  },
  {
    slug: 'knowledge-based-ai-assistants-explained',
    title: 'Knowledge-Based AI Assistants: Helping Teams Use Their Own Documents Better',
    category: 'Artificial Intelligence',
    readingTime: '5 min read',
    publishedDate: 'August 2026',
    excerpt:
      'How grounding AI assistants in your verified company guides and policies makes answers reliable, relevant, and genuinely useful.',
    sections: [
      {
        heading: 'Grounded Answers Over Guesswork',
        paragraphs: [
          'General AI tools only know public information. By connecting an assistant strictly to your approved handbooks, FAQs, and service sheets, responses stay accurate and aligned with how your business actually operates.',
        ],
      },
    ],
    keyTakeaways: [
      'Keep source documents clean, current, and clearly titled.',
      'Define clear boundaries for when an assistant should hand off to a person.',
    ],
  },
  {
    slug: 'multimodal-interfaces-and-emerging-technology',
    title: 'Multimodal Interfaces and Emerging Technology in Everyday Business',
    category: 'Emerging Technology',
    readingTime: '4 min read',
    publishedDate: 'July 2026',
    excerpt:
      'A calm, practical perspective on how voice, visual understanding, and connected digital systems are quietly improving daily workflows.',
    sections: [
      {
        heading: 'Technology That Fits Naturally Into Work',
        paragraphs: [
          'The most enduring advances rarely feel theatrical. Whether through clearer voice guidance, faster prototype validation, or seamless document coordination, emerging tools succeed when they make work simpler for real people.',
        ],
      },
    ],
    keyTakeaways: [
      'Adopt new capabilities only where they solve a real customer or team bottleneck.',
      'Prioritise reliability, transparency, and plain usability.',
    ],
  },
];
