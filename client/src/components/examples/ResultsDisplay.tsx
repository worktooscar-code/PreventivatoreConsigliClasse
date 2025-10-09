import ResultsDisplay from "../ResultsDisplay";
import type { CalculationResult } from "@shared/schema";

export default function ResultsDisplayExample() {
  const mockResult: CalculationResult = {
    teacherName: "Prof. Mario Rossi",
    totalClasses: 6,
    firstYearClasses: 2,
    fifthYearClasses: 1,
    daStudents: 3,
    totalHours: 33,
    breakdown: {
      baseHours: 30,
      firstYearHours: 2,
      fifthYearHours: 1,
    },
  };

  const handlePrint = () => {
    console.log("Print triggered");
  };

  const handleReset = () => {
    console.log("Reset triggered");
  };

  return (
    <ResultsDisplay
      result={mockResult}
      onPrint={handlePrint}
      onReset={handleReset}
    />
  );
}
