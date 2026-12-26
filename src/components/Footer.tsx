import React from 'react';
import { ArrowUp } from 'lucide-react';
import { downloadCVPdf } from '../utils/downloadCV';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border bg-surface py-10 text-ink-muted">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div>
          <p className="text-xs font-mono text-ink font-semibold">
            Alfred Joshan Richard
          </p>
          <p className="text-xs text-ink-muted mt-1">
            Computer Science Undergraduate · BINUS University Alam Sutera (B2028)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-mono">
          <a href="#about" className="hover:text-ink transition-colors py-1">Profile</a>
          <a href="#projects" className="hover:text-ink transition-colors py-1">Work</a>
          <a href="#background" className="hover:text-ink transition-colors py-1">Background</a>
          <a href="#contact" className="hover:text-ink transition-colors py-1">Contact</a>
          <button
            type="button"
            onClick={downloadCVPdf}
            className="text-accent hover:text-accent-hover transition-colors font-medium py-1 cursor-pointer"
          >
            Download CV
          </button>
          <a
            href="#about"
            className="p-2 text-ink-muted hover:text-ink border border-border hover:border-border-strong rounded-sm transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
