export default function SearchFormServer({
  defaultName       = "",
  defaultEdition    = "java",
  defaultSearchType = "profile",
}) {
  const TYPES = [
    { value: "profile", label: "Full Info" },
    { value: "uuid",    label: "Only UUID" },
  ];

  return (
    <form method="GET" className="flex w-full flex-col gap-3">

      <div className="flex w-full rounded-full border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
        {TYPES.map(({ value, label }) => (
          <button
            key={value}
            type="submit"
            name="searchType"
            value={value}
            className={`flex-1 h-9 rounded-full text-sm font-medium transition-colors ${
              defaultSearchType === value
                ? "bg-emerald-600 text-white"
                : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex w-full gap-3">
        <input
          type="text"
          name="name"
          defaultValue={defaultName}
          placeholder="Enter username…"
          className="h-12 flex-1 rounded-full border border-zinc-200 bg-white px-5 text-sm text-black outline-none placeholder:text-zinc-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-600 dark:focus:border-emerald-500"
        />

        <select
          name="edition"
          defaultValue={defaultEdition}
          className="h-12 rounded-full border border-zinc-200 bg-white px-4 text-sm text-black outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
        >
          <option value="java">Java</option>
          <option value="bedrock">Bedrock</option>
        </select>

        <button
          type="submit"
          className="h-12 rounded-full bg-emerald-600 px-8 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
        >
          Search
        </button>
      </div>

    </form>
  );
}