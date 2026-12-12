#!/usr/bin/env python3
"""Generate all inner pages for site-v2 (grampixel-structure rebuild, Roy content)."""
import os, re, html

ROOT = os.path.dirname(os.path.abspath(__file__))
index = open(os.path.join(ROOT, 'index.html')).read()
STYLE = re.search(r'<style>(.*?)</style>', index, re.S).group(1)

EXTRA = """
/* QA fixes 20261212 */
.page-title,.sec-title,.next-case .t,.finale h2,.foot-logo{font-family:Inter,"Noto Sans JP",sans-serif;font-weight:700;letter-spacing:-.01em}
.page-hero .bg img{filter:brightness(.2) saturate(.75) blur(5px);transform:scale(1.06)}
.hero-bg img{filter:grayscale(.5) brightness(.2) contrast(1.15) blur(5px) saturate(.7)}
#cursor-dot,#cursor-ring{opacity:0;transition:opacity .3s}
body.cursor-on #cursor-dot,body.cursor-on #cursor-ring{opacity:1}
footer{padding-bottom:110px}
.contact-white .inset-inner{margin-left:0;margin-right:0}
.contact-white{padding-left:17.5%;padding-right:6%}
@media(max-width:1023px){.contact-white{padding-left:var(--pad);padding-right:var(--pad)}}

.page-hero{min-height:92svh;position:relative;display:flex;flex-direction:column;justify-content:flex-end;padding:0 var(--pad) 56px;overflow:hidden}
.page-hero .bg{position:absolute;inset:0;z-index:-2}.page-hero .bg img{width:100%;height:100%;object-fit:cover;filter:brightness(.3) saturate(.8)}
.page-hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,0,0,.5),transparent 40%,rgba(0,0,0,.92))}
.crumb{font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.3em;color:var(--mut);margin-bottom:22px}
.crumb a:hover{color:#f2b146}
.page-title{font-family:Syne,sans-serif;font-weight:800;font-size:clamp(42px,7.5vw,104px);letter-spacing:-.02em;line-height:1.02}
.page-claim{margin-top:26px;font-size:clamp(18px,2.4vw,28px);font-weight:300;max-width:760px;line-height:1.6}
.meta-grid{margin-top:52px;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;border-top:1px solid var(--line);padding-top:24px}
.meta-grid small{display:block;font-family:"JetBrains Mono",monospace;font-size:10px;letter-spacing:.3em;color:var(--mut2);margin-bottom:10px}
.meta-grid div{font-size:15px;line-height:1.6}
.prose{max-width:760px;color:#d5d5d5;font-size:17px}
.prose p{margin-bottom:24px}
.chapter{padding-top:0}
.chapter figure{margin:0}
.chapter img{width:100%;border:1px solid var(--line)}
.chapter figcaption{margin-top:16px;display:flex;justify-content:space-between;gap:20px;font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.2em;color:var(--mut)}
.decisions{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.decision{border:1px solid var(--line);padding:34px;transition:border-color.4s}
.decision:hover{border-color:#f2b146}
.decision .no{font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.3em;color:#f2b146}
.decision h3{margin:18px 0 14px;font-size:21px;font-weight:600;line-height:1.4}
.decision p{color:var(--mut);font-size:15px}
.numbers{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:44px 0}
.numbers b{font-family:Syne,sans-serif;font-size:clamp(34px,4.6vw,62px);font-weight:800;display:block;letter-spacing:-.02em}
.numbers span{font-family:"JetBrains Mono",monospace;font-size:10px;letter-spacing:.28em;color:var(--mut)}
.next-case{display:block;padding:90px var(--pad);border-top:1px solid var(--line);transition:background.4s}
.next-case:hover{background:#f2b146;color:#000}
.next-case small{font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.35em}
.next-case .t{font-family:Syne,sans-serif;font-weight:800;font-size:clamp(38px,6.5vw,88px);letter-spacing:-.02em;margin-top:16px}
.finale{padding:110px var(--pad);background:var(--bg2)}
.finale h2{font-family:Syne,sans-serif;font-weight:700;font-size:clamp(34px,5vw,68px);letter-spacing:-.02em;line-height:1.1;max-width:900px}
.btn{display:inline-block;margin-top:40px;background:#fff;color:#000;padding:18px 34px;font-family:"JetBrains Mono",monospace;font-size:12px;letter-spacing:.3em;transition:all.3s}
.btn:hover{background:#f2b146}
@media(max-width:900px){.meta-grid,.numbers{grid-template-columns:repeat(2,1fr)}.decisions{grid-template-columns:1fr}}
"""

def page(title, desc, body, depth=0):
    up = '../' * depth
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} — ROY XIONG</title><meta name="description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Noto+Sans+JP:wght@300;400;500;700&family=Syne:wght@600;700;800&display=swap" rel="stylesheet">
<style>{STYLE}{EXTRA}</style>

<style>
.page-title,.sec-title,.next-case .t,.finale h2{{font-family:Inter,"Noto Sans JP",sans-serif!important;font-weight:700;letter-spacing:-.01em}}
.page-hero .bg img{{filter:brightness(.18) saturate(.7) blur(6px)!important;transform:scale(1.08)}}
#cursor-dot,#cursor-ring{{opacity:0}}
body.cursor-on #cursor-dot,body.cursor-on #cursor-ring{{opacity:1}}
footer{{padding-bottom:110px}}
.contact-white{{padding-left:17.5%;padding-right:6%;padding-top:72px}}
.contact-white .inset-inner{{margin:0}}
@media(max-width:1023px){{.contact-white{{padding-left:var(--pad);padding-right:var(--pad)}}
.page-title{{font-size:clamp(34px,11vw,54px)}}
.meta-grid{{grid-template-columns:1fr 1fr}}
.hero-slogan{{letter-spacing:.18em;text-indent:0}}
.hero-eyebrow{{letter-spacing:.22em}}}}
</style></head><body>
<div id="cursor-dot"></div><div id="cursor-ring"><span>VIEW</span></div>
<header><a class="logo" href="{up}index.html">ROY XIONG</a>
<nav class="main"><a href="{up}about.html">ABOUT</a><a href="{up}index.html#works">WORKS</a><a href="{up}service.html">SERVICE</a><a href="{up}member.html">MEMBER</a><a href="{up}blog.html">BLOG</a><a href="{up}contact.html">CONTACT</a></nav>
<button id="burger">MENU</button></header>
<div id="menu"><button id="menu-close">CLOSE</button>
<a href="{up}about.html">ABOUT</a><a href="{up}index.html#works">WORKS</a><a href="{up}service.html">SERVICE</a><a href="{up}member.html">MEMBER</a><a href="{up}blog.html">BLOG</a><a href="{up}contact.html">CONTACT</a></div>
<main>{body}</main>
<footer><div class="inset-inner foot-flex"><div>
<div class="foot-logo-sm">ROY XIONG</div>
<p class="mono" style="color:var(--mut2);font-size:11px;letter-spacing:.18em;margin-top:16px">© 2026 ROY XIONG. ALL RIGHTS RESERVED.<br>SENIOR PRODUCT DESIGNER — TOKYO, JAPAN</p></div>
<button id="to-top"><span>BACK TO TOP</span></button></div></footer>
<div id="hud-coords" class="mono">35.6762° N, 139.6503° E — TOKYO</div>
<div id="hud-clock" class="mono">----/--/-- --:--:-- JST</div>
<div id="scanlines"></div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js"></script>
<script>
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||location.search.includes('static');
const fine=matchMedia('(pointer: fine)').matches;
function clock(){{const d=new Date(new Date().toLocaleString('en-US',{{timeZone:'Asia/Tokyo'}}));const p=n=>String(n).padStart(2,'0');
$('#hud-clock').textContent=d.getFullYear()+'/'+p(d.getMonth()+1)+'/'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())+' JST';}}
clock();setInterval(clock,1000);
if(fine){{const dot=$('#cursor-dot'),ring=$('#cursor-ring');let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
addEventListener('mousemove',e=>{{document.body.classList.add('cursor-on');mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px';}});
(function loop(){{rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop);}})();
document.addEventListener('mouseover',e=>ring.classList.toggle('is-link',!!e.target.closest('a,button')));}}
const menu=$('#menu');
$('#burger').onclick=()=>{{menu.classList.add('open');$$('#menu a').forEach((a,i)=>a.style.transitionDelay=(0.15+i*0.06)+'s');}};
$('#menu-close').onclick=()=>menu.classList.remove('open');
let lenis=null;
if(window.Lenis&&!reduced){{lenis=new Lenis({{lerp:.09,smoothWheel:true}});
if(window.gsap){{lenis.on('scroll',()=>window.ScrollTrigger&&ScrollTrigger.update());gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}}
else{{(function raf(t){{lenis.raf(t);requestAnimationFrame(raf);}})(0);}}}}
$('#to-top').onclick=()=>lenis?lenis.scrollTo(0,{{duration:1.6}}):scrollTo({{top:0,behavior:reduced?'auto':'smooth'}});
if(window.gsap&&window.ScrollTrigger&&!reduced){{gsap.registerPlugin(ScrollTrigger);
gsap.utils.toArray('.mask>span').forEach(s=>gsap.fromTo(s,{{yPercent:115}},{{yPercent:0,duration:1.15,ease:'power4.out',scrollTrigger:{{trigger:s,start:'top 90%'}}}}));
gsap.utils.toArray('.fade').forEach(el=>gsap.fromTo(el,{{y:36,opacity:0}},{{y:0,opacity:1,duration:1,ease:'power3.out',scrollTrigger:{{trigger:el,start:'top 92%'}}}}));
gsap.utils.toArray('.chapter img').forEach(img=>gsap.fromTo(img,{{scale:1.06}},{{scale:1,duration:1.4,ease:'power3.out',scrollTrigger:{{trigger:img,start:'top 85%'}}}}));}}
</script></body></html>"""

CASES = [
dict(slug='moneta', name='MONETA MARKETS', claim='Every cost, before the trade.',
hero='hero-moneta.jpg', role='Concept redesign — order flow', year='2026',
scope='Place-order screen, margin logic, keypad, home, system',
overview='A place-order screen rebuilt as a design study. Market or pending, buy or sell, volume in lots — and the few numbers traders check last, required margin and margin level, shown before anything is placed.',
challenge='Traders commit money on screens that hide the cost until after the tap. The redesign puts every cost on the same surface as the decision, in the order the decision is actually made.',
decisions=[('Cost before commitment','Required margin and margin level sit directly under the volume control, updating as lots change — never behind a confirmation dialog.'),
('One screen, two intents','Market and pending orders share one layout; the toggle changes fields, not the mental model.'),
('Keypad as instrument','A purpose-built numeric keypad keeps lot entry thumb-sized and error-proof, with steppers for fine adjustment.')],
chapters=[('moneta-inner-1-order.jpg','01 — PLACE ORDER','Every cost on one surface'),
('moneta-inner-2-margin.jpg','02 — MARGIN','Required margin, live'),
('moneta-inner-3-home.jpg','03 — HOME','Account state at a glance'),
('moneta-inner-4-keypad.jpg','04 — KEYPAD','Lot entry without errors'),
('moneta-inner-5-system.jpg','05 — SYSTEM','Tokens behind the screens')],
numbers=[('1','SCREEN, FULL FLOW'),('2','ORDER TYPES'),('0','HIDDEN COSTS'),('100%','CONCEPT REDESIGN')],
outcome='A concept redesign that treats cost transparency as the core interaction — the screen a trader can trust at speed.'),
dict(slug='vantage', name='VANTAGE', claim='Two ways to trade. One screen.',
hero='hero-vantage.jpg', role='Website rebuild — faithful reconstruction', year='2026',
scope='1,591 rows inventoried, 249 pages, 193 tokens, 11 Hi-Fi pages',
overview='The order flow of the Vantage app, rebuilt so manual trading and copy trading live on the same screen. One toggle switches modes; balance, P&L and margin sit in a single card, and open copy positions stay visible — no detour between deciding and doing.',
challenge='A 1,591-row site inventory had to become a faithful, buildable design system: every page accounted for, two article templates covering 1,324 articles, numbers reconciled across the whole rebuild.',
decisions=[('Inventory before pixels','All 1,591 rows catalogued first; 249 pages mapped to templates before any Hi-Fi work began.'),
('Two templates, 1,324 articles','TPL-01/02 cover the entire article corpus — coverage by system, not by hand.'),
('Tokens as contract','193 design tokens extracted and named so engineering builds from the same source of truth.')],
chapters=[('vantage-inner-1-order.jpg','01 — ORDER FLOW','Manual and copy, one screen'),
('vantage-inner-2-path.jpg','02 — PATH','From landing to first trade'),
('vantage-inner-3-instrument.jpg','03 — INSTRUMENT','Detail without clutter'),
('vantage-inner-4-copy.jpg','04 — COPY','Positions stay visible'),
('vantage-inner-5-surfaces.jpg','05 — SURFACES','Desktop and mobile, one system')],
numbers=[('1,591','ROWS INVENTORIED'),('249','PAGES MAPPED'),('193','TOKENS'),('11','HI-FI PAGES')],
outcome='A complete, reconciled rebuild: every page accounted for, every number traceable to the inventory.'),
dict(slug='vt-markets', name='VT MARKETS', claim='One system. 274 components.',
hero='hero-vt-system.jpg', role='Design system — trading app', year='2022 —',
scope='Component library, four-layer color architecture, bilingual library',
overview='The design system behind the VT Markets trading app. A four-layer color architecture and a bilingual component library — built once, so every screen stays consistent in light and dark, across iOS, Android and Web.',
challenge='Trading screens multiply faster than teams can review them. Without a system, every new feature re-decides color, spacing and states — and traders pay for the inconsistency.',
decisions=[('Four-layer color','Primitive, semantic, component and theme layers keep light/dark and brand changes to one edit.'),
('Every state drawn','274 components with hover, pressed, disabled, loading and error states specified, not improvised.'),
('Bilingual by default','Component documentation in two languages so design and engineering read the same contract.')],
chapters=[('vt-inner-1-layers.jpg','01 — LAYERS','Four-layer color architecture'),
('vt-inner-2-order-flow.jpg','02 — ORDER FLOW','Components in motion'),
('vt-inner-3-chart-closeup.jpg','03 — CHART','Candles, without the clutter'),
('vt-inner-4-two-modes.jpg','04 — TWO MODES','Light and dark, one system'),
('vt-inner-5-library.jpg','05 — LIBRARY','274 components, governed')],
numbers=[('274','COMPONENTS'),('4','COLOR LAYERS'),('2','THEMES'),('3','PLATFORMS')],
outcome='One system that lets a trading product grow without drifting — consistency as infrastructure.'),
dict(slug='startrader', name='STARTRADER', claim='One chart. 13 languages.',
hero='hero-startrader.jpg', role='Chart screen — localization', year='2026',
scope='Live tick chart, OHLC detail, seven timeframes, 13 locales',
overview='The chart screen of the STARTRADER app: a live tick chart with OHLC detail on touch, seven timeframes, and buy and sell anchored at the bottom. One interface, localized into 13 languages — the chart a trader learns once works the same in every market.',
challenge='Localization usually breaks trading UI: longer words, mirrored layouts, numbers that shift. The chart had to stay pixel-stable across 13 languages.',
decisions=[('Anchored actions','Buy and sell fixed at the thumb in every locale — muscle memory survives translation.'),
('Tabular numerals','Prices in tabular figures so digits never jitter as ticks update.'),
('Seven timeframes, one gesture','Timeframe switching keeps chart context; OHLC appears on touch, disappears on release.')],
chapters=[('startrader-inner-1-chart.jpg','01 — CHART','Live ticks, OHLC on touch'),
('startrader-inner-2-modes.jpg','02 — MODES','Seven timeframes'),
('startrader-inner-3-foundations.jpg','03 — FOUNDATIONS','Type and number system'),
('startrader-inner-4-watchlist.jpg','04 — WATCHLIST','Markets at a glance'),
('startrader-inner-5-languages.jpg','05 — LANGUAGES','13 locales, one layout')],
numbers=[('13','LANGUAGES'),('7','TIMEFRAMES'),('1','CHART'),('0','LAYOUT BREAKS')],
outcome='A chart that reads the same in every market — localization treated as a design constraint, not an afterthought.'),
dict(slug='daex', name='DAEX', claim='Know your audience. Watch it grow.',
hero='hero-daex.jpg', role='Audience intelligence — dashboard', year='2026',
scope='28 Hi-Fi frames, trend analytics, tag graph, growth paths',
overview='DaEX is an audience-intelligence platform for publishers. The redesign turns raw audience data into decisions: trend lines with real data points, a tag relationship graph derived from co-occurrence, and growth paths a team can act on.',
challenge='Dashboards fail when charts decorate instead of inform. Every visual here is derived from the underlying dataset — node size proportional to value, markers on actual data points, numbers reconciled across pages.',
decisions=[('Charts as functions','Relationship graph edges from real co-occurrence; bubble size proportional to volume; hover to drill in.'),
('Markers on the curve','Event markers sit on actual data points of the trend line — never floating decoration.'),
('Numbers reconciled','The same figure means the same thing on every page; totals checked across all 28 frames.')],
chapters=[('daex-inner-1-overview.jpg','01 — OVERVIEW','Audience state at a glance'),
('daex-inner-2-trend.jpg','02 — TREND','Events on the curve'),
('daex-inner-3-tags.jpg','03 — TAGS','Real co-occurrence graph'),
('daex-inner-4-shell.jpg','04 — SHELL','Navigation that scales'),
('daex-inner-5-path.jpg','05 — PATH','Growth, step by step')],
numbers=[('28','HI-FI FRAMES'),('5','CORE VIEWS'),('100%','DATA-DERIVED'),('0','DECORATIVE CHARTS')],
outcome='An analytics product where every chart earns its place — data first, decoration never.'),
]

os.makedirs(os.path.join(ROOT, 'works'), exist_ok=True)
for i, c in enumerate(CASES):
    nxt = CASES[(i + 1) % len(CASES)]
    chapters = ''.join(f"""
    <section class="chapter"><figure class="fade"><img loading="lazy" src="../assets/{img}" alt="{cap}">
    <figcaption><span>{cap}</span><span>{note}</span></figcaption></figure></section>""" for img, cap, note in c['chapters'])
    decisions = ''.join(f"""<div class="decision fade"><p class="no">0{j+1}</p><h3>{t}</h3><p>{d}</p></div>"""
    for j, (t, d) in enumerate(c['decisions']))
    numbers = ''.join(f"""<div><b>{n}</b><span>{l}</span></div>""" for n, l in c['numbers'])
    body = f"""
    <div class="page-hero"><div class="bg"><img src="../assets/{c['hero']}" alt="{c['name']}"></div>
    <p class="crumb"><a href="../index.html#works">WORKS</a> / {c['name']}</p>
    <h1 class="page-title"><span class="mask"><span>{c['name']}</span></span></h1>
    <p class="page-claim fade">{c['claim']}</p>
    <div class="meta-grid fade">
    <div><small>ROLE</small>{c['role']}</div><div><small>YEAR</small>{c['year']}</div>
    <div><small>SCOPE</small>{c['scope']}</div><div><small>BASE</small>Tokyo, Japan — remote worldwide</div></div></div>
    <section><div class="sec-head"><span class="idx">OVERVIEW</span><span class="idx">{c['name']}</span></div>
    <div class="prose fade"><p>{c['overview']}</p></div></section>
    <section style="padding-top:0"><div class="sec-head"><span class="idx">THE CHALLENGE</span></div>
    <div class="prose fade"><p>{c['challenge']}</p></div></section>
    <section style="padding-top:0"><div class="sec-head"><span class="idx">KEY DECISIONS</span><span class="idx">01 — 03</span></div>
    <div class="decisions">{decisions}</div></section>
    {chapters}
    <section style="padding-top:0"><div class="numbers fade">{numbers}</div>
    <div class="prose fade" style="margin-top:56px"><p>{c['outcome']}</p></div></section>
    <a class="next-case" href="{nxt['slug']}.html"><small>NEXT CASE ⟶</small><div class="t">{nxt['name']}</div></a>
    <div class="finale"><h2>Your trading product,<br>designed as a system.</h2>
    <a class="btn" href="../contact.html">START A PROJECT</a></div>"""
    open(os.path.join(ROOT, 'works', c['slug'] + '.html'), 'w').write(
    page(c['name'], c['claim'], body, depth=1))
    print('works/' + c['slug'] + '.html')

# ---- simple pages ----
def simple(slug, title, crumb, hero_img, claim, sections):
    body = f"""
    <div class="page-hero"><div class="bg"><img src="assets/{hero_img}" alt=""></div>
    <p class="crumb"><a href="index.html">HOME</a> / {crumb}</p>
    <h1 class="page-title"><span class="mask"><span>{title}</span></span></h1>
    <p class="page-claim fade">{claim}</p></div>{sections}
    <div class="finale"><h2>Your trading product,<br>designed as a system.</h2>
    <a class="btn" href="contact.html">START A PROJECT</a></div>"""
    open(os.path.join(ROOT, slug + '.html'), 'w').write(page(title, claim, body))
    print(slug + '.html')

simple('about', 'ABOUT', 'ABOUT', 'portrait.jpg',
'金融プロダクトを、ピクセル単位で設計する。Trading products, designed as systems.',
"""<section><div class="sec-head"><span class="idx">PROFILE</span><span class="idx">TOKYO, JAPAN</span></div>
<div class="prose jp fade"><p>東京を拠点とするシニアプロダクトデザイナー。10年の実務で、取引アプリのUI/UXと274コンポーネントのデザインシステム、13言語対応のチャート画面、1,591行のサイト再構築を手がけてきました。</p>
<p>いつもクライアントのそばで、どんな些細なことも気軽に相談できる。そんな存在でありつづけます。</p>
<p>I design fintech trading apps and the design systems behind them — based in Tokyo, working worldwide, at US$15–25/hr with a 1-hour UX review at US$50.</p></div>
<div class="numbers fade" style="margin-top:64px"><div><b>10</b><span>YEARS</span></div><div><b>274</b><span>COMPONENTS</span></div><div><b>13</b><span>LANGUAGES</span></div><div><b>1,591</b><span>PAGES REBUILT</span></div></div></section>""")

simple('service', 'SERVICE', 'SERVICE', 'vt-inner-5-library.jpg',
'創造 — Creative. Three ways to work with me, plus two more.',
"""<section><div class="sec-head"><span class="idx">01 — 05</span><span class="idx">US$15–25/HR · UX REVIEW US$50</span></div>
<div class="decisions">
<div class="decision fade"><p class="no">01</p><h3 class="jp">プロダクトデザイン</h3><p>取引アプリ、ダッシュボード、SaaSを最初のフローから出荷可能なUIまで。US$15–25/hr。</p></div>
<div class="decision fade"><p class="no">02</p><h3 class="jp">デザインシステム</h3><p>トークン設計からガバナンスまで。274コンポーネントの実績。US$15–25/hr。</p></div>
<div class="decision fade"><p class="no">03</p><h3 class="jp">UXレビュー</h3><p>1時間でコアフローを歩き、摩擦を名指し、書面サマリーを送付。US$50/session。</p></div>
<div class="decision fade"><p class="no">04</p><h3 class="jp">AIデザイン評価</h3><p>AI生成UIの品質評価とルーブリック設計。US$15–25/hr。</p></div>
<div class="decision fade"><p class="no">05</p><h3 class="jp">その他のお悩み</h3><p>漠然としたご相談も歓迎。技術知識は不要です。</p></div>
</div></section>""")

simple('member', 'MEMBER', 'MEMBER', 'portrait.jpg',
'One designer, four disciplines.',
"""<section class="inset"><div class="member-grid">
<article class="member fade"><div class="ph"><img loading="lazy" src="assets/portrait.jpg" alt="Roy Xiong"></div><p class="role">FOUNDER, SENIOR PRODUCT DESIGNER</p><h3>ROY XIONG</h3><p class="jp">金融プロダクトのUI/UXとデザインシステムを10年。座右の銘は「数字で語れる仕事だけを」。</p></article>
<article class="member fade"><div class="ph"><img loading="lazy" src="assets/vt-inner-5-library.jpg" alt=""></div><p class="role">DESIGN SYSTEMS ARCHITECT</p><h3>SYSTEMS</h3><p class="jp">274コンポーネント、トークン階層、ライト／ダーク両テーマ。</p></article>
<article class="member fade"><div class="ph"><img loading="lazy" src="assets/moneta-inner-2-margin.jpg" alt=""></div><p class="role">UX REVIEWER</p><h3>DIAGNOSIS</h3><p class="jp">1時間レビューと優先順位付き書面サマリー。</p></article>
<article class="member fade"><div class="ph"><img loading="lazy" src="assets/daex-inner-2-trend.jpg" alt=""></div><p class="role">AI DESIGN EVALUATOR</p><h3>EVALUATION</h3><p class="jp">AI生成デザインの品質評価とルーブリック設計。</p></article>
</div></section>""")

POSTS = [
('ai-era-design', '2026.12.10', 'AI時代にプロダクトデザインは必要？自作とプロ制作の違い', 'hero-vt-chart.jpg',
['#ProductDesign', '#AI', '#Fintech'],
'AIは画面を速く生成できます。しかし「速い」と「製品として成立する」は別物です。取引画面では、コストの見せ方ひとつでユーザーのお金が動きます。',
'プロの仕事は、生成された画面の中から、状態・例外・空画面・エラーまで含めて「壊れない流れ」を選び、数字で検証することです。自作とプロ制作の違いは、見た目ではなく、失敗したときの設計にあります。'),
('design-system-governance', '2026.12.08', '274コンポーネントのデザインシステムをどう統治するか', 'vt-inner-1-layers.jpg',
['#DesignSystems', '#Tokens', '#Figma'],
'コンポーネントは作るより統治する方が難しい。274個を超えると、命名・バージョニング・採用ルールがなければ、システムはただの部品置き場になります。',
'四層のカラーアーキテクチャ、状態をすべて描く規律、二言語ドキュメント。この三つが、画面が増えても崩れない理由です。'),
('ux-review-hour', '2026.12.05', '1時間UXレビューで何が見えるか — 摩擦の名指し方', 'vantage-inner-1-order.jpg',
['#UXReview', '#TradingUI', '#UIUX'],
'1時間で見えるのは、コアフローの摩擦です。ユーザーが最初に触る流れを歩き、迷う場所、待つ場所、間違える場所を名指しします。',
'レビューの成果物は感想ではなく、優先順位付きの書面サマリーです。大きなリデザインの前に、まず何を直すべきかが分かります。'),
]
cards = ''.join(f"""<article class="post fade"><a href="blog/{s}.html"><div class="ph"><img loading="lazy" src="assets/{img}" alt=""></div>
<time>{d}</time><h3 class="jp">{t}</h3><ul class="hash">{''.join(f'<li>{h}</li>' for h in tags)}</ul></a></article>"""
for s, d, t, img, tags, *_ in POSTS)
simple('blog', 'BLOG', 'BLOG', 'daex-inner-1-overview.jpg',
'Notes on trading products, design systems and UX review.',
f"""<section class="inset"><div class="blog-grid">{cards}</div></section>""")

os.makedirs(os.path.join(ROOT, 'blog'), exist_ok=True)
for s, d, t, img, tags, p1, p2 in POSTS:
    body = f"""
    <div class="page-hero"><div class="bg"><img src="../assets/{img}" alt=""></div>
    <p class="crumb"><a href="../blog.html">BLOG</a> / {d}</p>
    <h1 class="page-title jp" style="font-size:clamp(30px,4.6vw,58px);line-height:1.35"><span class="mask"><span>{t}</span></span></h1>
    <p class="page-claim mono" style="font-size:12px;letter-spacing:.25em">{' '.join(tags)}</p></div>
    <section><div class="prose jp fade"><p>{p1}</p><p>{p2}</p></div></section>
    <div class="finale"><h2>Your trading product,<br>designed as a system.</h2>
    <a class="btn" href="../contact.html">START A PROJECT</a></div>"""
    open(os.path.join(ROOT, 'blog', s + '.html'), 'w').write(page(t, p1[:80], body, depth=1))
    print('blog/' + s + '.html')

    # contact page = reuse index contact section markup
contact_sec = re.search(r'(<section id="contact".*?</section>)', index, re.S).group(1)
form_js = """
<script>
const $$2=s=>[...document.querySelectorAll(s)];let topic='';
$$2('#topic-pills button').forEach(b=>b.onclick=()=>{$$2('#topic-pills button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');topic=b.textContent;});
const agree=document.querySelector('#agree'),btn=document.querySelector('#submit-btn'),msg=document.querySelector('#form-msg');
agree.onchange=()=>btn.disabled=!agree.checked;
document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();
const v=id=>document.querySelector(id).value.trim();
const err=!topic?'ご相談内容を選択してください。':!v('#f-name')?'お名前を入力してください。':!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(v('#f-email'))?'メールアドレスの形式をご確認ください。':!v('#f-tel')?'電話番号を入力してください。':!v('#f-msg')?'ご相談内容を入力してください。':'';
if(err){msg.textContent=err;msg.className='form-msg err jp';return;}
msg.textContent='メールアプリを開きます。内容をご確認のうえ送信してください。';msg.className='form-msg ok jp';
location.href='mailto:harry61033@gmail.com?subject='+encodeURIComponent(''+topic+' — '+v('#f-name'))+'&body='+encodeURIComponent(v('#f-msg'));});
</script>"""
body = f"""
<div class="page-hero" style="min-height:52svh"><p class="crumb"><a href="index.html">HOME</a> / CONTACT</p>
<h1 class="page-title"><span class="mask"><span>CONTACT</span></span></h1>
<p class="page-claim jp fade">ベストパートナーであり続けるために、私たちができることを全力で。</p></div>
{contact_sec}{form_js}"""
open(os.path.join(ROOT, 'contact.html'), 'w').write(page('CONTACT', 'Start a project with Roy Xiong', body))
print('contact.html')
print('DONE')
