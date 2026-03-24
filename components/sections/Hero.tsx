"use client";
import { motion } from "framer-motion";
import { Phone, ArrowRight, Clock, Shield, Star, Zap } from "lucide-react";
import Image from "next/image";

const stats = [
  { number: "500+", label: "Happy Clients", icon: Star },
  { number: "60min", label: "Emergency Response", icon: Zap },
  { number: "4.9★", label: "Average Rating", icon: Star },
  { number: "100%", label: "Guaranteed", icon: Shield },
];

const services = ["Plumbing", "Electrical", "Renovation", "Cleaning"];

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#FAFAF8] relative overflow-hidden flex items-center">
      {/* Big decorative yellow block */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-[#FFE600] z-0" />

      {/* Stripe texture on yellow */}
      <div
        className="absolute top-0 right-0 w-[45%] h-full z-0 opacity-20"
        style={{
          backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 8px, rgba(0,0,0,0.15) 8px, rgba(0,0,0,0.15) 10px)"
        }}
      />

      {/* Diagonal cut */}
      <div
        className="absolute top-0 z-0"
        style={{
          right: "calc(45% - 80px)",
          width: 0,
          height: 0,
          borderTop: "100vh solid #FAFAF8",
          borderRight: "80px solid transparent",
        }}
      />

      {/* Grid dots on white side */}
      <div
        className="absolute left-0 top-0 w-[55%] h-full z-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(circle, #00000015 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-[#0A0A0A] text-[#FFE600] text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#FFE600] animate-pulse" />
              Available 24/7 — Arrive in 60 Min
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-6xl lg:text-7xl font-extrabold text-[#0A0A0A] leading-[1.0] mb-6"
              style={{ letterSpacing: "-0.03em" }}
            >
              When It<br />
              <span className="relative inline-block">
                Breaks,
                <span className="absolute -bottom-2 left-0 w-full h-3 bg-[#FFE600] -z-10" />
              </span>
              <br />
              We Fix It.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-[#6B6860] text-lg leading-relaxed max-w-lg mb-8 font-medium"
            >
              Professional plumbing, electrical, renovation & cleaning.
              Same-day response. Trusted by <strong className="text-[#0A0A0A]">500+ homeowners</strong> across the city.
            </motion.p>

            {/* Service tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-wrap gap-2 mb-10"
            >
              {services.map((s) => (
                <span key={s} className="border-2 border-[#0A0A0A] text-[#0A0A0A] text-sm font-bold px-4 py-1.5 rounded-full">
                  {s}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="tel:+37212345678"
                className="flex items-center justify-center gap-3 bg-[#FFE600] hover:bg-yellow-300 text-[#0A0A0A] font-extrabold text-base px-8 py-4 rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-yellow-300/50 group"
              >
                <Phone size={18} />
                Call Now — Free
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-black text-white font-bold text-base px-8 py-4 rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 group"
              >
                Get Free Quote
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>

            {/* Trust pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              {[
                { icon: Shield, text: "Work Guaranteed" },
                { icon: Clock, text: "60-Min Arrival" },
                { icon: Star, text: "Pay After Done" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-[#6B6860] text-sm font-semibold">
                  <Icon size={14} className="text-[#0A0A0A]" />
                  {text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Stats on yellow bg */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="bg-[#0A0A0A] rounded-3xl p-6 text-center group hover:-translate-y-2 transition-all duration-300 cursor-default"
                >
                  <div className="text-4xl font-extrabold text-[#FFE600] mb-1" style={{ letterSpacing: "-0.02em" }}>
                    {s.number}
                  </div>
                  <div className="text-white/60 text-sm font-semibold">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Emergency callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-4 bg-white border-2 border-[#FFE600] rounded-3xl p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FFE600] flex items-center justify-center text-2xl flex-shrink-0">
                🚨
              </div>
              <div>
                <p className="font-extrabold text-[#0A0A0A] text-sm">Emergency right now?</p>
                <p className="text-[#6B6860] text-xs font-medium mb-2">Team on standby 24/7 including holidays</p>
                <a href="tel:+37212345678" className="text-xs font-bold text-[#0A0A0A] flex items-center gap-1 hover:underline">
                  Call Emergency Line <ArrowRight size={11} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#6B6860] text-xs font-bold uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
          className="w-px h-10 bg-gradient-to-b from-[#0A0A0A] to-transparent"
        />
      </motion.div>
    </section>
  );
}
