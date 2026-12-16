import {
  Bath,
  BedDouble,
  CarFront,
  Expand,
  Ruler,
  ShowerHead,
  Waves,
  UtensilsCrossed,
  Flame,
  Snowflake,
  Sofa,
  Eye,
  DoorOpen,
  WashingMachine,
  MoveVertical,
  ShieldCheck,
} from "lucide-react";

const stats = [
  { icon: BedDouble, value: "5", label: "Quartos" },
  { icon: Bath, value: "4", label: "Suítes" },
  { icon: ShowerHead, value: "6", label: "Banheiros" },
  { icon: CarFront, value: "3", label: "Vagas" },
  { icon: Ruler, value: "324 m²", label: "Área privativa" },
  { icon: Expand, value: "324 m²", label: "Área total" },
];

const characteristics = [
  { icon: BedDouble, label: "5 quartos" },
  { icon: Bath, label: "4 suítes" },
  { icon: ShowerHead, label: "6 banheiros" },
  { icon: CarFront, label: "3 vagas" },
  { icon: Ruler, label: "324 m² de área privativa" },
  { icon: Waves, label: "Piscina privativa" },
  { icon: UtensilsCrossed, label: "Varanda gourmet" },
  { icon: Flame, label: "Churrasqueira" },
  { icon: Snowflake, label: "Ar-condicionado" },
  { icon: Sofa, label: "Mobiliado" },
  { icon: Eye, label: "Vista para o mar" },
  { icon: DoorOpen, label: "Closet" },
  { icon: WashingMachine, label: "Área de serviço" },
  { icon: MoveVertical, label: "Elevador privativo" },
  { icon: ShieldCheck, label: "Portaria 24 horas" },
];

export function PropertyDetails() {
  return (
    <section id="informacoes" className="scroll-mt-20 bg-aqua-surface text-aqua-surface-foreground">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="flex flex-col gap-6 border-b border-aqua-border pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-aqua-muted">
              Detalhes do imóvel
            </p>
            <h2 className="text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
              Mais informações
            </h2>
          </div>
          <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <div className="flex gap-2">
              <dt className="text-aqua-muted">Tipo de imóvel</dt>
              <dd className="font-bold">Cobertura</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-aqua-muted">Perfil de imóvel</dt>
              <dd className="font-bold">Residencial</dd>
            </div>
          </dl>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex min-h-24 flex-col justify-between rounded-xl border border-aqua-border bg-aqua-card p-4 sm:min-h-28 sm:p-5"
            >
              <Icon aria-hidden="true" className="size-6 text-aqua-icon" strokeWidth={1.6} />
              <div className="mt-3">
                <dd className="text-xl font-extrabold tracking-[-0.025em] sm:text-2xl">{value}</dd>
                <dt className="mt-1 text-xs font-semibold text-aqua-muted sm:text-sm">{label}</dt>
              </div>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_440px]">
          <article className="max-w-[78ch] text-[15px] leading-7 text-aqua-copy sm:text-base sm:leading-8">
            <h3 className="text-xl font-extrabold leading-snug tracking-[-0.02em] text-aqua-surface-foreground sm:text-2xl">
              Raro imóvel em Copacabana: Apartamento de 2 Quartos com Vista para o Mar, Garagem e
              Reforma Recente!
            </h3>
            <p className="mt-3">
              Explore esta oportunidade única de adquirir um apartamento de 2 quartos em Copacabana,
              um dos bairros mais desejados do Rio de Janeiro. Este imóvel exclusivo combina luxo,
              conveniência e elegância em um local que é um verdadeiro cartão postal da cidade.
            </p>

            <h4 className="mt-8 font-extrabold text-aqua-surface-foreground">Detalhes do imóvel</h4>
            <div className="mt-3 space-y-4">
              <p>
                <strong className="font-bold text-aqua-surface-foreground">
                  Vista para o Mar:
                </strong>{" "}
                Desfrute de vistas deslumbrantes do oceano diretamente do seu apartamento. As
                janelas amplas permitem que a luz natural inunde os ambientes, criando uma atmosfera
                acolhedora.
              </p>
              <p>
                <strong className="font-bold text-aqua-surface-foreground">Garagem Inclusa:</strong>{" "}
                A inclusão de uma garagem é um diferencial valioso em Copacabana, onde o
                estacionamento pode ser desafiador. Isso proporciona conveniência e tranquilidade
                para os moradores.
              </p>
              <p>
                <strong className="font-bold text-aqua-surface-foreground">Reforma Recente:</strong>{" "}
                O imóvel foi recentemente reformado, apresentando um design moderno e acabamentos de
                alta qualidade. Cada detalhe foi cuidadosamente planejado para criar um ambiente que
                equilibra estilo e funcionalidade.
              </p>
              <p>
                <strong className="font-bold text-aqua-surface-foreground">
                  Localização Privilegiada:
                </strong>{" "}
                Copacabana é conhecida por sua atmosfera animada, praias deslumbrantes e uma ampla
                gama de opções de entretenimento, restaurantes e comodidades. Este apartamento
                coloca você no coração dessa experiência única.
              </p>
            </div>

            <h4 className="mt-8 font-extrabold text-aqua-surface-foreground">
              Vantagens de morar em Copacabana
            </h4>
            <div className="mt-3 space-y-4">
              <p>
                <strong className="font-bold text-aqua-surface-foreground">
                  Praias Deslumbrantes:
                </strong>{" "}
                A Praia de Copacabana é uma das mais famosas do mundo e está a uma curta caminhada
                de distância.
              </p>
              <p>
                <strong className="font-bold text-aqua-surface-foreground">
                  Vida Noturna Vibrante:
                </strong>{" "}
                A região oferece uma vida noturna agitada, com bares, restaurantes e eventos
                culturais.
              </p>
              <p>
                <strong className="font-bold text-aqua-surface-foreground">Comodidades:</strong>{" "}
                Copacabana possui uma ampla variedade de lojas, supermercados e serviços, garantindo
                que tudo o que você precisa esteja à sua porta.
              </p>
              <p>
                <strong className="font-bold text-aqua-surface-foreground">Acesso Fácil:</strong> A
                proximidade das principais vias de acesso e do transporte público torna o
                deslocamento pela cidade conveniente.
              </p>
            </div>

            <p className="mt-8">
              Este apartamento em Copacabana representa uma oportunidade rara de viver no coração do
              Rio de Janeiro, com conforto, estilo e um cenário deslumbrante. Agende uma visita hoje
              mesmo e descubra o seu novo lar à beira-mar. Este é o momento de viver o estilo de
              vida carioca dos seus sonhos!
            </p>

            <aside className="mt-10 border-t border-aqua-border pt-6 text-sm leading-6 text-aqua-muted">
              <strong className="font-bold text-aqua-surface-foreground">Observação:</strong>
              <p className="mt-2">
                Apresentamos aqui um mostruário de sites que destaca um imóvel fictício.
              </p>
              <p className="mt-2">
                Ressaltamos que todas as informações e imagens apresentadas neste material são
                meramente ilustrativas, destinadas a oferecer uma representação do anúncio de um
                imóvel.
              </p>
            </aside>
          </article>

          <aside className="h-fit rounded-2xl bg-background p-6 text-foreground shadow-[var(--shadow-soft)] lg:sticky lg:top-28 lg:p-7">
            <h3 className="text-lg font-bold tracking-[-0.02em]">Características</h3>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              15 exemplos demonstrativos de características.
            </p>
            <ul
              aria-label="Características demonstrativas do imóvel"
              className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1 lg:grid-cols-1 xl:grid-cols-2"
            >
              {characteristics.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex min-w-0 items-start gap-2.5 border-b border-border/60 py-3 text-sm leading-5 text-muted-foreground"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                    <Icon aria-hidden="true" className="size-4" strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0 self-center">{label}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contato"
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-5 text-xs font-bold uppercase tracking-[0.08em] text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Solicitar contato
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
