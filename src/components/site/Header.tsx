import { Link } from "@tanstack/react-router";
import { Instagram, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Início" },
  { to: "/cortes", label: "Cortes" },
  { to: "/agendamento", label: "Agendamento" },
  { to: "/contato", label: "Contato" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-5 lg:px-8 flex items-center justify-between">
        <Link to="/" className="hover-scale">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative text-sm tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors"
              activeProps={{ className: "text-gold" }}
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-muted-foreground hover:text-gold transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/agendamento"
            className="btn-gold inline-flex items-center px-6 py-3 rounded-full text-xs tracking-[0.25em] uppercase font-semibold"
          >
            Agendar Horário
          </Link>
        </div>

        <button
          className="lg:hidden text-foreground p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden absolute top-full inset-x-0 bg-background/95 backdrop-blur-xl border-b border-border animate-fade-in">
          <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="text-lg tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors"
                activeProps={{ className: "text-gold" }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-muted-foreground hover:text-gold"
            >
              <Instagram className="w-5 h-5" /> Instagram
            </a>
            <Link
              to="/agendamento"
              onClick={() => setOpen(false)}
              className="btn-gold inline-flex items-center justify-center px-6 py-4 rounded-full text-sm tracking-[0.25em] uppercase font-semibold"
            >
              Agendar Horário
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}