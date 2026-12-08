# DATA contract (schemaVersion 1)

The report template reads one object, `const DATA = {...};`, in the last
script of the HTML in `assets/pulse-check.template.md`. You fill it with raw numbers. The
template computes every rate, cost, ratio, age, stage and resource note.
Never put a computed value in DATA.

Rules for every field:

- Money is a plain number in the account currency (`12.5`, not `"$12.50"`).
- Dates are `YYYY-MM-DD` in the account timezone. Timestamps are ISO 8601.
- A value you do not have is `null`. Never `0` for unknown. `0` means Meta
  or Moshi reported zero.
- Ids are strings.
- Day numbering: day 1 is the later of the `startTime` and the first
  `daily[]` row with impressions. A campaign paused at creation counts from
  its first delivery. "The first N days" means days 1 to N.
  `stage-gates.md` has the full rule, the read-start exception and the
  fallbacks.

## Top level

| Field | Type | Source |
|---|---|---|
| `schemaVersion` | `1` | constant |
| `merchant.name` | string | T1 `organization.name`, else the org name a Moshi tool returns |
| `merchant.currency` | ISO code or null | T1 `account.currency`, null when it is null; in `moshi_only`, the Moshi org currency if a tool returns it, else null |
| `merchant.timezone` | IANA name or null | T1 `account.timezone`, null when it is null; in `moshi_only`, the Moshi org timezone if returned, else null (the template then uses UTC and says so) |
| `asOf` | timestamp | when you read the data |
| `window.start`, `window.end` | date | the report window, both days included (see Report window): the 7 days before Moshi's newest ad set launched, when it launched in the last 7 days; otherwise the window `get_ad_performance` returns. Never T1's 30 days |
| `window.partial` | boolean | `true` when `window.end` is today |
| `window.before` | string or null | the id of the Moshi ad set whose launch ends a baseline window; null for any other window. The header names the ad set (check 16) |
| `metaSyncedAt` | timestamp or null | when you ran T1 (Moshi's copy can be up to about 6 hours older); null in `moshi_only` |
| `metaWindow` | `{ start, end }` or null | T1's `window.dateFrom` and `window.dateTo`, the dates every `metaSpend` covers; null in `moshi_only` |
| `moshiWindow` | `{ start, end }` or null | `get_ad_performance`'s `window` (`since` to `displayUntil`), the dates every `moshi` count and the `chatters` cover. Required with `window.before`; leave it out when it equals `window` |
| `mode` | `"full"` or `"moshi_only"` | `moshi_only` when T1 flags `no_synced_ads` or fails (see `meta-reads.md`) |
| `mood` | `"delight"` or `"reading"` | `"delight"` when the primary campaign leads on the metric its stage allows; `"reading"` when it is too early to judge. Sets the avatar. Missing values render as `"reading"` |
| `primaryCampaignId` | string or null | the Moshi campaign with the largest spend in the window (its daily `spend` rows inside `window`); the verdict is about it. Required whenever a Moshi campaign spent in the window: a missing or wrong one hides the verdict (check 13). Null in `moshi_only` or when no Moshi campaign spent |
| `verdict.title` | string, ≤ 45 chars, or null | the report's h1: the read in a few plain words, such as "We're still learning, and so is Meta". Keep numbers for the headline; a token here resolves as it does in the headline. Null makes the headline the h1 |
| `verdict.headline` | string, ≤ 90 chars | you write it, with tokens, about the primary campaign. It prints under the title |
| `verdict.body` | string, 2–3 sentences | you write it, with tokens |
| `chatters` | object or null | the people who messaged in `moshiWindow` (in `window` when there is none), for What messaging ads tell you (see `chatters` below). Null leaves the section out |
| `dashboardUrl` | https URL or null | `get_closer_activity` → `organization.dashboardUrl`. The Respond to your Closers button opens `{dashboardUrl}/closer`. Null leaves the section out |

The template picks the primary campaign the same way and checks your
`primaryCampaignId` against it (check 13). Another Moshi campaign shows
beside the primary only when it has at least 25% of Moshi's spend in the
window and delivered in the last 7 days: below a quarter of the money it
cannot change the read, and a campaign idle for a week is history, not a
live decision. Every other Moshi campaign gets one footnote line under the
verdict ("Also ran: X, $Y, stopped on Sep 25"), and its gates do not count
for `{m:nextGate}`.

## Report window

When Moshi has just launched a new ad set, the report covers the 7 days
before it: how things ran before that change, with none of the new ad
set's learning days mixed in. Set it after T1 and T2, before the reads
that use it (`meta-reads.md`).

1. Find each Moshi ad set's launch: its day 1, the later of its
   `startTime` day and its first T2 `daily[]` row with `impressions > 0`.
   Moshi publishes ads paused, so an ad set created on Oct 9 that first
   delivered on Oct 10 launched on Oct 10. The tree has no created time,
   and no other tool gives a launch: `get_adset_learning_status` lists
   only ACTIVE ad sets still reporting learning, and its
   `lastSignificantEditAt` moves with every significant edit;
   `list_flows` lists Moshi flows, not Meta ad sets.
2. The newest Moshi ad set is the one with the latest launch, L. When
   several launched on L, as a split test's two ad sets do, any of them
   names it.
3. When L is today or up to 6 days before it, and another Moshi ad
   delivered on at least one of the 7 days before L, the window is L − 7
   to L − 1: `window.before` is that ad set's id, `window.partial` is
   `false`, and `moshiWindow` is `get_ad_performance`'s window. From the new
   ad set's day 8 it has its own first fair read, so the default window,
   which includes it, is the right one again.
4. Otherwise (no Moshi ad set launched in the last 7 days, or no other
   Moshi ad delivered in the 7 days before it, so there is nothing to
   compare against), the window is `get_ad_performance`'s and
   `window.before` is null. A merchant who asks for a window gets theirs,
   with `window.before` null.
5. Add the launch to `changes[]`: `kind: "new_ad"`, `source: "moshi"`,
   the ad set's id and its launch day. A `moshi` change restarts no clock,
   and your reply names when it becomes readable.

The Moshi tools report a named period (`last_7d`, `last_30d`,
`last_90d` or `since_launch`, which ends today), and `list_conversations`
reaches back from today with no first-message date, so none of them can
cut out a past week. Read them as usual. Their dates go in `moshiWindow`,
and the report prints them next to every Moshi count, so nothing claims a
week it does not cover. Each part of the report reads one set of dates:

| Part | Dates |
|---|---|
| The verdict's metric tokens, the overlap callout, the Spend and CTR tiles, Cost per ad chat on Meta's count, Same ads, the conversation rate, Meta's purchases in the funnel, your running campaigns | `window` |
| What messaging ads tell you, the Chats and Contacts tiles, Cost per ad chat on Moshi's count (when Meta reports no chats), the funnel's Moshi counts, Moshi's chat orders | `moshiWindow` |
| A launch comparison | each side's days 1 to N, with Moshi's day N no later than the window's last day |
| Moshi's share of your spend, your order size | `metaWindow` |
| Age, stage and gates | today (`asOf`) |

## `campaigns[]`

One entry per campaign that delivered in T1's dates, plus each merchant
campaign you name in `comparisons` or that T6 returned. In `moshi_only`
mode, leave it empty.

Only some campaigns get ad-level `daily[]` rows: Moshi campaigns (T2),
every launch T5 read, the campaigns that hold the merchant's top ads (T3),
and the ads T6 read. A launch T5 read keeps all its rows and
`adsPulled: "all"`, whether or not you compare it. Every other campaign
keeps `ads: []`. Same ads shows each Moshi ad beside the ad of yours it
was cloned from. Moshi's share of your spend and the order-size read add
up every campaign's T1 totals (`metaSpend`, `metaPurchases`,
`metaPurchaseValue`). The reads are in `meta-reads.md`.

`adsPulled` tells the template which ads you pulled. T2 pulls every Moshi
ad, and T5 every ad of a launch. T3 pulls only the merchant's top ads and
T6 only the ads it names. On a campaign, `adsPulled` is `"all"` only when
every ad set's ads came from T2 or T5, `"none"` when no ad set has ads,
and `"top"` otherwise. Set it on an ad set too when it differs from its
campaign: a launch ad set T5 read inside an older campaign is `"all"`.
The template trusts `adsPulled`. It never infers it from names,
comparisons or ad counts. When it is missing, a campaign is `"all"` if
Moshi's, `"top"` with ads and `"none"` without; an ad set takes its
campaign's `"all"` or `"none"`, and under a `"top"` campaign it is `"top"`
with ads and `"none"` without.

| Field | Type | Source |
|---|---|---|
| `id`, `name` | string | campaign `campaignId`, `campaignName` |
| `owner` | `"moshi"` or `"merchant"` | `"moshi"` when T1's `owner` is `moshi` or `mixed`, else `"merchant"`. T2 pulls only the Moshi ads of a `mixed` campaign |
| `objective` | `"engagement"`, `"sales"` or `"other"` | see Objective mapping |
| `metaObjective` | string | campaign `objective`, verbatim |
| `budgetType` | `"CBO"` or `"ABO"` | `"CBO"` when the campaign has `dailyBudget` or `lifetimeBudget` |
| `dailyBudget` | number or null | campaign `dailyBudget` ÷ 100 (CBO only; `meta-reads.md` covers currencies without cents) |
| `status` | string | campaign `status`, verbatim |
| `startTime` | date or null | the day of campaign `startTime`; null when it is missing or 1969-12-31 |
| `adsPulled` | `"all"`, `"top"` or `"none"` | `"all"` when every ad set's ads came from T2 or T5; `"none"` when `ads` is empty in every ad set; else `"top"` |
| `retargeting` | boolean | `true` when the name says retargeting (the tree carries no audience, so the name is all there is); else `false`. It only keeps a launch out of a launch comparison, where a warm audience would flatter it. A name can mislead (an "RTG" campaign can be mostly broad), so your running campaigns ignore the flag, and your reply never calls a campaign retargeting from its name |
| `metaSpend` | number or null | every campaign, Moshi's too: T1 campaign `metrics.spend`, its spend over `metaWindow` |
| `metaPurchases` | integer or null | every campaign: T1 campaign `metrics.purchases` over `metaWindow` |
| `metaPurchaseValue` | number or null | every campaign: T1 campaign `metrics.purchaseValue` over `metaWindow` |
| `adsets` | array | below |

Fill `metaSpend`, `metaPurchases` and `metaPurchaseValue` on every
campaign T1 returned, or leave all three null on every campaign (as when
the size guard split T1). The template adds them up by `owner`, so one
missing campaign would make the totals wrong; it shows the share of spend
and the order-size read only when every campaign has them. Never add them
up yourself, and never use an average order value a Moshi tool returns
(the Buyers table's, or `list_conversations` → `extra.averageAov`): that
is Moshi's own order average, not your store's.

### `campaigns[].adsets[]`

| Field | Type | Source |
|---|---|---|
| `id`, `name` | string | ad set `adsetId`, `adsetName` |
| `status` | string or null | ad set `adsetStatus` (Meta's effective status), verbatim; `effectiveStatus` on an older API; null when neither is there. The map marks a Moshi ad set that is not `ACTIVE` |
| `startTime` | date or null | the day of ad set `startTime`; null when it is missing or 1969-12-31 |
| `optimizationGoal` | string or null | `optimizationGoal`, verbatim; null when it is missing. Moshi's own ad sets carry it even when paused; a merchant ad set only when ACTIVE |
| `dailyBudget` | number or null | ad set `dailyBudget` ÷ 100 (ABO only); null when it is missing |
| `adsPulled` | `"all"`, `"top"` or `"none"` | only when it differs from what the campaign implies (see above), such as a launch ad set T5 read inside an older campaign |
| `retargeting` | boolean | only on a retargeting ad set inside a campaign that is not |
| `totals` | object | the ad set's `metrics` for the report window, from T7: `{ spend, impressions, linkClicks, conversations, purchases, purchaseValue }` (`conversations` is `messagingConversationsStarted`). `linkClicks` is the sum of its ads' `funnel.linkClicks` in T7; null when T7 left any of its ads unlisted (`adsOverMaxAds`). On every merchant ad set T7 returned. When T7 was skipped, the ad sets T6 returned carry T6's `metrics`, with `linkClicks: null`. Your running campaigns read it |
| `learning` | `"learning"`, `"limited"`, `"success"` or null | `learningPhase.status`: `LEARNING` → `"learning"`, `FAIL` → `"limited"`, `SUCCESS` → `"success"`. Null when `learningPhase` is missing. Never infer it. |
| `adCount` | integer or null | T1's `adsOverMaxAds` for this ad set: its ads that delivered in the 30 days. T1 lists no ads, so it counts them all. Not the tree's `adCount`, which also counts paused and old ads. For a launch only T4 lists, use T4's. The resource note shows it |
| `lastLearningReset` | date or null | `lastSignificantEditAt` as a day in the account timezone; null when it is missing. Copy it even when it falls on launch day; the template treats that as the launch, not a reset |
| `attributionSetting` | string or null | `attributionSpec` in words, in its order: `{CLICK_THROUGH, 7}, {VIEW_THROUGH, 1}` is `"7-day click, 1-day view"` (`ENGAGED_VIDEO_VIEW` is "engaged view"); null when it is missing, which the report prints as "Meta's default for this ad set (not reported)". Every ad set gets the field: an ad set without it hides its Meta purchases (check 12) |
| `ads` | array | below |

### `campaigns[].adsets[].ads[]`

| Field | Type | Source |
|---|---|---|
| `id`, `name` | string | ad `adId`, `adName` |
| `angle` | string or null | a 2–4 word creative label you write, for example "Dermatologist reaction". The overlap callout and Same ads name ads by it |
| `clonedFrom` | object or null | Moshi ads: the tree's `clonedFrom`, verbatim (`adId`, `adName`, `adsetId`, `campaignId`). Same ads sets each copy beside this original over the window, and says the original "didn't run these days" when it has no rows there. So write null when T6 was skipped or refused, and when T6 left the original out for any reason but "nothing delivered in this range" |
| `thumbnailUrl` | https URL or null | optional: the creative's picture for its Same ads card, on Moshi's copy or your original. `get_ad_shortlist` → `thumbnailUrl` for the same `adId` (its spend floor defaults to $1,000 over 90 days, so lower it or expect gaps). Meta's links expire within days; a picture that fails to load is left out |
| `creativeOverlap` | array | Moshi ads: the tree's `creativeOverlap`, verbatim; `[]` when it is empty. Leave both fields out on an older API that does not return them |
| `daily` | array | one row per day with delivery, from a `granularity: "daily"` read |

`daily[]` row:

| Field | Type | Tree field |
|---|---|---|
| `date` | date | `date` |
| `spend` | number | `spend` |
| `impressions` | integer | `impressions` |
| `reach` | integer or null | `reach`, that day's own. The template computes frequency as impressions ÷ reach |
| `linkClicks` | integer or null | `linkClicks`; null when it is missing |
| `conversations` | integer or null | `messagingConversationsStarted` |
| `purchases` | integer or null | `purchases` |
| `purchaseValue` | number or null | `purchaseValue` |

The overlap callout is the template's. For each Moshi ad in the primary
campaign (and any shown beside it) with `creativeOverlap`, it takes the
days in the window when that ad and at least one of the listed ads of
yours delivered, and shows Moshi's share of the impressions on those days
and how much of its daily budget Moshi spent on them (the campaign's
`dailyBudget` under CBO, else the ad set's). It shows the callout only when
your ads clearly starved Moshi: 3 or more shared days, Moshi's share 20% or
less, and under half its budget spent. A small share with the budget spent
is just a smaller budget, so it shows nothing. With no budget it shows
nothing. A budget change on or after a shared day also shows nothing,
because the template knows only today's budget: one `budget_major` change,
or two or more `budget_minor` changes, filed on Moshi's campaign or an ad
set or ad under it, or with a null `entityId`. One `budget_minor` change
(20% or less) does not. A partial last day (`window.partial`) stays out of
the budget-spent figure. It needs the listed ads' `daily` rows, which T6 reads. If you cite
a share in the chat reply, count it the same way: impressions on the days
both delivered, never over the whole window.

Each ad has one row per date. Merge T2, T3, T5 and T6: when two reads
return a date for one ad, keep one row. The values are the same. Keep
every other row, and never trim rows to the report window. Comparisons
read days 1–N, which can fall before the window.

Do not copy the tree's `roas`, `cpm`, `costPerMessagingConversationStarted`,
funnel `ctr` or window `reach`. The template computes every rate from the
raw fields.

## Objective mapping

| Meta signal | `objective` |
|---|---|
| `OUTCOME_ENGAGEMENT`, or any ad set with `optimizationGoal` `CONVERSATIONS` | `"engagement"` |
| `OUTCOME_SALES` with a purchase optimization goal (`OFFSITE_CONVERSIONS`, `VALUE`) | `"sales"` |
| anything else | `"other"` |

A Sales campaign whose ad sets optimize for `CONVERSATIONS` is
`"engagement"`. The ad set's goal decides what Meta optimizes for. A
paused Moshi ad set still shows its goal, so a paused Moshi Sales campaign
is judged as sales. An `OUTCOME_SALES` campaign where no ad set shows an
`optimizationGoal` (a paused merchant campaign, or Moshi's on an older
API) has an unknown goal, so it is `"other"`.

## `moshi`

Moshi's own funnel for the report window. Every field can be null.

| Field | Type | Source |
|---|---|---|
| `firstLaunch` | date | the first Moshi ad's launch date; the template computes age and stage from it in `moshi_only` mode. When no tool returns a launch date, use `window.start` and say so in `notMeasurableYet` |
| `spend` | number | `get_ad_performance` → Moshi-managed spend |
| `chats` | integer | conversations started |
| `chatsFromAds` | integer | conversations that came from an ad, not a profile button |
| `contactsCaptured` | integer | `get_ad_performance` → `contactsCaptured.total` (emails plus phones) |
| `contactsEmail`, `contactsPhone` | integer | `contactsCaptured.email` and `contactsCaptured.phone` |
| `productViews` | integer | conversations that clicked to a product page |
| `carts` | integer | conversations that reached a cart |
| `checkouts` | integer | conversations that reached checkout |
| `provenOrders` | integer | thread-proven orders. A floor. |
| `provenRevenue` | number | revenue of `provenOrders` |
| `delayedOrders` | integer | proven orders placed 1+ days after the chat |
| `closerRecoveries` | integer | orders recovered by Closer |
| `closerRevenue` | number | revenue of `closerRecoveries` |

Never add `provenOrders` to Meta `purchases`. The template shows one
Purchases bar: Meta's count, with the chat-matched orders drawn darker
inside it when they cover the same dates and are no more than Meta's
count. Otherwise the note gives Moshi's count beside it.

## `chatters`

The people who messaged in `moshiWindow` (in `window` when there is no
`moshiWindow`), one row each, for What messaging ads tell you. A message
arrives with a profile, so the report can say who the shoppers are: the
tiles count the rows, and the lists show every buyer and the largest
accounts that did not buy. These are the merchant's own customers, so
their handles and pictures may appear in the report, which goes to the
merchant and Moshi only. Never put an email or a phone number in a row:
a row whose `username` or `name` holds one is hidden (check 4).

| Field | Type | Source |
|---|---|---|
| `total` | integer or null | only when paging stopped before the last page (a call failed): the first call's `page.total`. The report then says the counts cover only the rows you listed. Null when you paged to the end; never smaller than the rows (check 15) |
| `people[]` | array | one row per person, below |

`people[]` row:

| Field | Type | Source |
|---|---|---|
| `username` | string | Instagram: `list_conversations` → `username`, without the @ |
| `name` | string or null | Messenger: `name`. The report shows the first name and the last initial |
| `channel` | `"messenger"`, or left out | `list_conversations` → `source`. Leave it out for Instagram. Skip `sandbox`, `imessage` and `whatsapp` rows |
| `followers` | integer or null | `followerCount`; null for Messenger, which does not share it |
| `verified` | boolean | `isVerifiedUser` |
| `followsYou` | boolean or null | `isUserFollowBusiness`; null when it is missing |
| `orderValue` | number or null | what they spent on orders in those dates: the sum of `data.totalPrice` (or `data.total_price`) over their `purchase_complete` events, from `get_conversation_events` for each row whose `purchaseCount` is above 0. Null when they did not buy |
| `stage` | string or null | how far someone who did not buy got: `get_leads` → `furthestStageName` for their `conversationId`, verbatim (`click_through`, `product_view`, `cart`, `checkout`). Null reads as "messaged" |
| `profilePic` | https URL or null | `profilePic`, Moshi's copy of the profile picture. Null shows their initial |
| `threadUrl` | https URL or null | `list_conversations` → `threadUrl`, as given: their thread in your own Meta inbox (Business Suite for Instagram, the Page inbox on facebook.com for Messenger), which gets a paper-plane button. Null for an Instagram lead who never sent a DM, and when Meta did not return the thread that call; that row gets no button |

`list_conversations` returns at most 100 rows a call. Call it with
`limit: 100` and `sinceDays` reaching back to `moshiWindow.start`
(`window.start` when there is no `moshiWindow`), and no `source`, so
Instagram and Messenger come together. While `page.hasNext` is true, call
it again with the same arguments and `cursor` set to `page.nextCursor`,
until you have every row (`page.total`). Paging is not a retry: page to
the end. If a page fails, keep the rows you have, set `total`, and name
the gap in `notMeasurableYet`.

## `comparisons[]`

You pick the pairs: a launch, or your running campaigns
(`comparison-method.md`). The template draws the bars and writes the
resource note.

| Field | Type | Meaning |
|---|---|---|
| `metric` | `"ctr"`, `"cpc"`, `"costPerConversation"`, `"cpa"` or `"roas"` | the metric to compare |
| `day` | integer ≥ 1 | a launch: compare each side's first `day` days |
| `moshiCampaignId` | string | a `campaigns[].id` with `owner: "moshi"` |
| `merchantAdsetId` | string | the merchant launch ad set, an `adsets[].id`; use it for a launch ad set inside an older campaign |
| `merchantCampaignId` | string | instead of `merchantAdsetId`, when the whole campaign is the launch |
| `running` | `true`, or left out | instead of a launch: your running campaigns over the report window. Takes `metric: "ctr"` and no `day` or merchant id |

A launch pair: both sides must have the same `objective` (an ad set takes
its campaign's), and both need a `daily[]` row with impressions on each
of days 1 to `day`, with no gap. Moshi's day `day` must fall on or before
the window's last day, so a baseline window keeps the new ad set's days
out. `cpa` and `roas` need `day` 8 or more, and Moshi on day 8 or later of
its reset clock on the window's last day. The merchant side must not be
retargeting, and must not hold an ad in a Moshi ad's `creativeOverlap`
(check 11).

A running entry: the Moshi campaign's CTR over the window against every
campaign of yours with its objective that has ad sets with `totals` and
`linkClicks`, each campaign's CTR weighted by its spend. The template
leaves out your ad sets that hold an ad in a Moshi ad's `creativeOverlap`
and leaves nothing out by name. The Moshi campaign needs impressions in
the window.

When no valid entry exists, leave `comparisons` empty and put the reason
in `notMeasurableYet`.

## `changes[]`

Every change since the first Moshi launch that can move results. The
report does not list them: the template reads the significant ones for
the learning-reset clock, and your reply names the changes still before
their readable date (`stage-gates.md`).

Moshi's synced data has no Meta change log. A Meta change shows only when
it restarted learning: for each ad set whose `lastLearningReset` falls
after its own day 1 and on or after the first Moshi launch, add
`kind: "significant_edit"`, `source: "meta"`, the ad set's id, and a
`what` such as "Meta restarted learning after a significant edit". Meta
does not say what the edit was, so never call it a budget, audience or
creative change. Moshi changes come from Moshi tools, for example
`get_recent_brand_doc_change` → `agent_knowledge`.

| Field | Type | Source |
|---|---|---|
| `date` | date | the day of `lastSignificantEditAt`, or the Moshi change date |
| `what` | string, ≤ 80 chars | "Meta restarted learning after a significant edit" |
| `kind` | `"significant_edit"`, `"budget_major"`, `"budget_minor"`, `"new_ad"`, `"targeting"`, `"optimization"`, `"status"`, `"agent_knowledge"` or `"offer"` | your classification |
| `source` | `"meta"` or `"moshi"` | |
| `entityId` | string or null | the campaign, ad set or ad id |

The template computes each change's readable date from `kind` and
`date`. A budget change is `budget_major` when it moves the budget by more
than 20%.

## Other arrays

| Field | Shape | Notes |
|---|---|---|
| `accountIssues[]` | `{ kind, severity: "info"\|"warn", text }` | issues on Moshi's own campaigns from your structure reads, for example a Moshi ad set whose `status` is not `ACTIVE`, or `learning_limited` for one whose `learning` is `"limited"`. They print under the overlap callout at the top of the report, and only when the callout shows; otherwise the reply carries them. The template writes the creative-overlap callout itself, and there is no anomaly scan, so add no overlap or pixel issue of your own. `kind` is `"audience_overlap"`, `"pixel"`, `"budget_cut"`, `"learning_limited"` or `"other"` |
| `flags[]` | `{ source: "moshi"\|"meta", code, text }` | every flag from every tool, as `meta-reads.md` says (`get_ad_account_tree` flags use `"meta"`), plus `meta_read_failed` when a read fails. The report does not print them: your reply names each one that touches a number you cite |
| `notMeasurableYet[]` | string | each item you could not measure, and why. Not printed either: say it in your reply when it touches the question |

0.12.0 dropped `iceBreakers`, `shopperThemes`, `quotes` and `nextSteps`:
the report no longer has those sections. Leave them out.

## Tokens

Tokens resolve only in `verdict` (`title`, `headline` and `body`). Prose
there cites numbers only through tokens. Every other string prints
exactly as typed, so it holds no tokens and no numbers you computed.

| Token | Value |
|---|---|
| `{c:<campaignId>.<metric>}` | one campaign over the window |
| `{s:<adsetId>.<metric>}` | one ad set over the window |
| `{a:<adId>.<metric>}` | one ad over the window |
| `{all:moshi.<metric>}` | all Moshi campaigns over the window; needs at least one Moshi campaign |
| `{all:merchant.<metric>}` | all merchant campaigns over the window |
| `{m:<moshiField>}` | a `moshi` field (`firstLaunch` renders as a date, "Sep 22"), or `costPerChat` (the report's cost per ad chat over the window, on Meta's count: the spend of the Moshi campaigns that start chats ÷ Meta's chats started on them, `conversations`. A campaign starts chats when Meta credits chats on at least half its delivery days in the window, so one that sends shoppers to the site stays out. When no Moshi campaign starts chats, and in `moshi_only` mode, Moshi's count: `moshi.spend ÷ chatsFromAds`, over `moshiWindow`. The report names the count), `age` and `stage` (from `firstLaunch`, ending at the last Moshi delivery when every Moshi campaign stopped: `stage-gates.md`), `nextGate` and `nextGateDate` (the earliest gate among the primary campaign and any campaign shown beside it; a running clock before a stopped one, and no value, check 9, when only stopped clocks are left) |
| `{cmp:<index>.moshi}`, `{cmp:<index>.merchant}` | comparison `index` (0-based): each side's value over the first `day` days, or over the window for a running entry |
| `{cmp:<index>.note}` | comparison `index`: the resource note the template wrote |

Only the tokens in this table resolve. Any other `{…}`, such as
`{cmp:0.day}`, fails the data check and hides the verdict. Write a day
count in words: "over the same first days of life".

Metrics for `c`, `s`, `a` and `all`: `spend`, `impressions`, `linkClicks`,
`ctr` (link clicks ÷ impressions), `cpc`, `cpm`, `conversations`,
`costPerConversation`, `purchases`, `purchaseValue`, `roas`, `cpa`,
`frequency`, `ads` (count). Campaigns and ad sets also take `age`,
`stage`, `nextGate` and `nextGateDate`.

`roas` and `cpa` are Meta's pixel numbers. They resolve on every
campaign, whatever its goal. In the same sentence, name the goal Meta
optimizes for and the attribution window, and judge only a `sales`
campaign on them. In `moshi_only` mode they fail the data check. Write
the numbers you mean, not the arithmetic: `{c:123.cpc}`, never "$412 ÷
160".

What tokens render, so the sentence around them reads right:

- `age` renders "day 5". Write "Moshi is on {m:age}", never "day {m:age}".
- `stage` renders a label such as "Learning" or "Early read". Write "Stage:
  {m:stage}", never "This is {m:stage} of Moshi".
- `nextGate` renders "day 8". `nextGateDate` renders "Oct 9". Both mean
  the nearest gate of any kind, not the first ROAS or CPA read.
- `{m:age}` and `{m:stage}` count from `firstLaunch` and ignore resets.
  For a campaign with a reset, cite its own clock: `{c:<id>.age}`,
  `{c:<id>.stage}`. The data check fails `{m:age}` and `{m:stage}` when a
  Moshi ad set has a reset.
- `{m:nextGate}` and `{m:nextGateDate}` are the earliest next gate among
  the primary campaign and any campaign shown beside it, each on its own
  reset clock.
- `c:`, `s:`, `a:` and `all:` metrics cover the whole report window,
  including days before a reset. Never write "since <date>" next to one.
- `{m:…}` counts (`chats`, `provenOrders`, `contactsCaptured`, ...) cover
  `moshiWindow`. In a baseline window, say which dates they cover ("since
  launch") so they do not read as the window's.
- `purchases`, `purchaseValue`, `roas` and `cpa` are Meta's purchase
  figures. The first one in each text renders with the attribution window
  of the ad sets behind it that have purchases: "Meta credits it with {c:123.purchases} purchases"
  renders "Meta credits it with 28 purchases (7-day click, 1-day view)".
  Never type the window yourself.
- `{m:costPerChat}` is the report's cost per ad chat, on Meta's count of
  chats started unless Meta reports none. `costPerConversation` is the
  same division for one campaign, ad set or ad. Name the count when you
  cite either.
- A token with no value (a null field, or a rate with a zero or null
  divisor) fails the data check and hides its element. Cite only numbers
  that exist. `{m:firstLaunch}` renders a date such as "Sep 22". It fails
  check 9 when `firstLaunch` is null, and check 8 when it is not a valid
  date.

A `c:` or `s:` token on a campaign or ad set with `adsPulled: "top"` fails
the data check. So does an `{all:merchant.…}` token when any merchant
campaign has `adsPulled` other than `"all"` (`"top"` or `"none"`). Cite
merchant campaigns through `cmp:` tokens. When the merchant asks about a
number on such a campaign, state it in the chat reply from T1's campaign
`metrics`, with T1's date range and the attribution window.

In the verdict, the headline cites only the primary campaign among Moshi's
(check 13), and no token in the verdict cites, or with `{all:merchant.…}`
covers, your ad, ad set or campaign that runs Moshi's creative (check 11). The overlap callout and Same ads
show those side by side.

## Data checks

The template shows a "data check" banner and hides the affected part when
a check fails:

0. The DATA block is missing, or the report could not render.
1. ROAS or CPA would show in `moshi_only` mode.
2. A comparison breaks `comparison-method.md`: unknown ids or owners,
   different objectives, a retargeting merchant side, a merchant
   side whose `adsPulled` is not `"all"`, a merchant
   `startTime` that is null or more than 90 days before `asOf`, a `day`
   outside 1–14, a side without a row with impressions on each of days
   1–N, Moshi's day N after the window's last day, or `cpa`/`roas` on a
   non-Sales campaign, with `day` under 8, or before day 8 on Moshi's
   reset clock on the window's last day. A running entry fails on a metric
   other than `ctr`, a Moshi campaign with no impressions in the window,
   or no campaign of yours with its objective and `totals` with
   `linkClicks`.
3. A token points to nothing, uses an unknown metric, or is malformed, or
   an `{all:moshi.…}` token has no Moshi campaign.
4. A `chatters.people[]` row's `username` or `name` holds an email or a
   phone number. The row is hidden.
5. `schemaVersion` is not 1.
6. A `c:` or `s:` token cites a campaign or ad set with `adsPulled: "top"`,
   or an `{all:…}` token covers a campaign with `adsPulled` other than
   `"all"`.
7. `{m:age}` or `{m:stage}` is used while a Moshi ad set has a learning
   reset.
8. A date field (`window.*`, `moshiWindow.*`, `moshi.firstLaunch`,
   `campaigns[].startTime`, `adsets[].startTime`,
   `adsets[].lastLearningReset`, `changes[].date`, `daily[].date`) is not
   a `YYYY-MM-DD` date, or a `{m:…}` age or `firstLaunch` token needs the
   invalid `firstLaunch`.
9. A token has no value: a numeric metric that is null or not finite, a
   null `{m:firstLaunch}`, or a `nextGate` or `nextGateDate` token for a
   Moshi clock that stopped (`stage-gates.md`). Other dates and text never
   fail this check.
10. An ad has two `daily[]` rows for one date. The template drops that
   ad's rows and marks the ad, its ad set and its campaign. It hides every
   metric token on them, every comparison with that campaign on either
   side, the Meta tiles and the funnel's Meta numbers when the campaign is
   Moshi's, and the Same ads card of a copy or an original with the
   duplicate. Age, stage and gate tokens still render.
11. A comparison's merchant side, or a verdict token, is (or, for
   `{all:merchant.…}`, covers) your ad, ad set or campaign named in a Moshi
   ad's `creativeOverlap`. It shares auctions with
   Moshi's ad, so it is no fair test: the report shows it side by side.
12. An ad set whose purchases a Meta purchase figure shows (a purchase
   token, a `cpa` or `roas` comparison, the funnel's Meta purchases) has
   no `attributionSetting` field. Null is fine; a missing field is not.
13. `primaryCampaignId` is missing or is not the Moshi campaign with the
   largest spend in the window (the verdict is hidden), or the headline
   cites another Moshi campaign (the headline is hidden). An ad that failed
   check 10 still counts each of its dates once for this ranking.
14. A link is not an https URL: `dashboardUrl`, a row's `profilePic` or
   `threadUrl`, an ad's `thumbnailUrl` (a picture may also be a
   `data:image` URI). The link is dropped.
15. `chatters.total` is smaller than the number of rows in
   `chatters.people`.
16. `window.before` is set, but it names no Moshi ad set, the ad set is
   past its first 7 days, the window is not the 7 days before its day 1,
   another Moshi ad set's day 1 is later, no Moshi campaign spent in the
   window, or `moshiWindow` is missing or not valid. The header leaves out
   the line that names the ad set.

## Minimal example

```js
const DATA = {
  schemaVersion: 1,
  merchant: { name: "Fernleaf Tonics", currency: "USD", timezone: "America/Los_Angeles" },
  asOf: "2026-10-06T18:40:00Z",
  window: { start: "2026-10-05", end: "2026-10-06", partial: true },
  metaSyncedAt: null,
  mode: "moshi_only",
  primaryCampaignId: null,
  verdict: {
    title: "Chats are flowing in",
    headline: "Your chat ads are starting chats at {m:costPerChat} each.",
    body: "Moshi is on {m:age}, a read on attention. Purchases are too early to call."
  },
  campaigns: [],
  moshi: { firstLaunch: "2026-10-05", spend: 412.3, chats: 14, chatsFromAds: 12, contactsCaptured: 3, contactsEmail: 2,
           contactsPhone: 1, productViews: 4, carts: 1, checkouts: 1, provenOrders: 0, provenRevenue: 0,
           delayedOrders: 0, closerRecoveries: 0, closerRevenue: 0 },
  chatters: { total: null, people: [
    { username: "fern.fan", followers: 12400, verified: true, followsYou: false, orderValue: null, stage: "cart",
      profilePic: "https://example.com/p/fern.fan.jpg", threadUrl: null },
    { name: "Dana Ruiz", channel: "messenger", followers: null, orderValue: 38, stage: null, profilePic: null, threadUrl: null }
  ] },
  dashboardUrl: "https://fernleaf.moshi.ai",
  comparisons: [], changes: [], accountIssues: [], flags: [], notMeasurableYet: ["Purchases: too early on day 2"]
};
```

In full mode the pixel purchase section lists complete Moshi campaigns with purchases in the selected window. Show the reported optimization goals and attribution windows, including unknown values. An engagement campaign has a cost-per-conversation verdict even when it reports pixel purchases.
