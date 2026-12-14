import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function HomeLink({ href, children, variant = "text" }: {
  href: string;
  children: ReactNode;
  variant?: "text" | "primary" | "secondary" | "light";
}) {
  const className = variant === "text" ? "home-text-link" : `button home-button button--${variant}`;
  return (
    <Link href={href} className={className}>
      {children}<ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
    </Link>
  );
}
