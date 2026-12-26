import { BookOpen, Braces, Cloud, Database, Layers, Network, Shield, Terminal, type LucideIcon } from "lucide-react";

/** Icons a course.json may request by name. Add an entry to support a new icon. */
const icons: Record<string, LucideIcon> = {
  BookOpen,
  Braces,
  Cloud,
  Database,
  Layers,
  Network,
  Shield,
  Terminal,
};

export function CourseIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}
