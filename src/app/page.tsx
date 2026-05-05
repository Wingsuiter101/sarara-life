import { HorizontalScroll } from "@/components/HorizontalScroll";
import { Hero } from "@/components/sections/Hero";
import { Hook } from "@/components/sections/Hook";
import { WhyNow } from "@/components/sections/WhyNow";
import { WorldTone } from "@/components/sections/WorldTone";
import { CharacterEngine } from "@/components/sections/CharacterEngine";
import { EpisodicArc } from "@/components/sections/EpisodicArc";
import { MusicStrategy } from "@/components/sections/MusicStrategy";
import { VisualLanguage } from "@/components/sections/VisualLanguage";
import { Creator } from "@/components/sections/Creator";
import { Audience } from "@/components/sections/Audience";
import { Virality } from "@/components/sections/Virality";
import { BusinessModel } from "@/components/sections/BusinessModel";
import { Budget } from "@/components/sections/Budget";
import { Revenue } from "@/components/sections/Revenue";
import { ROI } from "@/components/sections/ROI";
import { Summary } from "@/components/sections/Summary";
import { Closing } from "@/components/sections/Closing";

export default function Home() {
  return (
    <main className="bg-[#1a1a1a]">
      <HorizontalScroll>
        <Hero />
        <Hook />
        <WhyNow />
        <WorldTone />
        <CharacterEngine />
        <EpisodicArc />
        <MusicStrategy />
        <VisualLanguage />
        <Creator />
        <Audience />
        <Virality />
        <BusinessModel />
        <Budget />
        <Revenue />
        <ROI />
        <Summary />
        <Closing />
      </HorizontalScroll>
    </main>
  );
}
