import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = ['work', 'hackathons', 'experience', 'journey', 'skills', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:pt-4 pointer-events-none">
      <a
        href="#main"
        className="pointer-events-auto sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-full focus:bg-acid focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-obsidian"
      >
        Skip to content
      </a>

      <div
        className={`pointer-events-auto mx-auto flex w-full max-w-[820px] items-center justify-between gap-8 rounded-full border py-2 pl-5 pr-2 transition-colors duration-200 ${
          scrolled
            ? 'border-line-strong bg-[#141414]'
            : 'border-line bg-[#141414]/95'
        }`}
      >
        <a
          href="#top"
          className="font-display text-sm font-extrabold tracking-tight text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-acid sm:text-base"
        >
          {PROFILE.name}
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-acid' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-acid transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className="btn-smooth inline-flex h-9 items-center justify-center rounded-full bg-acid px-4 text-sm font-bold text-obsidian whitespace-nowrap shrink-0 hover:bg-ink"
          >
            Contact
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="btn-smooth inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:border-acid hover:text-acid md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        className={`accordion-panel pointer-events-auto mx-auto mt-2 w-full max-w-[820px] md:hidden ${
          menuOpen ? '' : 'pointer-events-none'
        }`}
        data-open={menuOpen ? 'true' : 'false'}
        aria-hidden={!menuOpen}
      >
        <div className="accordion-inner">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 rounded-2xl border border-line bg-[#141414] p-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface-raised hover:text-acid"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
