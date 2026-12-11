export type DivisionId = 'ai-production' | 'digital-solutions' | 'ai-automation';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  items: string[];
  visualType:
    | 'product'
    | 'editorial'
    | 'video'
    | 'campaign'
    | 'portrait'
    | 'motion'
    | 'audio'
    | 'retouch'
    | 'web'
    | 'seo'
    | 'ecommerce'
    | 'webapp'
    | 'mobile'
    | 'dashboard'
    | 'mvp'
    | 'agent'
    | 'support'
    | 'knowledge'
    | 'voice'
    | 'workspace'
    | 'whatsapp'
    | 'crm'
    | 'workflow';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | DivisionId;
}

export interface CommercialCategory {
  id: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  items: string[];
}

export interface PhotographyStyleItem {
  id: string;
  title: string;
  description: string;
  lightingNote: string;
  bestFor: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  treatAsWhiteStudio?: boolean;
}

export interface ServiceSubgroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface GenAiModelShowcase {
  id: string;
  category: string;
  title: string;
  description: string;
  formats: string;
  aspectClass: string;
  image: string;
  imageAlt: string;
  videoBeats: string[];
}

export const DIVISION_OVERVIEW_CATEGORIES = {
  'ai-production': [
    'Commercial Photography',
    'AI Human Models',
    'Advertising & Campaigns',
    'Commercial Videos',
    'Personal Photography',
    'Creative Image Production',
    'Animation & Motion',
    'Music & Audio',
    'Image Enhancement',
  ],
  'digital-solutions': [
    'Website Development',
    'E-commerce',
    'Web Applications',
    'Mobile Applications',
    'Dashboards',
    'MVP & Prototypes',
    'SEO/AEO/GEO',
  ],
  'ai-automation': [
    'Custom AI Agents',
    'Customer Support',
    'Knowledge Assistants',
    'Voice & Screen Assistants',
    'Google Workspace',
    'WhatsApp',
    'CRM & Leads',
    'Business Workflows',
  ],
} as const;

export const AI_PRODUCTION_NAV_CATEGORIES = [
  { id: 'commercial-photography', label: 'Commercial Photography' },
  { id: 'ai-human-models', label: 'AI Human Models' },
  { id: 'advertising-campaigns', label: 'Advertising & Campaigns' },
  { id: 'commercial-videos', label: 'Commercial Videos' },
  { id: 'personal-photography', label: 'Personal Photography' },
  { id: 'creative-image-art', label: 'Creative Image Production' },
  { id: 'animation-motion', label: 'Animation & Motion' },
  { id: 'music-audio-voice', label: 'Music & Audio' },
  { id: 'image-enhancement', label: 'Image Enhancement' },
] as const;

export const COMMERCIAL_CATEGORIES: CommercialCategory[] = [
  {
    id: 'skincare-cosmetics',
    title: 'Skincare & Cosmetics Photography',
    summary:
      'Clean formulations, tactile packaging, and botanical light studies created for beauty and skincare brands.',
    image: '/src/assets/images/ai_production_cyan_1797006671735.jpg',
    imageAlt: 'Minimalist 3D illustration of frosted skincare serum bottle, Midnight Blue jar, and camera lens on Ice Blue plinth',
    items: [
      'Skincare products, serums, moisturisers and sunscreen',
      'Cosmetic product compositions',
      'Beauty and lifestyle photography',
      'Ingredient-inspired creative scenes',
    ],
  },
  {
    id: 'fashion-clothing',
    title: 'Fashion & Clothing Photography',
    summary:
      'Traditional and western silhouettes styled for lookbooks, clean studio catalogues, and editorial storytelling.',
    image: 'svg:3d-fashion-apparel',
    imageAlt: 'Minimalist 3D illustration of sculpted draped fashion silhouette and cyan glass viewfinder',
    items: [
      'Sarees, lehengas, kurtas and western wear',
      'AI fashion model photography',
      'Ghost mannequin and flat-lay imagery',
      'Fashion editorial and catalogue visuals',
    ],
  },
  {
    id: 'electronics-technology',
    title: 'Electronics & Technology Photography',
    summary:
      'Precision industrial product imagery highlighting brushed metals, glass displays, and modern everyday tech.',
    image: 'svg:3d-electronics',
    imageAlt: 'Minimalist 3D illustration of Midnight Blue wireless headphones and glass smartphone on plinth',
    items: [
      'Smartphones, laptops and computers',
      'Headphones, smartwatches and gadgets',
      'Technology product advertisements',
      'Lifestyle product compositions',
    ],
  },
  {
    id: 'perfumes-luxury',
    title: 'Perfumes & Luxury Product Photography',
    summary:
      'Refined light refraction, natural stone surfaces, and elevated compositions for fine fragrance and accessories.',
    image: 'svg:3d-perfume-luxury',
    imageAlt: 'Minimalist 3D illustration of cyan crystal perfume flacon on stone pedestal',
    items: [
      'Perfumes and fragrances',
      'Watches and jewellery',
      'Handbags and accessories',
      'Premium product compositions',
    ],
  },
  {
    id: 'food-beverages',
    title: 'Food & Beverage Photography',
    summary:
      'Fresh, appetising product scenes with crisp condensation, daylight warmth, and promotional clarity.',
    image: 'svg:3d-food-beverage',
    imageAlt: 'Minimalist 3D illustration of frosted beverage bottle and crystal spheres',
    items: [
      'Packaged food and snacks',
      'Beverages and confectionery',
      'Food product compositions',
      'Promotional food campaigns',
    ],
  },
  {
    id: 'home-furniture-lifestyle',
    title: 'Home, Furniture & Lifestyle Photography',
    summary:
      'Natural room scenes and architectural warmth showcasing materials, comfort, and everyday living.',
    image: 'svg:3d-home-furniture',
    imageAlt: 'Minimalist 3D illustration of sculptural lounge chair and glowing cyan dome lamp',
    items: [
      'Furniture and home décor',
      'Kitchen accessories',
      'Lighting and furnishing products',
      'Lifestyle interior compositions',
    ],
  },
];

export const PHOTOGRAPHY_STYLES: PhotographyStyleItem[] = [
  {
    id: 'clean-studio',
    title: 'Clean Studio Photography',
    description:
      'Balanced diffused lighting on neutral surfaces that keeps full focus on product silhouette, label typography, and material finish.',
    lightingNote: 'Soft directional daylight · Neutral stone or studio paper',
    bestFor: 'Skincare, electronics, everyday product catalogues',
    image: '/src/assets/images/ai_production_cyan_1797006671735.jpg',
    imageAlt: 'Clean 3D studio skincare and lens illustration',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'white-background',
    title: 'White Background Product Photography',
    description:
      'Crisp, distraction-free e-commerce cutouts and bright pure-white studio scenes tailored for marketplaces and clean product grids.',
    lightingNote: 'Even high-key lighting · Subtle natural contact shadow',
    bestFor: 'E-commerce store listings, catalogues, comparison views',
    image: 'svg:3d-electronics',
    imageAlt: 'Clean high-key 3D electronics illustration',
    aspectClass: 'aspect-[4/3]',
    treatAsWhiteStudio: true,
  },
  {
    id: 'luxury-product',
    title: 'Luxury Product Photography',
    description:
      'Elevated compositions using travertine, brushed metals, glass reflections, and sculptural shadow lines to communicate quiet prestige.',
    lightingNote: 'Clean rim highlights · Controlled specular reflections',
    bestFor: 'Perfumes, watches, jewellery, premium beauty',
    image: 'svg:3d-perfume-luxury',
    imageAlt: 'Luxury 3D crystal perfume bottle illustration',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'lifestyle-photography',
    title: 'Lifestyle Photography',
    description:
      'Products placed in believable real-world spaces so customers immediately understand scale, mood, and daily context.',
    lightingNote: 'Natural window light · Architectural interior styling',
    bestFor: 'Furniture, home décor, beverages, consumer tech',
    image: 'svg:3d-home-furniture',
    imageAlt: 'Minimalist 3D lounge chair and dome lamp illustration',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'minimalist-photography',
    title: 'Minimalist Photography',
    description:
      'Intentional negative space, restrained colour palettes, and architectural geometry that give modern brands effortless visual clarity.',
    lightingNote: 'Clean hard-edge architectural shadows · Uncluttered framing',
    bestFor: 'Hero banners, modern DTC brands, packaging launches',
    image: 'svg:3d-campaign-grid',
    imageAlt: 'Minimalist 3D layered campaign framing illustration',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'editorial-photography',
    title: 'Editorial Photography',
    description:
      'Magazine-grade storytelling frames combining posture, movement, wardrobe texture, and expressive natural environments.',
    lightingNote: 'Natural directional sun · Documentary 35mm–50mm depth',
    bestFor: 'Lookbooks, brand features, apparel collections',
    image: 'svg:3d-fashion-apparel',
    imageAlt: 'Minimalist 3D fashion editorial drape illustration',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'cinematic-product',
    title: 'Cinematic Product Photography',
    description:
      'Atmospheric widescreen framing with dramatic light falloff and rich depth of field suited for flagship launches and video stills.',
    lightingNote: 'Atmospheric beam illumination · High-contrast sculptural depth',
    bestFor: 'Product launches, website hero headers, video covers',
    image: '/src/assets/images/video_motion_audio_cyan_1797006673762.jpg',
    imageAlt: 'Cinematic 3D frosted cinema frame and motion illustration',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'creative-advertising',
    title: 'Creative Advertising Photography',
    description:
      'Concept-led commercial scenes incorporating botanical ingredients, textures, and bold composition built to stop scrolling.',
    lightingNote: 'Crisp studio light · Fresh ingredient & surface props',
    bestFor: 'Social media ads, performance creatives, digital banners',
    image: 'svg:3d-food-beverage',
    imageAlt: 'Minimalist 3D beverage bottle and crystal spheres illustration',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'seasonal-festive',
    title: 'Seasonal and Festive Campaign Photography',
    description:
      'Celebratory styling, traditional backdrops, and curated gifting scenes crafted for festive drops and seasonal promotions.',
    lightingNote: 'Warm ambient highlight · Heritage & festive tones',
    bestFor: 'Festive apparel, gifting hampers, seasonal collections',
    image: '/src/assets/images/ai_models_fashion_cyan_1797006672538.jpg',
    imageAlt: 'Minimalist 3D draped festive fashion form illustration',
    aspectClass: 'aspect-[3/4]',
  },
];

export const GEN_AI_HUMAN_MODELS: GenAiModelShowcase[] = [
  {
    id: 'genai-fashion-indian',
    category: 'Traditional Indian Fashion',
    title: 'Traditional Indian Fashion Models',
    description:
      'Realistic AI-generated human models wearing sarees, lehengas, and kurtas in studio or heritage courtyard lighting while preserving weave, colour, and embroidery details as accurately as possible.',
    formats: 'Catalogues · Lookbooks · Fashion Model Reels',
    aspectClass: 'aspect-[3/4]',
    image: '/src/assets/images/ai_models_fashion_cyan_1797006672538.jpg',
    imageAlt: 'Minimalist 3D fashion form draped in Midnight Blue and alabaster silk silhouette',
    videoBeats: [
      '00:00 Natural courtyard pose & daylight shimmer',
      '00:06 Gentle garment drape & border motion',
      '00:12 Full portrait lookbook end-frame',
    ],
  },
  {
    id: 'genai-fashion-western',
    category: 'Western Fashion',
    title: 'Western Fashion Models',
    description:
      'Photorealistic AI human models styled in tailored outerwear, casual apparel, and seasonal collections across clean studio and architectural backdrops.',
    formats: 'Lookbook Stills · Editorial Motion Clips',
    aspectClass: 'aspect-[4/3]',
    image: 'svg:3d-fashion-apparel',
    imageAlt: 'Minimalist 3D illustration of tailored fashion drape and studio frame',
    videoBeats: [
      '00:00 Clean studio portrait opening',
      '00:06 Subtle turn showing coat cut & fabric texture',
      '00:12 Full editorial campaign frame',
    ],
  },
  {
    id: 'genai-beauty-skincare',
    category: 'Beauty & Skincare',
    title: 'Beauty & Skincare Models',
    description:
      'Close-up AI human models naturally holding or applying serums, moisturisers, sunscreens, and cosmetics with authentic skin detail and balanced studio lighting.',
    formats: 'Campaign Photos · Application Reels',
    aspectClass: 'aspect-[4/3]',
    image: 'svg:3d-beauty-models',
    imageAlt: 'Minimalist 3D illustration of porcelain portrait silhouette and frosted skincare serum dropper',
    videoBeats: [
      '00:00 Morning skin radiance & serum reveal',
      '00:05 Soft product-in-hand focus shift',
      '00:11 Crisp campaign close & brand title',
    ],
  },
  {
    id: 'genai-electronics-lifestyle',
    category: 'Electronics & Lifestyle',
    title: 'Electronics & Lifestyle Product Models',
    description:
      'Realistic AI human models wearing headphones, holding smartphones, or using everyday consumer products in believable daylight interiors.',
    formats: 'Lifestyle Photos · Social Product Reels',
    aspectClass: 'aspect-[4/3]',
    image: 'svg:3d-electronics',
    imageAlt: 'Minimalist 3D illustration of Midnight Blue headphones and sleek smartphone',
    videoBeats: [
      '00:00 Sunlit interior lifestyle opening',
      '00:06 Acoustic headphone & display interaction',
      '00:12 Relaxed everyday tech product story',
    ],
  },
  {
    id: 'genai-luxury-accessories',
    category: 'Watches, Jewellery & Fragrance',
    title: 'Watches, Jewellery & Fragrance Models',
    description:
      'Refined AI human models showcasing wristwatches, fine jewellery, handbags, and fragrances with poised hand placement and crisp editorial shadows.',
    formats: 'Editorial Photos · Luxury Campaign Videos',
    aspectClass: 'aspect-[4/3]',
    image: 'svg:3d-perfume-luxury',
    imageAlt: 'Minimalist 3D illustration of cyan glass perfume bottle on marble pedestal',
    videoBeats: [
      '00:00 Travertine wrist & watch detail',
      '00:06 Faceted fragrance bottle light catch',
      '00:12 Poised luxury campaign portrait',
    ],
  },
];

export const AI_MODEL_HIGHLIGHTS = [
  'Traditional Indian fashion models',
  'Western fashion models',
  'Beauty and skincare models',
  'Electronics and lifestyle product models',
  'Watches, jewellery and fragrance models',
  'Diverse appearances, expressions and poses',
  'Model photography for catalogues, campaigns and advertisements',
] as const;

export const ADVERTISING_CAMPAIGN_DELIVERABLES = [
  'Product advertisement images',
  'Social media advertising creatives',
  'Promotional campaign visuals',
  'Seasonal and festive campaigns',
  'Brand storytelling visuals',
  'Creative product compositions',
  'Marketing banners and digital advertisements',
  'Website hero and promotional visuals',
] as const;

export const COMMERCIAL_VIDEO_DELIVERABLES = [
  'AI human model videos',
  'Fashion model reels',
  'Product showcase videos',
  'Beauty and skincare application reels',
  'Promotional brand and lifestyle videos',
  'Electronics and technology videos',
  'Luxury product and fragrance videos',
  'Social media reels',
  'Short-form advertising campaigns',
] as const;

export const PRODUCTION_VIDEO_CONCEPTS = [
  {
    id: 'vid-fashion-model-reel',
    title: 'Fashion Model Reel',
    format: 'AI Human Model Video · Vertical & Wide',
    description:
      'Realistic AI human model presenting garment silhouette, natural movement, and weave or tailoring details in sunlit architectural light.',
    frames: [
      '00:00 Courtyard portrait opening frame',
      '00:08 Subtle model turn & fabric drape motion',
      '00:15 Full silhouette & collection title',
    ],
    previewImage: '/src/assets/images/video_motion_audio_cyan_1797006673762.jpg',
  },
  {
    id: 'vid-beauty-model-spot',
    title: 'Beauty & Skincare Application Reel',
    format: 'AI Human Model Video · Campaign Spot',
    description:
      'Close-up beauty model holding and applying your skincare formulation in warm morning window light with smooth focus shifts.',
    frames: [
      '00:00 Radiant natural skin portrait',
      '00:05 Serum bottle held in soft daylight',
      '00:11 Smiling campaign close & brand title',
    ],
    previewImage: 'svg:3d-beauty-models',
  },
  {
    id: 'vid-tech-lifestyle-video',
    title: 'Electronics & Technology Video',
    format: 'Lifestyle & Product Showcase · Commercial Clip',
    description:
      'AI human talent demonstrating headphones, smartphones, and everyday lifestyle devices in natural sunlit interior spaces.',
    frames: [
      '00:00 Sunlit living space introduction',
      '00:07 Headphone & smartphone interaction',
      '00:14 Everyday lifestyle brand resolve',
    ],
    previewImage: 'svg:3d-electronics',
  },
  {
    id: 'vid-luxury-fragrance',
    title: 'Luxury Product & Fragrance Video',
    format: 'Commercial Campaign Video · Short-Form',
    description:
      'Poised editorial talent showcasing fine watches, jewellery, and faceted fragrance bottles across warm stone surfaces.',
    frames: [
      '00:00 Watch & wrist detail in golden light',
      '00:06 Amber fragrance bottle light catch',
      '00:12 Poised luxury campaign closing frame',
    ],
    previewImage: 'svg:3d-perfume-luxury',
  },
] as const;

export const PERSONAL_PHOTOGRAPHY_GROUPS: ServiceSubgroup[] = [
  {
    id: 'portraits-transformations',
    title: 'AI Portraits & Transformations',
    description:
      'Thoughtful individual portraits and imaginative visual transformations guided by refined light and authentic expression.',
    items: [
      'Personalised AI portraits',
      'Professional portraits',
      'Themed portraits',
      'Creative photo transformations',
      'Fantasy and cinematic portraits',
    ],
  },
  {
    id: 'baby-family-photography',
    title: 'AI Baby & Family Photography',
    description:
      'Warm, gentle studio settings and treasured family milestone themes crafted thoughtfully from your photographs.',
    items: [
      'Newborn photography themes',
      'Baby milestone portraits',
      'Birthday photoshoots',
      'Traditional and festive baby photography',
      'Maternity photography',
      'Family portraits',
    ],
  },
  {
    id: 'pre-wedding-couple',
    title: 'AI Pre-Wedding & Couple Photography',
    description:
      'Romantic, contemporary, and destination-inspired couple portraits crafted with natural composition and timeless warmth.',
    items: [
      'Pre-wedding concepts',
      'Romantic couple portraits',
      'Traditional and contemporary themes',
      'Cinematic couple scenes',
      'Destination-inspired photography',
    ],
  },
];

export const CREATIVE_IMAGE_ART_ITEMS = [
  'Photorealistic AI images',
  'Conceptual imagery',
  'Creative visual concepts',
  'Lifestyle and editorial imagery',
  'Fantasy artwork',
  'Cinematic artwork',
  'Custom creative compositions',
] as const;

export const ANIMATION_MOTION_ITEMS = [
  'Animated images',
  'Short AI animations',
  'Product motion sequences',
  'Motion graphics',
  'Creative visual sequences',
  'Animated promotional content',
] as const;

export const MUSIC_AUDIO_GROUPS: ServiceSubgroup[] = [
  {
    id: 'voiceovers-narration',
    title: 'AI Voiceovers & Narration',
    description:
      'Clear, natural-sounding voice narration paced specifically for commercial films, explainers, and brand storytelling.',
    items: [
      'Commercial voiceovers',
      'Video narration',
      'Promotional voice content',
      'Explainer narration',
      'Brand storytelling narration',
    ],
  },
  {
    id: 'brand-music-identity',
    title: 'Brand Music & Audio Identity',
    description:
      'Custom sonic signatures and original background compositions shaped around your brand character.',
    items: [
      'Brand jingles',
      'Sonic logos',
      'Custom background music',
      'Brand anthems',
      'Promotional music',
    ],
  },
  {
    id: 'personalised-songs',
    title: 'Personalised AI Songs',
    description:
      'Bespoke musical compositions created to celebrate weddings, anniversaries, birthdays, and meaningful family tributes.',
    items: [
      'Wedding songs',
      'Anniversary songs',
      'Birthday songs',
      'Tribute songs',
      'Special occasion songs',
    ],
  },
];

export const IMAGE_ENHANCEMENT_ITEMS = [
  'Image enhancement',
  'Background replacement',
  'Image restoration',
  'Image upscaling',
  'Creative photo editing',
  'Image refinement',
] as const;

export const PRODUCTION_DELIVERY_CAPABILITIES = [
  'High-resolution image delivery',
  'Vertical and widescreen video formats',
  'Digital-ready creative assets',
  'Audio delivery in suitable formats',
] as const;

export const DIGITAL_SOLUTIONS_SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    description:
      'Responsive, fast, and thoughtfully structured websites designed to represent your business clearly across every screen.',
    items: [
      'Business and corporate websites',
      'Landing pages',
      'Portfolio websites',
      'Responsive website design',
      'Website redesign',
    ],
    visualType: 'web',
  },
  {
    id: 'ecommerce-online-stores',
    title: 'E-commerce & Online Stores',
    description:
      'Custom online storefronts designed around intuitive browsing, clean product presentation, cart and checkout design, and mobile shopping.',
    items: [
      'Custom e-commerce websites',
      'Online store design and development',
      'Product and category pages',
      'Shopping cart and checkout',
      'Payment gateway integration',
      'Product catalogue management',
      'Mobile shopping experiences',
    ],
    visualType: 'ecommerce',
  },
  {
    id: 'web-application-development',
    title: 'Web Application Development',
    description:
      'Custom browser-based platforms and interactive web tools built around the everyday workflows your users and teams rely on.',
    items: [
      'Custom web applications',
      'Business platforms',
      'Interactive web tools',
      'Workflow applications',
      'Custom digital applications',
    ],
    visualType: 'webapp',
  },
  {
    id: 'mobile-application-development',
    title: 'Mobile Application Development',
    description:
      'Practical Android and mobile utility experiences crafted with clean interfaces, reliable performance, and intuitive touch ergonomics.',
    items: [
      'Android applications',
      'Business utility applications',
      'Custom mobile experiences',
      'Mobile application interfaces',
    ],
    visualType: 'mobile',
  },
  {
    id: 'dashboard-development',
    title: 'Dashboard Development',
    description:
      'Clear reporting interfaces and data visualisation environments that turn operational metrics into readable daily decisions.',
    items: [
      'Business dashboards',
      'Analytics dashboards',
      'Reporting interfaces',
      'Data visualisation',
      'Custom management dashboards',
    ],
    visualType: 'dashboard',
  },
  {
    id: 'mvp-prototype-development',
    title: 'MVP & Prototype Development',
    description:
      'Focused functional prototypes and early-stage products designed to validate digital product concepts clearly before expansion.',
    items: [
      'Digital product concepts',
      'Functional prototypes',
      'Early-stage product development',
      'Minimum Viable Products (MVPs)',
      'Idea-to-prototype development',
    ],
    visualType: 'mvp',
  },
  {
    id: 'seo-aeo-geo',
    title: 'SEO, AEO & GEO Optimisation',
    description:
      'Structured technical foundations and semantic content clarity built for search engines, answer platforms, and AI discovery.',
    items: [
      'Search Engine Optimisation (SEO)',
      'Technical SEO',
      'On-page SEO',
      'Answer Engine Optimisation (AEO)',
      'Generative Engine Optimisation (GEO)',
      'Structured data and schema',
      'Search and AI visibility',
    ],
    visualType: 'seo',
  },
];

export const AI_AUTOMATION_SERVICES: ServiceItem[] = [
  {
    id: 'custom-ai-agents',
    title: 'Custom AI Agents',
    description:
      'Dedicated AI assistants shaped around your specific business guidelines, structured outputs, and day-to-day operational needs.',
    items: [
      'Task-specific AI agents',
      'Business process assistants',
      'Structured AI outputs',
      'Human-in-the-loop workflows',
      'Custom operational assistants',
    ],
    visualType: 'agent',
  },
  {
    id: 'ai-customer-support-assistants',
    title: 'AI Customer Support Assistants',
    description:
      'Helpful support assistants that handle common client questions promptly, capture leads, and escalate nuanced requests cleanly.',
    items: [
      'Automated customer enquiries',
      'Frequently asked question handling',
      'Consistent customer guidance',
      'Enquiry and lead capture',
      'Human support escalation',
    ],
    visualType: 'support',
  },
  {
    id: 'knowledge-based-ai-assistants',
    title: 'Knowledge-Based AI Assistants',
    description:
      'Document-aware assistants trained to retrieve answers accurately from your company handbooks, product guides, and internal resources.',
    items: [
      'Document-based AI assistants',
      'Company handbook assistants',
      'Product and service knowledge assistants',
      'Employee onboarding assistants',
      'Internal information retrieval',
    ],
    visualType: 'knowledge',
  },
  {
    id: 'live-voice-screen-assistants',
    title: 'Live Voice & Screen Assistants',
    description:
      'Interactive voice and screen-aware guidance crafted for clear walkthroughs, visual demonstrations, and assisted onboarding.',
    items: [
      'Voice-based AI assistants',
      'Guided voice interactions',
      'Screen-aware assistance',
      'Visual guidance',
      'Interactive onboarding experiences',
    ],
    visualType: 'voice',
  },
  {
    id: 'google-workspace-automation',
    title: 'Google Workspace Automation',
    description:
      'Connect everyday workspace apps so emails, spreadsheets, reports, documents, and shared folders stay organised automatically.',
    items: [
      'Gmail organisation and draft preparation',
      'Google Sheets synchronisation',
      'Automated reports and summaries',
      'Google Docs document generation',
      'Google Drive organisation',
    ],
    visualType: 'workspace',
  },
  {
    id: 'whatsapp-business-automation',
    title: 'WhatsApp Business Automation',
    description:
      'Streamline how your business welcomes customers, routes enquiries, shares product catalogues, and hands off conversations to your team.',
    items: [
      'Automated welcome messages',
      'Customer enquiry routing',
      'Appointment and quotation intake',
      'Product catalogue responses',
      'FAQ automation',
      'Human team handoff',
    ],
    visualType: 'whatsapp',
  },
  {
    id: 'crm-lead-management-automation',
    title: 'CRM & Lead Management Automation',
    description:
      'Keep every incoming lead structured automatically — from initial capture and categorisation through follow-ups and sales summaries.',
    items: [
      'Automated lead capture',
      'Lead categorisation',
      'Follow-up reminders',
      'Sales pipeline updates',
      'Lead status management',
      'Sales summaries',
    ],
    visualType: 'crm',
  },
  {
    id: 'intelligent-business-workflows',
    title: 'Intelligent Business Workflows',
    description:
      'Customised end-to-end connections across your notifications, approvals, documents, and operations to remove repetitive manual work.',
    items: [
      'Cross-platform workflow automation',
      'Automated notifications',
      'Approval routing',
      'Weekly business summaries',
      'Document and data workflows',
      'Connected business operations',
    ],
    visualType: 'workflow',
  },
];

export const ALL_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    question: 'What services does AXIOZENT offer?',
    answer:
      'AXIOZENT operates across three equally important divisions: AI Production Studio (commercial photography, AI human models, advertising campaigns, commercial videos, personal photography, creative artwork, animation, music & audio, and image enhancement), Digital Solutions (website development, e-commerce, web and mobile applications, dashboards, MVPs, and SEO/AEO/GEO), and AI & Automation (custom AI agents, customer support and knowledge assistants, voice & screen guidance, and workspace, WhatsApp, CRM, and workflow automation).',
  },
  {
    id: 'faq-2',
    category: 'ai-production',
    question: 'What is AI Production Studio?',
    answer:
      'AI Production Studio is our creative production division combining art direction with modern visual, motion, and audio capabilities to deliver commercial product photography, realistic AI human models, advertising campaigns, commercial videos, personal portraits, animations, custom music/voiceovers, and photo restoration.',
  },
  {
    id: 'faq-3',
    category: 'ai-production',
    question: 'Can you showcase clothing and products using realistic AI human models?',
    answer:
      'Yes. We produce both photographs and short-form commercial videos featuring realistic AI human models wearing traditional Indian or western apparel, holding skincare and beauty products, wearing watches or fragrances, or using everyday consumer electronics — carefully preserving product packaging, garment colours, and fabric details as accurately as possible.',
  },
  {
    id: 'faq-4',
    category: 'ai-production',
    question: 'Do you produce personal photography, music, and audio as well?',
    answer:
      'Yes. Alongside commercial photography and video campaigns, AI Production Studio creates personalised AI portraits, baby and family milestone themes, pre-wedding and couple portraits, custom animations, commercial voiceovers, brand sonic identities, personalised occasion songs, and photo enhancement or restoration.',
  },
  {
    id: 'faq-5',
    category: 'ai-production',
    question: 'How do HD, 2K, and 4K options work?',
    answer:
      'HD, 2K, and 4K are production and delivery resolution options rather than separate services. Eligible visuals are prepared in the resolution and natural aspect ratio (3:4, 1:1, 4:3, or 16:9) that fits how and where you plan to publish them.',
  },
  {
    id: 'faq-6',
    category: 'digital-solutions',
    question: 'Can you develop business websites?',
    answer:
      'Yes. We design and develop responsive business and corporate websites, landing pages, portfolio websites, and website redesigns focused on clarity, fast loading speeds, and straightforward navigation.',
  },
  {
    id: 'faq-7',
    category: 'digital-solutions',
    question: 'Do you develop custom e-commerce websites?',
    answer:
      'Yes. We build custom, mobile-friendly online stores covering storefront design and development, product and category pages, shopping cart and checkout design, payment gateway integration, and product catalogue management.',
  },
  {
    id: 'faq-8',
    category: 'digital-solutions',
    question: 'Do you offer SEO, AEO and GEO?',
    answer:
      'Yes. Alongside technical and on-page Search Engine Optimisation (SEO), we structure content and schema data for Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO) so your business is clearly understood across both traditional search and AI answer experiences.',
  },
  {
    id: 'faq-9',
    category: 'digital-solutions',
    question: 'Can you develop custom web apps, mobile apps, dashboards, and MVPs?',
    answer:
      'Yes. We develop custom web applications, interactive business tools, Android utility apps, management and analytics dashboards, and functional MVPs or prototypes tailored to your product goals.',
  },
  {
    id: 'faq-10',
    category: 'ai-automation',
    question: 'Can you build custom AI assistants?',
    answer:
      'Yes. We create task-specific AI agents, customer support assistants, document-based knowledge assistants, and voice or screen-guided onboarding assistants shaped around clear boundaries and your approved business information.',
  },
  {
    id: 'faq-11',
    category: 'ai-automation',
    question: 'Can you automate Google Workspace, WhatsApp, and CRM workflows?',
    answer:
      'Yes. We build practical automations connecting Gmail, Google Sheets, Google Docs, Google Drive, WhatsApp Business, CRM lead pipelines, and team approvals so enquiries, reporting, and follow-ups move smoothly without manual copying.',
  },
  {
    id: 'faq-12',
    category: 'general',
    question: 'How can I start a project?',
    answer:
      'Visit our Contact page and share a short overview of your idea, reference photographs or requirements if applicable, and your preferred way to connect. You can also reach out directly via email or WhatsApp enquiry.',
  },
  {
    id: 'faq-13',
    category: 'general',
    question: 'How is project pricing decided?',
    answer:
      'We do not publish fixed packages because every creative, digital, and automation requirement is different. After understanding your goals, deliverables, and format requirements, we prepare a clear proposal matched to your project.',
  },
  {
    id: 'faq-14',
    category: 'general',
    question: 'How long does a project take?',
    answer:
      'Timelines depend on the nature and scope of the deliverables — focused visual sets or landing pages take less time than full multi-category campaigns, custom online stores, or multi-step workflows. Once we review your requirements, we agree on a realistic schedule together.',
  },
];

export const AUTOMATION_USE_CASES = [
  {
    id: 'sales-enquiries',
    label: 'CRM & Lead Management',
    repetitiveTask:
      'Manually copying enquiry emails or WhatsApp messages into spreadsheets and remembering to update lead statuses on time.',
    automatedFlow:
      'New enquiries are automatically captured, categorised, logged into your CRM pipeline, acknowledged politely, and queued with follow-up reminders.',
    toolsConnected: 'Website Forms · WhatsApp Business · CRM · Sales Summaries',
  },
  {
    id: 'operations-docs',
    label: 'Google Workspace & Docs',
    repetitiveTask:
      'Creating repetitive reports, proposals, or client folders by hand across separate email threads and spreadsheets.',
    automatedFlow:
      'Structured inputs synchronise with Google Sheets, generate formatted Google Docs documents, organise Google Drive folders, and prepare Gmail drafts.',
    toolsConnected: 'Gmail · Google Sheets · Google Docs · Google Drive',
  },
  {
    id: 'customer-support',
    label: 'Support & Knowledge Assistants',
    repetitiveTask:
      'Answering the same questions about products, handbooks, policies, or onboarding steps repeatedly every day.',
    automatedFlow:
      'A knowledge-based assistant answers routine enquiries clearly using your approved company documents and escalates nuanced requests to human staff.',
    toolsConnected: 'Company Handbooks · Product Knowledge · Website & WhatsApp',
  },
  {
    id: 'reporting-digests',
    label: 'Business Workflows',
    repetitiveTask:
      'Chasing approvals manually and spending hours compiling weekly updates across disconnected platforms.',
    automatedFlow:
      'Connected cross-platform workflows handle approval routing, automated notifications, and clear weekly business summaries automatically.',
    toolsConnected: 'Notifications · Approval Routing · Connected Operations',
  },
] as const;
