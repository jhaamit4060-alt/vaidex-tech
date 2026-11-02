import {
  Database,
  Globe,
  Bot,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Target,
  Lightbulb,
  Code,
  Server,
  Cloud,
  Database as DatabaseIcon,
  Zap,
  Shield,
  ArrowRight,
  X as XIcon,
  Clock,
  Mail,
  Phone,
  MapPin,
  Loader2,
  AlertCircle,
  FileText,
  Star,
  Sun,
  Moon,
  Eye,
  Handshake,
  BookOpen,
} from 'lucide-react';
import type { SVGProps } from 'react';

const CubeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const HeartPulseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 14.12 3a7 7 0 0 0-7 7c0 7.2 6 11 8 11" />
    <path d="M9 14v-2.5" />
    <path d="M9.5 11.5h1" />
    <path d="M11 14v-5" />
  </svg>
);

const Building2Icon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 0 2-2h2" />
    <path d="M10 6h4" />
    <path d="M10 18h4" />
  </svg>
);

const GraduationCapIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5.342" />
    <path d="M18 16h.5a1 1 0 0 1 .5.5c0 .5-.17 1-.5 1H21v-9a1 1 0 0 0-1-1" />
    <path d="M21 11a1 1 0 0 1 1 1v9" />
  </svg>
);

const StoreIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12" />
    <path d="M4 10c0 6 8 12 8 12" />
    <path d="M15 1a6 6 0 0 1 6 6v6" />
    <path d="M9 1a6 6 0 0 0-6 6v6" />
    <path d="M20 10V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
  </svg>
);

const HomeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const FilterIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

const FlaskConicalIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 2v7.31" />
    <path d="M14 2v7.31" />
    <path d="M8.5 2h7" />
    <path d="M7 16l-1 5h14l-1-5z" />
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </svg>
);

const QuoteIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1H3c0 2.5 3.5 4 5 4z" />
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.5 3.5 4 5 4z" />
  </svg>
);

const BarChart3Icon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 3v18h18" />
    <path d="m19 9-5 5-4-4-3 3" />
  </svg>
);

const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const Building2IconCustom = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 0 2-2h2" />
    <path d="M10 6h4" />
    <path d="M10 18h4" />
  </svg>
);

type IconComponent = React.ComponentType<any>;

export const iconMap: Record<string, IconComponent> = {
  database: Database,
  cube: CubeIcon,
  globe: Globe,
  bot: Bot,
  'heart-pulse': HeartPulseIcon,
  building2: Building2Icon,
  'graduation-cap': GraduationCapIcon,
  store: StoreIcon,
  home: HomeIcon,
  briefcase: BriefcaseIcon,
  'check-circle': CheckCircle,
  'chevron-down': ChevronDown,
  'chevron-up': ChevronUp,
  target: Target,
  lightbulb: Lightbulb,
  code: Code,
  server: Server,
  cloud: Cloud,
  database2: DatabaseIcon,
  zap: Zap,
  shield: Shield,
  'arrow-right': ArrowRight,
  'external-link': ExternalLinkIcon,
  filter: FilterIcon,
  x: XIcon,
  clock: Clock,
  mail: Mail,
  phone: Phone,
  'map-pin': MapPin,
  loader2: Loader2,
  'alert-circle': AlertCircle,
  'file-text': FileText,
  quote: QuoteIcon,
  star: Star,
  'building2-alt': Building2IconCustom,
  'flask-conical': FlaskConicalIcon,
  menu: MenuIcon,
  sun: Sun,
  moon: Moon,
  'bar-chart-3': BarChart3Icon,
  users: UsersIcon,
  eye: Eye,
  handshake: Handshake,
  'book-open': BookOpen,
} as const;

export type IconName = keyof typeof iconMap;

export interface IconProps {
  name: IconName;
  className?: string;
  style?: React.CSSProperties;
  'aria-hidden'?: boolean | 'true' | 'false';
}

export function Icon({ name, className = '', style, 'aria-hidden': ariaHidden = true, ...props }: IconProps) {
  const Component = iconMap[name];
  if (!Component) {
    console.warn(`Icon "${name}" not found in iconMap`);
    return null;
  }
  return <Component className={className} style={style} aria-hidden={ariaHidden} {...props} />;
}