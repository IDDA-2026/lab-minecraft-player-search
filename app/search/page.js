"use client";

import { useState } from "react";

export default function Search() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [name, setName] = useState("");
    const [version, setVersion] = useState("java");
    const [character, setCharacter] = useState(null);

    async function searchCharacter() {
        if (!name) return;

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(
                `https://mc-api.io/profile/${name}/${version}`
            );

            if (!response.ok) {
                setError("Character Not Found!");
                setCharacter(null);
                return;
            }

            const data = await response.json();
            setCharacter(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-6">
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-emerald-100 p-6">
            
            <h1 className="text-2xl font-bold text-emerald-700 text-center mb-6">
                Minecraft Profile Search
            </h1>

            {/* INPUT SECTION */}
            <div className="flex flex-col gap-3">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter username..."
                    className="w-full px-4 py-3 rounded-lg border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-black"
                />

                <select
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500  text-black"
                >
                    <option value="java">Java Edition</option>
                    <option value="bedrock">Bedrock Edition</option>
                </select>

                <button
                    onClick={searchCharacter}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md text-black"
                >
                    Search
                </button>
            </div>

            {/* STATES */}
            <div className="mt-6 text-center">
                {loading && (
                    <p className="text-emerald-600 font-medium animate-pulse">
                        Loading...
                    </p>
                )}

                {error && (
                    <p className="text-red-500 font-medium">
                        {error}
                    </p>
                )}
            </div>

            {/* RESULT */}
            {character && (
                <div className="mt-6 flex justify-center">
                    <div className="w-full bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4">

                        {/* SKIN IMAGE */}
                        <div className="flex justify-center bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                            <img
                                src={`https://minotar.net/body/${character.name}/200.png`}
                                alt="Minecraft Skin"
                                className="h-80 drop-shadow-xl"
                            />
                </div>

            {/* NAME */}
            <h2 className="text-2xl font-bold text-emerald-700">
                {character.name}
            </h2>

            {/* UUID */}
            <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wider">
                    UUID
                </p>
                <p className="text-sm text-gray-700 font-mono break-all">
                    {character.uuid}
                </p>
            </div>

        </div>
    </div>
)}
        </div>
    </div>
    );
}