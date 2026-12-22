import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stepWidthRef = useRef(360);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const measureStepWidth = useCallback(() => {
    const firstCard = trackRef.current?.querySelector<HTMLElement>('[data-skill-card]');
    if (firstCard) {
      stepWidthRef.current = firstCard.getBoundingClientRect().width + 16;
    }
  }, []);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: index * stepWidthRef.current, behavior: 'smooth' });
  };

  const advance = useCallback((direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (direction === 1 && el.scrollLeft >= maxScroll - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: direction * stepWidthRef.current, behavior: 'smooth' });
    }
  }, []);

  // Measure card step width once and on resize (zero layout thrashing while scrolling)
  useEffect(() => {
    measureStepWidth();
    window.addEventListener('resize', measureStepWidth, { passive: true });
    return () => window.removeEventListener('resize', measureStepWidth);
  }, [measureStepWidth]);

  // rAF-throttled scroll indicator update
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const maxScroll = el.scrollWidth - el.clientWidth;
        const next =
          el.scrollLeft >= maxScroll - 8
            ? SKILL_GROUPS.length - 1
            : Math.min(SKILL_GROUPS.length - 1, Math.round(el.scrollLeft / stepWidthRef.current));
        setActiveIndex((prev) => (prev === next ? prev : next));
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Pause auto-scroll when scrolled off-screen
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => setIsVisible(entries[0]?.isIntersecting ?? false),
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Auto-advance only while visible, unpaused, unfocused, and tab is active
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isVisible || isPaused || isHovered || isFocused || prefersReduced) return;

    let timer = 0;
    const start = () => {
      if (!document.hidden && !timer) {
        timer = window.setInterval(() => advance(1), 3600);
      }
    };
    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = 0;
      }
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [isVisible, isPaused, isHovered, isFocused, advance]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="pt-24 sm:pt-28"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-black leading-[0.94] tracking-[-0.04em] text-ink [text-wrap:balance]">
                Skills &amp;{' '}
                <span className="font-acc text-[1.12em] text-acid">Stack</span>
              </h2>
              <p className="mt-3 max-w-[50ch] text-muted">
                Technical skills listed directly from my resume.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume auto scroll' : 'Pause auto scroll'}
                className="btn-smooth inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-acid hover:text-acid"
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => advance(-1)}
                aria-label="Previous skill group"
                className="btn-smooth inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-acid hover:text-acid"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => advance(1)}
                aria-label="Next skill group"
                className="btn-smooth inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-acid hover:text-acid"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            tabIndex={0}
            aria-label="Skills carousel"
            className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          >
            {SKILL_GROUPS.map((group, index) => (
              <article
                key={group.id}
                data-skill-card
                className={`w-[86%] shrink-0 snap-start rounded-[26px] border p-6 transition-colors duration-200 sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)] ${
                  activeIndex === index
                    ? 'border-acid bg-surface'
                    : 'border-line bg-surface hover:border-line-strong'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-ink">
                    {group.title}
                  </h3>
                  {group.note && (
                    <span className="text-xs font-medium text-acid whitespace-nowrap">
                      {group.note}
                    </span>
                  )}
                </div>

                <ul className="mt-5 divide-y divide-line border-t border-line">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={`flex items-center justify-between py-2.5 text-sm font-medium ${
                        item.learning ? 'text-acid' : 'text-ink/90'
                      }`}
                    >
                      <span>{item.name}</span>
                      {item.learning && <span className="text-xs text-acid/80">Active</span>}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2" role="tablist" aria-label="Skill group slides">
            {SKILL_GROUPS.map((group, index) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-label={`Go to ${group.title}`}
                onClick={() => scrollToIndex(index)}
                className={`h-2 rounded-full transition-[width,background-color] duration-200 active:scale-90 ${
                  activeIndex === index ? 'w-8 bg-acid' : 'w-2 bg-line-strong hover:bg-muted'
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
