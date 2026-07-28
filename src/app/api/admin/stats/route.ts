import { db } from "@/db";
import { watches, orders, messages } from "@/db/schema";
import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [watchCount] = await db.select({ count: sql<number>`count(*)` }).from(watches);
    const [orderCount] = await db.select({ count: sql<number>`count(*)` }).from(orders);
    const [messageCount] = await db.select({ count: sql<number>`count(*)` }).from(messages);
    const [revenue] = await db.select({ total: sql<string>`coalesce(sum(total_amount::numeric), 0)` }).from(orders);

    return NextResponse.json({
      watches: Number(watchCount.count),
      orders: Number(orderCount.count),
      messages: Number(messageCount.count),
      revenue: Number(revenue.total),
    });
  } catch {
    return NextResponse.json({ watches: 0, orders: 0, messages: 0, revenue: 0 });
  }
}
