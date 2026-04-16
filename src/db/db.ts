import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import * as branchSchema from "./schema/branch.schema";
import * as menuSchema from "./schema/menu.schema";
import * as orderSchema from "./schema/order.schema";
import * as stockSchema from "./schema/stock.schema";
import * as userSchema from "./schema/user.schema";
import * as hrSchema from "./schema/hr.schema";

const sql = neon(process.env.DATABASE_URL!);

export const db = drizzle(sql, {
  schema: {
    ...branchSchema,
    ...menuSchema,
    ...orderSchema,
    ...stockSchema,
    ...userSchema,
    ...hrSchema,
  },
});
