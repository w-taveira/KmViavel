import CalculatorSection from "@/components/calculatorSection";

export const metadata = {
  title: "Analise de Viabilidade do Veiculo | KmViavel",
  description:
    "Preencha os dados do seu veiculo e operacao para obter uma analise completa de custos, receitas e viabilidade.",
};

export default function CalculatePage() {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-20 pt-28">
      <div className="mb-10 flex flex-col gap-3 text-center">
        <h1 className="text-balance font-mono text-4xl font-bold tracking-tight text-foreground">
          Analise de Viabilidade do Veiculo
        </h1>
        <p className="mx-auto max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
          Preencha os dados do seu veiculo e operacao para obter uma analise
          completa de custos, receitas e viabilidade.
        </p>
      </div>

      <CalculatorSection />
    </section>
  );
}
