"use client";
import { Phone } from "lucide-react";

const items = [
  "🔧 24/7 Emergency Response",
  "⚡ Arrive in 60 Minutes",
  "🛡️ All Work Guaranteed",
  "✅ Pay After Completion",
  "🏆 500+ Satisfied Clients",
  "📞 Free Quote — Always",
];

export default function EmergencyBand() {
  const doubled = [...items, ...items];
  return (
    <div className="bg-[#0A0A0A] py-3.5 overflow-hidden relative">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 mx-8 text-white font-bold text-sm tracking-wide">
            {item}
            <span className="w-1 h-1 rounded-full bg-[#FFE600] opacity-60" />
          </span>
        ))}
      </div>
      <a
        href="tel:+37212345678"
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-[#FFE600] text-black font-extrabold text-xs px-4 py-1.5 rounded-full flex items-center gap-1.5 hover:scale-105 transition-transform z-10"
      >
        <Phone size={12} /> Call Now
      </a>
    </div>
  );
}
