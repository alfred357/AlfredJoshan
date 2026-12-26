import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { Project } from '../types';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onSelectProject
}) => {
  const [featured, ...secondary] = projects;

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-10 border-b border-border">
          <div>
            <p className="text-xs font-mono text-ink-muted mb-2">02 · Selected Work</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-ink">
              Shipped Systems & Applications
            </h2>
          </div>
          <p className="text-xs font-mono text-ink-muted">
            {projects.length} repositories · source on GitHub
          </p>
        </div>

        {featured && (
          <article className="grid grid-cols-1 lg:grid-cols-12 border border-border rounded-md bg-surface overflow-hidden mb-8">
            <button
              type="button"
              onClick={() => onSelectProject(featured)}
              className="lg:col-span-7 block text-left bg-surface-muted overflow-hidden border-b lg:border-b-0 lg:border-r border-border cursor-pointer group"
              aria-label={`Open architecture details for ${featured.title}`}
            >
              <img
                src={featured.coverImage}
                alt={featured.coverAlt}
                loading="lazy"
                className="w-full h-full aspect-[16/10] object-cover"
              />
            </button>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-ink-muted mb-3">
                  <span className="text-accent font-medium">{featured.index} · {featured.category}</span>
                  <span>{featured.year}</span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-ink mb-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(featured)}
                    className="text-left hover:text-accent transition-colors cursor-pointer"
                  >
                    {featured.title}
                  </button>
                </h3>

                <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                  {featured.subtitle}
                </p>

                <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-4 border-t border-border text-xs">
                  {featured.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="font-mono text-ink-muted">{fact.label}</dt>
                      <dd className="font-semibold text-ink mt-0.5">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <p className="text-xs font-mono text-ink-muted mb-4">
                  {featured.stack.join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => onSelectProject(featured)}
                    className="px-3.5 py-2 text-xs font-semibold text-surface bg-ink hover:bg-accent rounded-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Read Architecture</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 text-xs font-mono text-ink border border-border hover:border-border-strong rounded-sm transition-colors inline-flex items-center gap-1.5"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondary.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between bg-surface border border-border rounded-md overflow-hidden"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="block w-full text-left aspect-[2/1] overflow-hidden bg-surface-muted border-b border-border cursor-pointer"
                  aria-label={`Open architecture details for ${project.title}`}
                >
                  <img
                    src={project.coverImage}
                    alt={project.coverAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-ink-muted mb-2.5">
                    <span className="text-accent font-medium">{project.index} · {project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-ink mb-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left hover:text-accent transition-colors cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                    {project.subtitle}
                  </p>

                  <p className="text-xs font-mono text-ink-muted">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 border-t border-border bg-paper/50 flex items-center justify-between gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono text-ink hover:text-accent transition-colors inline-flex items-center gap-1.5 py-1"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Source Code</span>
                </a>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-xs font-semibold text-accent hover:text-accent-hover inline-flex items-center gap-1 transition-colors py-1 cursor-pointer"
                >
                  <span>Architecture Notes</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
