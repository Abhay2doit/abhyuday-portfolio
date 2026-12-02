import { featuredProjects, supportingProjects } from "@/data/projects";
import { sitePath } from "@/data/profile";
import ProjectScope from "./ProjectScope";

const ProjectsSection = () => (
  <section id="projects" className="section-space anchor-section border-t border-border" aria-labelledby="projects-title">
    <div className="container mx-auto px-4 md:px-8">
      <div data-reveal className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow mb-4">Selected work</p>
          <h2 id="projects-title" className="section-title">Problems I’ve worked through.</h2>
        </div>
        <p className="max-w-sm text-base leading-7 text-muted-foreground">Moving customer data, building reusable connectors, and delivering within real access constraints.</p>
      </div>
      <div className="project-stories">
        {featuredProjects.map((project) => (
          <article data-reveal key={project.slug} className="project-row project-story">
            <div className="project-evidence">
              <p className="project-context">{project.context}</p>
              <ProjectScope slug={project.slug} />
              <p className="scope-caption">Scope of the work</p>
            </div>
            <div className="project-story-copy">
              <h3 className="max-w-3xl text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-3xl">
                <a className="project-title-link" href={sitePath(`/projects/${project.slug}/`)}>{project.title}</a>
              </h3>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">{project.problem}</p>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground"><span className="font-semibold text-foreground">My contribution: </span>{project.contribution}</p>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground"><span className="font-semibold text-foreground">Key decisions: </span>{project.decisions}</p>
              <p className="project-outcome"><span>Outcome</span>{project.outcome}</p>
              <a className="text-link mt-6" aria-label={`Read case study: ${project.title}`} href={sitePath(`/projects/${project.slug}/`)}>Read the case study</a>
            </div>
          </article>
        ))}
      </div>
      <div className="supporting-work" aria-labelledby="supporting-work-title">
        <h3 id="supporting-work-title" className="text-2xl tracking-tight">More engineering work</h3>
        <ul className="supporting-projects">
          {supportingProjects.map((project) => (
            <li key={project.slug} className="supporting-project">
              <div>
                <p className="project-context mb-3">{project.context}</p>
                <h4 className="text-xl leading-snug tracking-tight"><a className="project-title-link" href={sitePath(`/projects/${project.slug}/`)}>{project.title}</a></h4>
                <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">{project.contribution}</p>
              </div>
              <a className="text-link" aria-label={`Read case study: ${project.title}`} href={sitePath(`/projects/${project.slug}/`)}>Read the case study</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
