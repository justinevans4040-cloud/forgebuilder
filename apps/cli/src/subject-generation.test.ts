import { afterEach, expect, test } from "vitest";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { main } from "./main.js";

const output = path.resolve("examples/subject-fixture-check");
let source = "";
afterEach(async () => {
  await rm(output, { recursive: true, force: true });
  if (source) await rm(source, { recursive: true, force: true });
});

test("new app replaces the template curriculum and landing with the subject package", async () => {
  source = await mkdtemp(path.join(tmpdir(), "forge-subject-"));
  await mkdir(path.join(source, "content"));
  await writeFile(path.join(source, "content", "app.manifest.json"), JSON.stringify({ appId: "subject-fixture-check" }));
  await writeFile(path.join(source, "content", "subject.txt"), "SQL source");
  await writeFile(path.join(source, "landings.ts"), "export const subject = 'SQL';");
  await mkdir(path.join(source, "visual"));
  await writeFile(path.join(source, "visual", "subject-figure.ts"), "SQL figure");
  await writeFile(path.join(source, "TermsPage.tsx"), "export const subjectTerms = 'SQL';");
  await main(["new", "subject-fixture-check", "--subject", source]);
  expect(await readFile(path.join(output, "content", "subject.txt"), "utf8")).toBe("SQL source");
  expect(await readFile(path.join(output, "src/content/landings.ts"), "utf8")).toContain("SQL");
  expect(await readFile(path.join(output, "src/visual/subject-figure.ts"), "utf8")).toBe("SQL figure");
  expect(await readFile(path.join(output, "src/pages/TermsPage.tsx"), "utf8")).toContain("SQL");
  expect(await readFile(path.join(output, "src/state.tsx"), "utf8")).toContain('const APP_ID = "subject-fixture-check"');
  await expect(readFile(path.join(output, "content/lessons/types-of-ml.json"))).rejects.toThrow();
});


test("refuses generation without a subject package", async () => {
  await expect(main(["new", "subject-fixture-check"])).rejects.toThrow("Provide a subject package");
  await expect(readFile(path.join(output, "content/app.manifest.json"))).rejects.toThrow();
});

test("refuses a subject package for a different app identity", async () => {
  source = await mkdtemp(path.join(tmpdir(), "forge-subject-"));
  await mkdir(path.join(source, "content"));
  await writeFile(path.join(source, "content/app.manifest.json"), JSON.stringify({ appId: "different" }));
  await expect(main(["new", "subject-fixture-check", "--subject", source])).rejects.toThrow("appId must be subject-fixture-check");
  await expect(readFile(path.join(output, "content/app.manifest.json"))).rejects.toThrow();
});
