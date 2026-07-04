# Vault Hunters Guia Design

## Context

Build a public, free GitHub Pages guide in pt-PT for Vault Hunters Third Edition - Remastered. The guide is primarily for an experienced organiser playing with children aged 13+, but it should also help other players who want an optimised progression path without reading a dense wiki.

Official source facts confirmed on 2026-07-04:
- The Remastered modpack is published by Iskall85Team on CurseForge.
- It includes the final VH3 Update 21, is intended for fresh worlds, and uses Minecraft 1.18.2 Forge.
- It keeps vault progression, levelling, custom gear, mobs, bosses, talents, abilities, the artifact hunt, final challenge, and Greed end-game.
- The official description frames progression around Raw Chromatic Iron, Vault Stone, Vault Altar, Vault Rock, Vault Crystals, vault runs, research-locked mods, and multiplayer/shared research.

Primary sources:
- https://vaulthunters.gg/
- https://www.curseforge.com/minecraft/modpacks/vault-hunters-third-edition-remastered

## Approved Approach

Use option C: "roteiro + decisões".

The main page should be a progression roadmap divided into phases. Each phase includes:
- the objective for that phase;
- what to prioritise next;
- decisions that matter now;
- a checklist before continuing;
- mistakes to avoid;
- source or confidence notes when useful.

## Content Structure

The guide should open directly into the usable guide, not a marketing page. The first viewport should show the title, current promise, phase navigation, and a quick "começar aqui" action.

Recommended sections:
- Preparação: install notes, fresh-world warning, memory allocation, server/family setup.
- Fase 0: vanilla start, first tools, food, Raw Chromatic Iron, Vault Stone, Vault Altar, portal.
- Fase 1: first vaults, survival priorities, loot discipline, early skills, what not to hoard.
- Fase 2: stable vault loop, gear evaluation, jewels/tools, first base systems, research direction.
- Fase 3: farms and storage, research order, multiplayer sharing, base automation.
- Fase 4: artifact push, stronger builds, boss/final challenge preparation.
- End-game: Greed, late vault loop, optimisation goals.
- Quick decisions: research/mod unlocks, talents/abilities, vault preparation, gear keep/scrap rules.
- Sources and update notes.

## UX And Visual Design

The design should feel like an epic RPG field manual: dark jewel-toned background, rose magical-vault primary, gold priority accents, high contrast, and strong hierarchy. Avoid childish Minecraft styling, grey dense wiki pages, clickbait gaming layouts, and over-dark fantasy visuals that hurt readability.

The layout should use:
- sticky phase navigation on desktop;
- compact top navigation or segmented phase selector on mobile;
- wide readable guide sections;
- decision panels for "se tens X, faz Y";
- checklists with stable dimensions and clear completion affordances;
- compact badges for priority, risk, and source confidence.

Use a generated original hero image rather than copying official logos or screenshots. The hero should suggest a glowing vault portal, strategic map/manual, and cooperative adventure without using protected text or branding inside the image.

## Architecture

Use a static site suitable for free GitHub Pages. Prefer a simple Vite app or static HTML/CSS/JS if the repo remains small. The site must render meaningful content without depending on a backend.

Recommended implementation:
- `index.html` for the single-page guide.
- `src/` or root assets depending on chosen build tool.
- `assets/` for generated hero art and icons.
- `data/guide.ts` or `src/guide-data.js` for structured phase content if using JS.
- `README.md` with local preview and GitHub Pages deployment instructions.

If using Vite, configure output for GitHub Pages and keep dependencies minimal.

## Components

Core components:
- Hero/intro with guide promise and source note.
- Phase navigation.
- Phase section.
- Priority list.
- Decision block.
- Checklist.
- Research/mod recommendation block.
- Gear rules block.
- Source/update note.
- Footer with official links and disclaimer.

Each component should be understandable on its own and receive structured data rather than embedding repeated copy in component logic.

## Data Flow

The guide content can live as structured local data. Rendering flow:
- phase data defines title, level range or progression moment, objective, priorities, decisions, checklist, and cautions;
- component templates render the same content consistently;
- small client-side behaviour may support active navigation, checklist local state, and filtering;
- core content remains present in the HTML/DOM for accessibility and search.

Checklist state can use `localStorage` as progressive enhancement only. Losing stored state must not break the guide.

## Error Handling

Because the site is static, error handling focuses on resilience:
- missing images must have good alt text and layout dimensions;
- JavaScript failure must leave the article readable;
- external official links should open normally and be labelled clearly;
- localStorage access should be guarded in case the browser blocks it;
- generated assets should be committed locally so the public page does not depend on temporary files.

## Testing And Verification

Before calling the site complete:
- run the build or static validation command available in the project;
- preview locally in desktop and mobile widths;
- verify contrast and text wrapping manually;
- confirm no broken local assets;
- confirm the guide is in pt-PT;
- confirm GitHub Pages instructions are present;
- verify official links still resolve.

## Out Of Scope For The First Version

- User accounts, comments, backend sync, or multiplayer planning tools.
- Full wiki replacement.
- Exhaustive item database.
- Copied official logos/screenshots as decorative assets.
- Complex calculators unless added later after the core guide ships.
