import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

import { Brand } from "@/components/brand";
import { ContactSection } from "@/components/contact-section";
import { LocationSection } from "@/components/location-section";
import { PropertyDetails } from "@/components/property-details";
import { PropertyGallery } from "@/components/property-gallery";

const propertyTourUrl =
  "https://midas360.imb.br/visita_virtual/visita.php?i=MTU0MA&b=MjY1NQ&t=b77f5dfd3a2bbb60e359bd3dc3f1cd64";
const propertyVideoEmbedSrc = "https://www.youtube.com/embed/-Da6DDMDuXE?start=22";
import { ShareButton } from "@/components/share-button";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cobertura Viver Midas — Copacabana | Site Midas" },
      {
        name: "description",
        content:
          "Cobertura à venda no Condomínio Viver Midas, em Copacabana, Rio de Janeiro. 5 quartos e 324 m².",
      },
      { property: "og:title", content: "Cobertura Viver Midas — Copacabana | Site Midas" },
      {
        property: "og:description",
        content:
          "Cobertura à venda no Condomínio Viver Midas, em Copacabana, Rio de Janeiro. 5 quartos e 324 m².",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section id="inicio" className="property-opening scroll-mt-20 overflow-hidden">
          <div className="property-opening-inner mx-auto w-full max-w-[1600px] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
            <div className="property-opening-grid grid items-center gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10 xl:gap-12">
              <div className="order-2 lg:order-1">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  Cobertura à venda
                </p>
                <h1 className="mt-4 max-w-xl text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-foreground sm:text-5xl xl:text-[3.35rem]">
                  Cobertura Viver Midas — Copacabana
                </h1>
                <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
                  Cobertura à venda no Lançamento Condomínio Viver Midas em Rio de Janeiro, RJ —
                  Copacabana — 5 quartos — 324 m².
                </p>

                <div className="mt-8 border-l-2 border-primary pl-5">
                  <p className="text-xs font-medium text-muted-foreground">Unidades a partir de</p>
                  <p className="mt-1 text-2xl font-extrabold tracking-[-0.035em] text-foreground sm:text-3xl">
                    R$ 25.000.000,00
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#contato"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-xs font-extrabold uppercase tracking-[0.08em] text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Solicitar contato
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                  <ShareButton />
                </div>

                <a
                  href="#informacoes"
                  className="mt-8 inline-flex items-center gap-2 rounded-sm text-xs font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Conhecer o imóvel
                  <ArrowDown aria-hidden="true" className="size-4" />
                </a>
              </div>

              <div className="order-1 min-w-0 lg:order-2">
                <PropertyGallery videoEmbedSrc={propertyVideoEmbedSrc} tourUrl={propertyTourUrl} />
              </div>
            </div>

            <div className="property-opening-location mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-6 text-foreground sm:text-base">
                    Avenida Atlântica — Copacabana, Rio de Janeiro — RJ
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Uma das localizações mais desejadas da cidade.
                  </p>
                </div>
              </div>
              <a
                href="#localizacao"
                className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-border px-5 text-xs font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Ver localização
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </section>

        <PropertyDetails />
        <LocationSection />
        <ContactSection />
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <a
            href="#inicio"
            aria-label="Site Midas — voltar ao início"
            className="w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <Brand />
          </a>
          <div className="text-xs leading-5 text-muted-foreground md:text-right">
            <p>© {new Date().getFullYear()} Site Midas. Todos os direitos reservados.</p>
            <p className="mt-1">Informações e imagens meramente ilustrativas.</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/5521971303962?text=Ol%C3%A1%21%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20im%C3%B3vel%20em%20Copacabana."
        target="_blank"
        rel="noreferrer"
        aria-label="Falar sobre o imóvel pelo WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-[var(--shadow-elegant)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:bottom-7 sm:right-7"
      >
        <MessageCircle aria-hidden="true" className="size-6" />
      </a>
    </div>
  );
}
