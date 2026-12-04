import AICornerNavigation from "@/components/AICornerNavigation";
import ContactSection from "@/components/ContactSection";
import Navigation from "@/components/Navigation";
import { readingNotes } from "@/data/reading";

const ReadingNotes = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <main id="main-content">
      <div className="reading-page container mx-auto px-4 md:px-8">
        <header className="reading-header">
          <p className="eyebrow">AI Corner</p>
          <h1>Reading notes.</h1>
          <p className="reading-intro">Papers and articles on AI agents, with the ideas I want to carry into my work.</p>
        </header>
        <AICornerNavigation active="reading" />
        <div className="reading-list">
          {readingNotes.map((note) => (
            <article key={note.slug} id={note.slug} className="reading-entry" aria-labelledby={`${note.slug}-title`}>
              <aside className="reading-meta" aria-label="Source details">
                <p className="eyebrow">{note.topic}</p>
                <p className="reading-status">Read <span aria-hidden="true">·</span> {note.kind}</p>
                <p>{note.publisher}<br />{note.author}</p>
                <p>Published<br /><time dateTime={note.published}>{note.publishedLabel}</time></p>
                <a href={note.url} className="text-link">Read the original</a>
              </aside>
              <div className="reading-body">
                <h2 id={`${note.slug}-title`}>{note.title}</h2>
                <p className="reading-summary">{note.summary}</p>
                <section className="reading-takeaway" aria-labelledby={`${note.slug}-takeaway`}>
                  <p className="eyebrow">What stayed with me</p>
                  <h3 id={`${note.slug}-takeaway`}>{note.takeaway}</h3>
                  <p>{note.reflection}</p>
                </section>
                <figure className="reading-memory-flow">
                  <figcaption className="detail-label">A way to think about it</figcaption>
                  <ol>
                    <li><span className="project-number">01</span><strong>Session history</strong><span>Keep the evidence available.</span></li>
                    <li><span className="project-number">02</span><strong>Useful notes</strong><span>Select what may help again.</span></li>
                    <li><span className="project-number">03</span><strong>Next session</strong><span>Load what the task needs.</span></li>
                  </ol>
                </figure>
                <section className="reading-experiment" aria-labelledby={`${note.slug}-experiment`}>
                  <h3 id={`${note.slug}-experiment`}>Experiment to try</h3>
                  <p>{note.experiment}</p>
                </section>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ContactSection />
    </main>
  </div>
);

export default ReadingNotes;
