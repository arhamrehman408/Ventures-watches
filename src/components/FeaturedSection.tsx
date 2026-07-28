"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Image from "next/image";
import Link from "next/link";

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

export default function FeaturedSection({ watches }: { watches: Watch[] }) {
  const whatsappBase = "https://wa.me/923192265524?text=";

  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-luxury" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23DAA520' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-[#DAA520] text-xs tracking-[0.4em] uppercase mb-4 font-medium">Curated Selection</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-[#1A1A1A] tracking-wide mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Featured <span className="italic font-normal text-gradient-gold">Timepieces</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-[#6B6B6B] max-w-lg mx-auto text-sm leading-relaxed">
            Discover our handpicked selection of extraordinary luxury watches, each representing the pinnacle of horological craftsmanship.
          </p>
        </AnimatedSection>

        {/* Watch Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {watches.map((watch, index) => (
            <AnimatedSection key={watch.id} delay={index * 0.1}>
              <motion.div
                className="watch-card group relative bg-white/80 backdrop-blur-sm rounded-sm overflow-hidden golden-border"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4 }}
              >
                {/* Badges */}
                <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                  {watch.isNewArrival && (
                    <span className="px-3 py-1 bg-[#DAA520] text-white text-[9px] tracking-[0.15em] uppercase font-medium">New</span>
                  )}
                  {watch.discountPrice && (
                    <span className="px-3 py-1 bg-[#B76E79] text-white text-[9px] tracking-[0.15em] uppercase font-medium">Sale</span>
                  )}
                </div>

                {/* Image */}
                <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-[#F5E6D3]/30 to-[#FDF8F0]">
                  {watch.thumbnail ? (
                    <Image
                      src={watch.thumbnail}
                      alt={watch.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#DAA520]/30">
                      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
                        <circle cx="12" cy="12" r="10" /><line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" /><line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" /><line x1="12" y1="12" x2="12" y2="7" /><line x1="12" y1="12" x2="16" y2="12" />
                      </svg>
                    </div>
                  )}
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                      <Link
                        href={`/watch/${watch.slug}`}
                        className="px-6 py-3 bg-white/90 backdrop-blur-sm text-[#1A1A1A] text-[10px] tracking-[0.2em] uppercase font-medium hover:bg-[#DAA520] hover:text-white transition-all duration-300"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <p className="text-[9px] tracking-[0.25em] uppercase text-[#DAA520] mb-1 font-medium">{watch.brand}</p>
                  <h3 className="text-sm font-medium text-[#1A1A1A] mb-2 tracking-wide line-clamp-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {watch.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-3">
                    {watch.movement && (
                      <span className="text-[9px] tracking-wide text-[#6B6B6B] uppercase">{watch.movement}</span>
                    )}
                    {watch.caseMaterial && (
                      <>
                        <span className="text-[#DAA520]/30">•</span>
                        <span className="text-[9px] tracking-wide text-[#6B6B6B] uppercase">{watch.caseMaterial}</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center justify-between border-t border-[#DAA520]/10 pt-3">
                    <div className="flex items-center gap-2">
                      {watch.discountPrice ? (
                        <>
                          <span className="text-base font-semibold text-[#1A1A1A]">
                            Rs {Number(watch.discountPrice).toLocaleString()}
                          </span>
                          <span className="text-xs text-[#6B6B6B] line-through">
                            Rs {Number(watch.price).toLocaleString()}
                          </span>
                        </>
                      ) : (
                        <span className="text-base font-semibold text-[#1A1A1A]">
                          Rs {Number(watch.price).toLocaleString()}
                        </span>
                      )}
                    </div>
                    <a
                      href={`${whatsappBase}Hi! I'm interested in ${encodeURIComponent(watch.name)} (Rs ${Number(watch.price).toLocaleString()})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#25D366] hover:scale-110 transition-transform"
                      title="Order via WhatsApp"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        {watches.length > 0 && (
          <AnimatedSection className="text-center mt-16">
            <Link
              href="/collection"
              className="luxury-btn inline-block px-12 py-4 border border-[#DAA520]/40 text-[#1A1A1A] text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#DAA520] hover:text-white hover:border-[#DAA520] transition-all duration-500"
            >
              View Full Collection
            </Link>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}
