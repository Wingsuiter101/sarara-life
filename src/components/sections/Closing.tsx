import { Section } from "./Section";
import { publicUrl } from "@/lib/utils";

export function Closing() {
  return (
    <Section className="bg-[#1a1a1a] flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img 
          src={publicUrl("/end.png")} 
          alt="Roadtrip End" 
          className="w-full h-full object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/80 to-transparent"></div>
      </div>

      <div className="z-10 text-center px-8 max-w-5xl">
        <h2 className="text-3xl md:text-5xl font-sans font-light text-white/80 italic mb-12">
          "The destination was never the point."
        </h2>
        <h1 className="text-7xl md:text-9xl font-display font-bold uppercase tracking-tighter text-[#f4f1ea] mb-8 leading-none">
          Sarara <span className="text-amber-500">Life</span>
        </h1>
        
        <div className="mt-16 flex flex-col items-center gap-6">
          <p className="text-sm font-display uppercase tracking-widest text-white/50">
            Development / Financing / Platform Partnership Opportunity
          </p>
          <button className="border border-amber-500 px-8 py-3 text-amber-500 font-display uppercase tracking-widest hover:bg-amber-500 hover:text-[#1a1a1a] transition-colors duration-300">
            Start the Journey
          </button>
        </div>
      </div>
    </Section>
  );
}
