import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Printer, RotateCcw } from "lucide-react";
import type { CalculationResult } from "@shared/schema";

interface ResultsDisplayProps {
  result: CalculationResult;
  onPrint: () => void;
  onReset: () => void;
}

export default function ResultsDisplay({ result, onPrint, onReset }: ResultsDisplayProps) {
  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Risultato del Calcolo</CardTitle>
          <CardDescription>
            Dettaglio delle ore di impegno per i consigli di classe
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Docente:</span>
              <span className="font-semibold" data-testid="text-teacher-name">
                {result.teacherName}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Classi Totali:</span>
              <Badge variant="secondary" data-testid="text-total-classes">
                {result.totalClasses}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Classi Prime:</span>
              <Badge variant="secondary" data-testid="text-first-year-classes">
                {result.firstYearClasses}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Classi Quinte:</span>
              <Badge variant="secondary" data-testid="text-fifth-year-classes">
                {result.fifthYearClasses}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Studenti DSA:</span>
              <Badge variant="secondary" data-testid="text-da-students">
                {result.daStudents}
              </Badge>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Dettaglio Calcolo</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Ore base ({result.totalClasses} classi × 5)
                </span>
                <span className="font-medium" data-testid="text-base-hours">
                  {result.breakdown.baseHours} ore
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Ore classi prime ({result.firstYearClasses} × 1)
                </span>
                <span className="font-medium" data-testid="text-first-year-hours">
                  {result.breakdown.firstYearHours} ore
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Ore classi quinte ({result.fifthYearClasses} × 1)
                </span>
                <span className="font-medium" data-testid="text-fifth-year-hours">
                  {result.breakdown.fifthYearHours} ore
                </span>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <div className="bg-primary/5 rounded-lg p-6 text-center">
              <p className="text-sm font-medium text-muted-foreground mb-2">
                Totale Ore di Impegno
              </p>
              <p className="text-5xl font-bold text-primary" data-testid="text-total-hours">
                {result.totalHours}
              </p>
              <p className="text-sm text-muted-foreground mt-2">ore annuali</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button
          onClick={onPrint}
          className="flex-1 min-h-12"
          data-testid="button-print"
        >
          <Printer className="mr-2 h-5 w-5" />
          Stampa Prospetto
        </Button>
        <Button
          onClick={onReset}
          variant="outline"
          className="flex-1 min-h-12"
          data-testid="button-reset"
        >
          <RotateCcw className="mr-2 h-5 w-5" />
          Nuovo Calcolo
        </Button>
      </div>
    </div>
  );
}
