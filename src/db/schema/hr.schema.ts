import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";
import { branches } from "./branch.schema";
import { users } from "./user.schema";

// --- SHIFT LOG ---
// Tracks when an employee arrives and leaves
export const shifts = pgTable("shifts", {
  id: uuid("id").primaryKey().defaultRandom(),
  branchId: uuid("branch_id")
    .notNull()
    .references(() => branches.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  clockInTime: timestamp("clock_in_time").notNull(),
  clockOutTime: timestamp("clock_out_time"), // null means currently working
  status: varchar("status", { length: 50 }).notNull().default("ON_DUTY"), // ON_DUTY, COMPLETED
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
