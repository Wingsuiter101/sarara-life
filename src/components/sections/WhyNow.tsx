import { Section } from "./Section";

export function WhyNow() {
  return (
    <Section className="bg-[#2d2d2d] flex flex-col justify-center px-16 md:px-32 relative">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1950&auto=format&fit=crop" 
          alt="Youth Culture" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#2d2d2d]"></div>
      </div>

      <div className="z-10 max-w-3xl">
        <h3 className="text-amber-500 font-display tracking-[0.2em] uppercase text-sm mb-6">
          Why This Show / Why Now
        </h3>
        <h2 className="text-5xl md:text-7xl font-display uppercase leading-none mb-12 text-[#f4f1ea]">
          A Youth-First<br/>
          <span className="text-[#2a6f8a]">Nepali Original IP</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h4 className="text-xl font-display uppercase mb-4 text-white">Emotionally Local, Globally Watchable</h4>
            <p className="text-white/60 font-light leading-relaxed">
              Sarara Life represents modern Nepali youth—free, confused, expressive, and searching for meaning. It bridges local cultural nuances with universal themes of friendship, romance, and self-discovery.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-display uppercase mb-4 text-white">Highly Streamable Format</h4>
            <p className="text-white/60 font-light leading-relaxed">
              With 5 episodes (30-40 mins each) and an integrated music strategy, the format is designed for binge-watching and cross-platform virality.
            </p>
          </div>
        </div>

        <div className="mt-16 flex gap-8">
          <div className="border-l border-amber-500 pl-6">
            <div className="text-4xl font-display text-white mb-1">65%</div>
            <div className="text-xs uppercase tracking-widest text-white/40 font-display">Gen Z Audience Target</div>
          </div>
          <div className="border-l border-[#2a6f8a] pl-6">
            <div className="text-4xl font-display text-white mb-1">5</div>
            <div className="text-xs uppercase tracking-widest text-white/40 font-display">Viral Anthems</div>
          </div>
        </div>
      </div>
    </Section>
  );
}
