import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
/**
 * Crawls every sitemap URL of a running build and checks the on-page SEO contract:
 * unique title/description, absolute canonical, indexability, one h1, valid JSON-LD.
 * Run with an indexable build (SITE_URL set): `SEO_URL=http://127.0.0.1:3001 pnpm seo`.
 */
const base = process.env.SEO_URL || "http://127.0.0.1:3000";
const origin = process.env.SITE_URL || "https://webase.fr";
async function get(path) {
  const response = await fetch(new URL(path, base), {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
  assert.equal(response.status, 200, `${path} doit répondre 200 sans redirection`);
  assert.doesNotMatch(
    response.headers.get("x-robots-tag") ?? "",
    /noindex|\bnone\b/i,
    `${path}: X-Robots-Tag`,
  );
  return response;
}
const sitemap = await (await get("/sitemap.xml")).text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]));
assert.ok(urls.length > 0, "Le sitemap est vide : SITE_URL est-il défini pour ce build ?");
assert.equal(new Set(urls.map((url) => url.href)).size, urls.length, "Doublon dans le sitemap");
const robots = await (await get("/robots.txt")).text();
assert.match(robots, /Allow: \//, "robots.txt doit autoriser l’exploration");
assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/im);
assert.ok(robots.includes("Sitemap: " + new URL("/sitemap.xml", origin).href));
const images = new Set();
const linkedPages = new Set();
const seen = { title: new Map(), description: new Map() };
const warnings = [];
for (const url of urls) {
  const path = url.pathname;
  assert.equal(url.origin, new URL(origin).origin);
  assert.equal(url.search + url.hash, "", url.href);
  assert.ok(!path.startsWith("/demos/"), path);
  const response = await get(path);
  const document = new JSDOM(await response.text()).window.document;
  const title = document.title;
  const description = document.querySelector('meta[name="description"]')?.content ?? "";
  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  const robotsMeta = Array.from(
    document.querySelectorAll('meta[name="robots"],meta[name="googlebot"]'),
    (node) => node.content,
  ).join(",");
  assert.equal(document.querySelectorAll('link[rel="canonical"]').length, 1, path);
  assert.ok(title.trim(), path);
  assert.equal(document.documentElement.lang, "fr", path);
  for (const link of document.querySelectorAll("a[href]")) {
    const destination = new URL(link.getAttribute("href"), url);
    if (destination.origin === url.origin && destination.pathname !== path)
      linkedPages.add(destination.pathname);
  }
  for (const img of document.querySelectorAll("img"))
    assert.ok(img.hasAttribute("alt"), `${path}: attribut alt manquant`);
  assert.equal(canonical?.replace(/\/$/, ""), url.href.replace(/\/$/, ""), `${path}: canonical`);
  assert.ok(
    !/noindex|\bnone\b/i.test(robotsMeta),
    `${path}: une URL du sitemap ne doit pas être noindex`,
  );
  assert.equal(document.querySelectorAll("h1").length, 1, `${path}: un seul h1`);
  assert.ok(description.length >= 70, `${path}: description trop courte`);
  assert.equal(
    document.querySelector('meta[property="og:url"]')?.content?.replace(/\/$/, ""),
    url.href.replace(/\/$/, ""),
    `${path}: og:url`,
  );
  for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    const tag = document.querySelector(selector);
    assert.ok(tag?.content, `${path}: ${selector}`);
    const image = new URL(tag.content);
    assert.equal(image.origin, url.origin, `${path}: domaine de partage`);
    images.add(image.pathname + image.search);
  }
  for (const [key, value] of [
    ["title", title],
    ["description", description],
  ]) {
    assert.ok(!seen[key].has(value), `${path}: ${key} dupliqué avec ${seen[key].get(value)}`);
    seen[key].set(value, path);
  }
  if (title.length > 65) warnings.push(`${path}: title de ${title.length} caractères`);
  if (description.length > 165)
    warnings.push(`${path}: description de ${description.length} caractères`);
  const types = [];
  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    const data = JSON.parse(script.textContent);
    for (const node of data["@graph"] ?? [data]) types.push(node["@type"]);
  }
  if (path.startsWith("/services/")) assert.ok(types.includes("Service"), path);
  if (path.startsWith("/blog/")) assert.ok(types.includes("BlogPosting"), path);
  const h1 = document.querySelector("h1").textContent.replace(/\s+/g, " ").trim();
  console.log(`OK ${path}\n   ${title}\n   h1: ${h1}\n   JSON-LD: ${types.join(", ") || "—"}`);
}
for (const url of urls) assert.ok(linkedPages.has(url.pathname), "Page orpheline " + url.pathname);
for (const image of images) {
  const response = await get(image);
  assert.match(response.headers.get("content-type") ?? "", /^image\//, image);
  assert.ok((await response.arrayBuffer()).byteLength > 0, image);
}
console.log(`\n${urls.length} URL du sitemap et ${images.size} images de partage vérifiées.`);
if (warnings.length)
  console.log(`Avertissements (longueurs indicatives) :\n- ${warnings.join("\n- ")}`);
