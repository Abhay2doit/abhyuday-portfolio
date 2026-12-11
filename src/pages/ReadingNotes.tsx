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
          <p className="reading-intro">Papers and articles on agent systems, with the design questions they raise for my engineering work.</p>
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
                  <p className="eyebrow">Design implication</p>
                  <h3 id={`${note.slug}-takeaway`}>{note.takeaway}</h3>
                  <p>{note.reflection}</p>
                </section>
                <section className="reading-experiment" aria-labelledby={`${note.slug}-experiment`}>
                  <h3 id={`${note.slug}-experiment`}>Proposed evaluation</h3>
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
