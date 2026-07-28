"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Phone, Mail, MapPin, Clock, Globe, Share2, MessageCircle } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setSent(true);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      // silently fail
    }
    setSending(false);
  };

  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-luxury" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="text-[#DAA520] text-xs tracking-[0.4em] uppercase mb-4 font-medium">Get in Touch</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-[#1A1A1A] tracking-wide mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Contact <span className="italic font-normal text-gradient-gold">Us</span>
          </h2>
          <div className="section-divider" />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <AnimatedSection direction="left">
            <div className="space-y-8">
              <p className="text-[#6B6B6B] leading-relaxed font-light">
                We&apos;d love to help you find your perfect timepiece. Reach out through any channel below for personalized assistance.
              </p>

              <div className="space-y-6">
                {[
                  { icon: MessageCircle, label: "WhatsApp", value: "0319-2265524", href: "https://wa.me/923192265524" },
                  { icon: Phone, label: "Phone", value: "0319-2265524", href: "tel:+923192265524" },
                  { icon: Mail, label: "Email", value: "info@ventureswatches.com", href: "mailto:info@ventureswatches.com" },
                  { icon: MapPin, label: "Location", value: "Pakistan", href: "#" },
                  { icon: Clock, label: "Hours", value: "Mon - Sun: 10 AM - 10 PM", href: "#" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-5 group"
                  >
                    <div className="w-12 h-12 rounded-full border border-[#DAA520]/20 flex items-center justify-center group-hover:border-[#DAA520]/50 group-hover:bg-[#DAA520]/5 transition-all duration-300">
                      <item.icon className="w-5 h-5 text-[#DAA520]" />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#DAA520] mb-0.5">{item.label}</p>
                      <p className="text-[#36454F] text-sm font-light">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social */}
              <div className="pt-6 border-t border-[#DAA520]/10">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#DAA520] mb-4">Follow Us</p>
                <div className="flex gap-4">
                  {[
                    { icon: Globe, href: "#", label: "Instagram" },
                    { icon: Share2, href: "#", label: "Facebook" },
                    { icon: MessageCircle, href: "https://wa.me/923192265524", label: "WhatsApp" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full border border-[#DAA520]/20 flex items-center justify-center hover:bg-[#DAA520] hover:border-[#DAA520] hover:text-white text-[#DAA520] transition-all duration-300"
                    >
                      <social.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection direction="right">
            <form onSubmit={handleSubmit} className="space-y-6 bg-white/60 backdrop-blur-sm p-8 rounded-sm golden-border">
              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-[#DAA520]/10 border border-[#DAA520]/20 text-[#B8860B] text-sm text-center"
                >
                  Thank you! Your message has been sent successfully.
                </motion.div>
              )}
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] mb-2 block">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-transparent border border-[#DAA520]/15 text-[#1A1A1A] text-sm focus:outline-none focus:border-[#DAA520]/40 transition-colors placeholder:text-[#6B6B6B]/40"
                  placeholder="Your name"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] mb-2 block">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border border-[#DAA520]/15 text-[#1A1A1A] text-sm focus:outline-none focus:border-[#DAA520]/40 transition-colors placeholder:text-[#6B6B6B]/40"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] mb-2 block">Phone</label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border border-[#DAA520]/15 text-[#1A1A1A] text-sm focus:outline-none focus:border-[#DAA520]/40 transition-colors placeholder:text-[#6B6B6B]/40"
                    placeholder="Your phone number"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] mb-2 block">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-transparent border border-[#DAA520]/15 text-[#1A1A1A] text-sm focus:outline-none focus:border-[#DAA520]/40 transition-colors resize-none placeholder:text-[#6B6B6B]/40"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="luxury-btn w-full py-4 bg-[#DAA520] text-white text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#B8860B] transition-all duration-500 disabled:opacity-50"
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
