import { GraduationCap, Award, Cpu, ExternalLink, Calendar, MapPin } from 'lucide-react';
import { EDUCATION_AND_ACHIEVEMENTS } from '../data/portfolioData';

const TYPE_META = {
  Training: {
    icon: Cpu,
    badgeClass: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
  },
  Hackathon: {
    icon: Award,
    badgeClass: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
  },
  Education: {
    icon: GraduationCap,
    badgeClass: 'border-indigo-400/25 bg-indigo-400/10 text-indigo-300',
  },
};

export default function Education() {
  return (
    <section id="education" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            Background &amp; Credentials
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Education, Training &amp; Hackathons
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Academic foundation in Computer Applications paired with intensive AI/ML engineering
            training and competitive hackathon execution.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {EDUCATION_AND_ACHIEVEMENTS.map((item) => {
            const meta = TYPE_META[item.type] || TYPE_META.Education;
            const Icon = meta.icon;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0F172A]/75 p-6 transition-colors hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${meta.badgeClass}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.type}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Calendar className="h-3 w-3" />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-50">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-[#38BDF8]">{item.organization}</p>

                  <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-800/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  {item.link && (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:text-sky-300"
                    >
                      {item.link.label}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
