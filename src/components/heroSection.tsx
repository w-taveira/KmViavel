import { ArrowRight, Fuel, TrendingUp, Wrench } from "lucide-react";
import StatCard from "./ui/statCard";
import { Button } from "./ui/button";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.72 0.17 163) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.17 163) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-medium text-muted-foreground">
            Ferramenta 100% gratuita para motoristas
          </span>
        </div>

        <h1 className="font-mono text-4xl font-bold leading-tight tracking-tight text-foreground">
          Quanto custa cada <span className="text-primary">km rodado</span> pra
          {"  "}
          <span className="text-primary">voce</span>?
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
          A maioria dos motoristas de app nao sabe o custo real por quilometro.
          Combustivel, manutencao, depreciacao — tudo impacta seu lucro.
          Descubra agora.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Button
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base font-semibold"
            asChild
          >
            <Link href="/basic/calculate">
              Caclular gratis <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <span className="text-xs text-muted-foreground">
            Sem cadastro. Resultado instantaneo.
          </span>
        </div>

        <div className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-4">
          <StatCard
            icon={<Fuel className="h-5 w-5 text-primary" />}
            value="R$ 0,42"
            label="Custo medio por km"
          />
          <StatCard
            icon={<TrendingUp className="h-5 w-5 text-primary" />}
            value="35%"
            label="Motoristas no prejuizo"
          />
          <StatCard
            icon={<Wrench className="h-5 w-5 text-primary" />}
            value="R$ 800"
            label="Gasto oculto mensal"
          />
        </div>
      </div>
    </section>
  );
}
