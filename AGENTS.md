<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Open Idea Foundry

Mission: “I create, you build.” Ideas shared freely for others to build.

## Working rules

- Keep the site anonymous. Never include personal names, bios, emails, or links to personal accounts in published content, source, documentation, comments, or tests.
- GitHub Discussions at `https://github.com/openideafoundry/openideafoundry/discussions` is the only public contact channel.
- Ideas are credited only to the name a contributor chooses. Do not infer or expose a contributor's identity; use an anonymous or project credit consistent with the anonymity rule.
- Future community ideas require owner approval before publishing. Some projects are private; never discover and publish projects automatically.
- Do not invent idea details, assets, builder activity, or progress. Keep unknowns visibly undocumented.
- Keep the explicit publication list in `lib/ideas.ts`. Each approved idea lives in `ideas/<slug>/README.md` with the six established sections and `code/` and `cad/` directories. `.gitkeep` preserves empty directories in Git.
- No database, environment variables, analytics, or paid services.
- SITE_DOMAIN is `openideafoundry.com`; SITE_ORIGIN is `https://www.openideafoundry.com`. Use www canonical URLs for every page.
- REPOSITORY_URL is `https://github.com/openideafoundry/openideafoundry`. Use this project account for all repository and Discussions links.
- Code is MIT, copyright 2026 Open Idea Foundry contributors. Write-ups and drawings are CC BY 4.0; credit Open Idea Foundry. Third-party material retains its own license.

## Deployment

- Never deploy locally to Vercel, including previews. Do not run `vercel`, `vercel deploy`, `vercel --prod`, or `vercel --prebuilt` to upload local files or builds.
- Commit and push to GitHub first. Production only comes from merged commits through the Vercel Git integration, with no environment variables.
- Work on a branch and open a PR into main. Do not merge without owner approval.

## Validation

Run `npm install`, `npm run lint`, `npx tsc --noEmit`, `npm test`, and `npm run build` before requesting review. Keep the anonymity regression test passing.
