import Link from 'next/link';

interface StatCardProps {
  value: number;
  label: string;
  colorClass?: string;
  href?: string;
}

export function StatCard({ value, label, colorClass = 'text-foreground', href }: StatCardProps) {
  const content = (
    <>
      <p className={`font-serif text-3xl font-bold tracking-tight ${colorClass}`}>
        {value}
      </p>
      <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="bg-card border border-card-border rounded-2xl p-4 hover:border-gold-500/35 transition-colors block"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="bg-card border border-card-border rounded-2xl p-4">
      {content}
    </div>
  );
}
