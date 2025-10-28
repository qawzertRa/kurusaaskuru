import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const tokens = pgTable("tokens", {
  id: varchar("id").primaryKey(),
  symbol: text("symbol").notNull(),
  name: text("name").notNull(),
  logoUrl: text("logo_url"),
  price: real("price").notNull(),
  priceChange24h: real("price_change_24h").notNull(),
  volume24h: real("volume_24h").notNull(),
  marketCap: real("market_cap"),
  liquidity: real("liquidity").notNull(),
  age: text("age").notNull(),
  netVolume: real("net_volume").notNull(),
  trending: integer("trending").notNull().default(0),
});

export const swaps = pgTable("swaps", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fromTokenId: varchar("from_token_id").notNull(),
  toTokenId: varchar("to_token_id").notNull(),
  fromAmount: real("from_amount").notNull(),
  toAmount: real("to_amount").notNull(),
  timestamp: integer("timestamp").notNull(),
});

export const insertTokenSchema = createInsertSchema(tokens);
export const insertSwapSchema = createInsertSchema(swaps).omit({ id: true });

export type Token = typeof tokens.$inferSelect;
export type InsertToken = z.infer<typeof insertTokenSchema>;
export type Swap = typeof swaps.$inferSelect;
export type InsertSwap = z.infer<typeof insertSwapSchema>;

export type TimeInterval = "5m" | "1h" | "6h" | "24h";
export type TokenType = "trending" | "new";

export interface SwapQuote {
  fromToken: Token;
  toToken: Token;
  fromAmount: number;
  toAmount: number;
  rate: number;
  priceImpact: number;
}
