import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

// Escape identifying terms so the guard itself does not publish those identities.
const personalReferences = /\u0044ittrich|\u0053hane|51\u004dagnum/i;

function filesUnder(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(path) : [path];
  });
}

it("keeps published content and contributor instructions free of personal references", () => {
  const files = [
    ...["app", "lib", "ideas"].flatMap(filesUnder),
    "README.md", "LICENSE", "CONTENT-LICENSE.md", "AGENTS.md",
  ];
  const violations = files.filter((file) => personalReferences.test(readFileSync(file, "utf8")));
  expect(violations, "Personal references must be removed from these files").toEqual([]);
});
