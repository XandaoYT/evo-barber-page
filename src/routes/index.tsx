import { createFileRoute, Link } from "@tanstack/react-router";
import { Instagram, Calendar, Star, Award, Sparkles, ChevronRight, Quote } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import { Layout } from "@/components/site/Layout";
import { SectionTitle } from "@/components/site/SectionTitle";
import { CUTS } from "@/lib/cuts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NOIR Barbearia — Mais que um corte, uma experiência" },
      { name: "description", content: "Barbearia premium. Cortes, navalhado e barba com atendimento de alto nível. Agende seu horário online." },
      { property: "og:title", content: "NOIR Barbearia — Estilo, presença e atitude" },
      { property: "og:description", content: "Cortes modernos, navalhado, barba e ambiente premium. Agende já." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Layout>
      <Hero />
      <Highlights />
      <Categories />
      <Gallery />
      <About />
      <Testimonials />
      <InstagramCTA />
    </Layout>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Barbearia premium NOIR"
        width={1920}
        height={1280}
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />

      <div className="container relative mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-2xl animate-fade-up">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-px bg-gold" />
            <span className="text-xs tracking-[0.4em] uppercase text-gold">Barbearia Premium</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] gold-glow-text">
            Mais que um corte,<br />
            <span className="text-gradient-gold italic">uma experiência.</span>
          </h1>
          <p className="mt-7 text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed">
            Estilo, autoestima e confiança no detalhe. Atendimento profissional para o homem que entende
            que sua presença começa pelo cuidado consigo mesmo.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/agendamento"
              className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm tracking-[0.2em] uppercase font-semibold"
            >
              <Calendar className="w-4 h-4" /> Agendar Agora
            </Link>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="btn-outline-gold inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm tracking-[0.2em] uppercase font-semibold"
            >
              <Instagram className="w-4 h-4" /> Ver Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-[10px] tracking-[0.4em] uppercase">Role para descobrir</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}

function Highlights() {
  const items = [
    { icon: Award, title: "10+ Anos", text: "De experiência aprimorando estilos" },
    { icon: Star, title: "5.0 Estrelas", text: "Avaliação dos nossos clientes" },
    { icon: Sparkles, title: "Ambiente Premium", text: "Conforto, café e atendimento exclusivo" },
  ];
  return (
    <section className="py-20 border-y border-border bg-card/30">
      <div className="container mx-auto px-6 lg:px-8 grid gap-10 md:grid-cols-3">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-5">
            <div className="grid place-items-center w-14 h-14 rounded-full border border-gold/40 bg-background">
              <it.icon className="w-6 h-6 text-gold" />
            </div>
            <div>
              <div className="text-2xl font-display font-bold">{it.title}</div>
              <div className="text-sm text-muted-foreground">{it.text}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section id="cortes" className="py-28">
      <div className="container mx-auto px-6 lg:px-8">
        <SectionTitle
          eyebrow="Nossos Serviços"
          title="Escolha seu próximo visual"
          subtitle="Cada corte é pensado para realçar sua identidade. Encontre o estilo que combina com sua presença."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CUTS.map((cut, i) => (
            <Link
              key={cut.id}
              to="/agendamento"
              search={{ corte: cut.name }}
              className="group card-premium rounded-2xl overflow-hidden block animate-fade-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={cut.image}
                  alt={cut.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background/70 backdrop-blur border border-gold/40 text-[10px] tracking-[0.3em] uppercase text-gold">
                  0{CUTS.indexOf(cut) + 1}
                </div>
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
  );
}

function Gallery() {
  const items = [
    { src: gallery1, label: "Ambiente", span: "lg:col-span-2 lg:row-span-2" },
    { src: CUTS[0].image, label: "Degradê", span: "" },
    { src: CUTS[3].image, label: "Barba", span: "" },
    { src: gallery2, label: "Ferramentas", span: "lg:col-span-2" },
    { src: gallery3, label: "Resultado", span: "" },
    { src: CUTS[5].image, label: "Premium", span: "" },
  ];
  return (
    <section className="py-28 bg-card/30 border-y border-border">
      <div className="container mx-auto px-6 lg:px-8">
        <SectionTitle
          eyebrow="Galeria"
          title="Seu estilo merece destaque"
          subtitle="Resultados reais de clientes reais. Cada detalhe trabalhado com a precisão de quem ama o ofício."
        />
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:auto-rows-[220px]">
          {items.map((it, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.label}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 text-xs tracking-[0.3em] uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                {it.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-28">
      <div className="container mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative animate-fade-up">
          <div className="absolute -inset-4 border border-gold/40 rounded-2xl -z-10" />
          <img
            src={gallery1}
            alt="Sobre a barbearia"
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-[4/5]"
          />
        </div>
        <div>
          <SectionTitle
            align="left"
            eyebrow="Sobre Nós"
            title="Tradição encontra modernidade"
            subtitle="Na NOIR, cada cliente vive uma experiência completa: ambiente sofisticado, café especial, conversa boa e profissionais que dominam cada técnica do clássico ao contemporâneo."
          />
          <div className="mt-8 space-y-5 text-muted-foreground">
            <p className="leading-relaxed">
              Mais de uma década refinando o cuidado masculino. Trabalhamos com produtos premium,
              ferramentas de ponta e um padrão de excelência que se vê no espelho.
            </p>
            <p className="leading-relaxed">
              Não fazemos só corte. Construímos sua presença.
            </p>
          </div>
          <Link
            to="/agendamento"
            className="mt-10 btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm tracking-[0.2em] uppercase font-semibold"
          >
            Reservar Experiência <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Lucas M.", role: "Cliente há 2 anos", text: "Atendimento impecável. Saio sempre me sentindo outra pessoa. Padrão de excelência absurdo." },
    { name: "Rafael S.", role: "Cliente VIP", text: "O melhor degradê da cidade. Ambiente top, café maravilhoso, conversa boa. Virei fiel." },
    { name: "Bruno A.", role: "Empresário", text: "Profissionais que entendem o que o cliente quer. Recomendo de olhos fechados." },
  ];
  return (
    <section className="py-28 bg-card/30 border-y border-border">
      <div className="container mx-auto px-6 lg:px-8">
        <SectionTitle eyebrow="Depoimentos" title="Quem corta, recomenda" />
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="card-premium rounded-2xl p-8 animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Quote className="w-8 h-8 text-gold opacity-60" />
              <p className="mt-5 text-foreground/90 leading-relaxed">{r.text}</p>
              <div className="mt-6 flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <div className="font-semibold">{r.name}</div>
                <div className="text-xs text-muted-foreground tracking-wider uppercase">{r.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstagramCTA() {
  return (
    <section className="py-28">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-gold/30 p-10 md:p-16 text-center"
             style={{ background: "var(--gradient-dark)" }}>
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-30 blur-3xl"
               style={{ background: "var(--gold)" }} />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-20 blur-3xl"
               style={{ background: "var(--blood)" }} />

          <div className="relative">
            <Instagram className="w-12 h-12 text-gold mx-auto" />
            <h2 className="mt-6 text-4xl md:text-5xl font-bold">
              Veja nossos cortes <span className="text-gradient-gold italic">no Instagram</span>
            </h2>
            <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
              Acompanhe resultados reais, bastidores e novidades da NOIR. Inspire-se para o seu próximo visual.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="mt-10 btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm tracking-[0.2em] uppercase font-semibold"
            >
              <Instagram className="w-4 h-4" /> Seguir @noir.barbearia
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
