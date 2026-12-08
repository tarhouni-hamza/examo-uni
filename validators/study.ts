import { z } from "zod";
export const subjectSchema = z.object({
  name: z.string().trim().min(2).max(80),
  examDate: z.coerce.date().optional(),
  weight: z.number().min(0.25).max(5).default(1),
});
export const taskSchema = z.object({
  title: z.string().trim().min(2).max(160),
  scheduledFor: z.coerce.date(),
  durationMinutes: z.number().int().min(5).max(240),
  priority: z.number().int().min(1).max(3).default(2),
});
export const questionSchema = z.object({
  prompt: z.string().min(5).max(5000),
  type: z.enum([
    "MCQ",
    "TRUE_FALSE",
    "SHORT_ANSWER",
    "CASE",
    "PROBLEM",
    "LEGAL_CASE",
  ]),
  options: z
    .array(z.object({ text: z.string().min(1), isCorrect: z.boolean() }))
    .optional(),
  explanation: z.string().max(5000).optional(),
});
export const signupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  password: z.string().min(10).max(128),
});
