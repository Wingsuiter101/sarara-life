import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  widthClass?: string;
}

export function Section({ children, className = "", id, widthClass = "w-screen" }: SectionProps) {
  return (
    <div
      id={id}
      className={`${widthClass} h-screen shrink-0 relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}
