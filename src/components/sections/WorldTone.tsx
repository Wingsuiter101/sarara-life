import { Section } from "./Section";
import { publicUrl } from "@/lib/utils";

export function WorldTone() {
  return (
    <Section className="bg-[#1a1a1a] flex items-center px-16 md:px-32">
      <div className="w-full flex gap-12 items-center">
        <div className="w-1/3 z-10">
          <h3 className="text-amber-500 font-display tracking-[0.2em] uppercase text-sm mb-6">
            World & Tone
          </h3>
          <h2 className="text-4xl md:text-6xl font-display uppercase leading-[1.1] mb-8 text-[#f4f1ea]">
            Raw Realism <br/>
            <span className="text-white/40">+ Music Video Stylization</span>
          </h2>
          <ul className="space-y-6 text-white/70 font-light text-lg">
            <li className="flex items-center gap-4">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              Freedom / Chaos
            </li>
            <li className="flex items-center gap-4">
              <div className="w-2 h-2 bg-[#2a6f8a] rounded-full"></div>
              Tenderness / Unresolved Longing
            </li>
            <li className="flex items-center gap-4">
              <div className="w-2 h-2 bg-[#ff00ff] rounded-full"></div>
              Nightlife / Trance Energy
            </li>
          </ul>
        </div>

        <div className="w-2/3 grid grid-cols-2 gap-4 h-[70vh]">
          <div className="flex flex-col gap-4 translate-y-12">
            <div className="h-2/3 w-full rounded-sm overflow-hidden relative">
              <img src={publicUrl("/world&tone (1).png")} alt="Tone 1" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent opacity-50"></div>
            </div>
            <div className="h-1/3 w-full rounded-sm overflow-hidden relative">
              <img src={publicUrl("/world&tone (2).png")} alt="Tone 2" className="w-full h-full object-cover opacity-80" />
            </div>
          </div>
          <div className="flex flex-col gap-4 -translate-y-8">
            <div className="h-1/3 w-full rounded-sm overflow-hidden relative">
              <img src={publicUrl("/world&tone (3).png")} alt="Tone 3" className="w-full h-full object-cover opacity-80" />
            </div>
            <div className="h-2/3 w-full rounded-sm overflow-hidden relative">
              <img src={publicUrl("/world&tone (4).png")} alt="Tone 4" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-[#2a6f8a] mix-blend-overlay opacity-20"></div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
