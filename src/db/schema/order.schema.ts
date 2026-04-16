import { pgTable, uuid, varchar, timestamp, decimal, integer, jsonb } from "drizzle-orm/pg-core";
import { branches } from "./branch.schema";
import { menuItems } from "./menu.schema";

// --- ORDER (M2/M3) ---
export const orders = pgTable("orders", {
  id: uuid("id").primaryKey().defaultRandom(),
  branchId: uuid("branch_id")
    .notNull()
    .references(() => branches.id, { onDelete: "cascade" }),
  tableNumber: varchar("table_number", { length: 50 }),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 50 }).notNull().default("PENDING"), // PENDING, IN_KITCHEN, READY, COMPLETED, CANCELLED
  paymentMethod: varchar("payment_method", { length: 50 }), // CASH, VIETQR, MOMO
  paymentStatus: varchar("payment_status", { length: 50 }).default("UNPAID"), // UNPAID, FAILD, PAID
  // Optimistic Locking for KDS concurrency:
  version: integer("version").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// --- ORDER ITEMS ---
export const orderItems = pgTable("order_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  menuItemId: uuid("menu_item_id")
    .notNull()
    .references(() => menuItems.id, { onDelete: "restrict" }),
  quantity: integer("quantity").notNull(),
  priceAtTime: decimal("price_at_time", { precision: 10, scale: 2 }).notNull(),
  note: varchar("note", { length: 500 }),
  modifiers: jsonb("modifiers"), // To store selected modifiers snapshot
});
