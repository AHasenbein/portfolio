import { useEffect, useState } from 'react';
import { PROFILE, RESEARCH_URL } from '../content';
import { getTheme, setTheme } from '../theme';

// `mobile` links stay visible on small screens; the rest appear from the sm breakpoint.
const LINKS = [
  { href: '#experience', label: 'Experience', mobile: true },
  { href: '#work', label: 'Work', mobile: true },
  { href: RESEARCH_URL, label: 'Research' },
  { href: '#about', label: 'About' },
];

function ThemeToggle() {
  const [theme, setThemeState] = useState(getTheme);
  const light = theme === 'light';

  const toggle = () => {
    const next = light ? 'dark' : 'light';
    setTheme(next);
    setThemeState(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
      title={light ? 'Dark mode' : 'Light mode'}
      className="flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-bright/[0.06] hover:text-fg"
    >
      {light ? (
        // Moon: shown in light mode, switches to dark.
        <svg viewBox="0 0 16 16" aria-hidden="true" className="h-[15px] w-[15px]">
          <path d="M13.5 9.6A5.75 5.75 0 0 1 6.4 2.5a5.75 5.75 0 1 0 7.1 7.1Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      ) : (
        // Sun: shown in dark mode, switches to light.
        <svg viewBox="0 0 16 16" aria-hidden="true" className="h-[15px] w-[15px]">
          <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M8 1.25v1.5M8 13.25v1.5M1.25 8h1.5M13.25 8h1.5M3.2 3.2l1.06 1.06M11.74 11.74l1.06 1.06M3.2 12.8l1.06-1.06M11.74 4.26l1.06-1.06"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 border-b ${
        scrolled ? 'bg-ink/70 backdrop-blur-xl backdrop-saturate-150 border-line' : 'bg-transparent border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6" aria-label="Primary">
        <a href="#top" className="shrink-0 font-display text-[15px] font-semibold tracking-[-0.01em] text-fg">
          <span className="sm:hidden" aria-hidden="true">AH</span>
          <span className="sr-only sm:not-sr-only">{PROFILE.name}</span>
        </a>
        <div className="flex items-center gap-4 text-[13px] text-muted sm:gap-6">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`transition-colors hover:text-fg ${l.mobile ? '' : 'hidden sm:inline'}`}
            >
              {l.label}
            </a>
          ))}
          {PROFILE.resume && (
            <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">
              Résumé
            </a>
          )}
          <ThemeToggle />
          <a
            href="#contact"
            className="rounded-full bg-fg px-3.5 py-1 text-[13px] font-medium text-ink transition-opacity hover:opacity-85"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
