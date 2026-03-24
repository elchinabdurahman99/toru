"use client";
import { motion } from "framer-motion";

const steps = [
  { num: "01", emoji: "📞", title: "Contact Us", desc: "Call, WhatsApp, or fill our form. Real people answer 24/7." },
  { num: "02", emoji: "🔍", title: "Free Diagnosis", desc: "We assess your issue and give a clear quote before any work." },
  { num: "03", emoji: "🚐", title: "Fast Arrival", desc: "Specialist arrives fully equipped. Emergency: within 60 minutes." },
  { num: "04", emoji: "✅", title: "Problem Solved", desc: "Fixed properly, quality-checked, and cleaned up after." },
  { num: "05", emoji: "💳", title: "Pay After", desc: "Happy with the result? Then you pay. Simple and risk-free." },
];

export default function Process() {
  return (
    <section id="process" className="py-28 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#FFE600] text-[#0A0A0A] text-xs font-extrabold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-5">
            How It Works
          </div>
          <h2 className="text-5xl lg:text-6xl font-extrabold text-[#0A0A0A] mb-4" style={{ letterSpacing: "-0.03em" }}>
            Simple. Fast. Done.
          </h2>
          <p className="text-[#6B6860] text-lg font-medium max-w-md mx-auto">
            Five steps from first contact to a fully fixed problem.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-[#E8E6E1]" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0 lg:text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative z-10 w-20 h-20 rounded-3xl bg-[#0A0A0A] flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-[#FFE600] transition-colors duration-300 shadow-lg shadow-black/10"
                >
                  {step.emoji}
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#FFE600] group-hover:bg-[#0A0A0A] flex items-center justify-center text-black group-hover:text-[#FFE600] text-xs font-extrabold transition-colors">
                    {i + 1}
                  </span>
                </motion.div>
                <div className="lg:mt-5">
                  <h4 className="font-extrabold text-[#0A0A0A] text-base mb-2 group-hover:text-black transition-colors">{step.title}</h4>
                  <p className="text-[#6B6860] text-sm leading-relaxed font-medium">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            { label: "Average job time", value: "2.5 hrs" },
            { label: "First-time fix rate", value: "94%" },
            { label: "Client return rate", value: "87%" },
          ].map((m) => (
            <div key={m.label} className="bg-[#0A0A0A] rounded-3xl py-8 px-6 text-center">
              <div className="font-extrabold text-5xl text-[#FFE600] mb-2" style={{ letterSpacing: "-0.03em" }}>{m.value}</div>
              <div className="text-white/50 text-sm font-semibold">{m.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
