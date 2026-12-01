import {
  BookOpen, ShieldCheck, FileText, Lightbulb, Wrench, CircleCheck, Stamp, Send, Eye, RefreshCw,
  KeyRound, Gavel, Activity, Route, Server, Database, Lock, Users, Globe, Cloud, Boxes, Settings2,
  Layers, Link2, Mail, MessageSquare, CalendarClock, BarChart3, SlidersHorizontal, MoreHorizontal,
  Clock, Waypoints, LayoutDashboard,
} from 'lucide-react'

// Maps the string names used in /src/data to Lucide icons (tree-shaken: only these are bundled).
const MAP = {
  book: BookOpen, shield: ShieldCheck, file: FileText, bulb: Lightbulb, wrench: Wrench, check: CircleCheck,
  stamp: Stamp, send: Send, eye: Eye, refresh: RefreshCw, key: KeyRound, gavel: Gavel, pulse: Activity,
  route: Route, server: Server, db: Database, lock: Lock, users: Users, globe: Globe, cloud: Cloud,
  cells: Boxes, custom: Settings2, layers: Layers, link: Link2, mail: Mail, chat: MessageSquare,
  cal: CalendarClock, chart: BarChart3, sliders: SlidersHorizontal, dots: MoreHorizontal, clock: Clock,
  gateway: Waypoints, canvas: LayoutDashboard,
}

export default function Icon({ name, size = 18, className = '', strokeWidth = 1.8 }) {
  const C = MAP[name] || MoreHorizontal
  return <C size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />
}
