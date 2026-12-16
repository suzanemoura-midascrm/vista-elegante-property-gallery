import { ArrowUpRight, MapPin } from "lucide-react";

import copacabanaMap from "@/assets/copacabana-map.png.asset.json";

const mapUrl = "https://www.openstreetmap.org/?mlat=-22.970&mlon=-43.185#map=15/-22.970/-43.185";

export function LocationSection() {
  return (
    <section id="localizacao" className="scroll-mt-20 bg-background text-foreground">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Viva Copacabana
            </p>
            <h2 className="text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
              Pontos de interesse
            </h2>
          </div>
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-border px-5 text-xs font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Abrir mapa
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="offset-frame mt-9">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex min-w-0 items-start gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                  <MapPin aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold leading-6 sm:text-base">
                    Avenida Atlântica — Copacabana, Rio de Janeiro
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">Referência de localização</p>
                </div>
              </div>
              <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                Rio de Janeiro — RJ
              </p>
            </div>
            <div className="relative h-[320px] overflow-hidden bg-secondary sm:h-[440px]">
              <img
                src={copacabanaMap.url}
                alt="Mapa de Copacabana e do entorno da Avenida Atlântica"
                width={1280}
                height={768}
                loading="lazy"
                className="size-full object-cover"
              />
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Abrir a localização no OpenStreetMap"
                className="absolute left-[44%] top-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <span className="flex size-14 items-center justify-center rounded-full border-4 border-foreground/80 bg-primary text-primary-foreground shadow-[var(--shadow-elegant)] transition-transform hover:scale-105">
                  <MapPin aria-hidden="true" className="size-6" />
                </span>
              </a>
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-4 right-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-xs font-bold uppercase tracking-[0.08em] text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Abrir mapa
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-4 left-4 rounded-md bg-background/90 px-2.5 py-1.5 text-[10px] text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary"
              >
                © OpenStreetMap contributors
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
