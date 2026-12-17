import { useCallback, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, Images, Video, View, X } from "lucide-react";

import exteriorPool from "@/assets/exterior-pool.webp.asset.json";
import livingRoom from "@/assets/living-room.webp.asset.json";
import diningKitchen from "@/assets/dining-kitchen.webp.asset.json";
import masterSuite from "@/assets/master-suite.webp.asset.json";
import masterBathroom from "@/assets/master-bathroom.webp.asset.json";
import poolTerrace from "@/assets/pool-terrace.webp.asset.json";
import { cn } from "@/lib/utils";

const photos = [
  {
    src: exteriorPool.url,
    alt: "Fachada da residência ao entardecer com piscina iluminada",
    caption: "Fachada e área externa",
  },
  {
    src: livingRoom.url,
    alt: "Sala de estar integrada à varanda e à piscina",
    caption: "Living integrado",
  },
  {
    src: diningKitchen.url,
    alt: "Cozinha contemporânea com ilha de pedra e sala de jantar",
    caption: "Cozinha e sala de jantar",
  },
  {
    src: masterSuite.url,
    alt: "Suíte principal com ampla janela e vista para as montanhas",
    caption: "Suíte principal",
  },
  {
    src: masterBathroom.url,
    alt: "Banheiro com acabamentos em pedra, madeira e box de vidro",
    caption: "Banheiro da suíte",
  },
  {
    src: poolTerrace.url,
    alt: "Terraço com espreguiçadeiras, piscina e vista do Rio de Janeiro",
    caption: "Terraço e vista panorâmica",
  },
];

type MediaKind = "photos" | "video" | "tour";

type PropertyGalleryProps = {
  videoSrc?: string;
  videoEmbedSrc?: string;
  tourUrl?: string;
};

export function PropertyGallery({ videoSrc, videoEmbedSrc, tourUrl }: PropertyGalleryProps = {}) {
  const [media, setMedia] = useState<MediaKind>("photos");
  const availableMedia = [
    { id: "photos" as const, label: `${photos.length} fotos`, icon: Images },
    ...(videoSrc || videoEmbedSrc ? [{ id: "video" as const, label: "Vídeo", icon: Video }] : []),
    ...(tourUrl ? [{ id: "tour" as const, label: "Tour virtual", icon: View }] : []),
  ];
  const activeMedia = availableMedia.some((item) => item.id === media) ? media : "photos";
  const [currentIndex, setCurrentIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const currentPhoto = photos[currentIndex] ?? photos[0]!;

  const showPrevious = useCallback(() => {
    setCurrentIndex((index) => (index - 1 + photos.length) % photos.length);
  }, []);

  const showNext = useCallback(() => {
    setCurrentIndex((index) => (index + 1) % photos.length);
  }, []);

  useEffect(() => {
    const strip = thumbnailsRef.current;
    if (!strip) return;

    function keepSelectedVisible() {
      if (!strip) return;
      const selected = strip.querySelector<HTMLElement>('[aria-current="true"]');
      if (!selected) return;
      const viewport = strip.getBoundingClientRect();
      const thumbnail = selected.getBoundingClientRect();
      const left = thumbnail.left - viewport.left;
      const right = thumbnail.right - viewport.right;
      if (left < 0 || right > 0) {
        strip.scrollBy({
          left: left < 0 ? left : right,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
      }
    }

    keepSelectedVisible();
    const observer = new ResizeObserver(keepSelectedVisible);
    observer.observe(strip);
    return () => observer.disconnect();
  }, [currentIndex, open]);

  useEffect(() => {
    if (!open) return;

    function handleKeydown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    }

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [open, showNext, showPrevious]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <div className="min-w-0" aria-label="Galeria de fotos do imóvel">
        <div className="offset-frame">
          <div className="property-media group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-secondary shadow-[var(--shadow-elegant)]">
            {activeMedia === "photos" ? (
              <>
                <img
                  key={currentPhoto.src}
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  width={2048}
                  height={1280}
                  fetchPriority={currentIndex === 0 ? "high" : "low"}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background/80 to-transparent" />

                <div className="absolute left-4 top-4 rounded-full border border-border bg-background/85 px-3 py-1.5 text-xs font-semibold tracking-[0.12em] text-foreground backdrop-blur-md sm:left-5 sm:top-5">
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </div>

                <Dialog.Trigger asChild>
                  <button
                    type="button"
                    aria-label="Abrir foto em tela cheia"
                    title="Abrir em tela cheia"
                    className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-md transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:right-5 sm:top-5"
                  >
                    <Expand aria-hidden="true" className="size-4" />
                  </button>
                </Dialog.Trigger>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-5">
                  <p className="min-w-0 text-sm font-semibold text-foreground sm:text-base">
                    {currentPhoto.caption}
                  </p>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Foto anterior"
                      className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-md transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <ChevronLeft aria-hidden="true" className="size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Próxima foto"
                      className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-md transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <ChevronRight aria-hidden="true" className="size-5" />
                    </button>
                  </div>
                </div>
              </>
            ) : activeMedia === "video" && videoEmbedSrc ? (
              <iframe
                key={videoEmbedSrc}
                title="Vídeo do imóvel"
                src={videoEmbedSrc}
                loading="lazy"
                allow="encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="size-full border-0"
              />
            ) : activeMedia === "video" && videoSrc ? (
              <video
                key={videoSrc}
                aria-label="Vídeo do imóvel"
                src={videoSrc}
                controls
                playsInline
                preload="none"
                poster={photos[0]!.src}
                className="size-full object-contain"
              />
            ) : tourUrl ? (
              <iframe
                title="Tour virtual do imóvel"
                src={tourUrl}
                loading="lazy"
                allow="fullscreen; xr-spatial-tracking"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="size-full border-0"
              />
            ) : null}
          </div>
        </div>
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:flex sm:justify-between">
          <div
            role="group"
            aria-label="Tipo de mídia"
            className="flex min-w-0 items-center gap-1 sm:gap-2"
          >
            {availableMedia.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={activeMedia === id}
                onClick={() => setMedia(id)}
                className={cn(
                  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border whitespace-nowrap px-2 text-[11px] sm:px-4 sm:text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  activeMedia === id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary",
                )}
              >
                <Icon aria-hidden="true" className="hidden size-4 shrink-0 sm:block" />
                {label}
              </button>
            ))}
          </div>

          <Dialog.Trigger asChild>
            <button
              type="button"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-border whitespace-nowrap px-2 text-[11px] sm:px-4 sm:text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Images aria-hidden="true" className="hidden size-4 shrink-0 sm:block" />
              Ver galeria
            </button>
          </Dialog.Trigger>
        </div>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md" />
        <Dialog.Content className="fixed inset-0 z-50 flex flex-col p-4 focus:outline-hidden sm:p-8">
          <Dialog.Title className="sr-only">
            Galeria do imóvel — {currentPhoto.caption}
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            Use as setas do teclado ou os botões para navegar entre as seis fotografias.
          </Dialog.Description>

          <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
            <p className="text-sm font-semibold tracking-[0.12em] text-muted-foreground">
              {String(currentIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </p>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Fechar galeria"
                className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </Dialog.Close>
          </div>

          <div className="relative mx-auto flex min-h-0 w-full max-w-7xl flex-1 items-center justify-center py-5">
            <img
              key={`lightbox-${currentPhoto.src}`}
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              width={2048}
              height={1280}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Foto anterior na tela cheia"
              className="absolute left-0 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:-left-5"
            >
              <ChevronLeft aria-hidden="true" className="size-6" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Próxima foto na tela cheia"
              className="absolute right-0 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:-right-5"
            >
              <ChevronRight aria-hidden="true" className="size-6" />
            </button>
          </div>

          <p className="mx-auto w-full max-w-7xl text-center text-base font-medium text-foreground">
            {currentPhoto.caption}
          </p>
          <div className="mx-auto mt-4 flex w-full max-w-3xl min-w-0">
            <div
              ref={thumbnailsRef}
              className="thumbnail-strip flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1"
              aria-label="Escolher uma foto"
            >
              {photos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Mostrar foto ${index + 1}: ${photo.caption}`}
                  aria-current={index === currentIndex ? "true" : undefined}
                  className={cn(
                    "relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-24",
                    index === currentIndex
                      ? "border-primary opacity-100"
                      : "border-transparent opacity-55 hover:opacity-90",
                  )}
                >
                  <img
                    src={photo.src}
                    alt=""
                    width={160}
                    height={100}
                    loading="lazy"
                    fetchPriority="low"
                    className="size-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
