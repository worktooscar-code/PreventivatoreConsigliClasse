import { z } from "zod";

export const teacherCalculationSchema = z.object({
  teacherName: z.string().min(1, "Il nome del docente è obbligatorio"),
  totalClasses: z.number().int().min(1, "Deve avere almeno 1 classe"),
  firstYearClasses: z.number().int().min(0, "Non può essere negativo"),
  fifthYearClasses: z.number().int().min(0, "Non può essere negativo"),
  daStudents: z.number().int().min(0, "Non può essere negativo"),
}).refine(
  (data) => data.firstYearClasses + data.fifthYearClasses <= data.totalClasses,
  {
    message: "La somma delle classi prime e quinte non può superare il totale delle classi",
    path: ["firstYearClasses"],
  }
);

export type TeacherCalculation = z.infer<typeof teacherCalculationSchema>;

export interface CalculationResult extends TeacherCalculation {
  totalHours: number;
  breakdown: {
    baseHours: number;
    firstYearHours: number;
    fifthYearHours: number;
  };
}
