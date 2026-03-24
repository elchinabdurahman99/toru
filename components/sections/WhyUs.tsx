"use client";
import { motion } from "framer-motion";
import { Zap, Award, Shield, DollarSign, Search, ThumbsUp } from "lucide-react";

const reasons = [
  { icon: Zap, title: "Lightning Fast", desc: "60-min emergency arrival. Same-day service. No waiting days for a callback.", num: "01" },
  { icon: Award, title: "Certified Only", desc: "Every technician is licensed, insured, certified. Only experienced specialists.", num: "02" },
  { icon: Shield, title: "Work Guaranteed", desc: "Written guarantee on all repairs. If it fails in warranty, we fix it free.", num: "03" },
  { icon: DollarSign, title: "Transparent Prices", desc: "Clear quotes upfront. No hidden fees. What we quote is what you pay.", num: "04" },
  { icon: Search, title: "Honest Assessment", desc: "We diagnose honestly. We never invent problems to inflate the bill.", num: "05" },
  { icon: ThumbsUp, title: "Pay After", desc: "No deposits. No risk. You pay only when you're satisfied with the result.", num: "06" },
];

export default function WhyUs() {
  return (
    <section id="why" className="py-28 bg-[#F2F1EE]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#FFE600] text-[#0A0A0A] text-xs font-extrabold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-5">
            Why Choose Us
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-5xl lg:text-6xl font-extrabold text-[#0A0A0A]" style={{ letterSpacing: "-0.03em" }}>
              Built on trust.<br />Proven by results.
            </h2>
            <p className="text-[#6B6860] max-w-xs font-medium leading-relaxed lg:text-right">
              Six reasons 500+ homeowners call us first — and keep calling back.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-7 border border-[#E8E6E1] hover:border-[#FFE600] hover:shadow-xl hover:shadow-black/5 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Big number watermark */}
              <span className="absolute top-4 right-5 text-7xl font-extrabold text-[#F2F1EE] group-hover:text-[#FFE600]/30 transition-colors select-none">
                {r.num}
              </span>
              <div className="w-12 h-12 rounded-2xl bg-[#FFE600] flex items-center justify-center mb-5 relative z-10">
                <r.icon size={22} className="text-black" />
              </div>
              <h3 className="font-extrabold text-[#0A0A0A] text-lg mb-2 relative z-10">{r.title}</h3>
              <p className="text-[#6B6860] text-sm leading-relaxed font-medium relative z-10">{r.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-[#0A0A0A] rounded-3xl p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-extrabold text-white text-2xl mb-2">Ready to experience the difference?</h3>
            <p className="text-white/50 font-medium">Free quote, 60-min response, pay after completion.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a href="tel:+37212345678" className="flex items-center gap-2 bg-[#FFE600] text-black font-extrabold px-6 py-3.5 rounded-2xl transition-all hover:-translate-y-0.5">
              📞 Call Now
            </a>
            <a href="#contact" className="flex items-center gap-2 bg-white/10 border border-white/20 text-white font-bold px-6 py-3.5 rounded-2xl hover:bg-white/15 transition-colors">
              Get Free Quote →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
