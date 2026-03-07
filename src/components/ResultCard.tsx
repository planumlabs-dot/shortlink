import { Copy, Download, ExternalLink, Check, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type ShortUrlResponse, extractCodeFromShortUrl, getClicks, getQrCodeUrl, getQrCodeDownloadUrl } from "@/lib/api";
import { useEffect, useState } from "react";

interface Props {
  result: ShortUrlResponse;
}

export default function ResultCard({ result }: Props) {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [clicks, setClicks] = useState<number | null>(null);

  const codeForQr = result.code || extractCodeFromShortUrl(result.shortUrl) || "";

  useEffect(() => {
    let cancelled = false;

    if (!codeForQr) {
      setClicks(null);
      return;
    }

    getClicks(codeForQr)
      .then((value) => {
        if (!cancelled) setClicks(value);
      })
      .catch(() => {
        if (!cancelled) setClicks(null);
      });

    return () => {
      cancelled = true;
    };
  }, [codeForQr]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result.shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-2xl bg-card border border-border shadow-card p-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">Seu link encurtado</p>
        <div className="flex items-center gap-3">
          <a
            href={result.shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-semibold text-primary hover:underline underline-offset-4 truncate flex-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {result.shortUrl}
          </a>
          <Button
            variant="outline"
            size="icon"
            onClick={handleCopy}
            className="shrink-0 rounded-xl"
          >
            {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
          </Button>
          <Button
            variant="outline"
            size="icon"
            asChild
            className="shrink-0 rounded-xl"
          >
            <a href={result.shortUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>

      <div className="text-sm text-muted-foreground truncate">
        <span className="font-medium">Original:</span> {result.originalUrl}
      </div>

      <div className="text-sm text-muted-foreground">
        <span className="font-medium">Cliques:</span> {clicks ?? "—"}
      </div>

      <button
        type="button"
        onClick={() => setShowQr(!showQr)}
        className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
      >
        <QrCode className="h-4 w-4" />
        {showQr ? "Ocultar QR Code" : "Mostrar QR Code"}
      </button>

      {showQr && (
        <div className="flex flex-col items-center gap-4 pt-2 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="rounded-xl border border-border p-3 bg-background">
            <img
              src={getQrCodeUrl(codeForQr)}
              alt="QR Code"
              className="w-40 h-40"
            />
          </div>
          <Button variant="secondary" size="sm" asChild className="rounded-xl">
            <a href={getQrCodeDownloadUrl(codeForQr)} download>
              <Download className="h-4 w-4 mr-2" />
              Baixar QR Code
            </a>
          </Button>
        </div>
      )}
    </div>
  );
}
