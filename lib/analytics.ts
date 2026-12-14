export function analyticsConfig() {
  if (process.env.ANALYTICS_ENABLED !== "true") return null;
  const { ANALYTICS_SCRIPT_URL: source, ANALYTICS_WEBSITE_ID: id } = process.env;
  if (!source || !id || !/^[a-zA-Z0-9_-]{1,100}$/.test(id)) return null;
  try {
    const script = new URL(source);
    if (script.protocol !== "https:" || script.username || script.password || script.hash) return null;
    return { source:script.href, origin:script.origin, id };
  } catch {
    return null;
  }
}
