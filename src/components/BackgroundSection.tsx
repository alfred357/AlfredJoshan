import React, { useState } from 'react';
import { Check, Download, FileText } from 'lucide-react';
import { downloadCVPdf } from '../utils/downloadCV';

const EDUCATION = [
  {
    degree: 'B.S. Computer Science (S1 Ilmu Komputer)',
    institution: 'BINUS University · Alam Sutera Campus',
    period: '2024 – 2028',
    detail: 'GPA 3.54 / 4.00 · Expected graduation 2028'
  },
  {
    degree: 'Senior High School',
    institution: 'SMA Xaverius 2 Bandar Lampung',
    period: '2021 – 2024',
    detail: 'Bandar Lampung, Indonesia'
  }
];

const SKILL_GROUPS = [
  { label: 'Languages', items: 'Java, C++, Python, TypeScript, Dart, JavaScript, SQL, OOP' },
  { label: 'Backend & DB', items: 'NestJS, REST API, Microservices, WebSocket, PostgreSQL, Prisma ORM, Supabase' },
  { label: 'Frontend & Mobile', items: 'Flutter, Mobile App Development, Web Development, Streamlit' },
  { label: 'AI / ML', items: 'TensorFlow, Keras' },
  { label: 'Engineering', items: 'Layered Architecture, Algorithm Optimization, Software Testing, Debugging, Git/GitHub' },
  { label: 'Languages Spoken', items: 'Indonesian (Native), English (Professional)' }
];

const ORGANIZATIONS = [
  {
    org: 'Nippon Club · BINUS University',
    role: 'Sub-Division Officer, Community Sub-Division Boardgame',
    period: '2025 – Present',
    detail: 'Leads operations and community sessions for the Boardgame sub-division; previously Trainee (2024–2025) and Event Coordinator for Webinar "Seiyuu-Niverse".'
  },
  {
    org: 'Tomoro Coffee · Tomoro Liberation Festival',
    role: 'Game Master',
    period: '2026',
    detail: 'Ran the onsite puzzle booth for hundreds of visitors at Tomoro Coffee × Frieren, managing rules, crowd flow, and pacing.'
  },
  {
    org: 'Tomoro Coffee · Tomoro Grand Journey',
    role: 'Event Committee',
    period: 'Oct – Nov 2025',
    detail: 'Operated mini-game booths and merchandise distribution for 50+ attendees at Tomoro Grand Journey × Genshin Impact.'
  },
  {
    org: 'Tzu Chi Foundation',
    role: 'Environmental Volunteer',
    period: 'Jun 2026',
    detail: 'Sorted recyclable plastics and paper across Alam Sutera and Cengkareng sustainability drives.'
  }
];

const SUMMARY_TEXT = `Alfred Joshan Richard — Computer Science Undergraduate, BINUS University Alam Sutera (2024–2028, GPA 3.54/4.00)
Stack: Java, C++, Python, TypeScript, Dart, NestJS, PostgreSQL, Prisma, Supabase, Flutter, TensorFlow/Keras
Projects: Daytourity (Flutter + NestJS + WebSocket), Honkai Star Retail (Dart/JS REST & Inventory Ledger), KelapaWeb (Streamlit + Keras CNN)
Organizations: Nippon Club Sub-Division Officer (2025–Present), Tomoro Liberation Festival Game Master (2026), Tzu Chi Volunteer (2026)
Certification: Introduction to Software Testing (CERT006132, 3 Oct 2026)
Contact: alfred.richard@binus.ac.id | +62 882-7402-5001`;

export const BackgroundSection: React.FC = () => {
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleCopySummary = () => {
    navigator.clipboard.writeText(SUMMARY_TEXT);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <section id="background" className="py-16 md:py-24 border-b border-border bg-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-12 border-b border-border">
          <div>
            <p className="text-xs font-mono text-ink-muted mb-2">03 · Background & Credentials</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-ink">
              Education, Stack & Leadership
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={downloadCVPdf}
              className="px-3.5 py-2 text-xs font-semibold text-surface bg-ink hover:bg-accent rounded-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="px-3.5 py-2 text-xs font-medium text-ink border border-border hover:border-border-strong rounded-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedSummary ? (
                <Check className="w-3.5 h-3.5 text-status-ok" aria-hidden="true" />
              ) : (
                <FileText className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
              )}
              <span>{copiedSummary ? 'Copied Bio' : 'Copy Plain-Text Bio'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-10">
            <div>
              <h3 className="font-display text-lg font-bold text-ink pb-3 border-b border-border-strong">
                Education
              </h3>
              <div className="divide-y divide-border">
                {EDUCATION.map((item) => (
                  <div key={item.institution} className="py-4">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <h4 className="font-semibold text-base text-ink">{item.degree}</h4>
                      <span className="font-mono text-xs text-ink-muted shrink-0">{item.period}</span>
                    </div>
                    <p className="text-sm text-ink-secondary">{item.institution}</p>
                    <p className="text-xs font-mono text-accent mt-1.5">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-ink pb-3 border-b border-border-strong">
                Technical & Language Skills
              </h3>
              <dl className="divide-y divide-border text-sm">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.label} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt className="sm:col-span-4 font-mono text-xs text-ink-muted pt-0.5">{group.label}</dt>
                    <dd className="sm:col-span-8 text-ink-secondary leading-relaxed">{group.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-10">
            <div>
              <h3 className="font-display text-lg font-bold text-ink pb-3 border-b border-border-strong">
                Organizations & Events
              </h3>
              <div className="divide-y divide-border">
                {ORGANIZATIONS.map((item) => (
                  <div key={`${item.org}-${item.period}`} className="py-4">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <h4 className="font-semibold text-base text-ink">{item.org}</h4>
                      <span className="font-mono text-xs text-ink-muted shrink-0">{item.period}</span>
                    </div>
                    <p className="text-xs font-mono text-accent mb-1.5">{item.role}</p>
                    <p className="text-sm text-ink-secondary leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-ink pb-3 border-b border-border-strong">
                Certification
              </h3>
              <div className="py-4 border-b border-border flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h4 className="font-semibold text-base text-ink">Introduction to Software Testing</h4>
                  <p className="text-xs font-mono text-ink-muted mt-0.5">Certificate ID: CERT006132</p>
                </div>
                <span className="font-mono text-xs text-ink-muted shrink-0">3 Oct 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
