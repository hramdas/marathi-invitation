import { host } from "../site";
export function GET() {
  return new Response(
    "User-agent: *\nAllow: /\nSitemap: " + host + "sitemap.xml\n",
  );
}
