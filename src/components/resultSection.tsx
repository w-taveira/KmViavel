import { Separator } from "./ui/separator";
import { Card, CardContent } from "./ui/card";
import SectionCardHeader from "./sectionCardHeader";
import {
  AlertTriangle,
  ArrowDown,
  BarChart3,
  DollarSign,
  Gauge,
  Receipt,
  Target,
  TrendingUp,
} from "lucide-react";
import MetricItem from "./ui/metricItem";
import { formatCurrency } from "@/lib/formatCurrency";
import MetaCard from "./ui/metaCard";
import Details from "./ui/details";
import InfoNote from "./ui/infoNote";
import { apiResponse } from "@/app/types/apiResponse";

interface ResultSectionProps {
    result: apiResponse
}

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4">
      <Separator className="flex-1" />
      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
        {title}
      </span>
      <Separator className="flex-1" />
    </div>
  );
}

export default function ResultSection({ result }: ResultSectionProps) {
  return (
    <section
      className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
      aria-label="Resultados da analise"
    >
      <SectionDivider title="Resultados" />

      <div className="flex flex-col gap-6">
        <Card className="overflow-hidden">
          <div className="h-1.5 w-full bg-primary" />
          <SectionCardHeader
            icon={<TrendingUp className="h-5 w-5" />}
            title="Visao Geral da Viabilidade"
            description="Resumo da analise financeira"
          />
          <CardContent className="flex flex-col gap-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <MetricItem
                icon={Target}
                label="Preco minimo por Km"
                value={formatCurrency(result.requiredPrice.requiredPricePerKm)}
                highlight
                large
              />
              <MetricItem
                icon={Gauge}
                label="Custo por Km"
                value={formatCurrency(result.operationalCosts.costPerKm)}
                large
              />
              <MetricItem
                icon={DollarSign}
                label="Custo total mensal"
                value={formatCurrency(result.operationalCosts.totalMonthlyCost)}
                large
              />
              <MetricItem
                icon={TrendingUp}
                label="Lucro liquido estimado"
                value={formatCurrency(result.viability.netProfit)}
                highlight={result.viability.netProfit >= 0}
                negative={result.viability.netProfit < 0}
                large
              />
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <SectionCardHeader
            icon={<Target className="h-4 w-4" />}
            title="Comparacao com a Meta de Lucro"
            description="Analise entre o lucro estimado e sua meta mensal"
          />
          <CardContent className="flex flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <MetaCard
                title="Meta de lucro mensal"
                value={result.viability.netProfit}
              />
              <MetaCard
                title="Lucro liquido estimado"
                value={result.viability.netProfit}
              />
              <MetaCard title="Diferenca" value={result.viability.netProfit} />
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <SectionCardHeader
            icon={<BarChart3 className="h-4 w-4" />}
            title="Detalhamento de Custos Operacionais"
            description="Custos fixos e variaveis mensais"
          />
          <CardContent className="flex flex-col gap-5">
            <Details
              title="Custos Fixos"
              value={result.operationalCosts.fixedMonthlyCost}
              description="Despesas mensais independentes da quilometragem, como depreciacao, IPVA e seguro."
            />

            <Separator />

            <Details
              title="Custos Variaveis"
              value={result.operationalCosts.fixedMonthlyCost}
              description="Despesas proporcionais a quilometragem rodada, como combustivel, pneus e troca de oleo."
            />

            <Separator />

            <div className="grid gap-6 sm:grid-cols-2">
              <MetricItem
                icon={Gauge}
                label="Custo por Km"
                value={formatCurrency(result.operationalCosts.costPerKm)}
              />
              <MetricItem
                icon={DollarSign}
                label="Custo total mensal"
                value={formatCurrency(result.operationalCosts.totalMonthlyCost)}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <SectionCardHeader
            icon={<Receipt className="h-4 w-4" />}
            title="Receita e Impostos"
            description="Faturamento, tributacao e lucro"
          />
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-2">
              <MetricItem
                icon={DollarSign}
                label="Receita mensal"
                value={formatCurrency(result.viability.monthlyRevenue)}
              />
              <MetricItem
                icon={Receipt}
                label="Impostos estimados"
                value={formatCurrency(result.viability.taxes)}
              />
              <MetricItem
                icon={TrendingUp}
                label="Lucro bruto"
                value={formatCurrency(result.viability.grossProfit)}
              />
              <MetricItem
                icon={TrendingUp}
                label="Lucro liquido"
                value={formatCurrency(result.viability.netProfit)}
                highlight={result.viability.netProfit >= 0}
                negative={result.viability.netProfit < 0}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <SectionCardHeader
            icon={<ArrowDown className="h-4 w-4" />}
            title="Indicadores Financeiros"
            description="Ponto de equilibrio e metricas avancadas"
          />
          <CardContent className="flex flex-col gap-5">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-3">
                <MetricItem
                  icon={Target}
                  label="Break-even Km (mensal)"
                  value={`${result.viability.breakEvenKm.toLocaleString(
                    "pt-br",
                    { maximumFractionDigits: 0 },
                  )} km`}
                />
                <p className="ml-14 text-xs leading-relaxed text-muted-foreground">
                  {`Voce precisa rodar pelo menos ${result.viability.breakEvenKm.toLocaleString(
                    "pt-BR",
                    { maximumFractionDigits: 0 },
                  )} km por mes para nao ter prejuizo.`}
                </p>
              </div>

              <MetricItem
                className="items-start"
                icon={Gauge}
                label="Preco break-even por Km"
                value={formatCurrency(result.requiredPrice.breakEvenPricePerKm)}
                highlight
              />
            </div>

            <InfoNote>
              Mesmo que o veiculo nao rode, custos fixos como seguro, IPVA e
              depreciacao continuam existindo. O break-even representa a
              quilometragem minima para que a receita cubra todos os custos.
            </InfoNote>
          </CardContent>
        </Card>
        <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-secondary/30 px-5 py-4">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/70" />
          <p className="text-xs leading-relaxed text-muted-foreground/80">
            Esta analise e uma simulacao baseada nos dados informados e utiliza
            premissas simplificadas. Os valores apresentados sao estimativas e
            nao substituem orientacao contabil ou financeira profissional.
          </p>
        </div>
      </div>
    </section>
  );
}
