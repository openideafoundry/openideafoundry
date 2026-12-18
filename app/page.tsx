import Link from "next/link";
import { IdeaCard } from "@/lib/idea-card";
import { getIdeas } from "@/lib/ideas";
import { FoundryDrawing } from "@/lib/technical-art";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const ideas = getIdeas();

  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-content">
            <p className="eyebrow"><span className="section-code">[ OIF ]</span> Open ideas. Real possibilities.</p>
            <h1 id="hero-title">I create,<br /><span>you build.</span></h1>
            <p className="hero-copy">Ideas shared freely for others to build.</p>
            <div className="actions">
              <Link className="button" href="/ideas">Explore the ideas <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="/how-to-use">How it works <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <FoundryDrawing />
        </div>
        <dl className="shell spec-strip">
          <div><dt>{String(ideas.length).padStart(2, "0")}</dt><dd>Published {ideas.length === 1 ? "idea" : "ideas"}</dd></div>
          <div><dt>MIT</dt><dd>Code license</dd></div>
          <div><dt>CC BY 4.0</dt><dd>Write-ups &amp; drawings</dd></div>
        </dl>
      </section>

      <section className="shell section" aria-labelledby="workbench-title">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="section-code">01 /</span> The workbench</p><h2 id="workbench-title">Featured {ideas.length === 1 ? "idea" : "ideas"}</h2></div>
          <Link className="text-link" href="/ideas">View all ideas <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="featured-grid">
          {ideas.map((idea) => <IdeaCard key={idea.slug} idea={idea} />)}
          <div className="workbench-note">
            <span className="eyebrow"><span className="section-code">02 /</span> From idea to action</span>
            <h2>Pick it up.<br />Take it further.</h2>
            <p>Read the idea, check what exists, and join the conversation on GitHub Discussions.</p>
            <Link className="text-link" href="/how-to-use">Read the usage guide <span aria-hidden="true">→</span></Link>
            <div className="process-line" aria-hidden="true"><span>01</span><i /><span>02</span><i /><span>03</span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
