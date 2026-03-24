"use client";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const plans = [
  { emoji: "🔩", title: "Plumbing", desc: "From repairs to full installs", from: "€49", unit: "small repair", popular: false,
    features: ["Free inspection & diagnosis", "Transparent quote upfront", "Pay only after completion", "12-month work guarantee", "24/7 emergency callout"] },
  { emoji: "⚡", title: "Electrical", desc: "Certified. Safe. No shortcuts.", from: "€59", unit: "standard job", popular: true,
    features: ["Free electrical inspection", "Clear itemised quote", "Certified technicians only", "Safety certificate issued", "24-month work guarantee"] },
  { emoji: "🏗️", title: "Renovation", desc: "Custom scope. Fixed price.", from: "Custom", unit: "per project", popular: false,
    features: ["Free on-site assessment", "Detailed project proposal", "Fixed-price contracts", "Weekly progress updates", "2-year renovation guarantee"] },
  { emoji: "🧹", title: "Cleaning", desc: "Priced by size & scope", from: "€79", unit: "standard apartment", popular: false,
    features: ["Free quote by size & scope", "All equipment provided", "Eco-friendly products", "One-off or regular plans", "Satisfaction guarantee"] },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#FFE600] text-[#0A0A0A] text-xs font-extrabold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-5">
            Pricing
          </div>
          <h2 className="text-5xl lg:text-6xl font-extrabold text-[#0A0A0A] mb-4" style={{ letterSpacing: "-0.03em" }}>
            Honest prices.<br />No surprises.
          </h2>
          <p className="text-[#6B6860] text-lg font-medium max-w-md mx-auto">
            Every job is quoted individually — but here&apos;s what to expect. Written quote always before work starts.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className={`relative rounded-3xl overflow-hidden transition-all duration-300 ${
                plan.popular
                  ? "bg-[#0A0A0A] shadow-2xl shadow-black/20"
                  : "bg-white border border-[#E8E6E1] hover:border-[#FFE600] hover:shadow-xl hover:shadow-black/5"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FFE600]" />
              )}
              {plan.popular && (
                <div className="absolute top-4 right-4 bg-[#FFE600] text-black text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wide">
                  Popular
                </div>
              )}

              <div className={`p-6 border-b ${plan.popular ? "border-white/10" : "border-[#E8E6E1]"}`}>
                <div className="text-4xl mb-4">{plan.emoji}</div>
                <h3 className={`font-extrabold text-xl mb-1 ${plan.popular ? "text-white" : "text-[#0A0A0A]"}`}>{plan.title}</h3>
                <p className={`text-sm mb-4 font-medium ${plan.popular ? "text-white/40" : "text-[#6B6860]"}`}>{plan.desc}</p>
                <div className={`font-extrabold text-3xl ${plan.popular ? "text-[#FFE600]" : "text-[#0A0A0A]"}`} style={{ letterSpacing: "-0.02em" }}>
                  {plan.from}
                </div>
                <p className={`text-xs mt-0.5 font-medium ${plan.popular ? "text-white/30" : "text-[#6B6860]"}`}>/ {plan.unit}</p>
              </div>

              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${plan.popular ? "bg-[#FFE600]" : "bg-[#FFE600]"}`}>
                        <Check size={9} className="text-black" strokeWidth={3.5} />
                      </div>
                      <span className={`text-sm font-medium ${plan.popular ? "text-white/60" : "text-[#6B6860]"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl font-extrabold text-sm transition-all duration-200 group ${
                    plan.popular
                      ? "bg-[#FFE600] text-black hover:bg-yellow-300"
                      : "bg-[#0A0A0A] text-white hover:bg-black"
                  }`}
                >
                  Get Free Quote
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-[#6B6860] text-sm mt-8 font-medium">
          Final cost depends on scope and materials. Written quote always provided before work begins. No deposit required.
        </p>
      </div>
    </section>
  );
}
