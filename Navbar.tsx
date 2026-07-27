"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, Search, Heart, ShoppingBag } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/collection", label: "Collection" },
    { href: "/featured", label: "Featured" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-[#FDF8F0]/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(218,165,32,0.08)] border-b border-[rgba(218,165,32,0.1)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-full border-2 border-[#DAA520] flex items-center justify-center group-hover:bg-[#DAA520]/10 transition-all duration-500">
                  <span className="text-sm font-bold tracking-wider" style={{ fontFamily: "'Playfair Display', serif", color: scrolled ? "#1A1A1A" : "#fff" }}>VW</span>
                </div>
              </div>
              <div className="hidden sm:block">
                <p className={`text-xs tracking-[0.35em] uppercase font-medium transition-colors duration-500 ${scrolled ? "text-[#36454F]" : "text-white/90"}`} style={{ fontFamily: "'Playfair Display', serif" }}>
                  Ventures
                </p>
                <p className={`text-[10px] tracking-[0.25em] uppercase transition-colors duration-500 ${scrolled ? "text-[#DAA520]" : "text-[#DAA520]"}`}>
                  Watches
                </p>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-10">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[11px] tracking-[0.2em] uppercase font-medium transition-all duration-300 hover:text-[#DAA520] relative group ${
                    scrolled ? "text-[#36454F]" : "text-white/90"
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#DAA520] transition-all duration-500 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center gap-5">
              <Link href="/collection" className={`transition-colors duration-300 hover:text-[#DAA520] ${scrolled ? "text-[#36454F]" : "text-white/90"}`}>
                <Search className="w-[18px] h-[18px]" />
              </Link>
              <Link href="/collection" className={`transition-colors duration-300 hover:text-[#DAA520] hidden sm:block ${scrolled ? "text-[#36454F]" : "text-white/90"}`}>
                <Heart className="w-[18px] h-[18px]" />
              </Link>
              <Link href="/collection" className={`transition-colors duration-300 hover:text-[#DAA520] hidden sm:block ${scrolled ? "text-[#36454F]" : "text-white/90"}`}>
                <ShoppingBag className="w-[18px] h-[18px]" />
              </Link>
              <button
                onClick={() => setMobileOpen(true)}
                className={`lg:hidden transition-colors duration-300 hover:text-[#DAA520] ${scrolled ? "text-[#36454F]" : "text-white/90"}`}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#FDF8F0]"
          >
            <div className="p-6 flex justify-between items-center">
              <span className="text-xl font-bold tracking-widest" style={{ fontFamily: "'Playfair Display', serif" }}>VW</span>
              <button onClick={() => setMobileOpen(false)}>
                <X className="w-6 h-6 text-[#36454F]" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center h-[70vh] gap-8">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-2xl tracking-[0.15em] uppercase font-light text-[#36454F] hover:text-[#DAA520] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
