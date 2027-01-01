import {
  LayoutDashboard,
  Images,
  FileText,
  Music2,
  MessageSquare,
  CalendarDays,
  Inbox,
  Search,
  Eye,
  Settings,
  type LucideIcon,
} from "lucide-react";

import type { AdminTranslationKey } from "../i18n/translations";

interface StudioNavigationItem {
  to: string;
  label: AdminTranslationKey;
  icon: LucideIcon;
}

export const nav: StudioNavigationItem[] = [
  {
    to: "",
    label: "nav.dashboard",
    icon: LayoutDashboard,
  },
  {
    to: "media",
    label: "nav.media",
    icon: Images,
  },
  {
    to: "content",
    label: "nav.content",
    icon: FileText,
  },
  {
    to: "repertoire",
    label: "nav.repertoire",
    icon: Music2,
  },
  {
    to: "reviews",
    label: "nav.reviews",
    icon: MessageSquare,
  },
  {
    to: "bookings",
    label: "nav.bookings",
    icon: Inbox,
  },
  {
    to: "calendar",
    label: "nav.calendar",
    icon: CalendarDays,
  },
  {
    to: "seo",
    label: "nav.seo",
    icon: Search,
  },
  {
    to: "preview",
    label: "nav.preview",
    icon: Eye,
  },
  {
    to: "settings",
    label: "nav.security",
    icon: Settings,
  },
];
