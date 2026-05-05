import { Section } from "./Section";
import { lookbookItems } from "@/data/lookbook";
import { cn, publicUrl } from "@/lib/utils";

const labelClass = {
  xs: "bottom-4 left-4 text-xs",
  sm: "bottom-6 left-6 text-sm",
} as const;

export function VisualLanguage() {
  return (
    <Section className="bg-[#1a1a1a] flex flex-col justify-center px-16 md:px-32">
      <div className="mb-12 z-10 flex justify-between items-end">
        <div>
          <h3 className="text-amber-500 font-display tracking-[0.2em] uppercase text-sm mb-4">
            Visual Language
          </h3>
          <h2 className="text-4xl md:text-5xl font-display uppercase leading-none text-[#f4f1ea]">
            The Lookbook
          </h2>
        </div>
        <p className="text-sm font-light text-white/50 max-w-sm text-right">
          Dusty roads, handheld intimacy, lakeside calm, neon nights, cramped vehicle energy, wide
          landscapes.
        </p>
      </div>

      <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[60vh]">
        {lookbookItems.map((item) => (
          <div
            key={item.id}
            className={cn(
              "relative overflow-hidden rounded-sm group",
              item.grid
            )}
          >
            <img
              src={publicUrl(item.src)}
              alt={item.label}
              className={cn(
                "h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105",
                item.className
              )}
            />
            <div
              className={cn(
                "absolute text-white font-display uppercase tracking-widest bg-black/40 px-2 py-1 backdrop-blur-md md:px-3",
                labelClass[item.labelSize]
              )}
            >
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
