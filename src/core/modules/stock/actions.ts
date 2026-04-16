"use server";

import { db } from "@/db/db";
import { orders, orderItems } from "@/db/schema/order.schema";
import { recipes, ingredients } from "@/db/schema/stock.schema";
import { eq, inArray, sql } from "drizzle-orm";

export async function processOrderPaymentAndDeductStock(orderId: string) {
  try {
    await db.transaction(async (tx) => {
      // 1. Mark order as PAID
      await tx.update(orders)
        .set({ paymentStatus: "PAID", status: "IN_KITCHEN" })
        .where(eq(orders.id, orderId));

      // 2. Fetch all items in this order
      const items = await tx.select().from(orderItems).where(eq(orderItems.orderId, orderId));
      if (!items.length) return;

      const menuItemIds = items.map(i => i.menuItemId);

      // 3. Fetch recipes mapped to these menu items (BOM mapping)
      const recipeMapping = await tx.select().from(recipes).where(inArray(recipes.menuItemId, menuItemIds));
      
      // 4. Calculate total ingredient deduction
      const deductionMap: Record<string, number> = {};
      for (const item of items) {
        // Find all recipe components for this item
        const components = recipeMapping.filter(r => r.menuItemId === item.menuItemId);
        for (const comp of components) {
          const totalRequired = Number(comp.quantityRequired) * item.quantity;
          deductionMap[comp.ingredientId] = (deductionMap[comp.ingredientId] || 0) + totalRequired;
        }
      }

      // 5. Atomically deduct stock using PostgreSQL arithmetic
      for (const [ingredientId, amountToDeduct] of Object.entries(deductionMap)) {
        await tx.update(ingredients)
          .set({
            currentStock: sql`${ingredients.currentStock} - ${amountToDeduct}`
          })
          .where(eq(ingredients.id, ingredientId));
      }
    });

    return { success: true };
  } catch (error: any) {
    console.error("Transaction failed:", error);
    return { success: false, error: error.message };
  }
}
