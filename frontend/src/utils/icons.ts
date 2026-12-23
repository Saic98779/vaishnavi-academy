import {
  BookOpen,
  Target,
  Award,
  Languages,
  Star,
  MessageCircle,
  FileText,
  Mic,
  MapPin,
  Users,
  Search,
  Calculator,
  LucideIcon,
  HelpCircle,
} from 'lucide-react'

const ICON_MAP: Record<string, LucideIcon> = {
  BookOpen,
  Target,
  Award,
  Languages,
  Star,
  MessageCircle,
  FileText,
  Mic,
  MapPin,
  Users,
  Search,
  Calculator,
}

export function getIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? HelpCircle
}
