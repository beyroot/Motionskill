// تولید چیت‌شیت‌ها، هاب و اینفوگرافیک نقشه از data/tools.json
import fs from "node:fs"; import path from "node:path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const D = JSON.parse(fs.readFileSync(path.join(ROOT, "data/tools.json"), "utf8"));
const OUT = path.join(ROOT, "docs"); fs.mkdirSync(path.join(OUT, "cheatsheets"), { recursive: true });
const installed = new Set(fs.readdirSync(path.join(ROOT, ".claude/skills")));
const fa = n => String(n).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const WIN = { ok:["✓ ویندوز","var(--up)"], partial:["◐ نیمه","var(--gold)"], local:["⌂ لوکال","var(--cyan)"], gpu:["⚡ GPU","var(--down)"], no:["✕ فقط مک","var(--down)"] };
const isRtl = x => { const m = String(x).match(/[A-Za-z\u0600-\u06FF]/); return !!m && /[\u0600-\u06FF]/.test(m[0]); };
const slug = t => `${String(t.n).padStart(2,"0")}-${t.id}`;
for (const t of D.tools) for (const s of t.skills) if (s !== "…" && !installed.has(s)) throw new Error(`missing skill ${s} (${t.id})`);

const BASE = (rel) => `<link rel="stylesheet" href="${rel}brand/tokens.css">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html{overflow-x:hidden}
body{background:var(--bg);color:var(--text);font-family:var(--font);-webkit-font-smoothing:antialiased}
.mono,code,pre{font-family:var(--mono);direction:ltr;unicode-bidi:isolate}
.chip{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;border:1px solid var(--line);background:var(--bg-2);font-size:17px;font-weight:600;white-space:nowrap}
.bgfx{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:-1}.glow{position:absolute;border-radius:50%;filter:blur(90px);opacity:.35;pointer-events:none}
</style>`;

function sheet(t) {
  const c = D.categories[t.cat], [wl, wc] = WIN[t.win];
  const flow = t.flow.map((s,i)=>`<div class="step"><b>${fa(i+1)}</b><span>${esc(s)}</span></div>`).join(`<div class="arr">←</div>`);
  const skills = t.skills.length ? t.skills.map(s=>`<span class="sk mono">/${esc(s)}</span>`).join("") : `<span class="none">ابزار خط فرمان/کتابخانه — اسکیل جدا ندارد؛ از طریق Bash صدا زده می‌شود</span>`;
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>${fa(t.n)} · ${esc(t.name)} — چیت‌شیت Cryptoyar</title>${BASE("../../")}
<style>
body{width:1080px;min-height:1350px;padding:56px 60px;position:relative;overflow:hidden;--c:${c.color}}
.top{display:flex;align-items:center;gap:22px}
.num{width:96px;height:96px;border-radius:26px;background:var(--c);color:#000;display:grid;place-items:center;font-size:48px;font-weight:900;box-shadow:0 0 60px color-mix(in srgb,var(--c) 45%,transparent)}
h1{font-size:60px;font-weight:900;letter-spacing:-.5px;direction:ltr;text-align:right}
.repo{color:var(--muted);font-size:19px;margin-top:4px}
.chips{display:flex;gap:10px;margin:26px 0 30px;flex-wrap:wrap}
.what{font-size:30px;line-height:1.75;font-weight:500}
h2{font-size:20px;color:var(--c);font-weight:800;margin:34px 0 14px;display:flex;align-items:center;gap:10px}
h2::after{content:"";flex:1;height:1px;background:var(--line)}
.trig{background:var(--panel);border:1px solid var(--line);border-inline-start:6px solid var(--c);border-radius:18px;padding:20px 26px;font-size:27px;font-weight:700}
.flow{display:flex;flex-wrap:wrap;align-items:stretch;gap:10px}
.step{flex:1 1 150px;max-width:220px;background:linear-gradient(180deg,var(--panel),var(--bg-2));border:1px solid var(--line);border-radius:16px;padding:14px 16px;font-size:19px;line-height:1.55;display:flex;flex-direction:column;gap:6px}
.step b{color:var(--c);font-size:22px;font-weight:900}
.arr{align-self:center;color:var(--c);font-size:26px;font-weight:900}
pre{background:#05080F;border:1px solid var(--line);border-radius:16px;padding:18px 22px;font-size:19px;line-height:1.9;color:#CFE3FF;white-space:pre-wrap;text-align:start;direction:ltr}
pre .p{color:var(--c)}
.sks{display:flex;flex-wrap:wrap;gap:8px}
.sk{font-size:16px;padding:6px 12px;border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--bg-2));border:1px solid color-mix(in srgb,var(--c) 40%,transparent)}
.none{color:var(--muted);font-size:18px}
.cy{display:flex;gap:18px;align-items:flex-start;background:linear-gradient(90deg,rgba(247,181,0,.12),transparent);border:1px solid rgba(247,181,0,.35);border-radius:18px;padding:20px 24px;font-size:24px;line-height:1.7}
.cy i{font-style:normal;font-size:34px}
.inst{font-size:18px;color:var(--muted);margin-top:10px}.inst code{color:var(--gold-2)}
footer{margin-top:40px;display:flex;justify-content:space-between;color:var(--dim);font-size:16px}
footer b{color:var(--gold)}
</style></head><body>
<div class="bgfx"><div class="glow" style="width:520px;height:520px;background:var(--c);top:-220px;left:-160px"></div></div>
<div class="top"><div class="num">${fa(t.n)}</div><div><h1>${esc(t.name)}</h1><div class="repo mono">github.com/${esc(t.repo)}</div></div></div>
<div class="chips"><span class="chip" style="color:var(--c)">${c.icon} ${c.fa}</span><span class="chip">${esc(t.kind)}</span><span class="chip" style="color:${wc}">${wl}</span></div>
<p class="what">${esc(t.what)}</p>
<h2>🗣️ کِی صدایش بزنم؟</h2><div class="trig">${esc(t.trigger)}</div>
<h2>⚙️ وقتی صدا زده شود چه اتفاقی می‌افتد؟</h2><div class="flow">${flow}</div>
<h2>⌨️ دستورات کلیدی</h2><pre>${t.cmds.map(x=>`<div style="direction:${isRtl(x)?"rtl":"ltr"}"><span class="p">›</span> ${esc(x)}</div>`).join("")}</pre>
<div class="inst">نصب: <code class="mono" style="direction:${isRtl(t.install)?"rtl":"ltr"}">${esc(t.install)}</code></div>
<h2>🧩 اسکیل‌های نصب‌شده در پروژه</h2><div class="sks">${skills}</div>
<h2>₿ کاربرد در Cryptoyar</h2><div class="cy"><i>🎯</i><div>${esc(t.cy)}</div></div>
<footer><span><b>Cryptoyar</b> Motion Kit · چیت‌شیت ${fa(t.n)} از ${fa(D.tools.length)}</span><span class="mono">docs/cheatsheets/${slug(t)}.html</span></footer>
</body></html>`;
}
for (const t of D.tools) fs.writeFileSync(path.join(OUT, "cheatsheets", slug(t) + ".html"), sheet(t));

// ---------- Hub / overview poster ----------
const groups = Object.entries(D.categories).map(([k,c]) => {
  const items = D.tools.filter(t=>t.cat===k).map(t=>{const [wl,wc]=WIN[t.win];return `<a class="card" href="cheatsheets/${slug(t)}.html" style="--c:${c.color}"><span class="n">${fa(t.n)}</span><b>${esc(t.name)}</b><small>${esc(t.what)}</small><em style="color:${wc}">${wl} · ${esc(t.kind)}</em></a>`}).join("");
  return `<section style="--c:${c.color}"><h2>${c.icon} ${c.fa} <span>${fa(D.tools.filter(t=>t.cat===k).length)}</span></h2><div class="grid">${items}</div></section>`;
}).join("");
fs.writeFileSync(path.join(OUT, "index.html"), `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cryptoyar Motion Kit — نقشه‌ی ۳۳ ابزار</title>${BASE("../")}
<style>
body{max-width:1600px;margin:auto;padding:64px 56px;position:relative;overflow-x:hidden}
header h1{font-size:76px;font-weight:900;line-height:1.15}header h1 em{font-style:normal;color:var(--gold)}
header p{font-size:26px;color:var(--muted);margin-top:14px;max-width:1100px;line-height:1.7}
.stats{display:flex;gap:18px;margin:34px 0 10px;flex-wrap:wrap}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px 28px}.stat b{display:block;font-size:46px;color:var(--gold);font-weight:900}.stat span{color:var(--muted);font-size:18px}
nav{display:flex;gap:12px;margin:26px 0;flex-wrap:wrap}nav a{color:var(--text);text-decoration:none}
section{margin-top:44px}h2{font-size:32px;font-weight:900;color:var(--c);margin-bottom:18px;display:flex;align-items:center;gap:12px}h2 span{font-size:18px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:2px 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}
.card{position:relative;display:flex;flex-direction:column;gap:8px;padding:20px 22px 18px;border-radius:20px;background:linear-gradient(160deg,var(--panel),var(--bg-2));border:1px solid var(--line);color:var(--text);text-decoration:none;transition:transform var(--dur-pop) var(--ease-out),border-color var(--dur-pop) ease}
@media (hover:hover) and (pointer:fine){.card:hover{transform:translateY(-3px);border-color:var(--c)}}
.card .n{position:absolute;top:14px;left:16px;font-weight:900;color:var(--c);font-size:22px}
.card b{font-size:22px;direction:ltr;text-align:right;padding-left:40px}.card small{color:var(--muted);font-size:16px;line-height:1.7}.card em{font-style:normal;font-size:14px;margin-top:auto}
footer{margin-top:60px;color:var(--dim);font-size:16px;text-align:center}
</style></head><body>
<div class="bgfx"><div class="glow" style="width:700px;height:700px;background:var(--gold);top:-380px;left:-260px;opacity:.18"></div></div>
<header><h1>کیت موشن <em>Cryptoyar</em><br>۳۳ ابزار، یک نقشه</h1>
<p>همه‌ی ابزارهای ساخت و ادیت ویدیو با هوش مصنوعی، نصب‌شده و نقشه‌بندی‌شده برای محتوای برند Cryptoyar. روی هر کارت بزن تا چیت‌شیتش باز شود.</p></header>
<div class="stats"><div class="stat"><b>${fa(D.tools.length)}</b><span>ریپو / ابزار</span></div><div class="stat"><b>${fa(installed.size)}</b><span>اسکیل نصب‌شده</span></div><div class="stat"><b>${fa(D.tools.filter(t=>t.win==="ok").length)}</b><span>کاملاً سازگار با ویندوز</span></div><div class="stat"><b>${fa(6)}</b><span>دسته</span></div></div>
<nav><a class="chip" href="map.html">🗺️ نقشه‌ی مسیرها (Intent → Pipeline)</a><a class="chip" href="../CLAUDE.md">📘 دستورالعمل کار</a><a class="chip" href="../examples/01-btc-signal/cryptoyar-btc-signal.mp4">🎞️ نمونه‌ی رندرشده</a></nav>
${groups}
<footer>Cryptoyar Motion Kit · ساخته‌شده با HTML + Vazirmatn · RTL</footer></body></html>`);

// ---------- Intent → pipeline map ----------
const P = JSON.parse(fs.readFileSync(path.join(ROOT, "data/pipelines.json"), "utf8"));
const byId = Object.fromEntries(D.tools.map(t=>[t.id,t]));
const rows = P.map((p,i)=>`<div class="row"><div class="intent"><span>${fa(i+1)}</span><div><b>${esc(p.intent)}</b><small>${esc(p.say)}</small></div></div><div class="pipe">${p.steps.map(s=>{const t=byId[s.tool];const c=D.categories[t.cat];return `<div class="node" style="--c:${c.color}"><i>${c.icon}</i><b>${esc(t.name)}</b><small class="mono">${esc(s.use)}</small></div>`}).join('<div class="ar">←</div>')}</div></div>`).join("");
fs.writeFileSync(path.join(OUT, "map.html"), `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>نقشه‌ی مسیرها — Cryptoyar Motion Kit</title>${BASE("../")}
<style>
body{width:1920px;padding:60px 64px;position:relative;overflow:hidden}
h1{font-size:64px;font-weight:900}h1 em{font-style:normal;color:var(--gold)}
.sub{color:var(--muted);font-size:24px;margin:10px 0 36px}
.row{display:grid;grid-template-columns:430px 1fr;gap:22px;align-items:center;padding:16px 0;border-top:1px solid var(--line)}
.intent{display:flex;gap:16px;align-items:center}.intent>span{flex:none;width:54px;height:54px;border-radius:16px;background:var(--gold);color:#000;font-weight:900;font-size:26px;display:grid;place-items:center}
.intent b{font-size:26px;display:block}.intent small{color:var(--muted);font-size:17px}
.pipe{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.node{background:color-mix(in srgb,var(--c) 10%,var(--panel));border:1px solid color-mix(in srgb,var(--c) 45%,transparent);border-radius:16px;padding:10px 16px;display:grid;grid-template-columns:auto 1fr;column-gap:10px;min-width:200px}
.node i{font-style:normal;grid-row:span 2;font-size:26px;align-self:center}.node b{font-size:20px;color:var(--c);direction:ltr;text-align:right}.node small{font-size:14px;color:var(--muted);text-align:right}
.ar{color:var(--gold);font-weight:900;font-size:26px}
.legend{display:flex;gap:10px;margin-top:30px;flex-wrap:wrap}
</style></head><body>
<div class="bgfx"><div class="glow" style="width:700px;height:700px;background:var(--cyan);top:-380px;left:-200px;opacity:.15"></div></div>
<h1>نقشه‌ی مسیر: <em>چه بخواهی ← کدام ابزارها</em></h1>
<p class="sub">هر درخواست Cryptoyar به یک pipeline ثابت نگاشت می‌شود. ترتیب از راست به چپ اجرا می‌شود.</p>
${rows}
<div class="legend">${Object.values(D.categories).map(c=>`<span class="chip" style="color:${c.color}">${c.icon} ${c.fa}</span>`).join("")}</div>
</body></html>`);
console.log("✔ generated", D.tools.length, "cheatsheets + index + map");
