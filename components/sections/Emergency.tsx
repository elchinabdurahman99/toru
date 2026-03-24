"use client";
import { motion } from "framer-motion";
import { Phone, Clock, Wrench, CreditCard } from "lucide-react";

const features = [
  { icon: Clock, title: "60-Minute Guaranteed Arrival", desc: "We commit to reaching you in 60 minutes — or we discount the job." },
  { icon: Phone, title: "Real People Answer 24/7", desc: "2am on a Sunday? Our emergency line is answered by a real human every time." },
  { icon: Wrench, title: "Arrive Ready to Fix — First Visit", desc: "Fully stocked vans. We diagnose and fix on the first visit whenever possible." },
  { icon: CreditCard, title: "Pay Only After Completion", desc: "No deposits. No upfront fees. You pay when satisfied." },
];

export default function Emergency() {
  return (
    <section id="emergency" className="py-28 bg-[#0A0A0A] relative overflow-hidden">
      {/* Big yellow decorative circle */}
      <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#FFE600]/10 pointer-events-none" />
      <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#FFE600]/8 pointer-events-none" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #FFE600 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-[#FFE600]/15 border border-[#FFE600]/30 text-[#FFE600] text-xs font-extrabold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-8">
              🚨 Emergency Service
            </div>
            <h2 className="text-5xl lg:text-6xl font-extrabold text-white mb-6" style={{ letterSpacing: "-0.03em" }}>
              Something<br />
              <span className="text-[#FFE600]">Urgent?</span><br />
              We&apos;re On It.
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-md font-medium">
              Emergencies don&apos;t keep office hours. Neither do we. Our emergency team is active around the clock — weekends, bank holidays, nights.
            </p>
            <motion.a
              href="tel:+37212345678"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 bg-[#FFE600] text-black font-extrabold text-lg px-8 py-4 rounded-2xl shadow-2xl shadow-yellow-500/20 hover:bg-yellow-300 transition-colors"
            >
              <Phone size={20} />
              Call Emergency Line
            </motion.a>

            {/* Online indicator */}
            <div className="mt-6 inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400" />
              </span>
              <span className="text-white/60 text-sm font-semibold">Emergency team is <span className="text-white">online now</span></span>
            </div>
          </motion.div>

          {/* Right — feature cards */}
          <div className="grid gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 hover:bg-white/[0.07] hover:border-[#FFE600]/30 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFE600] flex items-center justify-center flex-shrink-0">
                  <f.icon size={18} className="text-black" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-sm mb-1 group-hover:text-[#FFE600] transition-colors">{f.title}</h4>
                  <p className="text-white/45 text-xs leading-relaxed font-medium">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
