import { db } from "@/db/db";
import { orders } from "@/db/schema/order.schema";
import { sql, sum, eq } from "drizzle-orm";

export async function getDailyRevenue(branchId: string) {
  // Using SQL aggregation to get today's revenue efficiently
  const result = await db.select({
    totalRevenue: sum(orders.totalAmount),
  })
  .from(orders)
  .where(
    sql`${orders.branchId} = ${branchId} AND ${orders.status} = 'COMPLETED' AND DATE(${orders.createdAt}) = CURRENT_DATE`
  );

  return result[0]?.totalRevenue || 0;
}

export async function getMonthlyRevenueTrend(branchId: string) {
  // Grouping by date for chart rendering
  const result = await db.select({
    day: sql<string>`DATE(${orders.createdAt})`,
    revenue: sum(orders.totalAmount)
  })
  .from(orders)
  .where(
    sql`${orders.branchId} = ${branchId} AND ${orders.status} = 'COMPLETED' AND ${orders.createdAt} >= CURRENT_DATE - INTERVAL '30 days'`
  )
  .groupBy(sql`DATE(${orders.createdAt})`)
  .orderBy(sql`DATE(${orders.createdAt})`);

  return result;
}
