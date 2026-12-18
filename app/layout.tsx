import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { FoundryMark } from "@/lib/technical-art";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteOrigin),
  title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
  description: siteConfig.shortDescription,
  openGraph: { type: "website", siteName: siteConfig.name, description: siteConfig.shortDescription },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link href="/" className="brand">
              <span className="brand-icon"><FoundryMark /></span>
              <span>Open Idea<br />Foundry<span className="brand-dot">.</span></span>
            </Link>
            <nav className="main-nav" aria-label="Main navigation">
              <Link href="/ideas"><span className="nav-number" aria-hidden="true">01</span>Ideas</Link>
              <Link href="/how-to-use"><span className="nav-number" aria-hidden="true">02</span>How to use</Link>
              <Link href="/about"><span className="nav-number" aria-hidden="true">03</span>About</Link>
              <a className="nav-external" href={siteConfig.discussions}>Discussions <span aria-hidden="true">↗</span></a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-inner">
            <div>
              <div className="footer-label">[ OIF ] / Open by design</div>
              <Link className="footer-brand" href="/">Open Idea Foundry.</Link>
              <p>I create, you build.</p>
            </div>
            <div className="footer-meta">
              <a href={siteConfig.discussions}>Contact via GitHub Discussions <span aria-hidden="true">↗</span></a>
              <p><Link href="/how-to-use">Code: MIT · Write-ups &amp; drawings: CC BY 4.0</Link></p>
              <p>© 2026 Open Idea Foundry contributors</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
