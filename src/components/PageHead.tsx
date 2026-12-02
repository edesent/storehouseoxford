export default function PageHead({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <header className="grain border-b border-navyline/50 bg-navy">
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.95] text-cream sm:text-7xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream/75">{lead}</p>
        )}
      </div>
    </header>
  );
}
