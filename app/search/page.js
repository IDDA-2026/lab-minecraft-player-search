async function getMinecraftPlayer(username) {
  if (!username) return null;
  
  try {
    const res = await fetch(`https://api.mojang.com/users/profiles/minecraft/${username}`, {
      next: { revalidate: 60 }
    });

    if (res.status === 204 || !res.ok) {
      return null;
    }

    return await res.json();
  } catch (error) {
    return null;
  }
}

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = params.q || '';
  const player = await getMinecraftPlayer(query);

  return (
    <div className="max-w-md mx-auto text-center">
      <h1 className="text-3xl font-bold mb-6 text-zinc-100">Minecraft Player Search</h1>
      
      {/* Tailwind ilə dizayn edilmiş axtarış formu */}
      <form action="/search" method="GET" className="flex gap-2 mb-8 justify-center">
        <input
          type="text"
          name="q"
          defaultValue={query}
          placeholder="Enter username (e.g., Notch)"
          className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-500 w-2/3 transition-colors"
        />
        <button 
          type="submit" 
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition-colors"
        >
          Search
        </button>
      </form>

      {query && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-xl">
          {player ? (
            <div className="flex flex-col items-center">
              <h2 className="text-2xl font-bold text-green-400 mb-2">{player.name}</h2>
              <p className="text-xs text-zinc-400 font-mono bg-zinc-950 px-3 py-1.5 rounded border border-zinc-800 max-w-full break-all mb-6">
                <strong>UUID:</strong> {player.id}
              </p>
              
              {/* Şəkil bölməsi - Yeni və stabil API linki ilə */}
              <div className="w-48 h-64 bg-zinc-950 rounded-lg p-4 flex items-center justify-center border border-zinc-800">
                <img 
                  src={`https://visage.surgeplay.com/full/256/${player.id}`} 
                  alt={`${player.name}'s skin`}
                  className="max-h-full object-contain"
                />
              </div>
            </div>
          ) : (
            <div className="py-4">
              <p className="text-red-400 font-semibold text-lg">❌ Player "{query}" not found.</p>
              <p className="text-sm text-zinc-500 mt-1">Please check the spelling and try again.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}