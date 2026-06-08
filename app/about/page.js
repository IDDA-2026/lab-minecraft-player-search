export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 dark:bg-black">
      <div className="w-full max-w-xl text-center flex flex-col gap-6">
        <h2 className="text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
          About This Project
        </h2>
        <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
          This single-page client interface allows you to instantly search up live Minecraft character account data specifications using underlying frameworks provided by Next.js.
        </p>
        <div className="rounded-xl border border-zinc-200 bg-white p-6 text-left dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="font-semibold text-black dark:text-zinc-50">API Credits</h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            All user avatars, system identifiers, and data pipelines are fully supported and dynamically requested via public routers over at{" "}
            <a
              href="https://mc-api.io"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-emerald-600 hover:underline dark:text-emerald-400"
            >
              mc-api.io
            </a>
            . No registration or access tokens are used here.
          </p>
        </div>
      </div>
    </div>
  );
}