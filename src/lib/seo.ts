import { profile, SITE_URL, siteUrl } from "@/data/profile";
import { projects } from "@/data/projects";
import { readingNotes } from "@/data/reading";

export const pagePaths = ["/", ...projects.map((project) => `/projects/${project.slug}/`), "/ai-corner/", "/ai-corner/workflows/", "/ai-corner/ideas/", "/ai-corner/reading/"];
export const metadataFor = (path: string) => {
  const project = projects.find((item) => path === `/projects/${item.slug}/`);
  if (project) return { title: `${project.title} | ${profile.name}`, description: `${project.problem} ${project.outcome}`, type: "article" };
  const pages: Record<string, { title: string; description: string }> = {
    "/": { title: `${profile.name} | Solutions Architecture, Applied AI & FDE`, description: profile.description },
    "/ai-corner/": { title: `Applied AI Integration Architecture | ${profile.name}`, description: "MCP integration design: Nango-based application connectors and user-provided MCP connections in dashboard workflows." },
    "/ai-corner/workflows/": { title: `Agent Workflows & Engineering Practice | ${profile.name}`, description: "Daily engineering with Claude in an agent harness, repeatable loops, reusable skills, and connected source context." },
    "/ai-corner/ideas/": { title: `Agent Architecture Questions | ${profile.name}`, description: "Open design questions about useful cross-session context, source evidence, and evaluating agent memory." },
    "/ai-corner/reading/": { title: `AI Systems Reading Notes | ${profile.name}`, description: "Papers and articles on agent systems, with design implications and proposed evaluations for memory and context." },
  };
  return { ...(pages[path] ?? { title: `Page not found | ${profile.name}`, description: "This page could not be found. Visit Abhyuday Bhadauriya’s portfolio." }), type: "website" };
};
export const structuredDataFor = (path: string) => {
  const personId = `${SITE_URL}#person`;
  const person = {
    "@type": "Person", "@id": personId, name: profile.name, url: SITE_URL,
    jobTitle: "Solutions Architect, Applied AI and Forward-Deployed Engineering",
    description: profile.description,
    worksFor: { "@type": "Organization", name: "Enterpret", url: "https://www.enterpret.com/" },
    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
    sameAs: [profile.linkedin, profile.github],
    knowsAbout: ["Applied AI", "Forward-deployed engineering", "Enterprise integration architecture", "AWS data pipelines", "MCP integrations", "Solution architecture"],
  };
  const project = projects.find((item) => path === `/projects/${item.slug}/`);
  const metadata = metadataFor(path);
  const page = path === "/" ? {
    "@type": "ProfilePage", "@id": `${SITE_URL}#profile`, url: SITE_URL,
    name: profile.name, description: profile.description, mainEntity: { "@id": personId },
  } : project ? {
    "@type": "Article", "@id": `${siteUrl(path)}#article`, url: siteUrl(path),
    headline: project.title, description: metadata.description,
    author: { "@id": personId }, mainEntityOfPage: siteUrl(path),
  } : {
    "@type": "CollectionPage", url: siteUrl(path), name: metadata.title,
    description: metadata.description, author: { "@id": personId },
  };
  const readingList = path === "/ai-corner/reading/" ? [{
    "@type": "ItemList", name: "Papers and articles read by Abhyuday Bhadauriya",
    itemListElement: readingNotes.map((note, index) => ({
      "@type": "ListItem", position: index + 1,
      item: { "@type": "Article", headline: note.title, url: note.url, datePublished: note.published,
        author: { "@type": "Person", name: note.author }, publisher: { "@type": "Organization", name: note.publisher } },
    })),
  }] : [];
  return { "@context": "https://schema.org", "@graph": [person, page, ...readingList] };
};
