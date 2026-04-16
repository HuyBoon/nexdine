import { pgTable, uuid, varchar, decimal, boolean, timestamp, integer } from "drizzle-orm/pg-core";
import { branches } from "./branch.schema";

// --- MENU CATEGORY (e.g., Main, Starters, Drinks) ---
export const menuCategories = pgTable("menu_categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  branchId: uuid("branch_id")
    .notNull()
    .references(() => branches.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// --- MENU ITEM ---
export const menuItems = pgTable("menu_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  branchId: uuid("branch_id")
    .notNull()
    .references(() => branches.id, { onDelete: "cascade" }),
  categoryId: uuid("category_id")
    .references(() => menuCategories.id, { onDelete: "set null" }),
  name: varchar("name", { length: 255 }).notNull(),
  description: varchar("description", { length: 500 }),
  basePrice: decimal("base_price", { precision: 10, scale: 2 }).notNull(),
  isAvailable: boolean("is_available").default(true).notNull(),
  imageUrl: varchar("image_url", { length: 500 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// --- MENU MODIFIERS (e.g., Size, Toppings) ---
export const menuModifiers = pgTable("menu_modifiers", {
  id: uuid("id").primaryKey().defaultRandom(),
  menuItemId: uuid("menu_item_id")
    .notNull()
    .references(() => menuItems.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  extraPrice: decimal("extra_price", { precision: 10, scale: 2 }).notNull().default("0"),
  isRequired: boolean("is_required").default(false).notNull(),
});
