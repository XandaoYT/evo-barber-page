import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Calendar, Clock, User, Scissors, MessageCircle } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { SectionTitle } from "@/components/site/SectionTitle";
import { CUTS } from "@/lib/cuts";

// IMPORTANT: Replace with your real WhatsApp number (only digits, with country code)
const WHATSAPP_NUMBER = "5500000000000";

const HOURS = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"];

type Search = { corte?: string };

export const Route = createFileRoute("/agendamento")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    corte: typeof s.corte === "string" ? s.corte : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Agendamento — NOIR Barbearia" },
      { name: "description", content: "Reserve seu horário online em poucos cliques. Atendimento premium, hora marcada." },
      { property: "og:title", content: "Agendamento — NOIR Barbearia" },
      { property: "og:description", content: "Reserve seu horário online em poucos cliques." },
    ],
  }),
  component: Agendamento,
});

function Agendamento() {
  const { corte: initialCorte } = Route.useSearch();
  const today = new Date().toISOString().slice(0, 10);

  const [name, setName] = useState("");
  const [cut, setCut] = useState(initialCorte ?? CUTS[0].name);
  const [date, setDate] = useState(today);
  const [hour, setHour] = useState("");

  const valid = name.trim().length > 1 && cut && date && hour;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    const formattedDate = new Date(date + "T00:00:00").toLocaleDateString("pt-BR");
    const message =
      `Olá, gostaria de confirmar meu horário na NOIR Barbearia.%0A%0A` +
      `Nome: ${encodeURIComponent(name)}%0A` +
      `Corte: ${encodeURIComponent(cut)}%0A` +
      `Data: ${encodeURIComponent(formattedDate)}%0A` +
      `Horário: ${encodeURIComponent(hour)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <Layout>
      <section className="pt-40 pb-28">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionTitle
            eyebrow="Agendamento"
            title="Reserve seu horário"
            subtitle="Escolha o corte, a data e o horário. Você é redirecionado para o WhatsApp para confirmação imediata."
          />

          <form
            onSubmit={handleSubmit}
            className="mt-16 max-w-2xl mx-auto card-premium rounded-3xl p-8 md:p-12 space-y-8"
          >
            <Field label="Seu nome" icon={User}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Como podemos te chamar?"
                className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-lg placeholder:text-muted-foreground/60 transition-colors"
                required
              />
            </Field>

            <Field label="Escolha o corte" icon={Scissors}>
              <div className="flex flex-wrap gap-2">
                {CUTS.map((c) => (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => setCut(c.name)}
                    className={`px-4 py-2 rounded-full text-sm border transition-all ${
                      cut === c.name
                        ? "border-gold bg-gold text-primary-foreground"
                        : "border-border text-muted-foreground hover:border-gold hover:text-gold"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Data" icon={Calendar}>
              <input
                type="date"
                value={date}
                min={today}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-lg [color-scheme:dark]"
                required
              />
            </Field>

            <Field label="Horário" icon={Clock}>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                {HOURS.map((h) => (
                  <button
                    type="button"
                    key={h}
                    onClick={() => setHour(h)}
                    className={`py-2 rounded-md text-sm border transition-all ${
                      hour === h
                        ? "border-gold bg-gold text-primary-foreground"
                        : "border-border text-muted-foreground hover:border-gold hover:text-gold"
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </Field>

            <button
              type="submit"
              disabled={!valid}
              className="btn-gold w-full inline-flex items-center justify-center gap-3 px-8 py-5 rounded-full text-sm tracking-[0.25em] uppercase font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <MessageCircle className="w-4 h-4" />
              Confirmar Agendamento
            </button>

            <p className="text-center text-xs text-muted-foreground">
              Ao confirmar você será redirecionado para o WhatsApp da barbearia.
            </p>
          </form>
        </div>
      </section>
    </Layout>
  );
}

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3 text-xs tracking-[0.3em] uppercase text-gold">
        <Icon className="w-4 h-4" />
        {label}
      </div>
      {children}
    </div>
  );
}