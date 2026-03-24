"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, X, MessageCircle } from "lucide-react";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
        >
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="bg-white border border-[#E8E6E1] rounded-2xl p-4 w-64 shadow-2xl shadow-black/10"
              >
                <p className="font-extrabold text-[#0A0A0A] text-sm mb-1">Need help now?</p>
                <p className="text-[#6B6860] text-xs font-medium mb-4">We respond in under 60 minutes.</p>
                <div className="flex flex-col gap-2">
                  <a href="tel:+37212345678" className="flex items-center gap-2 bg-[#FFE600] text-black font-extrabold text-sm py-2.5 px-4 rounded-xl hover:bg-yellow-300 transition-colors">
                    <Phone size={14} /> Call Emergency Line
                  </a>
                  <a href="#contact" onClick={() => setExpanded(false)} className="flex items-center gap-2 bg-[#F2F1EE] border border-[#E8E6E1] text-[#0A0A0A] text-sm font-bold py-2.5 px-4 rounded-xl hover:bg-[#E8E6E1] transition-colors">
                    <MessageCircle size={14} /> Send a Message
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <motion.button
            whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}
            onClick={() => setExpanded(!expanded)}
            className="w-14 h-14 rounded-full bg-[#FFE600] flex items-center justify-center shadow-xl shadow-yellow-400/40 relative"
          >
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-white animate-pulse" />
            {expanded ? <X size={20} className="text-black" /> : <Phone size={20} className="text-black" />}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
