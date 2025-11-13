import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type MarketingChannel = {
  id: string;
  name: string;
  platform: 'facebook' | 'instagram' | 'google' | 'tiktok';
  connected: boolean;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
};

export type CustomerSegment = {
  id: string;
  name: string;
  size: number;
  value: 'high' | 'medium' | 'low';
  revenue: number;
  engagement: number;
};

export type Insight = {
  id: string;
  type: 'opportunity' | 'warning' | 'success';
  title: string;
  message: string;
  action?: string;
};
