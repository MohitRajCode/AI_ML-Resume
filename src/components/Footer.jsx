import { PERSONAL_INFO } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="border-t border-slate-800/80 bg-[#080B13] py-8 no-print">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <div>
          <span className="font-semibold text-slate-200">{PERSONAL_INFO.name}</span> · AI/ML
          Engineer &amp; Full-Stack Developer · {PERSONAL_INFO.location}
        </div>
        <div className="flex items-center gap-5 font-mono">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#38BDF8]"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#38BDF8]"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.huggingface}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#38BDF8]"
          >
            Hugging Face
          </a>
          <span className="text-slate-600">© {CURRENT_YEAR}</span>
        </div>
      </div>
    </footer>
  );
}
