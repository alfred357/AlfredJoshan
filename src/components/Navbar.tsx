import React, { useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { downloadCVPdf } from '../utils/downloadCV';

interface NavbarProps {
  profilePhoto: string;
}

const NAV_LINKS = [
  { label: 'Profile', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Background', href: '#background' },
  { label: 'Contact', href: '#contact' }
];

export const Navbar: React.FC<NavbarProps> = ({ profilePhoto }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-paper border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#about" className="flex items-center gap-3 group min-w-0">
          <img
            src={profilePhoto}
            alt="Alfred Joshan Richard"
            width={32}
            height={32}
            className="w-8 h-8 rounded-full object-cover object-top border border-border group-hover:border-border-strong transition-colors shrink-0"
          />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-ink truncate">
            Alfred Joshan Richard
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-secondary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-ink transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={downloadCVPdf}
            className="px-3 py-2 text-xs font-semibold text-ink border border-border bg-surface rounded-sm hover:border-border-strong transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span className="hidden sm:inline">Download CV</span>
            <span className="sm:hidden">CV</span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex px-3.5 py-2 text-xs font-semibold text-surface bg-accent rounded-sm hover:bg-accent-hover transition-colors whitespace-nowrap items-center gap-1"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden p-2 text-ink-secondary hover:text-ink rounded-sm cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav aria-label="Mobile" className="md:hidden border-t border-border bg-surface px-5 py-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-ink-secondary hover:text-ink py-2 border-b border-border/60 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              downloadCVPdf();
            }}
            className="text-left text-sm font-semibold text-accent py-2 inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download CV (PDF)</span>
          </button>
        </nav>
      )}
    </header>
  );
};
