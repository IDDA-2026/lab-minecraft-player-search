export function normalizeEdition(edition) {
  return edition === "bedrock" ? "bedrock" : "java";
}

export function getSkinUrl(player) {
  return player?.decodedTexture?.textures?.SKIN?.url;
}

export async function fetchPlayer(name, edition = "java") {
  try {
    const res = await fetch(
      `https://mc-api.io/profile/${encodeURIComponent(name)}/${normalizeEdition(edition)}`,
      { cache: "no-store" },
    );

    if (!res.ok) return { status: "not_found" };
    return { status: "found", player: await res.json() };
  } catch {
    return { status: "error" };
  }
}
