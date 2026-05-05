import { Section } from "./Section";
import { MapPin, ArrowRight } from "lucide-react";

export function Hook() {
  return (
    <Section className="bg-[#1a1a1a] flex items-center px-16 md:px-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full h-full items-center">
        <div className="z-10 max-w-2xl">
          <div className="flex items-center gap-4 text-amber-500 mb-8 font-display tracking-widest uppercase text-sm">
            <MapPin size={16} />
            <span>The Premise</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-display uppercase leading-[1.1] mb-8 text-[#f4f1ea]">
            Escaping Kathmandu.<br/>
            <span className="text-white/40">Chasing freedom.</span>
          </h2>
          <p className="text-lg md:text-xl font-sans font-light text-white/70 leading-relaxed">
            Five young friends escape Kathmandu in a rugged old Land Rover, chasing music, freedom, and unresolved emotions on a road trip to Pokhara—only to discover that the journey changes them more than the destination ever could.
          </p>
          
          <div className="mt-12 flex items-center gap-6 text-sm font-display uppercase tracking-widest text-white/50">
            <div className="flex items-center gap-2">
              <span className="text-white">Kathmandu</span>
            </div>
            <div className="h-[1px] w-16 bg-white/20 relative">
              <ArrowRight size={14} className="absolute -right-2 -top-[6px] text-amber-500" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white">Pokhara</span>
            </div>
          </div>
        </div>
        
        <div className="relative h-[60vh] w-full rounded-sm overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1519055548599-6d4d129508c4?q=80&w=2070&auto=format&fit=crop" 
            alt="Kathmandu to Pokhara" 
            className="w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] to-transparent"></div>
        </div>
      </div>
    </Section>
  );
}
