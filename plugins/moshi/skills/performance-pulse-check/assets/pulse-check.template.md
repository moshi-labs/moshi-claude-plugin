# the pulse-check report template

The page for the pulse-check report. To render it, copy everything inside the fenced block below, exactly as it is, into a new HTML artifact or `.html` file. Then replace only the `const DATA = null;` line with your `const DATA = {...};` block, as SKILL.md describes. Leave the rest of the page as it is.

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Moshi Pulse Check</title>
<style>
:root { color-scheme: light; --app-bg: oklch(0.958147 0 0); --app-text: oklch(0.225591 0.006566 258.364);
  --app-title: oklch(0.18 0.04 260); --app-sub: oklch(0.42 0.025 252); --field-wash: .46; }
:root[data-theme="dark"], :root.dark { color-scheme: dark; --app-bg: oklch(0.075 0.001 250); --app-text: oklch(0.96 0.003 250);
  --app-title: oklch(0.97 0.005 262); --app-sub: oklch(0.72 0.014 262); --field-wash: .24; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { color-scheme: dark; --app-bg: oklch(0.075 0.001 250); --app-text: oklch(0.96 0.003 250);
  --app-title: oklch(0.97 0.005 262); --app-sub: oklch(0.72 0.014 262); --field-wash: .24; } }

html { background: var(--app-bg); color: var(--app-text); }

.app-display { font-family: ui-rounded, system-ui, sans-serif; font-weight: 600; letter-spacing: -0.03em; line-height: 1.05; text-wrap: balance; color: var(--app-title); }
.app-sub { line-height: 1.45; text-wrap: balance; color: var(--app-sub); }
.app-body { font-family: ui-rounded, system-ui, sans-serif; }
.app-label { font-family: ui-monospace, monospace; font-weight: 500; letter-spacing: .06em; text-transform: uppercase; color: var(--app-sub); }

:focus-visible { outline: 2px solid var(--app-text); outline-offset: 2px; }
html::before { content: ""; position: fixed; inset: 0; z-index: -1; pointer-events: none;
  background: linear-gradient(172deg, transparent 32%, rgb(239 211 172 / var(--field-wash)) 46%, rgb(174 211 187 / var(--field-wash)) 57%,
    rgb(144 194 221 / var(--field-wash)) 68%, rgb(190 167 231 / var(--field-wash)) 78%, transparent 94%);
  -webkit-mask-image: radial-gradient(ellipse 42% 38% at 50% 48%, rgb(0 0 0 / .15) 15%, black 100%);
  mask-image: radial-gradient(ellipse 42% 38% at 50% 48%, rgb(0 0 0 / .15) 15%, black 100%); }
:root {
  --surface: light-dark(white, #1d1e20);
  --surface-2: light-dark(var(--app-bg), #2c2d2f);
  --border: light-dark(oklch(.92494 0 0), #35373b);
  --border-strong: light-dark(oklch(.869944 0 0), #55575d);
  --text: var(--app-text);
  --text-2: var(--app-sub);
  --hd: ui-rounded, system-ui, sans-serif;
  --mono: ui-monospace, monospace;
  --r: 10px;
  --r-lg: 12px;
}
* { box-sizing: border-box }
body { margin: 0; color: var(--text); font: 15px/1.45 ui-rounded,system-ui,sans-serif; font-variant-numeric: tabular-nums }
.wrap { padding: clamp(16px, 3.5vw, 36px); display: grid; grid-template-columns: minmax(0,1fr); gap: 16px; overflow-wrap: anywhere }
.hd { display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-strong); padding-bottom: 15px }
.wordmark { display: inline-flex; color: light-dark(#1e1e1e,#f9f9f7) }
.wordmark svg { width: 87px; height: auto }
.hd .app-label { font-size: 11px }
h1 { font: 600 clamp(27px,4.3vw,39px)/1.08 var(--hd); color: var(--app-title); letter-spacing: -.03em; margin: 0; text-wrap: balance }
p { margin: 0 }
.panel { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-lg); padding: 18px; min-width: 0 }
.label { display: flex; align-items: center; gap: 8px; font: 500 11px/1.35 var(--mono); text-transform: uppercase; letter-spacing: .06em; color: var(--text-2) }
.label::before { content: ""; width: 7px; height: 7px; border-radius: 2px; background: #a78bde; flex: none }
:root{--primary:light-dark(#7356c6,#c2acee);--accent-soft:light-dark(#f1ecfb,#352e44);--accent-strong:light-dark(#6448aa,#d8c6ff);--mint:#70c9a8;--mint-soft:light-dark(#d9f2e5,#193b31);--mint-strong:light-dark(#1d6a48,#91dfbd);--rose:light-dark(#9b412d,#ffb39f);--rose-soft:light-dark(#fcece7,#472923);--warning:light-dark(#8b5200,#ffcd80);--r-pill:999px}
h2,h3{font-family:var(--hd);margin:0;letter-spacing:-.01em;text-wrap:balance}
h2{font-size:20px;font-weight:600}
h3{font-size:15px;font-weight:600}
.num,.bar .v{font-family:var(--mono);font-variant-numeric:tabular-nums} .tv{font-variant-numeric:tabular-nums}
.panel{display:grid;gap:14px}
.card{border-radius:var(--r);border:1px solid var(--border);background:var(--surface)}
.pill{display:inline-flex;align-items:center;gap:4px;border-radius:var(--r-pill);padding:3px 8px;font:500 12px/1.25 ui-rounded,system-ui,sans-serif;background:var(--surface-2);color:var(--text-2);white-space:nowrap;vertical-align:middle}
.pill.mint{background:var(--mint-soft);color:var(--mint-strong)}.pill.acc{background:var(--accent-soft);color:var(--accent-strong)}.pill.rose{background:var(--rose-soft);color:var(--rose)}
.sub,.ts,.meta,.rn,small,.tl{color:var(--text-2);font-size:13px}
.timing{margin-top:14px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.hero p{margin-top:8px;font-size:16px;color:var(--text-2)}
.hero p.dek{color:var(--text)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.tile{padding:12px 14px;display:grid;gap:2px}.tv{font-size:22px;font-weight:500}
.st{display:grid;grid-template-columns:minmax(0,12rem) minmax(0,1fr);gap:4px 20px;align-items:start;padding:2px 0 12px}.st+.st{border-top:1px solid var(--border);padding-top:10px}
.stl{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;padding-top:24px}
.now{position:relative;height:28px;font-size:12px}.now span{position:absolute;bottom:9px;left:var(--l);transform:translateX(calc(var(--p) * -1));white-space:nowrap}.now i{position:absolute;bottom:0;left:var(--l);width:1px;height:8px;background:var(--text)}
.sgs,.gl{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px}
.sg{height:14px;border:1px solid var(--border-strong);border-radius:3px;overflow:hidden}.sg.on{border-color:var(--primary)}
.gl{font-size:11px;line-height:1.3;color:var(--text-2)}.gl div{border-left:1px solid var(--border-strong);padding:4px 0 0 5px;min-width:0;overflow-wrap:anywhere}.gl b{color:var(--text);font-weight:600}.gl .cur{color:var(--text)}.gl .rs{border-left:2px solid var(--primary)}
canvas.dv{display:block;image-rendering:pixelated;max-width:100%}
.cw{min-width:0}
ul.l{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.dot{display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--text-2);margin-right:6px}.dot.moshi{background:var(--primary)}
.bar{display:grid;grid-template-columns:minmax(0,11rem) minmax(0,1fr) 6.5rem;gap:4px 12px;align-items:center;font-size:14px}
.bar .v{text-align:right;white-space:nowrap}
.cmp{display:grid;gap:8px;padding:12px 0;border-top:1px solid var(--border)}
.nh{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.hero p.dek{font:600 19px/1.35 var(--hd)}.hl{color:var(--accent-strong)}
.wb{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}.wb>div{border:1px solid var(--border);border-radius:var(--r);padding:10px 12px;background:var(--accent-soft);display:grid;gap:2px;align-content:start}.wb b{font:700 26px/1.2 var(--hd);color:var(--accent-strong)}
.reach{padding:12px 14px;border-radius:var(--r);background:var(--mint-soft);font-size:14px}
.whl{display:grid;gap:6px}.whr{display:grid;grid-template-columns:minmax(0,1fr) 4.5rem 6rem 30px;gap:10px;align-items:center;font-size:13px;min-height:38px;padding:0 6px;border-bottom:1px solid var(--border)}.whr>:nth-child(n+2){text-align:right;justify-self:end}.whr.x{font-size:11px;color:var(--text-2);min-height:0;border:0}.whr.hi{background:var(--accent-soft);border-radius:6px;font-weight:600}
.who{display:flex;align-items:center;gap:8px;min-width:0}.who>span:nth-child(2){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ca{position:relative;flex:none;width:26px;height:26px;border-radius:50%;overflow:hidden;background:var(--accent-soft);color:var(--accent-strong);display:grid;place-items:center;font-size:11px;font-weight:600}.ca img,.adc img{width:100%;object-fit:cover}.ca img{position:absolute;inset:0;height:100%}
.vb{display:inline-grid;place-items:center;flex:none;width:14px;height:14px;border-radius:50%;background:var(--accent-strong);color:var(--surface);font-size:9px}
.msgb{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;color:var(--primary);background:var(--accent-soft)}.msgb:hover{background:var(--accent-strong);color:var(--surface)}
.adg{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,260px));gap:12px}.adc{padding:12px;display:grid;gap:8px;align-content:start}.adc img{aspect-ratio:4/5;border-radius:8px}
.al{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:10px;font-size:13px;align-items:baseline}.al.me span:first-child{font-weight:600}.al i{grid-column:2/-1;color:var(--text-2)}
.cvr{display:flex;gap:14px;align-items:center}.cvr>b{font:700 34px/1 var(--hd)}.cvr small{display:block}
.cbtn{justify-self:start;padding:10px 16px;border-radius:var(--r-pill);background:var(--accent-strong);color:var(--surface);font-weight:600;text-decoration:none}
.tw{overflow-x:auto;overflow-wrap:normal}
table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--border);vertical-align:top}th{color:var(--text-2);font-weight:500}
.nocv canvas.dv{display:none}
.ban{border-radius:var(--r-lg);padding:14px 16px;background:var(--rose-soft);color:var(--text);border:1px solid var(--rose)}.ban ul{margin:6px 0 0;padding-left:18px;font-size:14px}
.hero p.sub{font-size:13px}.ov{display:grid;gap:10px}
:focus-visible{outline:2px solid var(--primary);outline-offset:2px;border-radius:4px}
@media (max-width:560px){.bar{grid-template-columns:minmax(0,1fr) 6.5rem}.bar .cw{grid-column:1/-1;grid-row:2}.whr{grid-template-columns:minmax(0,1fr) 3.5rem 4.5rem 30px;gap:6px}.st{grid-template-columns:minmax(0,1fr)}.stl{padding-top:0}.panel{padding:16px}}
</style>
</head>
<body>
<main class="wrap app-content" id="app"></main>
<script>
const LOGO="<span class=\"wordmark\" role=\"img\" aria-label=\"Moshi\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"122\" height=\"36\" viewBox=\"134,134,731,216\" fill=\"currentColor\"><path d=\"M437.72,191.62C457.56,190.56,475.95,193.81,492.37,205.27C502.22,212.14,516.23,226.9,514.07,239.98C511.5,255.58,478.17,249.29,484.33,270.21C487.73,281.76,512.21,278.61,514.12,292.71C516.05,306.94,500.27,322.41,489.24,329.28C461.78,346.38,418.07,344.59,392.99,323.69C384.63,316.72,372.5,301.99,376.61,290.37C380.94,278.11,405.03,281.36,406.27,268.01C407.6,253.68,393.31,254.35,384.18,249.32C366.62,239.64,380.56,219.6,390.93,210.28C403.34,199.12,421.09,192.51,437.72,191.62ZM442.65,228.28C420.53,230.57,418.19,257.58,420.83,276.18C423.06,291.88,427.65,304.45,446.41,304C467.98,303.49,470.39,279.34,469.47,260.98C468.57,243.12,462.96,226.17,442.65,228.27V228.28Z\"/><path d=\"M836.67,187.241"
+ "C850.024,187.241,860.85,176.415,860.85,163.061C860.85,149.707,850.024,138.881,836.67,138.881C823.316,138.881,812.49,149.707,812.49,163.061C812.49,176.415,823.316,187.241,836.67,187.241Z\"/><path d=\"M138.901,204.411C138.901,204.311,138.901,204.201,138.911,204.101C139.431,198.591,142.891,194.121,148.651,193.471C173.441,190.701,151.941,228.401,168.601,234.501C182.061,239.421,187.351,220.571,193.181,211.961C205.281,194.081,225.091,187.591,246.061,193.521C259.441,197.301,268.621,208.901,272.741,221.791C273.501,224.171,276.741,224.461,277.881,222.231L277.911,222.161C289.291,200.011,307.291,188.331,332.891,192.421C357.421,196.341,366.351,217.381,366.811,240.081V317.861C366.801,330.571,356.501,340.851,343.791,340.851V340.871C331.081,340.871,320.781,330.571,320.781,317.861V250.051C320.781,249.971,320.781,249.891,320.781,249.811C317.691,220.911,276.471,221.911,275.841,252.391V317.841"
+ "C275.851,330.551,265.551,340.851,252.841,340.851C240.131,340.851,229.831,330.551,229.831,317.841V252.231C229.831,252.161,229.831,252.081,229.831,252.011C229.041,219.951,185.151,222.771,184.901,253.401C184.901,253.461,184.901,253.511,184.901,253.571C184.901,255.461,184.901,293.781,184.901,317.851C184.901,330.561,174.601,340.861,161.891,340.861C149.181,340.861,138.881,330.561,138.881,317.851V204.411H138.901Z\"/><path d=\"M690.779,138.891C701.739,138.891,710.639,145.131,710.639,160.251C710.049,177.301,707.069,191.271,694.199,203.201C688.079,208.871,679.519,212.971,677.079,221.671C673.389,234.791,684.019,245.521,697.149,241.451C706.259,238.621,711.069,225.031,716.099,217.421C727.599,200.021,740.699,191.821,762.269,193.201C788.769,194.891,801.609,215.671,803.439,240.161C803.479,240.681,803.499,241.211,803.499,241.741V317.461C803.489,330.391,793.009,340.861,780.079,340.861H779.569"
+ "C767.359,340.861,757.459,330.961,757.459,318.751V253.881C757.459,253.291,757.459,252.691,757.399,252.091C754.519,221.631,713.589,224.521,710.689,254.271C710.629,254.871,710.609,255.481,710.609,256.091V318.521C710.609,330.861,700.619,340.861,688.279,340.861H686.889C674.579,340.861,664.609,330.881,664.609,318.581V160.271C664.609,146.091,673.499,138.901,684.469,138.901H690.779V138.891Z\"/><path d=\"M646.21,265.221C655.88,275.221,657.31,289.961,653.68,302.991C642.36,343.571,577.99,348.561,546.34,332.021C542.71,330.121,539.41,327.901,536.45,325.391C523.76,314.631,529.07,293.891,545.27,290.101C553.25,288.231,561.79,290.961,566.74,297.501C569.64,301.331,573.69,304.151,578.93,305.761C588.6,308.731,610.44,308.211,611.76,294.781C612.99,282.301,596.6,288.341,592.77,276.341C588.94,264.341,597.34,254.861,608.72,253.171C622.02,251.191,636.82,255.521,646.2,265.231L646.21,265.221Z\"/><path d=\""
+ "M640.461,207.769C640.531,207.839,640.611,207.909,640.681,207.979C651.241,218.219,646.081,236.159,631.771,239.569L627.911,240.489C620.721,242.199,613.071,239.649,608.691,233.689C606.111,230.179,602.471,227.529,597.841,226.139C588.821,223.429,568.471,224.249,566.921,236.559C565.281,249.589,581.091,243.629,585.571,254.539C590.481,266.519,581.991,277.099,570.011,278.769C549.751,281.589,525.721,267.579,523.661,246.079C521.151,219.869,538.691,200.939,562.941,194.569C586.261,188.449,622.141,190.269,640.461,207.779V207.769Z\"/><path d=\"M837.47,267.461C834.17,256.241,841.6,252.431,850.09,249.241C856.57,246.801,860.85,240.611,860.85,233.691V215.571C860.85,202.221,850.02,191.391,836.67,191.391C823.32,191.391,812.49,202.221,812.49,215.571V316.741C812.49,330.091,823.32,340.921,836.67,340.921C850.02,340.921,860.85,330.091,860.85,316.741V292.581C860.85,285.581,856.46,279.351,849.88,276.951"
+ "C844.13,274.851,838.94,272.451,837.47,267.461Z\"/></svg></span>";
const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],DY=864e5,GATES=[4,8,15,31];
const STG=[['Learning','day 1–3'],['Early read','day 4–7'],['First fair read','day 8–14'],['Fatigue watch','day 15–30'],['Full verdict','day 31+']];
const MET=['spend','impressions','linkClicks','ctr','cpc','cpm','conversations','costPerConversation','purchases','purchaseValue','roas','cpa','frequency','ads'],AGE=['age','stage','nextGate','nextGateDate'];
const MON=['spend','cpc','cpm','costPerConversation','purchaseValue','cpa','costPerChat','provenRevenue','closerRevenue'],LOW=['cpc','costPerConversation','cpa'];
const LBL={ctr:'CTR',cpc:'CPC',costPerConversation:'Cost per conversation',cpa:'CPA',roas:'ROAS'};
const RK=['significant_edit','budget_major','new_ad','targeting','optimization'];
const CHS={click_through:'clicked a link',product_view:'product view',cart:'cart',checkout:'checkout',purchase:'bought'};
const PLANE='<svg viewBox="0 0 24 24" width=16 height=16 fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden=true><path d="M22 3 9.2 10.1"/><path d="M22 3 15 21l-5.8-10.9L2 7.5 22 3Z"/></svg>';
const PM=['purchases','purchaseValue','roas','cpa'],NR='Meta’s default for this ad set (not reported)';
const N0=()=>Object.create(null);
let CMPS=[],D,W,REF,AO,CUR='USD',TZ='UTC',ERR=[],CH=[],INK={},T=0,MOV,RUN,SH,ACT=0,VIS=new Set(),BADF,IX={c:N0(),s:N0(),a:N0()},FULL,MC=[],COV=[],PR=null,MA={},CA={},OV={a:new Set,s:new Set,c:new Set};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pd=s=>Date.parse(s+'T00:00:00Z'),ds=n=>new Date(n).toISOString().slice(0,10),dd=(a,b)=>Math.round((pd(a)-pd(b))/DY),addD=(s,n)=>ds(pd(s)+n*DY);
const isD=s=>typeof s=='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&!isNaN(pd(s))&&ds(pd(s))==s;
function dOK(o,k,path,req){const v=o[k];if(v==null&&!req||isD(v))return 1;bad(8,`${path} is not a YYYY-MM-DD date`);o[k]=null;return 0}
function lD(t){try{const p={};new Intl.DateTimeFormat('en-US',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(t||NaN)).forEach(x=>p[x.type]=x.value);const s=`${p.year}-${p.month}-${p.day}`;return isD(s)?s:null}catch(e){return null}}
const fD=s=>s?new Date(pd(s)).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}):'—',wd=o=>fD(o.start)+' – '+fD(o.end);
const fT=s=>{try{return s?new Date(s).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZone:TZ,timeZoneName:'short'}):'—'}catch(e){return s}};
const ok=v=>v!=null&&isFinite(v);
const fM=v=>{if(!ok(v))return'—';const a=Math.abs(v);if(!CUR)return v.toLocaleString('en-US',{maximumFractionDigits:a>=100?0:2});try{return new Intl.NumberFormat('en-US',{style:'currency',currency:CUR,notation:a>=1e6?'compact':'standard',maximumFractionDigits:a>=1e6?1:a>=100?0:2}).format(v)}catch(e){return v.toFixed(2)+' '+String(CUR).replace(/\W/g,'')}};
const fN=v=>ok(v)?Math.round(v).toLocaleString('en-US'):'—',fP=v=>ok(v)?(v*100).toFixed(2)+'%':'—',s1=n=>n==1?'':'s';
const fK=v=>ok(v)?v.toLocaleString('en-US',{notation:'compact',maximumFractionDigits:v<1e4||v>=1e6?1:0}).replace('K','k'):'—',fO=v=>fM(v).replace(/\.00$/,'');
const url=(v,path,img)=>v==null||v===''?null:typeof v=='string'&&(/^https:\/\/[^\s"<>]+$/i.test(v)||img&&/^data:image\/[\w+.-]+;base64,[\w+/=]+$/.test(v))?v:bad(14,`${path} is not an https link`);
function fmt(k,v){if(!ok(v))return'—';if(MON.includes(k))return fM(v);if(k=='ctr')return fP(v);if(k=='roas')return v.toFixed(2)+'x';if(k=='frequency')return v.toFixed(2);return fN(v)}
const adsOf=e=>e.daily?[e]:e.ads?e.ads:e.adsets?e.adsets.flatMap(s=>s.ads):[];
const rowsOf=es=>es.flatMap(adsOf).flatMap(a=>a.daily||[]);
const inW=r=>r.date>=W.start&&r.date<=W.end;
const frq=r=>r.frequency!=null?r.frequency:r.reach>0&&r.impressions!=null?r.impressions/r.reach:null;
function agg(rows,n){const S=k=>rows.reduce((t,r)=>r[k]==null?t:(t||0)+r[k],null);const sp=S('spend'),im=S('impressions'),lc=S('linkClicks'),cv=S('conversations'),pu=S('purchases'),pv=S('purchaseValue');
let fw=0,fi=0;rows.forEach(r=>{const f=frq(r);if(f!=null&&r.impressions){fw+=f*r.impressions;fi+=r.impressions}});
const q=(a,b,m=1)=>a==null||!b?null:a/b*m;
return{spend:sp,impressions:im,linkClicks:lc,conversations:cv,purchases:pu,purchaseValue:pv,ctr:q(lc,im),cpc:q(sp,lc),cpm:q(sp,im,1e3),costPerConversation:q(sp,cv),cpa:q(sp,pu),roas:q(pv,sp),frequency:fi?fw/fi:null,ads:n}}
const first=e=>{const c=camp(e),s=e.startTime||c.startTime,r=adsOf(e).map(a=>a.r1).filter(Boolean).sort()[0],x=r&&dd(AO||REF,r);return(r&&!(s&&(r<=s||x>=28&&x<=31))?r:s)||(c.owner=='moshi'&&D.moshi&&D.moshi.firstLaunch)||null};
const camp=e=>e.c||e;
function resetOf(e,cap){const f=first(e),ids=e.adsets?[e.id]:[e.id,e.c.id,...e.ads.map(a=>a.id)],k=d=>d&&!(cap&&d>cap)?d:null;let r=e.adsets?e.adsets.map(s=>resetOf(s,cap)).filter(Boolean).sort().pop():k(e.lastLearningReset);
D.changes.forEach(x=>{if(x.source=='meta'&&RK.includes(x.kind)&&ids.includes(x.entityId)&&k(x.date)&&(!r||x.date>r))r=x.date});return f&&r&&r>f?r:null}
const lastDel=es=>(x=>x&&dd(AO||REF,x)>=2?x:null)(es.flatMap(adsOf).flatMap(a=>a.d0||a.daily||[]).filter(r=>r.impressions>0).map(r=>r.date).sort().pop()),upTo=(s,T)=>s.l&&s.l<T?s.l:T;
const clk=e=>{const f=first(e),x=camp(e).owner=='moshi'?lastDel([e]):null,l=x&&f&&x>=f?x:null;return f?{d:resetOf(e,l)||f,f,l}:null};
function stg(s){if(!s||!REF)return null;const age=dd(s.l||AO||REF,s.d)+1,g=s.l?null:GATES.find(x=>x>age)??null;return{age,s,i:age<4?0:age<8?1:age<15?2:age<31?3:4,g,gd:g?addD(s.d,g-1):null}}
const stage=e=>stg(clk(e));
function gateTxt(g,c){return g==4?'cost per chat and first carts':g==8?(c.objective=='sales'?'first fair CPA and ROAS read':c.objective=='engagement'?'first fair cost-per-chat read':'first fair cost read'):g==15?'fatigue and frequency read':g==31?'full verdict: scale, iterate or cut':'full verdict window'}
const bad=(code,msg)=>{const s=`Check ${code}: ${msg}`;if(!ERR.includes(s))ERR.push(s);return null};
const ageV=(k,g)=>!g||g.s.l&&k[0]=='n'?[k,null]:k=='age'?['s','day '+g.age]:k=='stage'?['s',STG[g.i][0]]:k=='nextGate'?['s',g.g?'day '+g.g:'none']:['s',fD(g.gd)];
const setsOf=e=>e.adsets||(e.daily?[e.s]:[e]);
function lab(es){const al=[...new Set(es.flatMap(setsOf))],ps=al.filter(s=>rowsOf([s]).some(r=>r.purchases>0)),ss=ps.length?ps:al,u=ss.find(s=>!('attributionSetting'in s));if(u)throw[12,`ad set ${u.id} has no attributionSetting, so its purchases would show with no window`];return[...new Set(ss.map(s=>s.attributionSetting||NR))].join('; ')}
const ev=e=>setsOf(e).some(s=>/engaged/i.test(s.attributionSetting||'')),rw=c=>adsOf(c).flatMap(a=>a.d0||a.daily),spW=c=>agg(rw(c).filter(inW),0).spend||0;
const ovx=e=>(e.daily?OV.a:e.adsets?OV.c:OV.s).has(e.id);
const hd=(C,t)=>{if(C.owner=='moshi'&&PR&&C!=PR&&spW(C)<spW(PR)-.005)throw[13,`the headline cites ${C.name} (${t}), not the primary campaign ${PR.name}`]};
const cpChat=()=>{const m=D.moshi||{},dc=FULL&&MC.find(c=>c.dup);if(dc)throw[10,dc.dup];return FULL&&CA.conversations?(ok(CA.spend)?CA.spend/CA.conversations:null):ok(m.spend)&&ok(m.chatsFromAds)&&m.chatsFromAds?m.spend/m.chatsFromAds:null};
function val(p,b,x){if(p=='cmp'){const[i,k]=b.split('.'),c=CMPS[+i];if(!c||!/^\d+$/.test(i)||!['moshi','merchant','note'].includes(k))throw[3,`{cmp:${b}} points to nothing`];if(!c.ok)throw c.err||[2,`{cmp:${b}} cites a failed comparison`];if(x=='h')hd(c.mc,`{cmp:${b}}`);return k=='note'?['s',c.note]:[c.metric,c.v[k=='moshi'?0:1],c.lab&&c.lab[k=='moshi'?0:1]]}
if(p=='m'){const m=D.moshi||{};if(AGE.includes(b)){if(b[0]!='n'){const rs=D.campaigns.filter(c=>c.owner=='moshi'&&(g=>g&&g.d!=g.f)(clk(c)));if(rs.length)throw[7,`{m:${b}} ignores the learning reset; cite {c:${rs[0].id}.${b}}`]}const g=b[0]=='n'?mGate():mStage();if(!g&&BADF)throw[8,`{m:${b}} needs a valid moshi.firstLaunch`];return ageV(b,g)}if(b=='firstLaunch'){if(!m[b])throw BADF?[8,`{m:${b}} needs a valid moshi.firstLaunch`]:[9,`{m:${b}} has no value`];return['s',fD(m[b])]}if(b=='costPerChat')return['costPerChat',cpChat()];if(Object.hasOwn(m,b)&&b!='cpa'&&b!='roas')return[b,m[b]];throw[3,`{m:${b}} points to nothing`]}
const i=b.lastIndexOf('.'),id=b.slice(0,i),k=b.slice(i+1);let es;
if((k=='roas'||k=='cpa')&&D.mode=='moshi_only')throw[1,`{${p}:${b}} would show ${k.toUpperCase()} in moshi_only mode`];
if(p=='all'){if(id!='moshi'&&id!='merchant')throw[3,`{all:${b}} points to nothing`];es=D.campaigns.filter(c=>c.owner==id);const pc=es.find(c=>pulled(c)!='all');if(pc)throw[6,`{all:${b}} includes ${pc.name}, which has adsPulled "${pulled(pc)}"`];if(!es.length)throw id=='merchant'?[6,`{all:${b}} has no merchant campaign`]:[3,`{all:${b}} has no Moshi campaign`]}
else{const e=p.length==1&&'csa'.includes(p)&&IX[p][id];if(!e)throw[3,`{${p}:${b}} points to nothing`];es=[e]}
if(!MET.includes(k)&&!(AGE.includes(k)&&'cs'.includes(p)&&p.length==1))throw[3,`{${p}:${b}} uses unknown metric "${k}"`];
if(p.length==1&&'cs'.includes(p)&&part(es[0]))throw[6,`{${p}:${b}} cites ${p=='c'?'a campaign':'an ad set'} with only its top ads pulled`];
if(x&&p=='all'&&es.some(e=>e.owner=='merchant'&&(ovx(e)||e.adsets.some(ovx))))throw[11,`{${p}:${b}} covers your campaigns that run Moshi’s creative`];
if(x&&p!='all'){const e=es[0],C=camp(e);if(x=='h')hd(C,`{${p}:${b}}`);if(!AGE.includes(k)&&C.owner=='merchant'&&ovx(e))throw[11,`{${p}:${b}} cites your ad, ad set or campaign that runs Moshi’s creative`]}
if(AGE.includes(k))return ageV(k,stage(es[0]));
const de=es.find(e=>e.dup);if(de)throw[10,de.dup];
return[k,agg(rowsOf(es).filter(inW),es.reduce((n,e)=>n+(e.daily?1:e.adsets?nAds(e):nA(e)),0))[k],PM.includes(k)&&lab(es)]}
function tok(str,x){let fail=0,mal=0,o='';const seen=new Set,P=String(str).split(/(\{[a-z]+:[^{}]+\})/);
for(let j=0;j<P.length;j++){const s=P[j];if(!(j&1)){if(/[{}]/.test(s))mal=1;o+=esc(s);continue}const[,p,b]=s.match(/^\{([a-z]+):(.+)\}$/);
try{const[k,v,l]=val(p,b,x);if(k!='s'&&!ok(v))throw[9,`${s} has no value`];o+='<span class=num>'+esc(k=='s'?v:fmt(k,v))+'</span>';
if(l&&!seen.has(l)){seen.add(l);const w=k=='purchases'&&/^ purchases?\b/.exec(P[j+1]||'');if(w){o+=w[0];P[j+1]=P[j+1].slice(w[0].length)}o+=` <small>(${esc(l.replace(' (not reported)',', not reported'))})</small>`}}catch(e){fail=1;bad(e[0]||3,e[1]||String(e))}}
if(mal){bad(3,`"${String(str).slice(0,48)}…" has a malformed token`);return null}return fail?null:o}
const badQ=q=>/[^\s@]+@[^\s@]+\.[a-z]/i.test(q)?'an email':/^\+?[\d\s().-]{7,}$/.test(q.trim())?'a phone number':null;
function cv(fn,h,label){return`<canvas class=dv ${label?`role="img" tabindex=0 aria-label="${esc(label)}"`:'aria-hidden="true"'} data-k="${CH.push(fn)-1}" data-h="${h}" style="height:${h}px"></canvas>`}
function tbl(head,rows){return`<div class=tw><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
const sec=(t,sub,body)=>`<section class=panel><div><h2 class=label>${t}</h2>${sub?`<p class=sub>${sub}</p>`:''}</div>${body}</section>`;
const pill=(t,c='')=>`<span class="pill ${c}">${esc(t)}</span>`,oN=o=>o=='engagement'?'Engagement':o=='sales'?'Sales':'Other';
const bud=e=>e.adsets?e.budgetType=='CBO'?e.dailyBudget:(a=>a.length?a.reduce((x,y)=>x+y,0):null)(e.adsets.map(s=>s.dailyBudget).filter(v=>v!=null)):e.dailyBudget??null;
const nA=s=>s.adCount??s.ads.length,nAds=c=>c.adsets.reduce((n,s)=>n+nA(s),0),mStage=()=>D.moshi&&D.moshi.firstLaunch?(fl=>stg({d:fl,f:fl,l:(x=>x&&x>=fl?x:null)(lastDel(MC))}))(D.moshi.firstLaunch):null;
const mGate=()=>{const ss=COV.map(stage).filter(Boolean);return ss.length?ss.filter(g=>g.g).sort((a,b)=>a.gd<b.gd?-1:1)[0]||ss.find(g=>!g.s.l)||ss[0]:mStage()};
const pulled=e=>e.adsets?(e.adsPulled??(e.owner=='moshi'?'all':adsOf(e).length?'top':'none')):(e.adsPulled??(x=>x!='top'?x:e.ads.length?'top':'none')(pulled(e.c))),part=e=>pulled(e)=='top';
function barFn(f,k,win,f2){return(P,w,h)=>{const L=Math.max(1,Math.round(f*(w-4)));P.r(0,0,w,h,INK.g,.07,0);P.r(0,1,L,h-2,INK[k],.55);P.s(L-1,1,1,h-2,INK[k]);if(f2>0){const M=Math.max(1,Math.round(f2*(w-4)));P.r(0,1,M,h-2,INK.p,.9);P.s(M-1,1,1,h-2,INK.p)}if(win)P.s(L+1,2,2,h-4,INK.m)}}
function barRow(name,v,f,k,extra='',win,f2){return`<div class=bar><div>${name}${win?' '+pill('ahead','mint'):''}</div><div class=cw>${cv(barFn(f,k,win,f2),16,'')}</div><div class=v>${v}${extra}</div></div>`}
function cmpOf(x){const R=x.running,mc=IX.c[x.moshiCampaignId],S=x.merchantAdsetId!=null,yc=R?mc:S?IX.s[x.merchantAdsetId]:IX.c[x.merchantCampaignId],Y=yc&&camp(yc),u=S?'ad set':'campaign',M=String(x.metric).toUpperCase(),e=r=>(bad(2,`comparison ${x.metric} ${R?'running':'day '+x.day}: ${r}`),{ok:0});
if(!mc||!yc)return e(`a ${S?'campaign or ad set':'campaign'} id is not in campaigns`);if(mc.owner!='moshi'||!R&&Y.owner!='merchant')return e('owners do not match the id fields');
let v,L=0,t,yn,note;
if(R){if(x.metric!='ctr')return e('running campaigns compare on CTR only');if(mc.dup)return(bad(10,mc.dup),{ok:0,err:[10,mc.dup]});
const a=agg(rowsOf([mc]).filter(inW),0),C=D.campaigns.filter(c=>c.owner=='merchant'&&c.objective==mc.objective).map(c=>c.adsets.map(s=>s.totals).filter((o,i)=>o&&ok(o.spend)&&ok(o.linkClicks)&&o.impressions>0&&!OV.s.has(c.adsets[i].id))).filter(o=>o.length).map(o=>{const T=k=>o.reduce((n,z)=>n+z[k],0);return[T('spend'),T('linkClicks')/T('impressions')]}),sp=C.reduce((n,c)=>n+c[0],0);
if(!a.impressions)return e(`${mc.name} has no impressions in the window`);if(!sp)return e(`no ${oN(mc.objective)} campaign of yours has link clicks in the window`);
v=[a.ctr,C.reduce((n,c)=>n+c[0]*c[1],0)/sp];t='CTR, '+wd(W);yn=`Your ${C.length} running ${oN(mc.objective)} campaign${s1(C.length)}`;note=`Weighted by each campaign’s spend on these dates: yours ${fM(sp)}, Moshi’s ${fM(a.spend)}.`}else{
if(ovx(yc)){const r=`comparison ${x.metric} day ${x.day}: your ${u} ${yc.name} runs Moshi’s creative, so they share auctions`;bad(11,r);return{ok:0,err:[11,r]}}
const dc=mc.dup||yc.dup;if(dc)return(bad(10,dc),{ok:0,err:[10,dc]});
if(mc.objective!=Y.objective)return e(`objectives differ (${mc.objective} vs ${Y.objective})`);if(Y.retargeting||yc.retargeting)return e(`your ${u} is retargeting`);if(pulled(yc)!='all')return e(`your ${u} has adsPulled "${pulled(yc)}"; a comparison needs "all"`);
if(!Object.keys(LBL).includes(x.metric))return e('unknown metric');if(!Number.isInteger(x.day)||x.day<1||x.day>14)return e('day must be a whole number from 1 to 14');
const st=yc.startTime||Y.startTime;if(!st)return e(`your ${u} has no start date, so it may not be a launch`);if(dd(AO||REF,st)>90)return e(`your ${u} started more than 90 days ago`);
if(x.metric=='roas'||x.metric=='cpa'){if(mc.objective!='sales')return e(`${M} needs a Sales campaign`);
const g=clk(mc),ra=g&&dd(upTo(g,REF),g.d)+1;if(!g||ra<8)return e(`Moshi is on day ${g?ra:'—'} since its last reset; ${M} needs day 8`);if(x.day<8)return e(`${M} needs at least 8 days; day is ${x.day}`)}
for(const c of[mc,yc]){const f=first(c),k=f?new Set(rowsOf([c]).filter(r=>r.impressions>0&&r.date>=f&&r.date<addD(f,x.day)).map(r=>r.date)).size:0;if(k<x.day)return e(`${c.name} has rows for only ${k} of the first ${x.day} days`)}
if(addD(first(mc),x.day-1)>REF)return e(`Moshi’s day ${x.day} is after the window`);
if(PM.includes(x.metric))try{L=[lab([mc]),lab([yc])]}catch(r){bad(...r);return{ok:0,err:r}}
v=[mc,yc].map(c=>{const f=first(c);return agg(rowsOf([c]).filter(r=>r.date>=f&&r.date<addD(f,x.day)),0)[x.metric]});
const bm=bud(mc),by=bud(yc),am=nAds(mc),ay=S?nA(yc):nAds(yc);
let edge=ok(bm)&&ok(by)&&bm!=by?(bm>by?`Moshi had ${(bm/by).toFixed(1)}x your budget here, so weigh this lightly.`:`Your ${u} has ${(by/bm).toFixed(1)}x Moshi’s budget.`):am>ay?'Moshi ran more ads here, so weigh this lightly.':'';
const fb=v=>ok(v)?fM(v)+'/day':'budget not reported';note=`Your ${u}: ${ay} ads, ${fb(by)} · Moshi: ${am} ads, ${fb(bm)}. ${edge}${L&&ev(yc)&&!ev(mc)?' Not the same basis: yours also counts engaged-view purchases.':''}`.trim();
t=`${LBL[x.metric]}, first ${x.day} day${x.day>1?'s':''}`;yn=esc(yc.name)}
const mx=Math.max(...v.filter(ok),1e-9),lo=LOW.includes(x.metric),wi=ok(v[0])&&ok(v[1])&&v[0]!=v[1]?((v[0]<v[1])==lo?0:1):-1;
return{ok:1,mc,metric:x.metric,v,lab:L,note,html:`<div class=cmp><h3>${t}${lo?' <small>lower is better</small>':''}</h3>
${barRow('<span class="dot moshi"></span>'+esc(mc.name),fmt(x.metric,v[0]),ok(v[0])?v[0]/mx:0,'p','',wi==0)}
${barRow('<span class=dot></span>'+yn,fmt(x.metric,v[1]),ok(v[1])?v[1]/mx:0,'g','',wi==1)}
<p class=rn>${esc(note)}${L?`<br>Counted on: Moshi ${esc(L[0])} · yours ${esc(L[1])}`:''}</p></div>`}}
const banner=()=>`<div class=ban role=alert><b>Data check</b>: ${ERR.length} problem${ERR.length>1?'s':''} found. The affected parts are hidden.<ul>${ERR.map(e=>`<li>${esc(e)}</li>`).join('')}</ul></div>`;
function render(){const app=document.getElementById('app');let done;
try{done=build(app)}catch(e){bad(0,`the report could not render: ${e&&e.message||e}`);app.innerHTML=banner()}window.ERRORS=ERR;if(done)boot()}
function build(app){
try{D=DATA}catch(e){}
if(!D||typeof D!='object'){bad(0,D===null?'no data yet: the performance-pulse-check skill fills this template':'the DATA block is missing or did not parse');app.innerHTML=banner();return}
if(D.schemaVersion!==1)bad(5,`schemaVersion is ${D.schemaVersion}; this template reads 1`);
D.campaigns=D.campaigns||[];W=D.window||{};CUR=(D.merchant||{}).currency||null;TZ=(D.merchant||{}).timezone||'UTC';
if(!dOK(W,'start','window.start',1)+!dOK(W,'end','window.end',1))W.start=W.end=null;REF=W.end;
AO=lD(D.asOf);
const MW=D.moshiWindow&&dOK(D.moshiWindow,'start','moshiWindow.start',1)&dOK(D.moshiWindow,'end','moshiWindow.end',1)?D.moshiWindow:W,ml=wd(MW)!=wd(W)?wd(MW):'';
if(D.moshi&&!dOK(D.moshi,'firstLaunch','moshi.firstLaunch'))BADF=1;
D.changes=(D.changes||[]).filter((x,i)=>dOK(x,'date',`changes[${i}].date`,1));
const full=FULL=D.mode!='moshi_only',m=D.moshi||{},h=[];
D.campaigns.forEach((c,i)=>{IX.c[c.id]=c;dOK(c,'startTime',`campaigns[${i}].startTime`);(c.adsets=c.adsets||[]).forEach((s,j)=>{s.c=c;IX.s[s.id]=s;['startTime','lastLearningReset'].forEach(k=>dOK(s,k,`campaigns[${i}].adsets[${j}].${k}`));
(s.ads=s.ads||[]).forEach((a,k)=>{a.c=c;a.s=s;IX.a[a.id]=a;a.daily=(a.daily||[]).filter((r,n)=>dOK(r,'date',`campaigns[${i}].adsets[${j}].ads[${k}].daily[${n}].date`,1));
a.r1=a.daily.filter(r=>r.impressions>0).map(r=>r.date).sort()[0];
const dts=a.daily.map(r=>r.date),dupI=dts.findIndex((d,i)=>dts.indexOf(d)!=i);if(dupI>=0){a.dup=s.dup=c.dup=`ad ${a.id} has two rows for ${dts[dupI]}`;bad(10,a.dup);a.d0=a.daily.filter((r,i)=>dts.indexOf(r.date)==i);a.daily=[]}})})});
MC=D.campaigns.filter(c=>c.owner=='moshi');const YC=D.campaigns.filter(c=>c.owner=='merchant');
const recent=REF&&dd(AO||REF,REF)<=7,dM=MC.some(c=>c.dup),CC=MC.filter(c=>{const r=rowsOf([c]).filter(r=>inW(r)&&r.impressions>0);return r.length&&2*r.filter(x=>x.conversations>0).length>=r.length});MA=dM?{}:agg(rowsOf(MC).filter(inW),0);CA=dM?{}:agg(rowsOf(CC).filter(inW),0);
const lastD=c=>rw(c).filter(r=>r.impressions>0).map(r=>r.date).sort().pop(),tot=MC.reduce((t,c)=>t+spW(c),0);
PR=MC.reduce((p,c)=>spW(c)>(p?spW(p)+.005:0)?c:p,null);COV=PR?MC.filter(c=>c==PR||spW(c)/tot>=.25&&(l=>l&&dd(REF,l)<7)(lastD(c))):MC;
const WB=W.before!=null&&IX.s[W.before],WL=WB&&WB.c.owner=='moshi'&&first(WB),NW=WL&&MC.flatMap(c=>c.adsets).find(s=>first(s)>WL);let wbl='';
if(W.before!=null){const e=!WL?'names no Moshi ad set':dd(AO||REF,WL)>6?`names ${WB.name}, past its first 7 days`:W.start!=addD(WL,-7)||W.end!=addD(WL,-1)?`needs the window ${fD(addD(WL,-7))} – ${fD(addD(WL,-1))}`:NW?`names ${WB.name}, but ${NW.name} launched later`:!PR?`names ${WB.name}, but no Moshi ad ran before`:MW==W&&'needs a valid moshiWindow';
if(e)bad(16,'window.before '+e);else wbl=`<p class=sub>The 7 days before Moshi launched <b>${esc(WB.name)}</b> on ${fD(WL)}: how things ran before that change.</p>`}
let VH=0;if(full&&PR){const i=D.primaryCampaignId,pc=i!=null&&IX.c[i];if(!(pc&&pc.owner=='moshi'&&spW(pc)>=spW(PR)-.005)){bad(13,i==null?`primaryCampaignId is missing; the primary campaign is ${PR.name}`:`primaryCampaignId ${i} is not the largest-spend Moshi campaign, ${PR.name}`);VH=1}}
MC.forEach(c=>adsOf(c).forEach(a=>(a.creativeOverlap||[]).forEach(o=>{OV.a.add(o.adId);OV.s.add(o.adsetId);OV.c.add(o.campaignId)})));
const OR=[];if(full)COV.forEach(c=>(c.adsets||[]).forEach(st=>(st.ads||[]).forEach(a=>{const ol=a.creativeOverlap||[];if(!ol.length)return;
const os=[...new Set(ol.map(o=>o.adId))].map(i=>IX.a[i]).filter(o=>o&&o.c.owner=='merchant'),md={},yd={};if(a.dup||os.some(o=>o.dup))return;a.daily.forEach(r=>{if(inW(r)&&r.impressions>0)md[r.date]=r.impressions});
os.forEach(o=>o.daily.forEach(r=>{if(md[r.date]&&inW(r)&&r.impressions>0)yd[r.date]=(yd[r.date]||0)+r.impressions}));
const S=Object.keys(yd),PS=S.filter(d=>!(W.partial&&d==W.end)),be=c.budgetType=='CBO'?c:st,bd=be.dailyBudget,ba=adsOf(be),bs=ba.flatMap(x=>x.d0||x.daily).filter(r=>PS.includes(r.date)).reduce((t,r)=>t+(r.spend||0),0),
bi=[c.id,be.id,...(be.adsets||[]).map(x=>x.id),...ba.map(x=>x.id)],bk=(D.changes||[]).filter(x=>x&&(x.kind=='budget_major'||x.kind=='budget_minor')&&(x.entityId==null||bi.includes(x.entityId))&&S.some(d=>d<=x.date)),
bm=bk.length>1||bk.some(x=>x.kind=='budget_major');
OR.push({a,n:S.length,mi:S.reduce((t,d)=>t+md[d],0),yi:S.reduce((t,d)=>t+yd[d],0),pace:bd>0&&PS.length&&!bm?bs/(bd*PS.length):null})})));
CMPS=full?(D.comparisons||[]).map(cmpOf):[];
h.push(`<header><div class=hd>${LOGO}<div class=app-label>${esc((D.merchant||{}).name)} · Pulse check${(D.merchant||{}).timezone?'':' · dates in UTC, no timezone reported'}${CUR?'':' · no currency reported'}</div></div><div class=timing>${pill('As of '+fT(D.asOf))}${pill(wd(W)+(W.partial?', so far':''),'acc')}${full?pill('Meta read '+fT(D.metaSyncedAt)):''}</div></header>${wbl}`);
if(!full)h.push(`<p class=sub>Moshi data only. Connect your Meta ad account in Moshi for comparisons and account checks.</p>`);
const sh=o=>o.mi/(o.mi+o.yi),starved=o=>o.n>=3&&sh(o)<=.2&&o.pace!=null&&o.pace<.5,ovs=OR.filter(starved).sort((x,y)=>sh(x)-sh(y)),pc=v=>v>0&&v<.01?'<1%':Math.round(v*100)+'%',ai=full&&ovs.length?D.accountIssues||[]:[];
let iss=ovs.length?`<div class=ov><div class=nh>${pill('Worth fixing','rose')}<h3>Your live ads crowded out Moshi’s copy</h3></div>
<p>Meta won’t show one person two ads from the same advertiser in one auction. When ad sets aim at similar people, it enters the one with the best performance history and holds the others back (Meta’s overlapping-audiences rule). On the days both ran, Moshi got a small share of the impressions and couldn’t spend its budget:</p>
${tbl(['Creative','Days both ran','Moshi impressions','Your copies’ impressions','Moshi’s share','Moshi budget spent'],ovs.map(o=>[esc(o.a.angle||o.a.name),o.n,fN(o.mi),fN(o.yi),`<b>${pc(sh(o))}</b>`,`<b>${pc(o.pace)}</b>`]))}
<p><b>This is not a fair Moshi-vs-merchant test.</b> To make it one, run it as a Meta A/B test (Experiments in Ads Manager), pause or exclude your overlapping ad while Moshi’s runs, or aim Moshi at a different audience. A re-uploaded or different creative alone isn’t enough.</p>
<p class=sub>Matched by copy history, image or video. Recropped or edited copies may not be detected.</p></div>`:'';
if(ai.length)iss+=`<ul class=l>${ai.map(i=>`<li>${pill(i.severity=='warn'?'Worth fixing':'Note',i.severity=='warn'?'rose':'')} ${esc(i.text)}</li>`).join('')}</ul>`;
if(iss)h.push(sec('Things in your account affecting results',null,iss));
const V=D.verdict||{},vt=VH||!V.title?null:tok(V.title,'h'),vh=VH?null:tok(V.headline||'','h'),vb=VH?null:tok(V.body||'','b'),h1=vt??vh;
const ft=full&&PR?MC.filter(c=>!COV.includes(c)&&spW(c)>0).map(c=>{const l=lastD(c);return`Also ran: ${esc(c.name)}, ${fM(spW(c))}, ${dd(AO||REF,l)<2?'still delivering':'stopped on '+fD(l)}.`}).join(' '):'';
h.push(`<section class=hero><div>${h1!=null?`<h1>${h1}</h1>`:''}${vt!=null&&vh!=null?`<p class=dek>${vh}</p>`:''}${vb!=null?`<p>${vb}</p>`:''}${ft?`<p class=sub>${ft}</p>`:''}</div></section>`);
const CHT=D.chatters||{},PE=(CHT.people||[]).filter((p,i)=>{if(!p||typeof p!='object')return 0;const q=[p.username,p.name].map(x=>badQ(String(x??''))).find(Boolean);
if(q)return bad(4,`chatters.people[${i}] holds ${q}; the row is hidden`),0;p.pic=url(p.profilePic,`chatters.people[${i}].profilePic`,1);p.link=url(p.threadUrl,`chatters.people[${i}].threadUrl`);p.ms=p.channel=='messenger';['followers','orderValue'].forEach(k=>p[k]=ok(p[k])?+p[k]:null);return 1});
if(PE.length){const n=PE.length,TT=ok(CHT.total)&&CHT.total>n?CHT.total:n;if(ok(CHT.total)&&CHT.total<n)bad(15,`chatters.total is ${CHT.total}, but ${n} people are listed`);
const ig=PE.filter(p=>!p.ms),big=PE.filter(p=>p.followers>=1e3),fo=ig.filter(p=>typeof p.followsYou=='boolean'),buy=PE.filter(p=>p.orderValue>0),bb=buy.filter(p=>p.followers>=1e3),nb=big.filter(p=>!(p.orderValue>0));
const sum=a=>a.reduce((t,p)=>t+p.followers,0),fs=a=>a.sort((x,y)=>(y.followers??-1)-(x.followers??-1)),wt=(b,s)=>`<div><b>${b}</b><small>${s}</small></div>`;
const lbl=p=>p.ms?(w=>w[0]+(w[1]?' '+w[1][0]+'.':''))(String(p.name||p.username||'?').trim().split(/\s+/))+' (Messenger)':'@'+(p.username||p.name||'?');
const hdr=t=>`<div class="whr x"><span></span><span>Followers</span><span>${t}</span><span></span></div>`;
const row=(p,v,hi)=>{const l=lbl(p);return`<div class="whr${hi?' hi':''}"><span class=who><span class=ca>${esc(l.replace('@','')[0].toUpperCase())}${p.pic?`<img src="${esc(p.pic)}" alt loading=lazy>`:''}</span><span>${esc(l)}</span>${p.verified?'<span class=vb title="Verified">✓</span>':''}</span><span class=num>${fK(p.followers)}</span>${v}${p.link?`<a class=msgb href="${esc(p.link)}" target=_blank rel=noopener aria-label="Open your conversation with ${esc(l)}">${PLANE}</a>`:'<span></span>'}</div>`};
const L1=buy.length?`<div class=whl><h3>Who bought ${pill(fN(buy.length),'acc')}</h3>${bb.length?`<p class=sub>Highlighted: <b>${fN(bb.length)} with 1k+ followers</b>, ${fO(bb.reduce((t,p)=>t+p.orderValue,0))} of orders.</p>`:''}${hdr('Order')}${fs(buy).map(p=>row(p,`<span class=num>${fO(p.orderValue)}</span>`,p.followers>=1e3)).join('')}</div>`:'';
const L2=nb.length?`<div class=whl><h3>Big accounts that haven’t bought yet</h3><p class=sub><b>${fN(nb.length)} with 1k+ followers</b> messaged and didn’t buy, ${fK(sum(nb))} followers combined.${nb.length>8?' The biggest 8:':''}</p>${hdr('Got as far as')}${fs(nb).slice(0,8).map(p=>row(p,`<span>${CHS[p.stage]||'messaged'}</span>`)).join('')}</div>`:'';
h.push(sec('What messaging ads tell you','Things you only learn because a shopper messaged instead of clicking through.',`<p style="max-width:64ch">A click to your website is anonymous. A message isn’t: every shopper who DMs arrives with a real profile, so you learn who they are, how big their audience is, and whether they already knew you.</p>
<div class=wb>${wt(fN(TT),`people messaged${ig.length<n?` (${fN(ig.length)} on Instagram)`:''}`)}${wt(fN(big.length),`${big.length==1?'has':'have'} 1,000+ followers${big.length?`, ${fK(sum(big))} combined`:''}`)}${fo.length?wt(Math.round(fo.filter(p=>!p.followsYou).length/fo.length*100)+'%',`didn’t follow ${esc((D.merchant||{}).name||'you')} yet`):''}${ig.length?(v=>wt(fN(v),'verified account'+s1(v)))(PE.filter(p=>p.verified).length):''}${ok(m.contactsCaptured)?wt(fN(m.contactsCaptured),`emails and phones shared${ok(m.contactsEmail)&&ok(m.contactsPhone)?` (${fN(m.contactsEmail)} email${s1(m.contactsEmail)}, ${fN(m.contactsPhone)} phone${s1(m.contactsPhone)})`:''}`):''}</div>
${TT>n?`<p class=sub>Counts cover ${fN(n)} of the ${fN(TT)} people who messaged.</p>`:''}${L1||L2?`<div class=reach><b>You can message these people yourself.</b> Every one of them already messaged you, so the thread is already in your inbox${PE.some(p=>p.link)?': tap the <b>paper-plane</b> on a row to open it':''}. A personal note or a gifted product to a 10k+ account costs little and can turn a shopper into a creator. Moshi’s chat history shows what each person asked about, so you know where to start.</div>`:''}${L1}${L2}
<p class=sub>${wd(MW)}. Follower counts are from Instagram${PE.some(p=>p.ms)?'; Messenger doesn’t share them':''}.</p>`))}
if(full)h.push(sec('Moshi against your own ads',`Same objective. A launch on its first days, retargeting left out; your running campaigns on the same dates.${OV.s.size?' Your ad sets that run Moshi’s creatives are left out.':''}`,(cs=>cs.length?cs.join(''):'<p class=sub>None of your launches match Moshi’s objective and age yet.</p>')(CMPS.filter(x=>x.ok).map(x=>x.html))));
const st=full?COV.map(c=>[c.name,stage(c),c]).filter(x=>x[1]):D.moshi&&D.moshi.firstLaunch&&mStage()?[['Moshi ads',mStage(),{objective:null,adsets:[]}]]:[];
if(!st.length)h.push(sec('Where each campaign stands',null,`<p class=sub>${full?'No Moshi campaign delivered in this window.':'The stage needs the date of the first Moshi launch.'}</p>`));
else{const SB=[1,...GATES,61],pos=a=>{const i=a<4?0:a<8?1:a<15?2:a<31?3:4;return i+Math.min(1,(a-SB[i]+.5)/(SB[i+1]-SB[i]))};
const seg=(t,j)=>(P,w,h)=>{const f=Math.max(0,Math.min(1,t-j)),L=Math.round(f*w);if(L){P.r(0,0,L,h,INK.p,.7,0);if(f<1)P.s(L-1,0,1,h,INK.p)}};
const track=([n,g,c])=>{const t=pos(g.age),j=Math.floor(t),a=t/5,rs=g.s.f!=g.s.d,vf=c.adsets.filter(s=>!s.dup).map(s=>[s,rowsOf([s]).filter(r=>dd(AO||REF,r.date)<7).reduce((t,r)=>t+((c.objective=='engagement'?r.conversations:r.purchases)||0),0)]).filter(z=>z[1]<50);return`<div class=st><div class=stl><b>${esc(n)}</b>${c.objective?pill(oN(c.objective)):''}</div><div>
<div class=now style="--l:calc((100% - 8px) * ${a.toFixed(4)} + ${2*Math.min(j,4)}px);--p:${(a*100).toFixed(1)}%"><span>${g.s.l?'Stopped '+fD(g.s.l):'Today'} · day ${g.age}</span><i></i></div>
<div class=sgs>${STG.map((_,k)=>`<div class="sg${k<=j?' on':''}">${k<=j?cv(seg(t,k),12,''):''}</div>`).join('')}</div>
<div class=gl>${STG.map(([nm],k)=>{const d=(k?'':rs?'reset ':'')+fD(k?addD(g.s.d,SB[k]-1):g.s.d).replace(' ','&nbsp;');return`<div${!k&&rs?' class=rs':''}>${SB[k]==g.g?`<b>${d}</b>`:d}<br><span${k==g.i?' class=cur':''}>${nm}</span></div>`}).join('')}</div>
<p class=sub>${rs?`Clock restarted ${fD(g.s.d)} after a learning reset. `:''}${g.s.l?`Stopped after <b>${fD(g.s.l)}</b>: ${g.age} day${s1(g.age)} of delivery.`:g.g?`Next gate: day ${g.g} on <b>${fD(g.gd)}</b>, ${gateTxt(g.g,c)}.`:'Full verdict window.'}${vf.length&&!g.s.l&&c.objective!='other'?` ${esc(vf[0][0].name)}: ${vf[0][1]} of ~50 ${c.objective=='engagement'?'conversations':'purchases'} in 7 days, so cost reads stay directional.`:''}</p></div></div>`};
h.push(sec('Where each campaign stands','Days since launch, to today or the last delivery. Each stage allows the next fair read.',st.map(track).join('')))}
const SA=dM?{}:agg(rowsOf(MC.filter(c=>c.objective=='sales')).filter(inW),0);let cpc=null,attr='';try{cpc=cpChat()}catch(e){}
const tile=(l,v,s)=>`<div class="card tile"><div class=tl>${l}</div><div class=tv>${v}</div>${s?`<div class=ts>${s}</div>`:''}</div>`;
const SG=MC.filter(c=>c.objective=='sales').map(stage),early=SG.length&&SG.every(g=>!g||addD(g.s.d,7)>upTo(g.s,REF)),r8=SG.filter(g=>g&&!g.s.l).map(g=>addD(g.s.d,7)).sort()[0],sx=SG.length&&SG.every(g=>g&&g.s.l&&addD(g.s.d,7)>g.s.l);
if(full&&!dM)try{attr=lab(MC.flatMap(c=>c.adsets).filter(s=>rowsOf([s]).some(inW)))}catch(e){bad(...e);attr=null}
h.push(`<div class=tiles>${tile('Spend',fM(full?MA.spend:m.spend),full?'Moshi campaigns, Meta':'Moshi-managed')}${full?tile('CTR',fP(MA.ctr),'link clicks ÷ impressions'):''}${tile('Cost per ad chat',fM(cpc),full&&CA.conversations?`Meta’s count: ${fN(CA.conversations)} chats started${CC.length<MC.length?', on the campaigns that start chats':''}`:'Moshi’s count of chats from ads'+(ml&&', '+ml))}${tile('Chats',fN(m.chats),[ok(m.chatsFromAds)&&fN(m.chatsFromAds)+' from ads',ml].filter(Boolean).join(', '))}${tile('Contacts captured',fN(m.contactsCaptured),'emails and phones'+(ml&&', '+ml))}</div>`);
if(full){
const rows=[];
for(const c of MC){
 if(c.dup||pulled(c)!='all')continue;
 const metrics=agg(rowsOf([c]).filter(inW),0);
 if(!(metrics.purchases>0))continue;
 const sets=c.adsets.filter(s=>rowsOf([s]).some(r=>inW(r)&&r.purchases>0));
 const unique=values=>[...new Set(values)].join('; ');
 const goals=unique(sets.map(s=>s.optimizationGoal?String(s.optimizationGoal).toLowerCase().replaceAll('_',' '):'goal not reported'));
 let windowLabel;
 try{windowLabel=lab(sets)}catch(error){bad(...error);continue}
 const g=stage(c),early=!g||addD(g.s.d,7)>upTo(g.s,REF),st8=g&&g.s.l&&addD(g.s.d,7)>g.s.l,ov=c.objective!='sales'&&c.objective!='engagement';
 const judgment=[c.objective=='engagement'?'judged on cost per conversation':ov?'no CPA or ROAS verdict':early?'':'Sales campaign',early&&!ov?st8?'stopped before day 8, no fair read':'too early to judge':''].filter(Boolean).join(' · ');
 rows.push(tile(esc(c.name),fN(metrics.purchases)+' purchases',esc(goals)+' · '+esc(windowLabel)+' · '+judgment+' · '+fM(metrics.cpa)+' CPA · '+fmt('roas',metrics.roas)+' ROAS'));
}
if(rows.length)h.push(sec('Meta pixel purchases',wd(W),rows.join('')));
}
const SM=new Map;if(full)COV.forEach(c=>adsOf(c).forEach(a=>{const f=a.clonedFrom,o=f&&IX.a[f.adId];if(!f||o&&(o.dup||o.c.owner!='merchant'))return;
const g=SM.get(f.adId)||{a,o,r:[]};g.d|=!!a.dup;g.r.push(...a.daily.filter(inW));SM.set(f.adId,g)}));
const cd=[...SM.values()].map(g=>({...g,m:agg(g.r,0),y:agg(g.o?g.o.daily.filter(inW):[],0)})).filter(g=>!g.d&&g.m.impressions>0).map(g=>({...g,w:ok(g.y.ctr)&&g.m.ctr>g.y.ctr})).sort((x,y)=>y.w-x.w||(y.m.ctr||0)-(x.m.ctr||0));
const al=(l,v,me)=>`<div class="al${me?' me':''}"><span>${l}</span>${v.impressions>0?`<span class=num>${fM(v.spend)}</span><span class=num>${fP(v.ctr)} CTR</span>`:'<i>didn’t run these days</i>'}</div>`;
if(cd.length)h.push(sec('Same ads: Moshi’s copy vs your original',`Spend and click-through rate, ${wd(W)}. Each pair runs one creative and can share auctions, so read them side by side.`,`<div class=adg>${cd.map(g=>{const t=[g.a,g.o].map(x=>x&&url(x.thumbnailUrl,`ad ${x.id} thumbnailUrl`,1)).find(Boolean);
return`<div class="card adc">${t?`<img src="${esc(t)}" alt loading=lazy>`:''}<h3>${esc(g.a.angle||g.a.name)}</h3>${al('Moshi’s copy',g.m,1)}${al('Your original',g.y)}</div>`}).join('')}</div>`));
if(ok(m.chats)&&m.chats>0){const fq=v=>Math.min(1,v/m.chats),mb=full&&attr!=null&&!dM&&ok(MA.purchases),cr=CA.linkClicks>0?CA.conversations/CA.linkClicks:null;
const pp=m.provenOrders>0,pin=mb&&pp&&!ml&&m.provenOrders<=MA.purchases,pv=`${fN(m.provenOrders)} order${s1(m.provenOrders)} (${fM(m.provenRevenue)})`,pn=pin?` Purchases: Meta credits ${fN(MA.purchases)}; darker: the ${pv} matched to a chat, a floor; they may overlap, so they’re never added`:mb&&ml&&ok(m.provenOrders)?` The Purchases bar is Meta’s count only, because Moshi’s count of orders matched to a chat (${pp?'a floor: ':''}${fN(m.provenOrders)}, ${fM(m.provenRevenue)}) covers other dates`:mb&&pp?` Purchases: Meta credits ${fN(MA.purchases)}; Moshi matched more to a chat, ${pv}, a floor; they may overlap, so they’re never added`:mb&&m.provenOrders===0?` Purchases: Meta credits ${fN(MA.purchases)}; none matched to a chat`:ok(m.provenOrders)&&!mb?' Purchases are matched to a chat thread, so they’re a floor':'';
const sm=(cs,k)=>cs.reduce((t,c)=>t+c[k],0),hv=k=>D.campaigns.every(c=>ok(c[k])),g8=PR&&(g=>g&&g.age>=8)(stage(PR)),mwd=wd(D.metaWindow||{});
const oP=hv('metaPurchases')&&hv('metaPurchaseValue')?sm(YC,'metaPurchases'):0,oA=oP>0?sm(YC,'metaPurchaseValue')/oP:null,cA=m.provenOrders>0&&ok(m.provenRevenue)?m.provenRevenue/m.provenOrders:null,mx=Math.max(cA,oA);
const Ms=sm(MC,'metaSpend'),Os=sm(YC,'metaSpend'),sp=Ms/(Ms+Os),mR=MC.every(c=>c.objective=='sales')&&g8&&hv('metaPurchaseValue')?sm(MC,'metaPurchaseValue')/Ms:null,oR=hv('metaPurchaseValue')?sm(YC,'metaPurchaseValue')/Os:null;
h.push(sec('From conversation to purchase','Moshi’s chat funnel, then purchases.',`${cr!=null?`<div class=cvr><b>${Math.round(cr*100)}%</b><div><h3>Conversation rate</h3><small>Link clicks on Moshi’s chat ads that started a conversation: ${fN(CA.conversations)} of ${fN(CA.linkClicks)}, Meta’s count</small></div></div>`:''}
<div style="display:grid;gap:8px">${[['Had a conversation',m.chats],['Viewed a product',m.productViews],['Reached cart',m.carts],['Reached checkout',m.checkouts]].filter(r=>ok(r[1])).map(([l,v])=>barRow(l,fN(v),fq(v),'p',` <small>${Math.round(v/m.chats*100)}%</small>`)).join('')}${mb?barRow('Purchases',`${fN(MA.purchases)} <small>${fM(MA.purchaseValue)}</small>`,fq(MA.purchases),'a','',0,pin?fq(m.provenOrders):0):ok(m.provenOrders)?barRow('Purchases',fN(m.provenOrders),fq(m.provenOrders),'p',` <small>${fM(m.provenRevenue)}</small>`):''}</div>
<p class=sub>Moshi’s own count, ${wd(MW)}.${(n=>n&&n+'.')(pn+(m.closerRecoveries>0?`${pn?';':''} Closer recoveries: ${fN(m.closerRecoveries)}, ${fM(m.closerRevenue)}`:''))}${mb?` Meta’s count${ml&&', '+wd(W)+','} is its pixel estimate for Moshi’s campaigns${attr?` (${esc(attr)})`:''}${MC.some(c=>c.objective=='sales')?`, ${fmt('roas',SA.roas)} ROAS on the Sales campaigns${early?sx?', stopped before day 8, so no fair read':`, too early to judge${r8>AO?', first read '+fD(r8):''}`:''}`:''}.${recent?' Meta may still add purchases to recent days.':''}`:''}</p>
${ok(m.delayedOrders)?`<p class=sub><b class=num>${fN(m.delayedOrders)}</b> proven orders came 1+ days after the chat.</p>`:''}
${full&&g8&&oA&&cA?(d=>`<div class=cmp><h3>Chat orders are <span class=hl>${d?Math.abs(d)+'% '+(d>0?'bigger':'smaller'):'about the same size'}</span></h3>${barRow(`<span class=hl>Moshi chat orders</span> <small>· ${fN(m.provenOrders)} order${s1(m.provenOrders)}</small>`,fM(cA),cA/mx,'p')}${barRow(`Your other ads <small>· ${fN(oP)} order${s1(oP)}</small>`,fM(oA),oA/mx,'g')}<p class=sub>Average order value. Moshi: orders matched to a chat, ${wd(MW)}. Your other ads: Meta-credited purchases on your campaigns, ${mwd}, each ad set’s own attribution window.</p></div>`)(Math.round((cA/oA-1)*100)):''}
${full&&hv('metaSpend')&&Ms>0&&Os>0?`<div class=cmp><h3>Moshi is <span class=hl>${sp<.001?'&lt;0.1':sp<.1?(sp*100).toFixed(1):Math.round(sp*100)}%</span> of your ad spend</h3>${barRow('<span class=hl>Moshi</span>'+(mR!=null?` <small>· ${fmt('roas',mR)} ROAS</small>`:''),fM(Ms),sp,'p')}${barRow('Your other campaigns'+(oR!=null?` <small>· ${fmt('roas',oR)} ROAS</small>`:''),fM(Os),1-sp,'g')}<p class=sub>${mwd}, Meta’s numbers.${oR!=null?' ROAS is Meta-credited purchase value ÷ spend, each ad set’s own attribution window.':''}</p></div>`:''}`))}
const cu=url(D.dashboardUrl,'dashboardUrl');
if(cu)h.push(sec('Respond to your Closers',null,`<p style="max-width:62ch">Some shoppers reach a cart in chat and then go quiet. Moshi drafts a personal follow-up for each one, called a Closer, to bring them back to checkout. Take a quick look, edit anything that doesn’t sound like you, and send.</p><a class=cbtn href="${esc(cu.replace(/\/+$/,''))}/closer" target=_blank rel=noopener>Review your Closers →</a>`));
if(ERR.length)h.unshift(banner());
app.innerHTML=h.join('\n');return 1}
function inks(){const p=document.createElement('canvas').getContext('2d'),q=document.body.appendChild(document.createElement('i'));['p:primary','g:text-2','m:mint','a:accent-strong'].forEach(z=>{const[k,n]=z.split(':');p.clearRect(0,0,1,1);q.style.color=`var(--${n})`;p.fillStyle='#888';p.fillStyle=getComputedStyle(q).color;p.fillRect(0,0,1,1);INK[k]=[...p.getImageData(0,0,1,1).data]});q.remove()}
function paint(c){if(!c._x||!c.width)return;const w=c.width,h=c.height,im=c._x.createImageData(w,h),d=im.data;
const px=(X,Y,k)=>{if(X<0||Y<0||X>=w||Y>=h)return;const i=(Y*w+X)*4;d[i]=k[0];d[i+1]=k[1];d[i+2]=k[2];d[i+3]=255};
const P={r(x,y,ww,hh,k,v,s=1){const x0=Math.round(x),y0=Math.round(y),x1=Math.round(x+ww),y1=Math.round(y+hh);for(let Y=y0;Y<y1;Y++)for(let X=x0;X<x1;X++){const t=v+(s&&SH?.06*Math.sin(T+X*.3-Y*.5):0);if(t*16>B[(Y&3)*4+(X&3)])px(X,Y,k)}},s(x,y,ww,hh,k){this.r(x,y,ww,hh,k,2,0)}};
c._f(P,w,h);c._x.putImageData(im,0,0)}
const all=()=>document.querySelectorAll('canvas.dv');
function size(){all().forEach(c=>{const w=Math.floor(c.parentElement.clientWidth/2),hh=Math.floor(c.dataset.h/2);if(c.width!=w||c.height!=hh){c.width=w;c.height=hh;c.style.width=w*2+'px';c.style.height=hh*2+'px'}paint(c)})}
function tick(){RUN=0;SH=MOV&&!document.hidden&&VIS.size>0&&Date.now()-ACT<1e4;T=Date.now()/900;VIS.forEach(paint);if(SH){RUN=1;setTimeout(tick,125)}}
const wake=()=>{if(MOV&&!RUN)tick()};
function boot(){const cs=all();let good=cs.length>0;
try{cs.forEach(c=>{c._f=CH[c.dataset.k];c._x=c.getContext('2d');if(!c._x)good=false});if(good)inks()}catch(e){good=false}
if(cs.length&&!good){document.documentElement.classList.add('nocv');return}
const rm=matchMedia('(prefers-reduced-motion: reduce)');MOV=!rm.matches;ACT=Date.now();
const io=new IntersectionObserver(es=>{es.forEach(x=>x.isIntersecting?VIS.add(x.target):VIS.delete(x.target));wake()});cs.forEach(c=>io.observe(c));
['pointermove','pointerdown'].forEach(n=>addEventListener(n,()=>{ACT=Date.now();wake()},{passive:true}));
const re=()=>{inks();size()};new ResizeObserver(()=>requestAnimationFrame(size)).observe(document.body);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',re);new MutationObserver(re).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
rm.addEventListener('change',()=>{MOV=!rm.matches;wake()});
document.addEventListener('visibilitychange',wake);size()}
addEventListener('error',e=>{if(e.target.tagName=='IMG')e.target.remove()},true);
addEventListener('DOMContentLoaded',render);
</script>
<script>
const DATA = null;
</script>
</body>
</html>
````
