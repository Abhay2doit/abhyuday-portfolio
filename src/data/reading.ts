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
    reflection: "The design question for me is what remains useful across sessions. I want concise context tied to its evidence, with a way to revisit a decision when the source or the requirements change.",
    experiment: "Compare a recurring workflow in a fresh session with the same workflow using concise, source-linked memory. Track repeated discovery, missed constraints, and stale assumptions to assess whether the memory improves the work.",
  },
] as const;
