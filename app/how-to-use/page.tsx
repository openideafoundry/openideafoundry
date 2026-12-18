import { siteConfig } from "@/lib/site-config";

export const metadata = { title: "How to use", alternates: { canonical: "/how-to-use" } };

export default function HowToUse() {
  return (
    <main id="main" className="shell section">
      <header className="page-header">
        <p className="eyebrow"><span className="section-code">02 /</span> Make it your own</p>
        <h1 className="page-title">A starting point.<br /><span>Permission to build.</span></h1>
      </header>
      <div className="reading-layout">
        <aside className="page-index" aria-label="Usage guide sections">
          <p>In this guide</p>
          <a href="#explore"><span aria-hidden="true">01</span>Explore an idea</a>
          <a href="#use"><span aria-hidden="true">02</span>Use the material</a>
          <a href="#share"><span aria-hidden="true">03</span>Share your build</a>
        </aside>
        <div className="prose">
          <section id="explore">
            <span className="section-number" aria-hidden="true">01 /</span>
            <h2>Explore an idea</h2>
            <p>Read its write-up and follow the links to available files. An early idea is a starting point; it does not promise finished code, CAD, or prototypes.</p>
          </section>
          <section id="use">
            <span className="section-number" aria-hidden="true">02 /</span>
            <h2>Use the material</h2>
            <p>Code in this repository is licensed under the <a href={`${siteConfig.repository}/blob/main/LICENSE`}>MIT License</a>, copyright 2026 Open Idea Foundry contributors. You can use, copy, modify, distribute, and sell it; keep the copyright and permission notice with copies or substantial portions.</p>
            <p>Write-ups and drawings in this repository, copyright 2026 Open Idea Foundry contributors, are licensed under <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0 International (CC BY 4.0)</a>. You can share and adapt them, including commercially. Credit <strong>Open Idea Foundry</strong>, link to the source and license, and indicate changes. Do not imply endorsement or add restrictions that prevent others from using the licensed material.</p>
            <p>Suggested credit: “Based on material by Open Idea Foundry, licensed under CC BY 4.0.” Include the original material’s URL and describe any changes.</p>
            <p>See <a href={`${siteConfig.repository}/blob/main/CONTENT-LICENSE.md`}>CONTENT-LICENSE.md</a> for the content license. Linked repositories and third-party material have their own licenses; check them before reuse. All material is provided without warranty.</p>
          </section>
          <section id="share">
            <span className="section-number" aria-hidden="true">03 /</span>
            <h2>Share your build</h2>
            <p>Use the idea’s “Who’s building this?” discussion to share your progress or ask questions. <a href={siteConfig.discussions}>GitHub Discussions</a> is the public contact channel.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
