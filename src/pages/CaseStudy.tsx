import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import ContactSection from "@/components/ContactSection";
import ProjectScope from "@/components/ProjectScope";
import { projects } from "@/data/projects";
import { sitePath } from "@/data/profile";
import NotFound from "./NotFound";

const CaseStudy = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFound />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main id="main-content">
        <article className="container mx-auto px-4 py-16 md:px-8 md:py-24">
          <a href={sitePath("/#projects")} className="text-link"><ArrowLeft aria-hidden="true" size={16} /> Architecture case studies</a>
          <header className="mt-12 max-w-4xl">
            <p className="eyebrow mb-5">{project.context}</p>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] md:text-6xl">{project.title}</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground">{project.problem}</p>
          </header>
          <figure className="work-figure my-12 md:my-16">
            <figcaption className="eyebrow mb-6">{slug === "self-serve-connectors" ? "Sample integration workflow" : "System scope"}</figcaption>
            <div className="case-study-scope">
              <div className="project-evidence"><ProjectScope slug={project.slug} /></div>
              <ol className="work-flow">
                {project.flow.map((step, index) => (
                  <li key={step}><span className="project-number">0{index + 1}</span><span>{step}</span></li>
                ))}
              </ol>
            </div>
          </figure>
          <div className="grid gap-12 md:grid-cols-12">
            <aside className="text-sm text-muted-foreground md:col-span-3" aria-label="Project context">
              <p>Abhyuday Bhadauriya<br />Architecture &amp; technical delivery</p>
              {project.technologies && <div className="mt-8">
                <h2 className="detail-label">System components</h2>
                <ul className="project-tools">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
              </div>}
            </aside>
            <div className="space-y-10 md:col-span-8">
              <section aria-labelledby="contribution"><h2 id="contribution" className="text-2xl font-semibold">Architecture and ownership</h2><p className="mt-4 text-lg leading-8 text-muted-foreground">{project.contribution}</p></section>
              <section aria-labelledby="decisions"><h2 id="decisions" className="text-2xl font-semibold">Design decisions</h2><p className="mt-4 text-lg leading-8 text-muted-foreground">{project.decisions}</p></section>
              {project.details && <section aria-labelledby="delivery-details">
                <h2 id="delivery-details" className="text-2xl font-semibold">System design</h2>
                <div className="case-study-details">
                  {project.details.map((detail) => <section key={detail.title}>
                    <h3 className="text-xl font-medium leading-snug">{detail.title}</h3>
                    <p className="mt-3 text-lg leading-8 text-muted-foreground">{detail.body}</p>
                    {detail.items && <ul className="case-study-items">{detail.items.map((item) => <li key={item}>{item}</li>)}</ul>}
                  </section>)}
                </div>
              </section>}
              <section aria-labelledby="outcome"><h2 id="outcome" className="text-2xl font-semibold">Delivery outcome</h2><p className="mt-4 text-lg leading-8">{project.outcome}</p></section>
              <a className="text-link border-t border-border pt-8" href={sitePath(`/projects/${next.slug}/`)}>Next: {next.title}<ArrowUpRight aria-hidden="true" size={16} /></a>
            </div>
          </div>
        </article>
        <ContactSection />
      </main>
    </div>
  );
};
export default CaseStudy;
