import { useState } from 'react';
import { Brain, Sparkles, Server, Code2, LayoutGrid } from 'lucide-react';
import { TECH_STACK } from '../data/portfolioData';

const TAB_ICONS = {
  'ml-dl': Brain,
  'genai-rag': Sparkles,
  'mlops-cloud': Server,
  fullstack: Code2,
};

export default function TechStack() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleCategories =
    activeTab === 'all'
      ? TECH_STACK
      : TECH_STACK.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & View Toggle */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              Technical Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Core Tech Stack Matrix
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              End-to-end engineering toolkit spanning classical ML, Deep Learning, LLM/RAG agents,
              MLOps inference, and full-stack web delivery.
            </p>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter tech stack by domain"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#38BDF8] text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Matrix (All)
            </button>
            {TECH_STACK.map((cat) => {
              const Icon = TAB_ICONS[cat.id];
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#38BDF8] text-slate-950'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Matrix Grid */}
        <div
          className={`mt-10 grid gap-6 ${
            activeTab === 'all' ? 'md:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = TAB_ICONS[category.id];
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-slate-800/90 bg-[#0F172A]/75 p-6 transition-colors hover:border-slate-700"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-xl border border-sky-400/20 bg-sky-400/10 p-2.5 text-[#38BDF8]">
                    {Icon && <Icon className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-50">{category.label}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {category.groups.map((group) => (
                    <div key={group.title}>
                      <h4 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        {group.title}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-200 transition-colors hover:border-sky-400/40 hover:text-[#38BDF8]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
