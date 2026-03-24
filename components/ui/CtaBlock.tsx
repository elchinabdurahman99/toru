"use client";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";

interface CtaBlockProps {
  title: string;
  subtitle: string;
  variant?: "yellow" | "dark";
}

export default function CtaBlock({ title, subtitle, variant = "dark" }: CtaBlockProps) {
  const isYellow = variant === "yellow";
  return (
    <div className="px-6 py-6 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 ${
            isYellow ? "bg-[#FFE600]" : "bg-[#0A0A0A]"
          }`}
        >
          <div>
            <h3 className={`font-extrabold text-2xl lg:text-3xl mb-2 ${isYellow ? "text-[#0A0A0A]" : "text-white"}`} style={{ letterSpacing: "-0.02em" }}>
              {title}
            </h3>
            <p className={`font-medium ${isYellow ? "text-[#0A0A0A]/60" : "text-white/50"}`}>{subtitle}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a href="tel:+37212345678" className={`flex items-center gap-2 font-extrabold px-6 py-3.5 rounded-2xl transition-all text-sm hover:-translate-y-0.5 ${
              isYellow ? "bg-[#0A0A0A] text-[#FFE600]" : "bg-[#FFE600] text-[#0A0A0A] hover:bg-yellow-300"
            }`}>
              <Phone size={16} /> Call Now
            </a>
            <a href="#contact" className={`flex items-center gap-2 font-bold px-6 py-3.5 rounded-2xl transition-colors text-sm ${
              isYellow ? "bg-[#0A0A0A]/10 border border-[#0A0A0A]/15 text-[#0A0A0A] hover:bg-[#0A0A0A]/15" : "bg-white/10 border border-white/20 text-white hover:bg-white/15"
            }`}>
              Get Free Quote <ArrowRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
