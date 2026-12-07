import { useEffect, useState } from 'react';
import { PROFILE } from '../content';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: 'https://research.alexhasenbein.com', label: 'Research' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
];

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
      <nav className="mx-auto flex h-12 max-w-6xl items-center justify-between px-6" aria-label="Primary">
        <a href="#top" className="font-display text-[15px] font-semibold tracking-[-0.01em] text-fg">
          {PROFILE.name}
        </a>
        <div className="flex items-center gap-6 text-[13px] text-muted">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hidden transition-colors hover:text-fg sm:inline">
              {l.label}
            </a>
          ))}
          {PROFILE.resume && (
            <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">
              Résumé
            </a>
          )}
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
