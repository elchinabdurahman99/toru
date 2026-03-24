import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/[0.06]">
      {/* Yellow top strip */}
      <div className="h-1.5 bg-[#FFE600]" />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link href="/">
              <Image src="/logo.png" alt="ToruDeabi24" width={150} height={38} className="h-9 w-auto mb-5" />
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6 font-medium">
              Professional home services. Available 24/7. Certified technicians. Guaranteed work.
            </p>
            <div className="flex gap-3">
              {["FB", "IG", "TW"].map((s) => (
                <div key={s} className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/40 text-xs font-extrabold hover:border-[#FFE600] hover:text-[#FFE600] transition-colors cursor-pointer">
                  {s}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-extrabold text-white text-sm mb-5 uppercase tracking-widest">Services</h4>
            <ul className="space-y-3">
              {["Plumbing", "Electrical", "Renovation", "Cleaning", "Emergency 24/7"].map((s) => (
                <li key={s}><a href="#services" className="text-white/40 hover:text-[#FFE600] text-sm font-medium transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-white text-sm mb-5 uppercase tracking-widest">Company</h4>
            <ul className="space-y-3">
              {["About Us", "How It Works", "Reviews", "Pricing", "Contact"].map((s) => (
                <li key={s}><a href="#" className="text-white/40 hover:text-[#FFE600] text-sm font-medium transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-white text-sm mb-5 uppercase tracking-widest">Contact</h4>
            <div className="space-y-4">
              {[
                { icon: Phone, label: "+372 1234 5678", sub: "24/7 Emergency", href: "tel:+37212345678" },
                { icon: Mail, label: "hello@torudeabi24.ee", sub: "Email anytime", href: "mailto:hello@torudeabi24.ee" },
                { icon: MapPin, label: "Tallinn, Estonia", sub: "Full coverage area" },
                { icon: Clock, label: "24/7 Available", sub: "Including holidays" },
              ].map(({ icon: Icon, label, sub, href }) => (
                <div key={label} className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-lg bg-[#FFE600]/10 border border-[#FFE600]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={13} className="text-[#FFE600]" />
                  </div>
                  <div>
                    {href ? <a href={href} className="text-white/70 hover:text-[#FFE600] text-sm font-bold transition-colors block">{label}</a>
                      : <span className="text-white/70 text-sm font-bold block">{label}</span>}
                    <span className="text-white/30 text-xs font-medium">{sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs font-medium">© 2025 ToruDeabi24. All rights reserved. Registered in Estonia.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((t) => (
              <a key={t} href="#" className="text-white/25 hover:text-[#FFE600] text-xs font-medium transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
