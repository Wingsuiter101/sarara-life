"use client";

import { Section } from "./Section";
import { motion } from "framer-motion";
import { publicUrl } from "@/lib/utils";

export function Hero() {
  return (
    <Section className="bg-[#1a1a1a] flex items-center justify-center">
      {/* Background Image with Parallax / Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img 
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
          src={publicUrl("/cover.png")} 
          alt="Roadtrip" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a1a1a]/50 to-[#1a1a1a]"></div>
      </div>

      <div className="z-10 text-center px-8 max-w-5xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-amber-500 font-display tracking-[0.3em] uppercase text-sm md:text-lg mb-6"
        >
          Youth Travel Drama / Musical Series from Nepal
        </motion.h2>
        
        <div className="overflow-hidden mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-9xl font-display font-bold uppercase tracking-tighter text-[#f4f1ea] leading-none"
          >
            Sarara <span className="text-amber-500">Life</span>
          </motion.h1>
        </div>

        <motion.p 
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 1.5 }}
          className="text-xl md:text-3xl font-sans font-light text-white/80 italic"
        >
          "Five friends. One road. No rules."
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-xs uppercase tracking-widest font-display">Scroll to begin the journey</span>
          <motion.div 
            animate={{ height: ["0px", "48px", "0px"], y: [0, 0, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] bg-gradient-to-b from-amber-500 to-transparent origin-top"
          ></motion.div>
        </motion.div>
      </div>
    </Section>
  );
}
