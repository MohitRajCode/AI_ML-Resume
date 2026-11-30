import { useState } from 'react';
import {
  ExternalLink,
  Cpu,
  X,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'AI / ML & GenAI', 'Full-Stack'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              Featured Engineering Work
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Production AI/ML &amp; Full-Stack Projects
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Deployed ML systems, LLM/NLP applications, and responsive full-stack web apps.
              Inspect any card&apos;s <span className="text-slate-200">Architecture &amp; Metrics</span>{' '}
              for pipeline details.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex self-start rounded-xl border border-slate-800 bg-slate-900/90 p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    isActive
                      ? 'bg-[#38BDF8] text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0F172A]/75 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-[#0F172A]"
            >
              <div>
                {/* Category Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[11px] font-medium ${
                      project.category === 'AI / ML & GenAI'
                        ? 'border border-sky-400/25 bg-sky-400/10 text-sky-300'
                        : 'border border-indigo-400/25 bg-indigo-400/10 text-indigo-300'
                    }`}
                  >
                    {project.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-slate-400 transition-colors hover:text-[#38BDF8] cursor-pointer"
                  >
                    <Cpu className="h-3.5 w-3.5" />
                    Architecture
                  </button>
                </div>

                {/* Title & Summary */}
                <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-50 group-hover:text-[#38BDF8] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                {/* Tech Stack Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#38BDF8]/15 px-3 py-2 text-xs font-semibold text-[#38BDF8] border border-[#38BDF8]/30 transition-colors hover:bg-[#38BDF8] hover:text-slate-950"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white ${
                      !project.liveUrl ? 'flex-1' : ''
                    }`}
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} architecture and metrics`}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100 cursor-pointer"
                  title="Architecture & Metrics"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Architecture & Metrics Modal Drawer */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0F172A] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 transition-colors hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 font-mono text-xs font-medium text-sky-300">
              {selectedProject.category}
            </span>

            <h3
              id="modal-project-title"
              className="mt-3 text-2xl font-bold text-slate-50"
            >
              {selectedProject.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {selectedProject.architecture.overview}
            </p>

            {/* Quick Metrics Row */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {selectedProject.architecture.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-800 bg-slate-900/80 p-3"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {m.label}
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#38BDF8]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* System Pipeline */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                <GitBranch className="h-4 w-4 text-[#38BDF8]" />
                System Pipeline
              </h4>
              <ol className="mt-3 space-y-2">
                {selectedProject.architecture.pipeline.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 rounded-lg border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5 text-xs text-slate-200 sm:text-sm"
                  >
                    <span className="font-mono text-xs font-bold text-[#38BDF8]">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Engineering Highlights */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                Engineering Highlights
              </h4>
              <ul className="mt-2.5 space-y-2">
                {selectedProject.architecture.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Links */}
            <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                >
                  Open Live Demo
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500"
                >
                  <GithubIcon className="h-4 w-4" />
                  View Source on GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
