"use client";

import { BarChart3, Calculator, Car, Fuel, Wrench } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import FormField from "./ui/formField";
import Label from "./ui/label";
import SectionCardHeader from "./sectionCardHeader";
import { Button } from "./ui/button";
import { FormValue } from "@/app/types/calculator";

interface CalculatorFormProps {
  onSubmitData: (data: FormValue) => void | Promise<void>;
}

export default function CalculatorForm({ onSubmitData }: CalculatorFormProps) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const data = {
      kmPerMonth: String(formData.get("kmPerMonth") ?? ""),
      profitTarget: String(formData.get("profitTarget") ?? ""),
      taxType: String(formData.get("taxType") ?? ""),
      fuelConsumptionPerLiter: String(
        formData.get("fuelConsumptionPerLiter") ?? "",
      ),
      fuelPricePerLiter: String(formData.get("fuelPricePerLiter") ?? ""),
      tireDurabilityKm: String(formData.get("tireDurabilityKm") ?? ""),
      tireCost: String(formData.get("tireCost") ?? ""),
      oilChangeIntervalKm: String(formData.get("oilChangeIntervalKm") ?? ""),
      oilChangeCost: String(formData.get("oilChangeCost") ?? ""),
      vehicleValue: String(formData.get("vehicleValue") ?? ""),
      annualDepreciationRate: String(
        formData.get("annualDepreciationRate") ?? "",
      ),
      fipeValue: String(formData.get("fipeValue") ?? ""),
      ipvaRate: String(formData.get("ipvaRate") ?? ""),
      insuranceAnnualCost: String(formData.get("insuranceAnnualCost") ?? ""),
    };

    console.log(data);

    onSubmitData(data);
  }

  return (
    <div className="flex flex-col gap-12">
      <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
        <Card>
          <SectionCardHeader
            icon={<BarChart3 className="h-4 w-4" />}
            title="Operacionais"
            description="Quilometragem, meta de lucro e tipo de tributacao"
          />
          <CardContent>
            <div className="grid gap-5 grid-cols-3">
              <FormField
                label="Km rodados por mes"
                id="kmPerMonth"
                name="kmPerMonth"
                placeholder="4000"
                suffix="km"
                hint="Media mensal de quilometragem"
              />
              <FormField
                label="Meta de lucro mensal"
                id="profitTarget"
                name="profitTarget"
                placeholder="3000"
                suffix="R$"
                hint="Quanto deseja ganhar por mes"
              />
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="taxType" className="text-foreground/80 text-sm">
                  Tipo de tributaca
                </Label>
                <select
                  name="taxType"
                  id="taxType"
                  defaultValue="pf"
                  className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                >
                  <option value="pf">Pessoa Física (PF)</option>
                  <option value="pj">Pessoa Jurídica (PJ)</option>
                </select>
                <span className="text-xs text-muted-foreground">
                  Regime fiscal para cálculo de impostos
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <SectionCardHeader
            icon={<Fuel className="h-4 w-4" />}
            title="Combustivel"
            description="Consumo medio e preco do combustivel"
          />
          <CardContent>
            <div className="grid gap-5 grid-cols-2">
              <FormField
                label="Consumo (km/litro)"
                id="fuelConsumptionPerLiter"
                name="fuelConsumptionPerLiter"
                placeholder="10"
                suffix="km/l"
                hint="Quantos km o veiculo faz por litro"
              />
              <FormField
                label="Preco do litro"
                id="fuelPricePerLiter"
                name="fuelPricePerLiter"
                placeholder="5.89"
                suffix="R$/l"
                hint="Preco medio do combustivel"
              />
            </div>
          </CardContent>
        </Card>
        <Card>
          <SectionCardHeader
            icon={<Wrench className="h-4 w-4" />}
            title="Manutencao"
            description="Custos com pneus e troca de oleo"
          />
          <CardContent>
            <div className="grid gap-5 grid-cols-2">
              <FormField
                label="Durabilidade dos pneus"
                id="tireDurabilityKm"
                name="tireDurabilityKm"
                placeholder="40000"
                suffix="km"
                hint="Km ate a troca dos pneus"
              />
              <FormField
                label="Custo do jogo de pneus"
                id="tireCost"
                name="tireCost"
                placeholder="1200"
                suffix="R$"
                hint="Valor do jogo completo"
              />
              <FormField
                label="Intervalo troca de oleo"
                id="oilChangeIntervalKm"
                name="oilChangeIntervalKm"
                placeholder="10000"
                suffix="km"
                hint="Km entre trocas de oleo"
              />
              <FormField
                label="Custo da troca de oleo"
                id="oilChangeCost"
                name="oilChangeCost"
                placeholder="250"
                suffix="R$"
                hint="Valor da troca com filtro"
              />
            </div>
          </CardContent>
        </Card>
        <Card>
          <SectionCardHeader
            icon={<Car className="h-4 w-4" />}
            title="Veiculo e Custos Fixos"
            description="Depreciacao, IPVA, valor FIPE e seguro"
          />
          <CardContent>
            <div className="grid gap-5 grid-cols-2">
              <FormField
                label="Valor do veiculo"
                id="vehicleValue"
                name="vehicleValue"
                placeholder="60000"
                suffix="R$"
                hint="Valor pago pelo veiculo"
              />
              <FormField
                label="Depreciacao anual"
                id="annualDepreciationRate"
                name="annualDepreciationRate"
                placeholder="10"
                suffix="%"
                hint="Percentual de depreciacao por ano"
              />
              <FormField
                label="Valor FIPE"
                id="fipeValue"
                name="fipeValue"
                placeholder="55000"
                suffix="R$"
                hint="Valor na tabela FIPE"
              />
              <FormField
                label="Aliquota IPVA"
                id="ipvaRate"
                name="ipvaRate"
                placeholder="4"
                suffix="%"
                hint="Percentual do IPVA no seu estado"
              />
              <FormField
                label="Seguro anual"
                id="insuranceAnnualCost"
                name="insuranceAnnualCost"
                placeholder="2500"
                suffix="R$"
                hint="Custo anual do seguro"
              />
            </div>
          </CardContent>
        </Card>
        <Button
          type="submit"
          size="lg"
          className="w-full h-14 text-base font-semibold gap-2"
        >
          <Calculator className="h-5 w-5" />
          Calcular Viabilidade
        </Button>
      </form>
    </div>
  );
}
