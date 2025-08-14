import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, date, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const specialists = pgTable("specialists", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  department: text("department").notNull(),
  position: text("position").notNull(),
  hireDate: date("hire_date").notNull(),
  isActive: boolean("is_active").default(true),
});

export const monthlyMetrics = pgTable("monthly_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  specialistId: varchar("specialist_id").references(() => specialists.id).notNull(),
  year: integer("year").notNull(),
  month: integer("month").notNull(),
  revenue: decimal("revenue", { precision: 12, scale: 2 }).notNull(),
  newCases: integer("new_cases").notNull().default(0),
  scheduledConsultations: integer("scheduled_consultations").notNull().default(0),
  completedConsultations: integer("completed_consultations").notNull().default(0),
  attendanceRate: decimal("attendance_rate", { precision: 5, scale: 2 }).notNull().default('0'),
  prospectQualityRate: decimal("prospect_quality_rate", { precision: 5, scale: 2 }).notNull().default('0'),
  clientSatisfactionScore: decimal("client_satisfaction_score", { precision: 3, scale: 1 }).default('0'),
});

export const cases = pgTable("cases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  specialistId: varchar("specialist_id").references(() => specialists.id).notNull(),
  clientName: text("client_name").notNull(),
  caseType: text("case_type").notNull(),
  status: text("status").notNull(),
  prospectQuality: text("prospect_quality").notNull(), // 'Excelente', 'Bueno', 'Regular'
  createdDate: date("created_date").notNull(),
  estimatedValue: decimal("estimated_value", { precision: 10, scale: 2 }),
  actualValue: decimal("actual_value", { precision: 10, scale: 2 }),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertSpecialistSchema = createInsertSchema(specialists).omit({
  id: true,
});

export const insertMonthlyMetricsSchema = createInsertSchema(monthlyMetrics).omit({
  id: true,
});

export const insertCaseSchema = createInsertSchema(cases).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Specialist = typeof specialists.$inferSelect;
export type InsertSpecialist = z.infer<typeof insertSpecialistSchema>;
export type MonthlyMetrics = typeof monthlyMetrics.$inferSelect;
export type InsertMonthlyMetrics = z.infer<typeof insertMonthlyMetricsSchema>;
export type Case = typeof cases.$inferSelect;
export type InsertCase = z.infer<typeof insertCaseSchema>;
