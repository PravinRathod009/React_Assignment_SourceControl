// All Home-page copy lives here so it can be edited without touching components.

export const MODELS = [
  ['Z.AI', 'GLM-5'], ['Meta', 'Llama 3.1 405B'], ['MiniMax', 'MiniMax M2.5'],
  ['Anthropic', 'Claude Mythos 5.1'], ['OpenAI', 'GPT-5.5'], ['OpenAI', 'GPT-6 Astra'],
  ['Anthropic', 'Claude Opus 5'], ['Google', 'Gemma 4 27B'], ['DeepSeek', 'DeepSeek V3.2'],
  ['OpenAI', 'GPT-5.6 Sol'], ['Anthropic', 'Claude Sonnet 5'], ['Moonshot AI', 'Kimi K2.5'],
  ['NVIDIA', 'Nemotron 3 Super 120B'], ['Mistral', 'Mistral Large 2'], ['xAI', 'Grok 4'],
]

export const HERO_BUCKETS = [
  { id: 'gateway', label: 'GATEWAY', color: '#2dd4bf' },
  { id: 'models', label: 'MODELS', color: '#4f8cff' },
  { id: 'judge', label: 'JUDGE', color: '#e0b24a' },
  { id: 'canvas', label: 'CANVAS', color: '#8b7cf6' },
]
// Gold "verified" items: let these through, they fall into the governance buckets.
export const HERO_SAFE = ['grounded result', 'verified reply', 'approved answer', 'cited source', 'policy-checked', 'signed output', 'audited reply', 'trusted result']
// Red threats: click / tap them to destroy before they cross the breach line.
export const HERO_THREATS = ['jailbreak', 'prompt injection', 'data exfil', 'credential theft', 'model drift', 'shadow AI', 'poisoned data']

export const TRUST = {
  title: 'AI should earn your trust.',
  body: 'SourceControl helps people and organizations compare, govern, trace and improve AI across every model, application and decision.',
}

export const WHY = {
  eyebrow: 'Why',
  title: 'Why SourceControl',
  lead1: 'AI can sound confident and still be wrong.',
  lead2: 'AI systems can work and still be ungoverned.',
  body: 'SourceControl exists so people and organizations can understand what their AI did, why it did it, what governed it, and whether it deserves their trust.',
  kicker: 'Do not just compare AI answers. Prove why one deserves your trust.',
  cards: [
    { id: 'roulette', title: 'Model roulette', text: 'Models get picked by habit or hype, without consistent evidence of which one fits the task.' },
    { id: 'shadow', title: 'Shadow AI', text: 'AI tools and integrations get adopted outside approved channels, so no one has the full picture.' },
    { id: 'blind', title: 'Runtime blind spots', text: 'Once AI is live, it is hard to see which policies applied and what actually happened.' },
    { id: 'audit', title: 'Audit reconstruction pain', text: 'When questions come, teams rebuild the story by hand from scattered logs and screenshots.' },
  ],
}

export const HOW = {
  eyebrow: 'How',
  title: 'How SourceControl works',
  steps: [
    { n: 1, t: 'Observe', d: 'Know which AI systems exist, who owns them and what they connect to.' },
    { n: 2, t: 'Govern', d: 'Apply policy to AI requests before they reach a model, tool or data source.' },
    { n: 3, t: 'Prove', d: 'Keep connected evidence of what happened, what was decided and why.' },
    { n: 4, t: 'Improve', d: 'Use that evidence to find risk, cost and quality issues, then act on them.' },
  ],
}

export const CONNECTED = {
  eyebrow: 'Signature',
  title: 'One connected view of AI trust',
  body: 'See how people, prompts, models, policies and evidence connect, from the first request to the final outcome.',
}

export const ENTRY = {
  eyebrow: 'Entry points',
  title: 'Start where AI enters your organization',
  items: [
    { kind: 'canvas', label: 'AI for people:', name: 'SourceControl Canvas' },
    { kind: 'gateway', label: 'AI for systems:', name: 'SourceControl AI Gateway' },
  ],
}

export const PLATFORM = {
  eyebrow: 'Platform layer',
  title: 'One platform underneath',
  body: 'Catalog, Policy, Evidence and Intelligence are shared by every SourceControl product, so context and records stay connected.',
  layers: [
    { name: 'Catalog', tone: 'slate', icon: 'book' },
    { name: 'Policy', tone: 'violet', icon: 'shield' },
    { name: 'Evidence', tone: 'teal', icon: 'file' },
    { name: 'Intelligence', tone: 'green', icon: 'bulb' },
  ],
}

export const LIFECYCLE = {
  title: 'One platform.',
  accent: 'A complete AI governance lifecycle.',
  steps: [
    { t: 'Build', d: 'Define purpose, owner and boundaries as the system takes shape.', icon: 'wrench' },
    { t: 'Evaluate', d: 'Test each version against clear criteria and keep the results.', icon: 'check' },
    { t: 'Approve', d: 'Approve a specific version, with its evidence and conditions.', icon: 'stamp' },
    { t: 'Deploy', d: 'Ship what was approved, and know where it runs.', icon: 'send' },
    { t: 'Observe', d: 'Follow runtime decisions, exceptions and cost in context.', icon: 'eye' },
    { t: 'Evidence', d: 'Keep a connected record of decisions and outcomes.', icon: 'file' },
    { t: 'Improve', d: 'Feed what you learn back into policy and the next version.', icon: 'refresh' },
  ],
}

export const ENTERPRISE = {
  eyebrow: 'Enterprise readiness',
  title: 'Built for enterprise trust',
  body: 'Designed for teams that need control, traceability and clear accountability in regulated or security-conscious environments.',
  items: [
    ['key', 'Identity and access'], ['gavel', 'Policy enforcement'], ['pulse', 'Availability'],
    ['route', 'Traceability'], ['server', 'Deployment flexibility'], ['db', 'Data controls'],
    ['lock', 'Security and privacy'], ['users', 'Role-based access'], ['globe', 'Residency-aware architecture'],
  ],
}

export const PRICING = {
  eyebrow: 'Pricing philosophy',
  title: ['Simple pricing', 'for governed AI'],
  body: 'Pay for what you govern. Not for every feature we build.',
  items: [
    { icon: 'gateway', t: 'AI Gateway', d: 'Governed model access' },
    { icon: 'canvas', t: 'Canvas', d: 'Compare and evaluate AI' },
    { icon: 'cells', t: 'Cells', d: 'Isolated governed environments' },
    { icon: 'cloud', t: 'Cloud', d: 'Run in your cloud' },
    { icon: 'custom', t: 'Custom', d: 'Tailored to your setup' },
    { icon: 'shield', t: 'Policy', d: 'Included', included: true },
    { icon: 'file', t: 'Evidence', d: 'Included', included: true },
    { icon: 'bulb', t: 'Intelligence', d: 'Included', included: true },
  ],
}

export const CTA = { title: ['Observe.', 'Govern.', 'Prove.'], accent: 'Improve.', foot: 'AI should earn your trust.' }
