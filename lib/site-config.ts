export const SITE_DOMAIN = "openideafoundry.com";
export const SITE_ORIGIN = `https://www.${SITE_DOMAIN}`;
export const REPOSITORY_URL = "https://github.com/openideafoundry/openideafoundry";
export const siteConfig = {
  name: "Open Idea Foundry",
  mission: "I create, you build.",
  shortDescription: "Ideas shared freely for others to build.",
  domain: SITE_DOMAIN,
  siteOrigin: SITE_ORIGIN,
  repository: REPOSITORY_URL,
  discussions: `${REPOSITORY_URL}/discussions`,
} as const;
