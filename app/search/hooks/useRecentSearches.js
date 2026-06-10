"use client";

import { useCallback, useState } from "react";

const STORAGE_KEY = "minecraft-recent-searches";
const MAX_RECENT = 5;

function readStoredSearches() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item) =>
        item &&
        typeof item.name === "string" &&
        (item.edition === "java" || item.edition === "bedrock"),
    );
  } catch {
    return [];
  }
}

export function useRecentSearches() {
  const [recent, setRecent] = useState(readStoredSearches);

  const addRecent = useCallback((name, edition) => {
    const entry = { name, edition };

    setRecent((current) => {
      const next = [
        entry,
        ...current.filter(
          (item) => item.name !== name || item.edition !== edition,
        ),
      ].slice(0, MAX_RECENT);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { recent, addRecent };
}
