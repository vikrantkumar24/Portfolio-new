import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      ok = true;
    } catch {
      try {
        const input = document.createElement('textarea');
        input.value = PROFILE.email;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand('copy');
        document.body.removeChild(input);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const rows = [
    {
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      external: false,
      copyable: true,
    },
    {
      label: 'Phone',
      value: PROFILE.phone,
      href: PROFILE.phoneHref,
      external: false,
    },
    {
      label: 'GitHub',
      value: `github.com/${PROFILE.githubHandle}`,
      href: PROFILE.githubUrl,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: PROFILE.linkedinLabel,
      href: PROFILE.linkedinUrl,
      external: true,
    },
    {
      label: 'Instagram',
      value: PROFILE.instagramLabel,
      href: PROFILE.instagramUrl,
      external: true,
    },
  ];

  return (
    <section id="contact" className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[32px] border border-line bg-surface p-6 sm:p-10 lg:p-14">
            <h2 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-black leading-[0.94] tracking-[-0.04em] text-ink [text-wrap:balance]">
              Let&apos;s <span className="font-acc text-[1.12em] text-acid">Connect</span>
            </h2>
            <p className="mt-3 max-w-[52ch] text-muted">
              Based in {PROFILE.location}. Open to collaborations, hackathons, internships, and interesting engineering problems.
            </p>

            <div className="mt-10 border-t border-line">
              {rows.map((row) =>
                row.copyable ? (
                  <div
                    key={row.label}
                    className="group flex flex-col justify-between gap-2 border-b border-line py-5 transition-colors duration-150 hover:bg-surface-raised/40 sm:flex-row sm:items-center sm:gap-6"
                  >
                    <span className="text-sm font-medium text-muted transition-colors duration-150 group-hover:text-ink">
                      {row.label}
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={row.href}
                        className="inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-ink transition-transform duration-150 hover:translate-x-1 hover:text-acid sm:text-2xl break-all sm:break-normal"
                      >
                        {row.value}
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-hover:text-acid"
                          aria-hidden="true"
                        />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="btn-smooth inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted hover:border-acid hover:text-acid"
                        aria-label={copied ? 'Email address copied' : 'Copy email address'}
                        title={copied ? 'Copied' : 'Copy email'}
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-acid" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <a
                    key={row.label}
                    href={row.href}
                    target={row.external ? '_blank' : undefined}
                    rel={row.external ? 'noopener noreferrer' : undefined}
                    className="group flex flex-col justify-between gap-1 border-b border-line py-5 transition-colors duration-150 hover:bg-surface-raised/40 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <span className="text-sm font-medium text-muted transition-colors duration-150 group-hover:text-ink">
                      {row.label}
                    </span>
                    <span className="inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-ink transition-transform duration-150 group-hover:translate-x-1 group-hover:text-acid sm:text-2xl break-all sm:break-normal">
                      {row.value}
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-acid"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                )
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn btn-smooth inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-acid px-6 py-2.5 text-sm font-bold text-obsidian whitespace-nowrap shrink-0 hover:bg-ink"
              >
                Download Resume (PDF)
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={PROFILE.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn btn-smooth inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-line px-6 py-2.5 text-sm font-semibold text-ink whitespace-nowrap shrink-0 hover:border-ink"
              >
                ROBOTiX Certificate
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-smooth inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink whitespace-nowrap shrink-0 hover:border-acid hover:text-acid"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-acid" aria-hidden="true" />
                    Email copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy email
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          </div>
        </Reveal>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
          <span>&copy; 2026 {PROFILE.name}</span>
          <a
            href="#top"
            className="btn-smooth font-medium text-muted hover:text-acid"
          >
            Back to top
          </a>
        </footer>
      </div>
    </section>
  );
}
