import { useEffect, useRef } from 'react';
import { JOURNEY } from '../data/portfolio';
import { Reveal } from './Reveal';

function buildRoadPath(points: Array<{ x: number; y: number }>, isDesktop: boolean): string {
  if (points.length === 0) return '';

  const lead = isDesktop ? 42 : 28;
  const first = points[0];
  const last = points[points.length - 1];

  // Subtle entry bend leading into step 01
  const entryX = isDesktop ? first.x + 28 : first.x;
  const entryY = first.y - lead;
  let d = `M ${entryX} ${entryY} C ${entryX} ${entryY + lead * 0.55}, ${first.x} ${first.y - lead * 0.45}, ${first.x} ${first.y}`;

  // Smooth vertical S-curve connecting each consecutive milestone pin
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const midY = (p1.y + p2.y) / 2;
    d += ` C ${p1.x} ${midY}, ${p2.x} ${midY}, ${p2.x} ${p2.y}`;
  }

  // Subtle exit bend flowing past the current milestone
  const exitX = isDesktop ? last.x - 28 : last.x;
  const exitY = last.y + lead;
  d += ` C ${last.x} ${last.y + lead * 0.45}, ${exitX} ${exitY - lead * 0.55}, ${exitX} ${exitY}`;

  return d;
}

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const shoulderRef = useRef<SVGPathElement>(null);
  const surfaceRef = useRef<SVGPathElement>(null);
  const dashesRef = useRef<SVGPathElement>(null);
  const progressRef = useRef<SVGPathElement>(null);
  const pathLengthRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const svg = svgRef.current;
    const shoulder = shoulderRef.current;
    const surface = surfaceRef.current;
    const dashes = dashesRef.current;
    const progress = progressRef.current;
    if (!container || !svg || !shoulder || !surface || !dashes || !progress) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let listening = false;

    const updateScrollProgress = () => {
      rafId = 0;
      const totalLength = pathLengthRef.current;
      if (totalLength <= 0) return;
      if (prefersReduced) {
        progress.style.strokeDashoffset = '0';
        return;
      }
      const rect = container.getBoundingClientRect();
      if (rect.height <= 0) return;
      const raw = (window.innerHeight * 0.68 - rect.top) / rect.height;
      const clamped = Math.max(0, Math.min(1, raw));
      progress.style.strokeDashoffset = String(totalLength * (1 - clamped));
    };

    const rebuildPath = () => {
      const box = container.getBoundingClientRect();
      if (box.width <= 0 || box.height <= 0) return;

      const nodes = Array.from(container.querySelectorAll<HTMLElement>('[data-road-node]'));
      const points = nodes.map((node) => {
        const r = node.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 - box.left,
          y: r.top + r.height / 2 - box.top,
        };
      });

      const d = buildRoadPath(points, window.innerWidth >= 1024);
      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
      svg.setAttribute('width', String(box.width));
      svg.setAttribute('height', String(box.height));

      shoulder.setAttribute('d', d);
      surface.setAttribute('d', d);
      dashes.setAttribute('d', d);
      progress.setAttribute('d', d);

      const len = progress.getTotalLength();
      pathLengthRef.current = len;
      progress.style.strokeDasharray = `${len} ${len}`;
      updateScrollProgress();
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScrollProgress);
    };

    rebuildPath();

    const resizeObserver = new ResizeObserver(rebuildPath);
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const active = entries[0]?.isIntersecting ?? false;
        if (active && !listening && !prefersReduced) {
          listening = true;
          updateScrollProgress();
          window.addEventListener('scroll', onScroll, { passive: true });
        } else if (!active && listening) {
          listening = false;
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
          window.removeEventListener('scroll', onScroll);
        }
      },
      { rootMargin: '200px 0px 200px 0px' }
    );

    visibilityObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (listening) window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section id="journey" className="pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 sm:mb-14">
            <h2 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-black leading-[0.94] tracking-[-0.04em] text-ink [text-wrap:balance]">
              My <span className="font-acc text-[1.12em] text-acid">Journey</span>
            </h2>
            <p className="mt-3 max-w-[52ch] text-muted">
              From writing my first HTML tags in middle school to shipping full-stack platforms at NIT Raipur.
            </p>
          </div>

          <div ref={containerRef} className="relative py-8 sm:py-10">
            {/* Winding S-curve road SVG drawn dynamically through every milestone pin */}
            <svg
              ref={svgRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              fill="none"
            >
              {/* Road shoulder */}
              <path
                ref={shoulderRef}
                stroke="#2c2c28"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-[22] lg:stroke-[36]"
              />
              {/* Asphalt road surface */}
              <path
                ref={surfaceRef}
                stroke="#141414"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-[17] lg:stroke-[30]"
              />
              {/* Dashed center lane markings */}
              <path
                ref={dashesRef}
                stroke="#4a4a44"
                strokeDasharray="7 12"
                strokeLinecap="round"
                className="stroke-[1.5] lg:stroke-[2]"
              />
              {/* Scroll-lit acid-lime route line (direct DOM strokeDashoffset) */}
              <path
                ref={progressRef}
                stroke="#d4ff3f"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-[3.5] lg:stroke-[5]"
              />
            </svg>

            <ol className="relative z-10 space-y-6 sm:space-y-8 lg:space-y-10">
              {JOURNEY.map((step, index) => {
                const isLeft = index % 2 === 0;
                const stepNum = String(index + 1).padStart(2, '0');
                return (
                  <li
                    key={step.title}
                    className="group relative grid grid-cols-1 items-center pl-14 sm:pl-16 lg:grid-cols-[minmax(0,1fr)_180px_minmax(0,1fr)] lg:pl-0"
                  >
                    {/* Connector stem linking card edge to road pin */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 hidden h-[2px] -translate-y-1/2 transition-colors duration-200 lg:block ${
                        step.isCurrent ? 'bg-acid' : 'bg-line-strong group-hover:bg-acid/70'
                      } ${
                        isLeft
                          ? 'left-[calc(50%-90px)] w-[48px]'
                          : 'left-[calc(50%+42px)] w-[48px]'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 h-[2px] -translate-y-1/2 transition-colors duration-200 lg:hidden ${
                        step.isCurrent ? 'bg-acid' : 'bg-line-strong group-hover:bg-acid/70'
                      } ${
                        isLeft
                          ? 'left-[18px] w-[38px] sm:w-[46px]'
                          : 'left-[30px] w-[26px] sm:w-[34px]'
                      }`}
                    />

                    {/* Milestone pin sitting directly on the road curve */}
                    <span
                      data-road-node
                      aria-hidden="true"
                      className={`absolute top-1/2 z-20 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 font-display text-[11px] font-black tabular-nums transition-colors duration-200 lg:h-10 lg:w-10 lg:text-xs ${
                        isLeft
                          ? 'left-[18px] lg:left-[calc(50%-42px)]'
                          : 'left-[30px] lg:left-[calc(50%+42px)]'
                      } ${
                        step.isCurrent
                          ? 'border-acid bg-acid text-obsidian ring-4 ring-acid/25'
                          : 'border-acid bg-obsidian text-acid group-hover:bg-acid group-hover:text-obsidian'
                      }`}
                    >
                      {stepNum}
                    </span>

                    <article
                      className={`rounded-[26px] border p-6 transition-colors duration-200 sm:p-7 ${
                        isLeft ? 'lg:col-start-1' : 'lg:col-start-3'
                      } ${
                        step.isCurrent
                          ? 'border-acid bg-acid text-obsidian'
                          : 'border-line bg-surface text-ink group-hover:border-line-strong'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span
                          className={`font-display text-sm font-extrabold tracking-tight tabular-nums sm:text-base ${
                            step.isCurrent ? 'text-obsidian' : 'text-acid'
                          }`}
                        >
                          {step.when}
                        </span>
                        <span
                          className={`text-xs font-medium tabular-nums ${
                            step.isCurrent ? 'text-obsidian/70' : 'text-muted'
                          }`}
                        >
                          Stop {stepNum} / {String(JOURNEY.length).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                        {step.title}
                      </h3>
                      <p
                        className={`mt-2 text-[0.95rem] leading-relaxed ${
                          step.isCurrent ? 'font-medium text-obsidian/85' : 'text-muted'
                        }`}
                      >
                        {step.description}
                      </p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
