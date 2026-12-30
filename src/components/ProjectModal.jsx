import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(project.snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/50 p-4 backdrop-blur-sm dark:bg-black/65"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="animate-modal relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E6E1D6] bg-[#FFFEFB] p-6 shadow-2xl sm:p-8 dark:border-[#2E2A25] dark:bg-[#1C1916]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#F9EBE4] px-2.5 py-1 font-mono text-[11px] font-medium text-[#C2572D] dark:bg-[#2D1F18] dark:text-[#E07A52]">
                {project.badge}
              </span>
              <span className="font-mono text-xs text-[#78716C] dark:text-[#8C8378]">
                {project.category} · {project.year}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-3 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl dark:text-[#F5F2EB]"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-[#57534E] sm:text-base dark:text-[#B8B0A4]">
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E6E1D6] bg-[#F6F4EF] text-[#57534E] transition-colors hover:text-[#1C1917] dark:border-[#2E2A25] dark:bg-[#25211D] dark:text-[#B8B0A4] dark:hover:text-[#F5F2EB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary */}
        <p className="mt-5 text-sm leading-relaxed text-[#57534E] sm:text-[15px] dark:text-[#B8B0A4]">
          {project.summary}
        </p>

        {/* Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-[#E6E1D6] bg-[#F6F4EF] px-4 py-3 dark:border-[#2E2A25] dark:bg-[#141210]"
            >
              <p className="font-mono text-lg font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                {m.value}
              </p>
              <p className="mt-0.5 text-xs text-[#78716C] dark:text-[#8C8378]">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Pipeline Strip */}
        <div className="mt-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]">
            Architecture Pipeline
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#E6E1D6] bg-[#F6F4EF]/80 p-3.5 dark:border-[#2E2A25] dark:bg-[#141210]/80">
            {project.pipeline.map((node, i) => (
              <div key={node} className="flex items-center gap-2">
                <span className="rounded-lg border border-[#E6E1D6] bg-[#FFFEFB] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1C1917] dark:border-[#2E2A25] dark:bg-[#1C1916] dark:text-[#F5F2EB]">
                  {node}
                </span>
                {i < project.pipeline.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[#C2572D] dark:text-[#E07A52]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]">
            Key Engineering Highlights
          </p>
          <ul className="mt-2.5 space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#57534E] dark:text-[#B8B0A4]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2572D] dark:bg-[#E07A52]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Code snippet */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#2E2A25] bg-[#181512]">
          <div className="flex items-center justify-between border-b border-[#2E2A25] px-4 py-2">
            <span className="font-mono text-[11px] text-[#B8B0A4]">
              {project.snippetTitle}
            </span>
            <button
              type="button"
              onClick={copySnippet}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 font-mono text-[11px] text-[#B8B0A4] transition-colors hover:bg-[#25211D] hover:text-[#F5F2EB]"
            >
              {copied ? <Check className="h-3 w-3 text-[#6FB28F]" /> : <Copy className="h-3 w-3" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#EDE8DF]">
            <code>{project.snippet}</code>
          </pre>
        </div>

        {/* Tech tags & Links */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E1D6] pt-5 dark:border-[#2E2A25]">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-[#EFECE4] px-2.5 py-1 font-mono text-[11px] text-[#57534E] dark:bg-[#25211D] dark:text-[#B8B0A4]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1D6] bg-[#F6F4EF] px-3.5 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#D6CFC1] dark:border-[#2E2A25] dark:bg-[#25211D] dark:text-[#F5F2EB] dark:hover:border-[#423C34]"
              >
                <Github className="h-3.5 w-3.5" />
                Repository
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#C2572D] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#A94620] dark:bg-[#E07A52] dark:text-[#141210]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
