export default defineEventHandler((event) => {
  const siteUrl = useRuntimeConfig(event).public.siteUrl;
  setResponseHeader(event, "Content-Type", "text/plain");
  return `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`;
});
