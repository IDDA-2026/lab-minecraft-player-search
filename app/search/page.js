"use client";

import { useState } from "react";

export default function SearchPage() {
  const [username, setUsername] = useState("");
  const [player, setPlayer] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();

    if (!username.trim()) {
      setError("Please enter a Minecraft username.");
      return;
    }

    setLoading(true);
    setError("");
    setPlayer(null);

    try {
      const response = await fetch(
        `https://mc-api.io/profile/${username}/java`
      );

      if (!response.ok) {
        setError("Player not found. Try another username.");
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

  const skinUrl = player?.decodedTexture?.textures?.SKIN?.url;

  return (
    <main className="flex-1 px-6 py-10">
      <section className="mx-auto max-w-xl">
        <h1 className="text-3xl font-bold">Search Minecraft Player</h1>

        <p className="mt-2 text-gray-600">
          Type a Java Minecraft username and view the player profile.
        </p>

        <form onSubmit={handleSearch} className="mt-6 flex gap-3">
          <input
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2"
            type="text"
            placeholder="Try Notch, jeb_, chosenarchitect"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <button
            className="rounded-lg bg-black px-5 py-2 text-white"
            type="submit"
          >
            Search
          </button>
        </form>

        {loading && <p className="mt-6">Loading...</p>}

        {error && (
          <p className="mt-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        {player && (
          <section className="mt-6 rounded-xl border border-gray-200 p-6">
            <h2 className="text-2xl font-semibold">{player.name}</h2>

            <p className="mt-2 break-all text-gray-700">
              UUID: {player.uuid}
            </p>

            {skinUrl && (
              <img
                className="mt-4 rounded-lg border"
                src={skinUrl}
                alt={`${player.name} skin`}
                width="200"
              />
            )}
          </section>
        )}
      </section>
    </main>
  );
}