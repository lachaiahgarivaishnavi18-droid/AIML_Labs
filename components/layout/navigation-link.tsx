import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SiteRoute } from "@/types/navigation";

export function NavigationLink({ route, className = "nav-item", described = false, onSelect }: {
  route: SiteRoute;
  className?: string;
  described?: boolean;
  onSelect: () => void;
}) {
  const pathname = usePathname();
  return (
    <Link href={route.href} prefetch={described ? false : undefined} className={className} onClick={onSelect}
      aria-current={pathname === route.href ? "page" : undefined}>
      <span>{route.label}</span>
      {described && route.description && <span className="nav-description">{route.description}</span>}
    </Link>
  );
}
