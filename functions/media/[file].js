// Cloudflare Pages: תמיכה בבקשות Range לסרטונים בתיקייה media.
// Pages מחזיר תמיד את הקובץ המלא (200), ואייפון לא מנגן וידאו בלי תשובת 206. ב-GitHub Pages הקובץ הזה לא פעיל.
export async function onRequest({ request, env, waitUntil }) {
  // אחרי הצפייה הראשונה הקובץ במטמון של Cloudflare, והוא חותך את החלקים בעצמו (מהיר)
  const url = new URL(request.url), key = url.origin + url.pathname, range = request.headers.get("Range");
  if (request.method === "GET" && range) {
    const hit = await caches.default.match(new Request(key, { headers: { Range: range } }));
    if (hit && hit.status === 206) return hit;
  }
  const asset = await env.ASSETS.fetch(new Request(request.url, { method: "GET" }));
  const type = asset.headers.get("Content-Type") || "";
  if (asset.status !== 200 || !type.startsWith("video/")) return asset;
  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Cache-Control", "public, max-age=86400");
  const head = request.method === "HEAD";
  const m = /^bytes=(\d*)-(\d*)$/.exec((range || "").trim());
  if (!m || (!m[1] && !m[2])) return new Response(head ? null : asset.body, { status: 200, headers });
  const buf = await asset.arrayBuffer(), size = buf.byteLength;
  const full = new Headers(headers); full.set("Content-Length", String(size));
  waitUntil(caches.default.put(key, new Response(buf.slice(0), { status: 200, headers: full })));
  const start = m[1] ? +m[1] : Math.max(0, size - +m[2]);
  const end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (start > end || start >= size) { headers.set("Content-Range", `bytes */${size}`); headers.delete("Content-Length"); return new Response(null, { status: 416, headers }); }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(head ? null : buf.slice(start, end + 1), { status: 206, headers });
}
