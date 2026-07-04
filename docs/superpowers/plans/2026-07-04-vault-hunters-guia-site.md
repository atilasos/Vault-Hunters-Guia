# Vault Hunters Guia Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a pt-PT static GitHub Pages guide for Vault Hunters Third Edition - Remastered using the approved "roteiro + decisoes" structure.

**Architecture:** Ship a dependency-light static site: `index.html`, `styles.css`, `script.js`, `src/state.mjs`, committed image assets, and a Node validation script. The HTML contains the core readable guide so the page works even if JavaScript fails; JavaScript only enhances active navigation and checklist state.

**Tech Stack:** HTML, CSS with OKLCH tokens, vanilla JavaScript ES modules, Node built-in test/assert APIs, generated raster hero asset.

---

## File Structure

- Create `index.html`: semantic one-page guide with hero, phase navigation, phase sections, decision panels, checklists, sources, and footer.
- Create `styles.css`: visual system, responsive layout, focus states, reduced-motion support, print-friendly basics.
- Create `script.js`: progressive enhancement for active nav and checklist persistence.
- Create `src/state.mjs`: pure checklist state helpers that are testable in Node.
- Create `tests/validate-site.mjs`: file/content validation using Node built-ins only.
- Create `assets/vault-field-guide-hero.png`: original generated hero image.
- Create `assets/README.md`: hero prompt, generation mode, and asset provenance.
- Create `README.md`: project overview, local preview instructions, deployment notes, source links.
- Modify `.gitignore`: keep local/editor/generated state out of git while allowing committed assets.

## Task 1: Generate Project Hero Asset

**Files:**
- Create: `assets/vault-field-guide-hero.png`
- Create: `assets/README.md`

- [ ] **Step 1: Generate the hero image**

Use the built-in image generation tool with this prompt:

```text
Use case: stylized-concept
Asset type: website hero for a Portuguese strategy guide
Primary request: an original epic RPG field-guide scene inspired by Minecraft modded adventure, showing a glowing violet-rose vault portal in a cavern, a strategic map/table in the foreground, scattered fantasy tools and crystal fragments, and a subtle sense of three cooperative players preparing for an expedition
Style/medium: polished painterly game key art, not a screenshot, not pixel art, not a logo
Composition/framing: wide landscape composition, portal slightly off-centre, clear darker space on the left for overlaid web text
Lighting/mood: dramatic but readable, jewel-toned, adventurous, efficient, mature
Color palette: deep indigo background, rose-magical portal glow, restrained gold highlights
Text: no text
Constraints: no official Vault Hunters logo, no Minecraft logo, no readable UI, no watermark, no copied screenshot
Avoid: childish cartoon style, cluttered YouTube thumbnail look, grey dense wiki look
```

- [ ] **Step 2: Save the selected image**

Move the selected generated image into `assets/vault-field-guide-hero.png`. Do not reference an image that remains under a temporary Codex path.

- [ ] **Step 3: Record provenance**

Create `assets/README.md` with this content:

```markdown
# Assets

## `vault-field-guide-hero.png`

Original generated raster image for this guide.

Prompt summary: glowing vault portal, strategic field-guide table, cooperative expedition mood, jewel-toned mature RPG style, no official logos, no readable text.

Generated for project use with Codex built-in image generation. This file is committed so the GitHub Pages site does not depend on temporary paths or external image hosts.
```

- [ ] **Step 4: Verify asset exists**

Run: `Test-Path assets/vault-field-guide-hero.png`

Expected: `True`

- [ ] **Step 5: Commit**

```bash
git add assets/vault-field-guide-hero.png assets/README.md
git commit -m "Add generated hero asset"
```

## Task 2: Add Failing Site Validation

**Files:**
- Create: `tests/validate-site.mjs`

- [ ] **Step 1: Write validation script**

Create `tests/validate-site.mjs`:

```javascript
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

assert.match(script, /localStorage/, "script should enhance checklists with localStorage");
assert.match(script, /IntersectionObserver/, "script should enhance active phase navigation");
assert.match(state, /export function readChecklistState/, "state helper must export readChecklistState");
assert.match(state, /export function toggleChecklistItem/, "state helper must export toggleChecklistItem");

console.log("Site validation passed");
```

- [ ] **Step 2: Run validation and confirm it fails**

Run: `node tests/validate-site.mjs`

Expected: failure because `index.html`, `styles.css`, `script.js`, and `src/state.mjs` do not exist yet.

- [ ] **Step 3: Commit validation script**

```bash
git add tests/validate-site.mjs
git commit -m "Add static site validation"
```

## Task 3: Build Static Guide Markup

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create semantic HTML**

Create `index.html` with:
- `<html lang="pt-PT">`;
- metadata for a public guide;
- links to `styles.css` and module `script.js`;
- hero using `assets/vault-field-guide-hero.png`;
- nav links to all required section IDs;
- sections for preparation, phases, quick decisions, and sources;
- repeated blocks labelled `Prioridade`, `Decisao rapida`, `Checklist`, and `Evitar`.

Use this exact section ID set:

```html
<section id="preparacao"></section>
<section id="fase-0"></section>
<section id="fase-1"></section>
<section id="fase-2"></section>
<section id="fase-3"></section>
<section id="fase-4"></section>
<section id="end-game"></section>
<section id="decisoes-rapidas"></section>
<section id="fontes"></section>
```

- [ ] **Step 2: Fill the guide copy in pt-PT**

Use this progression stance:
- preparation warns that Remastered is for fresh worlds and links official sources;
- Fase 0 gets players to altar, crystal, and first portal;
- Fase 1 prioritises survival, looting discipline, and learning vault rooms;
- Fase 2 stabilises gear, tools, jewels, first base systems, and research direction;
- Fase 3 unlocks farms/storage/automation around family-server needs;
- Fase 4 focuses artifacts, stronger builds, and final challenge preparation;
- end-game explains Greed as the post-final-challenge optimisation loop;
- quick decisions summarize research, talents, vault prep, and gear keep/scrap rules.

- [ ] **Step 3: Include source notes**

In the `fontes` section include these links:

```html
<a href="https://vaulthunters.gg/">Site oficial Vault Hunters</a>
<a href="https://www.curseforge.com/minecraft/modpacks/vault-hunters-third-edition-remastered">CurseForge: Vault Hunters Third Edition - Remastered</a>
```

- [ ] **Step 4: Run validation and confirm remaining failures**

Run: `node tests/validate-site.mjs`

Expected: failure because CSS, JS, and `src/state.mjs` do not exist yet.

## Task 4: Implement Visual System CSS

**Files:**
- Create: `styles.css`

- [ ] **Step 1: Add tokens and base styles**

Create CSS custom properties from `DESIGN.md` using OKLCH. Include body background, text color, line-height, max-width, link styles, and `:focus-visible`.

- [ ] **Step 2: Add responsive guide layout**

Style:
- `.site-header` as first viewport guide entry;
- `.phase-nav` sticky on desktop and horizontally scrollable on mobile;
- `.phase-section` as full-width bands or unframed constrained layouts;
- `.decision-grid` with `repeat(auto-fit, minmax(280px, 1fr))`;
- `.decision-card` for repeated decision/checklist units, with border radius no larger than 14px;
- `.checklist` with stable spacing and no layout shift when checked.

- [ ] **Step 3: Add motion and reduced-motion handling**

Use small transform/opacity transitions for hover and active nav. Add:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 4: Run validation**

Run: `node tests/validate-site.mjs`

Expected: failure because JS and `src/state.mjs` do not exist yet.

## Task 5: Add Checklist State Helpers And Page Enhancements

**Files:**
- Create: `src/state.mjs`
- Create: `script.js`
- Test: `tests/validate-site.mjs`

- [ ] **Step 1: Create pure state helpers**

Create `src/state.mjs`:

```javascript
export const STORAGE_KEY = "vh3-remastered-guide-checklist";

export function readChecklistState(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem?.(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function writeChecklistState(state, storage = globalThis.localStorage) {
  try {
    storage?.setItem?.(STORAGE_KEY, JSON.stringify(state));
  } catch {
    return false;
  }
  return true;
}

export function toggleChecklistItem(state, id) {
  return { ...state, [id]: !state[id] };
}
```

- [ ] **Step 2: Create page enhancement script**

Create `script.js`:

```javascript
import { readChecklistState, toggleChecklistItem, writeChecklistState } from "./src/state.mjs";

const checklistState = readChecklistState();

document.querySelectorAll("[data-check-id]").forEach((control) => {
  const id = control.dataset.checkId;
  control.checked = Boolean(checklistState[id]);
  control.addEventListener("change", () => {
    const next = toggleChecklistItem(readChecklistState(), id);
    writeChecklistState(next);
  });
});

const navLinks = [...document.querySelectorAll(".phase-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.toggleAttribute("aria-current", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] });

  sections.forEach((section) => observer.observe(section));
}
```

- [ ] **Step 3: Add checklist inputs to HTML**

Each checklist item in `index.html` should use:

```html
<label class="check-item">
  <input type="checkbox" data-check-id="fase-0-altar">
  <span>Construir o Vault Altar e confirmar que ha redstone para ativar o cristal.</span>
</label>
```

Every `data-check-id` must be unique and stable.

- [ ] **Step 4: Run validation**

Run: `node tests/validate-site.mjs`

Expected: `Site validation passed`.

- [ ] **Step 5: Commit site implementation**

```bash
git add index.html styles.css script.js src/state.mjs
git commit -m "Build static guide experience"
```

## Task 6: Add Documentation And Deployment Notes

**Files:**
- Create: `README.md`
- Modify: `.gitignore`

- [ ] **Step 1: Create README**

Create `README.md` with:

```markdown
# Vault Hunters Guia

Guia em pt-PT para uma progressao otimizada em Vault Hunters Third Edition - Remastered.

## Previsualizacao local

Como o site e estatico, podes abrir `index.html` diretamente no browser.

Para validar a estrutura:

```bash
node tests/validate-site.mjs
```

## Publicacao no GitHub Pages

1. Cria um repositorio no GitHub.
2. Liga este checkout local ao remoto com `git remote add origin <url-do-repo>`.
3. Faz push da branch principal.
4. Em Settings -> Pages, publica a partir da branch principal e da pasta raiz.

## Fontes principais

- https://vaulthunters.gg/
- https://www.curseforge.com/minecraft/modpacks/vault-hunters-third-edition-remastered
```

- [ ] **Step 2: Confirm ignore rules**

Ensure `.gitignore` includes:

```gitignore
.codex/
.superpowers/
node_modules/
dist/
.DS_Store
Thumbs.db
```

- [ ] **Step 3: Run validation**

Run: `node tests/validate-site.mjs`

Expected: `Site validation passed`.

- [ ] **Step 4: Commit docs**

```bash
git add README.md .gitignore
git commit -m "Document preview and GitHub Pages publishing"
```

## Task 7: Final Verification And Publish Prep

**Files:**
- Read: all project files

- [ ] **Step 1: Run validation**

Run: `node tests/validate-site.mjs`

Expected: `Site validation passed`.

- [ ] **Step 2: Inspect git state**

Run: `git status --short --branch`

Expected: current branch is `codex/vault-hunters-guia` and only ignored local state remains untracked.

- [ ] **Step 3: Verify local preview path**

Open `index.html` in a browser or use the in-app browser if available. Check desktop and mobile widths for:
- no overlapping text;
- hero image loads;
- phase nav works;
- checklist toggles persist after reload;
- source links are visible.

- [ ] **Step 4: Handle GitHub remote**

If `gh` is installed and authenticated:

```bash
gh repo create Vault-Hunters-Guia --public --source=. --remote=origin --push
```

If `gh` is not installed, use the README instructions and ask the user to either install GitHub CLI or create the GitHub repository manually and provide the remote URL. After the URL exists, run:

```bash
git remote add origin <url-do-repo>
git push -u origin codex/vault-hunters-guia
```

Expected: remote `origin` exists and the branch is pushed.

## Self-Review

Spec coverage:
- Public pt-PT guide: Task 3 and Task 6.
- Static GitHub Pages architecture: Task 3, Task 6, Task 7.
- Generated original imagery: Task 1.
- Roteiro plus decisions structure: Task 3.
- Accessibility and reduced motion: Task 4.
- JavaScript resilience and localStorage guard: Task 5.
- Verification: Task 2 through Task 7.
- Remote blocker path: Task 7.

No unresolved implementation markers remain in this plan. The plan intentionally avoids npm dependencies so the first version can be opened directly and published from the repository root.
