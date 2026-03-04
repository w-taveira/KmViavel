"use client";

import { useState } from "react";
import CalculatorForm from "./calculatorForm";
import { api } from "@/lib/api";
import { FormValue } from "@/app/types/calculator";



export default function CalculatorSection() {
  const [result, setResult] = useState(null);
  async function calculatorSubmit(formValue: FormValue) {
    console.log(formValue);
    const response = await api("/basic/calculate", {
      method: "POST",
      body: JSON.stringify(formValue),
    });
    const data = await response.json();

    setResult(data);
  }

  return (
    <section>
      <CalculatorForm onSubmitData={calculatorSubmit} />
    </section>
  );
}
