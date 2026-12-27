// Runs every negative DATA file, and every fixture's gold (fixtures/*/expected-data.json), through check.js. Fails when an expected
// banner line, rendered string or HTML string is missing, when a gold shows a banner, and when the shipped template is over 122,880
// bytes. Also checks the shipped no-data placeholder and the sample DATA.
// Usage: node template-src/negative/run.js (from evals/performance-pulse-check), or from any directory.
const { execFileSync } = require('child_process'), path = require('path'), fs = require('fs');
const check = path.join(__dirname, '..', 'check.js');
const EXPECT = {
  'moshi-only.data.js': [], 'pixel-engagement.data.js': [], 'pixel-paused.data.js': [],
  'base.data.js': [],
  'check0.data.js': ['Check 0: the report could not render'],
  'check1.data.js': ['Check 1: {c:cm1.roas} would show ROAS in moshi_only mode', 'Check 1: {all:moshi.cpa} would show CPA in moshi_only mode', 'Check 3: {m:cpa} points to nothing', 'Check 3: {m:roas} points to nothing'],
  'check2.data.js': ['Check 2: comparison cpa day 8: CPA needs a Sales campaign',
    'Check 2: comparison ctr day 15: day must be a whole number from 1 to 14',
    'Check 2: comparison ctr day 7: your campaign has no start date',
    'Check 2: comparison ctr day 7: your campaign started more than 90 days ago',
    'Check 2: comparison cpa day 7: Moshi is on day 6 since its last reset; CPA needs day 8',
    'Check 2: comparison roas day 7: ROAS needs a Sales campaign',
    'Check 2: comparison ctr day 7: cmt has rows for only 1 of the first 7 days',
    'Check 2: comparison ctr day 7: cmg has rows for only 6 of the first 7 days',
    'Check 2: comparison cpa day 7: CPA needs at least 8 days; day is 7',
    'Check 2: comparison ctr day 7: your campaign has adsPulled "top"; a comparison needs "all"'],
  'check3.data.js': ['Check 3: {c:<b>x</b>.ctr} points to nothing'],
  'check3-moshi.data.js': ['Check 3: {all:moshi.cpc} has no Moshi campaign'],
  'check4.data.js': ['Check 4: chatters.people[0] holds an email; the row is hidden', 'Check 4: chatters.people[1] holds a phone number; the row is hidden'],
  'check5.data.js': ['Check 5: schemaVersion is 2'],
  'check6.data.js': ['Check 6: {all:merchant.cpc} includes ytop', 'Check 6: {c:yzero.ctr} cites a campaign with only its top ads pulled'],
  'check6-none.data.js': ['Check 6: {all:merchant.spend} includes ynone, which has adsPulled "none"'],
  'check7.data.js': ['Check 7: {m:age} ignores the learning reset'],
  'check8.data.js': ['Check 8: campaigns[0].startTime is not a YYYY-MM-DD date', 'Check 8: campaigns[0].adsets[0].startTime is not a YYYY-MM-DD date',
    'Check 8: campaigns[0].adsets[0].ads[0].daily[3].date is not a YYYY-MM-DD date',
    'Check 8: changes[0].date is not a YYYY-MM-DD date',
    'Check 8: moshi.firstLaunch is not a YYYY-MM-DD date', 'Check 8: {m:firstLaunch} needs a valid moshi.firstLaunch',
    'Check 8: moshiWindow.start is not a YYYY-MM-DD date'],
  'check9.data.js': ['Check 9: {m:costPerChat} has no value'],
  'check10.data.js': ['Check 10: ad cm1_a0 has two rows for 2026-09-22'],
  'cmp-dup.data.js': ['Check 10: ad ym1_a1 has two rows for 2026-08-01'],
  'adset-day1.data.js': [], 'stopped.data.js': [], 'stopped-reset.data.js': [], 'stopped-mgate.data.js': [],
  'stopped-gate.data.js': ['Check 9: {m:nextGateDate} has no value', 'Check 9: {m:nextGate} has no value'],
  'stopped-cmp.data.js': ['Check 2: comparison cpa day 14: Moshi is on day 3 since its last reset; CPA needs day 8'],
  'first-launch.data.js': [],
  'paused-launch.data.js': [],
  'truncated-read.data.js': [],
  'window-rows.data.js': [],
  'legacy-frequency.data.js': [],
  'significant-edit.data.js': ['Check 2: comparison cpa day 14: Moshi is on day 6 since its last reset; CPA needs day 8'],
  'check2-adset.data.js': ['Check 2: comparison ctr day 7: your ad set started more than 90 days ago',
    'Check 2: comparison ctr day 7: your ad set has adsPulled "top"; a comparison needs "all"', 'Check 2: comparison ctr day 7: your ad set is retargeting',
    'Check 6: {s:yz_s.ctr} cites an ad set with only its top ads pulled'],
  'check11.data.js': ['Check 11: comparison ctr day 7: your ad set yo set runs Moshi’s creative, so they share auctions',
    'Check 11: comparison ctr day 7: your campaign yo runs Moshi’s creative, so they share auctions',
    'Check 11: {a:yo_a0.ctr} cites your ad, ad set or campaign that runs Moshi’s creative'],
  'check12.data.js': ['Check 12: ad set cm1_s has no attributionSetting, so its purchases would show with no window'],
  'check13.data.js': ['Check 13: primaryCampaignId cm2 is not the largest-spend Moshi campaign, cm1'],
  'check13-headline.data.js': ['Check 13: the headline cites cm2 ({c:cm2.costPerConversation}), not the primary campaign cm1'],
  'overlap.data.js': [], 'overlap-starved.data.js': [], 'overlap-budget.data.js': [],
  'overlap-budget-day.data.js': [], 'overlap-budget-adset.data.js': [], 'overlap-budget-null.data.js': [],
  'overlap-budget-minor.data.js': [], 'overlap-partial.data.js': [],
  'overlap-dup.data.js': ['Check 10: ad cm1_a2 has two rows for 2026-09-22'],
  'primary.data.js': [],
  'attribution.data.js': [],
  'costperchat.data.js': [],
  'costperchat-moshi.data.js': [],
  'check11-all.data.js': ['Check 11: {all:merchant.ctr} covers your campaigns that run Moshi’s creative'],
  'dup-overlap.data.js': ['Check 10: ad yo_a0 has two rows for 2026-09-22', 'Check 10: ad cm1_a1 has two rows for 2026-09-24'],
  'dup-primary.data.js': ['Check 10: ad cm1_a0 has two rows for 2026-09-22'],
  'check13-missing.data.js': ['Check 13: primaryCampaignId is missing; the primary campaign is cm1'],
  'attribution-mixed.data.js': [],
  'overlap-share.data.js': [],
  'messaging.data.js': [],
  'messaging-links.data.js': [],
  'check14.data.js': ['Check 14: chatters.people[0].profilePic is not an https link', 'Check 14: chatters.people[0].threadUrl is not an https link',
    'Check 14: ad cm1_a0 thumbnailUrl is not an https link', 'Check 14: dashboardUrl is not an https link'],
  'check15.data.js': ['Check 15: chatters.total is 1, but 2 people are listed'],
  'funnel.data.js': [], 'funnel-zero.data.js': [], 'funnel-more.data.js': [], 'stopped-start.data.js': [],
  'stopped-launch.data.js': [], 'baseline-zero.data.js': [],
  'funnel-early.data.js': [],
  'sameads.data.js': [],
  'share-tiny.data.js': [],
  'running.data.js': [],
  'check2-running.data.js': ['Check 2: comparison cpa running: running campaigns compare on CTR only',
    'Check 2: comparison ctr running: no Sales campaign of yours has link clicks in the window',
    'Check 2: comparison ctr running: cm2 has no impressions in the window', 'Check 2: comparison ctr running: owners do not match the id fields'],
  'baseline.data.js': [],
  'baseline-early.data.js': [],
  'check16.data.js': ['Check 16: window.before needs the window Sep 28 – Oct 4'],
  'check16-newer.data.js': ['Check 16: window.before names Mid test, but Gift guide launched later'],
  'check16-moshiwindow.data.js': ['Check 16: window.before needs a valid moshiWindow'],
  'check16-stale.data.js': ['Check 16: window.before names Gift guide, past its first 7 days'],
  'check16-noprior.data.js': ['Check 16: window.before names Gift guide, but no Moshi ad ran before'],
  'check16-badmw.data.js': ['Check 8: moshiWindow.start is not a YYYY-MM-DD date', 'Check 16: window.before needs a valid moshiWindow'],
  'baseline-past.data.js': ['Check 2: comparison ctr day 6: Moshi’s day 6 is after the window',
    'Check 2: comparison cpa day 8: Moshi is on day 5 since its last reset; CPA needs day 8'],
  'running-dup.data.js': ['Check 10: ad cm1_a0 has two rows for 2026-09-22'],
  'check16-merchant.data.js': ['Check 16: window.before names no Moshi ad set']
};
// Every fixture's gold renders with no banner. day17-new-adset carries the sections 0.12.0 and 0.13.0 added: who messaged (tiles,
// every buyer and the big accounts, paged in full, with Instagram and Messenger thread links and a row Meta gave none), both
// comparisons, the baseline window and the full funnel.
const FIXTURES = path.join(__dirname, '../../fixtures'), G17 = '../../fixtures/day17-new-adset/expected-data.json';
for (const f of fs.readdirSync(FIXTURES)) if (fs.existsSync(path.join(FIXTURES, f, 'expected-data.json'))) EXPECT[`../../fixtures/${f}/expected-data.json`] = [];
// The banner escapes DATA text: check 3's <b> must reach the page as text, not markup.
// An ad set added Oct 2 to a campaign that started Aug 1 counts from its own startTime; the campaign keeps its Aug 1 clock.
// {m:firstLaunch} renders as a date. A check 10 failure hides the verdict that cites the ad; age tokens (here in the title) still render.
// A campaign published paused (startTime Sep 24, first row Oct 1) is on day 6 and passes a day-5 comparison.
// An old campaign whose rows start at the read's start (asOf - 29 or - 30 days) keeps its Mar 20 startTime: day 201.
// Frequency is impressions / reach (5000 / 4167 rounds to 1.20); a row that still carries frequency keeps its own.
// A metric token counts only the rows inside the window. A significant_edit restarts the clock like budget_major.
// overlap: shared creative alone shows no callout (Moshi spent its budget); Same ads with each clone source over the window, and an ad set
// comparison inside an old campaign. primary: cm1 leads, cm3 (25%+, this week) shows beside it, cm2 gets the footnote and its earlier
// gate does not count. attribution: a purchase token carries its window once per text; null reads as Meta's default. costperchat:
// Meta's count, and a campaign with one stray chat stays out. dup-overlap and dup-primary: a check 10 row never feeds the callout,
// Same ads or the primary pick. attribution-mixed: an ad set with no purchases adds no window. overlap-share: a
// high share is never starvation. overlap-starved: the callout and accountIssues show only when Moshi was starved; Blue (2 days) stays out. overlap-budget: a
// budget_major change after a shared day hides it, on the day itself (overlap-budget-day), filed on the ad set (overlap-budget-adset)
// or with no entityId (overlap-budget-null), and so do two budget_minor changes (overlap-budget-minor). overlap-partial: today's partial
// day stays out of the budget spent. overlap-dup: a check 10 sibling ad still counts in the budget spent. messaging: the title over the headline; tiles counted from the rows (a count typed as a string still adds up); every
// buyer by followers, 1k+ highlighted; the 1k+ accounts that did not buy with how far they got; a Messenger row by first name and
// initial; no paper-plane without thread links; the Closer page. stopped: a campaign 2+ days past its last delivery counts only
// delivery days and has no next gate, and {m:age} agrees. stopped-gate: a stopped clock's gate tokens fail check 9. stopped-reset:
// a reset after the last delivery does not restart the clock, one before it still does, and a Sales campaign that stopped before
// day 8 never gets a first-read date. stopped-mgate: {m:nextGate} reads a running clock before a stopped one. stopped-start: a
// start date after the last delivery is not a stop. stopped-launch: a firstLaunch after the last delivery gives no negative
// {m:age}. baseline-zero: a 0 on other dates is not called a floor.
// funnel-more: more chat orders than Meta's count are not drawn inside its bar. stopped-cmp: the CPA gate counts delivery
// days. adset-day1: your ad set's rows end at day 14 (T5), but it never stops: only Moshi's rows run to today. funnel: one Purchases bar, Meta's count with the chat-matched orders inside it; the conversation rate is Meta's chats over link clicks on the
// campaigns that start chats; order size and Moshi's ROAS wait for day 8 on the reset clock (funnel-early). sameads: the card where
// Moshi's CTR is higher leads, then by Moshi's CTR; two copies of one original add up; an original with no rows did not run.
// running: your running campaigns' CTR is weighted by each campaign's spend, names nothing and leaves nothing out by name; only
// the same objective, ad sets with link clicks read and no ad set that runs Moshi's creative count. baseline: the window is the 7
// days before Moshi's newest ad set launched and the header says so; Moshi's own counts carry moshiWindow's dates and Meta's
// count the window's; the stage and gates count to today. baseline-early: the funnel's ROAS is judged at the window's last day.
// baseline-past: a launch comparison stops at the window's last day, and its CPA gate is judged there. running-dup: a duplicate row
// hides a running comparison with check 10.
const RENDERED = {
  'stopped-launch.data.js': ['Moshi is on day 6 .'], 'baseline-zero.data.js': ['matched to a chat (0, $0.00) covers other dates.'],
  'funnel-more.data.js': ['Purchases 30 $1,800 Moshi’s own count, Sep 22 – Oct 6. Purchases: Meta credits 30; Moshi matched more to a chat, 35 orders ($2,100), a floor; they may overlap, so they’re never added.'],
  'funnel-zero.data.js': ['Purchases 30 $1,800 Moshi’s own count, Sep 22 – Oct 6. Purchases: Meta credits 30; none matched to a chat.'],
  'stopped-reset.data.js': ['Moshi ran day 5 .', 'cm1 Sales Stopped Sep 29 · day 5', 'Clock restarted Sep 25 after a learning reset',
    'stopped before day 8, no fair read · $25.00 CPA', 'ROAS on the Sales campaigns, stopped before day 8, so no fair read.'],
  'stopped-mgate.data.js': ['Next gate none .', 'cm2 Sales Today · day 67'],
  'stopped.data.js': ['Moshi ran day 8 ; Moshi is on day 8 .', 'cm1 Sales Stopped Sep 29 · day 8', 'Stopped after Sep 29 : 8 days of delivery.'],
  'pixel-engagement.data.js': ['15 purchases','judged on cost per conversation · $52.00 CPA · 0.80x ROAS','too early to judge · $30.00 CPA','judged on cost per conversation · too early to judge · $25.00 CPA'],
  'pixel-paused.data.js': ['goal not reported','no CPA or ROAS verdict · $56.17 CPA · 0.80x ROAS', 'cj Other Stopped Oct 1 · day 4'], 'check3.data.js': ['&lt;b&gt;x&lt;/b&gt;'],
  'adset-day1.data.js': ['New set is on day 5', 'old set is on day 67', 'the campaign is on day 67'],
  'first-launch.data.js': ['Moshi launched Sep 22'],
  'check10.data.js': ['Wait until Oct 22'],
  'paused-launch.data.js': ['Paused launch is on day 6', 'CTR, first 5 days'],
  'truncated-read.data.js': ['Old campaign is on day 201', 'its twin is on day 201'],
  'cmp-dup.data.js': ['None of your launches match'],
  'window-rows.data.js': ['Yours spent $350 .'],
  'legacy-frequency.data.js': ['Your ad ran at frequency 1.20 .'],
  'significant-edit.data.js': ['Clock restarted Oct 1 after a learning reset'],
  'overlap-starved.data.js': ['Your live ads crowded out Moshi’s copy', 'Tan 15 75,000 675,000 10% 19%',
    'This is not a fair Moshi-vs-merchant test', 'Recropped or edited copies may not be detected', 'Moshi ad set paused with its campaign.'],
  'overlap.data.js': ['Tan Moshi’s copy $750 1.20% CTR Your original $750 0.13% CTR Blue Moshi’s copy $650 1.20% CTR Your original $200 12.00% CTR',
    'CTR, first 7 days cm1 1.20% yo new set 1.20% Your ad set: 1 ads'],
  'check13-headline.data.js': ['CPA $25.00 (7-day click)'],
  'primary.data.js': ['Also ran: cm2, $40.00, stopped on Sep 25.', 'Next gate Oct 22 , day 31', 'cm3 Sales Today'],
  'attribution.data.js': ['Meta credits Moshi with 30 purchases (7-day click) at $25.00 .', 'Yours: $25.00 (Meta’s default for this ad set, not reported)',
    'Counted on: Moshi 7-day click · yours Meta’s default for this ad set (not reported)'],
  'costperchat.data.js': ['Chats cost $10.00 .', 'Cost per ad chat $10.00 Meta’s count: 75 chats started, on the campaigns that start chats'],
  'costperchat-moshi.data.js': ['Chats cost $25.00 .', 'Cost per ad chat $25.00 Moshi’s count of chats from ads'],
  'dup-primary.data.js': ['Also ran: cm2, $150, still delivering.', 'Wait until Oct 22'],
  'attribution-mixed.data.js': ['Meta credits Moshi with 30 purchases (7-day click) .'],
  'check4.data.js': ['F @fern.and.fig 2.4k cart'],
  'messaging.data.js': ['Chats are the story Moshi CTR is', '20 people messaged (7 on Instagram) 5 have 1,000+ followers, 2.5M combined 71% didn’t follow Base Shop yet 1 verified account 5 emails and phones shared (3 emails, 2 phones) Counts cover 8 of the 20 people who messaged.',
    'Who bought 4 Highlighted: 2 with 1k+ followers , $126 of orders. Followers Order A @ann.k ✓ 15k $80 B @bo.c 1.2k $45.50 C @cy 900 $120 D Dee R. (Messenger) — $60',
    'Big accounts that haven’t bought yet 3 with 1k+ followers messaged and didn’t buy, 2.5M followers combined. Followers Got as far as E @eve.big 2.5M cart F @fay 3.4k product view G @gus 1.1k clicked a link',
    'so the thread is already in your inbox. A personal note', 'Follower counts are from Instagram; Messenger doesn’t share them.', 'Respond to your Closers', 'Review your Closers →'],
  'messaging-links.data.js': ['so the thread is already in your inbox: tap the paper-plane on a row to open it.'],
  'check14.data.js': ['B @bo.c 1.2k $30'], 'check15.data.js': ['2 people messaged'],
  'funnel.data.js': ['10% Conversation rate Link clicks on Moshi’s chat ads that started a conversation: 90 of 900, Meta’s count',
    'Had a conversation 40 100% Viewed a product 10 25% Reached cart 3 8% Reached checkout 2 5% Purchases 30 $1,800',
    'Purchases: Meta credits 30; darker: the 1 order ($60.00) matched to a chat, a floor; they may overlap, so they’re never added.',
    'Meta’s count is its pixel estimate for Moshi’s campaigns (7-day click), 2.40x ROAS on the Sales campaigns. Meta may still add purchases to recent days.',
    'Chat orders are 20% bigger Moshi chat orders · 1 order $60.00 Your other ads · 50 orders $50.00',
    'Moshi is 25% of your ad spend Moshi · 2.40x ROAS $750 Your other campaigns · 1.11x ROAS $2,250 Sep 7 – Oct 6'],
  'funnel-early.data.js': ['2.40x ROAS on the Sales campaigns, too early to judge, first read Oct 9.', 'Moshi is 25% of your ad spend Moshi $750 Your other campaigns · 1.11x ROAS $2,250'],
  'share-tiny.data.js': ['Moshi is &lt;0.1% of your ad spend'],
  'sameads.data.js': ['Blue Moshi’s copy $1,500 0.80% CTR Your original $750 0.60% CTR Red Moshi’s copy $750 2.00% CTR Your original $750 3.00% CTR Tan Moshi’s copy $750 1.20% CTR Your original didn’t run these days'],
  'running.data.js': ['Moshi against your own ads Same objective. A launch on its first days, retargeting left out; your running campaigns on the same dates. Your ad sets that run Moshi’s creatives are left out.',
    'CTR, Sep 22 – Oct 6 cm1 1.20% Your 3 running Sales campaigns ahead 1.60% Weighted by each campaign’s spend on these dates: yours $5,000, Moshi’s $750.',
    'Your running campaigns: 1.60% . Weighted by each campaign’s spend on these dates'],
  'baseline.data.js': ['The Purchases bar is Meta’s count only, because Moshi’s count of orders matched to a chat (a floor: 1, $60.00) covers other dates.', 'Sep 28 – Oct 4 Meta read', 'The 7 days before Moshi launched Gift guide on Oct 5: how things ran before that change.',
    'Next gate Oct 22 , day 31 .', 'Today · day 17', 'Next gate: day 31 on Oct 22', 'Spend $420 Moshi campaigns, Meta', 'Also ran: cm2, $70.00, stopped on Oct 5.', 'cm1 set: 14 of ~50 purchases in 7 days',
    'Cost per ad chat $25.00 Moshi’s count of chats from ads, Sep 22 – Oct 8',
    'Chats 40 30 from ads, Sep 22 – Oct 8 Contacts captured 5 emails and phones, Sep 22 – Oct 8', 'Moshi’s own count, Sep 22 – Oct 8.',
    'Meta’s count, Sep 28 – Oct 4, is its pixel estimate', 'Sep 22 – Oct 8. Follower counts are from Instagram.'],
  'baseline-early.data.js': ['Today · day 9', '2.40x ROAS on the Sales campaigns, too early to judge.'],
  [G17]: ['Oct 3 – Oct 9 Meta read', 'The 7 days before Moshi launched Moshi | Chat | Gift guide on Oct 10: how things ran before that change.',
    'A strong week before the gift guide Your chat ads clicked at 2.23% , against 1.41% for your running campaigns.',
    'Meta credits the campaign with 8 purchases (7-day click, 1-day view) . Since launch, 8 orders came straight from Moshi chats.',
    '144 people messaged (141 on Instagram) 14 have 1,000+ followers, 462k combined 65% didn’t follow Wren &amp; Thistle Tea yet 3 verified accounts 26 emails and phones shared (19 emails, 7 phones) You can message these people yourself.',
    'so the thread is already in your inbox: tap the paper-plane on a row to open it.',
    'Who bought 7 Highlighted: 3 with 1k+ followers , $219 of orders. Followers Order A @ana.brews ✓ 48k $86 K @kettle.kate 3.4k $58 S @slowpour.sam 1.2k $74.50 M @moss.and.mint 640 $44 E @early.oolong 330 $52 D @dee.reads 212 $39 P Priya N. (Messenger) — $61',
    'Big accounts that haven’t bought yet 11 with 1k+ followers messaged and didn’t buy, 409k followers combined. The biggest 8: Followers Got as far as C @chai.collective ✓ 212k cart L @leafandladle ✓ 86k product view',
    'N @nordic.brew.co 16k messaged', 'Sep 27 – Oct 13. Follower counts are from Instagram; Messenger doesn’t share them.',
    'CTR, Oct 3 – Oct 9 Moshi | Sales | Wren &amp; Thistle ahead 2.23% Your 3 running Sales campaigns 1.41% Weighted by each campaign’s spend on these dates: yours $6,484, Moshi’s $281.',
    'CTR, first 13 days Moshi | Sales | Wren &amp; Thistle ahead 2.18% Fall Tins | Launch 1.56%', 'Today · day 17', 'Next gate: day 31 on Oct 27',
    'Chats 144 138 from ads, Sep 27 – Oct 13 Contacts captured 26 emails and phones, Sep 27 – Oct 13',
    '14% Conversation rate Link clicks on Moshi’s chat ads that started a conversation: 60 of 419, Meta’s count', 'Moshi’s own count, Sep 27 – Oct 13.',
    'Meta’s count, Oct 3 – Oct 9, is its pixel estimate for Moshi’s campaigns (7-day click, 1-day view), 1.33x ROAS on the Sales campaigns. Meta may still add purchases to recent days.',
    'Chat orders are 20% bigger Moshi chat orders · 8 orders $51.81 Your other ads · 672 orders $43.17',
    'Moshi is 2.2% of your ad spend Moshi · 0.96x ROAS $637 Your other campaigns · 1.05x ROAS $27,676', 'Review your Closers →'] };
// Strings that must not render. check10: no Meta tile, comparison or funnel value from the duplicate Moshi ad (CTR 1.20%, value $1,800).
// cmp-dup: the failed comparison reports check 10, not check 2. window-rows: $700 would count the Sep 15-21 rows before window.start.
const RENDERED_NOT = { 'overlap.data.js': ['Things in your account affecting results', 'crowded out'],
  'overlap-share.data.js': ['Things in your account affecting results'], 'overlap-starved.data.js': ['Blue 2'],
  'overlap-budget.data.js': ['Things in your account affecting results'], 'overlap-dup.data.js': ['crowded out'],
  'overlap-budget-day.data.js': ['crowded out'], 'overlap-budget-adset.data.js': ['crowded out'],
  'overlap-budget-null.data.js': ['crowded out'], 'overlap-budget-minor.data.js': ['crowded out'], 'overlap-partial.data.js': ['crowded out'],
  'moshi-only.data.js': ['Meta pixel purchases',' CPA',' ROAS'], 'check10.data.js': ['1.20%', '$1,800'],
  'cmp-dup.data.js': ['Check 2'], 'check8.data.js': ['Check 9'], 'window-rows.data.js': ['$700'],
  'check11.data.js': ['Your Tan ad clicked at', 'yo set 1.20%'], 'check12.data.js': ['Meta credits', 'CPA $25.00', 'CPA, first 14 days'],
  'check13.data.js': ['Moshi CTR is', 'CPA $25.00'], 'check13-headline.data.js': ['Chats cost'], 'primary.data.js': ['cm2 Engagement Today'],
  'attribution.data.js': ['at $25.00 (7-day click)'], 'check11-all.data.js': ['Yours is'], 'dup-overlap.data.js': ['Moshi’s share', 'Tan 15', 'Same ads'],
  'dup-primary.data.js': ['Check 13'], 'check13-missing.data.js': ['Moshi CTR is'], 'attribution-mixed.data.js': ['1-day click)'],
  'check4.data.js': ['pat@example.com', '555-0100'], 'messaging.data.js': ['paper-plane', 'Lopez'], 'messaging-links.data.js': ['Respond to your Closers'], 'stopped.data.js': ['Next gate', 'of ~50 purchases', 'Today ·'], 'stopped-reset.data.js': ['Clock restarted Oct 2', 'Today ·', 'first read'], 'stopped-start.data.js': ['Stopped'], 'baseline-zero.data.js': ['a floor: 0'],
  'check14.data.js': ['Respond to your Closers', 'paper-plane'], 'funnel-early.data.js': ['Chat orders are', 'Moshi · 2.40x ROAS'],
  'running.data.js': ['1.45%', 'RTG'], 'baseline.data.js': ['Next gate: day 15', 'Through', 'so far', 'still delivering'],
  'check16.data.js': ['The 7 days before'], 'check16-newer.data.js': ['The 7 days before'], 'check16-merchant.data.js': ['The 7 days before'],
  'check16-stale.data.js': ['The 7 days before'], 'check16-noprior.data.js': ['The 7 days before'], 'check16-badmw.data.js': ['The 7 days before', 'from ads,'],
  'baseline-early.data.js': ['first read'], 'running-dup.data.js': ['Check 2: comparison ctr running'],
  'check16-moshiwindow.data.js': ['The 7 days before', 'from ads,'], [G17]: ['RTG', 'Brand | Video views', 'otto.brandt', 'so far', 'Counts cover'] };
// Strings that must render in this order. overlap-starved: "Things in your account affecting results" leads, before the verdict. messaging:
// the sections run hero, messaging, your own ads, stages, tiles, funnel, Closers.
const ORDER = { 'overlap-starved.data.js': [['Things in your account affecting results', 'Moshi CTR is'], ['Moshi CTR is', 'Where each campaign stands']],
  'overlap.data.js': [['Moshi CTR is', 'Where each campaign stands']],
  'messaging.data.js': [['Moshi CTR is', 'What messaging ads tell you'], ['What messaging ads tell you', 'Moshi against your own ads'],
    ['Moshi against your own ads', 'Where each campaign stands'], ['Where each campaign stands', 'Contacts captured'],
    ['Contacts captured', 'From conversation to purchase'], ['From conversation to purchase', 'Respond to your Closers']],
  [G17]: [['A strong week before the gift guide', 'What messaging ads tell you'], ['What messaging ads tell you', 'Moshi against your own ads'],
    ['Moshi against your own ads', 'Where each campaign stands'], ['Where each campaign stands', 'Contacts captured'],
    ['Contacts captured', 'From conversation to purchase'], ['From conversation to purchase', 'Respond to your Closers']] };
// Strings that must (HTML) or must not (HTML_NOT) be in the rendered markup: links, images and the title's h1.
const HTML = { 'messaging.data.js': ['<h1>Chats are the story</h1>', '<p class=dek>Moshi CTR is', 'href="https://base-shop.moshi.ai/closer"'],
  'messaging-links.data.js': ['class=msgb href="https://business.facebook.com/latest/inbox/instagram_direct?asset_id=1&amp;selected_item_id=2"', '<img src="https://cdn.example.com/ann.jpg"'],
  'check14.data.js': ['<img src="data:image/png;base64,iVBORw0KGgo="'], 'sameads.data.js': ['<img src="https://cdn.example.com/blue.jpg"'],
  'base.data.js': ['<h1>Moshi CTR is'], 'baseline.data.js': ['</header><p class=sub>The 7 days before Moshi launched <b>Gift guide</b> on Oct 5'],
  [G17]: ['<h1>A strong week before the gift guide</h1>', '</header><p class=sub>The 7 days before Moshi launched',
    'class=msgb href="https://business.facebook.com/latest/inbox/instagram_direct?asset_id=110270000000071&amp;business_id=900270000000009&amp;selected_item_id=17841400000000101&amp;thread_type=IG_MESSAGE&amp;mailbox_id=110270000000071"',
    '<span class=num>$61</span><a class=msgb href="https://www.facebook.com/110270000000071/inbox/5550000000035/?section=messages"',
    '<span>@dee.reads</span></span><span class=num>212</span><span class=num>$39</span><span></span></div>',
    'href="https://wrenandthistle.moshi.ai/closer"'] };
const HTML_NOT = { 'messaging.data.js': ['class=msgb', '<img src="https://cdn'], 'check14.data.js': ['javascript:', 'http://cdn', 'data:text', 'ftp:'],
  'base.data.js': ['class=dek'] };
let failed = 0;
for (const [file, want] of Object.entries(EXPECT)) {
  const out = execFileSync('node', [check, path.join(__dirname, file)], { encoding: 'utf8' });
  const banner = out.match(/^banner: (.*)$/m)[1], rendered = out.match(/^rendered: (.*)$/m)[1], html = out.match(/^html: (.*)$/m)[1];
  const miss = want.filter(w => !banner.includes(w)).concat((RENDERED[file] || []).filter(w => !rendered.includes(w)).map(w => 'rendered ' + w))
    .concat((RENDERED_NOT[file] || []).filter(w => rendered.includes(w)).map(w => 'unwanted ' + w))
    .concat((ORDER[file] || []).filter(([a, b]) => !(rendered.includes(a) && rendered.indexOf(a) < rendered.indexOf(b))).map(([a, b]) => `order ${a} before ${b}`))
    .concat((HTML[file] || []).filter(w => !html.includes(w)).map(w => 'html ' + w))
    .concat((HTML_NOT[file] || []).filter(w => html.includes(w)).map(w => 'unwanted html ' + w));
  const bad = miss.length > 0 || (!want.length && banner != 'none');
  if (bad) failed++;
  console.log(`${bad ? 'FAIL' : 'ok  '} ${file.replace('../../', '')}: ${bad ? (miss.length ? 'missing ' + miss.join(' | ') : 'unexpected ' + banner) : banner}`);
}
// The shipped template carries no data: its last script is the placeholder SKILL.md step 9 tells the skill to replace, and opened
// as is it shows the no-data banner. The sample DATA (build.js --sample) still renders whole.
const PH = 'const DATA = null;', skill = path.join(__dirname, '../../../../plugins/moshi/skills/performance-pulse-check');
const shipped = require('../template-md').read(path.join(skill, 'assets/pulse-check.template.md'));
const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'pulse-'));
const bannerOf = src => { const f = path.join(tmp, 'data.js'); fs.writeFileSync(f, src);
  return execFileSync('node', [check, f], { encoding: 'utf8' }).match(/^banner: (.*)$/m)[1]; };
for (const [ok, name] of [
  [shipped.includes(`<script>\n${PH}\n</script>\n</body>`) && fs.readFileSync(path.join(skill, 'SKILL.md'), 'utf8').includes('`' + PH + '`'),
    `pulse-check ships ${PH}, the line SKILL.md step 9 replaces`],
  [bannerOf(PH) === 'Check 0: no data yet: the performance-pulse-check skill fills this template', 'the placeholder shows the no-data banner'],
  [bannerOf(require('../sample')) === 'none', 'the sample DATA renders with no banner']]) {
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`);
}
fs.rmSync(tmp, { recursive: true });
// The design spec's size line: a host that must re-emit the template whole can do it in one artifact.
const size = Buffer.byteLength(shipped);
if (size > 122880) failed++;
console.log(`${size > 122880 ? 'FAIL' : 'ok  '} pulse-check page: ${size.toLocaleString('en-US')} of 122,880 bytes`);
console.log(failed ? `${failed} negative test(s) failed` : 'all negative tests passed');
process.exit(failed ? 1 : 0);
