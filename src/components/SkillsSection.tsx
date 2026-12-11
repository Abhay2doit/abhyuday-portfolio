import { sitePath } from "@/data/profile";
import SkillIconMarquee from "./SkillIconMarquee";

const practices = [
  {
    step: "01",
    label: "Agent loops",
    title: "Define the loop and its checks.",
    description: "I turn repeated manual workflows into agent loops I can rerun and inspect. The work includes defining the procedure and checking the result before carrying it forward.",
  },
  {
    step: "02",
    label: "Reusable skills",
    title: "Make the procedure reusable.",
    description: "I encode recurring procedures as skills, carrying working instructions into subsequent tasks. Reuse applies to the engineering process as well as the code.",
  },
  {
    step: "03",
    label: "Connectors",
    title: "Connect the systems the task depends on.",
    description: "I bring tools and source information into the workflow through connectors. My integration work includes Nango-based application connectors and support for custom MCP connections.",
  },
];

const SkillsSection = () => (
  <section id="skills" className="section-space anchor-section approach-section border-t border-border" aria-labelledby="skills-title">
    <div className="container mx-auto px-4 md:px-8">
      <div data-reveal className="approach-intro">
        <div>
          <p className="eyebrow mb-4">Engineering approach</p>
          <h2 id="skills-title" className="section-title">Engineering judgment.<span className="block text-primary">Applied to AI.</span></h2>
        </div>
        <div className="approach-statement">
          <p>My work spans enterprise integrations, data engineering, and applied AI. I define system boundaries and implementation choices around customer requirements, then stay with the delivery through validation and rollout.</p>
          <p>I use Claude within an agent harness in my daily engineering workflow. I build repeatable loops, encode recurring procedures as skills, and connect the tools the work depends on. The same judgment applies: decide what can be reused and inspect what the system produces.</p>
        </div>
      </div>

      <ul className="approach-flow">
        {practices.map((item) => (
          <li data-reveal key={item.label}>
            <div className="approach-step"><span className="project-number">{item.step}</span><span>{item.label}</span></div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>

      <div className="approach-footer">
        <p>Define the constraints. Make the design explicit. Stay accountable through rollout.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a className="text-link" href={sitePath("/ai-corner/workflows/")}>Agent workflow notes</a>
          <a className="text-link" href={sitePath("/ai-corner/reading/")}>Reading notes</a>
        </div>
      </div>
      <SkillIconMarquee />
    </div>
  </section>
);

export default SkillsSection;
