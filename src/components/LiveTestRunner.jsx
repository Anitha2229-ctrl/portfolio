import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, Play, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { DEMO_TESTS } from '../data/portfolio';

export default function LiveTestRunner() {
  const [statuses, setStatuses] = useState(() =>
    Object.fromEntries(DEMO_TESTS.map((t) => [t.id, t.outcome]))
  );
  const [isRunning, setIsRunning] = useState(false);
  const [activeNote, setActiveNote] = useState(DEMO_TESTS[3].note);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const runDemo = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setIsRunning(true);
    setActiveNote('Initializing Playwright & Appium workers with masked credentials…');
    setStatuses(Object.fromEntries(DEMO_TESTS.map((t) => [t.id, 'queued'])));

    DEMO_TESTS.forEach((test, index) => {
      const startTimer = setTimeout(() => {
        setStatuses((prev) => ({ ...prev, [test.id]: 'running' }));
      }, index * 520 + 80);

      const doneTimer = setTimeout(() => {
        setStatuses((prev) => ({ ...prev, [test.id]: test.outcome }));
        setActiveNote(test.note);
        if (index === DEMO_TESTS.length - 1) {
          setIsRunning(false);
        }
      }, index * 520 + 460);

      timersRef.current.push(startTimer, doneTimer);
    });
  };

  const renderIcon = (status) => {
    switch (status) {
      case 'passed':
        return <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#3D7A5A] dark:text-[#6FB28F]" />;
      case 'flaky':
        return <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#B45309] dark:text-[#F0A44D]" />;
      case 'failed':
        return <XCircle className="h-3.5 w-3.5 shrink-0 text-[#C2572D] dark:text-[#E07A52]" />;
      case 'running':
        return <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#57534E] dark:text-[#B8B0A4]" />;
      default:
        return <span className="h-2 w-2 shrink-0 rounded-full bg-[#D6CFC1] dark:bg-[#423C34]" />;
    }
  };

  const renderBadge = (status) => {
    const styles = {
      passed: 'bg-[#E7F2EC] text-[#2B5B42] dark:bg-[#1E3128] dark:text-[#84C6A2]',
      flaky: 'bg-[#FEF3C7] text-[#92400E] dark:bg-[#332512] dark:text-[#F4B970]',
      failed: 'bg-[#F9EBE4] text-[#9E3F1C] dark:bg-[#331F18] dark:text-[#EB9572]',
      running: 'bg-[#EFECE4] text-[#57534E] dark:bg-[#25211D] dark:text-[#B8B0A4]',
      queued: 'bg-[#EFECE4] text-[#78716C] dark:bg-[#25211D] dark:text-[#8C8378]',
    };
    return (
      <span className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide ${styles[status] || styles.queued}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="bento-card flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F9EBE4] text-[#C2572D] dark:bg-[#2D1F18] dark:text-[#E07A52]">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                Demo Test Suite
              </h3>
              <p className="font-mono text-[11px] text-[#78716C] dark:text-[#8C8378]">
                ai-testing-framework · live sim
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={runDemo}
            disabled={isRunning}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#1C1917] px-3 py-1.5 text-xs font-medium text-[#F6F4EF] transition-all hover:bg-[#34302C] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#F5F2EB] dark:text-[#141210] dark:hover:bg-[#E6E1D6]"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" />
                Running
              </>
            ) : (
              <>
                {statuses['demo-planted'] === 'failed' ? (
                  <RotateCcw className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
                Re-run
              </>
            )}
          </button>
        </div>

        <ul className="mt-4 space-y-2">
          {DEMO_TESTS.map((test) => {
            const st = statuses[test.id];
            return (
              <li
                key={test.id}
                onClick={() => setActiveNote(test.note)}
                className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#E6E1D6]/80 bg-[#F6F4EF]/80 px-3 py-2 transition-colors hover:border-[#D6CFC1] dark:border-[#2E2A25] dark:bg-[#141210]/70 dark:hover:border-[#423C34]"
              >
                <div className="flex min-w-0 items-center gap-2">
                  {renderIcon(st)}
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[11px] font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                      {test.name}
                    </p>
                    <p className="truncate text-[10px] text-[#78716C] dark:text-[#8C8378]">
                      {test.target} · {test.duration}
                    </p>
                  </div>
                </div>
                {renderBadge(st)}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-4 rounded-xl border border-[#E6E1D6] bg-[#EFECE4]/60 px-3 py-2.5 dark:border-[#2E2A25] dark:bg-[#25211D]/70">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#8C8378]">
          AI Analyzer Output
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
          {activeNote}
        </p>
      </div>
    </div>
  );
}
