import Link from "next/link";
import type { Idea } from "@/lib/ideas";
export function IdeaCard({ idea }: { idea: Idea }) {
  return <article className="idea-card">
    <div className="card-top"><span className="eyebrow">{`Idea / ${String(idea.number).padStart(3, "0")}`}</span><span className="badge">Early idea</span></div>
    <div className="card-symbol" aria-hidden="true">↗</div>
    <h3><Link href={`/ideas/${idea.slug}`}>{idea.title}</Link></h3>
    <p>{idea.blurb}</p>
    <Link className="text-link" href={`/ideas/${idea.slug}`}>Explore idea <span aria-hidden="true">↗</span></Link>
  </article>;
}
