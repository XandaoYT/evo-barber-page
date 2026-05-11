import { Instagram, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-card/50 mt-32">
      <div className="absolute top-0 inset-x-0 neon-line" />
      <div className="container mx-auto px-6 lg:px-8 py-16 grid gap-12 lg:grid-cols-4">
        <div className="space-y-5">
          <Logo />
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Mais que um corte, uma experiência. Estilo, presença e atendimento premium para o homem moderno.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs tracking-[0.3em] uppercase text-gold">Navegação</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-gold transition-colors">Início</Link></li>
            <li><Link to="/cortes" className="hover:text-gold transition-colors">Cortes</Link></li>
            <li><Link to="/agendamento" className="hover:text-gold transition-colors">Agendamento</Link></li>
            <li><Link to="/contato" className="hover:text-gold transition-colors">Contato</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs tracking-[0.3em] uppercase text-gold">Contato</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3"><MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" /> Rua Exemplo, 123 — Centro, Sua Cidade</li>
            <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-gold shrink-0" /> (00) 00000-0000</li>
            <li className="flex items-center gap-3"><MessageCircle className="w-4 h-4 text-gold shrink-0" /> WhatsApp</li>
            <li className="flex items-center gap-3"><Instagram className="w-4 h-4 text-gold shrink-0" /> @noir.barbearia</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs tracking-[0.3em] uppercase text-gold">Horários</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-3"><Clock className="w-4 h-4 text-gold shrink-0" /> Seg a Sex: 09h — 21h</li>
            <li className="flex items-center gap-3"><Clock className="w-4 h-4 text-gold shrink-0" /> Sábado: 09h — 19h</li>
            <li className="flex items-center gap-3"><Clock className="w-4 h-4 text-gold shrink-0" /> Domingo: Fechado</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} NOIR Barbearia. Todos os direitos reservados.</p>
          <p className="tracking-widest">CRAFTED WITH PRECISION</p>
        </div>
      </div>
    </footer>
  );
}