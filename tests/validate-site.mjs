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

for (const id of ["preparacao", "fase-0", "fase-1", "manual-vault", "fase-2", "fase-3", "fase-4", "end-game", "decisoes-rapidas", "fontes"]) {
  assert.match(html, new RegExp(`id="${id}"`), `missing section ${id}`);
}

for (const label of ["Prioridade", "Decisao rapida", "Checklist", "Evitar"]) {
  assert.match(html.normalize("NFD").replace(/\p{Diacritic}/gu, ""), new RegExp(label), `missing label ${label}`);
}

const normalizedHtml = html.normalize("NFD").replace(/\p{Diacritic}/gu, "");
assert.doesNotMatch(normalizedHtml, /Joguem como Minecraft normal/, "guide should not use vague early-game wording");

for (const required of [
  "Quest",
  "24-32 comida cozinhada",
  "16-24 ferro",
  "escudo",
  "balde de agua",
  "sem encantamentos obrigatorios",
  "47x47x47",
  "primeira sala",
  "Elixir Rush",
  "Light The Braziers",
  "Scavenger Hunt",
  "Runic Boss",
  "200-300",
  "2-4 tipos",
  "omega",
  "challenge",
  "Pouches",
  "Simple Storage Network",
  "Storage Drawers",
  "+50%",
  "Vein Miner",
  "Dash",
  "Strength",
  "Haste"
]) {
  assert.match(normalizedHtml, new RegExp(required.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `missing specific guide detail: ${required}`);
}

for (const source of [
  "vault-hunters.fandom.com/wiki/The_Vault",
  "vault-hunters.fandom.com/wiki/The_Vault/Objective",
  "vault-hunters.fandom.com/wiki/The_Vault/Rooms",
  "vault-hunters.fandom.com/wiki/Skill_Tree/Research",
  "vault-hunters.fandom.com/wiki/Skill_Tree/Ability",
  "vault-hunters.fandom.com/wiki/Skill_Tree/Talent"
]) {
  assert.match(html, new RegExp(source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `missing source link: ${source}`);
}

assert.match(css, /oklch\(/, "CSS must use OKLCH colors");
assert.match(css, /prefers-reduced-motion:\s*reduce/, "CSS must support reduced motion");
assert.match(css, /:focus-visible/, "CSS must define visible focus");
assert.doesNotMatch(css, /background-clip:\s*text/, "gradient text is banned");
assert.match(css, /\.quest-card/, "quest cards must be styled");
assert.match(css, /\.vault-manual/, "vault manual block must be styled");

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
