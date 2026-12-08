import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return Response.json({ error: "userId is required" }, { status: 400 });
    }

    const result = await db
      .select()
      .from(orders)
      .where(eq(orders.userId, parseInt(userId)))
      .orderBy(desc(orders.createdAt));

    return Response.json(result);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return Response.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, items, total, shippingAddress } = body;

    if (!userId || !items || !total) {
      return Response.json(
        { error: "userId, items, and total are required" },
        { status: 400 }
      );
    }

    const result = await db
      .insert(orders)
      .values({
        userId,
        items,
        total: total.toString(),
        status: "pending",
        shippingAddress: shippingAddress || null,
      })
      .returning();

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return Response.json({ error: "Failed to create order" }, { status: 500 });
  }
}
