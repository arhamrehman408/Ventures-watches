"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Globe, Share2, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#1A1A1A]" />
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-[#DAA520]/[0.03] rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#DAA520]/[0.02] rounded-full blur-[120px]" />

      <div className="relative z-10">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full border border-[#DAA520]/40 flex items-center justify-center">
                  <span className="text-sm font-bold text-white tracking-wider" style={{ fontFamily: "'Playfair Display', serif" }}>VW</span>
                </div>
                <div>
                  <p className="text-xs tracking-[0.3em] uppercase text-white/90 font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>Ventures</p>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#DAA520]">Watches</p>
                </div>
              </div>
              <p className="text-white/40 text-sm leading-relaxed font-light mb-6">
                Make Your Wrist Stylish. Premium luxury watches — 100% authentic and high-end quality.
              </p>
              <div className="flex gap-3">
                {[
                  { icon: Globe, href: "#", label: "Instagram" },
                  { icon: Share2, href: "#", label: "Facebook" },
                  { icon: MessageCircle, href: "https://wa.me/923192265524", label: "WhatsApp" },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:border-[#DAA520]/40 hover:text-[#DAA520] transition-all duration-300">
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#DAA520] mb-6 font-medium">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { label: "Home", href: "/" },
                  { label: "Collection", href: "/collection" },
                  { label: "Featured", href: "/featured" },
                  { label: "About Us", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-white/40 text-sm hover:text-[#DAA520] transition-colors duration-300 font-light">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#DAA520] mb-6 font-medium">Categories</h4>
              <ul className="space-y-3">
                {["Luxury Watches", "Premium Clones", "Automatic Watches", "Chronographs", "Dress Watches", "Dive Watches"].map((c) => (
                  <li key={c}>
                    <Link href="/collection" className="text-white/40 text-sm hover:text-[#DAA520] transition-colors duration-300 font-light">{c}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#DAA520] mb-6 font-medium">Contact</h4>
              <ul className="space-y-3">
                <li className="text-white/40 text-sm font-light">WhatsApp: 0319-2265524</li>
                <li className="text-white/40 text-sm font-light">Mon - Sun: 10 AM - 10 PM</li>
                <li className="text-white/40 text-sm font-light">Pakistan</li>
              </ul>
              <div className="mt-6">
                <a
                  href="https://wa.me/923192265524"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366]/10 text-[#25D366] text-xs tracking-wider border border-[#25D366]/20 hover:bg-[#25D366]/20 transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order Now
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/25 text-xs font-light">
              © {new Date().getFullYear()} Ventures Watches. All rights reserved.
            </p>
            <div className="flex gap-6">
              <span className="text-white/25 text-xs font-light hover:text-white/40 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="text-white/25 text-xs font-light hover:text-white/40 cursor-pointer transition-colors">Terms & Conditions</span>
              <span className="text-white/25 text-xs font-light hover:text-white/40 cursor-pointer transition-colors">Shipping</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <motion.a
        href="https://wa.me/923192265524?text=Hello VW! I'm interested in your watches."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:scale-110 transition-transform"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </motion.a>
    </footer>
  );
}
