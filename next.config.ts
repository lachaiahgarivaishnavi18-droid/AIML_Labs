import type { NextConfig } from "next";
import { analyticsConfig } from "./lib/analytics";

const production = process.env.NODE_ENV === "production";
const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    // Next static HTML needs its inline bootstrap scripts. Prevent framing and
    // restrict form submission, connections, images, and objects to known sources.
    const analytics = analyticsConfig();
    const analyticsSource = analytics ? ` ${analytics.origin}` : "";
    const policy = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${analyticsSource}${production ? "" : " 'unsafe-eval'"}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'" + analyticsSource + (production ? "" : " ws:"),
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
      "form-action 'self'",
    ].join("; ");
    return [
      {source:"/:path*",headers:[
        {key:"Content-Security-Policy",value:policy},
        {key:"X-Frame-Options",value:"DENY"},
        {key:"X-Content-Type-Options",value:"nosniff"},
        {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
        {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"},
      ]},
      {source:"/admin/:path*",headers:[
        {key:"X-Robots-Tag",value:"noindex, nofollow"},
        {key:"Cache-Control",value:"private, no-store"},
      ]},
      {source:"/api/:path*",headers:[{key:"X-Robots-Tag",value:"noindex"}]},
    ];
  },
};
export default config;

