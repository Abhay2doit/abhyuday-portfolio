import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { projects } from "@/data/projects";
import { sitePath } from "@/data/profile";
import EnterpriseDemo from "./EnterpriseDemo";
import { IngestionDemo, McpDemo } from "./WorkflowDemos";
import ConnectorDemo from "./ConnectorDemo";
import "@/styles/selected-work.css";

type Demo = {
  Art: (props: { step: number }) => JSX.Element;
  heading: string;
  caption: string;
  stages: readonly string[];
  dark?: boolean;
};

const demos: Record<string, Demo> = {
  "high-volume-etl": {
    Art: IngestionDemo,
    heading: "AWS ingestion pipeline",
    caption: "Step Functions orchestrates Lambda functions to ingest around a million records a day.",
    stages: ["Deliver the batch", "Transform records", "Ingest into the platform"],
  },
  "self-serve-connectors": {
    Art: ConnectorDemo,
    heading: "Self-serve integrations",
    caption:
      "I built seven connectors. This example follows three datasets from ingestion and cleanup to workspace exports.",
    stages: ["Ingest three datasets", "Remove duplicates", "Load the workspace", "Export cleaned data"],
    dark: true,
  },
  "customer-data-delivery": {
    Art: EnterpriseDemo,
    heading: "Enterprise data delivery",
    caption: "S3 replication with KMS lets customers deliver data without granting direct database access.",
    stages: ["Export records to S3", "Replicate with KMS", "Ingest the export"],
    dark: true,
  },
  "mcp-connectors": {
    Art: McpDemo,
    heading: "MCP workflows",
    caption: "Dashboard workflows can use monday.com, Outlook Calendar and a customer’s own MCP servers together.",
    stages: ["Get tasks from monday.com", "Find time in Outlook", "Call a custom MCP tool"],
  },
};

// Each illustration runs once on entry. The viewer can then replay it or
// inspect any stage independently, including when reduced motion is enabled.
function WorkflowDemo({ demo }: { demo: Demo }) {
  const panel = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<"idle" | "playing" | "paused" | "selected" | "complete">("idle");
  const { Art, heading, stages, dark } = demo;
  const playing = mode === "playing";
  const running = visible && playing;
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let first = true;
    const enter = () => {
      if (first && !preference.matches) {
        setStep(1);
        setMode("playing");
      }
      first = false;
    };
    const element = panel.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.intersectionRatio >= 0.45;
        setVisible(inView);
        if (inView) enter();
      },
      { threshold: 0.45 },
    );
    observer.observe(element);
    const stop = () => {
      if (preference.matches) setMode((current) => (current === "playing" ? "paused" : current));
    };
    preference.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", stop);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (step === stages.length) setMode("complete");
      else setStep(step + 1);
    }, 1550);
    return () => window.clearTimeout(timer);
  }, [running, step, stages]);

  const replay = mode === "complete" || (mode === "selected" && step === stages.length);
  const action = playing ? "Pause" : replay ? "Replay" : "Play";
  const Icon = playing ? Pause : replay ? RotateCcw : Play;
  return (
    <div
      className={dark ? "work-cover work-dark" : "work-cover"}
      ref={panel}
      data-running={running}
      data-still={mode === "selected" || mode === "idle" || mode === "complete"}
      role="group"
      aria-label={heading + " demo"}
    >
      <Art step={step} />
      <div className="demo-controls">
        <button
          className="demo-play"
          aria-label={action + " " + heading + " demo"}
          title={action + " demo"}
          onClick={() => {
            if (replay || !step) setStep(1);
            setMode(playing ? "paused" : "playing");
          }}
        >
          <span>
            <Icon size={15} strokeWidth={2} fill={replay ? "none" : "currentColor"} aria-hidden />
          </span>
        </button>
        <span className="demo-label">{step ? stages[step - 1] : "Play demo"}</span>
        <div className="demo-steps">
          {stages.map((name, index) => (
            <button
              key={name}
              aria-pressed={index + 1 === step}
              title={name}
              aria-label={`Step ${index + 1}, ${name}`}
              data-done={index + 1 < step}
              onClick={() => {
                setMode("selected");
                setStep(index + 1);
              }}
            >
              <span />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectWorkflow({ slug }: { slug: string }) {
  const demo = demos[slug];
  return demo ? <WorkflowDemo demo={demo} /> : null;
}

const ProjectsSection = () => (
  <section id="projects" className="section-space anchor-section selected-work" aria-labelledby="projects-title">
    <div className="container mx-auto">
      <h2 id="projects-title" className="section-title">
        Selected work<sup>{String(projects.length).padStart(2, "0")}</sup>
      </h2>
      <div className="work-grid">
        {projects.map(({ slug, title, context }) => {
          const demo = demos[slug];
          const heading = demo?.heading ?? title;
          return (
            <article data-reveal key={slug}>
              <ProjectWorkflow slug={slug} />
              <a
                className="work-link"
                href={sitePath(`/projects/${slug}/`)}
                aria-label={`${heading} — Read case study: ${title}`}
              >
                <h3>
                  {heading}
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.65} />
                </h3>
                <p>{demo?.caption ?? context}</p>
              </a>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);
export default ProjectsSection;
