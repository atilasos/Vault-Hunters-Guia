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
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      navLinks.forEach((link) => {
        link.toggleAttribute("aria-current", link.getAttribute("href") === `#${visible.target.id}`);
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
  );

  sections.forEach((section) => observer.observe(section));
}
