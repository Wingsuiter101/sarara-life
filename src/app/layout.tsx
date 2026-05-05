import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Sarara Life | Pitch Deck",
  description: "A cinematic pitch deck for the Nepali youth travel-music series 'Sarara Life'.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${oswald.variable} font-sans bg-[#1a1a1a] text-[#f4f1ea]`}>
        <div className="noise-overlay"></div>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
