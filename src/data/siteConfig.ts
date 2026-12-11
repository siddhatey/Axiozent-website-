export const BRAND_IMAGES = {
  heroStudio: '/src/assets/images/hero_axiozent_cyan_1797006671278.jpg',
  aiProductionProduct: '/src/assets/images/ai_production_cyan_1797006671735.jpg',
  digitalSolutionsDesk: '/src/assets/images/digital_solutions_cyan_1797006670885.jpg',
  aiAutomationWorkspace: '/src/assets/images/ai_automation_cyan_1797006672866.jpg',
  aiHumanModelsFashion: '/src/assets/images/ai_models_fashion_cyan_1797006672538.jpg',
  videoMotionAudio: '/src/assets/images/video_motion_audio_cyan_1797006673762.jpg',
  commercialFashionApparel: 'svg:3d-fashion-apparel',
  commercialElectronicsAudio: 'svg:3d-electronics',
  commercialPerfumeLuxury: 'svg:3d-perfume-luxury',
  commercialFoodBeverage: 'svg:3d-food-beverage',
  commercialHomeFurniture: 'svg:3d-home-furniture',
  commercialBeautyModels: 'svg:3d-beauty-models',
  commercialCampaignGrid: 'svg:3d-campaign-grid',
  personalPortraits3d: 'svg:3d-personal-portraits',
  creativeArt3d: 'svg:3d-creative-art',
  imageRestoration3d: 'svg:3d-image-restoration',
  insightsEditorial: 'svg:3d-insights-editorial',
} as const;

export const SITE_CONFIG = {
  brandName: 'AXIOZENT',
  domain: 'axiozent.com',
  tagline: 'Intelligent Creativity. Limitless Possibilities.',
  email: 'hello@axiozent.com',
  whatsappBaseUrl: 'https://wa.me/',
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com', key: 'linkedin' },
    { label: 'Instagram', href: 'https://www.instagram.com', key: 'instagram' },
    { label: 'X', href: 'https://x.com', key: 'x' },
    { label: 'YouTube', href: 'https://www.youtube.com', key: 'youtube' },
  ],
} as const;

export const PRIMARY_NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'AI Production Studio', path: '/ai-production' },
  { label: 'Digital Solutions', path: '/digital-solutions' },
  { label: 'AI & Automation', path: '/ai-automation' },
  { label: 'About Us', path: '/about' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact', path: '/contact' },
] as const;
