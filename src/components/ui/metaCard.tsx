import { formatCurrency } from "@/lib/formatCurrency";

export default function MetaCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-lg bg-secondary/50 px-4 py-3.5">
      <span className="text-xs text-muted-foreground">{title}</span>
      <span className="font-mono text-lg font-bold text-foreground">
        {formatCurrency(value)}
      </span>
    </div>
  );
}
