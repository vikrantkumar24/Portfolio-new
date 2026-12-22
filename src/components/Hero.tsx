import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MARQUEE_ITEMS, PROFILE } from '../data/portfolio';

interface HeroProps {
  publicRepos: number;
}

export function Hero({ publicRepos }: HeroProps) {
  const posterRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [marqueePaused, setMarqueePaused] = useState(false);

  // Pause offscreen marquee animation to save GPU cycles
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setMarqueePaused(!entries[0]?.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Subtle GPU-only pointer depth shift inside the cover poster (no React re-renders)
  useEffect(() => {
    const poster = posterRef.current;
    const photo = photoRef.current;
    const title = titleRef.current;
    if (!poster || !photo || !title) return;

    const canParallax =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canParallax) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const apply = () => {
      rafId = 0;
      photo.style.transform = `translate3d(${targetX * 8}px, ${targetY * 5}px, 0)`;
      title.style.transform = `translate3d(${targetX * -5}px, ${targetY * -3}px, 0)`;
    };

    const handleMove = (e: PointerEvent) => {
      const rect = poster.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    poster.addEventListener('pointermove', handleMove, { passive: true });
    poster.addEventListener('pointerleave', handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      poster.removeEventListener('pointermove', handleMove);
      poster.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  const facts = [
    { label: 'Public GitHub repos', value: String(publicRepos) },
    { label: 'Hackathons shipped', value: '2 · NASA & CodeUtsava' },
    { label: 'AnimeXStream reach', value: '500+ users' },
    { label: 'NIT Raipur', value: 'B.Tech IT · 2026–2030' },
  ];

  return (
    <section className="pt-24 pb-8 sm:pt-28 lg:pt-32">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8">
        {/* Full-width acid-lime magazine cover poster */}
        <div
          ref={posterRef}
          className="relative overflow-hidden rounded-[28px] bg-acid px-5 pt-5 pb-5 text-obsidian sm:rounded-[34px] sm:px-8 sm:pt-7 sm:pb-8 lg:flex lg:min-h-[540px] lg:flex-col lg:justify-between lg:px-10 lg:py-8 xl:min-h-[580px]"
        >
          {/* Editorial header strip */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-obsidian/20 pb-3.5 text-xs font-semibold tracking-tight text-obsidian/80 sm:text-sm">
            <span>Information Technology · NIT Raipur</span>
            <span>{PROFILE.location} · Class of 2030</span>
          </div>

          {/* Monumental stacked display name */}
          <div
            ref={titleRef}
            className="relative z-20 mt-6 transition-transform duration-300 ease-out sm:mt-8 lg:my-auto lg:max-w-[66%] lg:py-8"
          >
            <h1 className="font-display text-[clamp(3.6rem,11.5vw,8.6rem)] font-black leading-[0.83] tracking-[-0.055em] text-obsidian">
              <span className="block">{PROFILE.firstName}</span>
              <span className="block pl-2 font-acc text-[1.12em] leading-[0.82] tracking-[-0.02em] text-obsidian sm:pl-10 lg:pl-14">
                {PROFILE.lastName}
              </span>
            </h1>
          </div>

          {/* Bottom editorial lead & actions */}
          <div className="relative z-20 mt-6 border-t border-obsidian/20 pt-5 lg:mt-0 lg:max-w-[58%]">
            <p className="max-w-[44ch] text-[0.95rem] font-semibold leading-snug text-obsidian sm:text-[1.05rem]">
              {PROFILE.role}
            </p>
            <p className="mt-1.5 max-w-[48ch] text-sm leading-relaxed text-obsidian/75">
              Building full-stack campus software, telemetry systems, and real-time web apps — from hackathon sprint to live deployment.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="btn-smooth inline-flex min-h-[44px] items-center justify-center rounded-full bg-obsidian px-6 py-2.5 text-sm font-bold text-acid whitespace-nowrap shrink-0 hover:bg-surface-raised"
              >
                Explore work
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn btn-smooth inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-obsidian/35 px-6 py-2.5 text-sm font-semibold text-obsidian whitespace-nowrap shrink-0 hover:border-obsidian hover:bg-obsidian/5"
              >
                GitHub profile
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Single transparent cutout anchored flush bottom-right (no floating cropped edges) */}
          <img
            ref={photoRef}
            src={PROFILE.photo}
            alt={PROFILE.photoAlt}
            width={800}
            height={800}
            decoding="async"
            fetchPriority="high"
            className="pointer-events-none ml-auto -mr-5 -mb-5 mt-3 block h-[290px] w-auto max-w-none select-none object-contain transition-transform duration-300 ease-out sm:-mr-8 sm:-mb-8 sm:h-[360px] lg:absolute lg:-right-3 lg:-bottom-2 lg:z-10 lg:m-0 lg:h-[90%] xl:h-[97%]"
          />
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-b border-line pb-6 sm:mt-10 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-xs font-medium text-muted">{fact.label}</dt>
              <dd className="mt-1 font-display text-lg font-bold tracking-tight text-ink tabular-nums sm:text-xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Inverted dark marquee ribbon with acid-lime type to balance the bold lime cover */}
      <div
        ref={marqueeRef}
        data-paused={marqueePaused ? 'true' : 'false'}
        className="marquee-wrap mt-10 -mx-4 overflow-hidden border-y border-line bg-surface py-3.5 text-acid -rotate-1 sm:mt-12"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center font-display text-base font-extrabold tracking-tight whitespace-nowrap sm:text-xl"
            >
              <span className="px-6 sm:px-8">{item}</span>
              <span className="text-muted">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
