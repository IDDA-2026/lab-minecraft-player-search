import { Suspense } from "react";
import ClientSearchContent from "./ClientSearchContent";

export const metadata = {
  title: "Client Search | Minecraft Player Search",
  description: "Search Minecraft players using Client Components.",
};

export default function ClientSearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 flex-col items-center px-4 py-12 sm:px-6 lg:px-8 animate-pulse">
          <div className="w-full max-w-2xl space-y-8">
            <div className="text-center space-y-3">
              <div className="mx-auto h-5 w-32 rounded-full bg-zinc-200 dark:bg-zinc-800" />
              <div className="mx-auto h-8 w-48 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
              <div className="mx-auto h-4 w-72 rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
            <div className="h-11 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
      }
    >
      <ClientSearchContent />
    </Suspense>
  );
}
