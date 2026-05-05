import { Section } from "./Section";
import { publicUrl } from "@/lib/utils";

const characters = [
  {
    name: "Sushant",
    role: "The Protagonist",
    desc: "Musician, urban, emotionally layered. Owns the old Land Rover. Struggles between stability and artistic life.",
    img: "/Sushant-Ghimire.png"
  },
  {
    name: "Mona",
    role: "The Chaos",
    desc: "Bold, unapologetic, lives in the moment. Represents freedom and emotional unpredictability.",
    img: "/mona.png"
  },
  {
    name: "Sushil",
    role: "The Protector",
    desc: "DIY survivalist, fixer. Grounded, fearless, instinct-driven. Represents raw masculinity and loyalty.",
    img: "/sushil.png"
  },
  {
    name: "Manav",
    role: "The Past",
    desc: "Lead vocalist in Pokhara. Emotionally distant. Runs a small lakeside café. Represents unfinished business.",
    img: "/manav.png"
  },
  {
    name: "Divya",
    role: "The Catalyst",
    desc: "Mysterious outsider. Solo traveler exploring Nepal. Brings fresh perspective and emotional disruption.",
    img: "/divya.png"
  }
];

export function CharacterEngine() {
  return (
    <Section widthClass="w-[max(100vw,2000px)]" className="bg-[#f4f1ea] text-[#1a1a1a] flex flex-col justify-center px-16 md:px-32">
      <div className="mb-12">
        <h3 className="text-amber-600 font-display tracking-[0.2em] uppercase text-sm mb-4">
          Character Engine
        </h3>
        <h2 className="text-4xl md:text-5xl font-display uppercase leading-none">
          The Emotional Core
        </h2>
      </div>

      <div className="flex gap-6 overflow-visible w-full">
        {characters.map((char, i) => (
          <div key={i} className="w-[300px] flex-shrink-0 group relative">
            <div className="h-[400px] w-full overflow-hidden rounded-sm mb-6 relative">
              <img 
                src={publicUrl(char.img)} 
                alt={char.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
            <h4 className="text-2xl font-display uppercase mb-1">{char.name}</h4>
            <div className="text-xs font-display uppercase tracking-widest text-amber-600 mb-3">{char.role}</div>
            <p className="text-sm font-sans font-light text-black/70 leading-relaxed">
              {char.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 pt-10 border-t border-black/10 w-full max-w-6xl">
        <p className="text-amber-600 font-display tracking-[0.2em] uppercase text-sm mb-3">
          Prospective cast (Nepal)
        </p>
        <p className="text-sm md:text-base font-sans font-light text-black/70 leading-relaxed">
          {[
            "Sushant Ghimire",
            "Anna Sharma",
            "Surakshya Panta",
            "Najir Hussain",
            "Saugat Malla",
            "Prajinax",
            "Wangden"
          ].join(" · ")}
        </p>
      </div>
    </Section>
  );
}
