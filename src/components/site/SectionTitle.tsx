export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const a = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${a} animate-fade-up`}>
      {eyebrow && (
        <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""} mb-4`}>
          <span className="w-8 h-px bg-gold" />
          <span className="text-xs tracking-[0.4em] uppercase text-gold">{eyebrow}</span>
          <span className="w-8 h-px bg-gold" />
        </div>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}