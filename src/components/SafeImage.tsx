import { useState } from 'react';
import {
  CommercialSvgIllustration,
  SvgIllustrationId,
} from './CommercialSvgIllustration';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectClassName?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  aspectClassName = 'aspect-[4/3]',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (src && src.startsWith('svg:')) {
    const svgId = src.replace('svg:', '') as SvgIllustrationId;
    return <CommercialSvgIllustration id={svgId} className={className} />;
  }

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F5F8FC] via-[#EAF4FA] to-[#DDEAF5] dark:from-[#101E35] dark:via-[#172B49] dark:to-[#24517D]/60 text-[#4D627B] dark:text-[#A9C4D9] p-6 text-center ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <img
          src="/assets/aistudio/full-size-logo_92c33ad2.png"
          alt=""
          aria-hidden="true"
          className="w-8 h-8 mb-2.5 object-contain opacity-95 dark:[filter:drop-shadow(0_0_1px_rgba(234,244,250,0.7))]"
        />
        <span className="font-display text-sm font-medium text-[#101E35] dark:text-white max-w-[22ch]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
