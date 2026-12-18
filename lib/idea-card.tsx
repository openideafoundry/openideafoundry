import Link from "next/link";
import type { Idea } from "@/lib/ideas";

export function IdeaCard({ idea }: { idea: Idea }) {
  const number = String(idea.number).padStart(3, "0");

  return (
    <article className="idea-card">
      <div className="card-top"><span className="eyebrow">{`Idea / ${number}`}</span><span className="badge">Early idea</span></div>
      <div className="card-index" aria-hidden="true">{number}</div>
      <h3><Link href={`/ideas/${idea.slug}`}>{idea.title}</Link></h3>
      <p>{idea.blurb}</p>
      <div className="card-footer">
        <Link className="text-link" href={`/ideas/${idea.slug}`}>Explore idea <span aria-hidden="true">↗</span></Link>
        <span>Idea write-up</span>
      </div>
    </article>
  );
}
