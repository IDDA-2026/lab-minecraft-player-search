export async function fetchPlayerProfile(name, edition, { signal } = {}) {
  const response = await fetch(
    `https://mc-api.io/profile/${encodeURIComponent(name)}/${edition}`,
    { signal, cache: "no-store" },
  );

  if (!response.ok) {
    return { ok: false };
  }

  return { ok: true, data: await response.json() };
}
