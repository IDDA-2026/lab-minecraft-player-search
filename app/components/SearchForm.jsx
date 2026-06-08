"use client";

import { useState } from "react";

export default function SearchForm({ onSearch, loading }) {
  const [query, setQuery] = useState("");
  const [edition, setEdition] = useState("java");
  const [searchType, setSearchType] = useState("Full Info");

  function handleSubmit(e) {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim(), edition, searchType);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3">

      <div className="flex w-full rounded-full border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
        {["Full Info", "Only UUID"].map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => { setSearchType(type); setQuery(""); }}
            className={`flex-1 h-9 rounded-full text-sm font-medium transition-colors ${
              searchType === type
                ? "bg-emerald-600 text-white"
                : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
            }`}
          >
            {type === "Full Info" ? "Full Info" : "Only UUID"}
          </button>
        ))}
      </div>

      <div className="flex w-full gap-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={searchType === "Full Info" ? "Enter username…" : "Enter username…"}
          className="h-12 flex-1 rounded-full border border-zinc-200 bg-white px-5 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-600 dark:focus:border-emerald-500"
        />

        <select
          value={edition}
          onChange={(e) => setEdition(e.target.value)}
          className="h-12 rounded-full border border-zinc-200 bg-white px-4 text-sm text-black outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
        >
          <option value="java">Java</option>
          <option value="bedrock">Bedrock</option>
        </select>

        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="h-12 rounded-full bg-emerald-600 px-8 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Searching…" : "Search"}
        </button>
      </div>

    </form>
  );
}