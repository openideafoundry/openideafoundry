import { readFileSync } from "node:fs";
import { join } from "node:path";

// Only ideas explicitly approved by the owner belong in this list.
const publishedSlugs = ["dynamic-vent"] as const;
export const IDEA_SECTIONS = [
  "Problem", "Who it's for", "How it could work",
  "What exists already (CAD/code/prototypes)", "Open questions", "Who's building this?",
] as const;
export type Idea = {
  number: number;
  slug: string;
  title: string;
  blurb: string;
  sections: { title: string; content: string }[];
};

export function parseIdea(slug: string, markdown: string): Omit<Idea, "number"> {
  const [intro, ...parts] = markdown.trim().split(/^## /m);
  const [heading, ...lines] = intro.trim().split("\n");
  const sections = parts.map((part) => {
    const [title, ...body] = part.split("\n");
    return { title: title.trim(), content: body.join("\n").trim() };
  });
  if (!heading.startsWith("# ") || sections.length !== IDEA_SECTIONS.length ||
      sections.some((section, index) => section.title !== IDEA_SECTIONS[index] || !section.content)) {
    throw new Error(`Invalid idea README: ${slug}`);
  }
  return { slug, title: heading.slice(2).trim(), blurb: lines.join("\n").trim(), sections };
}
export function getIdea(slug: string): Idea | undefined {
  const index = publishedSlugs.findIndex((published) => published === slug);
  if (index === -1) return undefined;
  return {
    ...parseIdea(slug, readFileSync(join(process.cwd(), "ideas", slug, "README.md"), "utf8")),
    number: index + 1,
  };
}
export function getIdeas(): Idea[] {
  return publishedSlugs.map((slug) => getIdea(slug)!);
}
