import { useEffect, useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function sharePage() {
    const shareData = {
      title: "Cobertura Viver Midas — Copacabana | Site Midas",
      text: "Cobertura à venda em Copacabana, Rio de Janeiro.",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    }
  }

  return (
    <button
      type="button"
      onClick={sharePage}
      aria-label={copied ? "Link da página copiado" : "Compartilhar imóvel"}
      title={copied ? "Link copiado" : "Compartilhar imóvel"}
      className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {copied ? (
        <Check aria-hidden="true" className="size-4 text-primary" />
      ) : (
        <Share2 aria-hidden="true" className="size-4" />
      )}
      <span aria-live="polite" className="sr-only">
        {copied ? "Link copiado para a área de transferência." : ""}
      </span>
    </button>
  );
}
