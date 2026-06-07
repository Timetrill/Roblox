export default {
  async fetch(request) {
    const url = new URL(request.url);
    const universeId = url.searchParams.get("universeId");

    if (!universeId || !/^\d+$/.test(universeId)) {
      return new Response("Bad universeId", { status: 400 });
    }

    const res = await fetch(
      `https://games.roblox.com/v1/games/${universeId}/votes`,
      {
        headers: {
          "User-Agent": "LikeGoalProxy/1.0"
        }
      }
    );

    return new Response(await res.text(), {
      status: res.status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=60"
      }
    });
  }
}
