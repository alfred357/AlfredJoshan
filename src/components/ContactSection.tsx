import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { downloadCVPdf } from '../utils/downloadCV';

interface ContactRow {
  key: string;
  label: string;
  value: string;
  href: string;
  actionLabel: string;
  copyValue?: string;
  external?: boolean;
}

const CONTACT_ROWS: ContactRow[] = [
  {
    key: 'academic',
    label: 'BINUS Email',
    value: 'alfred.richard@binus.ac.id',
    href: 'mailto:alfred.richard@binus.ac.id',
    actionLabel: 'Email',
    copyValue: 'alfred.richard@binus.ac.id'
  },
  {
    key: 'personal',
    label: 'Personal Email',
    value: 'joshanrichard230@gmail.com',
    href: 'mailto:joshanrichard230@gmail.com',
    actionLabel: 'Email',
    copyValue: 'joshanrichard230@gmail.com'
  },
  {
    key: 'phone',
    label: 'Phone / WhatsApp',
    value: '+62 882-7402-5001',
    href: 'https://wa.me/6288274025001',
    actionLabel: 'WhatsApp',
    copyValue: '+62 882-7402-5001',
    external: true
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/alfred-richard-71a340326',
    href: 'https://www.linkedin.com/in/alfred-richard-71a340326',
    actionLabel: 'Profile',
    external: true
  },
  {
    key: 'github',
    label: 'GitHub',
    value: 'github.com/alfred357',
    href: 'https://github.com/alfred357',
    actionLabel: 'Repos',
    external: true
  }
];

export const ContactSection: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="pb-5 mb-10 border-b border-border text-xs font-mono text-ink-muted">
          <span>04 · Contact</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-ink mb-4 text-balance">
              Open for software engineering internships and backend work.
            </h2>

            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-6">
              Based at BINUS University Alam Sutera (Tangerang, Indonesia). Reach out by email or WhatsApp for internship roles, API work, or student collaborations.
            </p>

            <button
              type="button"
              onClick={downloadCVPdf}
              className="px-4 py-2.5 text-sm font-semibold text-surface bg-accent hover:bg-accent-hover rounded-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Official CV (PDF)</span>
            </button>
          </div>

          <div className="lg:col-span-7 border-t border-border-strong divide-y divide-border bg-surface border-x border-b rounded-sm">
            {CONTACT_ROWS.map((row) => (
              <div
                key={row.key}
                className="px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs text-ink-muted">{row.label}</p>
                  <a
                    href={row.href}
                    target={row.external ? '_blank' : undefined}
                    rel={row.external ? 'noreferrer' : undefined}
                    className="font-mono text-sm font-medium text-ink hover:text-accent transition-colors break-all inline-block mt-0.5"
                  >
                    {row.value}
                  </a>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {row.copyValue && (
                    <button
                      type="button"
                      onClick={() => handleCopy(row.copyValue!, row.key)}
                      className="px-2.5 py-1.5 text-xs font-mono text-ink-secondary hover:text-ink border border-border hover:border-border-strong rounded-sm transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === row.key ? (
                        <Check className="w-3.5 h-3.5 text-status-ok" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedKey === row.key ? 'Copied' : 'Copy'}</span>
                    </button>
                  )}

                  <a
                    href={row.href}
                    target={row.external ? '_blank' : undefined}
                    rel={row.external ? 'noreferrer' : undefined}
                    className="px-2.5 py-1.5 text-xs font-mono font-medium text-accent hover:text-accent-hover border border-border hover:border-accent rounded-sm transition-colors inline-flex items-center gap-1"
                  >
                    <span>{row.actionLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
