import { db } from "@/db";
import { watches } from "@/db/schema";
import { eq, desc, ilike, or, and, sql } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const filter = url.searchParams.get("filter");
    const search = url.searchParams.get("search");
    const brand = url.searchParams.get("brand");
    const category = url.searchParams.get("category");
    const limit = parseInt(url.searchParams.get("limit") || "50");

    const conditions = [];

    if (filter === "featured") conditions.push(eq(watches.isFeatured, true));
    if (filter === "trending") conditions.push(eq(watches.isTrending, true));
    if (filter === "new") conditions.push(eq(watches.isNewArrival, true));
    if (filter === "bestseller") conditions.push(eq(watches.isBestSeller, true));

    if (search) {
      conditions.push(
        or(
          ilike(watches.name, `%${search}%`),
          ilike(watches.brand, `%${search}%`),
          ilike(watches.description, `%${search}%`)
        )!
      );
    }

    if (brand) conditions.push(ilike(watches.brand, brand));
    if (category) conditions.push(ilike(watches.category, category));

    const query = conditions.length > 0
      ? db.select().from(watches).where(and(...conditions)).orderBy(desc(watches.createdAt)).limit(limit)
      : db.select().from(watches).orderBy(desc(watches.createdAt)).limit(limit);

    const results = await query;
    return NextResponse.json(results);
  } catch (error) {
    console.error("Error fetching watches:", error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const slug = body.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") + "-" + Date.now();

    const result = await db.insert(watches).values({
      ...body,
      slug,
      images: body.images || [],
      tags: body.tags || [],
    }).returning();

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating watch:", error);
    return NextResponse.json({ error: "Failed to create watch" }, { status: 500 });
  }
}
