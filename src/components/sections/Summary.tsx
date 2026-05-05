import { Section } from "./Section";

export function Summary() {
  return (
    <Section className="bg-[#1a1a1a] flex items-center justify-center px-16 md:px-32 relative">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=2070&auto=format&fit=crop" 
          alt="Finance Summary" 
          className="w-full h-full object-cover grayscale opacity-10 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/80 to-transparent"></div>
      </div>

      <div className="z-10 w-full max-w-5xl">
        <div className="text-center mb-16">
          <h3 className="text-amber-500 font-display tracking-[0.2em] uppercase text-sm mb-4">
            Financial Summary
          </h3>
          <h2 className="text-5xl md:text-7xl font-display uppercase leading-none text-[#f4f1ea]">
            The Bottom Line
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Expenses */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-sm backdrop-blur-sm">
            <h4 className="text-white font-display uppercase tracking-widest text-lg mb-6 flex items-center gap-4">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              Investment
            </h4>
            <div className="space-y-4 text-lg font-light text-white/70">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Production Budget</span>
                <span className="font-display text-white">40,00,000</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Marketing Budget</span>
                <span className="font-display text-white">10,00,000</span>
              </div>
              <div className="flex justify-between pt-4">
                <span className="text-white font-display uppercase">Total Budget</span>
                <span className="font-display text-2xl text-white">50,00,000</span>
              </div>
            </div>
          </div>

          {/* Revenue */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-sm backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full"></div>
            <h4 className="text-white font-display uppercase tracking-widest text-lg mb-6 flex items-center gap-4">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Returns (90 Days)
            </h4>
            <div className="space-y-4 text-lg font-light text-white/70">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>30-Day Value</span>
                <span className="font-display text-white">23,95,000</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>60-Day Cumulative</span>
                <span className="font-display text-white">43,49,800</span>
              </div>
              <div className="flex justify-between pt-4">
                <span className="text-white font-display uppercase">90-Day Cumulative</span>
                <span className="font-display text-2xl text-green-400">61,86,000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Upside */}
        <div className="mt-12 bg-amber-500/10 border border-amber-500/30 p-8 rounded-sm text-center">
          <div className="text-sm font-display uppercase tracking-widest text-amber-500 mb-2">Net Modeled Upside by Day 90</div>
          <div className="text-4xl md:text-6xl font-display text-amber-500">
            NPR 11,86,000
          </div>
          <div className="text-sm font-light text-white/50 mt-2">Above total budget</div>
        </div>
      </div>
    </Section>
  );
}
