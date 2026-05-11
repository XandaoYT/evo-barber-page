import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MapPin, Phone, Clock, MessageCircle, Mail } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { SectionTitle } from "@/components/site/SectionTitle";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — NOIR Barbearia" },
      { name: "description", content: "Endereço, WhatsApp, Instagram e horário de funcionamento da NOIR Barbearia." },
      { property: "og:title", content: "Contato — NOIR Barbearia" },
      { property: "og:description", content: "Fale com a NOIR Barbearia." },
    ],
  }),
  component: Contato,
});

function Contato() {
  const items = [
    { icon: MapPin, label: "Endereço", value: "Rua Exemplo, 123 — Centro, Sua Cidade" },
    { icon: Phone, label: "Telefone", value: "(00) 00000-0000" },
    { icon: MessageCircle, label: "WhatsApp", value: "(00) 00000-0000", href: "https://wa.me/5500000000000" },
    { icon: Instagram, label: "Instagram", value: "@noir.barbearia", href: "https://instagram.com" },
    { icon: Mail, label: "E-mail", value: "contato@noir.com.br", href: "mailto:contato@noir.com.br" },
    { icon: Clock, label: "Horário", value: "Seg–Sáb · 09h às 21h" },
  ];
  return (
    <Layout>
      <section className="pt-40 pb-28">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionTitle
            eyebrow="Fale Conosco"
            title="Estamos prontos para te receber"
            subtitle="Entre em contato pelo canal que preferir. Respondemos rápido."
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {items.map((it, i) => {
              const Tag: any = it.href ? "a" : "div";
              return (
                <Tag
                  key={it.label}
                  href={it.href}
                  target={it.href?.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="card-premium rounded-2xl p-7 block animate-fade-up"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="grid place-items-center w-12 h-12 rounded-full border border-gold/40 mb-5">
                    <it.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{it.label}</div>
                  <div className="mt-2 text-lg font-medium">{it.value}</div>
                </Tag>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}