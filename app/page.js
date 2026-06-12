import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-24">
      <h1 className="text-4xl font-bold mb-4">
        Minecraft Player Search
      </h1>

      <p className="mb-6 text-center max-w-md">
        Search Minecraft players by username and view their skin and UUID.
      </p>

      <Link
        href="/search"
        className="bg-emerald-600 text-white px-6 py-3 rounded"
      >
        Go to Search
      </Link>
    </div>
  );
}