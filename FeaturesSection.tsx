"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Shield, Award, Clock, Truck, Headphones, Star } from "lucide-react";

const features = [
  { icon: Shield, title: "Authenticity Guaranteed", desc: "Every timepiece is verified for authenticity with premium quality assurance." },
  { icon: Award, title: "Premium Selection", desc: "Curated collection of the world's finest luxury and high-end watches." },
  { icon: Clock, title: "Precision Engineering", desc: "Swiss and Japanese movements ensuring impeccable timekeeping accuracy." },
  { icon: Truck, title: "Secure Delivery", desc: "Insured nationwide shipping with elegant luxury packaging." },
  { icon: Headphones, title: "24/7 WhatsApp Support", desc: "Dedicated personal shopping assistance through WhatsApp anytime." },
  { icon: Star, title: "Exclusive Collections", desc: "Access rare and limited edition timepieces not found elsewhere." },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#1A1A1A]" />
      {/* Subtle golden ambient */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#DAA520]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#DAA520]/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection className="text-center mb-20">
          <p className="text-[#DAA520] text-xs tracking-[0.4em] uppercase mb-4 font-medium">Why Choose Us</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            The VW <span className="italic font-normal text-gradient-gold">Promise</span>
          </h2>
          <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#DAA520] to-transparent mx-auto" />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <AnimatedSection key={feature.title} delay={index * 0.1}>
              <motion.div
                className="group relative p-8 rounded-sm border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-[#DAA520]/20 transition-all duration-500"
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#DAA520]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-full border border-[#DAA520]/20 flex items-center justify-center mb-6 group-hover:border-[#DAA520]/40 transition-all duration-500">
                    <feature.icon className="w-5 h-5 text-[#DAA520]" />
                  </div>
                  <h3 className="text-lg font-light text-white mb-3 tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {feature.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed font-light">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
