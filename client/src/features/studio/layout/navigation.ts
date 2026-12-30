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
} from "lucide-react";

export const nav = [
  { to: "", label: "Dashboard", icon: LayoutDashboard },
  { to: "media", label: "Medien", icon: Images },
  { to: "content", label: "Website-Texte", icon: FileText },
  { to: "repertoire", label: "Repertoire", icon: Music2 },
  { to: "reviews", label: "Kundenstimmen", icon: MessageSquare },
  { to: "bookings", label: "Anfragen", icon: Inbox },
  { to: "calendar", label: "Kalender", icon: CalendarDays },
  { to: "seo", label: "SEO & Sprachen", icon: Search },
  { to: "preview", label: "Vorschau", icon: Eye },
  { to: "settings", label: "Sicherheit", icon: Settings },
];
