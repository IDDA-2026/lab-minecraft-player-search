"use client";

import { useState } from "react";

export default function SearchPage() {
  const [username, setUsername] = useState("");
  const [player, setPlayer] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    setError("");
    setPlayer(null);
    setLoading(true);

    try {
      const response = await fetch(
        `https://mc-api.io/profile/${username}/java`,
      );

      if (!response.ok) {
        setError("Player not found");
        return;
      }

      const data = await response.json();
      setPlayer(data);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <section className="w-full max-w-xl rounded-2xl border bg-white p-8 shadow-lg text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Minecraft Player Search
        </h1>

        <p className="mt-3 text-gray-600">
          Search for a Minecraft player by username.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter Minecraft username"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
          />

          <button
            onClick={handleSearch}
            disabled={loading}
            className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
        {loading && <p className="mt-6 text-gray-600">Loading player...</p>}
        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-3 text-red-600">{error}</p>
        )}

        {player && (
          <div className="mt-8 rounded-xl border bg-gray-50 p-6">
            <h2 className="text-2xl font-bold text-gray-900">{player.name}</h2>

            <p className="mt-3 break-all text-gray-700">UUID: {player.uuid}</p>

            {player.decodedTexture?.textures?.SKIN?.url && (
              <img
                src={player.decodedTexture.textures.SKIN.url}
                alt={`${player.name} skin`}
                className="mx-auto mt-5 h-44 w-44 rounded-xl border bg-white object-contain p-3"
              />
            )}
          </div>
        )}
      </section>
    </main>
  );
}
