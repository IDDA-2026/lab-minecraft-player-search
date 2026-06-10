"use client";

import { useEffect, useState } from "react";
import { fetchPlayerProfile } from "../lib/fetchPlayerProfile";
import { useRecentSearches } from "./useRecentSearches";

export function usePlayerSearch() {
  const [query, setQuery] = useState("");
  const [edition, setEdition] = useState("java");
  const [player, setPlayer] = useState(null);
  const [status, setStatus] = useState("idle");
  const { recent, addRecent } = useRecentSearches();

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      return;
    }

    const controller = new AbortController();

    async function loadPlayer() {
      setStatus("loading");
      setPlayer(null);

      try {
        const result = await fetchPlayerProfile(
          trimmedQuery,
          edition,
          { signal: controller.signal },
        );

        if (!result.ok) {
          setStatus("not-found");
          return;
        }

        setPlayer(result.data);
        setStatus("success");
        addRecent(trimmedQuery, edition);
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        setStatus("error");
      }
    }

    loadPlayer();

    return () => {
      controller.abort();
    };
  }, [query, edition, addRecent]);

  function handleQueryChange(nextQuery) {
    setQuery(nextQuery);

    if (!nextQuery.trim()) {
      setPlayer(null);
      setStatus("idle");
    }
  }

  function handleRecentSelect({ name, edition: recentEdition }) {
    setEdition(recentEdition);
    setQuery(name);
  }

  return {
    query,
    edition,
    player,
    status,
    recent,
    handleQueryChange,
    handleEditionChange: setEdition,
    handleRecentSelect,
  };
}
