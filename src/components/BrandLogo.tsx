import { Link } from 'react-router-dom';

interface BrandLogoProps {
  className?: string;
  forceDark?: boolean;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({
  className = '',
  forceDark = false,
  iconOnly = false,
  size = 'md',
}: BrandLogoProps) {
  const iconHeightClass =
    size === 'sm' ? 'h-6' : size === 'lg' ? 'h-9 sm:h-10' : 'h-7 sm:h-8';
  const textSizeClass =
    size === 'sm'
      ? 'text-[15px]'
      : size === 'lg'
        ? 'text-[20px] sm:text-[22px]'
        : 'text-[17px] sm:text-[19px]';

  const darkEdgeFilter = forceDark
    ? '[filter:drop-shadow(0_0_1px_rgba(234,244,250,0.75))_drop-shadow(0_0_10px_rgba(0,200,240,0.35))]'
    : 'dark:[filter:drop-shadow(0_0_1px_rgba(234,244,250,0.75))_drop-shadow(0_0_10px_rgba(0,200,240,0.35))]';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C8F0] rounded-md ${className}`}
      aria-label="AXIOZENT Home"
    >
      <img
        src="/assets/aistudio/full-size-logo_92c33ad2.png"
        alt={iconOnly ? 'AXIOZENT' : ''}
        aria-hidden={iconOnly ? undefined : true}
        loading="eager"
        decoding="async"
        className={`${iconHeightClass} w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] ${darkEdgeFilter}`}
      />
      {!iconOnly && (
        <span
          className={`font-display font-bold tracking-[0.12em] uppercase leading-none transition-colors duration-200 ${textSizeClass} ${
            forceDark ? 'text-white' : 'text-[#101E35] dark:text-white'
          }`}
        >
          AXIOZENT
        </span>
      )}
    </Link>
  );
}
