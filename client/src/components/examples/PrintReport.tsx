import PrintReport from "../PrintReport";
import type { CalculationResult } from "@shared/schema";

export default function PrintReportExample() {
  const mockResult: CalculationResult = {
    teacherName: "Prof. Maria Bianchi",
    totalClasses: 5,
    firstYearClasses: 1,
    fifthYearClasses: 2,
    totalHours: 30,
    breakdown: {
      baseHours: 25,
      firstYearHours: 3,
      fifthYearHours: 2,
    },
  };

  return <PrintReport result={mockResult} />;
}
