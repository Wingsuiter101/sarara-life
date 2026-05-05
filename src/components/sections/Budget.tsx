import { Section } from "./Section";

export function Budget() {
  return (
    <Section className="bg-[#1a1a1a] flex flex-col justify-center px-16 md:px-32 relative">
      <div className="absolute inset-0 z-0 opacity-5">
        <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2026&auto=format&fit=crop" alt="Accounting" className="w-full h-full object-cover" />
      </div>

      <div className="z-10 w-full flex gap-12 items-center">
        <div className="w-1/3">
          <h3 className="text-amber-500 font-display tracking-[0.2em] uppercase text-sm mb-6">
            Budget Breakdown
          </h3>
          <h2 className="text-4xl md:text-5xl font-display uppercase leading-none text-[#f4f1ea] mb-8">
            Production <br/>
            <span className="text-white/40">& Marketing</span>
          </h2>
          <p className="text-sm font-light text-white/50 leading-relaxed mb-8">
            A moderate-budget, high-concept approach. Total budget: NPR 50,00,000.
          </p>
          
          <div className="flex gap-4">
            <div className="flex-1 bg-white/5 border border-white/10 p-4 rounded-sm">
              <div className="text-xs text-white/50 uppercase tracking-widest font-display mb-1">Production</div>
              <div className="text-xl text-amber-500 font-display">40,00,000</div>
            </div>
            <div className="flex-1 bg-white/5 border border-white/10 p-4 rounded-sm">
              <div className="text-xs text-white/50 uppercase tracking-widest font-display mb-1">Marketing</div>
              <div className="text-xl text-[#2a6f8a] font-display">10,00,000</div>
            </div>
          </div>
        </div>

        <div className="w-2/3 grid grid-cols-2 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-sm p-6 backdrop-blur-sm">
            <h4 className="text-white font-display uppercase tracking-widest border-b border-white/10 pb-3 mb-4">Production (NPR)</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-white/70">Talent / Cast</span><span className="text-amber-500 font-display">12,00,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Director & Creative</span><span className="text-amber-500 font-display">3,00,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Writing & Pre-prod</span><span className="text-amber-500 font-display">2,50,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Production Crew</span><span className="text-amber-500 font-display">5,50,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Camera/Lights/Sound</span><span className="text-amber-500 font-display">3,75,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Travel/Stay/Food</span><span className="text-amber-500 font-display">4,25,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Art/Costume/Props</span><span className="text-amber-500 font-display">2,25,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Music (3 Originals, 2 Renditions)</span><span className="text-amber-500 font-display">2,00,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Post-production</span><span className="text-amber-500 font-display">2,50,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Others & Contingency</span><span className="text-amber-500 font-display">2,25,000</span></div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-sm p-6 backdrop-blur-sm">
            <h4 className="text-white font-display uppercase tracking-widest border-b border-white/10 pb-3 mb-4">Marketing (NPR)</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-white/70">Trailer / Promos</span><span className="text-[#2a6f8a] font-display">2,00,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Poster / Key Art</span><span className="text-[#2a6f8a] font-display">75,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Social Media Assets</span><span className="text-[#2a6f8a] font-display">1,00,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Influencer Seeding</span><span className="text-[#2a6f8a] font-display">2,00,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Music Launch</span><span className="text-[#2a6f8a] font-display">1,25,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Premiere / PR</span><span className="text-[#2a6f8a] font-display">1,50,000</span></div>
              <div className="flex justify-between"><span className="text-white/70">Paid Media / Ads</span><span className="text-[#2a6f8a] font-display">1,50,000</span></div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
