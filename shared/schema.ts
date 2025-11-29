import { z } from "zod";

export const dropSchema = z.object({
  name: z.string(),
  chance: z.number(),
  rarity: z.enum(["common", "rare", "epic", "legendary"]),
});

export const caseSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  rarity: z.enum(["common", "rare", "epic", "legendary"]),
  image: z.string(),
  tag: z.string(),
  drops: z.array(dropSchema),
});

export const openResultSchema = z.object({
  drop: dropSchema,
  case: caseSchema,
});

export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  balance: z.number(),
  history: z.array(z.object({
    caseName: z.string(),
    dropName: z.string(),
    dropRarity: z.enum(["common", "rare", "epic", "legendary"]),
    timestamp: z.number(),
  })),
});

export type Drop = z.infer<typeof dropSchema>;
export type Case = z.infer<typeof caseSchema>;
export type OpenResult = z.infer<typeof openResultSchema>;
export type User = z.infer<typeof userSchema>;
export type HistoryEntry = User["history"][number];

export const insertUserSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
