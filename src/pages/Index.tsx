import { useState } from "react";
import { Link2 } from "lucide-react";
import UrlShortenerForm from "@/components/UrlShortenerForm";
import ResultCard from "@/components/ResultCard";
import type { ShortUrlResponse } from "@/lib/api";

const Index = () => {
  const [result, setResult] = useState<ShortUrlResponse | null>(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-2">
            <Link2 className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            Encurte seus links
          </h1>
          <p className="text-muted-foreground text-lg">
            Cole uma URL longa e receba um link curto com QR Code
          </p>
        </div>

        {/* Form */}
        <UrlShortenerForm onResult={setResult} />

        {/* Result */}
        {result && <ResultCard result={result} />}
      </div>

      <footer className="mt-16 text-sm text-muted-foreground">
        Encurtador de Links — Simples e rápido
      </footer>
    </div>
  );
};

export default Index;
