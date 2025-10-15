// Reference: javascript_database integration
import { teacherCalculations, type TeacherCalculationDB, type InsertTeacherCalculation } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  createCalculation(calculation: InsertTeacherCalculation): Promise<TeacherCalculationDB>;
  getCalculations(): Promise<TeacherCalculationDB[]>;
  getCalculationById(id: number): Promise<TeacherCalculationDB | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createCalculation(calculation: InsertTeacherCalculation): Promise<TeacherCalculationDB> {
    const [newCalculation] = await db
      .insert(teacherCalculations)
      .values(calculation)
      .returning();
    return newCalculation;
  }

  async getCalculations(): Promise<TeacherCalculationDB[]> {
    return await db
      .select()
      .from(teacherCalculations)
      .orderBy(desc(teacherCalculations.createdAt));
  }

  async getCalculationById(id: number): Promise<TeacherCalculationDB | undefined> {
    const [calculation] = await db
      .select()
      .from(teacherCalculations)
      .where(eq(teacherCalculations.id, id));
    return calculation || undefined;
  }
}

export const storage = new DatabaseStorage();
