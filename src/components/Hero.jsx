import {
  ArrowRight,
  Mail,
  MapPin,
  Sparkles,
  Cpu,
  Layers,
  ExternalLink,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Core Pitch */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
              </span>
              Open to AI/ML Internships & Applied AI Roles
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl sm:leading-[1.12]">
              Hi, I&apos;m <span className="text-[#38BDF8]">{PERSONAL_INFO.name}</span>.
              <span className="mt-2 block text-2xl font-bold text-slate-200 sm:text-3xl">
                AI/ML Engineer &amp; Full-Stack Developer
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              I combine <strong className="font-semibold text-slate-100">AI/ML engineering</strong>{' '}
              (LLMs, RAG pipelines, Computer Vision, MLOps) with{' '}
              <strong className="font-semibold text-slate-100">Full-Stack execution</strong> (React,
              FastAPI, Docker) to ship production-ready AI products from notebook to live URL.
            </p>

            {/* Target Roles */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {PERSONAL_INFO.targetRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {role}
                </span>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-300"
              >
                View AI/ML Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800"
              >
                Contact Me
              </a>
            </div>

            {/* Quick-Access Icon Links + Location */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-800/80 pt-6">
              <div className="flex items-center gap-2.5">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-[#38BDF8]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-[#38BDF8]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL_INFO.huggingface}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Hugging Face Profile"
                  title="Hugging Face Spaces"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 font-mono text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-[#38BDF8]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  HF
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label="Email Mohit Raj"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-[#38BDF8]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <span className="hidden h-4 w-px bg-slate-800 sm:inline-block" />

              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                {PERSONAL_INFO.location}
              </div>
            </div>
          </div>

          {/* Right Column: Recruiter Quick-Scan Engineering Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-6 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">profile.config.json</span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-lg border border-sky-400/20 bg-sky-400/10 p-2 text-[#38BDF8]">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      AI / ML Focus
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100">
                      LLMs, RAG (FAISS/ChromaDB), PyTorch, XGBoost, FastAPI &amp; MLOps
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-lg border border-indigo-400/20 bg-indigo-400/10 p-2 text-indigo-300">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Full-Stack Delivery
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100">
                      React.js, Tailwind CSS, Node.js, Supabase, Docker &amp; Vercel
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-center">
                    <div className="font-mono text-lg font-bold text-[#38BDF8]">6+</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">Live AI/ML Apps</div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-center">
                    <div className="font-mono text-lg font-bold text-indigo-300">IITP</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">Masai AI/ML Track</div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-center">
                    <div className="font-mono text-lg font-bold text-emerald-300">2027</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">BCA Grad</div>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-3">
                  <a
                    href={PERSONAL_INFO.webPortfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-[#38BDF8]"
                  >
                    Reference: Web Dev Portfolio
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
