"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Particles from "./Particles";
import Link from "next/link";

export default function CollectionShowcase() {
  return (
    <section className="relative py-0 overflow-hidden">
      <div className="relative h-[70vh] min-h-[500px]">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="https://videos.pexels.com/video-files/6827038/6827038-uhd_3840_2160_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <Particles count={15} color="rgba(218, 165, 32, 0.35)" />

        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <AnimatedSection>
              <p className="text-[#DAA520] text-xs tracking-[0.5em] uppercase mb-6 font-medium">Exclusive Access</p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-light text-white tracking-wide mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Limited <span className="italic text-gradient-gold">Editions</span>
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <p className="text-white/60 text-sm sm:text-base max-w-lg mx-auto mb-10 font-light leading-relaxed">
                Discover our most exclusive and rare timepieces. Limited quantities available for discerning collectors.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.6}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/collection"
                  className="luxury-btn px-10 py-4 bg-[#DAA520] text-white text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#B8860B] transition-all duration-500"
                >
                  Shop Collection
                </Link>
                <Link
                  href="/collection?filter=trending"
                  className="luxury-btn px-10 py-4 border border-white/30 text-white text-xs tracking-[0.25em] uppercase font-medium hover:bg-white/10 transition-all duration-500 backdrop-blur-sm"
                >
                  Trending Now
                </Link>
              </div>
            </AnimatedSection>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mt-12"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 glass-dark rounded-full">
                <div className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                <span className="text-white/80 text-xs tracking-wider">Order via WhatsApp — 0319-2265524</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
