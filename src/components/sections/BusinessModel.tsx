import { Section } from "./Section";

export function BusinessModel() {
  return (
    <Section className="bg-[#2d2d2d] flex items-center px-16 md:px-32">
      <div className="w-full flex gap-16 items-center">
        <div className="w-1/2">
          <h3 className="text-amber-500 font-display tracking-[0.2em] uppercase text-sm mb-6">
            Business Model
          </h3>
          <h2 className="text-4xl md:text-6xl font-display uppercase leading-[1.1] mb-8 text-[#f4f1ea]">
            How The Show <br/>
            <span className="text-[#2a6f8a]">Earns</span>
          </h2>
          <p className="text-lg font-sans font-light text-white/70 leading-relaxed mb-12">
            A diversified revenue strategy that moves beyond traditional licensing, leveraging music, social, and brand alignment.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 border border-white/10 rounded-sm bg-white/5">
              <div className="text-3xl font-display text-amber-500 w-12 text-center">01</div>
              <div>
                <h4 className="text-white font-display uppercase tracking-widest text-sm">Subscription Revenue</h4>
                <p className="text-xs text-white/50">Exclusive rights to DGO</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 border border-white/10 rounded-sm bg-white/5">
              <div className="text-3xl font-display text-[#2a6f8a] w-12 text-center">02</div>
              <div>
                <h4 className="text-white font-display uppercase tracking-widest text-sm">Music Streaming</h4>
                <p className="text-xs text-white/50">Spotify/Apple Music royalties from 3 originals & 2 renditions</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 border border-white/10 rounded-sm bg-white/5">
              <div className="text-3xl font-display text-[#ff00ff] w-12 text-center">03</div>
              <div>
                <h4 className="text-white font-display uppercase tracking-widest text-sm">Sponsorships</h4>
                <p className="text-xs text-white/50">Organic vehicle, beverage, and apparel integrations</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 border border-white/10 rounded-sm bg-white/5">
              <div className="text-3xl font-display text-white w-12 text-center">04</div>
              <div>
                <h4 className="text-white font-display uppercase tracking-widest text-sm">Social Monetization</h4>
                <p className="text-xs text-white/50">YouTube ad revenue from BTS, music videos, and clips</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-1/2 h-[70vh] relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-[#2a6f8a]/20 rounded-sm mix-blend-screen"></div>
          <img src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=2070&auto=format&fit=crop" alt="Finance" className="w-full h-full object-cover rounded-sm grayscale opacity-40 mix-blend-luminosity" />
          
          {/* Abstract Chart Overlay */}
          <div className="absolute bottom-12 left-12 right-12 h-48 flex items-end justify-between gap-4">
            <div className="w-full bg-white/10 h-[30%] relative group"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-white/50 font-display opacity-0 group-hover:opacity-100 transition-opacity">Social</div></div>
            <div className="w-full bg-white/20 h-[50%] relative group"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-white/50 font-display opacity-0 group-hover:opacity-100 transition-opacity">Music</div></div>
            <div className="w-full bg-amber-500/60 h-[70%] relative group"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-amber-500 font-display opacity-0 group-hover:opacity-100 transition-opacity">Sponsors</div></div>
            <div className="w-full bg-[#2a6f8a]/80 h-[100%] relative group"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-[#2a6f8a] font-display opacity-0 group-hover:opacity-100 transition-opacity">Subscription</div></div>
          </div>
        </div>
      </div>
    </Section>
  );
}
