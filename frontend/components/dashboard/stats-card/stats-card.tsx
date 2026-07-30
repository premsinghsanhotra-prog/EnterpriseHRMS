interface StatsCardProps {
  title: string;
  value: string | number;
}

export default function StatsCard({
  title,
  value,
}: StatsCardProps) {
  return (
    <div className="rounded-xl border bg-card p-6">
      <h3 className="text-sm text-muted-foreground">
        {title}
      </h3>

      <p className="mt-3 text-3xl font-bold">
        {value}
      </p>
    </div>
  );
}