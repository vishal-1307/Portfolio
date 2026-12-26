import assert from "node:assert/strict";
import { request } from "node:http";
import { test } from "node:test";

const origin = process.env.PORTFOLIO_TEST_ORIGIN ?? "http://127.0.0.1:3216";
const canonical = "https://vishalthakur.tech";
const pages = [
  ["/", "portfolio"],
  ["/resume", "resume"],
  ...["kryptonite", "hungriees", "diamond-jewellers", "dkom", "jaynagar-milan-utsav", "college-timetable-generator"]
    .map((slug) => [`/work/${slug}`, slug]),
];

test("static pages have accessible landmarks, unique sharing and canonical metadata", async () => {
  const titles = new Set();
  for (const [path, slug] of pages) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const head = html.split("</head>")[0];
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, path);
    assert.match(html, /<main[^>]+id="main"[^>]+tabindex="-1"/, path);
    const canonicalLink = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(canonicalLink).href, new URL(path, canonical).href, path);
    assert.ok(head.includes(`${canonical}/social/${slug}`), path);
    assert.ok(head.includes('name="twitter:image:alt"'), path);
    assert.ok(!head.includes("noindex"), path);
    titles.add(head.match(/<title>(.*?)<\/title>/)?.[1]);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("x-frame-options"), "DENY");
    assert.match(response.headers.get("content-security-policy-report-only") ?? "", /object-src 'none'/);
  }
  assert.equal(titles.size, pages.length);
});

test("sitemap, robots, structured data, PDF and social assets match the portfolio", async () => {
  const responses = await Promise.all(["/sitemap.xml", "/robots.txt", "/", "/work/kryptonite", "/resume.pdf"].map((path) => fetch(origin + path)));
  const [sitemap, robots, home, caseStudy] = await Promise.all(responses.slice(0, 4).map((r) => r.text()));
  for (const [path] of pages) assert.ok(sitemap.includes(`<loc>${canonical}${path === "/" ? "" : path}</loc>`), path);
  assert.ok(robots.includes("Sitemap: " + canonical + "/sitemap.xml"));
  const parseSchema = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)/)[1]);
  assert.equal(parseSchema(home).mainEntity["@id"], canonical + "/#person");
  assert.equal(parseSchema(caseStudy).mainEntity.author["@id"], canonical + "/#person");
  const pdf = responses[4];
  assert.equal(pdf.status, 200);
  assert.equal(pdf.headers.get("link"), `<${canonical}/resume>; rel="canonical"`);
  assert.match(Buffer.from(await pdf.arrayBuffer()).toString("latin1", 0, 8), /^%PDF/);
  for (const [, slug] of pages) {
    const response = await fetch(origin + "/social/" + slug);
    const bytes = Buffer.from(await response.arrayBuffer());
    assert.equal(response.status, 200, slug);
    assert.match(response.headers.get("content-type") ?? "", /image\/png/);
    assert.equal(bytes.readUInt32BE(16), 1200);
    assert.equal(bytes.readUInt32BE(20), 630);
  }
});

test("unknown routes return 404 and the www redirect keeps the path and query", async () => {
  for (const path of ["/does-not-exist", "/work/does-not-exist", "/social/does-not-exist"]) {
    assert.equal((await fetch(origin + path)).status, 404, path);
  }
  const response = await new Promise((resolve, reject) => {
    const req = request(origin + "/work/dkom?ref=portfolio", { headers: { host: "www.vishalthakur.tech" } }, (res) => {
      res.resume();
      resolve(res);
    });
    req.on("error", reject);
    req.end();
  });
  assert.equal(response.statusCode, 308);
  assert.equal(response.headers.location, canonical + "/work/dkom?ref=portfolio");
});
