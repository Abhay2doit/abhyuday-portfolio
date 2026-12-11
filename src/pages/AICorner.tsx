import Navigation from "@/components/Navigation";
import AICornerNavigation from "@/components/AICornerNavigation";
import ContactSection from "@/components/ContactSection";
import ProjectScope from "@/components/ProjectScope";
import { sitePath } from "@/data/profile";

type TileKey = "projects" | "workflows" | "ideas";

const content = {
  projects: {
    heading: "Applied AI architecture.",
    intro: "Integration design from the MCP connections I’ve delivered.",
    eyebrow: "Implemented integration",
    title: "Support application connectors and custom MCPs in the same workflow.",
    summary: "I built Nango-based connectors for monday.com and Microsoft Outlook Calendar, and added support for users to bring their own or niche MCP connections into dashboard workflows.",
    points: [
      { title: "Two connection paths", body: "The application connectors use Nango. User-provided MCP connections support other tools and services needed by the workflow." },
      { title: "A shared workflow surface", body: "Both connection types are available within dashboard workflows. The design supports the application integrations and the ability to bring additional MCPs into the same working environment." },
      { title: "Ownership through integration", body: "My work covered the application connectors and the support for custom connections in the dashboard, connecting the integration design to its use in a workflow." },
    ],
    link: "/projects/mcp-connectors/",
    linkLabel: "Read the MCP architecture case study",
  },
  workflows: {
    heading: "Agent workflows.",
    intro: "How I use an agent harness, reusable skills, and connectors in daily engineering.",
    eyebrow: "Working approach",
    title: "Make repeated work inspectable and reusable.",
    summary: "Claude is part of my daily engineering workflow. I’ve built agent loops to replace manual processes, created skills for recurring procedures, and connected the tools and information those tasks depend on.",
    points: [
      { title: "Define a repeatable procedure", body: "I turn recurring manual workflows into loops I can rerun. The instructions need to describe the task clearly enough that I can inspect the result and refine the next iteration." },
      { title: "Carry working instructions forward", body: "I create skills for repetitive tasks so a working procedure can be used again. This gives the workflow a reusable starting point across tasks." },
      { title: "Keep source context available", body: "I use multiple connectors to bring the information and tools the work depends on into the workflow. I stay responsible for reviewing the result and deciding what happens next." },
    ],
    link: "/ai-corner/reading/",
    linkLabel: "Read my notes on agent memory",
  },
  ideas: {
    heading: "Architecture questions.",
    intro: "Questions I want to evaluate as I develop my agent workflows.",
    eyebrow: "Open questions",
    title: "What should an agent carry into the next task?",
    summary: "I’m interested in retaining useful context across sessions. The design question is deciding what should persist, what needs its original evidence, and what should be checked against the source again.",
    points: [
      { title: "Which context remains useful?", body: "A decision or a working procedure may help across several tasks. I want to understand how to retain that context without accumulating every detail of the session." },
      { title: "When should context be refreshed?", body: "Source systems and requirements change. I want to test how a workflow can identify an assumption that needs a fresh check before it influences the next action." },
      { title: "How would I evaluate the design?", body: "Compare a fresh session with a session that has concise, source-linked memory. Look for repeated discovery, missed constraints, and stale assumptions before deciding whether the memory helps." },
    ],
    link: "/ai-corner/reading/#components-of-agent-memory",
    linkLabel: "Read the note behind these questions",
  },
} satisfies Record<TileKey, {
  heading: string; intro: string; eyebrow: string; title: string; summary: string;
  points: { title: string; body: string }[]; link: string; linkLabel: string;
}>;

const AICorner = ({ activeTile = "projects" }: { activeTile?: TileKey }) => {
  const page = content[activeTile];
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main id="main-content">
        <div className="container mx-auto px-4 py-16 md:px-8 md:py-24">
          <header className="max-w-4xl mb-12">
            <p className="eyebrow mb-4">AI Corner</p>
            <h1 className="section-title">{page.heading}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{page.intro}</p>
          </header>
          <AICornerNavigation active={activeTile} />
          <article className="ai-architecture-note mt-12">
            <div>
              <p className="eyebrow mb-4">{page.eyebrow}</p>
              <h2 className="text-3xl font-medium tracking-tight leading-tight max-w-3xl">{page.title}</h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-3xl">{page.summary}</p>
              <div className="mt-8 max-w-3xl">
                {page.points.map(point => (
                  <section key={point.title} className="border-t border-border py-6">
                    <h3 className="text-xl font-medium">{point.title}</h3>
                    <p className="mt-3 text-base leading-7 text-muted-foreground">{point.body}</p>
                  </section>
                ))}
              </div>
              <a className="text-link mt-6" href={sitePath(page.link)}>{page.linkLabel}</a>
            </div>
            {activeTile === "projects" && <figure className="project-evidence self-start">
              <ProjectScope slug="mcp-connectors" />
              <figcaption className="scope-caption">Application and custom connection paths</figcaption>
            </figure>}
          </article>
        </div>
      </main>
      <ContactSection />
    </div>
  );
};
export default AICorner;
