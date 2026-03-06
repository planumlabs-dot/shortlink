import { useState } from "react";
import { Link2, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { shortenUrl, shortenCustomUrl, type ShortUrlResponse } from "@/lib/api";
import { toast } from "sonner";

interface Props {
  onResult: (result: ShortUrlResponse) => void;
}

export default function UrlShortenerForm({ onResult }: Props) {
  const [url, setUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    try {
      const result = isCustom && customCode.trim()
        ? await shortenCustomUrl(url, customCode)
        : await shortenUrl(url);
      onResult(result);
      toast.success("Link encurtado com sucesso!");
    } catch (err) {
      const rawMessage = err instanceof Error ? err.message : "";
      const message = rawMessage.toLowerCase().includes("already exists")
        ? "Esse código personalizado já existe. Tente outro."
        : rawMessage;

      toast.error(message || "Erro ao encurtar o link. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      <div className="relative">
        <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="url"
          placeholder="Cole sua URL longa aqui..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          className="h-14 pl-12 pr-4 text-base rounded-xl border-border bg-card shadow-card focus:shadow-input-focus focus:border-primary transition-all"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIsCustom(!isCustom)}
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          <Sparkles className="h-4 w-4" />
          {isCustom ? "Remover código personalizado" : "Usar código personalizado"}
        </button>
      </div>

      {isCustom && (
        <Input
          type="text"
          placeholder="meu-link-personalizado"
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
          className="h-12 text-base rounded-xl border-border bg-card shadow-card focus:shadow-input-focus focus:border-primary transition-all"
        />
      )}

      <Button
        type="submit"
        disabled={loading || !url.trim()}
        size="lg"
        className="w-full h-14 text-base font-semibold rounded-xl transition-all"
      >
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          "Encurtar Link"
        )}
      </Button>
    </form>
  );
}
