import type { CalculationResult } from "@shared/schema";
import schoolLogo from "@assets/stock_images/italian_school_educa_2e75ee66.jpg";

interface PrintReportProps {
  result: CalculationResult;
}

export default function PrintReport({ result }: PrintReportProps) {
  const currentDate = new Date().toLocaleDateString("it-IT", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="hidden print:block">
      <div className="max-w-4xl mx-auto p-8">
        <div className="flex items-center justify-between mb-8 border-b-2 border-gray-800 pb-6">
          <img 
            src={schoolLogo} 
            alt="ISIS G.D. Romagnosi Logo" 
            className="h-20 w-auto object-contain"
          />
          <div className="text-center flex-1">
            <h1 className="text-3xl font-bold mb-2">
              ISIS G.D. Romagnosi
            </h1>
            <h2 className="text-xl font-semibold">
              Prospetto Consigli di Classe
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Calcolo Ore di Impegno Annuale
            </p>
          </div>
          <div className="w-20"></div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4 border-b border-gray-300 pb-2">
            Dati Docente
          </h3>
          <table className="w-full">
            <tbody>
              <tr className="border-b">
                <td className="py-3 font-medium">Nome Docente:</td>
                <td className="py-3">{result.teacherName}</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 font-medium">Numero Classi Totali:</td>
                <td className="py-3">{result.totalClasses}</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 font-medium">Classi Prime:</td>
                <td className="py-3">{result.firstYearClasses}</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 font-medium">Classi Quinte:</td>
                <td className="py-3">{result.fifthYearClasses}</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 font-medium">Studenti DSA:</td>
                <td className="py-3">{result.daStudents}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4 border-b border-gray-300 pb-2">
            Dettaglio Calcolo Ore
          </h3>
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-800">
                <th className="py-3 px-4 text-left">Descrizione</th>
                <th className="py-3 px-4 text-right">Calcolo</th>
                <th className="py-3 px-4 text-right">Ore</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3 px-4">Ore base consigli di classe</td>
                <td className="py-3 px-4 text-right">
                  {result.totalClasses} × 5
                </td>
                <td className="py-3 px-4 text-right font-medium">
                  {result.breakdown.baseHours}
                </td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4">Ore aggiuntive classi prime</td>
                <td className="py-3 px-4 text-right">
                  {result.firstYearClasses} × 1
                </td>
                <td className="py-3 px-4 text-right font-medium">
                  {result.breakdown.firstYearHours}
                </td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4">Ore aggiuntive classi quinte</td>
                <td className="py-3 px-4 text-right">
                  {result.fifthYearClasses} × 1
                </td>
                <td className="py-3 px-4 text-right font-medium">
                  {result.breakdown.fifthYearHours}
                </td>
              </tr>
              <tr className="bg-gray-100 border-t-2 border-gray-800">
                <td className="py-4 px-4 font-bold text-lg" colSpan={2}>
                  TOTALE ORE ANNUALI
                </td>
                <td className="py-4 px-4 text-right font-bold text-2xl">
                  {result.totalHours}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-300">
          <p className="text-sm text-gray-600">
            Documento generato il {currentDate}
          </p>
          <div className="mt-8 grid grid-cols-2 gap-8">
            <div>
              <p className="text-sm mb-2">Il Docente</p>
              <div className="border-b border-gray-400 pt-8"></div>
            </div>
            <div>
              <p className="text-sm mb-2">Il Dirigente Scolastico</p>
              <div className="border-b border-gray-400 pt-8"></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body {
            background: white;
            color: black;
          }
          .print\\:block {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
}
