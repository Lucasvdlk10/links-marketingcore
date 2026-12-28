/** This copy is Marketing Core Links: it drops rdyrct.com's crawler files and
 * writes its own, pointing at its own host. Short links are not pages, so the
 * sitemap lists the front door alone and app pages stay noindex by header. */
import { rm } from "node:fs/promises";

const SITE_ONLY_FILES = ["llms-full.txt", "ai.txt", "og.png"];

const HOST = "https://links.marketingcore.com.br";

const ROBOTS = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${HOST}/sitemap.xml
`;

const SITEMAP = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${HOST}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

const LLMS = `# Marketing Core Links

> Marketing Core Links is the Marketing Core link shortener and QR code
> generator for teams: branded short links on your own domain, custom QR
> codes, UTM campaign tagging, and click analytics that never store an IP
> address.

## Pages

- [Home and sign in](${HOST}/)
- [Create an account](${HOST}/signup)
- [Marketing Core](https://marketingcore.com.br)
`;

export async function writeSelfHostFiles(dir: string) {
  await Promise.all(SITE_ONLY_FILES.map((file) => rm(`${dir}/${file}`, { force: true })));
  await Bun.write(`${dir}/robots.txt`, ROBOTS);
  await Bun.write(`${dir}/sitemap.xml`, SITEMAP);
  await Bun.write(`${dir}/llms.txt`, LLMS);
}
