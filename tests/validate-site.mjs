import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");

assert.ok(existsSync("index.html"), "index.html must exist");
assert.ok(existsSync("styles.css"), "styles.css must exist");
assert.ok(existsSync("script.js"), "script.js must exist");
assert.ok(existsSync("src/state.mjs"), "src/state.mjs must exist");
assert.ok(existsSync("assets/vault-field-guide-hero.png"), "hero image must exist");

const html = read("index.html");
const css = read("styles.css");
const script = read("script.js");
const state = read("src/state.mjs");

assert.match(html, /lang="pt-PT"/, "page language must be pt-PT");
assert.match(html, /Vault Hunters Third Edition - Remastered/, "guide must name the target modpack");
assert.match(html, /https:\/\/vaulthunters\.gg\//, "official site link must be present");
assert.match(html, /curseforge\.com\/minecraft\/modpacks\/vault-hunters-third-edition-remastered/, "CurseForge source link must be present");

for (const id of ["preparacao", "fase-0", "fase-1", "fase-2", "fase-3", "fase-4", "end-game", "decisoes-rapidas", "fontes"]) {
  assert.match(html, new RegExp(`id="${id}"`), `missing section ${id}`);
}

for (const label of ["Prioridade", "Decisao rapida", "Checklist", "Evitar"]) {
  assert.match(html.normalize("NFD").replace(/\p{Diacritic}/gu, ""), new RegExp(label), `missing label ${label}`);
}

assert.match(css, /oklch\(/, "CSS must use OKLCH colors");
assert.match(css, /prefers-reduced-motion:\s*reduce/, "CSS must support reduced motion");
assert.match(css, /:focus-visible/, "CSS must define visible focus");
assert.doesNotMatch(css, /background-clip:\s*text/, "gradient text is banned");

assert.match(script, /readChecklistState/, "script should read checklist state through the helper");
assert.match(script, /IntersectionObserver/, "script should enhance active phase navigation");
assert.match(state, /export function readChecklistState/, "state helper must export readChecklistState");
assert.match(state, /export function toggleChecklistItem/, "state helper must export toggleChecklistItem");
assert.match(state, /localStorage/, "state helper should default to localStorage");

const stateModule = await import("../src/state.mjs");
const memoryStorage = {
  value: "",
  getItem() {
    return this.value;
  },
  setItem(_key, value) {
    this.value = value;
  },
};

assert.deepEqual(stateModule.readChecklistState(memoryStorage), {}, "empty storage should read as empty state");
const toggled = stateModule.toggleChecklistItem({}, "fase-0-altar");
assert.deepEqual(toggled, { "fase-0-altar": true }, "toggle should enable missing checklist item");
assert.equal(stateModule.writeChecklistState(toggled, memoryStorage), true, "write should report success");
assert.deepEqual(
  stateModule.readChecklistState(memoryStorage),
  { "fase-0-altar": true },
  "written checklist state should round-trip"
);

console.log("Site validation passed");
