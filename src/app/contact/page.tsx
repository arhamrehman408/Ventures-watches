"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import Particles from "@/components/Particles";

export default function ContactPage() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] min-h-[350px] overflow-hidden">
        <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src="https://videos.pexels.com/video-files/6826958/6826958-uhd_3840_2160_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        <Particles count={10} color="rgba(218, 165, 32, 0.3)" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-[#DAA520] text-xs tracking-[0.5em] uppercase mb-4 font-medium">
            Get in Touch
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-5xl sm:text-6xl md:text-7xl font-light text-white tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
            Contact
          </motion.h1>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
