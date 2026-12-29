import { useEffect } from 'react'
import {
  Archive,
  BookOpen,
  Building2,
  Earth,
  Flag,
  Globe2,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  Layers,
  MessagesSquare,
  Scale,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { SectionId } from '../data/types'

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = `${title} — Agora`
  }, [title])
}

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true" className="logo-mark">
      <circle cx="22" cy="22" r="21" fill="#D9A05B" />
      <circle cx="22" cy="22" r="17.5" fill="none" stroke="#F8F1E4" strokeWidth="1" opacity="0.55" />
      <path d="M10.5 18.5 22 10l11.5 8.5" fill="none" stroke="#173F35" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 19v11M19.2 19v11M24.8 19v11M30.5 19v11M10.5 32.5h23" fill="none" stroke="#173F35" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

const sectionIcons: Record<string, LucideIcon> = {
  user: UserRound,
  heart: HeartHandshake,
  users: Users,
  compass: BookOpen,
  layers: Layers,
  megaphone: Users,
  globe: Globe2,
  landmark: Landmark,
  messages: MessagesSquare,
  scale: Scale,
  building: Building2,
  columns: Flag,
  archive: Archive,
  handshake: Handshake,
  earth: Earth,
}

export function SectionIcon({ icon, size = 20, strokeWidth = 1.8 }: { icon: string; size?: number; strokeWidth?: number }) {
  const Icon = sectionIcons[icon] ?? BookOpen
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" />
}

export function ExamIcon({ size = 20 }: { size?: number }) {
  return <GraduationCap size={size} strokeWidth={1.8} aria-hidden="true" />
}

export function ProgressRing({
  value,
  size = 132,
  stroke = 10,
  color = '#D9A05B',
  track = 'rgba(255,255,255,0.16)',
  children,
}: {
  value: number
  size?: number
  stroke?: number
  color?: string
  track?: string
  children?: React.ReactNode
}) {
  const clamped = Math.max(0, Math.min(100, value))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (clamped / 100) * circumference
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Postęp ${Math.round(clamped)}%`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="ring-progress"
          style={{ ['--ring-circ' as string]: circumference }}
        />
      </svg>
      <div className="ring-content">{children}</div>
    </div>
  )
}

export function ProgressBar({ value, color, height = 6, dark = false }: { value: number; color?: string; height?: number; dark?: boolean }) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div
      className={`progress-bar ${dark ? 'progress-bar--dark' : ''}`}
      style={{ height }}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: `${clamped}%`, background: color }} />
    </div>
  )
}

export function SectionBadge({ id, label, accent, soft }: { id: SectionId; label: string; accent: string; soft: string }) {
  return (
    <span className="section-badge" style={{ color: accent, backgroundColor: soft }}>
      <span className="section-badge-roman">{id}</span>
      {label}
    </span>
  )
}