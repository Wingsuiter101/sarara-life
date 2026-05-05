import { Section } from "./Section";
import { publicUrl } from "@/lib/utils";

export function ROI() {
  return (
    <Section className="bg-[#1a1a1a] flex items-center px-16 md:px-32">
      <div className="w-full flex gap-16 items-center">
        <div className="w-1/2 relative h-[70vh] rounded-sm overflow-hidden group">
          <img src={publicUrl("/beyond-season.jpg")} alt="Future" className="w-full h-full object-cover grayscale opacity-60 group-hover:scale-105 transition-transform duration-1000" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent"></div>
          
          <div className="absolute bottom-12 left-12 right-12">
            <div className="text-sm font-display uppercase tracking-widest text-amber-500 mb-2">The Upside</div>
            <h4 className="text-3xl font-display uppercase text-white leading-none">A Multi-Revenue Franchise</h4>
          </div>
        </div>

        <div className="w-1/2">
          <h3 className="text-[#2a6f8a] font-display tracking-[0.2em] uppercase text-sm mb-6">
            ROI Story
          </h3>
          <h2 className="text-4xl md:text-6xl font-display uppercase leading-[1.1] mb-8 text-[#f4f1ea]">
            Beyond <br/>
            <span className="text-white/40">Season One</span>
          </h2>
          <p className="text-lg font-sans font-light text-white/70 leading-relaxed mb-12">
            How a moderate-budget youth IP becomes a cultural and commercial franchise. The initial investment builds the world; the upside is in the expansion.
          </p>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-white font-display uppercase tracking-widest text-sm mb-2 border-b border-white/20 pb-2">Season 2</h4>
              <p className="text-xs font-light text-white/50">Established audience lowers CAC. Higher licensing leverage.</p>
            </div>
            <div>
              <h4 className="text-white font-display uppercase tracking-widest text-sm mb-2 border-b border-white/20 pb-2">Soundtrack</h4>
              <p className="text-xs font-light text-white/50">Live performances, acoustic albums, and festival appearances.</p>
            </div>
            <div>
              <h4 className="text-white font-display uppercase tracking-widest text-sm mb-2 border-b border-white/20 pb-2">Brand Collabs</h4>
              <p className="text-xs font-light text-white/50">Apparel lines, vehicle partnerships, beverage sponsorships.</p>
            </div>
            <div>
              <h4 className="text-white font-display uppercase tracking-widest text-sm mb-2 border-b border-white/20 pb-2">Travel</h4>
              <p className="text-xs font-light text-white/50">"Sarara Route" tourism packages and experiential marketing.</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
