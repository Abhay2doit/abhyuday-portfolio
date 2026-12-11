import { projects } from "@/data/projects";
import { sitePath } from "@/data/profile";
import ProjectScope from "./ProjectScope";

const ProjectsSection = () => (
  <section id="projects" className="section-space anchor-section border-t border-border" aria-labelledby="projects-title">
    <div className="container mx-auto px-4 md:px-8">
      <div data-reveal className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow mb-4">Selected architecture</p>
          <h2 id="projects-title" className="section-title">Systems I’ve designed and delivered.</h2>
        </div>
        <p className="max-w-sm text-base leading-7 text-muted-foreground">The constraints, design decisions, and delivery ownership behind four integration and data systems.</p>
      </div>
      <div className="project-stories">
        {projects.map((project) => (
          <article data-reveal key={project.slug} className="project-row project-story">
            <div className="project-evidence">
              <p className="project-context">{project.context}</p>
              <ProjectScope slug={project.slug} />
              <p className="scope-caption">System scope</p>
            </div>
            <div className="project-story-copy">
              <h3 className="max-w-3xl text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-3xl">
                <a className="project-title-link" href={sitePath(`/projects/${project.slug}/`)}>{project.title}</a>
              </h3>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">{project.problem}</p>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground"><span className="font-semibold text-foreground">Ownership: </span>{project.contribution}</p>
              <p className="project-outcome"><span>Outcome</span>{project.outcome}</p>
              <details className="project-decision">
                <summary>Architecture decision</summary>
                <p>{project.decisions}</p>
              </details>
              <a className="text-link mt-6" aria-label={`Read case study: ${project.title}`} href={sitePath(`/projects/${project.slug}/`)}>Read the case study</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
