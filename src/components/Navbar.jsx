import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Experience', href: '#experience' },
  { label: 'Notes', href: '#writing' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, onToggleTheme }) {
  const [time, setTime] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(`${formatted} ${PROFILE.timezoneLabel}`);
      } catch {
        setTime(PROFILE.timezoneLabel);
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between rounded-2xl border border-[#E6E1D6]/90 bg-[#FFFEFB]/85 px-3 py-2.5 shadow-[0_8px_24px_-18px_rgba(28,25,23,0.18)] backdrop-blur-md transition-colors dark:border-[#2E2A25]/90 dark:bg-[#1C1916]/85">
          {/* Monogram */}
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-xl px-2 py-1 text-sm font-semibold tracking-tight text-[#1C1917] transition-opacity hover:opacity-80 dark:text-[#F5F2EB]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1C1917] font-mono text-xs font-medium text-[#F6F4EF] dark:bg-[#E07A52] dark:text-[#141210]">
              {PROFILE.initials}
            </span>
            <span className="hidden sm:inline">{PROFILE.name}</span>
          </a>

          {/* Desktop links */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-1.5 text-sm font-medium text-[#57534E] transition-colors hover:bg-[#EFECE4] hover:text-[#1C1917] dark:text-[#B8B0A4] dark:hover:bg-[#25211D] dark:hover:text-[#F5F2EB]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-xl border border-[#E6E1D6] bg-[#F6F4EF] px-2.5 py-1.5 font-mono text-[11px] text-[#57534E] lg:inline-flex dark:border-[#2E2A25] dark:bg-[#141210] dark:text-[#B8B0A4]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3D7A5A] dark:bg-[#6FB28F]" />
              {time || PROFILE.timezoneLabel}
            </span>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E6E1D6] bg-[#F6F4EF] text-[#57534E] transition-colors hover:border-[#D6CFC1] hover:text-[#1C1917] dark:border-[#2E2A25] dark:bg-[#25211D] dark:text-[#B8B0A4] dark:hover:border-[#423C34] dark:hover:text-[#F5F2EB]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E6E1D6] bg-[#F6F4EF] text-[#57534E] transition-colors md:hidden dark:border-[#2E2A25] dark:bg-[#25211D] dark:text-[#B8B0A4]"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav
            aria-label="Mobile"
            className="animate-modal mt-2 rounded-2xl border border-[#E6E1D6] bg-[#FFFEFB]/95 p-2 shadow-lg backdrop-blur-md md:hidden dark:border-[#2E2A25] dark:bg-[#1C1916]/95"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#57534E] transition-colors hover:bg-[#EFECE4] hover:text-[#1C1917] dark:text-[#B8B0A4] dark:hover:bg-[#25211D] dark:hover:text-[#F5F2EB]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
