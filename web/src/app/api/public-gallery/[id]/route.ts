import { publicApiOrigin } from "@/services/publicContent";

// Only public, content-addressed gallery images may use this cache. Never
// forward cookies, authorization headers or user-supplied upstream URLs.
export const dynamic = "force-dynamic";
const validId = /^[a-z0-9]+(?:-[a-z0-9]+)*-[a-f0-9]{16}$/;
const cacheControl = "public, max-age=900, s-maxage=3600";
const uncached = { "Cache-Control": "no-store" };

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const origin = publicApiOrigin();
  if (id.length > 100 || !validId.test(id)) return new Response(null, { status: 404, headers: uncached });
  if (!origin) return new Response(null, { status: 503, headers: uncached });

  const cache = (globalThis.caches as (CacheStorage & { default?: Cache }) | undefined)?.default;
  const key = new Request(new URL("/api/public-gallery/" + id, request.url));
  if (cache) {
    try {
      const hit = await cache.match(key);
      if (hit) return hit;
    } catch { /* A cache failure must not stop image delivery. */ }
  }

  try {
    const upstream = await fetch(origin + "/api/gallery/" + id + "/image", {
      cache: "no-store", credentials: "omit", redirect: "error", signal: AbortSignal.timeout(12000),
    });
    if (!upstream.ok || !upstream.body || upstream.headers.get("content-type")?.split(";")[0] !== "image/webp") {
      await upstream.body?.cancel();
      return new Response(null, { status: upstream.status === 404 ? 404 : 502, headers: uncached });
    }
    const headers = new Headers({
      "Content-Type": "image/webp",
      "Cache-Control": cacheControl,
      "X-Content-Type-Options": "nosniff",
    });
    for (const name of ["etag", "content-length"]) {
      const value = upstream.headers.get(name);
      if (value) headers.set(name, value);
    }
    const response = new Response(upstream.body, { headers });
    if (cache) {
      try { await cache.put(key, response.clone()); } catch { /* Serve the origin response. */ }
    }
    return response;
  } catch {
    return new Response(null, { status: 502, headers: uncached });
  }
}
