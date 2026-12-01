// Central place for brand + navigation + contact details.
export const SITE = {
  name: 'SourceControl',
  tagline: 'AI should earn your trust.',
  email: 'hello@sourcecontrol.ai',
  year: new Date().getFullYear(),
  sheetUrl: import.meta.env.VITE_GOOGLE_SCRIPT_URL || '',
}

export const NAV_LINKS = [
  { label: 'Why SourceControl', to: '/#why' },
  { label: 'Agent Gateway', to: '/#entry' },
  { label: 'Canvas', to: '/#entry' },
  { label: 'Platform', to: '/#platform' },
  { label: 'Solutions', to: '/#lifecycle' },
  { label: 'Pricing', to: '/#pricing' },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Why SourceControl', to: '/#why' },
      { label: 'Agent Gateway', to: '/#entry' },
      { label: 'Canvas', to: '/#entry' },
      { label: 'Platform', to: '/#platform' },
      { label: 'Solutions', to: '/#lifecycle' },
      { label: 'Resources', to: '/#enterprise' },
    ],
  },
  {
    title: 'SourceControl',
    links: [
      { label: 'About', to: '/#why' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms Of Use', to: '#' },
      { label: 'Privacy Policy', to: '#' },
      { label: 'Refund Policy', to: '#' },
      { label: 'Copyright & IP', to: '#' },
    ],
  },
]

export const TICKER = [
  { badge: 'NEW', text: 'Observe. Govern. Prove. Improve. Your platform, your rules.', cta: 'See how it works', to: '/#how' },
  { badge: 'NEW', text: 'Introducing SourceControl Gateway: one control point for every AI.', cta: 'Read more', to: '/#entry' },
  { badge: 'NEW', text: 'Compare, evaluate and decide on models with evidence, not opinion.', cta: 'Explore Canvas', to: '/#entry' },
]
