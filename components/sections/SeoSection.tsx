"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const keywords = [
  { label: "Emergency Plumber Tallinn", tag: "24/7", hot: true },
  { label: "Cheap Electrician Tallinn", tag: "Certified" },
  { label: "Bathroom Renovation Tallinn", tag: "Full refits" },
  { label: "Post-Renovation Cleaning", tag: "Deep clean" },
  { label: "Burst Pipe Repair", tag: "Emergency", hot: true },
  { label: "Boiler Repair & Service", tag: "Same day" },
  { label: "Electrical Rewiring", tag: "Certified" },
  { label: "Kitchen Renovation", tag: "Design & build" },
  { label: "Drain Unblocking", tag: "Fast & effective" },
  { label: "Apartment Cleaning", tag: "One-off or regular" },
  { label: "Office Electrician", tag: "Commercial" },
  { label: "Plumber Near Me", tag: "Local fast", hot: true },
];

export default function SeoSection() {
  return (
    <section className="py-20 bg-[#F2F1EE]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#FFE600] text-[#0A0A0A] text-xs font-extrabold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-5">Service Areas</div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0A0A0A] mb-3" style={{ letterSpacing: "-0.03em" }}>Find Your Service</h2>
          <p className="text-[#6B6860] font-medium">All residential and commercial needs across Tallinn and the region.</p>
        </motion.div>
        <div className="flex flex-wrap gap-3 justify-center">
          {keywords.map((kw, i) => (
            <motion.a key={kw.label} href="#contact"
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              whileHover={{ y: -3 }}
              className={`group flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-sm font-bold transition-all duration-200 ${
                kw.hot ? "bg-[#FFE600] border-[#FFE600] text-[#0A0A0A] hover:bg-yellow-300" : "bg-white border-[#E8E6E1] text-[#6B6860] hover:border-[#FFE600] hover:text-[#0A0A0A]"
              }`}
            >
              {kw.hot && <span className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A] animate-pulse" />}
              {kw.label}
              <span className={`text-xs font-medium ${kw.hot ? "text-[#0A0A0A]/60" : "text-[#6B6860]/60"}`}>· {kw.tag}</span>
              <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-60 transition-opacity" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
