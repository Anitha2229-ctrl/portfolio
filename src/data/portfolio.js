/**
 * Single source of truth for all portfolio content.
 * Edit your name, email, links, projects, and bio here — the entire site updates automatically.
 */

export const PROFILE = {
  initials: 'AR',
  name: 'Aarav Rao',
  role: 'AI & QA Automation Engineer',
  headlineStart: 'Building self-healing systems that keep software',
  headlineAccent: 'trustworthy.',
  summary:
    'I design autonomous test frameworks, LLM evaluation harnesses, and cross-platform automation across web, Android, and iOS — pairing deterministic verification with practical AI triage.',
  availability: 'Available for Staff QA & AI Engineering roles',
  location: 'Bengaluru, India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  email: 'hello@aaravrao.dev',
  resumeUrl: '#contact',
  currentFocus: ['LLM Evals', 'Playwright', 'Appium', 'Self-Healing Suites'],
  socials: [
    { label: 'GitHub', href: 'https://github.com/aaravrao', handle: '@aaravrao' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/aaravrao', handle: 'in/aaravrao' },
    { label: 'Email', href: 'mailto:hello@aaravrao.dev', handle: 'hello@aaravrao.dev' },
  ],
};

export const METRICS = [
  { value: '98.4%', label: 'CI pass reliability', detail: 'After retry & flake quarantine' },
  { value: '3×', label: 'Faster regressions', detail: 'Scheduled parallel suites' },
  { value: '4', label: 'Target platforms', detail: 'Web · Android · iOS · API' },
];

export const PRINCIPLES = [
  {
    title: 'Never strip an assertion',
    body: 'Auto-repair fixes brittle selectors and setup steps — it is forbidden from weakening checks to fake green runs.',
  },
  {
    title: 'AI explains, code verifies',
    body: 'Scheduled runs execute saved pytest scripts deterministically. LLMs step in only to explore flows or diagnose failures.',
  },
  {
    title: 'Quarantine, don’t ignore',
    body: 'Failed tests retry once automatically. A second-try pass flags the test as flaky instead of hiding real regressions.',
  },
];

export const DEMO_TESTS = [
  {
    id: 'web-checkout',
    name: 'checkout_applies_promo_code',
    target: 'Web · Playwright',
    duration: '1.8s',
    outcome: 'passed',
    note: 'Verified cart discount math & order summary state.',
  },
  {
    id: 'android-auth',
    name: 'mobile_login_masks_creds',
    target: 'Android · Appium',
    duration: '3.2s',
    outcome: 'passed',
    note: 'Credentials redacted prior to AI explorer snapshot.',
  },
  {
    id: 'ios-search',
    name: 'catalog_filter_debounces',
    target: 'iOS · BrowserStack',
    duration: '2.4s',
    outcome: 'flaky',
    note: 'Retry #1 timed out on hydration; retry #2 passed (marked flaky).',
  },
  {
    id: 'demo-planted',
    name: 'subtotal_matches_tax_rule',
    target: 'Validator · AI Triage',
    duration: '0.9s',
    outcome: 'failed',
    note: 'Planted bug caught: tax rounded before discount subtraction (Δ ₹12.40).',
  },
];

export const PROJECTS = [
  {
    id: 'ai-testing-framework',
    featured: true,
    category: 'AI + LLM',
    year: '2026',
    badge: 'Flagship · Local Workspace',
    title: 'AI Testing Framework',
    subtitle: 'Autonomous desktop QA platform for Web, Android, and iOS',
    summary:
      'A desktop automation app that turns plain user workflows into validated Python pytest suites. It explores apps with AI, enforces repair guardrails, runs scheduled checks, flags flaky tests, explains failures, and outputs Excel reports plus a live dashboard.',
    tags: ['Python', 'Anthropic API', 'Playwright', 'Appium', 'pytest', 'Flask', 'SQLite', 'APScheduler'],
    highlights: [
      'Self-validating code generator with up to 3 repair attempts that cannot remove assertions',
      'Single-file LLM adapter (`llm.py`) keeping AI provider logic isolated and credential-masked',
      'Cross-platform execution across Chromium, local Android USB/emulators, iOS Xcode, and BrowserStack',
      'Role-based desktop login with lockout protection, Excel reporting (`openpyxl`), and Windows Setup.exe installer',
    ],
    pipeline: ['Workflow YAML', 'AI Explorer', 'Code Validator', 'Playwright / Appium', 'Failure Analyzer', 'Excel Report'],
    metrics: [
      { label: 'Repair cap', value: '3 tries' },
      { label: 'Auto-retry policy', value: '2× flake check' },
      { label: 'Session auth', value: '12h / 5-try lock' },
    ],
    snippetTitle: 'autotest/pipeline_flow.py (conceptual architecture)',
    snippet: `def run_workflow(workflow_yaml: str) -> RunReport:
    # 1. AI understands steps with credentials masked first
    steps = explorer.parse_flow(workflow_yaml, mask_secrets=True)

    # 2. Generate pytest code and validate without weakening checks
    script = generator.build_tests(steps)
    checked = validator.verify_or_repair(script, max_repairs=3, forbid_assert_removal=True)

    # 3. Run deterministically; retry once to surface flaky behavior
    result = runner.execute_pytest(checked, retries=1)

    # 4. Call AI only to explain failures, then export dashboard + Excel
    diagnostics = [analyzer.explain(f) for f in result.failures]
    return report.export_excel(result, diagnostics)`,
    repoUrl: 'https://github.com/aaravrao/ai-testing-framework',
    liveUrl: null,
  },
  {
    id: 'llm-eval-harness',
    featured: false,
    category: 'AI + LLM',
    year: '2026',
    badge: 'Open Source',
    title: 'PromptLens Eval Harness',
    subtitle: 'Regression testing & rubric scoring for production LLM agents',
    summary:
      'CLI and JSON dashboard for running golden-dataset evaluations across prompt revisions, comparing groundedness, latency p95, token cost, and deterministic schema assertions before shipping.',
    tags: ['Python', 'pytest', 'JSON Schema', 'Anthropic API', 'GitHub Actions'],
    highlights: [
      'Deterministic structural checks run before LLM-as-judge rubrics to cut eval cost by 60%',
      'Diff view highlighting exact prompt regressions between baseline and candidate commits',
      'Fails CI pull requests when accuracy drops below configured suite thresholds',
    ],
    pipeline: ['Golden Dataset', 'Runner Pool', 'Schema Checks', 'Rubric Judge', 'PR Gate'],
    metrics: [
      { label: 'Eval cost cut', value: '60%' },
      { label: 'Suites tracked', value: '140+ cases' },
    ],
    snippetTitle: 'eval.config.yaml',
    snippet: `suite: support-triage-v4
baseline: main
gates:
  schema_valid: 1.00
  groundedness: 0.92
  p95_latency_ms: 1800
judge:
  skip_if_schema_fails: true`,
    repoUrl: 'https://github.com/aaravrao/promptlens-evals',
    liveUrl: null,
  },
  {
    id: 'flakeguard-ci',
    featured: false,
    category: 'Tooling',
    year: '2025',
    badge: 'Internal Tool',
    title: 'FlakeGuard CI',
    subtitle: 'Automated flake scoring, trace capture & quarantine tracker',
    summary:
      'Analyzes historical JUnit/SQLite test artifacts to rank intermittent failures by blast radius, attaches Playwright traces and video clips to Slack digests, and tracks MTTR to green.',
    tags: ['TypeScript', 'React', 'SQLite', 'Playwright', 'Webhooks'],
    highlights: [
      'Rolling 30-day stability index for every spec file across CI pipelines',
      'Automatic grouping of duplicate stack traces to eliminate alert fatigue',
      'One-click quarantine PR generator with owner tagging and expiration dates',
    ],
    pipeline: ['JUnit Logs', 'Signature Hash', 'Stability Score', 'Auto-Quarantine', 'Digest'],
    metrics: [
      { label: 'Triage time', value: '-54%' },
      { label: 'Noise reduction', value: '4.2×' },
    ],
    snippetTitle: 'flake-score.ts',
    snippet: `export function classifyRun(attempts: ('pass' | 'fail')[]) {
  if (attempts.length === 1 && attempts[0] === 'pass') return 'stable';
  if (attempts.includes('pass') && attempts.includes('fail')) return 'flaky';
  return 'broken';
}`,
    repoUrl: 'https://github.com/aaravrao/flakeguard-ci',
    liveUrl: null,
  },
  {
    id: 'cross-device-lab',
    featured: false,
    category: 'Web & Mobile',
    year: '2025',
    badge: 'Case Study',
    title: 'Cross-Device Matrix Runner',
    subtitle: 'Unified Appium + Playwright orchestration for release sign-off',
    summary:
      'Standardized test runner bridging local Android emulators, macOS Xcode simulators, and BrowserStack cloud devices behind a single declarative YAML spec and credential vault.',
    tags: ['Appium', 'Playwright', 'YAML', 'Docker', 'BrowserStack'],
    highlights: [
      'Zero code changes when switching between local USB devices and cloud hubs',
      'Normalized screenshot diffs and structured Excel/HTML sign-off bundles',
      'Parallel sharding cutting nightly mobile regression from 110 min to 29 min',
    ],
    pipeline: ['YAML Spec', 'Device Resolver', 'Sharded Runs', 'Trace Bundle', 'Sign-Off'],
    metrics: [
      { label: 'Nightly suite', value: '110 → 29m' },
      { label: 'OS targets', value: 'Android & iOS' },
    ],
    snippetTitle: 'matrix.yaml',
    snippet: `targets:
  - platform: web
    engine: playwright
    browsers: [chromium, webkit]
  - platform: android
    engine: appium
    device: pixel-8-api-34
  - platform: ios
    engine: appium
    provider: browserstack`,
    repoUrl: 'https://github.com/aaravrao/cross-device-matrix',
    liveUrl: null,
  },
];

export const STACK_GROUPS = [
  {
    title: 'Test Automation',
    accent: 'terracotta',
    items: [
      { name: 'Playwright', note: 'E2E web & trace debugging' },
      { name: 'Appium', note: 'Android & iOS automation' },
      { name: 'pytest', note: 'Fixtures, plugins & retries' },
      { name: 'BrowserStack', note: 'Cloud device farms' },
    ],
  },
  {
    title: 'AI & LLM Engineering',
    accent: 'sage',
    items: [
      { name: 'Anthropic Claude', note: 'Flow exploration & triage' },
      { name: 'Prompt Evals', note: 'Golden sets & guardrails' },
      { name: 'Code Validators', note: 'AST checks & safe repair' },
      { name: 'Secret Masking', note: 'Safe prompt sanitization' },
    ],
  },
  {
    title: 'Backend & Scheduling',
    accent: 'stone',
    items: [
      { name: 'Python 3.12', note: 'Core frameworks & CLIs' },
      { name: 'Flask', note: 'Local desktop web UIs' },
      { name: 'APScheduler', note: 'Cron & background runs' },
      { name: 'NSIS / Packaging', note: 'Windows installer builds' },
    ],
  },
  {
    title: 'Data & Reporting',
    accent: 'stone',
    items: [
      { name: 'SQLite', note: 'Run history & flake metrics' },
      { name: 'openpyxl', note: 'Executive Excel reports' },
      { name: 'React + Tailwind', note: 'Dashboards & tooling UI' },
      { name: 'GitHub Actions', note: 'CI gates & artifacts' },
    ],
  },
];

export const METHODOLOGY = [
  {
    step: '01',
    title: 'Explore & Model',
    desc: 'Capture user journeys in concise YAML flows while automatically redacting passwords and test secrets before any LLM call.',
  },
  {
    step: '02',
    title: 'Generate & Guardrail',
    desc: 'Synthesize readable pytest suites, validate syntax and imports, and cap auto-repairs without allowing assertion deletion.',
  },
  {
    step: '03',
    title: 'Run & Isolate Flakes',
    desc: 'Execute saved scripts deterministically across web and mobile. Automatically retry failures once to distinguish flakiness from bugs.',
  },
  {
    step: '04',
    title: 'Explain & Report',
    desc: 'Invoke AI strictly on real failures to summarize root causes, persisting history in SQLite and structured Excel reports.',
  },
];

export const EXPERIENCE = [
  {
    period: '2024 — Present',
    role: 'Lead AI & QA Automation Engineer',
    company: 'Independent / Product Engineering',
    summary:
      'Architected the AI Testing Framework desktop platform for automated web, Android, and iOS regression suites with LLM-assisted failure triage.',
    highlights: ['Built end-to-end Python + Playwright + Appium runner', 'Shipped Windows installer & RBAC login flow'],
  },
  {
    period: '2022 — 2024',
    role: 'Senior SDET',
    company: 'Northstar Commerce Labs',
    summary:
      'Led migration from brittle Selenium suites to parallel Playwright and API contract tests, stabilizing release trains across 6 product squads.',
    highlights: ['Cut nightly regression duration by 68%', 'Introduced automated flake quarantine scoring'],
  },
  {
    period: '2020 — 2022',
    role: 'QA Automation Engineer',
    company: 'PulseGrid Systems',
    summary:
      'Developed mobile automation pipelines and scheduled reporting dashboards serving engineering managers and compliance sign-off.',
    highlights: ['Authored Appium device matrix utilities', 'Automated Excel & JUnit release summaries'],
  },
];

export const ARTICLES = [
  {
    id: 'why-auto-repair-needs-guardrails',
    date: 'Nov 2026',
    readTime: '5 min read',
    tag: 'AI Testing',
    title: 'Why self-healing tests should never delete assertions',
    excerpt:
      'When an LLM tries too hard to make CI green, it quietly removes the check that caught your bug. Here is the validation rule that prevents it.',
    paragraphs: [
      'Most demos of AI-powered test repair celebrate a single metric: turning a red suite green. In production QA, that incentive is dangerous. A test that fails its assertion might be catching the exact pricing or auth regression you hoped to stop.',
      'In my AI Testing Framework, repair loops follow two strict invariants: first, a repair may fix broken locators, waits, or setup boilerplate, but it is blocked if the assertion count drops or checks become weaker. Second, after three failed repair attempts, the framework halts and hands the failure back to a human engineer.',
      'The result is a healthier contract with the AI: automate the tedious diagnostics and syntax fixes, while keeping verification honest and deterministic.',
    ],
  },
  {
    id: 'deterministic-schedules-ai-triage',
    date: 'Aug 2026',
    readTime: '4 min read',
    tag: 'Architecture',
    title: 'Run saved scripts on cron; call AI only when things break',
    excerpt:
      'Separating test execution from LLM inference cuts costs by an order of magnitude, removes nondeterminism, and keeps CI fast.',
    paragraphs: [
      'Running an LLM agent live on every nightly test step sounds impressive until you look at latency, API bills, and false variability. A test suite should behave like a calibrated instrument, not an improvisation.',
      'I prefer a two-phase pipeline: use AI upfront during authoring and flow exploration (with credentials masked first) to produce clean, reviewable pytest scripts. Once saved, scheduled runs execute plain Python through Playwright and Appium.',
      'Only when a script genuinely fails — after one automatic retry filters out transient flakes — does the analyzer invoke the model to draft a clear, actionable failure summary.',
    ],
  },
];
