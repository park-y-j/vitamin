export function withAffiliate(url: string, code: string) {
  const trimmed = code.trim();
  if (!trimmed) return url;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (!/(^|\.)iherb\.com$/i.test(host)) return url;
    parsed.searchParams.set("rcode", trimmed);
    return parsed.toString();
  } catch {
    return url;
  }
}
