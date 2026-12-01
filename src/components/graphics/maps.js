// Node/edge definitions for the two governance diagrams.

export const SMALL_MAP = {
  viewBox: '0 0 760 390',
  nodes: [
    { id: 'user', x: 60, y: 40, label: 'User', icon: 'users' },
    { id: 'canvas', x: 380, y: 40, label: 'Canvas', icon: 'canvas' },
    { id: 'prompt', x: 700, y: 40, label: 'Prompt', icon: 'chat' },
    { id: 'catalog', x: 60, y: 190, label: 'Catalog', icon: 'book' },
    { id: 'gw', x: 380, y: 190, label: 'AI Gateway', icon: 'gateway', tone: 'dark', size: 52 },
    { id: 'policy', x: 700, y: 190, label: 'Policy', icon: 'shield', tone: 'gold' },
    { id: 'evidence', x: 220, y: 340, label: 'Evidence', icon: 'file', tone: 'gold' },
    { id: 'intel', x: 520, y: 340, label: 'Intelligence', icon: 'bulb' },
  ],
  edges: [
    { from: 'user', to: 'canvas', color: 'gray', dir: 'h' },
    { from: 'canvas', to: 'prompt', color: 'gray', dir: 'h' },
    { from: 'canvas', to: 'gw', color: 'gold', flow: true },
    { from: 'prompt', to: 'policy', color: 'violet' },
    { from: 'catalog', to: 'gw', color: 'gold', dir: 'h', flow: true, dur: 5 },
    { from: 'gw', to: 'policy', color: 'gold', dir: 'h', flow: true, dur: 4.5 },
    { from: 'gw', to: 'evidence', color: 'gold', flow: true, dur: 5 },
    { from: 'gw', to: 'intel', color: 'gray' },
    { from: 'evidence', to: 'intel', color: 'gray', dir: 'h' },
    { from: 'policy', to: 'intel', color: 'gray' },
  ],
}

export const BIG_MAP = {
  viewBox: '0 0 560 700',
  nodes: [
    { id: 'user', x: 110, y: 36, label: 'User', icon: 'users' },
    { id: 'p1', x: 280, y: 36, label: 'Prompt', icon: 'chat' },
    { id: 'p2', x: 450, y: 36, label: 'Prompt', icon: 'chat' },
    { id: 'ident', x: 110, y: 160, label: 'Identity', icon: 'key' },
    { id: 'model', x: 280, y: 160, label: 'Model', icon: 'cells' },
    { id: 'gw', x: 450, y: 160, label: 'AI Gateway', icon: 'gateway' },
    { id: 'policy', x: 280, y: 300, label: 'Policy', icon: 'shield', tone: 'dark', size: 48 },
    { id: 'review', x: 110, y: 440, label: 'Review', icon: 'eye', tone: 'green' },
    { id: 'deploy', x: 280, y: 440, label: 'Deployment', icon: 'send', tone: 'green' },
    { id: 'evid', x: 450, y: 440, label: 'Evidence', icon: 'file', tone: 'green' },
    { id: 'appr', x: 110, y: 575, label: 'Approval', icon: 'stamp', tone: 'gold' },
    { id: 'inc1', x: 280, y: 575, label: 'Incident', icon: 'pulse', tone: 'red' },
    { id: 'inc2', x: 450, y: 575, label: 'Incident', icon: 'pulse', tone: 'red' },
  ],
  edges: [
    { from: 'user', to: 'ident', color: 'gold', label: 'Request', flow: true },
    { from: 'user', to: 'model', color: 'violet' },
    { from: 'p1', to: 'model', color: 'gold', flow: true, dur: 5 },
    { from: 'p2', to: 'gw', color: 'gold', flow: true, dur: 4.5 },
    { from: 'ident', to: 'policy', color: 'gold' },
    { from: 'model', to: 'policy', color: 'gold', label: 'Model', flow: true },
    { from: 'gw', to: 'policy', color: 'gold' },
    { from: 'policy', to: 'review', color: 'green', label: 'Evaluation' },
    { from: 'policy', to: 'deploy', color: 'green', flow: true, dur: 5 },
    { from: 'policy', to: 'evid', color: 'green' },
    { from: 'review', to: 'appr', color: 'red', label: 'Sign-off' },
    { from: 'deploy', to: 'inc1', color: 'red', label: 'Runtime' },
    { from: 'evid', to: 'inc2', color: 'red', label: 'Response' },
  ],
}

// ---- Compact phone layouts (narrower viewBox so labels stay readable at ~350px wide) ----
export const SMALL_MAP_M = {
  viewBox: '0 0 360 430', fs: 11, efs: 10, ns: 46,
  nodes: [
    { id: 'user', x: 56, y: 40, label: 'User', icon: 'users' },
    { id: 'canvas', x: 180, y: 40, label: 'Canvas', icon: 'canvas' },
    { id: 'prompt', x: 304, y: 40, label: 'Prompt', icon: 'chat' },
    { id: 'catalog', x: 56, y: 210, label: 'Catalog', icon: 'book' },
    { id: 'gw', x: 180, y: 210, label: 'AI Gateway', icon: 'gateway', tone: 'dark', size: 46 },
    { id: 'policy', x: 304, y: 210, label: 'Policy', icon: 'shield', tone: 'gold' },
    { id: 'evidence', x: 100, y: 365, label: 'Evidence', icon: 'file', tone: 'gold' },
    { id: 'intel', x: 260, y: 365, label: 'Intelligence', icon: 'bulb' },
  ],
  edges: SMALL_MAP.edges,
}

const COLX = { 110: 60, 280: 180, 450: 300 }
export const BIG_MAP_M = {
  viewBox: '0 0 360 700', fs: 11, efs: 10, ns: 46,
  nodes: BIG_MAP.nodes.map((n) => ({ ...n, x: COLX[n.x] })),
  edges: BIG_MAP.edges,
}
