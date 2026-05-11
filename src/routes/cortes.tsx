import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { SectionTitle } from "@/components/site/SectionTitle";
import { CUTS } from "@/lib/cuts";

export const Route = createFileRoute("/cortes")({
  head: () => ({
    meta: [
      { title: "Cortes — NOIR Barbearia" },
      { name: "description", content: "Conheça todos os cortes da NOIR: degradê, social, navalhado, barba e cortes premium." },
      { property: "og:title", content: "Cortes — NOIR Barbearia" },
      { property: "og:description", content: "Catálogo completo de cortes premium." },
    ],
  }),
  component: Cortes,
});

function Cortes() {
  return (
    <Layout>
      <section className="pt-40 pb-28">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionTitle
            eyebrow="Catálogo"
            title="Encontre seu próximo corte"
            subtitle="Do clássico ao moderno, cada estilo executado com técnica, atenção e personalidade."
          />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CUTS.map((cut, i) => (
              <Link
                key={cut.id}
                to="/agendamento"
                search={{ corte: cut.name }}
                className="group card-premium rounded-2xl overflow-hidden block animate-fade-up"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={cut.image}
                    alt={cut.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                </div>
                <div className="p-6 -mt-16 relative">
                  <h3 className="text-2xl font-bold">{cut.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{cut.tagline}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-gold group-hover:gap-4 transition-all">
                    Eu Quero <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}