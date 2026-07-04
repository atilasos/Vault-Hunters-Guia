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
