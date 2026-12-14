import type { ReactNode } from "react";

export function HeroVisual({ children, decorative = true }: { children: ReactNode; decorative?: boolean }) {
  return <div className="hero-visual" aria-hidden={decorative || undefined}>
    <div className="hero-art">{children}</div>
  </div>;
}
