import { Section } from "./Section";

export function Revenue() {
  return (
    <Section className="bg-[#f4f1ea] text-[#1a1a1a] flex flex-col justify-center px-16 md:px-32">
      <div className="mb-12 flex justify-between items-end">
        <div>
          <h3 className="text-amber-600 font-display tracking-[0.2em] uppercase text-sm mb-4">
            30 / 60 / 90 Day Revenue Ramp
          </h3>
          <h2 className="text-4xl md:text-5xl font-display uppercase leading-none">
            Acquire → Retain → Extend
          </h2>
        </div>
        <p className="text-sm font-light text-black/60 max-w-sm text-right">
          Based on a DGO model with a blended monthly subscriber value of NPR 299.
        </p>
      </div>

      <div className="flex gap-6 h-[50vh] items-end">
        {/* Day 30 */}
        <div className="flex-1 flex flex-col justify-end h-full group">
          <div className="bg-amber-600/10 p-6 rounded-t-sm h-[40%] flex flex-col justify-between border-t-4 border-amber-600 transition-all duration-500 group-hover:bg-amber-600/20">
            <div>
              <h4 className="text-2xl font-display uppercase mb-2">Day 0–30</h4>
              <p className="text-xs font-display uppercase tracking-widest text-amber-600 mb-4">Acquire</p>
              <div className="space-y-2 text-sm font-light text-black/70">
                <div className="flex justify-between"><span>New Subs (5k)</span><span>14,95,000</span></div>
                <div className="flex justify-between"><span>Launch Sponsor</span><span>7,00,000</span></div>
                <div className="flex justify-between"><span>Promo Partner</span><span>2,00,000</span></div>
              </div>
            </div>
            <div className="border-t border-amber-600/20 pt-4 mt-4">
              <div className="text-xs font-display uppercase tracking-wider text-black/40">30-Day Value</div>
              <div className="text-xl font-display text-amber-600">NPR 23,95,000</div>
            </div>
          </div>
        </div>

        {/* Day 60 */}
        <div className="flex-1 flex flex-col justify-end h-full group">
          <div className="bg-[#2a6f8a]/10 p-6 rounded-t-sm h-[70%] flex flex-col justify-between border-t-4 border-[#2a6f8a] transition-all duration-500 group-hover:bg-[#2a6f8a]/20">
            <div>
              <h4 className="text-2xl font-display uppercase mb-2">Day 31–60</h4>
              <p className="text-xs font-display uppercase tracking-widest text-[#2a6f8a] mb-4">Retain</p>
              <div className="space-y-2 text-sm font-light text-black/70">
                <div className="flex justify-between"><span>Retained Subs (3k)</span><span>8,97,000</span></div>
                <div className="flex justify-between"><span>New Buzz Subs (2.2k)</span><span>6,57,800</span></div>
                <div className="flex justify-between"><span>Secondary Sponsor</span><span>4,00,000</span></div>
              </div>
            </div>
            <div className="border-t border-[#2a6f8a]/20 pt-4 mt-4">
              <div className="text-xs font-display uppercase tracking-wider text-black/40">60-Day Cumulative</div>
              <div className="text-xl font-display text-[#2a6f8a]">NPR 43,49,800</div>
            </div>
          </div>
        </div>

        {/* Day 90 */}
        <div className="flex-1 flex flex-col justify-end h-full group">
          <div className="bg-[#ff00ff]/10 p-6 rounded-t-sm h-[100%] flex flex-col justify-between border-t-4 border-[#ff00ff] transition-all duration-500 group-hover:bg-[#ff00ff]/20">
            <div>
              <h4 className="text-2xl font-display uppercase mb-2">Day 61–90</h4>
              <p className="text-xs font-display uppercase tracking-widest text-[#ff00ff] mb-4">Extend</p>
              <div className="space-y-2 text-sm font-light text-black/70">
                <div className="flex justify-between"><span>Retained Subs (2.1k)</span><span>6,27,900</span></div>
                <div className="flex justify-between"><span>Long-tail Subs (1.7k)</span><span>5,08,300</span></div>
                <div className="flex justify-between"><span>Brand/Youth Partner</span><span>4,50,000</span></div>
                <div className="flex justify-between"><span>Music/Social Value</span><span>2,50,000</span></div>
              </div>
            </div>
            <div className="border-t border-[#ff00ff]/20 pt-4 mt-4">
              <div className="text-xs font-display uppercase tracking-wider text-black/40">90-Day Cumulative</div>
              <div className="text-xl font-display text-[#ff00ff]">NPR 61,86,000</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
