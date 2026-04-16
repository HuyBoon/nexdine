import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";
import { branches } from "./branch.schema";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  branchId: uuid("branch_id").references(() => branches.id, { onDelete: "set null" }), // Staff can belong to a branch, SuperAdmins might not
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  role: varchar("role", { length: 50 }).notNull().default("STAFF"), // ADMIN, MANAGER, CASHIER, CHEF, STAFF
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
