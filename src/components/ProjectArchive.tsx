import { useMemo, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { ARCHIVE_PROJECTS, type ProjectCategory } from '../data/portfolio';
import { Reveal } from './Reveal';

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'frontend', label: 'Frontend & Motion' },
  { id: 'python', label: 'Python & SQL' },
  { id: 'creative', label: 'Creative' },
];

export function ProjectArchive() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [openId, setOpenId] = useState<string | null>(ARCHIVE_PROJECTS[0]?.id ?? null);

  const filterCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      all: ARCHIVE_PROJECTS.length,
      fullstack: 0,
      frontend: 0,
      python: 0,
      creative: 0,
    };
    for (const p of ARCHIVE_PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return ARCHIVE_PROJECTS;
    return ARCHIVE_PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  const handleFilterChange = (next: ProjectCategory) => {
    setFilter(next);
    const first =
      next === 'all' ? ARCHIVE_PROJECTS[0] : ARCHIVE_PROJECTS.find((p) => p.category === next);
    setOpenId(first?.id ?? null);
  };

  return (
    <section className="pt-16 sm:pt-20">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              More Projects &amp; Archive
            </h3>

            <div
              className="flex flex-wrap items-center gap-1.5 rounded-full border border-line bg-surface p-1"
              role="tablist"
              aria-label="Filter projects"
            >
              {FILTERS.map((item) => {
                const count = filterCounts[item.id];
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(item.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-[color,background-color,transform] duration-150 active:scale-[0.96] sm:text-sm ${
                      active ? 'bg-acid text-obsidian' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {item.label}{' '}
                    <span className={`tabular-nums ${active ? 'text-obsidian/70' : 'text-muted/70'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-line-strong">
            {visibleProjects.map((project, index) => {
              const isOpen = openId === project.id;
              const num = String(index + 1).padStart(2, '0');
              return (
                <article
                  key={project.id}
                  className={`border-b border-line transition-colors duration-150 ${
                    isOpen ? 'bg-surface/70' : 'hover:bg-surface/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : project.id)}
                    aria-expanded={isOpen}
                    aria-controls={`archive-panel-${project.id}`}
                    className="group grid w-full grid-cols-[44px_minmax(0,1fr)_40px] items-center gap-x-4 px-2 py-5 text-left sm:grid-cols-[64px_minmax(0,1fr)_44px] sm:px-4"
                  >
                    <span
                      className={`font-acc text-2xl tabular-nums transition-colors duration-150 sm:text-3xl ${
                        isOpen ? 'text-acid' : 'text-muted group-hover:text-ink'
                      }`}
                    >
                      {num}
                    </span>

                    <span className="min-w-0">
                      <span className="block text-xs font-medium text-muted">
                        {project.meta} · {project.year}
                      </span>
                      <span
                        className={`mt-0.5 block font-display text-xl font-black tracking-tight transition-colors duration-150 sm:text-2xl ${
                          isOpen ? 'text-acid' : 'text-ink group-hover:text-acid'
                        }`}
                      >
                        {project.title}
                      </span>
                    </span>

                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-200 ${
                        isOpen
                          ? 'rotate-45 border-acid bg-acid text-obsidian'
                          : 'border-line text-ink group-hover:border-acid group-hover:text-acid'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  {/* Smooth CSS grid open & close */}
                  <div
                    id={`archive-panel-${project.id}`}
                    className="accordion-panel"
                    data-open={isOpen ? 'true' : 'false'}
                    aria-hidden={!isOpen}
                  >
                    <div className="accordion-inner">
                      <div className="grid grid-cols-1 px-2 pb-6 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-x-4 sm:px-4">
                        <div className="hidden sm:block" />
                        <div className="max-w-[68ch]">
                          <p className="text-[0.96rem] leading-relaxed text-ink/85">
                            {project.summary}
                          </p>

                          {project.details.length > 0 && (
                            <ul className="mt-4 divide-y divide-line border-y border-line">
                              {project.details.map((detail) => (
                                <li
                                  key={detail.label}
                                  className="grid grid-cols-1 gap-1 py-2.5 text-sm sm:grid-cols-[100px_1fr] sm:gap-3"
                                >
                                  <span className="font-bold text-acid">{detail.label}</span>
                                  <span className="text-muted">{detail.value}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          <p className="mt-4 text-xs font-medium text-muted">
                            {project.stack.join(' · ')}
                          </p>

                          {project.links.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-2.5">
                              {project.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  tabIndex={isOpen ? 0 : -1}
                                  className={`group/btn btn-smooth inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold whitespace-nowrap shrink-0 ${
                                    link.primary
                                      ? 'bg-ink text-obsidian hover:bg-acid'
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
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
