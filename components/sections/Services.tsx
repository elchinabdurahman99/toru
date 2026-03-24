"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const services = [
  {
    id: "plumbing",
    emoji: "🔩",
    title: "Plumbing",
    tagline: "Stop the leak. Fast.",
    description: "From burst pipes at 2am to full bathroom installations — we stop the damage fast and fix it right the first time.",
    benefits: ["24/7 emergency response", "Leak detection & pipe repair", "Drain unblocking & jetting", "Boiler & water heater service", "Bathroom & kitchen installs", "Pipe relining technology"],
    when: "Burst pipes, leaks, blocked drains, no hot water, dripping taps, sewage backups",
    time: "Same day",
    from: "€49",
  },
  {
    id: "electrical",
    emoji: "⚡",
    title: "Electrical",
    tagline: "Safe. Certified. Reliable.",
    description: "Licensed electricians only. From a tripping breaker to full apartment rewiring — done right with a safety certificate.",
    benefits: ["Circuit breaker & fuse repair", "Socket & lighting installation", "Full apartment rewiring", "Smart home setup", "Safety certificates issued", "EV charger installation"],
    when: "Power outages, sparking outlets, flickering lights, circuit overloads, new installs",
    time: "Same day",
    from: "€59",
  },
  {
    id: "renovation",
    emoji: "🏗️",
    title: "Renovation",
    tagline: "Transform your space.",
    description: "Complete renovation services — bathroom, kitchen, full apartments. We design, manage, and deliver on time and budget.",
    benefits: ["Full bathroom & kitchen renovation", "Tiling, flooring & painting", "Plastering & partition walls", "Window & door installation", "Project management included", "Fixed-price contracts"],
    when: "Moving in, upgrading interiors, water damage, adding property value",
    time: "Scheduled",
    from: "Custom",
  },
  {
    id: "cleaning",
    emoji: "🧹",
    title: "Cleaning",
    tagline: "Spotless. Every time.",
    description: "Deep professional cleaning for any space. All equipment provided. Post-renovation, move-in, regular — we handle it all.",
    benefits: ["Post-renovation deep clean", "Move-in & move-out cleaning", "Office & commercial cleaning", "Window & carpet cleaning", "Regular maintenance plans", "Eco-friendly products"],
    when: "After renovation, before moving in, regular upkeep, office refresh",
    time: "Same day",
    from: "€79",
  },
];

export default function Services() {
  const [active, setActive] = useState("plumbing");
  const service = services.find((s) => s.id === active)!;

  return (
    <section id="services" className="py-28 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FFE600] text-[#0A0A0A] text-xs font-extrabold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-5">
              What We Do
            </div>
            <h2 className="text-5xl lg:text-6xl font-extrabold text-[#0A0A0A]" style={{ letterSpacing: "-0.03em" }}>
              Four services.<br />One team.
            </h2>
          </div>
          <p className="text-[#6B6860] text-lg max-w-sm font-medium leading-relaxed lg:text-right">
            From burst pipes at midnight to full apartment renovation — handled with speed and precision.
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap gap-3 mb-10">
          {services.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-200 ${
                active === s.id
                  ? "bg-[#0A0A0A] text-[#FFE600] shadow-lg shadow-black/15 scale-105"
                  : "bg-[#F2F1EE] text-[#6B6860] hover:bg-[#E8E6E1] hover:text-[#0A0A0A]"
              }`}
            >
              <span className="text-base">{s.emoji}</span>
              {s.title}
            </button>
          ))}
        </div>

        {/* Content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="grid lg:grid-cols-5 gap-0 rounded-3xl overflow-hidden border-2 border-[#E8E6E1]"
          >
            {/* Left — info */}
            <div className="lg:col-span-2 bg-[#0A0A0A] p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="text-5xl mb-6">{service.emoji}</div>
                <p className="text-[#FFE600] font-bold text-sm uppercase tracking-widest mb-2">{service.tagline}</p>
                <h3 className="text-white font-extrabold text-3xl mb-4" style={{ letterSpacing: "-0.02em" }}>
                  {service.title} Services
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8">{service.description}</p>
              </div>
              <div className="space-y-3">
                <div className="flex gap-4">
                  <div className="bg-white/10 rounded-xl px-4 py-3 flex-1">
                    <p className="text-white/40 text-xs font-semibold mb-0.5">Response</p>
                    <p className="text-white font-extrabold text-sm">{service.time}</p>
                  </div>
                  <div className="bg-[#FFE600] rounded-xl px-4 py-3 flex-1">
                    <p className="text-black/50 text-xs font-semibold mb-0.5">From</p>
                    <p className="text-black font-extrabold text-sm">{service.from}</p>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 bg-[#FFE600] text-black font-extrabold py-3.5 rounded-2xl hover:bg-yellow-300 transition-colors group"
                >
                  Book {service.title}
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right — benefits */}
            <div className="lg:col-span-3 bg-white p-8 lg:p-10">
              <p className="text-[#6B6860] text-xs font-extrabold uppercase tracking-[0.2em] mb-6">
                What&apos;s Included
              </p>
              <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 p-3 rounded-xl bg-[#FAFAF8] border border-[#E8E6E1]">
                    <div className="w-5 h-5 rounded-full bg-[#FFE600] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} className="text-black" strokeWidth={3} />
                    </div>
                    <span className="text-[#1A1A18] text-sm font-semibold">{b}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-[#FAFAF8] border-2 border-[#FFE600] rounded-2xl p-4">
                <p className="text-[#6B6860] text-xs font-extrabold uppercase tracking-widest mb-1">When you need it</p>
                <p className="text-[#1A1A18] text-sm font-medium">{service.when}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Mini service cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          {services.filter((s) => s.id !== active).map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className="bg-[#F2F1EE] hover:bg-[#FFE600] border border-[#E8E6E1] hover:border-[#FFE600] rounded-2xl p-5 text-left transition-all duration-200 group hover:-translate-y-1"
            >
              <span className="text-2xl block mb-2">{s.emoji}</span>
              <p className="font-extrabold text-[#0A0A0A] text-sm mb-0.5">{s.title}</p>
              <p className="text-[#6B6860] text-xs font-medium flex items-center gap-1 group-hover:text-[#0A0A0A] transition-colors">
                View details <ArrowRight size={10} />
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
