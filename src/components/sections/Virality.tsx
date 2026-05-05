import { Section } from "./Section";
import { Smartphone, Music, Camera, Users } from "lucide-react";

export function Virality() {
  return (
    <Section className="bg-[#1a1a1a] flex flex-col justify-center px-16 md:px-32 relative">
      <div className="absolute inset-0 z-0 opacity-10">
        <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop" alt="Social Media" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] to-transparent"></div>
      </div>

      <div className="z-10 w-full flex gap-16 items-center">
        <div className="w-1/2">
          <h3 className="text-[#ff00ff] font-display tracking-[0.2em] uppercase text-sm mb-6">
            Virality Model
          </h3>
          <h2 className="text-4xl md:text-6xl font-display uppercase leading-[1.1] mb-8 text-[#f4f1ea]">
            Engineered for <br/>
            <span className="text-white/40">the Algorithm</span>
          </h2>
          <p className="text-lg font-sans font-light text-white/70 leading-relaxed mb-12">
            The show isn't just watched; it's participated in. We are building a polished, semi-speculative marketing model that turns viewers into co-creators.
          </p>
        </div>

        <div className="w-1/2 grid grid-cols-2 gap-6">
          <div className="bg-white/5 border border-white/10 p-6 rounded-sm backdrop-blur-sm hover:bg-white/10 transition-colors">
            <Music className="text-[#ff00ff] mb-4" size={24} />
            <h4 className="text-lg font-display uppercase text-white mb-2">Song Hooks</h4>
            <p className="text-xs font-light text-white/50">15-second emotional hooks designed specifically for TikTok/Reels trends.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-sm backdrop-blur-sm hover:bg-white/10 transition-colors">
            <Smartphone className="text-amber-500 mb-4" size={24} />
            <h4 className="text-lg font-display uppercase text-white mb-2">Ship Edits</h4>
            <p className="text-xs font-light text-white/50">High-tension emotional scenes cut specifically for fan-made romance edits.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-sm backdrop-blur-sm hover:bg-white/10 transition-colors">
            <Camera className="text-[#2a6f8a] mb-4" size={24} />
            <h4 className="text-lg font-display uppercase text-white mb-2">Outfit Looks</h4>
            <p className="text-xs font-light text-white/50">Fashion breakdowns of the characters' thrifted, indie, and roadtrip aesthetics.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-sm backdrop-blur-sm hover:bg-white/10 transition-colors">
            <Users className="text-white mb-4" size={24} />
            <h4 className="text-lg font-display uppercase text-white mb-2">Creator Collabs</h4>
            <p className="text-xs font-light text-white/50">"Roadtrip Challenge" and "Which Character Are You?" filters.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
