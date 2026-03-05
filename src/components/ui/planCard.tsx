import { ArrowRight, Check, X } from "lucide-react";
import { Button } from "./button";
import Link from "next/link";

interface Features {
  text: string;
  included: boolean;
}

export interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: Features[];
  cta: string;
  href: string;
  highlighted: boolean;
}

export default function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-8 transition-all 
        ${
          plan.highlighted
            ? "border-primary bg-card shadow-[0_0_40px_-12px_oklch(0.72_0.17_163/0.15)]"
            : "border-border bg-card hover:border-primary/30"
        }`}
    >
      {plan.highlighted && (
        <div className="absolute -top-3 left-8">
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            Recomendado
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="font-mono text-xl font-bold text-foreground">
          {plan.name}
        </h3>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="font-mono text-4xl font-bold text-foreground">
            {plan.price}
          </span>
          <span className="text-sm text-muted-foreground">{plan.period}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {plan.description}
        </p>
      </div>

      <ul className="mb-8 flex flex-1 flex-col gap-3">
        {plan.features.map((feature) => (
          <li key={feature.text} className="flex items-center gap-3">
            {feature.included ? (
              <Check className="h-4 w-4 shrink-0 text-primary" />
            ) : (
              <X className="h-4 w-4 shrink-0 text-muted-foreground" />
            )}
            <span
              className={`text-sm ${
                feature.included
                  ? "text-foreground"
                  : "text-muted-foreground/50"
              }`}
            >
              {feature.text}
            </span>
          </li>
        ))}
      </ul>

      <Button
        size="lg"
        className={`w-full py-5 text-sm font-semibold ${
          plan.highlighted
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "border border-border bg-secondary text-foreground hover:bg-secondary/80"
        }`}
        asChild
      >
        <Link href={plan.href}>
          {plan.cta}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
