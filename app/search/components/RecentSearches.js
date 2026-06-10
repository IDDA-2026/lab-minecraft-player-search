export default function RecentSearches({ items, onSelect }) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
        Recent searches
      </h2>
      <ul className="flex flex-wrap gap-2">
        {items.map(({ name, edition }) => (
          <li key={`${name}-${edition}`}>
            <button
              type="button"
              onClick={() => onSelect({ name, edition })}
              className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-emerald-600 hover:text-emerald-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
            >
              {name}
              <span className="ml-1.5 text-zinc-400 dark:text-zinc-500">
                {edition}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
