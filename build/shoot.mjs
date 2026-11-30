// رندر PNG از چیت‌شیت‌ها، هاب و نقشه با Playwright
import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const only = process.argv[2]; const scale = Number(process.env.SCALE || 1);
const out = path.join(ROOT, "docs/png"); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch(); 
const jobs = fs.readdirSync(path.join(ROOT,"docs/cheatsheets")).map(f=>["cheatsheets/"+f,1080]).concat([["index.html",1600],["map.html",1920]]);
for (const [f,w] of jobs) {
  if (only && !f.includes(only)) continue;
  const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: scale });
  await p.goto("file://" + path.join(ROOT, "docs", f)); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(out, path.basename(f, ".html") + ".png"), fullPage: true }); await p.close();
}
await b.close(); console.log("✔ png");
