interface StatCardProps {
  value: number;
  label: string;
  colorClass?: string;
}

export function StatCard({ value, label, colorClass = 'text-foreground' }: StatCardProps) {
  return (
    <div className="bg-card border border-card-border rounded-2xl p-4">
      <p className={`font-serif text-3xl font-bold tracking-tight ${colorClass}`}>
        {value}
      </p>
      <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
    </div>
  );
}
