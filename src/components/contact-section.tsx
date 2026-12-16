import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { ClientOnly } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useForm } from "react-hook-form";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Linkedin,
  LoaderCircle,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { submitContact } from "@/lib/contact.functions";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";

const contactMethods = ["E-mail", "Telefone", "WhatsApp"] as const;
const fieldClasses =
  "min-h-12 w-full rounded-lg border border-input bg-background/60 px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/20";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-xs font-medium text-destructive">
      {message}
    </p>
  );
}

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const sendContact = useServerFn(submitContact);
  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      contactPreferences: ["WhatsApp"],
      trap: "",
    },
  });

  const mutation = useMutation({
    mutationFn: sendContact,
    onSuccess: (result) => {
      if (result.ok) {
        reset();
        setSubmitted(true);
        return;
      }
      setError("root.server", { type: "server", message: result.message });
    },
    onError: () => {
      setError("root.server", {
        type: "server",
        message: "A conexão falhou. Tente novamente ou fale conosco pelo WhatsApp.",
      });
    },
  });

  const onSubmit = handleSubmit((values) => {
    clearErrors("root.server");
    mutation.mutate({ data: values });
  });

  const serverError = errors.root?.["server"]?.message;

  return (
    <section
      id="contato"
      className="scroll-mt-20 border-t border-border bg-background text-foreground"
    >
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 lg:px-10 lg:py-28">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Vamos conversar
          </p>
          <h2 className="max-w-md text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-4xl">
            Aproveite essa oportunidade
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
            Fale com a nossa equipe para receber mais informações sobre este imóvel em Copacabana.
          </p>

          <div className="offset-frame mt-10 space-y-3">
            <a
              href="mailto:site@infoideias.com.br"
              className="group flex min-w-0 items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail aria-hidden="true" className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium text-muted-foreground">E-mail</span>
                <span className="mt-1 block truncate text-sm font-semibold text-foreground">
                  site@infoideias.com.br
                </span>
              </span>
            </a>
            <a
              href="tel:+552122140113"
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone aria-hidden="true" className="size-5" />
              </span>
              <span>
                <span className="block text-xs font-medium text-muted-foreground">Telefone</span>
                <span className="mt-1 block text-sm font-semibold text-foreground">
                  (21) 2214-0113
                </span>
              </span>
            </a>
            <a
              href="https://wa.me/5521971303962?text=Ol%C3%A1%21%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20im%C3%B3vel%20em%20Copacabana."
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MessageCircle aria-hidden="true" className="size-5" />
              </span>
              <span>
                <span className="block text-xs font-medium text-muted-foreground">WhatsApp</span>
                <span className="mt-1 block text-sm font-semibold text-foreground">
                  (21) 97130-3962
                </span>
              </span>
            </a>
          </div>

          <div className="mt-8">
            <p className="text-xs font-semibold text-muted-foreground">
              Conheça nossos canais digitais:
            </p>
            <div className="mt-3 flex gap-2">
              <a
                href="https://linkedin.com/company/midasoftimob"
                target="_blank"
                rel="noreferrer"
                aria-label="Site Midas no LinkedIn"
                title="LinkedIn"
                className="inline-flex size-11 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Linkedin aria-hidden="true" className="size-4" />
              </a>
              <a
                href="https://midascrm.com.br/"
                target="_blank"
                rel="noreferrer"
                aria-label="Visitar o site oficial da Midas"
                title="Site oficial"
                className="inline-flex size-11 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Globe2 aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 sm:p-8 lg:p-9">
          {submitted ? (
            <div
              data-testid="contact-success"
              aria-live="polite"
              className="flex min-h-[520px] flex-col items-center justify-center text-center"
            >
              <span className="inline-flex size-16 items-center justify-center rounded-full bg-primary/12 text-primary">
                <CheckCircle2 aria-hidden="true" className="size-8" />
              </span>
              <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.03em]">
                Pedido enviado com sucesso
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
                Recebemos seus dados. Entraremos em contato pelo canal que você escolheu.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 text-xs font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Enviar outra mensagem
              </button>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h3 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                  Entre em contato
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Preencha os dados abaixo e escolha como prefere ser contatado.
                </p>
              </div>

              <ClientOnly
                fallback={
                  <div
                    role="status"
                    className="flex min-h-[560px] items-center justify-center gap-2 text-sm text-muted-foreground"
                  >
                    <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                    Carregando formulário…
                  </div>
                }
              >
                <form data-testid="contact-form" onSubmit={onSubmit} noValidate>
                  <fieldset>
                    <legend className="text-xs font-semibold text-muted-foreground">
                      Desejo contato via:
                    </legend>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {contactMethods.map((method) => (
                        <label
                          key={method}
                          className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-border bg-background/50 px-2 text-xs font-medium text-foreground transition-colors has-checked:border-primary has-checked:bg-primary/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary sm:justify-start sm:px-3"
                        >
                          <input
                            type="checkbox"
                            value={method}
                            {...register("contactPreferences")}
                            className="size-4 shrink-0 accent-primary"
                          />
                          {method}
                        </label>
                      ))}
                    </div>
                    <FieldError
                      id="contactPreferences-error"
                      message={errors.contactPreferences?.message}
                    />
                  </fieldset>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-xs font-semibold text-foreground"
                      >
                        Nome
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Seu nome completo"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        {...register("name")}
                        className={fieldClasses}
                      />
                      <FieldError id="name-error" message={errors.name?.message} />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-xs font-semibold text-foreground"
                      >
                        E-mail
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="voce@exemplo.com.br"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        {...register("email")}
                        className={fieldClasses}
                      />
                      <FieldError id="email-error" message={errors.email?.message} />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-xs font-semibold text-foreground"
                    >
                      Telefone ou celular
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="(21) 99999-9999"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      {...register("phone")}
                      className={fieldClasses}
                    />
                    <FieldError id="phone-error" message={errors.phone?.message} />
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="message"
                      className="mb-2 block text-xs font-semibold text-foreground"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Conte como podemos ajudar"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      {...register("message")}
                      className={`${fieldClasses} min-h-32 resize-y py-3`}
                    />
                    <FieldError id="message-error" message={errors.message?.message} />
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] top-auto size-px overflow-hidden"
                  >
                    <label htmlFor="company-site">Não preencha este campo</label>
                    <input
                      id="company-site"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("trap")}
                    />
                  </div>

                  {serverError ? (
                    <p
                      role="alert"
                      className="mt-5 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
                    >
                      {serverError}
                    </p>
                  ) : null}

                  <p className="mt-5 text-xs leading-5 text-muted-foreground">
                    Ao enviar esta mensagem, você concorda com os Termos de Uso e a Política de
                    Privacidade.
                  </p>

                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-xs font-extrabold uppercase tracking-[0.08em] text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {mutation.isPending ? (
                      <>
                        <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Quero mais informações
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </>
                    )}
                  </button>
                </form>
              </ClientOnly>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
