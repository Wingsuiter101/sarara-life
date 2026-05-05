/** Local assets in /public for the Visual Language / Lookbook section */
export const lookbookItems = [
  {
    id: "dusty",
    label: "Dusty Highways",
    src: "/dusty%20highways.png",
    grid: "col-span-2 row-span-2" as const,
    labelSize: "sm" as const,
    className: "",
  },
  {
    id: "neon",
    label: "Neon Nights",
    src: "/neon%20nights.png",
    grid: "col-span-1 row-span-1" as const,
    labelSize: "xs" as const,
    className: "",
  },
  {
    id: "handheld",
    label: "Handheld Intimacy",
    src: "/handheld%20intimacy.png",
    grid: "col-span-1 row-span-2" as const,
    labelSize: "sm" as const,
    className: "grayscale opacity-90",
  },
  {
    id: "lakeside",
    label: "Lakeside Calm",
    src: "/lakeside.png",
    grid: "col-span-1 row-span-1" as const,
    labelSize: "xs" as const,
    className: "",
  },
] as const;
