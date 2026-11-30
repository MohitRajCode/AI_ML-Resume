import { X, Printer, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import {
  PERSONAL_INFO,
  TECH_STACK,
  PROJECTS,
  EDUCATION_AND_ACHIEVEMENTS,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mohit Raj Resume Preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-white p-6 text-slate-900 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4 no-print">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
            ATS-Friendly Resume Preview
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Header */}
        <div className="border-b border-slate-300 pb-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            {PERSONAL_INFO.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-slate-700">{PERSONAL_INFO.headline}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {PERSONAL_INFO.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3 w-3" />
              {PERSONAL_INFO.email}
            </span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sky-700 underline"
            >
              <GithubIcon className="h-3 w-3" />
              github.com/MohitRajCode
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sky-700 underline"
            >
              <LinkedinIcon className="h-3 w-3" />
              linkedin.com/in/mohit-raj-coder
            </a>
          </div>
        </div>

        {/* Education & Training */}
        <div className="mt-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Education &amp; Intensive Training
          </h3>
          <div className="mt-2 space-y-2.5">
            {EDUCATION_AND_ACHIEVEMENTS.map((item) => (
              <div key={item.id} className="flex flex-col justify-between sm:flex-row">
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {item.title} — <span className="font-semibold text-slate-700">{item.organization}</span>
                  </div>
                  <p className="text-xs text-slate-600">{item.description}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-slate-500 sm:ml-4">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Core Skills */}
        <div className="mt-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Technical Skills
          </h3>
          <div className="mt-2 space-y-1.5 text-xs text-slate-700">
            {TECH_STACK.map((cat) => (
              <div key={cat.id}>
                <strong className="text-slate-900">{cat.label}: </strong>
                {cat.groups.flatMap((g) => g.items).join(', ')}
              </div>
            ))}
          </div>
        </div>

        {/* Key Projects */}
        <div className="mt-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Selected AI/ML &amp; Full-Stack Projects
          </h3>
          <div className="mt-2 space-y-3">
            {PROJECTS.map((p) => (
              <div key={p.id}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{p.title}</span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {p.tags.slice(0, 4).join(' · ')}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700">{p.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
