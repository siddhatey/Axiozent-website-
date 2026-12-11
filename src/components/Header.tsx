import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, ChevronDown, Sun, Moon } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useTheme } from '../context/ThemeContext';
import { DIVISION_OVERVIEW_CATEGORIES } from '../data/servicesData';

const CENTER_LINKS = [
  { label: 'Home', path: '/' },
  {
    label: 'AI Production Studio',
    path: '/ai-production',
    summary: 'Commercial photography, AI human models, campaigns, video & audio.',
    highlights: DIVISION_OVERVIEW_CATEGORIES['ai-production'].slice(0, 6),
  },
  {
    label: 'Digital Solutions',
    path: '/digital-solutions',
    summary: 'Websites, online stores, web & mobile apps, dashboards & SEO/AEO/GEO.',
    highlights: DIVISION_OVERVIEW_CATEGORIES['digital-solutions'].slice(0, 6),
  },
  {
    label: 'AI & Automation',
    path: '/ai-automation',
    summary: 'Custom AI agents, support assistants & connected business workflows.',
    highlights: DIVISION_OVERVIEW_CATEGORIES['ai-automation'].slice(0, 6),
  },
  { label: 'About Us', path: '/about' },
  { label: 'Insights', path: '/insights' },
] as const;

const MOBILE_ALL_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'AI Production Studio', path: '/ai-production' },
  { label: 'Digital Solutions', path: '/digital-solutions' },
  { label: 'AI & Automation', path: '/ai-automation' },
  { label: 'About Us', path: '/about' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact', path: '/contact' },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdownPath, setOpenDropdownPath] = useState<string | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdownPath(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdownPath(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenDropdown = (path: string) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdownPath(path);
  };

  const handleCloseDropdown = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdownPath(null);
    }, 120);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ax-glass-nav transition-colors duration-200"
      />
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <BrandLogo />

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-medium text-[#4D627B] dark:text-[#A9C4D9]"
        >
          {CENTER_LINKS.map((item) => {
            const hasDropdown = 'highlights' in item;
            const isOpen = openDropdownPath === item.path;

            if (!hasDropdown) {
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#101E35] dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C8F0] rounded-sm ${
                      isActive
                        ? 'text-[#101E35] dark:text-white font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#00C8F0]'
                        : ''
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            }

            return (
              <div
                key={item.path}
                className="relative"
                onMouseEnter={() => handleOpenDropdown(item.path)}
                onMouseLeave={handleCloseDropdown}
              >
                <NavLink
                  to={item.path}
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  onFocus={() => handleOpenDropdown(item.path)}
                  className={({ isActive }) =>
                    `relative inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#101E35] dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C8F0] rounded-sm ${
                      isActive
                        ? 'text-[#101E35] dark:text-white font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#00C8F0]'
                        : ''
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#00C8F0]' : 'opacity-65'
                    }`}
                  />
                </NavLink>

                {isOpen && (
                  <div
                    onMouseEnter={() => handleOpenDropdown(item.path)}
                    onMouseLeave={handleCloseDropdown}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px] z-50"
                  >
                    <div className="ax-glass-dropdown rounded-2xl p-5">
                      <p className="font-display text-sm font-semibold text-[#101E35] dark:text-white">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4D627B] dark:text-[#A9C4D9]">
                        {item.summary}
                      </p>
                      <div className="mt-3.5 pt-3 border-t border-[#101E35]/10 dark:border-[#70E5FA]/15 grid grid-cols-1 gap-1">
                        {item.highlights.map((h) => (
                          <Link
                            key={h}
                            to={item.path}
                            onClick={() => setOpenDropdownPath(null)}
                            className="flex items-center justify-between text-xs px-2.5 py-1.5 -mx-2.5 rounded-lg text-[#101E35] dark:text-[#EAF4FA] hover:bg-white/60 dark:hover:bg-[#24517D]/50 hover:text-[#008FB8] dark:hover:text-[#00C8F0] transition-colors"
                          >
                            <span>{h}</span>
                            <ChevronRight className="w-3.5 h-3.5 text-[#00C8F0]" />
                          </Link>
                        ))}
                      </div>
                      <Link
                        to={item.path}
                        onClick={() => setOpenDropdownPath(null)}
                        className="mt-3.5 pt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#008FB8] dark:text-[#00C8F0] hover:underline"
                      >
                        <span>Explore {item.label}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#EAF4FA]/80 dark:bg-[#172B49]/90 border border-[#24517D]/15 dark:border-[#70E5FA]/20 text-[#101E35] dark:text-[#70E5FA] hover:border-[#00C8F0] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00C8F0]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold rounded-xl ax-btn-primary transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00C8F0]"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#101E35] dark:text-white hover:bg-[#EAF4FA] dark:hover:bg-[#172B49] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden relative z-10 bg-white/80 dark:bg-[#101E35]/80 backdrop-blur-2xl border-b border-[#101E35]/10 dark:border-[#70E5FA]/15 px-5 sm:px-8 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {MOBILE_ALL_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EAF4FA] dark:bg-[#172B49] text-[#101E35] dark:text-white font-semibold'
                      : 'text-[#4D627B] dark:text-[#A9C4D9] hover:bg-[#F5F8FC] dark:hover:bg-[#172B49]/60 hover:text-[#101E35] dark:hover:text-white'
                  }`
                }
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-[#00C8F0]" />
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
