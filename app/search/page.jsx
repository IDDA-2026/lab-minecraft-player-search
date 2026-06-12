"use client";

import { useState } from "react";

export default function SearchPage() {
  const [name, setName] = useState("");
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function searchPlayer() {
    if (!name) return;

    setLoading(true);
    setError(null);
    setPlayer(null);

    try {
      const res = await fetch(
        `https://mc-api.io/profile/${name}/java`
      );

      if (!res.ok) {
        throw new Error("Not found");
      }

      const data = await res.json();
      setPlayer(data);
    } catch (err) {
      setError("Player not found");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Search Minecraft Player
      </h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter username"
        />

        <button
          onClick={searchPlayer}
          className="bg-emerald-600 text-white px-4"
        >
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {player && (
        <div className="border p-4">
          <h2 className="text-xl font-bold">{player.name}</h2>
          <p>UUID: {player.uuid}</p>

          <img
            src={player.decodedTexture.textures.SKIN.url}
            width={150}
            alt="skin"
          />
        </div>
      )}
    </div>
  );
}