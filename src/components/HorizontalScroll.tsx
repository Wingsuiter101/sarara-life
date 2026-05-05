"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export function HorizontalScroll({ children }: { children: React.ReactNode }) {
  const targetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setScrollRange(containerRef.current.scrollWidth - window.innerWidth);
    }
    
    const handleResize = () => {
      if (containerRef.current) {
        setScrollRange(containerRef.current.scrollWidth - window.innerWidth);
      }
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [children]);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange]);
  const pathProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20, restDelta: 0.001 });

  const stops = [
    { name: "Kathmandu", progress: 0.05, cx: "5%", cy: "68%" },
    { name: "Naubise", progress: 0.25, cx: "25%", cy: "40%" },
    { name: "Muglin", progress: 0.5, cx: "50%", cy: "60%" },
    { name: "Bandipur", progress: 0.75, cx: "75%", cy: "30%" },
    { name: "Pokhara", progress: 0.98, cx: "95%", cy: "50%" },
  ];

  return (
    <section ref={targetRef} className="relative h-[1600vh] bg-[#1a1a1a]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        {/* Fixed Map Path Overlay */}
        <div className="absolute inset-0 z-20 pointer-events-none opacity-40 mix-blend-screen">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full absolute inset-0">
            <path 
              d="M -5,70 C 10,70 15,40 25,40 C 35,40 40,60 50,60 C 60,60 65,30 75,30 C 85,30 90,50 105,50"
              fill="none"
              stroke="#ffffff"
              strokeWidth="0.2"
              strokeDasharray="1 1"
              opacity="0.3"
            />
            <motion.path 
              d="M -5,70 C 10,70 15,40 25,40 C 35,40 40,60 50,60 C 60,60 65,30 75,30 C 85,30 90,50 105,50"
              fill="none"
              stroke="#d97736"
              strokeWidth="0.4"
              style={{ pathLength: pathProgress }}
            />
          </svg>

          {/* Map Stops */}
          {stops.map((stop, i) => (
            <div 
              key={i} 
              className="absolute flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2"
              style={{ left: stop.cx, top: stop.cy }}
            >
              <div className="relative flex items-center justify-center">
                <div className="w-3 h-3 rounded-full border border-white/30 bg-[#1a1a1a]"></div>
                <motion.div 
                  className="absolute inset-0 w-3 h-3 rounded-full bg-amber-500"
                  initial={{ scale: 0 }}
                  style={{ 
                    scale: useTransform(pathProgress, [stop.progress - 0.05, stop.progress], [0, 1]) 
                  }}
                />
              </div>
              <motion.span 
                className="absolute top-4 text-[10px] font-display uppercase tracking-widest text-white whitespace-nowrap drop-shadow-md"
                initial={{ opacity: 0, y: -10 }}
                style={{ 
                  opacity: useTransform(pathProgress, [stop.progress - 0.05, stop.progress], [0, 1]),
                  y: useTransform(pathProgress, [stop.progress - 0.05, stop.progress], [-10, 0])
                }}
              >
                {stop.name}
              </motion.span>
            </div>
          ))}
        </div>

        <motion.div ref={containerRef} style={{ x }} className="flex h-full z-10">
          {children}
        </motion.div>
      </div>

      {/* Progress Bar & Route Markers */}
      <div className="fixed bottom-8 left-12 right-12 z-50 flex flex-col gap-2 pointer-events-none">
        <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/40 font-display">
          <span>Start</span>
          <span>The Journey</span>
          <span>Destination</span>
        </div>
        <div className="h-[2px] bg-white/10 w-full relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#d97736]"
            style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
          />
        </div>
      </div>
    </section>
  );
}
