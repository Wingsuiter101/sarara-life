import { Section } from "./Section";
import { PlayCircle, Repeat, Share2, TrendingUp } from "lucide-react";

export function MusicStrategy() {
  return (
    <Section className="bg-[#2d2d2d] flex items-center px-16 md:px-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full items-center">
        <div>
          <h3 className="text-[#2a6f8a] font-display tracking-[0.2em] uppercase text-sm mb-6">
            Music Strategy
          </h3>
          <h2 className="text-4xl md:text-6xl font-display uppercase leading-[1.1] mb-8 text-[#f4f1ea]">
            The Viral <br/>
            <span className="text-white/40">Audio Flywheel</span>
          </h2>
          <p className="text-lg font-sans font-light text-white/70 leading-relaxed mb-12">
            One song per episode. Featuring 3 original anthems and 2 exclusive renditions of tracks by Sushant Ghimire (our protagonist). Designed for cross-platform virality across Reels, TikTok, and YouTube.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-amber-500">
                <PlayCircle size={20} />
              </div>
              <div>
                <div className="text-sm font-display uppercase text-white">Episode Drop</div>
                <div className="text-xs text-white/50">Song releases simultaneously on Spotify/Apple</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-[#2a6f8a]">
                <Share2 size={20} />
              </div>
              <div>
                <div className="text-sm font-display uppercase text-white">Creator Uptake</div>
                <div className="text-xs text-white/50">Micro-influencers seed the audio on TikTok/Reels</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-[#ff00ff]">
                <TrendingUp size={20} />
              </div>
              <div>
                <div className="text-sm font-display uppercase text-white">Fandom Growth</div>
                <div className="text-xs text-white/50">UGC edits, covers, and trend participation</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white">
                <Repeat size={20} />
              </div>
              <div>
                <div className="text-sm font-display uppercase text-white">Stream Conversion</div>
                <div className="text-xs text-white/50">Audio discovery drives viewers back to the series</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative h-[70vh] w-full rounded-sm overflow-hidden bg-[#1a1a1a] flex items-center justify-center p-12">
           {/* Abstract Audio Visualizer Concept */}
           <div className="absolute inset-0 opacity-20">
             <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop" alt="Concert" className="w-full h-full object-cover mix-blend-screen" />
           </div>
           
           <div className="relative z-10 w-full flex items-end justify-center gap-2 h-48">
              {[...Array(24)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-3 bg-gradient-to-t from-amber-500 to-[#ff00ff] rounded-t-sm opacity-80"
                  style={{ 
                    height: `${Math.max(20, Math.random() * 100)}%`,
                    animationDelay: `${i * 0.1}s` 
                  }}
                ></div>
              ))}
           </div>
        </div>
      </div>
    </Section>
  );
}
