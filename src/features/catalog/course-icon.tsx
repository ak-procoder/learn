import {
  BookOpen,
  Bot,
  Braces,
  Brain,
  Cloud,
  CodeXml,
  Database,
  FileCode,
  Infinity as InfinityIcon,
  Layers,
  Network,
  Shield,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/** Icons a course.json may request by name. Add an entry to support a new icon. */
const icons: Record<string, LucideIcon> = {
  BookOpen,
  Bot,
  Braces,
  Brain,
  Cloud,
  CodeXml,
  Database,
  FileCode,
  Infinity: InfinityIcon,
  Layers,
  Network,
  Shield,
  Terminal,
  Workflow,
};

export function CourseIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}
