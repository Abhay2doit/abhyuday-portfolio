import { profile, siteUrl } from "@/data/profile";
import { projects } from "@/data/projects";
import { metadataFor, pagePaths } from "@/lib/seo";

export const crawlerIndex = () => [
  `# ${profile.name}`,
  "",
  `> ${profile.description}`,
  "",
  "## Profile and experience",
  `- [Portfolio](${siteUrl()}): Introduction, selected work, experience, engineering background, and contact details.`,
  `- [LinkedIn](${profile.linkedin})`,
  `- [GitHub](${profile.github})`,
  "",
  "## Selected work",
  ...projects.map((project) => `- [${project.title}](${siteUrl(`/projects/${project.slug}/`)}): ${project.problem}`),
  "",
  "## AI notes",
  ...pagePaths.filter((route) => route.startsWith("/ai-corner/")).map((route) => {
    const page = metadataFor(route);
    return `- [${page.title.replace(` | ${profile.name}`, "")}](${siteUrl(route)}): ${page.description}`;
  }),
  "",
].join("\n");
