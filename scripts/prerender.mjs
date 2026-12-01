import { readFile, writeFile, mkdir } from "node:fs/promises";
import { paths, render, profile } from "../.prerender/render.js";
import { loadEnv } from "vite";
const env = {
  ...loadEnv("production", process.cwd(), "VITE_"),
  ...process.env,
};
const base = env.VITE_SITE_URL ? new URL(env.VITE_SITE_URL).origin : "";
const live = Boolean(base) && env.VITE_PUBLIC_INDEXING === "true";
const template = await readFile("dist/index.html", "utf8");
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const path of [...paths, "/404"]) {
  const { body, title, description } = render(path);
  const valid = path != "/404";
  const canonical =
    base && valid
      ? '<link rel="canonical" href="' +
        esc(base + path) +
        '"><meta property="og:url" content="' +
        esc(base + path) +
        '">'
      : "";
  const data =
    path === "/"
      ? '<script type="application/ld+json">' +
        JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              name: profile.name,
              jobTitle: profile.role,
              sameAs: [profile.github, profile.linkedin],
            },
            {
              "@type": "WebSite",
              name: profile.name + " | Engineering portfolio",
              ...(base ? { url: base } : {}),
            },
          ],
        }).replaceAll("<", "\\u003c") +
        "</script>"
      : "";
  const html = template
    .replace(/<title>.*?<\/title>/, "<title>" + esc(title) + "</title>")
    .replace(
      "noindex,nofollow",
      live && valid ? "index,follow" : "noindex,nofollow",
    )
    .replace(
      "<!--metadata-->",
      () =>
        canonical +
        data +
        (base && valid
          ? '<meta property="og:image" content="' +
            esc(base) +
            '/share.png"><meta name="twitter:image" content="' +
            esc(base) +
            '/share.png"><meta property="og:image:alt" content="Abimanyu Wahyu Palagan — Software Engineer">'
          : "") +
        '<meta name="description" content="' +
        esc(description) +
        '"><meta property="og:type" content="website"><meta property="og:title" content="' +
        esc(title) +
        '"><meta property="og:description" content="' +
        esc(description) +
        '"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' +
        esc(title) +
        '"><meta name="twitter:description" content="' +
        esc(description) +
        '">',
    )
    .replace("<!--app-->", () => body);
  const dir = valid ? "dist" + path : "dist";
  await mkdir(dir, { recursive: true });
  await writeFile(valid ? dir + "/index.html" : "dist/404.html", html);
}
await writeFile(
  "dist/robots.txt",
  "User-agent: *\n" +
    (live ? "Allow: /\nSitemap: " + base + "/sitemap.xml\n" : "Disallow: /\n"),
);
if (base)
  await writeFile(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths.map((p) => "<url><loc>" + esc(base + p) + "</loc></url>").join("") +
      "</urlset>",
  );
