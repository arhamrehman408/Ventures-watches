import { db } from "@/db";
import { watches } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import WatchDetailClient from "./WatchDetailClient";

export const dynamic = "force-dynamic";

export default async function WatchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let watch;
  try {
    const results = await db.select().from(watches).where(eq(watches.slug, slug));
    if (results.length === 0) return notFound();
    watch = results[0];
  } catch {
    return notFound();
  }

  // Get related watches
  let related: typeof watch[] = [];
  try {
    related = await db
      .select()
      .from(watches)
      .where(eq(watches.brand, watch.brand))
      .limit(4);
    related = related.filter((r) => r.id !== watch.id);
  } catch {
    // ignore
  }

  return <WatchDetailClient watch={watch} related={related} />;
}
