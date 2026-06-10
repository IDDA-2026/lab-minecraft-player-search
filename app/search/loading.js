export default function SearchLoading() {
  return (
    <div className="flex flex-1 flex-col items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl space-y-8 animate-pulse">
        
        {/* Header Skeleton */}
        <div className="text-center space-y-3">
          <div className="mx-auto h-5 w-32 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="mx-auto h-8 w-48 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          <div className="mx-auto h-4 w-72 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Search Form Skeleton */}
        <div className="rounded-2xl border border-zinc-200/50 bg-white/50 p-6 dark:border-zinc-800/50 dark:bg-zinc-900/50">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="h-11 flex-1 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-11 w-32 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-11 w-24 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>

        {/* Results Skeleton */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/40 shadow-xl dark:border-zinc-800/50 dark:bg-zinc-950/40">
          <div className="h-24 bg-gradient-to-r from-emerald-600/10 to-teal-500/10" />
          
          <div className="relative px-6 pb-6 text-center sm:px-8">
            {/* Avatar Skeleton */}
            <div className="mx-auto -mt-12 h-24 w-24 rounded-2xl border-4 border-white bg-zinc-200 shadow-md dark:border-zinc-950 dark:bg-zinc-800" />

            <div className="mx-auto mt-4 h-6 w-32 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="mx-auto mt-2 h-4 w-24 rounded-full bg-zinc-200 dark:bg-zinc-800" />

            {/* Details Skeleton */}
            <div className="mt-6 space-y-4 border-t border-zinc-200/50 pt-6 dark:border-zinc-800/50">
              <div className="space-y-2">
                <div className="h-3 w-10 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-5 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-16 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
