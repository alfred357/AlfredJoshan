import React from 'react';
import { ArrowDown, Download, Github } from 'lucide-react';
import { downloadCVPdf } from '../utils/downloadCV';

interface AboutSectionProps {
  profilePhoto: string;
}

const KEY_FACTS = [
  { label: 'Program', value: 'B.S. Computer Science · BINUS Alam Sutera (2024–2028)' },
  { label: 'Academic', value: 'GPA 3.54 / 4.00 · SMA Xaverius 2 Bandar Lampung' },
  { label: 'Focus', value: 'NestJS / REST APIs, Flutter, PostgreSQL, TensorFlow' },
  { label: 'Leadership', value: 'Sub-Division Officer, Nippon Club Boardgame (2025–Present)' }
];

export const AboutSection: React.FC<AboutSectionProps> = ({ profilePhoto }) => {
  return (
    <section id="about" className="pt-10 pb-16 md:pt-16 md:pb-24 border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between gap-4 pb-5 mb-8 border-b border-border text-xs font-mono text-ink-muted">
          <span>01 · Profile</span>
          <span>Tangerang, Indonesia</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-8">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.08] text-balance mb-5">
              Backend systems, full-stack web apps, and practical ML built at BINUS Alam Sutera.
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl mb-7">
              I'm <strong className="font-semibold text-ink">Alfred Joshan Richard</strong>, a Computer Science undergraduate working across Java, C++, Python, TypeScript, and Dart—from four-layer NestJS and PostgreSQL services to Flutter apps and Keras image classifiers.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a
                href="#projects"
                className="px-4 py-2.5 text-sm font-semibold text-surface bg-accent rounded-sm hover:bg-accent-hover transition-colors inline-flex items-center gap-2"
              >
                <span>Inspect Projects</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={downloadCVPdf}
                className="px-4 py-2.5 text-sm font-semibold text-ink border border-border bg-surface rounded-sm hover:border-border-strong transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </button>

              <a
                href="https://github.com/alfred357"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2.5 text-sm font-medium text-ink-secondary hover:text-ink transition-colors inline-flex items-center gap-1.5"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>github.com/alfred357</span>
              </a>
            </div>

            <dl className="border-t border-border divide-y divide-border text-sm">
              {KEY_FACTS.map((fact) => (
                <div key={fact.label} className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-3 font-mono text-xs text-ink-muted">{fact.label}</dt>
                  <dd className="sm:col-span-9 text-ink font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="lg:col-span-4 flex justify-start lg:justify-end">
            <figure className="w-full max-w-[260px] rounded-md overflow-hidden border border-border bg-surface">
              <div className="aspect-[3/4] overflow-hidden bg-surface-muted">
                <img
                  src={profilePhoto}
                  alt="Portrait of Alfred Joshan Richard in university blazer"
                  width={260}
                  height={347}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="p-3.5 border-t border-border bg-surface space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-ink">Alfred J. Richard</span>
                  <span className="font-mono text-accent font-medium">2802454846</span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                  <span>BINUS Alam Sutera</span>
                  <span>B2028</span>
                </div>
              </figcaption>
            </figure>
          </aside>
        </div>
      </div>
    </section>
  );
};
