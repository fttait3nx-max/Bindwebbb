
import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const bindInfoSchema = z.object({
  status: z.string(),
  status_code: z.number().optional(),
  data: z.object({
    current_email: z.string(),
    pending_email: z.string(),
    countdown_seconds: z.number(),
    countdown_human: z.string(),
    raw_response: z.record(z.any()).optional()
  }).optional(),
  summary: z.string().optional(),
  error: z.string().optional(),
  response_text: z.string().optional()
});

export const platformInfoSchema = z.object({
  status: z.string(),
  data: z.object({
    bounded_accounts: z.array(z.any()),
    available_platforms: z.array(z.number()),
    platforms_map: z.record(z.string())
  }).optional(),
  error: z.string().optional()
});

export const garenaResponseSchema = z.object({
  status: z.string(),
  message: z.string().optional(),
  error: z.string().optional(),
  data: z.record(z.any()).optional(),
  result: z.number().optional(),
  identity_token: z.string().optional(),
});

export const bruteForceStatusSchema = z.object({
  isRunning: z.boolean(),
  currentCode: z.string().optional(),
  attempts: z.number(),
  found: z.boolean(),
  foundCode: z.string().optional(),
  lastError: z.string().optional(),
  isRateLimited: z.boolean(),
  nextAttemptTime: z.number().optional()
});

export type BruteForceStatus = z.infer<typeof bruteForceStatusSchema>;

export type BindInfoResponse = z.infer<typeof bindInfoSchema>;
export type GarenaResponse = z.infer<typeof garenaResponseSchema>;
