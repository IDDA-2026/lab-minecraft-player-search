const STORAGE_KEY = "mc-recent-searches";
export const MAX_RECENT = 5;

const listeners = new Set();
let cachedRecent = [];
let cachedSerialized = "[]";

function readRecentFromStorage() {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function writeRecent(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function notify() {
  listeners.forEach((listener) => listener());
}

function updateCache(entries) {
  const serialized = JSON.stringify(entries);
  if (serialized === cachedSerialized) return false;

  cachedRecent = entries;
  cachedSerialized = serialized;
  writeRecent(entries);
  return true;
}

export function getRecentSearches() {
  if (typeof window === "undefined") return cachedRecent;

  const stored = localStorage.getItem(STORAGE_KEY) ?? "[]";
  if (stored === cachedSerialized) return cachedRecent;

  cachedSerialized = stored;
  cachedRecent = readRecentFromStorage();
  return cachedRecent;
}

export function rememberSearch(name, edition) {
  const entry = {
    name,
    edition: edition === "bedrock" ? "bedrock" : "java",
  };
  const next = [
    entry,
    ...getRecentSearches().filter(
      (item) => item.name !== entry.name || item.edition !== entry.edition,
    ),
  ].slice(0, MAX_RECENT);

  if (updateCache(next)) notify();
}

export function subscribeRecentSearches(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function buildSearchHref(entry, basePath) {
  const params = new URLSearchParams({ name: entry.name, edition: entry.edition });
  return `${basePath}?${params.toString()}`;
}
