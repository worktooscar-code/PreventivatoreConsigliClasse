import CalculatorForm from "../CalculatorForm";
import type { TeacherCalculation } from "@shared/schema";

export default function CalculatorFormExample() {
  const handleCalculate = (data: TeacherCalculation) => {
    console.log("Calculate triggered with data:", data);
  };

  return <CalculatorForm onCalculate={handleCalculate} />;
}
