import { siteConfig } from "@/lib/site-config";

export const metadata = { title: "About", alternates: { canonical: "/about" } };
export default function About() {
  return (
    <main id="main" className="shell section">
      <h1 className="page-title">About Open Idea Foundry</h1>
      <div className="prose">
        <p>{siteConfig.mission}</p>
        <p>Open Idea Foundry shares ideas freely for others to build. Each idea has a public write-up, a place for project files, and a discussion where builders can share progress and questions.</p>
        <p>Anyone may build on these ideas. Code is shared under the MIT License; write-ups and drawings are shared under CC BY 4.0 with credit to Open Idea Foundry.</p>
      </div>
    </main>
  );
}
