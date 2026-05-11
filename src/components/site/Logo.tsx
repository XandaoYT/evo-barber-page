import { Scissors } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative grid place-items-center w-10 h-10 rounded-full border border-gold/60 bg-background">
        <Scissors className="w-4 h-4 text-gold" strokeWidth={2.2} />
        <span className="absolute inset-0 rounded-full" style={{ boxShadow: "var(--shadow-glow)" }} />
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="font-display text-xl tracking-[0.25em] text-foreground">NOIR</div>
          <div className="text-[10px] tracking-[0.4em] text-gold uppercase mt-1">Barbearia</div>
        </div>
      )}
    </div>
  );
}