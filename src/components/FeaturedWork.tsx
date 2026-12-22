import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, type FeaturedProject } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockups';
import { Reveal } from './Reveal';

interface FeaturedWorkProps {
  onSelectProject: (project: FeaturedProject) => void;
}

export function FeaturedWork({ onSelectProject }: FeaturedWorkProps) {
  const [heroProject, ...secondaryProjects] = FEATURED_PROJECTS;

  return (
    <section id="work" className="pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-black leading-[0.94] tracking-[-0.04em] text-ink [text-wrap:balance]">
                Featured{' '}
                <span className="font-acc text-[1.12em] text-acid">Work</span>
              </h2>
              <p className="mt-3 max-w-[50ch] text-muted">
                Production-minded projects pulled directly from my recent GitHub builds — shipped, deployed, and iterated on.
              </p>
            </div>
            <p className="text-xs font-medium text-muted">
              Updated from github.com/vikrantkumar24
            </p>
          </div>
        </Reveal>

        {/* Flagship Lime Spotlight */}
        <article className="group/card grid grid-cols-1 items-center gap-8 rounded-[28px] bg-acid p-6 text-obsidian sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold text-obsidian/75">
                {heroProject.status} · {heroProject.date} · {heroProject.repoName}
              </p>
              <h3 className="mt-2 font-display text-[clamp(2.1rem,5vw,3.6rem)] font-black leading-[0.96] tracking-[-0.04em] text-obsidian [text-wrap:balance]">
                {heroProject.title}
              </h3>
              <p className="mt-3 max-w-[56ch] text-[0.98rem] font-medium leading-relaxed text-obsidian/85">
                {heroProject.summary}
              </p>

              <dl className="mt-6 border-t border-obsidian/20">
                {heroProject.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 border-b border-obsidian/20 py-3 sm:grid-cols-[108px_1fr] sm:gap-4"
                  >
                    <dt className="text-sm font-extrabold text-obsidian">{spec.label}</dt>
                    <dd className="text-sm font-medium text-obsidian/85">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {heroProject.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/btn btn-smooth inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold whitespace-nowrap shrink-0 ${
                      link.primary
                        ? 'bg-obsidian text-acid hover:bg-obsidian/90'
                        : 'border border-obsidian/45 text-obsidian hover:border-obsidian hover:bg-obsidian/5'
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => onSelectProject(heroProject)}
                  className="btn-smooth inline-flex min-h-[42px] items-center justify-center px-3 py-2 text-sm font-bold text-obsidian underline decoration-obsidian/50 underline-offset-4 whitespace-nowrap shrink-0 hover:decoration-obsidian"
                >
                  Read case study
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ProjectMockup id={heroProject.id} />
              <p className="mt-3 text-xs font-semibold text-obsidian/70">
                {heroProject.stack.slice(0, 6).join(' · ')}
              </p>
            </div>
          </article>

        {/* Secondary Flagship Pair */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="group/card flex w-full flex-col rounded-[28px] border border-line bg-surface p-6 transition-colors duration-150 hover:border-line-strong sm:p-8"
            >
              <ProjectMockup id={project.id} />

                <div className="mt-6 flex flex-1 flex-col">
                  <p className="text-xs font-medium text-muted">
                    {project.status} · {project.date} · {project.stack.slice(0, 3).join(' / ')}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-black tracking-tight text-ink transition-colors duration-200 group-hover/card:text-acid sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group/btn btn-smooth inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap shrink-0 ${
                          link.primary
                            ? 'bg-acid text-obsidian hover:bg-ink'
                            : 'border border-line text-ink hover:border-ink'
                        }`}
                      >
                        {link.label}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="btn-smooth inline-flex min-h-[40px] items-center justify-center px-2 text-sm font-semibold text-muted underline decoration-line-strong underline-offset-4 whitespace-nowrap shrink-0 hover:text-ink hover:decoration-ink"
                    >
                      Architecture
                    </button>
                  </div>
                </div>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}
