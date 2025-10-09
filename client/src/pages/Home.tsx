import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import CalculatorForm from "@/components/CalculatorForm";
import ResultsDisplay from "@/components/ResultsDisplay";
import PrintReport from "@/components/PrintReport";
import ThemeToggle from "@/components/ThemeToggle";
import type { TeacherCalculation, CalculationResult } from "@shared/schema";
import schoolLogo from "@assets/stock_images/italian_school_educa_2e75ee66.jpg";

export default function Home() {
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculateHours = (data: TeacherCalculation): CalculationResult => {
    const baseHours = data.totalClasses * 5;
    const firstYearHours = data.firstYearClasses * 1;
    const fifthYearHours = data.fifthYearClasses * 1;
    const totalHours = baseHours + firstYearHours + fifthYearHours;

    return {
      ...data,
      totalHours,
      breakdown: {
        baseHours,
        firstYearHours,
        fifthYearHours,
      },
    };
  };

  const handleCalculate = (data: TeacherCalculation) => {
    const calculatedResult = calculateHours(data);
    setResult(calculatedResult);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="print:hidden">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img 
                src={schoolLogo} 
                alt="ISIS G.D. Romagnosi Logo" 
                className="h-16 w-auto object-contain"
              />
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  ProspettoMetro Consigli di Classe
                </h1>
                <p className="text-sm text-muted-foreground">
                  ISIS G.D. Romagnosi - Erba
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            {!result ? (
              <Card>
                <CardHeader>
                  <CardTitle>Calcolo Ore di Impegno</CardTitle>
                  <CardDescription>
                    Inserisci i dati del docente per calcolare le ore annuali di
                    impegno per i consigli di classe
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CalculatorForm onCalculate={handleCalculate} />
                </CardContent>
              </Card>
            ) : (
              <ResultsDisplay
                result={result}
                onPrint={handlePrint}
                onReset={handleReset}
              />
            )}
          </div>
        </main>

        <footer className="border-t mt-12">
          <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
            <p>
              Formula di calcolo: (Classi totali × 5) + (Classi prime × 1) +
              (Classi quinte × 1)
            </p>
          </div>
        </footer>
      </div>

      {result && <PrintReport result={result} />}
    </div>
  );
}
