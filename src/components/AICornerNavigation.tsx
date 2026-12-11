import { BookOpen, Lightbulb, Sparkles, Workflow } from "lucide-react";
import { sitePath } from "@/data/profile";

const sections = [
  { key: "projects", label: "Integration design", path: "/ai-corner/", icon: Sparkles },
  { key: "workflows", label: "Agent workflows", path: "/ai-corner/workflows/", icon: Workflow },
  { key: "ideas", label: "Open questions", path: "/ai-corner/ideas/", icon: Lightbulb },
  { key: "reading", label: "Reading notes", path: "/ai-corner/reading/", icon: BookOpen },
] as const;

const AICornerNavigation = ({ active }: { active: typeof sections[number]["key"] }) => (
  <nav className="ai-section-nav" aria-label="AI Corner sections">
    {sections.map(({ key, label, path, icon: Icon }) => (
      <a key={key} href={sitePath(path)} aria-current={active === key ? "page" : undefined}>
        <Icon size={17} aria-hidden="true" />{label}
      </a>
    ))}
  </nav>
);

export default AICornerNavigation;
