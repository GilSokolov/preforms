// SEO-9: serve the built example app and fail when the Lighthouse SEO score of a
// page drops below 100. Run `pnpm --dir example-app build` first, then
// `pnpm lighthouse`. Chrome comes from CHROME_PATH; in CI the runner's own Chrome is used;
// otherwise Playwright's chromium.
import { createServer } from "node:http";
import { readFile, stat, mkdtemp, rm } from "node:fs/promises";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve } from "node:path";
import { chromium } from "@playwright/test";

const ROOT = resolve("example-app/dist/example-app/browser");
const PAGES = ["/", "/examples/basic-form", "/examples/common-fields", "/guides/migrating-from-formly"];
const CATEGORIES = { seo: 100, accessibility: 95 };
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg",
  ".ico": "image/x-icon", ".txt": "text/plain", ".xml": "application/xml",
};

async function resolveFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^([/\\])+/, "");
  const target = join(ROOT, clean);
  if (!target.startsWith(ROOT)) return null;
  for (const candidate of [target, join(target, "index.html")]) {
    try {
      if ((await stat(candidate)).isFile()) return candidate;
    } catch {}
  }
  return null;
}

const server = createServer(async (req, res) => {
  const file = await resolveFile(req.url ?? "/");
  if (!file) {
    res.writeHead(404, { "content-type": "text/plain" }).end("not found");
    return;
  }
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
  res.end(await readFile(file));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${server.address().port}`;

const dir = await mkdtemp(join(tmpdir(), "lh-"));
const chrome = process.env.CHROME_PATH ?? (process.env.CI ? undefined : chromium.executablePath());
let failed = false;
for (const page of PAGES) {
  const out = join(dir, "report.json");
  const status = await new Promise((done) => spawn(
    "pnpm",
    ["dlx", "lighthouse@13", base + page, "--output=json", `--output-path=${out}`,
      "--only-categories=" + Object.keys(CATEGORIES).join(","),
      "--chrome-flags=--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage", "--quiet"],
    { stdio: ["ignore", "ignore", "inherit"], shell: true, env: { ...process.env, ...(chrome ? { CHROME_PATH: chrome } : {}) } },
  ).on("exit", done));
  if (status !== 0) { console.error(`lighthouse failed on ${page}`); failed = true; continue; }
  const report = JSON.parse(await readFile(out, "utf8"));
  const line = [];
  for (const [id, min] of Object.entries(CATEGORIES)) {
    const score = Math.round(report.categories[id].score * 100);
    line.push(`${id} ${score}`);
    if (score < min) {
      failed = true;
      for (const a of Object.values(report.audits)) {
        if (report.categories[id].auditRefs.some((r) => r.id === a.id) && a.score === 0) {
          console.error(`  ${id} · ${a.title}`);
          for (const i of a.details?.items ?? []) console.error(`      ${(i.node?.snippet ?? "").slice(0, 140)}`);
        }
      }
    }
  }
  console.log(`${page}: ${line.join(", ")}`);
}
server.close();
await rm(dir, { recursive: true, force: true });
process.exit(failed ? 1 : 0);
