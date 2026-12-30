import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  FileText,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  ARTICLES,
  EXPERIENCE,
  METHODOLOGY,
  METRICS,
  PRINCIPLES,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
} from './data/portfolio';
import Navbar from './components/Navbar';
import LiveTestRunner from './components/LiveTestRunner';
import ProjectModal from './components/ProjectModal';
import ArticleModal from './components/ArticleModal';
import ContactCard from './components/ContactCard';

const CATEGORIES = ['All', 'AI + LLM', 'Web & Mobile', 'Tooling'];

export default function App() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  );
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
    } catch {
      showToast(PROFILE.email);
    }
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const getSocialIcon = (label) => {
    if (label === 'GitHub') return <Github className="h-4 w-4" />;
    if (label === 'LinkedIn') return <Linkedin className="h-4 w-4" />;
    return <Mail className="h-4 w-4" />;
  };

  return (
    <div id="top" className="min-h-screen pb-16">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((d) => !d)} />

      <main className="mx-auto mt-6 max-w-6xl space-y-16 px-4 sm:mt-8 sm:space-y-20 sm:px-6">
        {/* HERO BENTO GRID */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Primary Intro Card */}
          <div className="bento-card animate-rise flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4E6DC] bg-[#E7F2EC] px-3 py-1 text-xs font-medium text-[#2B5B42] dark:border-[#2C4739] dark:bg-[#1E3128] dark:text-[#84C6A2]">
                <span className="pulse-sage h-2 w-2 rounded-full bg-[#3D7A5A] dark:bg-[#6FB28F]" />
                {PROFILE.availability}
              </div>

              <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-[#1C1917] sm:text-5xl lg:text-[3.4rem] dark:text-[#F5F2EB]">
                {PROFILE.headlineStart}{' '}
                <span className="font-serif font-normal italic text-[#C2572D] dark:text-[#E07A52]">
                  {PROFILE.headlineAccent}
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#57534E] sm:text-base dark:text-[#B8B0A4]">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-[#F6F4EF] transition-all hover:bg-[#34302C] dark:bg-[#F5F2EB] dark:text-[#141210] dark:hover:bg-[#E6E1D6]"
              >
                Explore flagship work
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E6E1D6] bg-[#F6F4EF] px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#D6CFC1] hover:bg-[#EFECE4] dark:border-[#2E2A25] dark:bg-[#25211D] dark:text-[#F5F2EB] dark:hover:border-[#423C34]"
              >
                Get in touch
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2.5 font-mono text-xs text-[#78716C] transition-colors hover:bg-[#EFECE4] hover:text-[#1C1917] dark:text-[#8C8378] dark:hover:bg-[#25211D] dark:hover:text-[#F5F2EB]"
              >
                <Copy className="h-3.5 w-3.5" />
                {PROFILE.email}
              </button>
            </div>
          </div>

          {/* Profile Identity Card */}
          <div
            className="bento-card animate-rise flex flex-col justify-between p-6 lg:col-span-4"
            style={{ animationDelay: '60ms' }}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E6E1D6] bg-gradient-to-br from-[#F9EBE4] via-[#F6F4EF] to-[#E7F2EC] font-serif text-2xl italic text-[#1C1917] dark:border-[#2E2A25] dark:from-[#2D1F18] dark:via-[#1C1916] dark:to-[#1E3128] dark:text-[#F5F2EB]">
                  {PROFILE.initials}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E6E1D6] bg-[#F6F4EF] px-2.5 py-1 font-mono text-[11px] text-[#57534E] dark:border-[#2E2A25] dark:bg-[#141210] dark:text-[#B8B0A4]">
                  <MapPin className="h-3 w-3 text-[#C2572D] dark:text-[#E07A52]" />
                  {PROFILE.location.split(',')[0]}
                </span>
              </div>

              <h2 className="mt-5 text-xl font-bold tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                {PROFILE.name}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-[#C2572D] dark:text-[#E07A52]">
                {PROFILE.role}
              </p>

              <div className="mt-5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]">
                  Current Focus
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PROFILE.currentFocus.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#E6E1D6] bg-[#F6F4EF] px-2.5 py-1 font-mono text-[11px] text-[#57534E] dark:border-[#2E2A25] dark:bg-[#141210] dark:text-[#B8B0A4]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E6E1D6] pt-4 dark:border-[#2E2A25]">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={s.label}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E6E1D6] bg-[#F6F4EF] px-3 py-2 text-xs font-medium text-[#57534E] transition-colors hover:border-[#D6CFC1] hover:text-[#1C1917] dark:border-[#2E2A25] dark:bg-[#141210] dark:text-[#B8B0A4] dark:hover:border-[#423C34] dark:hover:text-[#F5F2EB]"
                >
                  {getSocialIcon(s.label)}
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Interactive Live Demo Test Suite */}
          <div className="animate-rise lg:col-span-5" style={{ animationDelay: '110ms' }}>
            <LiveTestRunner />
          </div>

          {/* Metrics Card */}
          <div
            className="bento-card animate-rise flex flex-col justify-between p-5 sm:p-6 lg:col-span-3"
            style={{ animationDelay: '150ms' }}
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]">
              Impact Snapshot
            </p>
            <div className="mt-4 space-y-4">
              {METRICS.map((m) => (
                <div
                  key={m.label}
                  className="border-b border-[#E6E1D6] pb-3.5 last:border-b-0 last:pb-0 dark:border-[#2E2A25]"
                >
                  <p className="font-mono text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl dark:text-[#F5F2EB]">
                    {m.value}
                  </p>
                  <p className="text-xs font-medium text-[#57534E] dark:text-[#B8B0A4]">
                    {m.label}
                  </p>
                  <p className="text-[11px] text-[#78716C] dark:text-[#8C8378]">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Principles Card */}
          <div
            className="bento-card animate-rise flex flex-col justify-between p-5 sm:p-6 lg:col-span-4"
            style={{ animationDelay: '190ms' }}
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#3D7A5A] dark:text-[#6FB28F]" />
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]">
                QA Principles
              </p>
            </div>
            <ul className="mt-4 space-y-3.5">
              {PRINCIPLES.map((p) => (
                <li key={p.title}>
                  <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    {p.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
                    {p.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section id="work" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#C2572D] dark:text-[#E07A52]">
                Selected Work
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F5F2EB]">
                Systems & automation projects
              </h2>
            </div>

            {/* Category filters */}
            <div
              className="flex flex-wrap gap-1.5 rounded-2xl border border-[#E6E1D6] bg-[#FFFEFB] p-1.5 dark:border-[#2E2A25] dark:bg-[#1C1916]"
              role="tablist"
              aria-label="Filter projects"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#1C1917] text-[#F6F4EF] dark:bg-[#E07A52] dark:text-[#141210]'
                        : 'text-[#57534E] hover:bg-[#EFECE4] hover:text-[#1C1917] dark:text-[#B8B0A4] dark:hover:bg-[#25211D] dark:hover:text-[#F5F2EB]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const isFlagship = project.featured && activeCategory === 'All';
              return (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className={`bento-card bento-card-interactive group flex cursor-pointer flex-col justify-between p-6 text-left ${
                    isFlagship ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium ${
                            project.featured
                              ? 'bg-[#F9EBE4] text-[#C2572D] dark:bg-[#2D1F18] dark:text-[#E07A52]'
                              : 'bg-[#EFECE4] text-[#57534E] dark:bg-[#25211D] dark:text-[#B8B0A4]'
                          }`}
                        >
                          {project.badge}
                        </span>
                        <span className="font-mono text-[11px] text-[#78716C] dark:text-[#8C8378]">
                          {project.year}
                        </span>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E6E1D6] bg-[#F6F4EF] text-[#57534E] transition-all group-hover:border-[#C2572D] group-hover:bg-[#C2572D] group-hover:text-white dark:border-[#2E2A25] dark:bg-[#25211D] dark:text-[#B8B0A4] dark:group-hover:border-[#E07A52] dark:group-hover:bg-[#E07A52] dark:group-hover:text-[#141210]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <h3
                      className={`mt-5 font-bold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] ${
                        isFlagship ? 'text-2xl sm:text-3xl' : 'text-xl'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#57534E] dark:text-[#B8B0A4]">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#78716C] dark:text-[#9D9488]">
                      {project.summary}
                    </p>

                    {/* Mini architecture diagram for flagship */}
                    {isFlagship && (
                      <div className="dot-grid mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#E6E1D6] bg-[#F6F4EF]/80 p-4 dark:border-[#2E2A25] dark:bg-[#141210]/80">
                        {project.pipeline.map((step, i) => (
                          <div key={step} className="flex items-center gap-2">
                            <span className="rounded-lg border border-[#E6E1D6] bg-[#FFFEFB] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1C1917] shadow-sm dark:border-[#2E2A25] dark:bg-[#1C1916] dark:text-[#F5F2EB]">
                              {step}
                            </span>
                            {i < project.pipeline.length - 1 && (
                              <ArrowRight className="h-3.5 w-3.5 text-[#C2572D] dark:text-[#E07A52]" />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E1D6] pt-4 dark:border-[#2E2A25]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, isFlagship ? 6 : 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-[#EFECE4] px-2 py-1 font-mono text-[10px] text-[#57534E] dark:bg-[#25211D] dark:text-[#B8B0A4]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] font-medium text-[#C2572D] transition-transform group-hover:translate-x-0.5 dark:text-[#E07A52]">
                      Case study →
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* METHODOLOGY STRIP */}
        <section>
          <div className="bento-card p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-[#C2572D] dark:text-[#E07A52]" />
              <p className="font-mono text-xs uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]">
                How I Architect Test Automation
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {METHODOLOGY.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#E6E1D6] bg-[#F6F4EF] p-5 dark:border-[#2E2A25] dark:bg-[#141210]"
                >
                  <span className="font-mono text-xs font-medium text-[#C2572D] dark:text-[#E07A52]">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STACK & CAPABILITIES */}
        <section id="stack" className="scroll-mt-24">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#C2572D] dark:text-[#E07A52]" />
            <p className="font-mono text-xs uppercase tracking-wider text-[#C2572D] dark:text-[#E07A52]">
              Toolkit & Capabilities
            </p>
          </div>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F5F2EB]">
            Stack built for dependability
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STACK_GROUPS.map((group) => (
              <div key={group.title} className="bento-card p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      group.accent === 'terracotta'
                        ? 'bg-[#C2572D] dark:bg-[#E07A52]'
                        : group.accent === 'sage'
                        ? 'bg-[#3D7A5A] dark:bg-[#6FB28F]'
                        : 'bg-[#78716C] dark:bg-[#8C8378]'
                    }`}
                  />
                  <h3 className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    {group.title}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-xl border border-[#E6E1D6]/80 bg-[#F6F4EF]/80 px-3 py-2.5 dark:border-[#2E2A25] dark:bg-[#141210]/80"
                    >
                      <p className="text-sm font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#78716C] dark:text-[#8C8378]">{item.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & WRITING */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Experience */}
          <div id="experience" className="bento-card scroll-mt-24 p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[#C2572D] dark:text-[#E07A52]" />
              <p className="font-mono text-xs uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]">
                Experience
              </p>
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
              Track record
            </h2>

            <div className="mt-6 space-y-6">
              {EXPERIENCE.map((role, idx) => (
                <div
                  key={role.role}
                  className={`relative pl-5 ${
                    idx < EXPERIENCE.length - 1
                      ? 'border-l border-[#E6E1D6] pb-6 dark:border-[#2E2A25]'
                      : 'border-l border-transparent'
                  }`}
                >
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#FFFEFB] bg-[#C2572D] dark:border-[#1C1916] dark:bg-[#E07A52]" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                      {role.role}
                    </h3>
                    <span className="font-mono text-[11px] text-[#78716C] dark:text-[#8C8378]">
                      {role.period}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#C2572D] dark:text-[#E07A52]">
                    {role.company}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
                    {role.summary}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {role.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-lg bg-[#EFECE4] px-2.5 py-1 text-[11px] text-[#57534E] dark:bg-[#25211D] dark:text-[#B8B0A4]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Notes / Writing */}
          <div id="writing" className="bento-card flex scroll-mt-24 flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#3D7A5A] dark:text-[#6FB28F]" />
                <p className="font-mono text-xs uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]">
                  Engineering Notes
                </p>
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                Field writings
              </h2>

              <div className="mt-6 space-y-3">
                {ARTICLES.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="group block w-full cursor-pointer rounded-2xl border border-[#E6E1D6] bg-[#F6F4EF] p-4 text-left transition-all hover:border-[#D6CFC1] hover:bg-[#EFECE4]/70 dark:border-[#2E2A25] dark:bg-[#141210] dark:hover:border-[#423C34] dark:hover:bg-[#25211D]"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#78716C] dark:text-[#8C8378]">
                      <span>
                        {article.tag} · {article.date}
                      </span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl leading-snug text-[#1C1917] transition-colors group-hover:text-[#C2572D] dark:text-[#F5F2EB] dark:group-hover:text-[#E07A52]">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
                      {article.excerpt}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#C2572D] dark:text-[#E07A52]">
                      Read note <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-dashed border-[#D6CFC1] px-4 py-3 text-xs text-[#78716C] dark:border-[#3E3830] dark:text-[#8C8378]">
              Edit your bio, projects, and notes anytime in{' '}
              <code className="rounded bg-[#EFECE4] px-1.5 py-0.5 font-mono text-[11px] text-[#1C1917] dark:bg-[#25211D] dark:text-[#F5F2EB]">
                src/data/portfolio.js
              </code>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <ContactCard onCopyEmail={handleCopyEmail} />
      </main>

      {/* Footer */}
      <footer className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E6E1D6] pt-6 text-xs text-[#78716C] sm:flex-row dark:border-[#2E2A25] dark:text-[#8C8378]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Placeholder profile — update in{' '}
            <code className="font-mono">src/data/portfolio.js</code>.
          </p>
          <p className="font-mono text-[11px]">
            Built with React · Vite · Tailwind CSS
          </p>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />

      {/* Toast Notification */}
      {toast && (
        <div className="animate-modal fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#2E2A25] bg-[#1C1917] px-4 py-2 text-xs font-medium text-[#F6F4EF] shadow-lg dark:border-[#423C34] dark:bg-[#F5F2EB] dark:text-[#141210]">
          <Check className="h-3.5 w-3.5 text-[#6FB28F] dark:text-[#3D7A5A]" />
          {toast}
        </div>
      )}
    </div>
  );
}
