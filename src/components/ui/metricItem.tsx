import { cn } from "@/lib/utils";

interface MetricItemInterface {
  icon: React.ElementType;
  label: string;
  value: string;
  highlight?: boolean;
  large?: boolean;
  negative?: boolean;
  className?:string;
}

export default function MetricItem({
  icon: Icon,
  label,
  value,
  highlight,
  large,
  negative,
  className,
}: MetricItemInterface) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div
        className={`flex shrink-0 items-center justify-center rounded-lg ${
          large ? "h-12 w-12" : "h-10 w-10"
        } ${
          negative
            ? "bg-destructive/15 text-destructive"
            : highlight
              ? "bg-primary/15 text-primary"
              : "bg-secondary text-muted-foreground"
        }`}
      >
        <Icon className={large ? "h-6 w-6" : "h-5 w-5"} />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span
          className={`font-mono font-bold ${large ? "text-xl" : "text-lg"} ${
            negative
              ? "text-destructive"
              : highlight
                ? "text-primary"
                : "text-foreground"
          }`}
        >
          {value}
        </span>
      </div>
    </div>
  );
}
