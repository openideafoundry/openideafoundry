import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { getIdea, getIdeas, IDEA_SECTIONS, parseIdea } from "./ideas";
import { REPOSITORY_URL, SITE_DOMAIN, SITE_ORIGIN, siteConfig } from "./site-config";

describe("idea publication", () => {
  it("publishes only the explicitly approved idea", () => {
    expect(getIdeas().map((idea) => idea.slug)).toEqual(["dynamic-vent"]);
    expect(readdirSync("ideas", { withFileTypes: true }).filter((item) => item.isDirectory()).map((item) => item.name)).toEqual(["dynamic-vent"]);
    const idea = getIdea("dynamic-vent")!;
    expect(idea.number).toBe(1);
    expect(idea.sections.map((section) => section.title)).toEqual(IDEA_SECTIONS);
    expect(idea.blurb).toBe("Flush-mount aluminum HVAC floor vent for hardwood floors, installed with a size-specific routing template.");
    expect(idea.sections[3].content).toContain("No CAD, DXF or code files are published in this repository yet.");
    expect(idea.sections[5].content).toContain("https://github.com/openideafoundry/openideafoundry/discussions/1");
  });
  it("rejects unknown and traversal slugs before reading the filesystem", () => {
    for (const slug of ["private-project", "../LICENSE", "constructor", "toString"]) {
      expect(getIdea(slug)).toBeUndefined();
    }
  });
  it("rejects missing, reordered, and empty required sections", () => {
    const source = readFileSync("ideas/dynamic-vent/README.md", "utf8");
    expect(() => parseIdea("broken", source.replace("## Problem", "## Other"))).toThrow("Invalid idea README");
    expect(() => parseIdea("broken", source.replace(/(## Problem\n)[\s\S]*?(?=## Who)/, "$1\n"))).toThrow("Invalid idea README");
    expect(() => parseIdea("broken", source.split("## Open questions")[0])).toThrow("Invalid idea README");
  });
  it("uses the requested www canonical origin", () => {
    expect(SITE_DOMAIN).toBe("openideafoundry.com");
    expect(SITE_ORIGIN).toBe("https://www.openideafoundry.com");
    expect(REPOSITORY_URL).toBe("https://github.com/openideafoundry/openideafoundry");
    expect(siteConfig.discussions).toBe(`${REPOSITORY_URL}/discussions`);
    expect(siteConfig.shortDescription).toBe("Ideas shared freely for others to build.");
  });
});
