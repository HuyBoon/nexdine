import { pgTable, uuid, varchar, decimal } from "drizzle-orm/pg-core";
import { branches } from "./branch.schema";
import { menuItems } from "./menu.schema";

// --- INGREDIENT (M5) ---
export const ingredients = pgTable("ingredients", {
  id: uuid("id").primaryKey().defaultRandom(),
  branchId: uuid("branch_id")
    .notNull()
    .references(() => branches.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  unit: varchar("unit", { length: 50 }).notNull(), // e.g., 'kg', 'liters', 'grams'
  currentStock: decimal("current_stock", { precision: 10, scale: 3 })
    .notNull()
    .default("0"),
});

// --- RECIPE (Bridging MenuItem and Ingredient for auto-deduction) ---
export const recipes = pgTable("recipes", {
  id: uuid("id").primaryKey().defaultRandom(),
  menuItemId: uuid("menu_item_id")
    .notNull()
    .references(() => menuItems.id, { onDelete: "cascade" }),
  ingredientId: uuid("ingredient_id")
    .notNull()
    .references(() => ingredients.id, { onDelete: "cascade" }),
  quantityRequired: decimal("quantity_required", { precision: 10, scale: 3 }).notNull(),
});
