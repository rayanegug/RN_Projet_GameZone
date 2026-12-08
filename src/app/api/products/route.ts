import { db } from "@/db";
import { products } from "@/db/schema";
import { sql, ilike, eq, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const promo = searchParams.get("promo");
    const popular = searchParams.get("popular");

    let query = db.select().from(products);

    const conditions = [];
    if (category) {
      conditions.push(eq(products.category, category));
    }
    if (search) {
      conditions.push(ilike(products.name, `%${search}%`));
    }
    if (promo === "true") {
      conditions.push(eq(products.isPromo, true));
    }

    let result;
    if (conditions.length > 0) {
      result = await query.where(
        conditions.length === 1
          ? conditions[0]
          : sql`${conditions.reduce((acc, cond, i) => (i === 0 ? cond : sql`${acc} AND ${cond}`))}`
      );
    } else if (popular === "true") {
      result = await db
        .select()
        .from(products)
        .orderBy(desc(products.reviewCount))
        .limit(10);
    } else {
      result = await db.select().from(products);
    }

    return Response.json(result);
  } catch (error) {
    console.error("Error fetching products:", error);
    return Response.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
