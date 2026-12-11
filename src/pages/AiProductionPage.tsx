import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Check, Play, Pause, X, Maximize2 } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal, AmbientCyanBackdrop } from '../components/MotionPrimitives';
import { BRAND_IMAGES } from '../data/siteConfig';
import {
  AI_PRODUCTION_NAV_CATEGORIES,
  COMMERCIAL_CATEGORIES,
  PHOTOGRAPHY_STYLES,
  GEN_AI_HUMAN_MODELS,
  AI_MODEL_HIGHLIGHTS,
  ADVERTISING_CAMPAIGN_DELIVERABLES,
  COMMERCIAL_VIDEO_DELIVERABLES,
  PRODUCTION_VIDEO_CONCEPTS,
  PERSONAL_PHOTOGRAPHY_GROUPS,
  CREATIVE_IMAGE_ART_ITEMS,
  ANIMATION_MOTION_ITEMS,
  MUSIC_AUDIO_GROUPS,
  IMAGE_ENHANCEMENT_ITEMS,
  PRODUCTION_DELIVERY_CAPABILITIES,
  ALL_FAQS,
} from '../data/servicesData';

const RESOLUTION_OPTIONS = [
  {
    code: 'HD',
    label: 'Standard High Definition',
    description: 'Clean digital resolution suited for social feeds, previews, and fast web use.',
  },
  {
    code: '2K',
    label: 'Enhanced Commercial Detail',
    description: 'Crisp clarity tailored for website banners, product catalogues, and lookbooks.',
  },
  {
    code: '4K',
    label: 'Ultra-High Resolution',
    description: 'High-detail delivery crafted for flagship campaign visuals and large formats.',
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    title: 'Choose Your Service',
    description:
      'Select from commercial photography, AI human models, campaigns, video, personal photography, motion, audio, or restoration.',
  },
  {
    title: 'Share Your Requirements',
    description:
      'Provide reference photographs, brand guidelines, wardrobe or product details, and your creative goals.',
  },
  {
    title: 'Creative Production',
    description:
      'Our studio directs, composes, and produces each photo, video, animation, or audio piece with care.',
  },
  {
    title: 'Receive Final Assets',
    description:
      'Download finished visual and audio deliverables formatted in your chosen resolution and aspect ratio.',
  },
] as const;

export function AiProductionPage() {
  const [selectedStyleId, setSelectedStyleId] = useState<string>(PHOTOGRAPHY_STYLES[0].id);
  const [selectedModelId, setSelectedModelId] = useState<string>(GEN_AI_HUMAN_MODELS[0].id);
  const [modelMediaMode, setModelMediaMode] = useState<'photo' | 'video'>('photo');
  const [modelVideoBeat, setModelVideoBeat] = useState<number>(0);
  const [activeVideoId, setActiveVideoId] = useState<string>(PRODUCTION_VIDEO_CONCEPTS[0].id);
  const [activeFrameIndex, setActiveFrameIndex] = useState<number>(0);
  const [isPlayingReel, setIsPlayingReel] = useState<boolean>(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle: string;
    serviceParam: string;
  } | null>(null);

  const activeStyle =
    PHOTOGRAPHY_STYLES.find((s) => s.id === selectedStyleId) || PHOTOGRAPHY_STYLES[0];

  const activeModel =
    GEN_AI_HUMAN_MODELS.find((m) => m.id === selectedModelId) || GEN_AI_HUMAN_MODELS[0];

  const activeVideo =
    PRODUCTION_VIDEO_CONCEPTS.find((v) => v.id === activeVideoId) ||
    PRODUCTION_VIDEO_CONCEPTS[0];

  const productionFaqs = ALL_FAQS.filter(
    (faq) =>
      faq.category === 'ai-production' ||
      faq.id === 'faq-12' ||
      faq.id === 'faq-13' ||
      faq.id === 'faq-14'
  );

  useEffect(() => {
    if (modelMediaMode !== 'video') return;
    const timer = window.setInterval(() => {
      setModelVideoBeat((prev) => (prev + 1) % activeModel.videoBeats.length);
    }, 2300);
    return () => window.clearInterval(timer);
  }, [modelMediaMode, activeModel.videoBeats.length]);

  useEffect(() => {
    if (!isPlayingReel) return;
    const timer = window.setInterval(() => {
      setActiveFrameIndex((prev) => (prev + 1) % activeVideo.frames.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlayingReel, activeVideo.frames.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="bg-white dark:bg-[#101E35] transition-colors">
      {/* Page Hero & Complete Studio Overview */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F8FC] to-[#EAF4FA]/70 dark:from-[#101E35] dark:via-[#101E35] dark:to-[#172B49] pt-16 pb-20 lg:pt-24 lg:pb-28">
        <AmbientCyanBackdrop variant="hero" />
        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              AI Production Studio
            </p>
            <h1
              data-speakable="true"
              className="mt-3 font-display text-4xl sm:text-6xl lg:text-[62px] font-semibold tracking-tight leading-[1.06] text-[#101E35] dark:text-white"
            >
              Professional Visuals, Video &amp; Audio.{' '}
              <span className="ax-gradient-text">Reimagined.</span>
            </h1>
            <p
              data-speakable="true"
              className="mt-6 text-lg sm:text-[20px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]"
            >
              AI-powered photography, video, visual content and creative production — from commercial
              product photography, realistic AI human models and advertising campaigns to personal
              portraits, animation, bespoke music and image restoration.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#commercial-photography"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold ax-btn-primary rounded-xl transition-all whitespace-nowrap shrink-0"
              >
                <span>Explore Studio Categories</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 9-Category Studio Directory Links */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {AI_PRODUCTION_NAV_CATEGORIES.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-medium ax-glass-subtle text-[#101E35] dark:text-[#EAF4FA] hover:border-[#00C8F0] hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Seamless Apple 3D Bento Showcase */}
          <div className="mt-12 lg:mt-14 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-12 md:col-span-5 flex flex-col gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: BRAND_IMAGES.aiHumanModelsFashion,
                    title: 'AI Human Models & Fashion Presentation',
                    subtitle: 'AI Human Models & Model Photography · Apparel & Styling',
                    serviceParam: 'AI Human Models & Model Photography',
                  })
                }
                className="group relative aspect-[3/4] w-full rounded-3xl overflow-hidden ax-glass-panel p-1.5 text-left focus-visible:outline-2 focus-visible:outline-[#00C8F0]"
              >
                <div className="w-full h-full rounded-[20px] overflow-hidden">
                  <SafeImage
                    src={BRAND_IMAGES.aiHumanModelsFashion}
                    alt="Minimalist 3D fashion form draped in Midnight Blue and alabaster silk folds"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    aspectClassName="aspect-[3/4]"
                    fallbackTitle="AI Fashion Model"
                  />
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: BRAND_IMAGES.aiProductionProduct,
                    title: 'Commercial Product Visuals',
                    subtitle: 'Commercial Photography & Product Visuals',
                    serviceParam: 'Skincare & Cosmetics Photography',
                  })
                }
                className="group relative aspect-[4/3] w-full rounded-3xl overflow-hidden ax-glass-panel p-1.5 text-left focus-visible:outline-2 focus-visible:outline-[#00C8F0]"
              >
                <div className="w-full h-full rounded-[20px] overflow-hidden">
                  <SafeImage
                    src={BRAND_IMAGES.aiProductionProduct}
                    alt="Minimalist 3D illustration of frosted skincare bottle and studio lens"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    aspectClassName="aspect-[4/3]"
                    fallbackTitle="Commercial Visuals"
                  />
                </div>
              </button>
            </div>

            <div className="col-span-12 md:col-span-7 flex flex-col gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: BRAND_IMAGES.videoMotionAudio,
                    title: 'Commercial Video, Animation & Audio',
                    subtitle: 'Commercial AI Video, Motion Graphics & Brand Sound',
                    serviceParam: 'Commercial AI Video Production',
                  })
                }
                className="group relative aspect-[16/9] w-full rounded-3xl overflow-hidden ax-glass-panel p-1.5 text-left focus-visible:outline-2 focus-visible:outline-[#00C8F0]"
              >
                <div className="w-full h-full rounded-[20px] overflow-hidden">
                  <SafeImage
                    src={BRAND_IMAGES.videoMotionAudio}
                    alt="Minimalist 3D illustration of frosted cinema play prism and Midnight Blue acoustic wave"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    aspectClassName="aspect-[16/9]"
                    fallbackTitle="Video, Motion & Audio"
                  />
                </div>
              </button>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: BRAND_IMAGES.commercialElectronicsAudio,
                      title: 'Electronics & Technology Photography',
                      subtitle: 'Commercial Photography · Audio & Devices',
                      serviceParam: 'Electronics & Technology Photography',
                    })
                  }
                  className="group relative aspect-[4/3] w-full rounded-3xl overflow-hidden ax-glass-panel p-1.5 text-left focus-visible:outline-2 focus-visible:outline-[#00C8F0]"
                >
                  <div className="w-full h-full rounded-[20px] overflow-hidden">
                    <SafeImage
                      src={BRAND_IMAGES.commercialElectronicsAudio}
                      alt="Minimalist 3D illustration of Midnight Blue headphones and smartphone"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      aspectClassName="aspect-[4/3]"
                      fallbackTitle="Electronics Visuals"
                    />
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: BRAND_IMAGES.commercialPerfumeLuxury,
                      title: 'Perfumes & Luxury Product Photography',
                      subtitle: 'Commercial Photography · Fragrance & Fine Accessories',
                      serviceParam: 'Perfumes & Luxury Product Photography',
                    })
                  }
                  className="group relative aspect-[4/3] w-full rounded-3xl overflow-hidden ax-glass-panel p-1.5 text-left focus-visible:outline-2 focus-visible:outline-[#00C8F0]"
                >
                  <div className="w-full h-full rounded-[20px] overflow-hidden">
                    <SafeImage
                      src={BRAND_IMAGES.commercialPerfumeLuxury}
                      alt="Minimalist 3D illustration of faceted cyan crystal perfume flacon"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      aspectClassName="aspect-[4/3]"
                      fallbackTitle="Luxury Product Visuals"
                    />
                  </div>
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: BRAND_IMAGES.commercialCampaignGrid,
                    title: 'Advertising & Campaign Production',
                    subtitle: 'Multi-Format Brand Campaigns & Hero Visuals',
                    serviceParam: 'Advertising & Campaign Production',
                  })
                }
                className="group relative aspect-[16/9] w-full rounded-3xl overflow-hidden ax-glass-panel p-1.5 text-left focus-visible:outline-2 focus-visible:outline-[#00C8F0]"
              >
                <div className="w-full h-full rounded-[20px] overflow-hidden">
                  <SafeImage
                    src={BRAND_IMAGES.commercialCampaignGrid}
                    alt="Minimalist 3D illustration of layered glass advertising campaign boards"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    aspectClassName="aspect-[16/9]"
                    fallbackTitle="Advertising Campaigns"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Photography & Product Visuals (6 Sub-categories + Visual Styles) */}
      <section
        id="commercial-photography"
        className="py-24 lg:py-32 bg-[#F5F8FC] dark:bg-[#172B49] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Product &amp; Brand Imagery
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Commercial Photography &amp; Product Visuals
            </h2>
            <p className="mt-4 text-base sm:text-[18px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
              Professional product photography and advertising visuals created without arranging
              traditional studio hires, sets, lighting rigs, or location crews.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {COMMERCIAL_CATEGORIES.map((category, idx) => (
              <Reveal key={category.id} delay={idx * 0.04}>
                <article className="group h-full flex flex-col bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15 rounded-3xl overflow-hidden shadow-[0_14px_38px_-20px_rgba(16,30,53,0.1)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF4FA] dark:bg-[#172B49]">
                    <SafeImage
                      src={category.image}
                      alt={category.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      aspectClassName="aspect-[4/3]"
                      fallbackTitle={category.title}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImage({
                          src: category.image,
                          title: category.title,
                          subtitle: category.summary,
                          serviceParam: category.title,
                        })
                      }
                      aria-label={`Preview ${category.title}`}
                      className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/90 dark:bg-[#101E35]/90 backdrop-blur-md hover:bg-white dark:hover:bg-[#172B49] border border-[#24517D]/15 dark:border-[#70E5FA]/20 text-xs font-medium text-[#101E35] dark:text-white transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#00C8F0]" />
                      <span>Preview</span>
                    </button>
                  </div>

                  <div className="p-8 sm:p-10 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#101E35] dark:text-white">
                        {category.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                        {category.summary}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {category.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#101E35] dark:text-[#EAF4FA]"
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
                        to={`/contact?division=ai-production&service=${encodeURIComponent(
                          category.title
                        )}`}
                        className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA] transition-colors"
                      >
                        <span>Enquire about {category.title}</span>
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Interactive Photography Styles Explorer */}
          <div className="mt-20 pt-16 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
                Visual Direction &amp; Mood
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#101E35] dark:text-white">
                Commercial Photography Styles
              </h3>
              <p className="mt-3 text-base text-[#4D627B] dark:text-[#A9C4D9]">
                Select a visual direction to explore lighting, composition, and ideal product fit.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {PHOTOGRAPHY_STYLES.map((style) => {
                const isSelected = style.id === activeStyle.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setSelectedStyleId(style.id)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35]'
                        : 'bg-white dark:bg-[#101E35]/70 text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white border border-[#24517D]/10 dark:border-[#70E5FA]/15'
                    }`}
                  >
                    {style.title}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 ax-glass-panel rounded-3xl p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 flex justify-center">
                  <div
                    className={`overflow-hidden rounded-2xl bg-[#F5F8FC] dark:bg-[#101E35] ${
                      activeStyle.treatAsWhiteStudio
                        ? 'bg-white p-5 border border-[#24517D]/12'
                        : ''
                    } ${
                      activeStyle.aspectClass === 'aspect-[3/4]'
                        ? 'w-full max-w-[340px] aspect-[3/4]'
                        : activeStyle.aspectClass === 'aspect-[16/9]'
                          ? 'w-full aspect-[16/9]'
                          : 'w-full aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={activeStyle.image}
                      alt={activeStyle.imageAlt}
                      className={`w-full h-full ${
                        activeStyle.treatAsWhiteStudio
                          ? 'object-cover brightness-110 contrast-95 rounded-xl'
                          : 'object-cover'
                      }`}
                      aspectClassName={activeStyle.aspectClass}
                      fallbackTitle={activeStyle.title}
                    />
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#101E35] dark:text-white">
                    {activeStyle.title}
                  </h4>
                  <p className="mt-3 text-base leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                    {activeStyle.description}
                  </p>

                  <div className="mt-7 pt-6 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15 space-y-4 text-sm">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#008FB8] dark:text-[#00C8F0]">
                        Visual Direction
                      </p>
                      <p className="mt-1 font-medium text-[#101E35] dark:text-white">
                        {activeStyle.lightingNote}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#008FB8] dark:text-[#00C8F0]">
                        Well Suited For
                      </p>
                      <p className="mt-1 font-medium text-[#101E35] dark:text-white">
                        {activeStyle.bestFor}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Human Models & Model Photography */}
      <section
        id="ai-human-models"
        className="py-24 lg:py-32 bg-white dark:bg-[#101E35] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Virtual Talent &amp; Product Presentation
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              AI Human Models &amp; Model Photography
            </h2>
            <p className="mt-4 text-base sm:text-[18px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
              Realistic AI-generated human models for showcasing products, clothing, and brands across
              catalogues, seasonal campaigns, and advertisements.
            </p>
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {GEN_AI_HUMAN_MODELS.map((model) => {
              const isSelected = model.id === activeModel.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => {
                    setSelectedModelId(model.id);
                    setModelVideoBeat(0);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35]'
                      : 'bg-[#F5F8FC] dark:bg-[#172B49] text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white border border-[#24517D]/10 dark:border-[#70E5FA]/15'
                  }`}
                >
                  {model.category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 ax-glass-panel rounded-3xl p-6 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <div className="flex justify-center p-1 bg-[#EAF4FA] dark:bg-[#101E35] rounded-xl mb-5 border border-[#24517D]/10 dark:border-[#70E5FA]/15">
                  <button
                    type="button"
                    onClick={() => setModelMediaMode('photo')}
                    className={`flex-1 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                      modelMediaMode === 'photo'
                        ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35]'
                        : 'text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white'
                    }`}
                  >
                    Model Photography
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setModelMediaMode('video');
                      setModelVideoBeat(0);
                    }}
                    className={`flex-1 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                      modelMediaMode === 'video'
                        ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35]'
                        : 'text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white'
                    }`}
                  >
                    Video Motion Preview
                  </button>
                </div>

                <div
                  className={`relative mx-auto overflow-hidden rounded-2xl bg-white dark:bg-[#101E35] ${
                    activeModel.aspectClass === 'aspect-[3/4]'
                      ? 'max-w-[380px] aspect-[3/4]'
                      : 'w-full aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={activeModel.image}
                    alt={activeModel.imageAlt}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      modelMediaMode === 'video'
                        ? modelVideoBeat === 1
                          ? 'scale-105'
                          : modelVideoBeat === 2
                            ? 'scale-110'
                            : 'scale-100'
                        : 'scale-100'
                    }`}
                    aspectClassName={activeModel.aspectClass}
                    fallbackTitle={activeModel.title}
                  />

                  {modelMediaMode === 'video' && (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101E35]/90 via-[#101E35]/20 to-transparent flex flex-col justify-end p-5 text-white">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#70E5FA]">
                        <Play className="w-3.5 h-3.5 fill-current text-[#00C8F0]" />
                        <span>Model Video Sequence</span>
                      </div>
                      <p className="mt-1 font-display text-base font-semibold">
                        {activeModel.videoBeats[modelVideoBeat]}
                      </p>
                    </div>
                  )}
                </div>

                {modelMediaMode === 'video' && (
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {activeModel.videoBeats.map((beat, idx) => (
                      <button
                        key={beat}
                        type="button"
                        onClick={() => setModelVideoBeat(idx)}
                        className={`px-2.5 py-2 rounded-xl text-left text-[11px] font-medium transition-colors ${
                          modelVideoBeat === idx
                            ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35]'
                            : 'bg-white dark:bg-[#172B49] text-[#4D627B] dark:text-[#A9C4D9]'
                        }`}
                      >
                        <span
                          className={`block font-semibold ${
                            modelVideoBeat === idx
                              ? 'text-[#00C8F0] dark:text-[#101E35]'
                              : 'text-[#008FB8] dark:text-[#00C8F0]'
                          }`}
                        >
                          Frame {idx + 1}
                        </span>
                        <span className="block truncate">{beat}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#008FB8] dark:text-[#00C8F0]">
                  {activeModel.category} · {activeModel.formats}
                </p>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#101E35] dark:text-white">
                  {activeModel.title}
                </h3>
                <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                  {activeModel.description}
                </p>

                <p className="mt-5 text-[15px] leading-relaxed text-[#101E35] dark:text-[#EAF4FA] bg-white/85 dark:bg-[#101E35]/75 border border-[#24517D]/10 dark:border-[#70E5FA]/15 rounded-2xl p-5">
                  Every production preserves original product packaging, garment colours, fabric
                  details, and design elements as accurately as possible.
                </p>

                <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {AI_MODEL_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] text-[#101E35] dark:text-[#EAF4FA]"
                    >
                      <Check
                        className="w-4 h-4 text-[#00C8F0] mt-1 shrink-0"
                        strokeWidth={2.2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact?division=ai-production&service=AI%20Human%20Models%20%26%20Model%20Photography"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-[15px] font-semibold ax-btn-primary rounded-xl transition-all whitespace-nowrap shrink-0"
                  >
                    Enquire for Model Photography
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advertising & Campaign Production */}
      <section
        id="advertising-campaigns"
        className="py-24 lg:py-32 bg-[#F5F8FC] dark:bg-[#172B49] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Multi-Format Brand Campaigns
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Advertising &amp; Campaign Production
            </h2>
            <p className="mt-4 text-base sm:text-[18px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
              Complete advertising visual sets crafted for brands, product launches, seasonal
              promotions, and digital marketing campaigns.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15 flex flex-col justify-between">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <SafeImage
                  src={BRAND_IMAGES.commercialCampaignGrid}
                  alt="Minimalist 3D illustration of layered brand advertising campaign canvases"
                  className="w-full h-full object-cover"
                  aspectClassName="aspect-[16/9]"
                  fallbackTitle="Commercial Brand Campaign"
                />
              </div>
              <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#008FB8] dark:text-[#00C8F0]">
                    Website Hero &amp; Campaign Suite
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#101E35] dark:text-white">
                    Unified campaign sets ready for digital placements and seasonal drops
                  </p>
                </div>
                <Link
                  to="/contact?division=ai-production&service=Advertising%20%26%20Campaign%20Production"
                  className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA] whitespace-nowrap shrink-0"
                >
                  <span>Discuss Campaign</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15 rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                  What We Deliver
                </h3>
                <ul className="mt-5 space-y-3">
                  {ADVERTISING_CAMPAIGN_DELIVERABLES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] text-[#101E35] dark:text-[#EAF4FA]"
                    >
                      <Check
                        className="w-4 h-4 text-[#00C8F0] mt-1 shrink-0"
                        strokeWidth={2.2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EAF4FA] dark:bg-[#172B49]">
                  <SafeImage
                    src={BRAND_IMAGES.commercialBeautyModels}
                    alt="Minimalist 3D beauty model and skincare bottle illustration"
                    className="w-full h-full object-cover"
                    aspectClassName="aspect-[4/3]"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EAF4FA] dark:bg-[#172B49]">
                  <SafeImage
                    src={BRAND_IMAGES.commercialFoodBeverage}
                    alt="Minimalist 3D beverage campaign illustration"
                    className="w-full h-full object-cover"
                    aspectClassName="aspect-[4/3]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial AI Video Production */}
      <section
        id="commercial-videos"
        className="py-24 lg:py-32 bg-white dark:bg-[#101E35] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Commercial Reels &amp; Brand Films
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Commercial AI Video Production
            </h2>
            <p className="mt-4 text-base sm:text-[18px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
              Videos crafted for products, human models, and commercial campaigns — formatted for
              social media reels, storefront highlights, and digital advertising.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="ax-glass-panel rounded-3xl p-7">
                <h3 className="font-display text-lg font-semibold text-[#101E35] dark:text-white mb-4">
                  Video Production Deliverables
                </h3>
                <ul className="space-y-2.5">
                  {COMMERCIAL_VIDEO_DELIVERABLES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] text-[#101E35] dark:text-[#EAF4FA]"
                    >
                      <Check
                        className="w-4 h-4 text-[#00C8F0] mt-1 shrink-0"
                        strokeWidth={2.2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                {PRODUCTION_VIDEO_CONCEPTS.map((video) => {
                  const isSelected = video.id === activeVideo.id;
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => {
                        setActiveVideoId(video.id);
                        setActiveFrameIndex(0);
                        setIsPlayingReel(false);
                      }}
                      className={`w-full text-left px-5 py-4 rounded-2xl transition-colors ${
                        isSelected
                          ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35] shadow-md'
                          : 'bg-[#F5F8FC] dark:bg-[#172B49] text-[#4D627B] dark:text-[#A9C4D9] hover:border-[#00C8F0]/40 border border-[#24517D]/10 dark:border-[#70E5FA]/15'
                      }`}
                    >
                      <span
                        className={`block text-xs font-medium ${
                          isSelected
                            ? 'text-[#00C8F0] dark:text-[#101E35]'
                            : 'text-[#008FB8] dark:text-[#00C8F0]'
                        }`}
                      >
                        {video.format}
                      </span>
                      <span
                        className={`block font-display text-base font-semibold mt-0.5 ${
                          isSelected
                            ? 'text-white dark:text-[#101E35]'
                            : 'text-[#101E35] dark:text-white'
                        }`}
                      >
                        {video.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 ax-glass-panel rounded-3xl p-5 sm:p-7">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-white dark:bg-[#101E35]">
                <SafeImage
                  src={activeVideo.previewImage}
                  alt={activeVideo.title}
                  className={`w-full h-full object-cover object-top transition-transform duration-700 ${
                    activeFrameIndex === 1
                      ? 'scale-105'
                      : activeFrameIndex === 2
                        ? 'scale-110'
                        : 'scale-100'
                  }`}
                  aspectClassName="aspect-[16/9]"
                  fallbackTitle={activeVideo.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101E35]/90 via-[#101E35]/25 to-transparent flex flex-col justify-between p-5 sm:p-7 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#70E5FA]">
                      {activeVideo.format}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsPlayingReel((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl ax-btn-primary text-xs font-semibold transition-all"
                    >
                      {isPlayingReel ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Play Storyboard</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold">
                      {activeVideo.frames[activeFrameIndex]}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#EAF4FA] max-w-xl">
                      {activeVideo.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeVideo.frames.map((frame, index) => (
                  <button
                    key={frame}
                    type="button"
                    onClick={() => {
                      setActiveFrameIndex(index);
                      setIsPlayingReel(false);
                    }}
                    className={`px-4 py-3 rounded-xl text-left text-xs font-medium transition-colors ${
                      activeFrameIndex === index
                        ? 'bg-[#101E35] text-white dark:bg-[#00C8F0] dark:text-[#101E35]'
                        : 'bg-white dark:bg-[#172B49] text-[#4D627B] dark:text-[#A9C4D9] hover:text-[#101E35] dark:hover:text-white'
                    }`}
                  >
                    <span
                      className={`block text-[11px] font-semibold tabular-nums ${
                        activeFrameIndex === index
                          ? 'text-[#00C8F0] dark:text-[#101E35]'
                          : 'text-[#008FB8] dark:text-[#00C8F0]'
                      }`}
                    >
                      Scene {index + 1}
                    </span>
                    <span className="block mt-0.5 leading-snug">{frame}</span>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15 flex items-center justify-between gap-4">
                <p className="text-xs text-[#4D627B] dark:text-[#A9C4D9]">
                  Delivered in vertical or widescreen formats tailored to your campaign placement.
                </p>
                <Link
                  to="/contact?division=ai-production&service=Commercial%20AI%20Video%20Production"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA] whitespace-nowrap shrink-0"
                >
                  <span>Request Video Production</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Photography & Portraits (3 subgroups) */}
      <section
        id="personal-photography"
        className="py-24 lg:py-32 bg-[#EAF4FA]/55 dark:bg-[#172B49] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Individual &amp; Family Moments
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Personal Photography &amp; Portraits
            </h2>
            <p className="mt-4 text-base sm:text-[18px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
              Creative personalised photography crafted from your existing photographs and
              thoughtfully directed custom scenes.
            </p>
          </Reveal>

          <div className="mt-12 ax-glass-panel rounded-3xl p-4 max-w-3xl mx-auto">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-white dark:bg-[#101E35]">
              <SafeImage
                src={BRAND_IMAGES.personalPortraits3d}
                alt="Minimalist 3D illustration of frosted portrait, family milestone, and couple frames"
                className="w-full h-full object-cover"
                aspectClassName="aspect-[16/9]"
                fallbackTitle="Personal Photography & Portraits"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {PERSONAL_PHOTOGRAPHY_GROUPS.map((group) => (
              <article
                key={group.id}
                className="flex flex-col justify-between p-8 sm:p-9 rounded-3xl bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15"
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                    {group.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#101E35] dark:text-[#EAF4FA]"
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
                    to={`/contact?division=ai-production&service=${encodeURIComponent(group.title)}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA] transition-colors"
                  >
                    <span>Enquire about {group.title}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Image & Art, Animation & Motion, and Image Enhancement */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#101E35] transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Visual Craft, Motion &amp; Refinement
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Creative Visuals, Animation &amp; Restoration
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7">
            <article
              id="creative-image-art"
              className="flex flex-col justify-between rounded-3xl ax-glass-panel overflow-hidden"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-white dark:bg-[#101E35]">
                  <SafeImage
                    src={BRAND_IMAGES.creativeArt3d}
                    alt="Minimalist 3D illustration of sculptural spheres and cyan glass ring"
                    className="w-full h-full object-cover"
                    aspectClassName="aspect-[4/3]"
                  />
                </div>
                <div className="p-8 sm:p-9 pb-0">
                  <h3 className="font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                    Creative Image &amp; Art Production
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                    Custom visual concepts, editorial artwork, and imaginative compositions beyond
                    standard product shoots or portraits.
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {CREATIVE_IMAGE_ART_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#101E35] dark:text-[#EAF4FA]"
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
              </div>
              <div className="p-8 sm:p-9 pt-6 mt-6 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15">
                <Link
                  to="/contact?division=ai-production&service=Creative%20Image%20%26%20Art%20Production"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA]"
                >
                  <span>Enquire</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            <article
              id="animation-motion"
              className="flex flex-col justify-between rounded-3xl ax-glass-panel overflow-hidden"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-white dark:bg-[#101E35]">
                  <SafeImage
                    src={BRAND_IMAGES.videoMotionAudio}
                    alt="Minimalist 3D illustration of frosted cinema prism and acoustic wave"
                    className="w-full h-full object-cover"
                    aspectClassName="aspect-[4/3]"
                  />
                </div>
                <div className="p-8 sm:p-9 pb-0">
                  <h3 className="font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                    Animation &amp; Motion Production
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                    Bringing still images, products, and creative concepts to life through fluid
                    visual sequences and motion graphics.
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {ANIMATION_MOTION_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#101E35] dark:text-[#EAF4FA]"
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
              </div>
              <div className="p-8 sm:p-9 pt-6 mt-6 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15">
                <Link
                  to="/contact?division=ai-production&service=Animation%20%26%20Motion%20Production"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA]"
                >
                  <span>Enquire</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            <article
              id="image-enhancement"
              className="flex flex-col justify-between rounded-3xl ax-glass-panel overflow-hidden"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-white dark:bg-[#101E35]">
                  <SafeImage
                    src={BRAND_IMAGES.imageRestoration3d}
                    alt="Minimalist 3D illustration of glass restoration lens revealing crisp cyan details"
                    className="w-full h-full object-cover"
                    aspectClassName="aspect-[4/3]"
                  />
                </div>
                <div className="p-8 sm:p-9 pb-0">
                  <h3 className="font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                    Image Enhancement &amp; Restoration
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                    Improve, restore, upscale, and refine existing photographs to prepare them for
                    commercial or personal presentation.
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {IMAGE_ENHANCEMENT_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#101E35] dark:text-[#EAF4FA]"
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
              </div>
              <div className="p-8 sm:p-9 pt-6 mt-6 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15">
                <Link
                  to="/contact?division=ai-production&service=Image%20Enhancement%20%26%20Restoration"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA]"
                >
                  <span>Enquire</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Music, Audio & Voice Production (3 subgroups) */}
      <section
        id="music-audio-voice"
        className="py-24 lg:py-32 bg-[#F5F8FC] dark:bg-[#172B49] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Sound, Voice &amp; Original Music
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Music, Audio &amp; Voice Production
            </h2>
            <p className="mt-4 text-base sm:text-[18px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
              Commercial voiceovers, custom brand music and sonic identity, plus personalised songs
              created for unforgettable life occasions.
            </p>
          </Reveal>

          <div className="mt-12 ax-glass-panel rounded-3xl p-4 max-w-3xl mx-auto">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-white dark:bg-[#101E35]">
              <SafeImage
                src={BRAND_IMAGES.videoMotionAudio}
                alt="Minimalist 3D illustration of translucent soundwaves and cyan play prism"
                className="w-full h-full object-cover"
                aspectClassName="aspect-[16/9]"
                fallbackTitle="Music, Audio & Voice Production"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {MUSIC_AUDIO_GROUPS.map((group) => (
              <article
                key={group.id}
                className="flex flex-col justify-between p-8 sm:p-9 rounded-3xl bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15"
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#101E35] dark:text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                    {group.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#101E35] dark:text-[#EAF4FA]"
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
                    to={`/contact?division=ai-production&service=${encodeURIComponent(group.title)}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:text-[#101E35] dark:hover:text-[#70E5FA]"
                  >
                    <span>Enquire about {group.title}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Production and Delivery Options (Capabilities, not separate services) */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#101E35] transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              Delivery Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              Production and Delivery Options
            </h2>
            <p className="mt-4 text-base sm:text-[18px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
              Built into every studio project so your images, videos, and audio files arrive ready for
              their exact destination — without treating resolutions as separate services.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESOLUTION_OPTIONS.map((tier) => (
              <div
                key={tier.code}
                className="ax-glass-panel rounded-3xl p-8 text-center"
              >
                <p className="font-display text-5xl font-bold ax-gradient-text tabular-nums">
                  {tier.code}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#101E35] dark:text-white">
                  {tier.label}
                </h3>
                <p className="mt-2 text-[15px] text-[#4D627B] dark:text-[#A9C4D9]">
                  {tier.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 ax-glass-panel rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <h3 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                Formats Tailored to Where You Publish
              </h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PRODUCTION_DELIVERY_CAPABILITIES.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2 text-sm text-[#101E35] dark:text-[#EAF4FA]"
                  >
                    <Check
                      className="w-4 h-4 text-[#00C8F0] mt-0.5 shrink-0"
                      strokeWidth={2.2}
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 flex flex-wrap sm:flex-nowrap items-end justify-start lg:justify-end gap-5">
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-12 rounded-md border-2 border-[#24517D]/50 dark:border-[#70E5FA]/40 bg-white dark:bg-[#101E35]" />
                <span className="text-[11px] font-medium text-[#4D627B] dark:text-[#A9C4D9] tabular-nums">
                  3:4 Portrait
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-11 h-11 rounded-md border-2 border-[#24517D]/50 dark:border-[#70E5FA]/40 bg-white dark:bg-[#101E35]" />
                <span className="text-[11px] font-medium text-[#4D627B] dark:text-[#A9C4D9] tabular-nums">
                  1:1 Square
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-14 h-10 rounded-md border-2 border-[#24517D]/50 dark:border-[#70E5FA]/40 bg-white dark:bg-[#101E35]" />
                <span className="text-[11px] font-medium text-[#4D627B] dark:text-[#A9C4D9] tabular-nums">
                  4:3 Studio
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-16 h-9 rounded-md border-2 border-[#00C8F0] bg-[#EAF4FA] dark:bg-[#00C8F0]/20" />
                <span className="text-[11px] font-semibold text-[#101E35] dark:text-white tabular-nums">
                  16:9 Wide
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Process */}
      <section className="py-24 lg:py-32 bg-[#EAF4FA]/55 dark:bg-[#172B49] transition-colors">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#008FB8] dark:text-[#00C8F0]">
              How We Deliver
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#101E35] dark:text-white">
              From Reference to Final Asset.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full p-8 rounded-3xl bg-white dark:bg-[#101E35]/85 border border-[#24517D]/10 dark:border-[#70E5FA]/15">
                  <div className="w-8 h-1 rounded-full bg-gradient-to-r from-[#00C8F0] to-[#39D9FF] mb-4" />
                  <h3 className="font-display text-xl font-semibold text-[#101E35] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        items={productionFaqs}
        heading="AI Production Studio Questions"
        description="Answers covering commercial photography, AI human models, video reels, personal photography, audio, and delivery formats."
        background="white"
      />

      {/* Lightbox Preview Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          className="fixed inset-0 z-50 bg-[#101E35]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="bg-white dark:bg-[#172B49] border border-[#24517D]/15 dark:border-[#70E5FA]/20 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#24517D]/12 dark:border-[#70E5FA]/15">
              <div>
                <p className="text-xs text-[#008FB8] dark:text-[#00C8F0]">{lightboxImage.subtitle}</p>
                <h3 className="font-display text-lg font-semibold text-[#101E35] dark:text-white">
                  {lightboxImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="w-9 h-9 rounded-xl bg-[#F5F8FC] dark:bg-[#101E35] flex items-center justify-center text-[#101E35] dark:text-white hover:bg-[#EAF4FA] dark:hover:bg-[#24517D]/50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#F5F8FC] dark:bg-[#101E35] p-5 flex items-center justify-center max-h-[68vh]">
              <div className="w-full max-w-[600px] aspect-[4/3] rounded-2xl overflow-hidden bg-white dark:bg-[#172B49] flex items-center justify-center">
                <SafeImage
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  className="w-full h-full object-contain"
                  aspectClassName="aspect-[4/3]"
                />
              </div>
            </div>
            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#24517D]/12 dark:border-[#70E5FA]/15">
              <span className="text-xs text-[#4D627B] dark:text-[#A9C4D9]">
                Available in HD, 2K, and 4K delivery options
              </span>
              <Link
                to={`/contact?division=ai-production&service=${encodeURIComponent(
                  lightboxImage.serviceParam
                )}`}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold ax-btn-primary rounded-xl whitespace-nowrap shrink-0"
              >
                Enquire About Similar Visuals
              </Link>
            </div>
          </div>
        </div>
      )}

      <ProjectCtaSection
        heading="Ready to Create Something Visual?"
        description="Whether you are launching a skincare brand, presenting clothing on realistic AI models, planning a commercial campaign, or crafting personal photography and audio, AXIOZENT is ready to help."
        divisionParam="ai-production"
      />
    </div>
  );
}
