export interface SiteRoute {
  label: string;
  href: `/${string}`;
  description?: string;
}

export interface NavigationGroup<RouteId extends string> {
  id: "company" | "technology" | "careers" | "resources" | "business" | "corporate";
  label: string;
  items: readonly RouteId[];
}
