export const readingNotes = [
  {
    slug: "components-of-agent-memory",
    title: "The components of agent memory",
    kind: "Article",
    topic: "Agent memory",
    publisher: "Anthropic",
    author: "Lance Martin",
    published: "2026-11-06",
    publishedLabel: "6 November 2026",
    url: "https://www.anthropic.com/research/components-of-agent-memory",
    summary: "Anthropic explores how agents retain knowledge between sessions through saved notes, searchable history, and other memory representations. It also describes dreaming: using time between tasks to check and reorganize memory.",
    takeaway: "Carry forward the context that helps the next task.",
    reflection: "The part that interests me is deciding what is worth carrying into the next session. I want a small amount of useful context, with a way to find the evidence behind it.",
    experiment: "For a recurring workflow, compare a fresh session with a short, source-linked memory. Does it avoid repeated discovery without carrying forward stale assumptions?",
  },
] as const;
