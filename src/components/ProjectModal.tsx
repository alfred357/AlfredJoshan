import React, { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose
}) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-ink/70"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-surface rounded-md border border-border my-8 overflow-hidden"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-6 py-3.5 bg-surface border-b border-border">
          <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
            <span className="text-accent font-medium">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-ink-secondary hover:text-ink hover:bg-surface-muted rounded-sm transition-colors cursor-pointer"
            aria-label="Close project details"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-8 max-h-[82vh] overflow-y-auto">
          <div>
            <h2 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-2">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {project.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 pt-4 mt-4 border-t border-border text-xs font-mono text-ink-muted">
              <span>Role: <strong className="text-ink font-medium">{project.role}</strong></span>
              <span>Context: <strong className="text-ink font-medium">{project.context}</strong></span>
            </div>
          </div>

          <div className="rounded-sm overflow-hidden border border-border bg-surface-muted">
            <img
              src={project.coverImage}
              alt={project.coverAlt}
              className="w-full h-auto aspect-[16/10] object-cover"
            />
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-border">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs text-ink-muted">{fact.label}</dt>
                <dd className="text-sm font-semibold text-ink mt-1">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-status-warn-bg border border-border rounded-sm">
              <h3 className="font-mono text-xs font-semibold text-status-warn mb-2">
                Problem
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div className="p-5 bg-accent-soft border border-border rounded-sm">
              <h3 className="font-mono text-xs font-semibold text-accent mb-2">
                Approach
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {project.solutionOverview}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold text-ink-muted mb-2.5">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 text-xs font-mono text-ink bg-surface-muted border border-border rounded-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {project.sections.map((section) => (
              <div key={section.title} className="border-t border-border pt-5">
                <h3 className="font-display text-lg font-bold text-ink mb-2">
                  {section.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed mb-3">
                  {section.content}
                </p>
                {section.keyPoints && section.keyPoints.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-ink-secondary list-disc pl-5">
                    {section.keyPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 text-xs font-semibold text-surface bg-accent hover:bg-accent-hover rounded-sm transition-colors inline-flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Source on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-ink border border-border hover:border-border-strong rounded-sm transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
