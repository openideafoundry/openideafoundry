import { IdeaCard } from "@/lib/idea-card";
import { getIdeas } from "@/lib/ideas";
export const metadata = { title: "Ideas", alternates: { canonical: "/ideas" } };
export default function Ideas() {
  return <main id="main" className="shell section"><p className="eyebrow">The workbench</p><h1 className="page-title">Ideas to build on.</h1><p className="lede">A starting point for your next build. Each idea links to its available material and a conversation for builders.</p><div className="idea-grid">{getIdeas().map((idea) => <IdeaCard key={idea.slug} idea={idea} />)}</div></main>;
}
