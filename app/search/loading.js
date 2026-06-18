export default function Loading() {
  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 dark:bg-black px-6 py-16">
      <div className="w-full max-w-xl">
        <div className="h-9 w-48 rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse mb-8" />
        <div className="flex gap-3 mb-4">
          <div className="flex-1 h-11 rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
          <div className="w-24 h-11 rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
          <div className="w-20 h-11 rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
        </div>
        <div className="mt-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex gap-6 items-start">
          <div className="w-16 h-16 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-6 w-32 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
            <div className="h-4 w-64 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
