import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { AmbientCyanBackdrop } from './MotionPrimitives';

interface ProjectCtaSectionProps {
  heading?: string;
  description?: string;
  divisionParam?: string;
}

export function ProjectCtaSection({
  heading = "Have an Idea? Let's Make It Happen.",
  description = "Whether you need creative production, a digital solution or intelligent automation, let's discuss what you have in mind.",
  divisionParam,
}: ProjectCtaSectionProps) {
  const contactUrl = divisionParam
    ? `/contact?division=${encodeURIComponent(divisionParam)}`
    : '/contact';

  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-[#101E35] transition-colors">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#101E35] via-[#172B49] to-[#24517D] px-6 py-14 sm:px-14 sm:py-20 text-center border border-[#70E5FA]/20 shadow-[0_28px_70px_-24px_rgba(16,30,53,0.45)]">
          <AmbientCyanBackdrop variant="dark" />
          <div className="relative z-10">
            <img
              src="/assets/aistudio/full-size-logo_92c33ad2.png"
              alt=""
              aria-hidden="true"
              className="w-10 h-10 mx-auto mb-5 object-contain [filter:drop-shadow(0_0_1px_rgba(234,244,250,0.75))_drop-shadow(0_0_12px_rgba(0,200,240,0.4))]"
            />
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-3xl mx-auto">
              {heading}
            </h2>
            <p className="mt-4 text-base sm:text-[18px] leading-relaxed text-[#A9C4D9] max-w-2xl mx-auto">
              {description}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to={contactUrl}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold ax-btn-primary rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00C8F0]"
              >
                <span>Contact Us</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
