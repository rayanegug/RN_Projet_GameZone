import { db } from "@/db";
import { products } from "@/db/schema";
import { productsData } from "@/lib/products-data";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    // Check if products already exist
    const existing = await db.execute(sql`SELECT count(*) as cnt FROM products`);
    const count = Number((existing.rows[0] as { cnt: string }).cnt);
    
    if (count > 0) {
      return Response.json({ message: `Database already has ${count} products` });
    }

    // Insert all products
    for (const product of productsData) {
      await db.insert(products).values({
        name: product.name,
        description: product.description,
        price: product.price,
        oldPrice: product.oldPrice || null,
        image: product.image,
        category: product.category,
        brand: product.brand,
        rating: product.rating,
        reviewCount: product.reviewCount,
        inStock: product.inStock,
        isPromo: product.isPromo,
      });
    }

    return Response.json({ message: `Seeded ${productsData.length} products` });
  } catch (error) {
    console.error("Seed error:", error);
    return Response.json({ error: "Failed to seed database" }, { status: 500 });
  }
}
