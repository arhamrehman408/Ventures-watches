import { db } from "@/db";
import { watches } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";

async function getFeaturedWatches() {
  try {
    const result = await db
      .select({
        id: watches.id,
        name: watches.name,
        brand: watches.brand,
        price: watches.price,
        discountPrice: watches.discountPrice,
        thumbnail: watches.thumbnail,
        movement: watches.movement,
        caseMaterial: watches.caseMaterial,
        slug: watches.slug,
        isFeatured: watches.isFeatured,
        isNewArrival: watches.isNewArrival,
        availability: watches.availability,
      })
      .from(watches)
      .where(eq(watches.isFeatured, true))
      .orderBy(desc(watches.createdAt))
      .limit(8);
    return result;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featured = await getFeaturedWatches();
  return <HomeClient watches={featured} />;
}
