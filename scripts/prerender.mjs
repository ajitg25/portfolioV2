import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function replaceTagContent(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`Expected pattern not found in dist/index.html: ${regex}`);
  }
  return html.replace(regex, replacement);
}

async function main() {
  const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');
  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render, CANONICAL_ROUTES, SITE_URL } = await import(ssrEntryUrl);

  const today = new Date().toISOString().split('T')[0];

  for (const route of CANONICAL_ROUTES) {
    const appHtml = render(route.path);
    const canonicalUrl = `${SITE_URL}${route.canonicalPath === '/' ? '/' : route.canonicalPath}`;
    const safeTitle = escapeHtml(route.title);
    const safeTitleAttr = escapeAttr(route.title);
    const safeDescAttr = escapeAttr(route.description);
    const safeCanonicalAttr = escapeAttr(canonicalUrl);

    let html = template;
    html = replaceTagContent(html, /<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
    html = replaceTagContent(
      html,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDescAttr}" />`
    );
    html = replaceTagContent(
      html,
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${safeCanonicalAttr}" />`
    );
    html = replaceTagContent(
      html,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitleAttr}" />`
    );
    html = replaceTagContent(
      html,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDescAttr}" />`
    );
    html = replaceTagContent(
      html,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${safeCanonicalAttr}" />`
    );
    html = replaceTagContent(
      html,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitleAttr}" />`
    );
    html = replaceTagContent(
      html,
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDescAttr}" />`
    );
    html = replaceTagContent(
      html,
      /<div id="root"><\/div>/,
      `<div id="root" data-route="${escapeAttr(route.path)}">${appHtml}</div>`
    );

    const outPath =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.path.slice(1), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, html, 'utf-8');
  }

  const sitemapEntries = CANONICAL_ROUTES.map((route) => {
    const loc = `${SITE_URL}${route.canonicalPath === '/' ? '/' : route.canonicalPath}`;
    return `  <url>
    <loc>${escapeHtml(loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
  }).join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;
  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  await fs.rm(ssrDir, { recursive: true, force: true });
  console.log(`Prerendered ${CANONICAL_ROUTES.length} routes and generated sitemap.xml`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
