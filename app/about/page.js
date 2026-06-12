import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-black">
      <Navbar />
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 font-sans">
        <main className="flex w-full max-w-2xl flex-col items-center gap-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
            About This App
          </h1>

          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            This application allows you to search for any Minecraft player by their 
            username to instantly retrieve their unique UUID, profile data, and active avatar skin.
          </p>

          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              All player profile data and skin textures are provided by the{' '}
              <a 
                href="https://mc-api.io" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-medium text-emerald-600 hover:underline dark:text-emerald-400"
              >
                mc-api.io
              </a>
              {' '}API service.
            </p>
          </div>

          <Link
            href="/"
            className="mt-4 text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
          >
            &larr; Back to Home
          </Link>
        </main>
      </div>
    </div>
  );
}