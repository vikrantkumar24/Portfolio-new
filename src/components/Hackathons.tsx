import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { HACKATHONS, type HackathonPhoto } from '../data/portfolio';
import { Reveal } from './Reveal';

const FOCUS_CLASS: Record<NonNullable<HackathonPhoto['focus']>, string> = {
  top: 'object-[50%_25%]',
  mid: 'object-[50%_55%]',
  center: 'object-center',
};

export function Hackathons() {
  const [lightboxPhoto, setLightboxPhoto] = useState<HackathonPhoto | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!lightboxPhoto) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxPhoto(null);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      restoreFocusRef.current?.focus();
      restoreFocusRef.current = null;
    };
  }, [lightboxPhoto]);

  return (
    <section id="hackathons" className="pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <Reveal>
          <div className="mb-10">
            <h2 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-black leading-[0.94] tracking-[-0.04em] text-ink [text-wrap:balance]">
              Hack<span className="font-acc text-[1.12em] text-acid">athons</span>
            </h2>
            <p className="mt-3 max-w-[50ch] text-muted">
              Building under pressure, with a team, against the clock.
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {HACKATHONS.map((hack) => (
            <article
              key={hack.id}
              className="rounded-[28px] border border-line bg-surface p-6 transition-colors duration-150 hover:border-line-strong sm:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <p className="text-xs font-medium text-muted">
                    {hack.roleLabel} · {hack.trackOrTeam}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.85rem,4.2vw,2.8rem)] font-black leading-tight tracking-[-0.04em] text-ink [text-wrap:balance]">
                    {hack.title}
                  </h3>
                  <p className="mt-1 font-acc text-2xl text-acid">{hack.event}</p>
                  <p className="mt-4 max-w-[56ch] text-[0.97rem] leading-relaxed text-muted">
                    {hack.description}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {hack.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group/btn btn-smooth inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold whitespace-nowrap shrink-0 ${
                          link.primary
                            ? 'bg-acid text-obsidian hover:bg-ink'
                            : 'border border-line text-ink hover:border-ink'
                        }`}
                      >
                        {link.label}
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>

                <dl className="grid grid-cols-1 self-start border-t border-line sm:grid-cols-2 lg:col-span-5">
                  {hack.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="border-b border-line py-3.5 sm:odd:pr-4"
                    >
                      <dt className="text-xs font-medium text-muted">{fact.label}</dt>
                      <dd className="mt-1 font-display text-base font-extrabold tracking-tight text-ink tabular-nums sm:text-lg">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {hack.photos && hack.photos.length > 0 && (
                <div
                  className={`mt-8 grid gap-4 border-t border-line pt-7 ${
                    hack.photos.length === 1 ? 'grid-cols-1 sm:max-w-[560px]' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {hack.photos.map((photo) => (
                    <figure key={photo.src} className="group">
                      <button
                        type="button"
                        onClick={(e) => {
                          restoreFocusRef.current = e.currentTarget;
                          setLightboxPhoto(photo);
                        }}
                        className="block w-full overflow-hidden rounded-2xl border border-line bg-obsidian text-left transition-colors duration-150 hover:border-acid/70"
                        aria-label={`View larger photo: ${photo.caption}`}
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            loading="lazy"
                            decoding="async"
                            className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] ${
                              FOCUS_CLASS[photo.focus ?? 'center']
                            }`}
                          />
                        </div>
                      </button>
                      <figcaption className="mt-2 text-xs font-medium text-muted">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/94 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.caption}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative w-full max-w-[960px]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setLightboxPhoto(null)}
              className="btn-smooth absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-acid hover:text-acid"
              aria-label="Close photo preview"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              width={lightboxPhoto.width}
              height={lightboxPhoto.height}
              decoding="async"
              className="max-h-[82vh] w-full rounded-2xl border border-line bg-surface object-contain"
            />
            <p className="mt-3 text-center text-sm text-muted">{lightboxPhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
