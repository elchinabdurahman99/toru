"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
const links = [
  { label: "Services", href: "#services" },
  { label: "Emergency", href: "#emergency" },
  { label: "Why Us", href: "#why" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white border-b border-black/10 shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/">
            <Image src="/l.png" alt="ToruDeabi24" width={160} height={40} className="h-9 w-auto" />
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[#1A1A18] hover:text-[#0A0A0A] text-sm font-semibold tracking-wide uppercase transition-colors duration-200 relative group"
                >
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#FFE600] group-hover:w-full transition-all duration-200" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+37212345678"
              className="flex items-center gap-2 text-sm font-bold text-[#1A1A18] hover:text-black transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-[#FFE600] flex items-center justify-center">
                <Phone size={14} className="text-black" />
              </div>
              +372 1234 5678
            </a>
            <a
              href="#contact"
              className="bg-[#0A0A0A] hover:bg-black text-white font-bold text-sm px-5 py-2.5 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-black/20 hover:-translate-y-0.5 flex items-center gap-1.5"
            >
              Free Quote <ChevronRight size={14} />
            </a>
          </div>

          <button onClick={() => setOpen(true)} className="lg:hidden p-2 text-[#0A0A0A]">
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[100] bg-[#FAFAF8] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-black/10">
              <Image src="/logo.png" alt="ToruDeabi24" width={140} height={35} className="h-8 w-auto" />
              <button onClick={() => setOpen(false)} className="p-2 bg-black rounded-full text-white">
                <X size={18} />
              </button>
            </div>
            <div className="flex flex-col p-6 flex-1 gap-1">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => setOpen(false)}
                  className="text-[#0A0A0A] font-bold text-3xl py-4 border-b border-black/08 flex items-center justify-between group"
                >
                  {l.label}
                  <ChevronRight size={20} className="opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </motion.a>
              ))}
            </div>
            <div className="p-6 pb-10">
              <a
                href="tel:+37212345678"
                className="flex items-center justify-center gap-2 bg-[#FFE600] text-black font-bold text-lg py-4 rounded-2xl w-full"
              >
                <Phone size={18} /> Call Now — Free
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
