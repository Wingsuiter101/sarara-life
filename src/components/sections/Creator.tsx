"use client";

import { Section } from "./Section";
import { publicUrl } from "@/lib/utils";

const Instagram = ({ size = 24, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Play = ({ size = 24, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

const works = [
  {
    id: "aIUs-uRdppc",
    url: "https://www.youtube.com/watch?v=aIUs-uRdppc",
    title: "Cinematography Reel / Work 1",
  },
  {
    id: "sCf8cSRhLZc",
    url: "https://www.youtube.com/watch?v=sCf8cSRhLZc",
    title: "Cinematography Reel / Work 2",
  },
  {
    id: "WfrmjK1fFSk",
    url: "https://www.youtube.com/watch?v=WfrmjK1fFSk",
    title: "Cinematography Reel / Work 3",
  }
];

export function Creator() {
  return (
    <Section className="bg-[#1a1a1a] text-[#f4f1ea] flex flex-col justify-center px-16 md:px-32">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        {/* Left text content */}
        <div className="w-full md:w-1/3 z-10 flex flex-col items-start">
          <h3 className="text-amber-500 font-display tracking-[0.2em] uppercase text-sm mb-4">
            The Vision Behind the Lens
          </h3>
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-amber-500/30 shrink-0">
              <img 
                src={publicUrl("/saurav-lamichanne.jpg")} 
                alt="Saurav Lamichhane" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <h2 className="text-4xl md:text-6xl font-display uppercase leading-none">
              Saurav<br/>Lamichhane
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-lg font-light text-white/70 leading-relaxed">
              Director of Photography from <span className="text-white font-medium">Raeela Production</span>. Bringing raw, cinematic realism and a youthful aesthetic to the screen. 
            </p>
            <a 
              href="https://www.instagram.com/sauravlamichhane/" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 transition-colors uppercase font-display tracking-widest text-sm"
            >
              <Instagram size={18} />
              @sauravlamichhane
            </a>
          </div>
        </div>

        {/* Right video grid */}
        <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 z-10">
          {works.map((work) => (
            <a 
              key={work.id} 
              href={work.url}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-video bg-black/50 rounded-sm overflow-hidden border border-white/10 hover:border-amber-500/50 transition-colors block"
            >
              <img 
                src={`https://img.youtube.com/vi/${work.id}/maxresdefault.jpg`} 
                alt={work.title}
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
                onError={(e) => {
                  // Fallback if maxresdefault doesn't exist
                  e.currentTarget.src = `https://img.youtube.com/vi/${work.id}/hqdefault.jpg`;
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-all duration-500">
                <div className="w-12 h-12 rounded-full bg-amber-500/90 text-white flex items-center justify-center pl-1 transform group-hover:scale-110 transition-transform">
                  <Play size={20} className="fill-white" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none"></div>
    </Section>
  );
}
