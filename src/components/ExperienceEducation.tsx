import { ArrowUpRight } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION_LIST, EXPERIENCE_LIST } from '../data/portfolio';
import { Reveal } from './Reveal';

export function ExperienceEducation() {
  return (
    <section id="experience" className="pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <Reveal>
          <div className="mb-10">
            <h2 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-black leading-[0.94] tracking-[-0.04em] text-ink [text-wrap:balance]">
              Leadership &amp;{' '}
              <span className="font-acc text-[1.12em] text-acid">Education</span>
            </h2>
            <p className="mt-3 max-w-[54ch] text-muted">
              Campus engineering roles, academic background, and certifications at NIT Raipur.
            </p>
          </div>
        </Reveal>

        {/* Experience & Leadership */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {EXPERIENCE_LIST.map((item) => (
            <article
              key={item.role}
              className={`w-full rounded-[26px] border p-6 transition-colors duration-150 sm:p-8 ${
                item.highlight
                  ? 'border-acid/45 bg-surface hover:border-acid'
                  : 'border-line bg-surface hover:border-line-strong'
              }`}
            >
              <p className="text-xs font-medium text-acid tabular-nums">
                {item.period} · {item.location}
              </p>
              <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                {item.role}
              </h3>
              <p className="mt-1 text-sm font-semibold text-ink/80">
                {item.organization}
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Education & Certifications */}
        <Reveal delay={100}>
          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-line pt-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                Education
              </h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {EDUCATION_LIST.map((edu) => (
                  <li
                    key={edu.institution}
                    className="py-5 transition-colors duration-150 hover:bg-surface/40"
                  >
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h4 className="font-display text-lg font-bold text-ink">
                        {edu.institution}
                      </h4>
                      <span className="text-xs font-medium text-muted tabular-nums whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink/85">{edu.degree}</p>
                    <p className="mt-1 text-xs font-semibold text-acid tabular-nums">
                      {edu.score} · {edu.location}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                Certifications
              </h3>
              <div className="mt-4 divide-y divide-line border-y border-line">
                {CERTIFICATIONS.map((cert) => {
                  const isPdf = cert.href?.toLowerCase().endsWith('.pdf');
                  return (
                    <article key={cert.title} className="py-5">
                      <p className="text-xs font-medium text-acid tabular-nums">
                        {cert.date} · {cert.location}
                      </p>
                      <h4 className="mt-1.5 font-display text-lg font-bold text-ink">
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-sm font-medium text-ink/80">
                        {cert.issuer}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {cert.description}
                      </p>
                      {cert.href && (
                        <a
                          href={cert.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn btn-smooth mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full border border-line px-4 py-1.5 text-sm font-semibold text-ink whitespace-nowrap hover:border-acid hover:text-acid"
                        >
                          {isPdf ? 'View Certificate (PDF)' : 'View Certificate'}
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
