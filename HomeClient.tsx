"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedSection from "@/components/FeaturedSection";
import BrandStory from "@/components/BrandStory";
import FeaturesSection from "@/components/FeaturesSection";
import CollectionShowcase from "@/components/CollectionShowcase";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

interface Watch {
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
  availability: string | null;
}

export default function HomeClient({ watches }: { watches: Watch[] }) {
  useEffect(() => {
    // Seed data on first load
    fetch("/api/seed", { method: "POST" }).catch(() => {});
  }, []);

  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <FeaturedSection watches={watches} />
      <BrandStory />
      <CollectionShowcase />
      <FeaturesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
