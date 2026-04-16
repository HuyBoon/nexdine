import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";

// --- BRANCH (Multi-tenant Root) ---
export const branches = pgTable("branches", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
