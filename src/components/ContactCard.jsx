import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function ContactCard({ onCopyEmail }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill out your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="bento-card grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
        {/* Left copy */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E1D6] bg-[#F6F4EF] px-3 py-1 font-mono text-[11px] font-medium text-[#57534E] dark:border-[#2E2A25] dark:bg-[#141210] dark:text-[#B8B0A4]">
              <Mail className="h-3 w-3 text-[#C2572D] dark:text-[#E07A52]" />
              Let’s build reliable software
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F5F2EB]">
              Have a quality or AI testing challenge?{' '}
              <span className="font-serif font-normal italic text-[#C2572D] dark:text-[#E07A52]">
                Let’s talk.
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px] dark:text-[#B8B0A4]">
              Open to Staff/Lead QA Engineering roles, test-framework consulting, and LLM evaluation architecture. I typically reply within 24 hours.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-[#F6F4EF] transition-colors hover:bg-[#34302C] dark:bg-[#F5F2EB] dark:text-[#141210] dark:hover:bg-[#E6E1D6]"
              >
                {PROFILE.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6E1D6] bg-[#F6F4EF] px-3.5 py-2.5 text-sm font-medium text-[#57534E] transition-colors hover:border-[#D6CFC1] hover:text-[#1C1917] dark:border-[#2E2A25] dark:bg-[#25211D] dark:text-[#B8B0A4] dark:hover:border-[#423C34] dark:hover:text-[#F5F2EB]"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy
              </button>
            </div>
            <p className="font-mono text-[11px] text-[#78716C] dark:text-[#8C8378]">
              {PROFILE.location} · {PROFILE.timezoneLabel}
            </p>
          </div>
        </div>

        {/* Right form */}
        <div className="rounded-2xl border border-[#E6E1D6] bg-[#F6F4EF] p-5 sm:p-6 lg:col-span-7 dark:border-[#2E2A25] dark:bg-[#141210]">
          {sent ? (
            <div className="flex h-full min-h-[240px] flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E7F2EC] text-[#3D7A5A] dark:bg-[#1E3128] dark:text-[#6FB28F]">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                Message captured (demo mode)
              </h3>
              <p className="mt-1.5 max-w-sm text-sm text-[#57534E] dark:text-[#B8B0A4]">
                Thanks, {form.name}! Connect a form backend (e.g. Formspree or Resend) when deploying, or email{' '}
                <a className="underline" href={`mailto:${PROFILE.email}`}>
                  {PROFILE.email}
                </a>{' '}
                directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setForm({ name: '', email: '', message: '' });
                }}
                className="mt-5 cursor-pointer rounded-xl border border-[#E6E1D6] bg-[#FFFEFB] px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#D6CFC1] dark:border-[#2E2A25] dark:bg-[#1C1916] dark:text-[#F5F2EB]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Maya Patel"
                    className="w-full rounded-xl border border-[#E6E1D6] bg-[#FFFEFB] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none placeholder:text-[#A8A29E] focus:border-[#C2572D] dark:border-[#2E2A25] dark:bg-[#1C1916] dark:text-[#F5F2EB] dark:placeholder:text-[#6B6359] dark:focus:border-[#E07A52]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="maya@company.com"
                    className="w-full rounded-xl border border-[#E6E1D6] bg-[#FFFEFB] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none placeholder:text-[#A8A29E] focus:border-[#C2572D] dark:border-[#2E2A25] dark:bg-[#1C1916] dark:text-[#F5F2EB] dark:placeholder:text-[#6B6359] dark:focus:border-[#E07A52]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your product, QA goals, or role…"
                  className="w-full resize-none rounded-xl border border-[#E6E1D6] bg-[#FFFEFB] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none placeholder:text-[#A8A29E] focus:border-[#C2572D] dark:border-[#2E2A25] dark:bg-[#1C1916] dark:text-[#F5F2EB] dark:placeholder:text-[#6B6359] dark:focus:border-[#E07A52]"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-[#C2572D] dark:text-[#E07A52]">{error}</p>
              )}

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C2572D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A94620] sm:w-auto dark:bg-[#E07A52] dark:text-[#141210] dark:hover:bg-[#E88C68]"
              >
                <Send className="h-3.5 w-3.5" />
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
