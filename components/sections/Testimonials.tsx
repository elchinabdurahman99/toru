"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Maria K.", role: "Apartment Owner", service: "Emergency Plumbing", avatar: "MK", color: "#FFE600", textColor: "#0A0A0A", rating: 5, text: "Pipe burst at 1am on a Saturday. They arrived in under 45 minutes. Fixed within 2 hours. Saved my kitchen floor. Cannot recommend enough.", result: "Pipe fixed in 2 hours, kitchen saved" },
  { name: "Rainer T.", role: "Business Owner", service: "Electrical Repair", avatar: "RT", color: "#0A0A0A", textColor: "#FFE600", rating: 5, text: "Constant electrical tripping causing downtime. Their electrician came same afternoon, found the fault immediately, fixed before end of day. Zero downtime since.", result: "Zero downtime since the repair" },
  { name: "Anna L.", role: "Homeowner", service: "Bathroom Renovation", avatar: "AL", color: "#1A6B63", textColor: "#FFFFFF", rating: 5, text: "Complete bathroom renovation — transformed a tired bathroom into something I'm proud to show guests. On schedule, exactly the quoted price. Booking for kitchen next.", result: "Full bathroom on time & on budget" },
  { name: "Jaan P.", role: "Apartment Owner", service: "Post-Reno Cleaning", avatar: "JP", color: "#E84C1E", textColor: "#FFFFFF", rating: 5, text: "Post-renovation cleaning after our remodel. Team arrived on time, brought all equipment, left the place spotless. They cleaned things I didn't even think to ask about.", result: "Move-in ready in one session" },
  { name: "Sergei M.", role: "Homeowner", service: "Boiler Repair", avatar: "SM", color: "#4B5563", textColor: "#FFFFFF", rating: 5, text: "Three cold showers before calling. Their plumber found a broken thermostat in 15 minutes that two other companies missed. Honest, fast, cheaper than expected.", result: "Hot water restored same day" },
  { name: "Evelin V.", role: "Property Manager", service: "Ongoing Maintenance", avatar: "EV", color: "#059669", textColor: "#FFFFFF", rating: 5, text: "We manage 12 apartments and SwiftFix Pro handles all maintenance calls. Fast, reliable, tenants are happy. Best decision for our property portfolio.", result: "12 apartments, zero complaints" },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (d: number) => { setDir(d); setCurrent((c) => (c + d + testimonials.length) % testimonials.length); };
  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-28 bg-[#F2F1EE]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#FFE600] text-[#0A0A0A] text-xs font-extrabold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-5">
            Real Reviews
          </div>
          <h2 className="text-5xl lg:text-6xl font-extrabold text-[#0A0A0A] mb-4" style={{ letterSpacing: "-0.03em" }}>
            500+ Happy Clients.
          </h2>
          <p className="text-[#6B6860] text-lg font-medium">Real results. Verified testimonials. Every single one.</p>
        </motion.div>

        {/* Featured */}
        <div className="grid lg:grid-cols-3 gap-5 mb-6">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={current}
              custom={dir}
              initial={{ opacity: 0, x: dir * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -50 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-2 bg-white rounded-3xl p-8 lg:p-10 border border-[#E8E6E1] relative"
            >
              <Quote size={48} className="text-[#FFE600] mb-4" />
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-[#FFE600] text-[#FFE600]" />
                ))}
              </div>
              <blockquote className="text-[#1A1A18] text-xl lg:text-2xl font-semibold leading-relaxed mb-8">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-sm flex-shrink-0"
                    style={{ background: t.color, color: t.textColor }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-extrabold text-[#0A0A0A]">{t.name}</p>
                    <p className="text-[#6B6860] text-sm font-medium">{t.role} · {t.service}</p>
                  </div>
                </div>
                <div className="bg-[#FFE600] rounded-2xl px-4 py-2">
                  <p className="text-[#0A0A0A] text-xs font-extrabold">✅ {t.result}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Side cards */}
          <div className="flex flex-col gap-4">
            {testimonials.filter((_, i) => i !== current).slice(0, 2).map((item) => (
              <button
                key={item.name}
                onClick={() => { const idx = testimonials.indexOf(item); setDir(idx > current ? 1 : -1); setCurrent(idx); }}
                className="bg-white rounded-3xl p-5 text-left border border-[#E8E6E1] hover:border-[#FFE600] transition-all duration-200 group hover:-translate-y-1"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} className="fill-[#FFE600] text-[#FFE600]" />)}
                </div>
                <p className="text-[#6B6860] text-sm line-clamp-3 mb-3 font-medium group-hover:text-[#1A1A18] transition-colors">
                  &ldquo;{item.text}&rdquo;
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold" style={{ background: item.color, color: item.textColor }}>
                    {item.avatar}
                  </div>
                  <div>
                    <p className="text-[#0A0A0A] text-xs font-extrabold">{item.name}</p>
                    <p className="text-[#6B6860] text-xs">{item.service}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDir(i > current ? 1 : -1); setCurrent(i); }}
                className={`rounded-full transition-all duration-300 ${i === current ? "w-8 h-3 bg-[#FFE600]" : "w-3 h-3 bg-[#E8E6E1] hover:bg-[#0A0A0A]"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            {[[-1, ChevronLeft], [1, ChevronRight]].map(([d, Icon]: any) => (
              <motion.button key={d} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => go(d)}
                className="w-10 h-10 rounded-xl bg-white border border-[#E8E6E1] hover:border-[#FFE600] hover:bg-[#FFE600] flex items-center justify-center text-[#6B6860] hover:text-[#0A0A0A] transition-all"
              >
                <Icon size={18} />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Rating summary */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: "4.9/5", label: "Google Rating", sub: "340+ reviews" },
            { value: "500+", label: "Projects Done", sub: "Across the city" },
            { value: "98%", label: "Would Recommend", sub: "Post-job survey" },
            { value: "0", label: "Unresolved Issues", sub: "All complaints resolved" },
          ].map((s) => (
            <div key={s.label} className="bg-[#0A0A0A] rounded-3xl p-5 text-center">
              <div className="font-extrabold text-3xl text-[#FFE600] mb-1" style={{ letterSpacing: "-0.02em" }}>{s.value}</div>
              <div className="text-white/70 text-sm font-bold mb-0.5">{s.label}</div>
              <div className="text-white/30 text-xs">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
