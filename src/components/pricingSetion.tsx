import PlanCard, { Plan } from "./ui/planCard";

const freePlan: Plan = {
  name: "Gratis",
  price: "R$ 0",
  period: "para sempre",
  description: "Tudo que voce precisa para comecar a entender seus custos.",
  features: [
    { text: "Calculo de custo por km", included: true },
    { text: "Combustivel + manutencao basica", included: true },
    { text: "Resultado instantaneo", included: true },
    { text: "Relatorios mensais", included: false },
    { text: "Historico de calculos", included: false },
    { text: "Comparativo entre veiculos", included: false },
  ],
  cta: "Calcular gratis",
  href: "/basic/calculate",
  highlighted: false,
};

const premiumPlan: Plan = {
  name: "Premium",
  price: "R$ 14,90",
  period: "/mes",
  description: "Controle total dos seus custos e maximize seu lucro.",
  features: [
    { text: "Tudo do plano Gratis", included: true },
    { text: "Relatorios mensais detalhados", included: true },
    { text: "Historico ilimitado de calculos", included: true },
    { text: "Comparativo entre veiculos", included: true },
    { text: "Alertas de manutencao", included: true },
    { text: "Suporte prioritario", included: true },
  ],
  cta: "Comecar Premium",
  href: "",
  highlighted: true,
};

export default function PricingSection() {
  return (
    <section id="planos" className="relative px-6 py-32">
      <div className="pointer-events-none absolute right-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-primary/5 blur-[100px]" />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Planos
          </span>
          <h2 className="font-mono text-4xl font-bold tracking-tight text-foreground text-balance">
            Comece gratis. Evolua quando quiser.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            A calculadora basica e 100% gratuita. O Premium desbloqueia
            ferramentas avancadas para quem quer levar a serio.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6">
          <PlanCard plan={freePlan} />
          <PlanCard plan={premiumPlan} />
        </div>
      </div>
    </section>
  );
}
