"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Particles from "./Particles";

export default function BrandStory() {
  return (
    <section className="relative py-0 overflow-hidden">
      {/* Video Background */}
      <div className="relative h-[85vh] min-h-[600px]">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="https://videos.pexels.com/video-files/8322057/8322057-uhd_4096_2160_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDF8F0] via-transparent to-[#FDF8F0] opacity-10" />
        <Particles count={15} color="rgba(218, 165, 32, 0.3)" />

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <AnimatedSection direction="left">
                <p className="text-[#DAA520] text-xs tracking-[0.4em] uppercase mb-6 font-medium">Our Heritage</p>
              </AnimatedSection>
              
              <AnimatedSection direction="left" delay={0.2}>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide mb-8 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  The Art of{" "}
                  <span className="italic font-normal text-gradient-gold">Timekeeping</span>
                </h2>
              </AnimatedSection>

              <AnimatedSection direction="left" delay={0.4}>
                <div className="w-16 h-[1px] bg-gradient-to-r from-[#DAA520] to-transparent mb-8" />
              </AnimatedSection>

              <AnimatedSection direction="left" delay={0.5}>
                <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-6 font-light">
                  At Ventures Watches, we believe that a timepiece is more than an instrument — it is a statement of refined taste, 
                  an expression of personal style, and a companion for life&apos;s most precious moments.
                </p>
              </AnimatedSection>

              <AnimatedSection direction="left" delay={0.6}>
                <p className="text-white/60 text-sm leading-relaxed mb-10 font-light">
                  From 100% authentic luxury watches to meticulously crafted high-end replicas, 
                  every piece in our collection is selected with an unwavering commitment to quality, 
                  precision, and aesthetic excellence.
                </p>
              </AnimatedSection>

              <AnimatedSection direction="left" delay={0.7}>
                <div className="flex flex-wrap gap-10">
                  {[
                    { number: "100%", label: "Authentic Quality" },
                    { number: "500+", label: "Premium Watches" },
                    { number: "24/7", label: "WhatsApp Support" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <motion.p
                        className="text-3xl sm:text-4xl font-light text-[#DAA520] mb-1"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {stat.number}
                      </motion.p>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-white/50">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
