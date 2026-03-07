const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export interface ShortUrlResponse {
  code: string;
  shortUrl: string;
  originalUrl: string;
}

export function extractCodeFromShortUrl(shortUrl: string): string | undefined {
  const trimmed = shortUrl.trim();
  if (!trimmed) return undefined;

  try {
    if (trimmed.includes("://")) {
      const url = new URL(trimmed);
      const path = url.pathname.replace(/^\/+/, "");
      const code = path.split("/")[0];
      return code || undefined;
    }
  } catch {
    // ignore
  }

  const withoutLeadingSlash = trimmed.replace(/^\/+/, "");
  const firstSegment = withoutLeadingSlash.split("/")[0];
  return firstSegment || undefined;
}

function normalizeShortUrlResponse(payload: unknown): ShortUrlResponse {
  const data = payload as Record<string, unknown>;

  const shortUrl =
    (typeof data.shortUrl === "string" && data.shortUrl) ||
    (typeof data.shortenedUrl === "string" && data.shortenedUrl) ||
    (typeof data.url === "string" && data.url) ||
    "";

  const originalUrl =
    (typeof data.originalUrl === "string" && data.originalUrl) ||
    (typeof data.original === "string" && data.original) ||
    "";

  const code =
    (typeof data.code === "string" && data.code) ||
    (typeof data.shortCode === "string" && data.shortCode) ||
    (typeof data.customShortCode === "string" && data.customShortCode) ||
    (shortUrl ? extractCodeFromShortUrl(shortUrl) : undefined) ||
    "";

  if (!shortUrl || !originalUrl || !code) {
    throw new Error("Resposta inválida do servidor");
  }

  return { shortUrl, originalUrl, code };
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Erro na requisição");
  }

  return res.json();
}

export function shortenUrl(url: string) {
  return request<unknown>(`${API_BASE}/short-urls`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ originalUrl: url }),
  }).then(normalizeShortUrlResponse);
}

export function shortenCustomUrl(url: string, customShortCode: string) {
  return request<unknown>(`${API_BASE}/short-urls/custom`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ originalUrl: url, customShortCode }),
  }).then(normalizeShortUrlResponse);
}

export function getClicks(code: string) {
  return request<number>(`${API_BASE}/${encodeURIComponent(code)}/stats`);
}

let keepAliveStarted = false;

export function startKeepAlive() {
  if (keepAliveStarted) return;
  keepAliveStarted = true;

  if (import.meta.env.MODE === "test") return;

  const ping = () => {
    fetch(API_BASE, { method: "GET" }).catch(() => {
      // ignore
    });
  };

  ping();
  setInterval(ping, 5 * 60 * 1000);
}

export function getQrCodeUrl(code: string): string {
  return `${API_BASE}/${encodeURIComponent(code)}/qr-code`;
}

export function getQrCodeDownloadUrl(code: string): string {
  return `${API_BASE}/${encodeURIComponent(code)}/qr-code/download`;
}

export function getRedirectUrl(code: string): string {
  return `${API_BASE}/${encodeURIComponent(code)}`;
}
