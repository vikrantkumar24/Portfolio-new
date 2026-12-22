import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { FeaturedProject } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockups';

interface ProjectModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [renderedProject, setRenderedProject] = useState<FeaturedProject | null>(project);
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (project) {
      restoreFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setRenderedProject(project);
      const frame = requestAnimationFrame(() => {
        setIsOpen(true);
        closeButtonRef.current?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }
    setIsOpen(false);
    const timeout = window.setTimeout(() => {
      setRenderedProject(null);
      restoreFocusRef.current?.focus();
      restoreFocusRef.current = null;
    }, 220);
    return () => window.clearTimeout(timeout);
  }, [project]);

  useEffect(() => {
    if (!renderedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [renderedProject, onClose]);

  if (!renderedProject) return null;

  return (
    <div
      className={`modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 sm:p-6 ${
        isOpen ? '' : 'pointer-events-none'
      }`}
      data-open={isOpen ? 'true' : 'false'}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="modal-panel max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-[28px] border border-line bg-surface p-6 text-ink sm:p-9"
        data-open={isOpen ? 'true' : 'false'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-muted">
              {renderedProject.status} · {renderedProject.date} · {renderedProject.repoName}
            </p>
            <h3
              id="modal-project-title"
              className="mt-1 font-display text-3xl font-black tracking-tight text-ink sm:text-4xl"
            >
              {renderedProject.title}
            </h3>
            <p className="mt-1 text-sm text-acid">{renderedProject.subtitle}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="btn-smooth inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink hover:rotate-90 hover:border-acid hover:text-acid"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectMockup id={renderedProject.id} />
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-display text-base font-bold text-ink">Overview</h4>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
              {renderedProject.overview}
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-ink">Key engineering highlights</h4>
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {renderedProject.highlights.map((item) => (
                <li key={item} className="py-3 text-sm leading-relaxed text-ink/90">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-ink">Stack</h4>
            <p className="mt-2 text-sm text-muted">{renderedProject.stack.join(' · ')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {renderedProject.links.map((link) => (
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
                  className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
