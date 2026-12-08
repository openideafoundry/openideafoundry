import Link from "next/link";
import { IdeaCard } from "@/lib/idea-card";
import { getIdeas } from "@/lib/ideas";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return <main id="main"><section className="hero"><div className="shell hero-grid"><div>
    <p className="eyebrow"><span className="status-dot" /> Open ideas. Real possibilities.</p>
    <h1>I create,<br /><span>you build.</span></h1>
    <p className="hero-copy">Ideas shared freely for others to build.</p>
    <div className="actions"><Link className="button" href="/ideas">Explore the ideas <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/how-to-use">How it works →</Link></div>
  </div><div className="foundry-art" aria-hidden="true"><div className="art-label">OPEN IDEA FOUNDRY / EST. 2026</div><div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-core">↗</div><div className="art-caption">A starting point.<br />What happens next is up to you.</div></div></div></section>
    <section className="shell section"><div className="section-heading"><div><p className="eyebrow">The workbench</p><h2>Featured idea</h2></div><Link className="text-link" href="/ideas">View all ideas ↗</Link></div>
      <div className="featured-grid">{getIdeas().map((idea) => <IdeaCard key={idea.slug} idea={idea} />)}<div className="workbench-note"><span className="eyebrow">From idea to action</span><h2>Pick it up.<br />Take it further.</h2><p>Read the idea, check what exists, and join the conversation on GitHub Discussions.</p><Link className="text-link" href="/how-to-use">Read the usage guide →</Link></div></div>
    </section></main>;
}
