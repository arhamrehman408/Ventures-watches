"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import Particles from "@/components/Particles";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[60vh] min-h-[450px] overflow-hidden">
        <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src="https://videos.pexels.com/video-files/6913975/6913975-uhd_3840_2160_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        <Particles count={15} color="rgba(218, 165, 32, 0.3)" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-[#DAA520] text-xs tracking-[0.5em] uppercase mb-4 font-medium">
            Our Story
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-5xl sm:text-6xl md:text-7xl font-light text-white tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
            About <span className="italic text-gradient-gold">VW</span>
          </motion.h1>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-28 bg-gradient-luxury">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative aspect-[4/5] overflow-hidden golden-border">
                <Image
                  src="https://images.pexels.com/photos/13273980/pexels-photo-13273980.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Luxury Watch"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div>
                <p className="text-[#DAA520] text-xs tracking-[0.4em] uppercase mb-4 font-medium">Our Heritage</p>
                <h2 className="text-4xl sm:text-5xl font-light text-[#1A1A1A] tracking-wide mb-8 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  A Legacy of <br /><span className="italic text-gradient-gold">Excellence</span>
                </h2>
                <div className="w-16 h-[1px] bg-[#DAA520]/40 mb-8" />
                <p className="text-[#6B6B6B] text-base leading-relaxed mb-6 font-light">
                  Ventures Watches was founded with a singular vision: to make luxury timepieces accessible to watch enthusiasts 
                  who appreciate the art of fine watchmaking without compromise.
                </p>
                <p className="text-[#6B6B6B] text-sm leading-relaxed mb-6 font-light">
                  We curate an exceptional collection of 100% authentic luxury watches from the world&apos;s most prestigious brands, 
                  alongside meticulously crafted high-end replicas that capture every detail of their iconic counterparts.
                </p>
                <p className="text-[#6B6B6B] text-sm leading-relaxed mb-10 font-light">
                  Our commitment to quality, authenticity, and customer satisfaction has made us the trusted destination 
                  for discerning watch collectors across Pakistan.
                </p>

                <div className="grid grid-cols-3 gap-6">
                  {[
                    { number: "100%", label: "Quality Assured" },
                    { number: "500+", label: "Happy Clients" },
                    { number: "24/7", label: "Support" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center p-4 bg-white/40 backdrop-blur-sm border border-[#DAA520]/10">
                      <p className="text-2xl font-light text-[#DAA520] mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{stat.number}</p>
                      <p className="text-[9px] tracking-[0.15em] uppercase text-[#6B6B6B]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 bg-[#1A1A1A] relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#DAA520]/5 rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-[#DAA520] text-xs tracking-[0.4em] uppercase mb-4 font-medium">Our Values</p>
            <h2 className="text-4xl sm:text-5xl font-light text-white tracking-wide mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              What We <span className="italic text-gradient-gold">Believe</span>
            </h2>
            <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#DAA520] to-transparent mx-auto" />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Authenticity", desc: "Every watch in our collection undergoes rigorous verification. We stand behind the quality and authenticity of every timepiece we sell." },
              { title: "Excellence", desc: "From the moment you browse our collection to the delivery of your watch, we ensure an exceptional luxury experience at every touchpoint." },
              { title: "Trust", desc: "Building lasting relationships with our clients through transparency, honest communication, and unwavering commitment to satisfaction." },
            ].map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.15}>
                <div className="p-8 border border-white/5 bg-white/[0.02] hover:border-[#DAA520]/15 transition-all duration-500 group">
                  <div className="w-12 h-12 rounded-full border border-[#DAA520]/20 flex items-center justify-center mb-6">
                    <span className="text-[#DAA520] text-lg font-light" style={{ fontFamily: "'Playfair Display', serif" }}>0{i + 1}</span>
                  </div>
                  <h3 className="text-xl font-light text-white mb-4 tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>{v.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed font-light">{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
