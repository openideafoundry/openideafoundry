import { siteConfig } from "@/lib/site-config";
import { FoundryMark } from "@/lib/technical-art";

export const metadata = { title: "About", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <main id="main" className="shell section">
      <header className="page-header">
        <p className="eyebrow"><span className="section-code">03 /</span> About the foundry</p>
        <h1 className="page-title">About Open Idea Foundry<span>.</span></h1>
      </header>
      <div className="about-grid">
        <div className="prose">
          <p>{siteConfig.mission}</p>
          <p>Open Idea Foundry shares ideas freely for others to build. Each idea has a public write-up, a place for project files, and a discussion where builders can share progress and questions.</p>
          <p>Anyone may build on these ideas. Code is shared under the MIT License; write-ups and drawings are shared under CC BY 4.0 with credit to Open Idea Foundry.</p>
        </div>
        <aside className="principle-panel" aria-label="The foundry principle">
          <p className="eyebrow">The principle</p>
          <FoundryMark />
          <h2>I create,<br />you build.</h2>
          <p>Ideas shared freely for others to build.</p>
        </aside>
      </div>
    </main>
  );
}
