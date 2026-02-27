import { AlertTriangle, Calculator, DollarSign, Eye } from "lucide-react";

interface Problem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const problems: Problem[] = [
  {
    icon: <AlertTriangle className="h-6 w-6 text-primary" />,
    title: "Custos invisiveis",
    description:
      "Depreciacao do veiculo, troca de pneus, oleo, filtros — gastos que voce nao ve no dia a dia mas que corroem seu lucro.",
  },
  {
    icon: <Eye className="h-6 w-6 text-primary" />,
    title: "Ilusao de ganho",
    description:
      "Voce olha o faturamento bruto e acha que esta ganhando bem. Mas quanto sobra de verdade depois de todos os custos?",
  },
  {
    icon: <Calculator className="h-6 w-6 text-primary" />,
    title: "Conta errada",
    description:
      "Sem considerar todos os custos por km, voce aceita corridas que na verdade dao prejuizo. Cada km conta.",
  },
  {
    icon: <DollarSign className="h-6 w-6 text-primary" />,
    title: "Lucro real desconhecido",
    description:
      "Saber seu custo por km e a diferenca entre trabalhar com lucro e trabalhar no vermelho sem perceber.",
  },
];

export default function ProblemSection() {
  return (
    <section id="problema" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <span className="mb-3 inline-block font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            O Problema
          </span>
          <h2 className="font-mono text-3xl font-bold tracking-tight text-foreground">
            Voce sabe quanto custa rodar{" "}
            <span className="text-primary">1 km</span>?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            A maioria dos motoristas de aplicativo foca apenas no combustivel.
            Mas o custo real por quilometro vai muito alem disso.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {problems.map((problem) => {
            return (
              <div
                key={problem.title}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:bg-secondary/50"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                  {problem.icon}
                </div>
                <h3 className="mb-2 font-mono text-lg font-semibold text-foreground">
                  {problem.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
