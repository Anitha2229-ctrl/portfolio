import { useEffect } from 'react';
import { Clock, X } from 'lucide-react';

export default function ArticleModal({ article, onClose }) {
  useEffect(() => {
    if (!article) return;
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
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/50 p-4 backdrop-blur-sm dark:bg-black/65"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <article
        className="animate-modal relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E6E1D6] bg-[#FFFEFB] p-6 shadow-2xl sm:p-8 dark:border-[#2E2A25] dark:bg-[#1C1916]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#78716C] dark:text-[#8C8378]">
            <span className="rounded-lg bg-[#E7F2EC] px-2.5 py-1 text-[11px] font-medium text-[#2B5B42] dark:bg-[#1E3128] dark:text-[#84C6A2]">
              {article.tag}
            </span>
            <span>{article.date}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readTime}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close note"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E6E1D6] bg-[#F6F4EF] text-[#57534E] transition-colors hover:text-[#1C1917] dark:border-[#2E2A25] dark:bg-[#25211D] dark:text-[#B8B0A4] dark:hover:text-[#F5F2EB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="article-modal-title"
          className="mt-4 font-serif text-3xl leading-tight tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F5F2EB]"
        >
          {article.title}
        </h2>

        <p className="mt-3 text-sm font-medium text-[#57534E] dark:text-[#B8B0A4]">
          {article.excerpt}
        </p>

        <div className="mt-6 space-y-4 border-t border-[#E6E1D6] pt-6 text-[15px] leading-relaxed text-[#57534E] dark:border-[#2E2A25] dark:text-[#C5BEB3]">
          {article.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
