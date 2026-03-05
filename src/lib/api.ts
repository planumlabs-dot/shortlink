const API_BASE = "https://url-shortener-api-aotk.onrender.com";

export interface ShortUrlResponse {
  id: string;
  originalUrl: string;
  code: string;
  shortUrl: string;
  createdAt: string;
}

export async function shortenUrl(url: string): Promise<ShortUrlResponse> {
  const res = await fetch(`${API_BASE}/short-urls`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  if (!res.ok) throw new Error("Erro ao encurtar URL");
  return res.json();
}

export async function shortenCustomUrl(url: string, code: string): Promise<ShortUrlResponse> {
  const res = await fetch(`${API_BASE}/short-urls/custom`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, code }),
  });
  if (!res.ok) throw new Error("Erro ao criar URL personalizada");
  return res.json();
}

export function getQrCodeUrl(code: string): string {
  return `${API_BASE}/${code}/qr-code`;
}

export function getQrCodeDownloadUrl(code: string): string {
  return `${API_BASE}/${code}/qr-code/download`;
}

export function getRedirectUrl(code: string): string {
  return `${API_BASE}/${code}`;
}
