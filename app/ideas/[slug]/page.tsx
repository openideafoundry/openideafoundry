import { notFound } from "next/navigation";
import Link from "next/link";
import { getIdea, getIdeas } from "@/lib/ideas";
import { IdeaContent } from "@/lib/idea-content";
import { REPOSITORY_URL } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getIdeas().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) notFound();
  return { title: idea.title, description: idea.blurb, alternates: { canonical: `/ideas/${slug}` } };
}

export default async function IdeaPage({ params }: Props) {
  const idea = getIdea((await params).slug);
  if (!idea) notFound();

  return (
    <main id="main" className="shell section">
      <Link className="text-link" href="/ideas">← All ideas</Link>
      <header className="article-header">
        <div className="card-top">
          <span className="eyebrow">{`Idea / ${String(idea.number).padStart(3, "0")}`}</span>
          <span className="badge">Early idea</span>
        </div>
        <h1 className="page-title">{idea.title}</h1>
        <p className="lede">{idea.blurb}</p>
        <a className="text-link" href={`${REPOSITORY_URL}/tree/main/ideas/${idea.slug}`}>View idea files on GitHub <span aria-hidden="true">↗</span></a>
      </header>
      <div className="reading-layout">
        <aside className="page-index" aria-label="Idea sections">
          <p>In this write-up</p>
          {idea.sections.map((section, index) => (
            <a key={section.title} href={`#section-${index + 1}`}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{section.title}</a>
          ))}
        </aside>
        <div className="prose">
          {idea.sections.map((section, index) => (
            <section key={section.title} id={`section-${index + 1}`}>
              <span className="section-number" aria-hidden="true">{String(index + 1).padStart(2, "0")} /</span>
              <h2>{section.title}</h2>
              <IdeaContent text={section.content} />
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
