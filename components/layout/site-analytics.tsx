import { analyticsConfig } from "@/lib/analytics";
import { AnalyticsTracker } from "./analytics-tracker";

export function SiteAnalytics() {
  const analytics = analyticsConfig();
  return analytics ? <AnalyticsTracker source={analytics.source} id={analytics.id}/> : null;
}
