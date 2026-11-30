import { useState } from 'react';
import {
  Copy,
  Check,
  Mail,
  ExternalLink,
  Send,
  MapPin,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!GOOGLE_SCRIPT_URL) {
      setStatus({
        type: 'error',
        text: 'Contact endpoint is not configured. Please email Mohitraj.code@gmail.com directly.',
      });
      return;
    }
    setStatus({ type: 'loading', text: '' });

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });

      setStatus({
        type: 'success',
        text: 'Message sent! Thanks for reaching out — Mohit will reply soon.',
      });
      setFormState({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error. Please email Mohitraj.code@gmail.com directly.',
      });
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Direct Contact & Links */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              Get In Touch
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Let&apos;s Build Something Impactful
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Actively seeking <strong className="text-slate-100">AI/ML Engineering Internships</strong>,{' '}
              <strong className="text-slate-100">Applied AI Developer</strong>,{' '}
              <strong className="text-slate-100">Data Science / MLOps Intern</strong>, and{' '}
              <strong className="text-slate-100">Full-Stack AI Engineer</strong> opportunities.
            </p>

            {/* Email Copy Box */}
            <div className="mt-6 rounded-xl border border-slate-800 bg-[#0F172A]/80 p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Direct Email
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="truncate font-mono text-sm font-medium text-slate-100 hover:text-[#38BDF8]"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-[#38BDF8] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0F172A]/75 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-[#38BDF8]"
              >
                <span className="flex items-center gap-2">
                  <LinkedinIcon className="h-4 w-4 text-[#38BDF8]" />
                  LinkedIn
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0F172A]/75 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-[#38BDF8]"
              >
                <span className="flex items-center gap-2">
                  <GithubIcon className="h-4 w-4 text-[#38BDF8]" />
                  GitHub
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
              </a>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/50 px-4 py-3 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                {PERSONAL_INFO.location}
              </span>
              <a
                href={PERSONAL_INFO.webPortfolio}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-slate-300 hover:text-[#38BDF8]"
              >
                Web Portfolio
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right: Quick Message Form (Mailto Fallback) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-800/90 bg-[#0F172A]/75 p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
                <Mail className="h-4 w-4 text-[#38BDF8]" />
                <h3 className="text-base font-semibold text-slate-100">Send a Direct Message</h3>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Recruiter / Hiring Manager"
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Share role details, interview availability, or project collaboration..."
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
                />
              </div>

              {status.type === 'success' && (
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-slate-400">
                  Delivered directly to {PERSONAL_INFO.email}
                </span>
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
