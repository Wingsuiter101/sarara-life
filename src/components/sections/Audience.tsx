import { Section } from "./Section";

export function Audience() {
  return (
    <Section className="bg-[#f4f1ea] text-[#1a1a1a] flex flex-col justify-center px-16 md:px-32">
      <div className="mb-12">
        <h3 className="text-amber-600 font-display tracking-[0.2em] uppercase text-sm mb-4">
          Audience & Market Fit
        </h3>
        <h2 className="text-4xl md:text-5xl font-display uppercase leading-none">
          The Demographic
        </h2>
      </div>

      <div className="flex gap-8 w-full h-[60vh]">
        <div className="flex-1 bg-white p-10 rounded-sm shadow-xl flex flex-col justify-between border-t-4 border-amber-600">
          <div>
            <div className="text-xs font-display uppercase tracking-widest text-amber-600 mb-2">Primary</div>
            <h4 className="text-3xl font-display uppercase mb-4">Nepali Gen Z</h4>
            <p className="text-sm font-light text-black/60 leading-relaxed">
              Highly active on TikTok and Reels. Driven by relatable aesthetics, local music, and emotional storytelling. They crave representation that feels modern, not traditional.
            </p>
          </div>
          <div className="text-sm font-display uppercase tracking-wider text-black/40">
            Behaviors: Binge-watching, Audio Trending, Ship Edits
          </div>
        </div>

        <div className="flex-1 bg-white p-10 rounded-sm shadow-xl flex flex-col justify-between border-t-4 border-[#2a6f8a] translate-y-8">
          <div>
            <div className="text-xs font-display uppercase tracking-widest text-[#2a6f8a] mb-2">Secondary</div>
            <h4 className="text-3xl font-display uppercase mb-4">Diaspora Youth</h4>
            <p className="text-sm font-light text-black/60 leading-relaxed">
              Living in Australia, US, UK, Middle East. Seeking a nostalgic but premium connection to home. High propensity to share and stream on premium platforms.
            </p>
          </div>
          <div className="text-sm font-display uppercase tracking-wider text-black/40">
            Behaviors: Nostalgia Sharing, Premium Subscriptions
          </div>
        </div>

        <div className="flex-1 bg-white p-10 rounded-sm shadow-xl flex flex-col justify-between border-t-4 border-[#ff00ff] translate-y-16">
          <div>
            <div className="text-xs font-display uppercase tracking-widest text-[#ff00ff] mb-2">Tertiary</div>
            <h4 className="text-3xl font-display uppercase mb-4">Music-Driven Lifestyle</h4>
            <p className="text-sm font-light text-black/60 leading-relaxed">
              Audiences drawn in purely by the soundtrack. Indie, acoustic, and EDM fans who discover the show through Spotify playlists and festival culture.
            </p>
          </div>
          <div className="text-sm font-display uppercase tracking-wider text-black/40">
            Behaviors: Playlist Saves, Festival Attendance
          </div>
        </div>
      </div>
    </Section>
  );
}
