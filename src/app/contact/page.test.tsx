import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");

const STREET_FRAGMENTS = [
  "Saham",
  "Kumasi",
  "Wuse",
  "Shop B18",
  "Alexandria",
  "904101",
] as const;

const SOURCE_EXT = /\.(tsx?|jsx?|md|css|html)$/;

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".git" || name === ".next") {
      continue;
    }
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      walk(path, out);
      continue;
    }
    if (SOURCE_EXT.test(name) && !name.includes(".test.")) {
      out.push(path);
    }
  }
  return out;
}

function isPrivacySource(path: string): boolean {
  const rel = relative(root, path).replaceAll("\\", "/");
  return rel.startsWith("src/app/privacy/");
}

describe("Contact office address", () => {
  test("Office line is Abuja, Nigeria", () => {
    const src = readFileSync(join(root, "src/app/contact/page.tsx"), "utf8");
    expect(src).toContain("<p className=\"eyebrow\">Office</p>");
    expect(src).toContain("<p>Abuja, Nigeria</p>");
  });

  test("non-privacy pages and source contain no street fragments", () => {
    const files = [
      ...walk(join(root, "src")).filter((path) => !isPrivacySource(path)),
      join(root, "README.md"),
    ];
    const hits: string[] = [];
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      for (const fragment of STREET_FRAGMENTS) {
        if (text.includes(fragment)) {
          hits.push(`${relative(root, file)}: ${fragment}`);
        }
      }
    }
    expect(hits).toEqual([]);
  });

  test("Integrated Services phone is current and old number is absent", () => {
    const contact = readFileSync(
      join(root, "src/app/contact/page.tsx"),
      "utf8",
    );
    const footer = readFileSync(
      join(root, "src/components/site-footer.tsx"),
      "utf8",
    );
    expect(contact).toContain('href="tel:+2348067844858"');
    expect(footer).toContain('href="tel:+2348067844858"');
    expect(contact + footer).not.toContain("8099282524");
    expect(contact + footer).not.toContain("809 928 2524");
  });
});
