"use client";

import { motion } from "framer-motion";
import Particles from "./Particles";

export default function HeroSection() {
  const whatsappLink = "https://wa.me/923192265524?text=Hello%20VW!%20I'm%20interested%20in%20luxury%20watches.";

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="https://videos.pexels.com/video-files/5979222/5979222-uhd_3840_2160_25fps.mp4" type="video/mp4" />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/70 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 z-[1]" />

      {/* Particles */}
      <Particles count={25} color="rgba(218, 165, 32, 0.4)" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        {/* VW Logo Mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8"
        >
          <div className="w-20 h-20 mx-auto border-2 border-[#DAA520]/60 rounded-full flex items-center justify-center backdrop-blur-sm bg-white/5">
            <span className="text-2xl font-bold text-white tracking-widest" style={{ fontFamily: "'Playfair Display', serif" }}>VW</span>
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[#DAA520] text-xs tracking-[0.4em] uppercase mb-6 font-medium"
        >
          Make Your Wrist Stylish
        </motion.p>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-light tracking-[0.08em] mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          VENTURES
          <br />
          <span className="text-gradient-gold font-normal">WATCHES</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-white/70 text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-10 font-light tracking-wide leading-relaxed"
        >
          Luxury Timepieces Crafted for Style and Excellence
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#DAA520] to-transparent mb-10"
        />

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="/collection"
            className="luxury-btn px-10 py-4 bg-[#DAA520] text-white text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#B8860B] transition-all duration-500 rounded-none"
          >
            Explore Collection
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-btn px-10 py-4 border border-white/30 text-white text-xs tracking-[0.25em] uppercase font-medium hover:bg-white/10 hover:border-[#DAA520]/50 transition-all duration-500 rounded-none backdrop-blur-sm"
          >
            Contact on WhatsApp
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">Scroll</span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-[#DAA520]/60 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
