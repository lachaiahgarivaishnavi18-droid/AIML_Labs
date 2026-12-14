"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type AnalyticsWindow = Window & {
  umami?: { track: (event: (properties: Record<string, unknown>) => Record<string, unknown>) => void };
};

export function AnalyticsTracker({source,id}: {source:string;id:string}) {
  const path = usePathname();
  const isPrivate = path === "/admin" || path.startsWith("/admin/");
  const [ready,setReady] = useState(false);
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (isPrivate) {
      last.current = null;
      return;
    }
    const tracker = (window as AnalyticsWindow).umami;
    if (!ready || !tracker || path === last.current) return;
    last.current = path;
    tracker.track(properties => ({...properties,url:path,referrer:""}));
  }, [isPrivate,path,ready]);

  return isPrivate ? null : <Script src={source} data-website-id={id} data-auto-track="false"
    strategy="lazyOnload" onReady={()=>setReady(true)}/>;
}

