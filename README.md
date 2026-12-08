# Open Idea Foundry

**I create, you build.**

Ideas shared freely for others to build.

- Website: [www.openideafoundry.com](https://www.openideafoundry.com)
- Public contact: [GitHub Discussions](https://github.com/openideafoundry/openideafoundry/discussions)

## Stack

Next.js 16.2.4 App Router, React 19.2.4, TypeScript, Tailwind CSS v4
(`@tailwindcss/postcss`), ESLint (`eslint-config-next`), and Vitest.
This is a separate site and repository, with its own content and foundry palette.
No database, environment variables, analytics, or paid services are required.

## Development

Use Node.js 20.9 or newer and npm.

```sh
npm install
npm run dev
```

Before opening a PR:

```sh
npm run lint
npx tsc --noEmit
npm test
npm run build
```

## Structure

- `app/`: home, ideas, idea detail, how-to-use, about, shared layout, and Open Graph image.
- `lib/site-config.ts`: identity, domain, canonical origin, and GitHub links.
- `lib/ideas.ts`: explicit approved publication list and README loader.
- `ideas/<slug>/README.md`: the idea's source of truth, with six required sections.
- `ideas/<slug>/code/` and `cad/`: idea assets; `.gitkeep` preserves empty directories.

Only publish ideas the owner explicitly approves. Some projects are private. Never scan
other repositories to populate this site or infer details for an early idea.
Dynamic Vent is the only seeded early idea; project files will be added here.
The site renders a small Markdown subset: paragraphs and HTTPS links.

## Licensing

- **Code:** [MIT](LICENSE), copyright 2026 Open Idea Foundry contributors. Preserve the copyright
  and permission notice when reusing copies or substantial portions.
- **Write-ups and drawings:** [CC BY 4.0](CONTENT-LICENSE.md). Credit
  **Open Idea Foundry**, link to the source and license, and
  indicate changes. Linked projects and third-party materials have their own licenses.

See the site's `/how-to-use` page for reuse and attribution guidance.

## Deployment

The canonical origin is **https://www.openideafoundry.com**;
`SITE_DOMAIN` is `openideafoundry.com`. Configure the hosting provider to redirect
the apex domain to www when connecting the domain.

Never upload local files or builds to Vercel. Use the Vercel Git integration;
production must come only from merged commits. No environment variables are needed.
Changes go through a branch and PR into `main`; do not merge without owner approval.
