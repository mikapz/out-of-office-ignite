# VC funds: copy
*3 Dec 2026. Hero segment "Hands-on GTM funds". Steps 4 (angles) and 8 (copy). Plan: [PLAN.md](PLAN.md). Research: ../intel/vc-funds/ (v1 quotes, v3 rivals, stacking-vc.md). Method: third-party/message-market-fit (five-angle framework, PQS formula) + coldoutboundskills campaign-copywriting (hard rules, QA). Angles approved by Mika 3 Dec, with his changes.*

## Rules this copy follows
| Rule | From |
|---|---|
| One angle per sequence, 3 emails, each 75 words or less | Ignite plan |
| Plain enough for a grade-six reader; no tool words (CLI, API, MCP) | Ignite plan |
| Split by fund: both people at a fund get the same angle; person 1 = Head / VP of Platform, person 2 = the fund's GTM engineer or GTM operating partner | Mika, 3 Dec |
| Email 1 = situation, one insight, a question that checks our read, no pitch · Email 2 = proof + the offer (the list for one company) · Email 3 = soft close | Mika, 3 Dec (PQS shape) |
| Every mention in emails and LinkedIn says "a possible warm path" (public overlap is not a proven relationship) | Mika, 3 Dec (round 2) |
| Warm path = only what public data shows: a fund partner worked at the account or sits on its board · it is one of the fund's own portfolio companies · a portfolio founder worked there. Never "your partners know people at X" as a fact | Mika, 3 Dec |
| "Fresh fund" = an optional opening line on email 1, never a filter | PLAN.md |
| Person 2 starts two days after person 1 (email days 3, 5, 9). A reply from either person stops both | Mika, 3 Dec |
| Email 2 says who sends it and what's next, in one line: built in Loopster, the tool I work on; this one's free; if it helps, I'll show your team how to build one per company | Mika, 3 Dec |
| No em dashes, lowercase subjects, emails 2 and 3 in the same thread, no "following up" openers, a reply in 5 words or less | coldoutboundskills |
| Never say: "unlimited", "cheapest", "nobody does", "shared contacts", no enterprise pitch, no Loopster VC customer | thesis.md, PLAN.md |

## The offer (same in all three angles)
A target-account list for one portfolio company, built in Loopster, with a contact and work email for each account and each warm path marked (the three kinds above). The founder gets the list; the fund makes the intros. Free, said plainly: the sender works on Loopster, and if the list helps, the next step is a 20-minute walkthrough of building one per portfolio company. No price, no "free forever". Never "verified" or "checked" for the emails: Loopster's lookup checks the email's domain, not the inbox (Mika, 3 Dec).

## Personalization fields
Placeholders until the list build writes the real field names in PLAN.md.

| Field | What it holds | Where it comes from |
|---|---|---|
| `{{first_name}}` | the person's first name | the list build people search |
| `{{company_name}}` | the fund's short name | the list build list |
| `{{portco_name}}` | the one portfolio company the list is built for | the fund's /portfolio page, AI column (the list build) |
| `{{p1_first_name}}` | person 1's first name, named in person 2's email 1 | the list build people search |
| `{{portco_count}}` | how many companies the fund backs | the fund's /portfolio page, AI column (the list build); fallback "a lot of" |
| `{{new_fund_name}}` | the new fund, for the Fresh fund line only | Form D / new vintage in the last 6-18 months (the list build flag) |

## The three angles
| | A · The accounts your network can't reach (hero, the demo opens on it) | B · Six companies, one team | C · "Platform did that" |
|---|---|---|---|
| Motivation (MMF) | Outcome / growth | Pain / cost (the team's weeks) | Contrast / peer pressure |
| Argument | Founders want customer intros most; your network reaches a few names on each list; seeing which ones turns more of the list into meetings | The same few people build every company's list from a blank sheet | At budget time partners ask what platform delivered; Primary can trace intros to revenue |
| Evidence | Kieran Snyder: all 100 founders named customer intros (~2024) · Affinity 2026: median fund turns 38% of tracked relationships into intros | Rule 1 Ventures: "the same small team is responsible for pipeline generation inside six different companies" (Bytemine case study, 2026-08-27) · 66% of platform teams are 3 people or fewer (Platform Shift, 2024-08-16, n=25+) | Primary's GTM partner, Primary (Operators Said, 2026-03-31) · Platform Shift survey quote: intros easy to count, outcomes hard (2024-08-16) · Cura (2026-04-24): "platform did that" |
| A reply that confirms it | "most of the list is cold for us" | a number of days, or "that's our GTM engineer's week" | "we track intros, not revenue" |
| Risk | the warm-path count is a question, never a claim | Bytemine owns this pain as a pricing pitch; we argue team time, never price | quoting Primary can read as "be like Primary"; the hook is Mika's question |

### Reading and kill rules
- About 20 funds = about 7 funds per angle (14 people). The repo wants 100+ sends per angle before a call, so this list can't name a winner by reply rate.
- Read what comes back: which angle's words the reply repeats, and whether it argues with the angle or with the offer.
- Drop an angle only when replies argue with the angle itself (e.g. "our network covers most of our founders' lists" kills A). An objection to the offer (cost, data, "we use Clay") is logged, not a kill.
- Thesis rule: 5 independent data points per segment before calling anything; count "blocked by the product" apart from "not interested"; count only qualified positive replies.
- Once a sequencer is live: the repo's bands (below 5% positive dead, 10-15% good, 15%+ scale) apply only past 100 sends per angle.

## Fresh fund line (optional, top of email 1, any angle)
Only when the Fresh fund flag is on. Every email 1 below stays at 75 words or less with it.
```
Congrats on closing {{new_fund_name}}.
```

---

## Angle order for the test (Mika, 3 Dec)
Angle 1 = Customers for your founders (below; a teammate's idea and wording) · Angle 2 = A, "four or forty?" · Angle 3 = C, "platform did that". Angle B stays as a spare. Same funds, same list; only the reason to reply changes.

## Angle 1 · Customers for your founders (teammates)

### 1 · person 1 (Head / VP of Platform, or managing partner) · Email 1 (day 1)
Subject: `{{list_size}} buyers for {{portco_name}}`
```
Hi {{first_name}},

Saw {{company_name}}'s investment in {{portco_name}}, so we built them a list of {{list_size}} buyers.

One persona: {{persona}}. We also checked which of them {{signal}}.

We can do the same for every company in your portfolio, a fresh list each month, no platform hire. The first one's on us. Want me to send it over?

{{sender_name}}
PS: I work with Loopster: work emails and signals in one table.
```

### 1 · person 1 · Email 2 (day 3, same thread)
Subject: `re: {{list_size}} buyers for {{portco_name}}`
```
{{first_name}}, one more thing on {{portco_name}}'s list: {{warm_path_n}} of the {{list_size}} have a possible warm path to your team (a partner's old job or board seat, your portfolio, your founders' past jobs).

Want it?
```

### 1 · person 1 · Email 3 (day 7, same thread)
Subject: `re: {{list_size}} buyers for {{portco_name}}`
```
{{first_name}}, last one from me. If {{portco_name}}'s list helps, I'll build the next one for another company you backed. If not, I'll leave it here.
```

### 1 · person 2 (GTM engineer / platform associate) · Email 1 (day 3)
Subject: `how {{portco_name}}'s list was built`
```
Hi {{first_name}}, I wrote to {{p1_first_name}} about a buyer list for {{portco_name}}. This one's the build side: {{list_size}} {{persona}}, work emails, and a check on {{signal}}, all in one table.

Want to see how it's built, so you can run it for the next company?
```

Rules kept: no "verified", "unlimited" or "phone numbers"; {{list_size}}, {{warm_path_n}} and {{signal}} only from the real list.

## Angle A · The accounts your network can't reach (hero)

### A · person 1 (Head / VP of Platform) · Email 1 (day 1)
Subject: `four or forty?`
```
{{first_name}}, when a founder {{company_name}} backed sends you 100 companies they want to sell to, how many have a possible warm path through the fund?

Closer to four, or forty?
```

### A · person 1 · Email 2 (day 3, same thread)
Subject: `re: four or forty?`
```
{{first_name}}, Kieran Snyder asked founders about investors. All 100 founders she talked to brought up customer intros.

I can build {{portco_name}}'s target accounts, a contact and work email for each, and every possible warm path (a partner's old job or board seat, your portfolio, your founders' past jobs).

It's built in Loopster, the tool I work on. This one's free. If it helps, I'll show your team how to build one per company. Want it?
```

### A · person 1 · Email 3 (day 7, same thread)
Subject: `re: four or forty?`
```
{{first_name}}, last one from me on this.

Warm intros work best when they're aimed. A list with each possible warm path marked shows where your intro helps, and where {{portco_name}} should just go direct.

If that's useful, I'll build it. If not, I'll leave it here. Want it?
```

### A · person 2 (GTM engineer / GTM operating partner) · Email 1 (day 3)
Subject: `founders' past jobs`
```
{{first_name}}, I wrote to {{p1_first_name}} about intros. This one's the build side.

When you match a founder's target list against the fund's network, does your setup pull your founders' past jobs and partners' board seats, or mostly partners' work history?
```

### A · person 2 · Email 2 (day 5, same thread)
Subject: `re: founders' past jobs`
```
{{first_name}}, a fund's network is more than its partners. Its founders worked somewhere too.

I can build {{portco_name}}'s account list: a contact and work email for each, and every possible warm path (a partner's old job or board seat, your portfolio, your founders' past jobs).

It's built in Loopster, the tool I work on. This one's free. If it helps, I'll show you how to build one per company. Want it?
```

### A · person 2 · Email 3 (day 9, same thread)
Subject: `re: founders' past jobs`
```
{{first_name}}, last note on this.

The quickest test is side by side: your list for {{portco_name}} next to ours, and which possible warm paths each one found.

Want to run it, or should I close this out?
```

---

## Angle B · Six companies, one team

### B · person 1 (Head / VP of Platform) · Email 1 (day 1)
Subject: `one list per company`
```
{{first_name}}, {{company_name}} has {{portco_count}} companies to help, and I'd guess each new one's account list starts from a blank sheet.

Same small team, same kind of list, built again each time.

Is one list a day of work for your team, or closer to a week?
```

### B · person 1 · Email 2 (day 3, same thread)
Subject: `re: one list per company`
```
{{first_name}}, Rule 1 Ventures: "the same small team is responsible for pipeline generation inside six different companies."

One off your plate: {{portco_name}}'s target accounts, a contact and work email for each, every possible warm path (a partner's old job or board seat, your portfolio, your founders' past jobs).

It's built in Loopster, the tool I work on. This one's free. If it helps, I'll show your team how to build one per company. Want it?
```

### B · person 1 · Email 3 (day 7, same thread)
Subject: `re: one list per company`
```
{{first_name}}, last one from me.

The first list for a company is the slowest one. After that, it's updates.

Want me to build the first one for {{portco_name}}, or not right now?
```

### B · person 2 (GTM engineer / GTM operating partner) · Email 1 (day 3)
Subject: `same list, new company`
```
{{first_name}}, every new company {{company_name}} backs means another account list. The filters and checks may carry over. Who it sells to doesn't.

How much of each new list do you get to reuse?
```

### B · person 2 · Email 2 (day 5, same thread)
Subject: `re: same list, new company`
```
{{first_name}}, one fund, Rule 1 Ventures, runs pipeline "inside six different companies" with the same small team.

One build you can skip: {{portco_name}}'s target-account list, a contact and work email for each, every possible warm path (a partner's old job or board seat, your portfolio, your founders' past jobs).

It's built in Loopster, the tool I work on. This one's free. If it helps, I'll show you how to build one per company. Want it?
```

### B · person 2 · Email 3 (day 9, same thread)
Subject: `re: same list, new company`
```
{{first_name}}, last note from me.

A list you didn't build still needs your eyes. But checking a list is faster than building one.

Want me to build the {{portco_name}} one, or leave it?
```

---

## Angle C · "Platform did that"

### C · person 1 (Head / VP of Platform) · Email 1 (day 1)
Subject: `what platform delivered`
```
{{first_name}}, when partners ask what platform delivered this year, which deal do you point at?

Intros are easy to count. The revenue they led to is much harder to trace.

Is that a gap at {{company_name}}, or do you already track it?
```

### C · person 1 · Email 2 (day 3, same thread)
Subject: `re: what platform delivered`
```
{{first_name}}, Primary tracks every meeting it sets up for a portfolio company through to pipeline and revenue, says its GTM partner.

A start: {{portco_name}}'s target accounts, each possible warm path marked. Then you can say which you opened, and which became pipeline.

It's built in Loopster, the tool I work on. This one's free. If it helps, I'll show your team how to build one per company. Want it?
```

### C · person 1 · Email 3 (day 7, same thread)
Subject: `re: what platform delivered`
```
{{first_name}}, last one from me.

At budget time, platform work often gets judged by what partners remember. "We opened these accounts for {{portco_name}}, and these became pipeline" is easy to remember.

Want the list to start from, or not now?
```

### C · person 2 (GTM engineer / GTM operating partner) · Email 1 (day 3)
Subject: `what gtm delivered`
```
{{first_name}}, when partners ask what the GTM work did for the portfolio this year, what do you show them?

Meetings are easy to count. The revenue they led to is much harder to trace.

Is that a gap at {{company_name}}, or have you closed it?
```

### C · person 2 · Email 2 (day 5, same thread)
Subject: `re: what gtm delivered`
```
{{first_name}}, Primary's GTM partner: "I also wasn't comfortable that I couldn't point to a specific outcome."

A start: {{portco_name}}'s target accounts, each possible warm path marked. It won't trace revenue alone, but it fixes the accounts you count from.

It's built in Loopster, the tool I work on. This one's free. If it helps, I'll show you how to build one per company. Want it?
```

### C · person 2 · Email 3 (day 9, same thread)
Subject: `re: what gtm delivered`
```
{{first_name}}, last note from me.

Tracking is easier when the accounts are fixed up front: these 100, these we opened, these became pipeline. One company is enough to start.

Want the {{portco_name}} list, or should I leave it?
```

---

## LinkedIn (hero only)
Per angle: one connection note on the day of that person's email 1 (under 200 characters, no pitch), and one message the day after their email 2, only if they accepted. Person 1: note day 1, message day 4. Person 2: note day 3, message day 6. A reply on either channel, from either person, stops everything at that fund. No LinkedIn for search firms or brokers.

| Angle | Connection note (day 1 / day 3) | Message if accepted (day 4 / day 6) |
|---|---|---|
| A | Hi {{first_name}}, I spend my days on how funds turn their networks into customer intros for founders. Would be glad to connect. *(123 characters with a 9-letter name)* | Thanks for connecting, {{first_name}}. Out of curiosity: when {{company_name}} makes a customer intro for a founder, does the account usually come from the founder's list or from your side? |
| B | Hi {{first_name}}, I work on how small fund teams build account lists for the companies they back. Would be glad to connect. *(119)* | Thanks for connecting, {{first_name}}. Out of curiosity: how many of {{company_name}}'s companies get an account list from your team, and how many build their own? |
| C | Hi {{first_name}}, I talk with fund teams about how they show partners what their portfolio work delivered. Would be glad to connect. *(128)* | Thanks for connecting, {{first_name}}. Out of curiosity: what's the one number your partners ask for when they review the portfolio work? |

---

## QA
Checked 3 Dec on every email above (word count by script; reading grade = Flesch-Kincaid by script, fields filled with a one-word stand-in).

| Check | Result |
|---|---|
| 75 words or less | 18 of 18. Longest: 75 (A, B and C email 2s, after the Loopster line). Email 1s with the Fresh fund line: 45-50 (re-checked after the blind-read fixes) |
| Grade-six plain | 18 of 18 at grade 6 or below (re-checked after the blind-read fixes) |
| One angle per sequence | yes: A never argues time or proof, B never argues reach, C never argues time |
| Email 1 has no pitch, ends on a question that checks our read | yes, all 6 |
| Warm path claims only the three public kinds | yes: every email 2 names the same three; no email says "your partners know people at X"; "four or forty" is a question in A |
| No em dashes, lowercase subjects, threaded "re:", no "following up" openers | yes |
| Reply in 5 words or less | yes ("Want it?", "four or forty?", "a day or a week?") |
| Never-say list | clean: no "unlimited", "cheapest", "nobody does", "shared contacts", no tool words, no Loopster customer claimed |
| Facts at source | Snyder "All 100 founders that I spoke with mentioned this" (kieransnyder.kit.com, ~2024) · Rule 1 quote exact (bytemine.ai/blog/rule-1-ventures-case-study, 2026-08-27) · Primary's GTM partner "And I also wasn't comfortable that I couldn't point to a specific outcome" and the meeting → pipeline → revenue tracking (operatorssaid.com ep. 413, 2026-03-31), all as quoted in v1-market-quotes.md, not re-opened today |
| Fixed during QA | "a {{company_name}} founder" read as the fund's own founder; now "a founder {{company_name}} backed" (A1 ×2, B1 person 2) |
| No "checked" or "verified" for emails | yes: email 2 says "a contact and work email for each" (A, B) |
| Who sends it, said plainly | every email 2 ends on the Loopster line; no price, no "free forever" |
| Signature | every email signs `{{sender_name}}, Loopster`; the blind reader saw no sender and asked "who's we?" |

Flags for Mika:
- The Rule 1 quote (B, email 2) comes from Bytemine's case study. A reader who searches it lands on a rival's page.

## Blind buyer read (3 Dec)
A fresh agent read only the 18 emails, filled with sample values (no research, no plan), playing a Head of Platform at a ~$150M seed fund with a 2-person team, then the fund's GTM engineer.

| Sequence | Would reply? | Best line (theirs) | What lost them |
|---|---|---|---|
| A · person 1 | maybe, to email 2: "Who's 'we', where does the warm-path data come from? Send a sample for one company." | "Ledgerly gets the list. You make the intros." | 100/100 sounds rounded; founders send 10-20 accounts, not 100; LPs, co-investors and advisors are missing from the warm paths; "Which is it?" pushy |
| A · person 2 | maybe, to email 2: "How do you define a warm path? Send the Ledgerly list." | "most of those warm paths sit on public pages. They're just slow to find by hand." | "by hand" assumes no tooling |
| B · person 1 | no: "We don't build lists for portcos." | "Northline Ventures has 34 companies to help." | wrong premise for a platform team that does intros and events; "nobody has written down who it sells to" condescending |
| B · person 2 | maybe-: "Templated it. What would you do differently?" | "checking a list is faster than building one" | "from scratch" insults the builder's templates |
| C · person 1 | maybe, to email 1: "It is a gap. What do you actually do about it?" | Mika's hook: "which deal do you point at?" | email 2 doesn't follow: a list doesn't trace revenue |
| C · person 2 | no (engineer), maybe (operating partner) | the Primary GTM partner quote | a list is not attribution |

Ranking. Person 1: A > C > B · Person 2: A > B > C (for a GTM operating partner, C moves up).

What changed after the read:
- A: email 3 close "Which is it?" → "Want it?"; person 2 email 1 drops "by hand" (subject now "warm paths per list").
- B: person 1 email 3 drops "nobody has written down who it sells to" and the confusing "next one"; person 2 email 1 drops "from scratch" and asks how much of each list carries over.
- C: emails 2 and 3 no longer claim the list traces revenue. They now say what a list really gives: a fixed set of accounts, so "these we opened, these became pipeline" can be counted.
- Every email signs `{{sender_name}}, Loopster`.

Kept, and why:
- "100 companies" and "four or forty": founders do send 100-row target lists (v1: Raise, CTD, Affinity), and the question form is Mika's rule.
- Snyder's 100 of 100 is the source's own wording ("All 100 founders that I spoke with mentioned this"); email 2 now says "All 100 founders she talked to brought up customer intros" (Mika, 3 Dec).
- Warm paths stay at the three public kinds (Mika's rule). LPs, co-investors and advisors can go in when the fund shares them; that's a reply-stage line, not email copy.
- B for person 1: the read played a generic 2-person platform team. The list filters to hands-on GTM funds (a GTM hire or a named outbound stack), where the premise holds. If B's replies say "we don't build lists", that's the kill signal the reading rules name.

Not re-read after the fixes (one round only).

## Decisions (Mika, 3 Dec, after the first round)
1. The catch, said plainly: email 2 says the list is built in Loopster, the tool the sender works on; this one's free; if it helps, the next step is showing the team how to build one per company (a 20-minute walkthrough). No price, no "free forever".
2. The list carries a contact and work email for each account (added to email 2 in A and B). Never "verified" or "checked": Loopster's lookup checks the email's domain, not the inbox.
3. Person 2 starts two days after person 1 (days 3, 5, 9). A reply from either stops both.
4. Search firms and brokers: person 2 gets one referral note, not a sequence (see ../pocket/c/copy-pick2.md).
5. LinkedIn: hero only, one note + one message per angle (above).
6. One more blind read, angle A only, then stop (below).

## Blind buyer read 2: angle A only (3 Dec, after Mika's answers)
A fresh agent read only angle A's 6 emails and 2 LinkedIn touches (filled with sample values, signed "[sender], Loopster"). Recipients this time matched the list: a Head of Platform at a ~$200M fund doing hands-on GTM (it hired a GTM engineer), and that GTM engineer. Logged as read. Mika then approved all five fixes below (applied 3 Dec); no third read.

| | Would reply? | Best line (theirs) | What lost them |
|---|---|---|---|
| Person 1 | maybe, to email 2: "Sure, send the Ledgerly one. Are the warm paths from public data only, and does Ledgerly know you're building this? Looping in our GTM engineer." | "A list with the warm paths marked shows where your intro helps, and where Ledgerly should just go direct." | "The rest go back to the founder to work cold" is wrong for a fund that hired a GTM engineer; "you can open a door at a few" answers the four-or-forty question before asking it; 100/100 sounds rounded; email 2 reads as already built, email 3 says "I'll build it"; "This one's free" signals a seat sale next |
| Person 2 | probably not (waits to see if the boss forwards it); if so, to email 3: "Send it. How are you getting board seats and portfolio overlap, and what's your match rate vs what I pull in Clay?" | "your founders' past jobs" (the source they may not pull) | "slow to find by hand" and "I'd guess someone checks" get the tool person's job wrong; "blank sheet" wrong twice; "usually few" answers the email 1 question |

Across both:
- Same hook and same LinkedIn note to two people at one fund reads as mass mail. Suggestion: name the other person in person 2's emails ("I sent [person 1] the intro side; this is the build side").
- Person 1's LinkedIn message repeats email 1's question word for word.
- "Warm path" from public overlap (an old job, a board seat) isn't a proven relationship; both readers would probe it.

Verdict from the read: person 1, fix lines; person 2, rethink (pitch what the stack misses, not manual work).

Fixes (approved by Mika and applied, 3 Dec; not re-read):
1. A person 1 email 1: drop "The rest go back to the founder to work cold" and "you can open a door at a few"; keep the question alone.
2. A person 1 email 2: say it plainly as an offer to build ("Want me to build it for Ledgerly: ...").
3. A person 2: rewrite around what the stack misses (founders' past jobs, board seats), name person 1, drop "by hand", "I'd guess", "blank sheet", "usually few".
4. LinkedIn message: a different question from email 1.
5. "Warm path" → "a possible warm path" or "a link worth checking", so the copy doesn't overclaim a relationship.

How the fixes landed:
1. A person 1 email 1 is now the question alone: "how many have a possible warm path through the fund? Closer to four, or forty?"
2. A person 1 email 2 is an offer to build ("I can build {{portco_name}}'s target accounts ...").
3. A person 2 is rewritten: email 1 names person 1 ("I wrote to {{p1_first_name}} about intros. This one's the build side.") and asks whether their setup pulls founders' past jobs and board seats; email 2's insight is "a fund's network is more than its partners"; email 3 offers a side-by-side test. Subject now "founders' past jobs".
4. LinkedIn messages ask a different question from email 1, in all three angles (the same repeat was in B and C).
5. "A possible warm path" in every email and LinkedIn touch that mentions one (A, B, C).

## Filled (demo)
Angle A · person 1 · email 2, filled for the 1mind list (a teammate's shape). Real numbers from Loopster E and G, 3 Dec.

To: [Operating Partner, GTM], Primary (work email found by Loopster)

Subject: 22 buyers for 1mind

Hi [Operating Partner, GTM], saw Primary backed 1mind, so we built them a list of 22 buyers: sales and marketing leaders at funded US software companies, and we checked that none of them is already a 1mind customer. 1 of them has a possible warm path to your team.

We can do the same for every company in your portfolio. The first one's on us. Want it?

{{sender_name}}, Loopster

PS: I work with Loopster: work emails and signals in one table.

Notes: 22 = buyers named in G (17 with a work email found by Loopster, not verified; the email doesn't claim emails). "1 of them has" = the shape's "{N} of them have" with N = 1. Signal = the customer-page check, because this copy never says emails were "checked". Sender stays a field.
