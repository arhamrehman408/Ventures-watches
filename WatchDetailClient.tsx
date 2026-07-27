"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowLeft, Heart, Share2, MessageCircle } from "lucide-react";
import { useState } from "react";

type WatchType = {
  id: number;
  name: string;
  brand: string;
  collection: string | null;
  slug: string;
  price: string;
  discountPrice: string | null;
  movement: string | null;
  powerReserve: string | null;
  crystal: string | null;
  caseMaterial: string | null;
  caseDiameter: string | null;
  caseThickness: string | null;
  dialColor: string | null;
  bezel: string | null;
  strapMaterial: string | null;
  strapColor: string | null;
  clasp: string | null;
  waterResistance: string | null;
  weight: string | null;
  warranty: string | null;
  description: string | null;
  highlights: string | null;
  thumbnail: string | null;
  images: string[] | null;
  availability: string | null;
  gender: string | null;
  sku: string | null;
  referenceNumber: string | null;
  category: string | null;
};

export default function WatchDetailClient({ watch, related }: { watch: WatchType; related: WatchType[] }) {
  const [activeTab, setActiveTab] = useState("description");
  const [activeImage, setActiveImage] = useState(0);
  const whatsappLink = `https://wa.me/923192265524?text=${encodeURIComponent(`Hi VW! I'm interested in ${watch.name} (${watch.sku || ""}) - Rs ${Number(watch.price).toLocaleString()}`)}`;

  const allImages = watch.images?.length ? watch.images : watch.thumbnail ? [watch.thumbnail] : [];

  const specs = [
    { label: "Movement", value: watch.movement },
    { label: "Power Reserve", value: watch.powerReserve },
    { label: "Crystal", value: watch.crystal },
    { label: "Case Material", value: watch.caseMaterial },
    { label: "Case Diameter", value: watch.caseDiameter },
    { label: "Case Thickness", value: watch.caseThickness },
    { label: "Dial Color", value: watch.dialColor },
    { label: "Bezel", value: watch.bezel },
    { label: "Strap Material", value: watch.strapMaterial },
    { label: "Strap Color", value: watch.strapColor },
    { label: "Clasp", value: watch.clasp },
    { label: "Water Resistance", value: watch.waterResistance },
    { label: "Weight", value: watch.weight },
    { label: "Warranty", value: watch.warranty },
    { label: "Gender", value: watch.gender },
    { label: "SKU", value: watch.sku },
  ].filter((s) => s.value);

  const tabs = [
    { key: "description", label: "Description" },
    { key: "specifications", label: "Specifications" },
    { key: "shipping", label: "Shipping" },
  ];

  return (
    <main className="overflow-x-hidden">
      <Navbar />

      <section className="pt-28 pb-20 bg-gradient-luxury min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Breadcrumb */}
          <AnimatedSection className="mb-8">
            <Link href="/collection" className="inline-flex items-center gap-2 text-[#DAA520] text-xs tracking-wider uppercase hover:text-[#B8860B] transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Collection
            </Link>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Gallery */}
            <AnimatedSection direction="left">
              <div className="sticky top-28">
                <div className="relative aspect-square overflow-hidden bg-white/60 backdrop-blur-sm golden-border mb-4">
                  {allImages[activeImage] ? (
                    <Image
                      src={allImages[activeImage]}
                      alt={watch.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#DAA520]/20">
                      <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="12" x2="12" y2="7" /><line x1="12" y1="12" x2="16" y2="12" /></svg>
                    </div>
                  )}
                </div>
                {allImages.length > 1 && (
                  <div className="flex gap-2">
                    {allImages.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        className={`relative w-20 h-20 overflow-hidden border transition-all duration-300 ${
                          i === activeImage ? "border-[#DAA520]" : "border-[#DAA520]/10 hover:border-[#DAA520]/30"
                        }`}
                      >
                        <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </AnimatedSection>

            {/* Details */}
            <AnimatedSection direction="right">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#DAA520] mb-2 font-medium">{watch.brand}</p>
                {watch.collection && (
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] mb-3">{watch.collection} Collection</p>
                )}
                <h1 className="text-3xl sm:text-4xl font-light text-[#1A1A1A] tracking-wide mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {watch.name}
                </h1>

                <div className="w-12 h-[1px] bg-[#DAA520]/40 mb-6" />

                {/* Price */}
                <div className="flex items-center gap-4 mb-6">
                  {watch.discountPrice ? (
                    <>
                      <span className="text-3xl font-light text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Rs {Number(watch.discountPrice).toLocaleString()}
                      </span>
                      <span className="text-lg text-[#6B6B6B] line-through">
                        Rs {Number(watch.price).toLocaleString()}
                      </span>
                      <span className="px-3 py-1 bg-[#B76E79]/10 text-[#B76E79] text-[10px] tracking-wider uppercase">
                        {Math.round((1 - Number(watch.discountPrice) / Number(watch.price)) * 100)}% Off
                      </span>
                    </>
                  ) : (
                    <span className="text-3xl font-light text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Rs {Number(watch.price).toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Availability */}
                <div className="flex items-center gap-2 mb-8">
                  <div className={`w-2 h-2 rounded-full ${watch.availability === "In Stock" ? "bg-green-500" : "bg-[#DAA520]"}`} />
                  <span className="text-xs tracking-wider text-[#6B6B6B]">{watch.availability || "In Stock"}</span>
                </div>

                {/* Quick Specs */}
                <div className="grid grid-cols-2 gap-4 mb-8 p-6 bg-white/40 backdrop-blur-sm border border-[#DAA520]/10">
                  {specs.slice(0, 6).map((s) => (
                    <div key={s.label}>
                      <p className="text-[9px] tracking-[0.2em] uppercase text-[#DAA520] mb-1">{s.label}</p>
                      <p className="text-sm text-[#36454F]">{s.value}</p>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 mb-8">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="luxury-btn flex items-center justify-center gap-3 py-4 bg-[#25D366] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#1da851] transition-all duration-500"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order via WhatsApp
                  </a>
                  <div className="flex gap-3">
                    <button className="flex-1 luxury-btn py-4 bg-[#DAA520] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#B8860B] transition-all duration-500">
                      Buy Now
                    </button>
                    <button className="w-14 flex items-center justify-center border border-[#DAA520]/20 text-[#DAA520] hover:bg-[#DAA520]/5 transition-all duration-300">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="w-14 flex items-center justify-center border border-[#DAA520]/20 text-[#DAA520] hover:bg-[#DAA520]/5 transition-all duration-300">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="border-b border-[#DAA520]/10 mb-6">
                  <div className="flex gap-8">
                    {tabs.map((tab) => (
                      <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`pb-3 text-xs tracking-[0.15em] uppercase transition-all duration-300 border-b-2 ${
                          activeTab === tab.key ? "text-[#DAA520] border-[#DAA520]" : "text-[#6B6B6B] border-transparent hover:text-[#DAA520]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  {activeTab === "description" && (
                    <div className="space-y-4">
                      <p className="text-sm text-[#36454F] leading-relaxed font-light">{watch.description}</p>
                      {watch.highlights && (
                        <div>
                          <p className="text-[10px] tracking-[0.2em] uppercase text-[#DAA520] mb-2 font-medium">Highlights</p>
                          <ul className="space-y-1">
                            {watch.highlights.split(",").map((h, i) => (
                              <li key={i} className="text-sm text-[#36454F] font-light flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-[#DAA520]" />
                                {h.trim()}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === "specifications" && (
                    <div className="space-y-3">
                      {specs.map((s) => (
                        <div key={s.label} className="flex items-center justify-between py-2 border-b border-[#DAA520]/5">
                          <span className="text-xs tracking-wider text-[#6B6B6B] uppercase">{s.label}</span>
                          <span className="text-sm text-[#36454F]">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === "shipping" && (
                    <div className="space-y-4">
                      <p className="text-sm text-[#36454F] leading-relaxed font-light">
                        We offer secure nationwide delivery across Pakistan. All watches are carefully packaged in premium luxury boxes with full insurance coverage.
                      </p>
                      <div className="space-y-2">
                        <p className="text-sm text-[#36454F] font-light">• Free shipping on orders above Rs 50,000</p>
                        <p className="text-sm text-[#36454F] font-light">• Delivery within 3-5 business days</p>
                        <p className="text-sm text-[#36454F] font-light">• Premium packaging included</p>
                        <p className="text-sm text-[#36454F] font-light">• Full insurance coverage</p>
                        <p className="text-sm text-[#36454F] font-light">• Cash on Delivery available</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>
            </AnimatedSection>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-24">
              <AnimatedSection className="text-center mb-12">
                <p className="text-[#DAA520] text-xs tracking-[0.3em] uppercase mb-3 font-medium">You May Also Like</p>
                <h3 className="text-3xl font-light text-[#1A1A1A] tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Related Timepieces
                </h3>
              </AnimatedSection>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {related.slice(0, 3).map((r) => (
                  <AnimatedSection key={r.id}>
                    <Link href={`/watch/${r.slug}`} className="watch-card group block bg-white/80 backdrop-blur-sm golden-border overflow-hidden">
                      <div className="relative aspect-square overflow-hidden">
                        {r.thumbnail ? (
                          <Image src={r.thumbnail} alt={r.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="33vw" />
                        ) : (
                          <div className="w-full h-full bg-[#F5E6D3]/20" />
                        )}
                      </div>
                      <div className="p-5">
                        <p className="text-[9px] tracking-[0.25em] uppercase text-[#DAA520] mb-1">{r.brand}</p>
                        <h4 className="text-sm font-medium text-[#1A1A1A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{r.name}</h4>
                        <p className="text-base font-semibold text-[#1A1A1A]">Rs {Number(r.price).toLocaleString()}</p>
                      </div>
                    </Link>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
