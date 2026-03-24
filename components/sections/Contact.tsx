"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const contactItems = [
  { icon: Phone, label: "Emergency Hotline", value: "+372 1234 5678", sub: "Real people answer 24/7", href: "tel:+37212345678" },
  { icon: Mail, label: "Email Us", value: "hello@torudeabi24.ee", sub: "Quotes & non-urgent requests", href: "mailto:hello@torudeabi24.ee" },
  { icon: MapPin, label: "Service Area", value: "Tallinn & surroundings", sub: "Under 60 min response time" },
  { icon: Clock, label: "Working Hours", value: "24 / 7 / 365", sub: "Including bank holidays" },
];

const services = [
  "🔩 Plumbing — Emergency Repair", "🔩 Plumbing — Installation",
  "⚡ Electrical — Emergency Repair", "⚡ Electrical — Rewiring",
  "🏗️ Renovation — Bathroom / Kitchen", "🏗️ Renovation — Full Apartment",
  "🧹 Cleaning — Deep / Post-Renovation", "🧹 Cleaning — Regular",
  "❓ Not Sure — Need Advice",
];

const urgency = [
  "🚨 Emergency — Need help now",
  "📅 Same day preferred",
  "🗓️ Within a few days",
  "📋 Planning ahead / getting a quote",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 bg-[#0A0A0A] relative overflow-hidden">
      {/* Yellow circle decoration */}
      <div className="absolute -top-32 -left-32 w-64 h-64 rounded-full bg-[#FFE600]/10 pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#FFE600]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-[#FFE600] text-[#0A0A0A] text-xs font-extrabold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-5">
            Get In Touch
          </div>
          <h2 className="text-5xl lg:text-6xl font-extrabold text-white mb-4" style={{ letterSpacing: "-0.03em" }}>
            Request Your<br />Free Quote
          </h2>
          <p className="text-white/50 text-lg max-w-md font-medium">
            Fill the form or call directly. We respond within 30 minutes — guaranteed.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {contactItems.map((item) => (
              <div key={item.label} className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 flex gap-4 items-start hover:border-[#FFE600]/40 transition-all">
                <div className="w-11 h-11 rounded-xl bg-[#FFE600] flex items-center justify-center flex-shrink-0">
                  <item.icon size={17} className="text-black" />
                </div>
                <div>
                  <p className="text-white/35 text-xs font-bold uppercase tracking-widest mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-white font-bold text-sm hover:text-[#FFE600] transition-colors block">{item.value}</a>
                  ) : (
                    <p className="text-white font-bold text-sm">{item.value}</p>
                  )}
                  <p className="text-white/30 text-xs font-medium">{item.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/[0.04] border border-white/[0.08] rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center gap-5"
              >
                <div className="w-20 h-20 rounded-full bg-[#FFE600] flex items-center justify-center">
                  <CheckCircle size={36} className="text-black" />
                </div>
                <h3 className="font-extrabold text-2xl text-white">Request Sent!</h3>
                <p className="text-white/50 text-center max-w-sm font-medium">We&apos;ve received your request and will call you within 30 minutes.</p>
                <a href="tel:+37212345678" className="flex items-center gap-2 bg-[#FFE600] text-black font-extrabold px-6 py-3 rounded-2xl hover:bg-yellow-300 transition-colors">
                  <Phone size={16} /> Call Now Instead
                </a>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 space-y-5 border border-[#E8E6E1]">
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { label: "Your Name", type: "text", placeholder: "John Smith", required: true },
                    { label: "Phone Number", type: "tel", placeholder: "+372 xxxx xxxx", required: true },
                  ].map((f) => (
                    <div key={f.label} className="flex flex-col gap-1.5">
                      <label className="text-[#0A0A0A] text-xs font-extrabold uppercase tracking-widest">{f.label}</label>
                      <input type={f.type} placeholder={f.placeholder} required={f.required}
                        className="bg-[#F2F1EE] border border-[#E8E6E1] text-[#0A0A0A] placeholder-[#6B6860] px-4 py-3 rounded-2xl focus:outline-none focus:border-[#FFE600] focus:bg-[#FFFCE0] transition-all text-sm font-medium" />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#0A0A0A] text-xs font-extrabold uppercase tracking-widest">Email Address</label>
                  <input type="email" placeholder="your@email.com"
                    className="bg-[#F2F1EE] border border-[#E8E6E1] text-[#0A0A0A] placeholder-[#6B6860] px-4 py-3 rounded-2xl focus:outline-none focus:border-[#FFE600] focus:bg-[#FFFCE0] transition-all text-sm font-medium" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { label: "Service Required", opts: services },
                    { label: "Urgency Level", opts: urgency },
                  ].map((f) => (
                    <div key={f.label} className="flex flex-col gap-1.5">
                      <label className="text-[#0A0A0A] text-xs font-extrabold uppercase tracking-widest">{f.label}</label>
                      <select required className="bg-[#F2F1EE] border border-[#E8E6E1] text-[#0A0A0A] px-4 py-3 rounded-2xl focus:outline-none focus:border-[#FFE600] transition-all text-sm font-medium appearance-none">
                        <option value="" disabled selected>Select...</option>
                        {f.opts.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#0A0A0A] text-xs font-extrabold uppercase tracking-widest">Describe Your Problem</label>
                  <textarea rows={4} placeholder="Tell us what's happening — the more detail, the better..."
                    className="bg-[#F2F1EE] border border-[#E8E6E1] text-[#0A0A0A] placeholder-[#6B6860] px-4 py-3 rounded-2xl focus:outline-none focus:border-[#FFE600] focus:bg-[#FFFCE0] transition-all text-sm font-medium resize-none" />
                </div>
                <motion.button
                  type="submit" disabled={loading}
                  whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2.5 bg-[#FFE600] hover:bg-yellow-300 disabled:opacity-70 text-black font-extrabold text-base py-4 rounded-2xl transition-colors"
                >
                  {loading ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" /> : <Send size={18} />}
                  {loading ? "Sending..." : "Send Request — Reply in 30 Min"}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
