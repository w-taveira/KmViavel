"use client";

import { useState } from "react";
import CalculatorForm from "./calculatorForm";
import { api } from "@/lib/api";
import { FormValue } from "@/app/types/calculator";
import ResultSection from "./resultSection";
import { apiResponse } from "@/app/types/apiResponse";

export default function CalculatorSection() {
  const [result, setResult] = useState<apiResponse | null>(null);
  async function calculatorSubmit(formValue: FormValue) {
    console.log(formValue);
    const response = await api("/basic/calculate", {
      method: "POST",
      body: JSON.stringify(formValue),
    });
    const data = await response.json();

    setResult(data);

    console.log(result);
  }

  return (
    <section className="flex flex-col gap-12">
      <CalculatorForm onSubmitData={calculatorSubmit} />
      {result && <ResultSection result={result} />}
    </section>
  );
}
