import { z } from "zod";
import { pgTable, serial, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";

// Drizzle table for teacher calculations
export const teacherCalculations = pgTable("teacher_calculations", {
  id: serial("id").primaryKey(),
  teacherName: varchar("teacher_name").notNull(),
  totalClasses: integer("total_classes").notNull(),
  firstYearClasses: integer("first_year_classes").notNull(),
  fifthYearClasses: integer("fifth_year_classes").notNull(),
  daStudents: integer("da_students").notNull(),
  totalHours: integer("total_hours").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Insert schema for creating new calculations
export const insertTeacherCalculationSchema = createInsertSchema(teacherCalculations).omit({
  id: true,
  createdAt: true,
});

// Types
export type TeacherCalculationDB = typeof teacherCalculations.$inferSelect;
export type InsertTeacherCalculation = z.infer<typeof insertTeacherCalculationSchema>;

// Zod schema for form validation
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
