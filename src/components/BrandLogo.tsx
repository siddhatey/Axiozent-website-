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
  const heightClass =
    size === 'sm' ? 'h-5' : size === 'lg' ? 'h-8 sm:h-9' : 'h-6 sm:h-[26px]';

  return (
    <Link
      to="/"
      className={`inline-flex items-center whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C8F0] rounded-md ${className}`}
      aria-label="AXIOZENT Home"
    >
      {iconOnly ? (
        <img
          src="/brand/axiozent-icon.svg"
          alt="AXIOZENT"
          className={`${heightClass} w-auto transition-transform duration-200 group-hover:scale-105`}
        />
      ) : forceDark ? (
        <img
          src="/brand/axiozent-logo-dark.svg"
          alt="AXIOZENT"
          className={`${heightClass} w-auto transition-opacity duration-200 group-hover:opacity-90`}
        />
      ) : (
        <>
          <img
            src="/brand/axiozent-logo.svg"
            alt="AXIOZENT"
            className={`${heightClass} w-auto block dark:hidden transition-opacity duration-200 group-hover:opacity-90`}
          />
          <img
            src="/brand/axiozent-logo-dark.svg"
            alt="AXIOZENT"
            className={`${heightClass} w-auto hidden dark:block transition-opacity duration-200 group-hover:opacity-90`}
          />
        </>
      )}
    </Link>
  );
}
