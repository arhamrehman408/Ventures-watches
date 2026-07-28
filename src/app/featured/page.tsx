import { db } from "@/db";
import { watches } from "@/db/schema";
import { desc, eq, or } from "drizzle-orm";
import CollectionClient from "../collection/CollectionClient";

export const dynamic = "force-dynamic";

export default async function FeaturedPage() {
  let featured: Array<{
    id: number;
    name: string;
    brand: string;
    price: string;
    discountPrice: string | null;
    thumbnail: string | null;
    movement: string | null;
    caseMaterial: string | null;
    slug: string;
    isFeatured: boolean | null;
    isNewArrival: boolean | null;
    isTrending: boolean | null;
    isBestSeller: boolean | null;
    availability: string | null;
    category: string | null;
  }> = [];

  try {
    featured = await db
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
        isTrending: watches.isTrending,
        isBestSeller: watches.isBestSeller,
        availability: watches.availability,
        category: watches.category,
      })
      .from(watches)
      .where(or(eq(watches.isFeatured, true), eq(watches.isTrending, true), eq(watches.isBestSeller, true)))
      .orderBy(desc(watches.createdAt));
  } catch {
    // table may not exist
  }

  return <CollectionClient watches={featured} />;
}
