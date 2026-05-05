import { Section } from "./Section";

const episodes = [
  {
    num: "01",
    title: "Departure",
    desc: "Kathmandu life, band tensions, emotional cracks. The road trip begins. Energy, chaos, freedom.",
    song: "Original: Travel Anthem"
  },
  {
    num: "02",
    title: "The Road",
    desc: "Unexpected breakdowns, roadside encounters. Divya joins the journey. Chemistry begins to build.",
    song: "Rendition: Sushant Ghimire"
  },
  {
    num: "03",
    title: "Chaos & Intimacy",
    desc: "Tensions rise, jealousy, attraction, conflict. Village interactions, raw Nepal experience.",
    song: "Original: Emotional Track"
  },
  {
    num: "04",
    title: "Pokhara Arrival",
    desc: "Reunion with Manav. Lakeside calm but emotional storms. Backstory reveals.",
    song: "Rendition: Sushant Ghimire"
  },
  {
    num: "05",
    title: "The Night",
    desc: "Trance party climax. Resolution of relationships. Open-ended emotional closure.",
    song: "Original: Finale Anthem"
  }
];

export function EpisodicArc() {
  return (
    <Section className="bg-[#1a1a1a] flex flex-col justify-center px-16 md:px-32 relative">
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2 z-0"></div>
      
      <div className="z-10 mb-20">
        <h3 className="text-amber-500 font-display tracking-[0.2em] uppercase text-sm mb-4">
          Episodic Arc
        </h3>
        <h2 className="text-4xl md:text-5xl font-display uppercase leading-none text-[#f4f1ea]">
          The Route Map
        </h2>
      </div>

      <div className="flex justify-between items-start w-full z-10 gap-8">
        {episodes.map((ep, i) => (
          <div key={i} className="flex-1 relative">
            <div className="w-3 h-3 bg-amber-500 rounded-full absolute -top-[45px] left-0 shadow-[0_0_15px_rgba(217,119,54,0.5)]"></div>
            <div className="text-5xl font-display text-white/10 mb-4">{ep.num}</div>
            <h4 className="text-xl font-display uppercase text-white mb-3">{ep.title}</h4>
            <p className="text-sm font-light text-white/50 mb-6 min-h-[80px]">
              {ep.desc}
            </p>
            <div className="inline-block border border-white/20 px-3 py-1 text-xs font-display uppercase tracking-wider text-amber-500">
              {ep.song}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
