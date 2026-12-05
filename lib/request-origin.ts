/**
 * Origin for redirects and Stripe return URLs.
 * `next dev` is bound to 0.0.0.0, so `request.url` can report that host
 * even when the browser is on 127.0.0.1. Prefer the configured site URL.
 */
export function requestOrigin(request: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (configured) return configured;

  const url = new URL(request.url);
  if (url.hostname !== "0.0.0.0") return url.origin;

  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host")?.trim();
  if (host && !host.startsWith("0.0.0.0")) {
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "http";
    return `${proto}://${host}`;
  }

  url.hostname = "127.0.0.1";
  return url.origin;
}
