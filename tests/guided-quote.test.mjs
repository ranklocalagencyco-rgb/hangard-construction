import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { services } from "../src/data/services.ts";
import { projects } from "../src/data/quote-projects.js";

test("every service has a matching guided quote and an unsure route is available", () => {
  const actual = projects.map(p => p.slug);
  assert.deepEqual(actual.sort(), [...services.map(s => s.slug), "other"].sort());
  assert.equal(new Set(projects.map(p => p.value)).size, projects.length);
  for (const p of projects) {
    assert.ok(p.label && p.question && p.placeholder && p.photoTip, p.slug);
    assert.ok(p.options.length > 0, p.slug);
    assert.equal(new Set([...p.options, "Not sure yet"]).size, p.options.length + 1, p.slug);
  }
});

test("project values and field IDs remain compatible with existing contact links", () => {
  const source = readFileSync(new URL("../public/webmcp.js", import.meta.url), "utf8");
  const values = source.match(/const PROJECT_TYPES = \[([\s\S]*?)\];/)[1];
  const names = [...values.matchAll(/"([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(projects.map(p => p.value).sort(), names.sort());
  const fields = source.match(/const FIELDS = \{([\s\S]*?)\};/)[1];
  const form = readFileSync(new URL("../src/components/HeroForm.astro", import.meta.url), "utf8");
  for (const [, key] of fields.matchAll(/"f-([^"]+)"/g)) {
    assert.ok(form.includes('id={prefix + "-' + key + '"}'), key);
  }
});
