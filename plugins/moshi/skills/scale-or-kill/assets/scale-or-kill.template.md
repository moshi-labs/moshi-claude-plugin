# the scale-or-kill report template

The page for the scale-or-kill report. To render it, copy everything inside the fenced block below, exactly as it is, into a new HTML artifact or `.html` file. Then replace only the `const DATA = {...};` block, as SKILL.md describes. Leave the rest of the page as it is.

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Scale or Kill</title>
<!-- Look and feel from performance-pulse-check/assets/pulse-check.template.md. Edit only the const DATA block below. Zones, groups and actions are computed by the page. -->
<style>:root{--bg:light-dark(oklch(.965 .005 250),oklch(.175 .008 262));--surface:light-dark(oklch(1 0 0),oklch(.23 .003 250));--surface-2:light-dark(oklch(.955 .008 250),oklch(.295 .005 250));--border:light-dark(oklch(.92 .005 250),oklch(.34 .005 250));--border-strong:light-dark(oklch(.85 .008 250),oklch(.42 .005 250));--text:light-dark(oklch(.25 .025 250),oklch(.96 .003 250));--text-2:light-dark(oklch(.48 .02 250),oklch(.74 .005 250));--primary:light-dark(oklch(.42 .24 264),oklch(.58 .22 264));--accent-soft:light-dark(oklch(.96 .04 264),oklch(.28 .08 264));--accent-strong:light-dark(oklch(.36 .27 264),oklch(.78 .2 264));--mint-soft:light-dark(oklch(.95 .04 155),oklch(.26 .025 155));--mint-strong:light-dark(oklch(.42 .12 155),oklch(.78 .1 155));--rose:oklch(.55 .22 18);--rose-soft:light-dark(oklch(.96 .03 18),oklch(.26 .025 18));--mb:light-dark(oklch(1 0 0),oklch(.15 .01 285));--m1:light-dark(oklch(.95 .02 220),oklch(.25 .02 220));--m2:light-dark(oklch(.91 .03 330),oklch(.27 .03 330));--m3:light-dark(oklch(.91 .04 230),oklch(.26 .04 230));--m4:light-dark(oklch(.92 .05 285),oklch(.28 .05 285));--m5:light-dark(oklch(.91 .05 340),oklch(.27 .05 340));--m6:light-dark(oklch(.87 .03 290),oklch(.23 .03 290));--r:10px;--r-lg:12px;--r-pill:999px;--shadow:0 1px 2px oklch(0 0 0/.08),0 4px 12px oklch(0 0 0/.04);--hd:ui-rounded,system-ui,sans-serif;--mono:ui-monospace,monospace;color-scheme:light}@media(prefers-color-scheme:dark){:root:not([data-theme=light]){color-scheme:dark}}:root[data-theme=dark]{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.55 system-ui,sans-serif}.mesh{position:fixed;inset:0;z-index:-1;background-color:var(--mb);background-image:radial-gradient(at 40% 20%,var(--m1) 0px,transparent 50%),radial-gradient(at 80% 0%,var(--m2) 0px,transparent 50%),radial-gradient(at 0% 50%,var(--m3) 0px,transparent 50%),radial-gradient(at 80% 50%,var(--m4) 0px,transparent 50%),radial-gradient(at 0% 100%,var(--m5) 0px,transparent 50%),radial-gradient(at 80% 100%,var(--m6) 0px,transparent 50%)}.wrap{max-width:880px;margin:0 auto;padding:20px 16px 56px;display:grid;gap:16px}h1,h2,h3{font-family:var(--hd);margin:0;letter-spacing:-.01em;text-wrap:balance}h1{font-size:clamp(26px,5vw,38px);line-height:1.12;font-weight:700}h2{font-size:19px;font-weight:650}h3{font-size:15px;font-weight:600}p{margin:0}.glass{border-radius:var(--r-lg);padding:20px;display:grid;gap:14px;min-width:0;background:color-mix(in oklab,var(--surface) 48%,transparent);border:1px solid color-mix(in oklab,var(--border-strong) 55%,transparent);box-shadow:inset 0 1px color-mix(in oklab,var(--surface) 95%,transparent),0 1px 2px color-mix(in oklab,var(--text) 5%,transparent),0 6px 28px color-mix(in oklab,var(--text) 7%,transparent),0 20px 64px color-mix(in oklab,var(--accent-strong) 9%,transparent);-webkit-backdrop-filter:blur(28px) saturate(150%);backdrop-filter:blur(28px) saturate(150%)}.card{border-radius:var(--r);border:1px solid var(--border-strong);background:var(--surface);box-shadow:var(--shadow)}.pill{display:inline-flex;align-items:center;gap:4px;border-radius:var(--r-pill);padding:3px 8px;font:500 11px/1.25 sans-serif;background:var(--surface-2);color:var(--text-2);white-space:nowrap;vertical-align:middle}.pill.mint{background:var(--mint-soft);color:var(--mint-strong)}.pill.acc{background:var(--accent-soft);color:var(--accent-strong)}.pill.rose{background:var(--rose-soft);color:var(--rose)}.sub,.meta,small{color:var(--text-2);font-size:13px}.hd{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px}.hd .mn{font:600 15px/1.2 var(--hd)}.hd .pl{display:flex;flex-wrap:wrap;gap:6px;margin-left:auto}.hero{display:grid;gap:10px;padding:12px 2px 4px}.hero p{max-width:62ch;font-size:16px}.hero p.dek{font:600 19px/1.35 var(--hd)}.hl{color:var(--accent-strong)}.wb{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}.wb>div{border:1px solid var(--border);border-radius:var(--r);padding:12px 14px;background:var(--accent-soft);display:grid;gap:4px;align-content:start}.wb>div.web{background:var(--surface-2)}.wb b{font:700 17px/1.2 var(--hd);color:var(--accent-strong)}.wb .web b{color:var(--text)}ul.l{margin:0;padding:0;list-style:none;display:grid;gap:10px}.adg{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,260px));gap:12px}.adc{padding:12px;display:grid;gap:8px;align-content:start}.adc img{width:100%;object-fit:cover;aspect-ratio:4/5;border-radius:8px;display:block}.adc .cap{color:var(--text-2);font-size:13px}.adc{min-width:0}.path{min-width:0;overflow-wrap:anywhere;display:grid;gap:4px;padding-top:8px;border-top:1px solid var(--border);font-size:13px}.fl{color:var(--primary);font-weight:600;text-decoration:none;margin-top:4px}.fl:hover{text-decoration:underline}.chips{display:flex;flex-wrap:wrap;gap:4px}.tw{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--border);vertical-align:top}th{color:var(--text-2);font-weight:500}code{font:12px var(--mono);background:var(--surface-2);padding:1px 4px;border-radius:4px}.ban{border-radius:var(--r-lg);padding:14px 16px;background:var(--accent-soft);color:var(--text);border:1px solid var(--primary)}.reach{padding:12px 14px;border-radius:var(--r);background:var(--mint-soft);font-size:14px}:focus-visible{outline:2px solid var(--primary);outline-offset:2px;border-radius:4px}@media(max-width:560px){.hd .pl{margin-left:0}.glass{padding:16px}.adg{grid-template-columns:minmax(0,1fr)}.adc{grid-template-columns:110px minmax(0,1fr);column-gap:12px}.adc img{grid-row:span 3}}.path .pill{justify-self:start}@media(max-width:560px){.adg .adc{grid-template-columns:minmax(0,1fr)}.adg .adc img{grid-row:auto;max-width:240px}}</style>
<script>const LOGO = `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAMAAAApWqozAAAARVBMVEX////X2+3T1+vMyt7P1ui2yui4yN3V2uylveSHm8abt+KUrdLb4+7p6u+EcY9pUHKol8qwtdZTMlqrn7XLu9vj2OrUvOEMye+YAAAAAXRSTlMAQObYZgAAAcxJREFUOMuN1du2qyAMBVAxgVrvqdL//9STEEBU7NlrtKM8zMZAKTRNJYbT/CGmBUQb4trf33hBhDH4eqZ4prbj97vewKVq0F1nsdKMudPEb720apE7QSzb6bretld7z5N+YTVhAW3X92UnBvGH5tKDPWYJFzNysg64t/UmxiNJ96xT2zVX6FB6cLHwWHNJx8rD0KbCT9RFzPYdSpubmfg1yWBe1oCJ7bs3oYtDTeOURjyA5TODda6TwhxZtyxzRv0OMnaMSTExLiTgwSU0r+gSXs8YlhlOWJYz4oFWMmF+UdDns4UBbvMWsVjGRLSugnOrPCHFtCzbUZg1wa64mNi+eW0CsLCOHABpG1MtakExD3bFzViligEchE/6P9bNpZbC0sFTH/FHl8IyRxLcTs9J3YQVCdvuCfqidWtJ/1n4YL1PnYsm0M1ff36wcZpcOR0HY72uP5aEdzWmE+Ze15d1A87nDE7n7ewvdeVMOw4ZaTFbr9aXh81YHKUvLcaZfI6sguwPqXs67Fp/jayXhi1cjtErzhYs7rc7Ij8c0w+hcdA2txiolN13gPqdVbTy3QVyamXzBeDhK9lV/qChmZYfLvrL8i/XrDEP9/E/o404WUmLPLUAAAAASUVORK5CYII=" alt="Moshi" width=28 height=28>`;</script>
<style>.wrap{max-width:1180px}.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}.tile{padding:12px 14px;display:grid;gap:2px}.tile b{font:700 22px/1.15 var(--hd)}.tile.scale b{color:var(--mint-strong)}.tile.kill b{color:var(--rose)}
.ctl{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:12px 16px}.ctl label{font:600 14px var(--hd)}.ctl input[type=range]{flex:1 1 220px;accent-color:var(--primary)}.ctl input[type=number]{width:96px;font:600 15px var(--mono);padding:6px 8px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);color:var(--text)}.ctl button,.chip{font:500 12px var(--mono);border-radius:var(--r-pill);border:1px solid var(--border-strong);background:var(--surface);color:var(--text-2);padding:5px 10px;cursor:pointer}
.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:16px}.cc{padding:20px;display:grid;gap:10px;align-content:start;min-width:0}.cc h2{display:flex;align-items:center;gap:12px;font-size:24px}.badge{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface-2);font:600 15px var(--mono)}
.lg{display:flex;flex-wrap:wrap;gap:6px 14px;font:500 13px var(--mono);color:var(--text)}.lg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;vertical-align:-1px}.chip{display:inline-flex;align-items:center}.chip.on{border-color:currentColor;color:var(--text);font-weight:600}.chips2.sel .chip:not(.on){opacity:.45}
.chart{width:100%;height:auto;display:block;font:11px var(--mono)}.chart text{fill:var(--text-2)}.chart .ax{stroke:var(--border-strong)}.chart .gr{stroke:var(--border)}.chart .tgt{stroke:var(--text-2);stroke-dasharray:2 4;stroke-width:1.4}.chart .kcv{stroke:oklch(.58 .19 28);fill:none;stroke-width:2.2}.chart .scv{stroke:oklch(.6 .15 150);fill:none;stroke-width:2.2}.chart .kz{fill:oklch(.62 .2 25/.1)}.chart .sz{fill:oklch(.65 .15 150/.12)}.chart .med{stroke:var(--text-2);stroke-dasharray:2 3}
.chart .zl{font:700 17px var(--mono);letter-spacing:.08em}.chart .zs{font:12px var(--mono)}.chart .zl.k{fill:oklch(.58 .19 28)}.chart .zl.s{fill:oklch(.55 .15 150)}.chart .zl.t{fill:var(--text)}.chart .tp{fill:var(--surface);stroke:var(--border-strong)}.chart .tpt{fill:var(--text);font-weight:600}
.dot{stroke:var(--surface);stroke-width:1}.dot.scale{fill:oklch(.6 .15 150)}.dot.test{fill:oklch(.68 .02 260)}.dot.kill{fill:oklch(.58 .19 28)}.dot.off{opacity:.3}.ring{fill:none;stroke:var(--text);stroke-width:1.6}.rb{fill:var(--text)}.rt{fill:var(--surface)!important;font-weight:700}
.bub{stroke-width:1.2;fill-opacity:.32;transition:opacity .15s}.bub.eff{fill:oklch(.6 .15 150);stroke:oklch(.6 .15 150)}.bub.reach{fill:oklch(.72 .15 75);stroke:oklch(.62 .15 75)}.bub.prec{fill:oklch(.62 .12 265);stroke:oklch(.62 .12 265)}.bub.kc{fill:oklch(.62 .17 25);stroke:oklch(.62 .17 25)}.bub.off{stroke-dasharray:2 2}
.qa{opacity:0;transition:opacity .15s}.sel .qa.on{opacity:1}.sel .bub:not(.on){opacity:.18}.sel .ql:not(.on){opacity:.3}.ql .zl{font-size:15px}.ql.eff .zl{fill:oklch(.55 .15 150)}.ql.reach .zl{fill:oklch(.6 .15 70)}.ql.prec .zl{fill:oklch(.58 .14 265)}.ql.kc .zl{fill:oklch(.6 .17 25)}.qbg{fill:var(--surface);opacity:.85}
.cap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px;font:12px var(--mono);color:var(--text-2)}.cap b{color:var(--text)}
td.n{font-variant-numeric:tabular-nums;white-space:nowrap}td.nm{min-width:200px;max-width:380px;overflow-wrap:anywhere}tr.off td{opacity:.55}small.su{color:var(--text-2);font-size:11.5px}tr.mo td{background:var(--accent-soft)}td{white-space:normal}.pt{cursor:pointer}.hp .pt:not(.pk){opacity:.28}.pt.pk circle.dot{r:8px}.pt.pk .dot,.pt.pk .bub{stroke:var(--text);stroke-width:2.6;opacity:1;fill-opacity:.95}.plab rect{fill:var(--text)}.plab text{fill:var(--surface)!important;font-weight:600}
#tip{position:fixed;z-index:20;max-width:340px;padding:8px 10px;border-radius:8px;background:var(--text);color:var(--surface);font:12px/1.45 system-ui,sans-serif;pointer-events:none;box-shadow:var(--shadow)}#tip i{opacity:.7}
.det{padding:16px 18px;display:grid;gap:10px;border-color:var(--primary)}.det.empty{border-style:dashed;border-color:var(--border-strong);background:transparent;box-shadow:none}.dh{display:flex;gap:12px;justify-content:space-between;align-items:start}.dh h3{font-size:17px;overflow-wrap:anywhere}.kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}.kv>div{background:var(--surface-2);border-radius:8px;padding:8px 10px;display:grid;gap:2px}.kv b{font:600 16px var(--hd)}
tr.rp{cursor:pointer}tr.rp:hover td{background:var(--surface-2)}tr.pk td{background:var(--accent-soft)!important}#find{flex:1 1 220px;font:14px sans-serif;padding:7px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);color:var(--text)}
.ec{width:100%;height:440px;min-width:0}#bnote{font-family:var(--mono);font-size:12px;min-height:1.4em}#top{display:grid}.tg{gap:10px 18px}.tl{font:600 13px var(--mono);text-transform:uppercase;letter-spacing:.06em}.seg{display:inline-flex;border:1px solid var(--border-strong);border-radius:999px;padding:3px;gap:2px;background:var(--surface-2)}.seg button{font:500 13px sans-serif;border:0;background:transparent;color:var(--text-2);padding:6px 12px;border-radius:999px;cursor:pointer}.seg button[aria-pressed=true]{background:var(--surface);color:var(--text);box-shadow:var(--shadow);font-weight:600}.sw{display:inline-flex;gap:6px;align-items:center;font-size:14px;cursor:pointer}.sw input{accent-color:var(--primary)}.lg i.dia{border-radius:2px;transform:rotate(45deg) scale(.85);background:var(--text-2);outline:1.5px solid var(--text);outline-offset:-1px}.cf{color:var(--rose);font-size:12px}p.cf{font-size:13px}details summary{cursor:pointer;font:600 14px var(--hd);padding:6px 0}h3 .pill{margin-left:6px}</style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.5.0/echarts.min.js"></script>
</head>
<body>
<div class="mesh"></div>
<main class="wrap" id="app"></main>
<script>
const DATA = {
  merchant: "Example Co",
  date: "2026-11-03",
  window: { from: "2026-10-03", to: "2026-11-01" },
  currency: "USD",
  target: { cpa: 50, source: "merchant" },
  bumpPct: 15,
  summary: "Two ads have earned more budget and two should go today. Most of the account is still in test, so keep spending there and watch how each ad moves.",
  notes: [
    "CPA uses Meta-attributed purchases from all customers. Moshi can't split out new customers, so this is blended CPA, not new-customer CPA."
  ],
  ads: [
    { id: "1", name: "Before/after UGC v1", campaign: "Prospecting | Broad", owner: "merchant", status: "ACTIVE", spend: 4200, reach: 61000, purchases: 120 },
    { id: "2", name: "Founder story 30s", campaign: "Prospecting | Broad", owner: "merchant", status: "ACTIVE", spend: 2600, reach: 52000, purchases: 65 },
    { id: "3", name: "Review static 3", campaign: "Prospecting | Broad", owner: "merchant", status: "ACTIVE", spend: 1900, reach: 21000, purchases: 30 },
    { id: "4", name: "Unboxing reel", campaign: "ASC", owner: "merchant", status: "ACTIVE", spend: 2100, reach: 70000, purchases: 38 },
    { id: "5", name: "Ingredient carousel", campaign: "ASC", owner: "merchant", status: "ACTIVE", spend: 1800, reach: 16000, purchases: 30 },
    { id: "6", name: "Meme static", campaign: "ASC", owner: "merchant", status: "ACTIVE", spend: 220, reach: 6100, purchases: 3 },
    { id: "7", name: "Moshi DM: Quiz", campaign: "Moshi DM", owner: "moshi", status: "ACTIVE", spend: 600, reach: 14000, purchases: 4 },
    { id: "8", name: "Lifestyle v4", campaign: "Prospecting | Broad", owner: "merchant", status: "ACTIVE", spend: 140, reach: 3000, purchases: 0 },
    { id: "9", name: "Creator try-on", campaign: "ASC", owner: "merchant", status: "ACTIVE", spend: 1100, reach: 50000, purchases: 16 },
    { id: "10", name: "Holiday teaser", campaign: "ASC", owner: "merchant", status: "PAUSED", spend: 300, reach: 5200, purchases: 1 }
  ]
};
</script>
<script>
(function () {
  const D = DATA, app = document.getElementById("app");
  const T0 = +D.target.cpa, BUMP = (+D.bumpPct || 15) / 100;
  let T = T0, sel = null, pick = null;
  // Moshi toggles: whose ads to show, whether to mark Moshi's, whether to show ads that are off.
  let own = "all", markMoshi = true, showOff = true;
  const isMoshi = a => a.owner === "moshi";
  const visible = a => (own === "all" || (own === "moshi") === isMoshi(a)) && (showOff || a.live);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let fmt; try { fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: D.currency || "USD", maximumFractionDigits: 0 }); } catch (e) { fmt = { format: v => Math.round(v) + " " + (D.currency || "") }; }
  const money = v => v == null || !isFinite(v) ? "—" : fmt.format(v);
  const kmoney = v => v >= 1000 ? money(v / 1000).replace(/(\.0+)?$/, "") + "K" : money(v);
  const num = v => Math.round(v).toLocaleString("en-US");

  // 10% / 90% quantiles of Gamma(k + 0.5, 1): the Jeffreys posterior on purchases per dollar, times target CPA.
  // Kill when P(true CPA > target) >= 90%: spend/target >= KILL[k]. Scale when P(true CPA < target) >= 90%: spend/target <= SCALE[k].
  const SCALE = [0.008,0.292,0.805,1.417,2.084,2.789,3.521,4.273,5.043,5.825,6.62,7.424,8.237,9.057,9.884,10.717,11.555,12.398,13.246,14.098,14.954,15.813,16.675,17.541,18.409,19.28,20.154,21.03,21.908,22.788,23.671,24.555,25.441,26.329,27.219,28.11,29.003,29.897,30.793,31.69,32.588];
  const KILL = [1.353,3.126,4.618,6.009,7.342,8.638,9.906,11.154,12.385,13.602,14.808,16.003,17.191,18.371,19.544,20.711,21.873,23.029,24.182,25.33,26.474,27.615,28.753,29.887,31.019,32.148,33.274,34.398,35.52,36.639,37.757,38.873,39.987,41.099,42.209,43.318,44.425,45.531,46.635,47.738,48.84];
  const qS = k => k <= 40 ? SCALE[k] : k + 0.7 - 1.2816 * Math.sqrt(k + 0.5);
  const qK = k => k <= 40 ? KILL[k] : k + 0.7 + 1.2816 * Math.sqrt(k + 0.5);
  // Scale also needs at least MIN_SCALE purchases: one lucky sale on tiny spend is not a reason to raise a budget.
  const MIN_SCALE = 3;
  const zoneAt = (spend, k, t) => { const e = spend / t; return e >= qK(k) ? "kill" : (k >= MIN_SCALE && e <= qS(k)) ? "scale" : "test"; };

  // Target-independent facts about each ad.
  const ads = (D.ads || []).filter(a => +a.spend > 0).map((a, i) => {
    const k = Math.max(0, Math.floor(+a.purchases || 0)), spend = +a.spend, reach = +a.reach || 0;
    // An ad can read ACTIVE while its campaign is paused. It is not delivering, so it is not live.
    const status = String(a.status || "").toUpperCase(), camp = String(a.campaignStatus || "").toUpperCase(), campOff = !!camp && camp !== "ACTIVE";
    const off = status !== "ACTIVE" ? status.toLowerCase().replace(/_/g, " ") || "status not read" : campOff ? `campaign ${camp.toLowerCase().replace(/_/g, " ")}` : null;
    return { ...a, i: i + 1, k, spend, reach, cpa: k > 0 ? spend / k : null, cpmr: reach > 0 ? spend / reach * 1000 : null, off, live: !off };
  });
  const median = xs => { const s = xs.slice().sort((a, b) => a - b), m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : null; };
  const grouped = ads.filter(a => a.cpa != null && a.cpmr != null);
  const mCpmr = median(grouped.map(a => a.cpmr)), mCpa = median(grouped.map(a => a.cpa));
  const GROUP = { eff: "Efficient growth", reach: "Reach play", prec: "Precision", kc: "Kill candidate" };
  const GSUB = { eff: "cheap reach, lower CPA", reach: "cheap reach, higher CPA", prec: "pricey reach, lower CPA", kc: "pricey reach, higher CPA" };
  ads.forEach(a => { a.group = a.cpa == null || a.cpmr == null ? null : a.cpmr <= mCpmr ? (a.cpa <= mCpa ? "eff" : "reach") : (a.cpa <= mCpa ? "prec" : "kc"); });
  const allSpend = ads.reduce((s, a) => s + a.spend, 0);

  // Ad set delivery settings (optional DATA.adsets). Meta only returns them for Moshi ad sets and merchant ad sets
  // it reports ACTIVE, so a missing value means "not read", never "none".
  const AS = {}; (D.adsets || []).forEach(x => { AS[x.adsetId] = x; });
  const title = v => String(v).toLowerCase().replace(/_/g, " ").replace(/^\w/, c => c.toUpperCase());
  const OBJ = { OUTCOME_SALES: "Sales", OUTCOME_LEADS: "Leads", OUTCOME_TRAFFIC: "Traffic", OUTCOME_ENGAGEMENT: "Engagement", OUTCOME_AWARENESS: "Awareness", OUTCOME_APP_PROMOTION: "App promotion", CONVERSIONS: "Conversions" };
  const GOAL = { OFFSITE_CONVERSIONS: "Website conversions", CONVERSATIONS: "Conversations", LINK_CLICKS: "Link clicks", LANDING_PAGE_VIEWS: "Landing page views", VALUE: "Purchase value", REACH: "Reach", IMPRESSIONS: "Impressions", LEAD_GENERATION: "Leads", QUALITY_LEAD: "Quality leads" };
  const BID = { LOWEST_COST_WITHOUT_CAP: "Lowest cost", LOWEST_COST_WITH_BID_CAP: "Bid cap", COST_CAP: "Cost cap", LOWEST_COST_WITH_MIN_ROAS: "Min ROAS" };
  const ATT = { CLICK_THROUGH: "click", VIEW_THROUGH: "view", ENGAGED_VIDEO_VIEW: "engaged view" };
  const LRN = { SUCCESS: "Out of learning", LEARNING: "Learning", FAIL: "Learning limited" };
  const minor = v => v == null || v === "" ? null : money(+v / 100);
  const setup = x => {
    if (!x) return null;
    return {
      objective: x.objective ? (OBJ[x.objective] || title(x.objective)) : null,
      goal: x.optimizationGoal ? (GOAL[x.optimizationGoal] || title(x.optimizationGoal)) : null,
      attribution: Array.isArray(x.attributionSpec) && x.attributionSpec.length ? x.attributionSpec.map(a => `${a.windowDays}d ${ATT[a.eventType] || title(a.eventType)}`).join(", ") : null,
      bid: x.bidStrategy ? (BID[x.bidStrategy] || title(x.bidStrategy)) : null,
      budget: x.dailyBudget ? `${minor(x.dailyBudget)}/day ad set` : x.campaignDailyBudget ? `${minor(x.campaignDailyBudget)}/day campaign` : null,
      learning: x.learningPhase && x.learningPhase.status ? (LRN[x.learningPhase.status] || title(x.learningPhase.status)) + (x.learningPhase.status !== "SUCCESS" && x.learningPhase.conversions != null ? ` (${x.learningPhase.conversions} conv.)` : "") : null
    };
  };
  ads.forEach(a => { a.setup = setup(AS[a.adsetId]); const ae = AS[a.adsetId] && AS[a.adsetId].effectiveStatus; a.conflict = a.live && !!ae && ae !== "ACTIVE" ? ae : null; });
  const setupLine = st => st ? [st.objective, st.goal && "for " + st.goal.toLowerCase(), st.attribution, st.bid, st.learning].filter(Boolean).join(" · ") : "";
  const bp = Math.round(BUMP * 100);

  function classify() {
    ads.forEach(a => {
      a.zone = zoneAt(a.spend, a.k, T); a.zoneBumped = zoneAt(a.spend, a.k, T * (1 + BUMP));
      let act, sec;
      if (!a.live) { act = `Already off: ${a.off}`; sec = "off"; }
      else if (a.zone === "scale") {
        sec = "scale";
        act = a.group === "eff" ? "Scale faster: +15–25% now" : a.group === "prec" ? "Scale +5–15%, watch CPA as spend climbs" : "Scale +5–15%";
      } else if (a.zone === "kill") {
        if (a.owner === "moshi") { act = "Check DM orders before cutting: Meta misses sales closed in chat"; sec = "dm"; }
        else if (a.group === "reach" && a.zoneBumped !== "kill") { act = `Give it room: judge at target +${bp}% for ~2 more weeks`; sec = "room"; }
        else { sec = "cut"; act = a.group === "reach" ? `Cut: a kill even at target +${bp}%` : a.group === "kc" ? "Cut now: pricey reach, high CPA" : a.k === 0 ? `Cut: no purchase after ${money(a.spend)}` : "Cut: CPA above target"; }
      } else { sec = "test"; act = a.group === "reach" ? "Keep testing: cheap reach, may close later" : "Keep testing"; }
      a.act = act; a.sec = sec;
    });
  }

  const byI = {}; ads.forEach(a => { byI[a.i] = a; });
  const mp = new RegExp("^" + String(D.merchant || "").replace(/[^a-z0-9]/gi, "[ _-]*") + "[ _·-]*", "i");
  const short = (n, m) => { const t = String(n || "").replace(mp, "").replace(/_{2,}/g, " · ").replace(/_/g, " ").replace(/\s+/g, " ").trim(); return t.length > m ? t.slice(0, m - 1) + "…" : t; };
  // ---------- Charts: Apache ECharts. Same zones, curves and groups as the table; this only draws them. ----------
  const yTop = () => Math.round(2.2 * T);
  const dark = () => { const t = document.documentElement.getAttribute("data-theme"); return t === "dark" || (t !== "light" && mm("(prefers-color-scheme: dark)")); };
  const PAL = () => dark() ? { ink: "#e6e9f0", ink2: "#a3abba", line: "#353c4a", panel: "#1c212c" } : { ink: "#273142", ink2: "#6b7486", line: "#e1e4eb", panel: "#ffffff" };
  const ZC = { scale: "#2e9e5b", test: "#9aa1ad", kill: "#d8453b" }, GC = { eff: "#2e9e5b", reach: "#e09a1a", prec: "#5b6fe0", kc: "#d8453b" };
  const mm = q => { try { return matchMedia(q).matches; } catch (e) { return false; } }, reduce = mm("(prefers-reduced-motion: reduce)");
  const spends = ads.map(a => a.spend), xMin = Math.max(1, Math.min(...spends) / 1.5), xMax = Math.max(...spends, 45 * T0) * 1.5;
  const curve = q => { const o = []; for (let k = 1; k < 100000; k = k < 40 ? k + 1 : Math.ceil(k * 1.06)) { const x = T * q(k); if (x > xMax * 1.5) break; o.push([x, x / k]); } return o; };
  const mono = 'ui-monospace, monospace', body = 'system-ui, sans-serif';
  const kfmt = v => v >= 1000 ? "$" + (v / 1000) + "K" : "$" + v;
  let e1 = null, e2 = null, shown1 = [];

  function tipHtml(a) {
    return `<b>${esc(short(a.name, 60))}</b><br>${money(a.spend)} spent · ${a.k} purchases · CPA ${money(a.cpa)}<br>CPMr ${money(a.cpmr)} · reach ${num(a.reach)}<br><span style="color:${ZC[a.zone]}">●</span> ${a.zone}${a.group ? " · " + GROUP[a.group] : ""}${a.live ? "" : " · off"}<br><i style="opacity:.7">click for details</i>`;
  }
  const base = c => ({
    animation: !reduce, animationDurationUpdate: 700, animationEasingUpdate: "cubicOut",
    grid: { left: 58, right: 18, top: 30, bottom: 62 },
    tooltip: { trigger: "item", confine: true, formatter: p => p.seriesIndex === 0 ? tipHtml(byI[+p.name.slice(1)]) : "", backgroundColor: c.panel, borderColor: c.line, textStyle: { color: c.ink, fontFamily: body, fontSize: 12.5 }, extraCssText: "box-shadow:0 6px 24px rgba(0,0,0,.14);border-radius:10px;" },
  });
  const axis = (c, name, type, extra) => Object.assign({ type, name, nameLocation: "middle", nameGap: 30, nameTextStyle: { color: c.ink2, fontFamily: mono, fontSize: 11 }, axisLine: { lineStyle: { color: c.line } }, axisTick: { lineStyle: { color: c.line } }, axisLabel: { color: c.ink2, fontFamily: mono, fontSize: 11 }, splitLine: { lineStyle: { color: c.line, type: "dashed" } } }, extra);
  const picked = (a, c) => pick === a.i ? { borderColor: c.ink, borderWidth: 2.5 } : {};
  const pickLabel = (a, c, left) => pick === a.i ? { show: true, position: left ? "left" : "right", formatter: short(a.name, 40), color: c.panel, backgroundColor: c.ink, padding: [3, 7], borderRadius: 5, fontFamily: mono, fontSize: 11 } : { show: false };

  function opt1() {
    const c = PAL(), ym = yTop();
    shown1 = ads.filter(visible);
    const data = shown1.map(a => {
      const over = a.cpa == null || a.cpa > ym, dim = (pick && pick !== a.i) ? 0.3 : 1, mo = markMoshi && isMoshi(a);
      return { name: "a" + a.i, value: [a.spend, over ? ym : a.cpa], symbol: mo ? "diamond" : over ? "triangle" : "circle", symbolSize: (5 + 9 * Math.sqrt(a.spend / Math.max(...spends))) * (pick === a.i ? 1.7 : 1),
        itemStyle: Object.assign({ color: ZC[a.zone], opacity: (a.live ? 0.9 : 0.3) * dim }, mo ? { borderColor: c.ink, borderWidth: 1.5, opacity: (a.live ? 1 : 0.75) * dim } : {}, picked(a, c)), label: pickLabel(a, c, a.spend > Math.sqrt(xMin * xMax)) };
    });
    return Object.assign(base(c), {
      toolbox: { right: 4, top: -4, iconStyle: { borderColor: c.ink2 }, feature: { brush: { type: ["rect", "clear"], title: { rect: "Select ads", clear: "Clear selection" } }, restore: { title: "Reset zoom" } } },
      brush: { xAxisIndex: 0, throttleType: "debounce", throttleDelay: 120, brushStyle: { color: "rgba(91,111,224,.12)", borderColor: GC.prec }, outOfBrush: { colorAlpha: 0.12 } },
      dataZoom: [{ type: "inside", xAxisIndex: 0, filterMode: "none" }, { type: "slider", xAxisIndex: 0, height: 14, bottom: 6, borderColor: c.line, textStyle: { color: c.ink2, fontSize: 10 }, filterMode: "none", labelFormatter: v => kfmt(Math.round(v)) }],
      xAxis: axis(c, "Spend per ad (log)", "log", { min: xMin, max: xMax, axisLabel: { color: c.ink2, fontFamily: mono, fontSize: 11, formatter: kfmt } }),
      yAxis: axis(c, "CPA (all customers)", "value", { min: 0, max: ym, nameGap: 44, axisLabel: { color: c.ink2, fontFamily: mono, fontSize: 11, formatter: "${value}" } }),
      series: [
        { type: "scatter", id: "ads", data, z: 3, emphasis: { focus: "self", scale: 1.8, itemStyle: { borderColor: c.ink, borderWidth: 1.5 } }, blur: { itemStyle: { opacity: 0.12 } } },
        { type: "line", id: "kill", data: curve(qK).filter(p => p[1] <= ym * 1.6), smooth: true, showSymbol: false, silent: true, z: 2, lineStyle: { color: ZC.kill, width: 2 }, areaStyle: { origin: "end", color: ZC.kill, opacity: 0.08 } },
        { type: "line", id: "scale", data: curve(qS), smooth: true, showSymbol: false, silent: true, z: 2, lineStyle: { color: ZC.scale, width: 2 }, areaStyle: { origin: "start", color: ZC.scale, opacity: 0.1 },
          markLine: { silent: true, symbol: "none", lineStyle: { color: c.ink2, type: "dotted" }, label: { position: "insideStartTop", color: c.ink, fontFamily: mono, formatter: "target " + money(T) }, data: [{ yAxis: T }] } },
      ],
      graphic: [
        { type: "text", left: 66, top: 36, style: { text: "TEST · keep spending", fill: c.ink2, font: "600 11px " + mono } },
        { type: "text", right: 26, top: 36, style: { text: "KILL · 90% sure it misses", fill: ZC.kill, font: "600 11px " + mono, align: "right" } },
        { type: "text", right: 26, bottom: 74, style: { text: "SCALE · 90% sure it beats", fill: ZC.scale, font: "600 11px " + mono, align: "right" } },
      ],
    });
  }
  function opt2() {
    const c = PAL(), ym = yTop(), rMax = Math.max(...grouped.map(a => a.reach));
    const data = grouped.filter(visible).map(a => {
      const dim = (pick && pick !== a.i) || (sel && sel !== a.group) ? 0.25 : 1, mo = markMoshi && isMoshi(a);
      return { name: "a" + a.i, value: [a.cpmr, Math.min(a.cpa, ym)], symbol: mo ? "diamond" : "circle", symbolSize: (6 + 34 * Math.sqrt(a.reach / rMax)) * (pick === a.i ? 1.25 : 1),
        itemStyle: Object.assign({ color: GC[a.group], borderColor: GC[a.group], borderWidth: 1, opacity: (a.live ? 0.55 : 0.2) * dim }, mo ? { borderColor: c.ink, borderWidth: 2, opacity: (a.live ? 0.9 : 0.7) * dim } : {}, picked(a, c)), label: pickLabel(a, c, a.cpmr > mCpmr) };
    });
    const t = (text, pos, g) => ({ type: "text", ...pos, style: { text, fill: sel && sel !== g ? c.line : GC[g], font: "700 11px " + mono, align: pos.right != null ? "right" : "left" } });
    return Object.assign(base(c), {
      xAxis: axis(c, "CPMr: cost per 1,000 people reached", "value", { min: 0, max: Math.ceil(Math.max(...grouped.map(a => a.cpmr)) / 10) * 10, axisLabel: { color: c.ink2, fontFamily: mono, fontSize: 11, formatter: "${value}" } }),
      yAxis: axis(c, "CPA (all customers)", "value", { min: 0, max: ym, nameGap: 44, axisLabel: { color: c.ink2, fontFamily: mono, fontSize: 11, formatter: "${value}" } }),
      series: [{ type: "scatter", id: "bub", data, emphasis: { focus: "self", scale: 1.25, itemStyle: { opacity: 0.95, borderColor: c.ink, borderWidth: 2 } }, blur: { itemStyle: { opacity: 0.08 } },
        markLine: { silent: true, symbol: "none", lineStyle: { color: c.ink2, type: "dotted" }, label: { color: c.ink2, fontFamily: mono, fontSize: 11, position: "insideEndTop" }, data: [{ xAxis: mCpmr, label: { formatter: "median " + money(mCpmr) } }, { yAxis: mCpa, label: { formatter: "median " + money(mCpa) } }] } }],
      graphic: [t("REACH PLAY", { left: 66, top: 36 }, "reach"), t("KILL CANDIDATE", { right: 26, top: 36 }, "kc"), t("EFFICIENT GROWTH", { left: 66, bottom: 74 }, "eff"), t("PRECISION", { right: 26, bottom: 74 }, "prec")],
    });
  }
  function link(from, to) {
    from.on("mouseover", p => { if (p.seriesIndex !== 0) return; to.dispatchAction({ type: "highlight", seriesIndex: 0, name: p.name }); });
    from.on("mouseout", p => { if (p.seriesIndex !== 0) return; to.dispatchAction({ type: "downplay", seriesIndex: 0, name: p.name }); });
    from.on("click", p => { if (p.seriesIndex === 0) choose(+p.name.slice(1)); });
  }
  function drawCharts() {
    if (!window.echarts) { document.getElementById("ec1").textContent = "The chart library didn't load. Check the connection and reload."; return; }
    if (!e1) {
      e1 = echarts.init(document.getElementById("ec1")); e2 = echarts.init(document.getElementById("ec2"));
      link(e1, e2); link(e2, e1);
      e1.on("brushselected", p => {
        const b = p.batch && p.batch[0], idx = (b && b.selected[0] && b.selected[0].dataIndex) || [], s = idx.map(i => shown1[i]).filter(Boolean), note = document.getElementById("bnote");
        e2.dispatchAction({ type: "downplay", seriesIndex: 0 });
        if (!s.length) { note.textContent = "Tip: use the box tool (top right of chart 1) to select a group of ads."; return; }
        const sp = s.reduce((x, a) => x + a.spend, 0), k = s.reduce((x, a) => x + a.k, 0), z = q => s.filter(a => a.zone === q).length;
        note.textContent = `${s.length} ads selected · ${money(sp)} spend · ${k} purchases · CPA ${money(k ? sp / k : null)} · ${z("scale")} scale, ${z("test")} test, ${z("kill")} kill`;
        s.forEach(a => e2.dispatchAction({ type: "highlight", seriesIndex: 0, name: "a" + a.i }));
      });
      addEventListener("resize", () => { e1.resize(); e2.resize(); });
      try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", drawCharts); } catch (e) {}
    }
    e1.setOption(opt1()); e2.setOption(opt2());
  }

  function detail() {
    if (!pick || !byI[pick]) return `<section class="card det empty"><p class="sub">Click any dot or bubble, or a row in the table below, to see which ad it is. The same ad lights up in both charts.</p></section>`;
    const a = byI[pick], st = a.setup, killAt = T * qK(a.k), scaleAt = a.k >= MIN_SCALE ? T * qS(a.k) : null;
    const why = a.zone === "kill" ? `With ${a.k} purchase${a.k === 1 ? "" : "s"}, an ad becomes a kill once it has spent ${money(killAt)} at a ${money(T)} target. This one has spent ${money(a.spend)}.`
      : a.zone === "scale" ? `With ${a.k} purchases, an ad is a scale while it has spent ${money(scaleAt)} or less at a ${money(T)} target. This one has spent ${money(a.spend)}.`
      : `With ${a.k} purchase${a.k === 1 ? "" : "s"}, it turns into a kill at ${money(killAt)} of spend${scaleAt ? ` and stays a scale only at ${money(scaleAt)} or less` : a.k < MIN_SCALE ? `; it needs ${MIN_SCALE} purchases before it can be a scale` : ""}. It has spent ${money(a.spend)}, so the evidence isn't in yet.`;
    const kv = (k, v) => `<div><small>${k}</small><b>${v}</b></div>`;
    return `<section class="card det"><div class="dh"><div><h3>${esc(a.name)}</h3><p class="sub">${esc(a.adset || "")}${a.campaign ? " · " + esc(a.campaign) : ""}${a.owner === "moshi" ? " · Moshi" : ""} · ${a.live ? "live" : "off (" + esc(a.off) + ")"}</p></div><button class="chip" id="unpick" aria-label="Clear selection">✕</button></div>
      <div class="kv">${kv("Spend", money(a.spend))}${kv("Purchases", a.k)}${kv("CPA", money(a.cpa))}${kv("CPMr", money(a.cpmr))}${kv("Reach", num(a.reach))}${kv("Zone", zp(a.zone))}${kv("Group", a.group ? GROUP[a.group] : "—")}</div>
      ${a.conflict ? `<p class="cf">Status unclear: this ad reads active but its ad set reads ${esc(a.conflict.toLowerCase().replace(/_/g, " "))}. Moshi's synced copy may be behind; check it in Ads Manager.</p>` : ""}<p><b>${esc(a.act)}.</b> <span class="sub">${esc(why)}</span></p>${st ? `<p class="sub">Set up: ${esc(setupLine(st))}${st.budget ? " · " + esc(st.budget) : ""}</p>` : ""}</section>`;
  }

  const SECS = [
    ["cut", "Cut now", "rose", true], ["scale", "Scale", "mint", true], ["room", "Give it room", "acc", true],
    ["dm", "Check DM orders first", "acc", true], ["test", "Keep testing", "", false], ["off", "Already off", "", false]];
  const zp = z => `<span class="pill ${z === "scale" ? "mint" : z === "kill" ? "rose" : ""}">${z === "scale" ? "Scale" : z === "kill" ? "Kill" : "Test"}</span>`;
  function table() {
    return SECS.map(([key, title, tone, open]) => {
      const rs = ads.filter(a => a.sec === key && visible(a)).sort((a, b) => b.spend - a.spend);
      if (!rs.length) return "";
      const body = `<div class="tw"><table><thead><tr><th>Ad</th><th>Spend</th><th>Purch.</th><th>CPA</th><th>CPMr</th><th>Zone</th><th>Group</th><th>Do this</th></tr></thead><tbody>${rs.map(a => `<tr class="rp${a.live ? "" : " off"}${pick === a.i ? " pk" : ""}" data-r="${a.i}"><td class="nm">${esc(a.name)}<br><small>${esc(a.adset || a.campaign || "")}${a.owner === "moshi" ? " · Moshi" : ""}</small>${a.conflict ? `<br><small class="cf">Status unclear: ad reads active, ad set reads ${esc(a.conflict.toLowerCase().replace(/_/g, " "))}</small>` : ""}${a.setup ? `<br><small class="su">${esc(setupLine(a.setup))}</small>` : ""}</td><td class="n">${money(a.spend)}</td><td class="n">${a.k}</td><td class="n">${money(a.cpa)}</td><td class="n">${money(a.cpmr)}</td><td>${zp(a.zone)}</td><td>${a.group ? esc(GROUP[a.group]) : "—"}</td><td><b>${esc(a.act)}</b></td></tr>`).join("")}</tbody></table></div>`;
      const sp = rs.reduce((s, a) => s + a.spend, 0);
      return `<details ${open || rs.some(a => a.i === pick) ? "open" : ""}><summary>${esc(title)} <span class="pill ${tone}">${rs.length} ads · ${money(sp)}</span></summary>${body}</details>`;
    }).join("");
  }

  function adsetTable() {
    if (!(D.adsets || []).length) return "";
    const by = {};
    ads.filter(visible).forEach(a => { const k = a.adsetId || a.adset; if (!k) return; (by[k] = by[k] || { id: a.adsetId, name: a.adset, owner: a.owner, ads: [] }).ads.push(a); });
    const rows = Object.values(by).map(g => { const x = AS[g.id] || {}; const sp = g.ads.reduce((s, a) => s + a.spend, 0), k = g.ads.reduce((s, a) => s + a.k, 0);
      return { ...g, x, st: setup(AS[g.id]) || {}, sp, k, owner: x.owner || g.owner, live: g.ads.some(a => a.live), z: z => g.ads.filter(a => a.live && a.zone === z).length }; })
      .sort((a, b) => (b.owner === "moshi") - (a.owner === "moshi") || b.sp - a.sp);
    const c = v => v ? esc(v) : `<span class="sub">not read</span>`;
    const body = rows.map(r => `<tr class="${r.live ? "" : "off"}${r.owner === "moshi" ? " mo" : ""}"><td class="nm">${esc(r.name || r.id)}${r.owner === "moshi" ? ` <span class="pill acc">Moshi</span>` : ""}<br><small>${esc(r.x.campaignName || "")}${r.x.effectiveStatus && r.x.effectiveStatus !== "ACTIVE" ? " · " + esc(title(r.x.effectiveStatus)) : ""}</small></td><td>${c(r.st.objective)}</td><td>${c(r.st.goal)}</td><td>${c(r.st.attribution)}</td><td>${c(r.st.bid)}</td><td>${c(r.st.budget)}</td><td>${c(r.st.learning)}</td><td class="n">${money(r.sp)}</td><td class="n">${money(r.k ? r.sp / r.k : null)}</td><td class="n"><span class="zs3"><b style="color:oklch(.55 .15 150)">${r.z("scale")}</b> / ${r.z("test")} / <b style="color:oklch(.58 .19 28)">${r.z("kill")}</b></span></td></tr>`).join("");
    return glass(`<div><h2>How each ad set is set up</h2><p class="sub">Objective, what Meta optimizes for, attribution window, bid strategy, budget and learning status, next to how the ad set's live ads score at the current target. Moshi ad sets first. Meta only returns delivery settings for Moshi ad sets and merchant ad sets it reports active, so "not read" means unknown, not "none".</p></div>
      <details open><summary>${rows.length} ad sets</summary><div class="tw"><table><thead><tr><th>Ad set</th><th>Objective</th><th>Optimized for</th><th>Attribution</th><th>Bid</th><th>Budget</th><th>Learning</th><th>Spend</th><th>CPA</th><th>Live ads S / T / K</th></tr></thead><tbody>${body}</tbody></table></div></details>`);
  }

  const glass = inner => `<section class="glass">${inner}</section>`;
  const srcLabel = () => T !== T0 ? `your what-if target (built with ${money(T0)})` : D.target.source === "merchant" ? "your target" : "account blended CPA, used as the target";
  const lo = Math.max(1, Math.round(T0 * 0.4)), hi = Math.round(T0 * 2.5);

  function render() {
    classify();
    const vis = ads.filter(visible), live = vis.filter(a => a.live), cnt = z => live.filter(a => a.zone === z).length, all = z => vis.filter(a => a.zone === z).length, visSpend = vis.reduce((x, a) => x + a.spend, 0);
    const killSpend = live.filter(a => a.zone === "kill").reduce((s, a) => s + a.spend, 0);
    top.innerHTML = `<div class="tiles">
      <div class="card tile scale"><small>Scale zone</small><b>${cnt("scale")}</b><small>live ads, 90% sure they beat target</small></div>
      <div class="card tile"><small>Test zone</small><b>${cnt("test")}</b><small>live ads, keep spending and watch</small></div>
      <div class="card tile kill"><small>Kill zone</small><b>${cnt("kill")}</b><small>live ads, 90% sure they miss target</small></div>
      <div class="card tile"><small>Spend on live kill-zone ads</small><b>${money(killSpend)}</b><small>${visSpend ? Math.round(killSpend / visSpend * 100) : 0}% of ${own === "all" ? "all" : "this"} spend; ideally near zero</small></div>
    </div>`;
    document.getElementById("lg1").innerHTML = `<span><i style="background:${ZC.scale}"></i>Scale ${all("scale")}</span><span><i style="background:${ZC.test}"></i>Test ${all("test")}</span><span><i style="background:${ZC.kill}"></i>Kill ${all("kill")}</span>${markMoshi && vis.some(isMoshi) ? `<span><i class="dia"></i>Moshi ad</span>` : ""}${vis.length ? "" : `<span>No ads match these toggles.</span>`}`;
    document.querySelectorAll("#own button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.own === own)));
    document.getElementById("sub1").textContent = `Each dot is an ad. Curves mark where we're 90% sure it beats or misses ${money(T)}, ${srcLabel()}. Scroll to zoom the spend axis.`;
    const lg2 = document.getElementById("lg2"); lg2.className = "lg chips2" + (sel ? " sel" : "");
    lg2.innerHTML = ["eff", "reach", "prec", "kc"].map(g => `<button class="chip${sel === g ? " on" : ""}" data-g="${g}"><i style="background:${GC[g]}"></i>${GROUP[g]} ${grouped.filter(a => a.group === g && visible(a)).length}</button>`).join("");
    dyn.innerHTML = `
    ${detail()}
    ${glass(`<div><h2>What to do with each ad</h2><p class="sub">Both charts read together. Raise budgets 5–15% at a time; efficient-growth winners can go faster. Reach plays in the kill zone get a target ${bp}% higher before they're cut, since cheap reach often buys journeys that close later.</p></div>${table()}`)}
    ${adsetTable()}
    ${(D.notes || []).length ? glass(`<h2>How to read these numbers</h2><ul class="l">${D.notes.map(n => `<li class="sub">${esc(n)}</li>`).join("")}</ul>`) : ""}
    <p class="sub">Read-only report. Nothing was paused or changed. Zones use a Bayesian test on purchase counts (Jeffreys prior, 90% threshold); a scale call also needs at least 3 purchases. Groups split at the medians of ads with at least one purchase (${grouped.length}).</p>`;
    document.getElementById("src").textContent = srcLabel();
    document.getElementById("rs").hidden = T === T0;
    drawCharts();
  }
  app.innerHTML = `    <div class="hd">${LOGO}<span class="mn">${esc(D.merchant)} × Moshi</span><div class="pl"><span class="pill">${esc(D.window.from)} → ${esc(D.window.to)}</span><span class="pill">${ads.length} ads · ${money(allSpend)}</span></div></div>
    <div class="hero"><h1>Scale or kill</h1><p class="dek">${esc(D.summary)}</p></div>
    <div class="card ctl"><label for="tn">Target CPA</label><input id="tn" type="number" min="1" step="1" value="${Math.round(T)}"><input id="tr" type="range" min="${lo}" max="${hi}" step="1" value="${Math.round(T)}" aria-label="Target CPA"><small id="src"></small><button id="rs" hidden>Reset to ${money(T0)}</button><input id="find" list="adl" placeholder="Find an ad by name" aria-label="Find an ad"><datalist id="adl">${ads.map(a => `<option value="${esc(a.name)}">`).join("")}</datalist></div><div id="tip" role="tooltip" hidden></div>
<div class="card ctl tg"><span class="tl">Show</span><div class="seg" id="own" role="group" aria-label="Whose ads"><button data-own="all" aria-pressed="true">All ${ads.length}</button><button data-own="merchant" aria-pressed="false">${esc(D.merchant)}'s own ${ads.length - ads.filter(isMoshi).length}</button><button data-own="moshi" aria-pressed="false">Moshi ${ads.filter(isMoshi).length}</button></div><label class="sw"><input type="checkbox" id="mk" checked> Mark Moshi ads</label><label class="sw"><input type="checkbox" id="off" checked> Show paused ads</label>${ads.some(isMoshi) && !ads.some(a => isMoshi(a) && a.live) ? `<small>All of Moshi's ads are paused in this window.</small>` : ""}</div>
<div id="top"></div>
    <div class="charts">
      <section class="card cc"><h2><span class="badge">1</span>Scale &amp; Kill</h2><p class="sub" id="sub1"></p><div class="lg" id="lg1"></div><div class="ec" id="ec1" role="img" aria-label="Spend versus CPA for each ad, with the kill and scale curves"></div><p class="sub mono" id="bnote">Tip: use the box tool (top right of chart 1) to select a group of ads.</p></section>
      <section class="card cc"><h2><span class="badge">2</span>CPMr vs CPA</h2><p class="sub">Bubble = reach. Split at the account medians. Tap a group to isolate it.</p><div class="lg chips2" id="lg2"></div><div class="ec" id="ec2" role="img" aria-label="Cost to reach 1,000 people versus CPA for each ad, bubbles sized by reach"></div></section>
    </div>
<div id="dyn" style="display:grid;gap:16px"></div>`;
  const top = document.getElementById("top");
  document.querySelector(".charts").addEventListener("click", e => { const b = e.target.closest && e.target.closest(".chip[data-g]"); if (b) { sel = sel === b.dataset.g ? null : b.dataset.g; render(); } });
  document.getElementById("own").addEventListener("click", e => { const b = e.target.closest && e.target.closest("button[data-own]"); if (b) { own = b.dataset.own; e2 && e2.dispatchAction({ type: "brush", areas: [] }); render(); } });
  document.getElementById("mk").addEventListener("change", e => { markMoshi = e.target.checked; render(); });
  document.getElementById("off").addEventListener("change", e => { showOff = e.target.checked; render(); });
  const dyn = document.getElementById("dyn"), tn = document.getElementById("tn"), tr = document.getElementById("tr"), tip = document.getElementById("tip");
  const setHash = () => { try { history.replaceState(null, "", pick ? "#ad=" + encodeURIComponent(byI[pick].id) : location.pathname + location.search); } catch (e) {} };
  const choose = (i, scrollTo) => { pick = pick === i && !scrollTo ? null : i; setHash(); tip.hidden = true; render(); const el = document.querySelector(scrollTo || ".det"); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: scrollTo ? "start" : "nearest" }); };
  dyn.addEventListener("click", e => {
    const p = e.target.closest && e.target.closest(".pt"); if (p) return choose(+p.dataset.i);
    const r = e.target.closest && e.target.closest("tr[data-r]"); if (r) return choose(+r.dataset.r, ".charts");
    if (e.target.closest && e.target.closest("#unpick")) { pick = null; setHash(); render(); }
  });
  dyn.addEventListener("mousemove", e => {
    const p = e.target.closest && e.target.closest(".pt"); if (!p) { tip.hidden = true; return; }
    const a = byI[+p.dataset.i]; if (!a) return;
    tip.innerHTML = `<b>${esc(short(a.name, 60))}</b><br>${money(a.spend)} spent · ${a.k} purchases · CPA ${money(a.cpa)} · CPMr ${money(a.cpmr)}<br>${a.zone[0].toUpperCase() + a.zone.slice(1)}${a.group ? " · " + GROUP[a.group] : ""}${a.live ? "" : " · off"} · <i>click for details</i>`;
    tip.hidden = false; const x = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8), y = e.clientY + 16 + tip.offsetHeight > innerHeight ? e.clientY - tip.offsetHeight - 10 : e.clientY + 16;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  });
  dyn.addEventListener("mouseleave", () => { tip.hidden = true; });
  document.getElementById("find").addEventListener("change", e => { const a = ads.find(x => x.name === e.target.value); if (a) { e.target.value = ""; choose(a.i, ".charts"); } });
  const set = (v, from) => { v = Math.round(+v); if (v > 0 && isFinite(v)) { T = v; if (from !== tn) tn.value = v; if (from !== tr) tr.value = v; render(); } };
  tn.addEventListener("change", e => set(e.target.value, tn));
  tr.addEventListener("input", e => set(e.target.value, tr));
  document.getElementById("rs").addEventListener("click", () => set(T0));
  try { const m = /ad=([^&]+)/.exec(location.hash); const a0 = m && ads.find(x => String(x.id) === decodeURIComponent(m[1])); if (a0) pick = a0.i; } catch (e) {}
  render();
})();
</script>
</body>
</html>
````
