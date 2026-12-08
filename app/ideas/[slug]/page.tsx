import { notFound } from "next/navigation";
import Link from "next/link";
import { getIdea, getIdeas } from "@/lib/ideas";
import { IdeaContent } from "@/lib/idea-content";
import { REPOSITORY_URL } from "@/lib/site-config";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getIdeas().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) notFound();
  return { title: idea.title, description: idea.blurb, alternates: { canonical: `/ideas/${slug}` } };
}
export default async function IdeaPage({ params }: Props) {
  const idea = getIdea((await params).slug);
  if (!idea) notFound();
  return <main id="main" className="shell section"><Link className="text-link" href="/ideas">← All ideas</Link><div className="article-header"><span className="badge">Early idea</span><h1 className="page-title">{idea.title}</h1><p className="lede">{idea.blurb}</p><a className="text-link" href={`${REPOSITORY_URL}/tree/main/ideas/${idea.slug}`}>View idea files on GitHub ↗</a></div><div className="prose">{idea.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><IdeaContent text={section.content} /></section>)}</div></main>;
}
