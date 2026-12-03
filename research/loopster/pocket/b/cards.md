# Loopster market pocket cards (2026-12-03)

These cards are market hypotheses, not verified target lists. Rival assessments distinguish 12 comparison vendors from other vendors in the market. The two proposed contact roles are unverified; no individual contacts are listed.

## Other hypotheses

Project-based RevOps; calling teams; agencies outside Clay's directory; cleared staffing × federal awards; brokers with small-group books; staffing companies on ZoomInfo seats; EU teams on ZoomInfo; trucking data scrapers affected by the 14 May switch; veteran-owned, HUBZone or women-owned subcontractors; subcontractors before the 31 Mar ISR close; RIAs paying for leads; new NY businesses; new NYC restaurants; Texas SMBs after SB 140. Enterprise RevOps, SaaS embedders and paid-media ad sync were ruled out without further testing.

### Agencies that left Clay for Claude Code plus a few APIs
- Sentence: Agencies that replaced Clay with Claude Code plus APIs → each runs a pipeline only its builders can operate, and now needs others to run it. This is a hypothesis from a 6-buyer sample, not a recommendation.
- Lead reason: no strong dated event. One buyer said the system should be usable by someone other than the two builders (2026-09-10); another said "a second person needs to run enrichment without touching Claude Code" (foundersgtm.com, 2026-09-22). The pattern appeared among 6/6 buyers vs 2/8 lookalikes.
- Other reasons: Clay Actions meter since 2026-03-11 and legacy step-down on 2026-12-31 ("step down to their free-plan version"; MCP/CLI/API unaffected) rated strong in one assessment and weak in another. Market reports of 40K actions in one campaign and a 681% price increase rated strong. Also "it quietly breaks for a week" (r/gtmengineering 1vbj9ta, 2026-07-31), "visibility problem" (G2), the need for agent-first tools that people can use (2026-07-21), and weak Gmail/Outlook rules (2025).
- Sources: census = Outbound Agency Index "Custom" stack rows (64; alternative count: 63 of 104 not on Clay) and GitHub organizations calling BlitzAPI (158 files, company level only); trigger = LinkedIn/Reddit posts about replacing Clay with Claude Code (2026-09-10; 2026-05-07; r/gtmengineering); contact = unknown.
- Geography: unknown.
- Their customers: B2B clients of outbound/GTM agencies (sectors unknown).
- Proposed roles: agency founder or owner (buyer); head of delivery, lead Clay builder or GTM engineer.
- Rivals: none of the 12 comparison vendors leads with "your second operator." Partly taken: Databar ("the agent can build and run a table") and Cargo ("observability"). Freckle, Deepline, MoltSets and Cargo address the coding-agent builder in their headlines, not the agency's second operator. Databar, Floqer, Freckle, Deepline and FullEnrich publish Clay-pricing pages.
- Proof: SalesCaptain (design partner), Understory, Workflows.io, Scalantec and Prospeqt. Prospeqt: "build speed is up at least 2x". Six buyers: a signal, not proof.
- What the source proves: posts and the index prove an agency says it left Clay or lists a non-Clay stack, not that its pipeline is unreadable to others or what it pays.
- Alternative hypothesis: agencies that swapped Clay for Claude Code plus 4-5 API subscriptions and have client work needing a visible record run calls that break silently because nothing ties the providers together.

### Agencies building their own data cache
- Sentence: Agencies that built their own enrichment cache (Supabase or Postgres) → each already re-buys the same contacts across clients because no vendor kept results between their tables. This is a hypothesis from a 6-buyer sample, not a recommendation.
- Lead reason: no dated event. Prospeqt (2026-03-10) and Workflows.io (2026-08-06) account for 2/6 buyers vs 0/8 lookalikes; the pattern also appears on the GTM Layer blog (2026-05-05).
- Other reasons: paying for enrichment once rather than five times across tools (thin evidence); 10 Clay Growth workspaces $4,950/mo vs $1,299 plan, strong in one assessment; Clay Actions meter 2026-03-11 / step-down 2026-12-31, weak.
- Sources: census = posts about using Supabase or Postgres as a Clay enrichment cache. Agencies listing 10+ clients on their sites are a possible proxy, not countable from public data and not counted. Trigger and contact = unknown.
- Geography: unknown.
- Their customers: B2B clients of outbound/GTM agencies whose ideal customer profiles overlap (sectors unknown).
- Proposed roles: agency founder or owner; head of delivery or GTM engineer.
- Rivals: partly taken. Clay "Reusing saved enrichment data" (beta, workspace-only, still one action per reuse); FullEnrich dedup within 3 months (help article 2025-09-10); Deepline ships a Postgres database per organization; Databar Scale ($495) has a "Workspace cache."
- Proof: Prospeqt, Workflows.io. Six buyers: a signal, not proof.
- What the source proves: the posts prove an agency built a cache, not that it re-buys across clients. No evidence supports "only Loopster pools data" or "nothing you look up is shared"; see Terms 5.6 on pooling.
- Alternative hypothesis: agencies enriching overlapping customer profiles for several clients with separate workspaces and per-lookup billing pay repeatedly for the same records because workspaces don't share results.

### HeyReach partner agencies
- Sentence: Certified HeyReach Expert agencies running client LinkedIn campaigns → each must supply a LinkedIn URL, first and last name per lead because HeyReach makes those fields mandatory.
- Lead reason: no dated event. 5 of 6 won buyers were HeyReach partners vs 0 of 8 lookalikes (strong, 6 vs 8 sample).
- Other reasons: HeyReach owners get 50% off for 6 months (Loopster's own promo, no end date found, weak); CSV export friction, weak; for Clay users, Clay's changes, weak.
- Sources: census = heyreach.io/ecosystem/experts and heyreach.io/experts; about 6 agencies visible, premium tier capped at 50 (alternative figure ~50); name → domain, not counted. Trigger = none; contact = unknown.
- Geography: unknown.
- Their customers: clients running LinkedIn outreach through the agency (sectors unknown).
- Proposed roles: agency owner; HeyReach campaign operator.
- Rivals: assessments disagree. One found the HeyReach channel distinct to Loopster, but the integration not unique; the other found the integration taken. Both name Clay ("Add lead to campaign with HeyReach", since 2024-07-01), Databar, Deepline (Apollo-to-HeyReach workflow, 48 tools) and Floqer (add-to-campaign action); one also names Cargo.
- Proof: SalesCaptain, Understory, Workflows.io, Scalantec and AMPLIS. Six buyers: a signal, not proof.
- What the source proves: the experts page proves certification, not current client volume or the data tool used. Under 50 names: an account list, not a segment.
- Alternative hypothesis: HeyReach-certified agencies that run LinkedIn-first campaigns and build data in a separate table tool move lists between two products because enrichment and LinkedIn sending live in different tools.

### HeyReach experts not in Clay's directory
- Sentence: HeyReach-certified agencies with no Clay partner badge, LinkedIn-only campaigns and leads keyed by LinkedIn URL → each needs contacts found from a profile URL because their outreach starts there.
- Lead reason: no dated event; the reason is the LinkedIn URL the campaign already holds as the lookup key.
- Other reasons: 5 of 6 won buyers were HeyReach partners (strong); Signl integration page summary: "Add people to HeyReach campaigns by their LinkedIn profile, no email needed" (not confirmed on the page); 50% off promo, weak.
- Sources: census = heyreach.io/experts compared by domain with clay.com/experts (201); not counted. Trigger = none; contact = unknown.
- Geography: unknown.
- Their customers: clients running LinkedIn outreach through the agency (sectors unknown).
- Proposed roles: agency owner; HeyReach campaign operator.
- Rivals: partly taken. Clay, Databar, Deepline and Floqer push to HeyReach; none of their HeyReach page summaries led with lookups keyed by LinkedIn URL as of 2026-12-03. Weak distinction.
- Proof: the broader HeyReach group's 6-buyer sample. Understory and Scalantec are in Clay's directory, so they fall outside this group. It is unknown which others are outside it.
- What the source proves: an experts listing proves certification, not send volume or the data tool used.

### Retained executive search × public-company executive departures on SEC 8-K
- Sentence: Retained executive-search boutiques with no warm contact → each must reach the board or CEO first after a public company's C-suite departure, because the Item 5.02 filing is public in days.
- Lead reason: SEC 8-K Item 5.02, due within four business days of the event: 1,244 documents in 30 days (CIK, file date); phrase query 840 on 2026-12-03; alternative count 1,233 (different queries). Strong as a trigger on the client; rolling, no single date.
- Other reasons: "23% bounce" on static databases generally (r/RecruitmentAgencies, 2026-08-24; strong in one assessment); "takes away time on the phones" (r/recruiting); LinkedIn Sales Nav/Recruiter 45-day auto-renewal, weak; Proxycurl shut on 2025-07-04, weak.
- Sources: census = AESC ~200 firms and Clutch executive search 843 (stale, Mar 2025); licence rosters: NYC DCWP 249, IL 459 plus 676 branches, NY DOL 75 (name and address, no domain). Trigger = SEC EFTS full-text 8-K Item 5.02 (CIK, file date); contact = unknown.
- Geography: licence rosters cover NYC, Illinois and New York; trigger companies are US public companies (SEC filers).
- Their customers: public companies that just lost a C-suite executive.
- Proposed roles: firm owner or managing partner; BD manager or head of client development.
- Rivals: none of the 12 comparison vendors leads with this; overlapping LinkedIn job-change feeds are not native 8-K feeds, and 0/13 lead with recruiting. Segment contested: Clay names recruiters (internal sourcing); ZoomInfo Talent Autopilot covers candidates; Databar docs (2026-11-25) and its OnHires case (2024-11-25) name recruiting agencies; a Clay directory partner sells recruiting automation.
- Proof: none (no recruiting customer).
- What the source proves: an 8-K proves a departure at a public company, not that it will use a search firm; a licence proves the firm may place workers, not that it does client BD.
- Alternative hypothesis: licensed NYC, Illinois or New York staffing and search firms doing client BD can see client leadership changes in 8-K Item 5.02 filings, due within four business days.

### Life-science and clinical staffing × new Phase 2/3 trials
- Sentence: Executive-search firms serving life sciences → each has sponsors that just registered a Phase 2 or 3 trial, a dated start that precedes hiring. "Precedes hiring" is an inference.
- Lead reason: ClinicalTrials.gov lists 250 new industry-sponsored Phase 2/3 trials per 30 days. Strong as a trigger on the client; rolling, no single date.
- Other reasons: "23% bounce" on static databases generally (r/RecruitmentAgencies, 2026-08-24; strong in one assessment); 8-K Item 5.02 and USASpending awards at or above $900K as other client triggers; LinkedIn Sales Nav barred for recruiting, 45-day renewal, weak; Proxycurl shut on 2025-07-04, weak.
- Sources: census = AESC/ASA directories (ASA ~1,800; AESC ~200) and NYC DCWP 249 active (no domain), IL 459 firms plus 676 branches, NY DOL 75 (name and address, domain not supplied); firms in this niche not counted. Trigger = ClinicalTrials.gov API v2 (sponsor name, post date; unverified by one assessment); contact = unknown.
- Geography: licence rosters cover NYC, Illinois and New York; no geographic limit specified for trigger sponsors.
- Their customers: sponsors of Phase 2/3 trials (pharma and biotech) hiring clinical staff such as CRAs.
- Proposed roles: firm owner or managing partner; BD manager or head of client development.
- Rivals: none of the 12 comparison vendors. Segment contested: Databar docs (2026-11-25) list recruiting and HR sourcers; its OnHires case (2024-11-25) is a recruiting agency; a Clay directory partner sells recruiting automation; ZoomInfo Talent Autopilot covers candidates.
- Proof: none (AMPLIS mentions recruiter phones only).
- What the source proves: a trial registration proves a sponsor's dated start, not a search mandate or an agency's need.
- Alternative hypothesis: clinical staffing firms need a sponsor's clinical-ops lead early to fill CRA roles at a new Phase II/III trial, because ClinicalTrials.gov posts starts daily.

### Independent benefits brokers on Form 5500
- Sentence: Independent brokers named on 10–150 large-plan Form 5500 Schedule A filings → each has a datable renewal window to prospect, because Schedule A records every policy's end date.
- Lead reason: `INS_POLICY_TO_DATE` per policy; June 30 cluster → 2027-07-01 renewals → outreach Feb–May 2027. The field is verified. Outreach opens ~2027-02-01 (60 days); renewal in 210 days. One assessment rates it strong; the other rates it weak because the date belongs to the broker's prospect.
- Other reasons: second state licence file, TX TDI, strong for findability; Zywave/miEdge 90-day notice, weak; r/sales broker thread (date unknown), "It's all a timing game," weak; ERISA filing duty falls on sponsors, weak.
- Sources: census = DOL Form 5500 Schedule A (sponsor EIN; broker name, city and state); reported counts: 413 independent, 12,759 health brokers on 2024 Schedule A, 1,200, 400–2,500, and Atlas 22,232 total / 8,062 small-plan (refreshed 2026-11-20). TX TDI lists 9,546 health agencies (NPN); NABIP directory is off limits under its terms. Trigger = Schedule A policy end date; contact = unknown.
- Geography: United States (DOL national file); TX TDI covers Texas.
- Their customers: employer plan sponsors (HR/finance contacts at employers with large health plans, 100+ participants).
- Proposed roles: broker owner or principal; producer or benefits practice lead (new business).
- Rivals: none of the 12 comparison vendors; Deepline names P&C, not benefits. Outside that group, BenefitFlow (benefitflow.com, verified 2026-12-03; has MCP) markets "a benefits renewal coming due ... a late Form 5500 filing" to brokers. Zywave/miEdge package 5500 data; tryclean.ai and meetleo.com appeared in excerpts only.
- Proof: none.
- What the source proves: the filing proves the broker is named on a plan with a policy end date and a commission paid; not that it lacks contacts or wants a tool. Large plans only.
- Alternative hypothesis: independent benefits brokers who build small-group books by cold calling must reach the plan signer before renewal, because plans only move at renewal.

### Newly licensed health agencies
- Sentence: Health agencies licensed in the last 90 days, with no book of business yet and cold calling daily → each needs decision-maker phones because its only pipeline is outbound.
- Lead reason: TX TDI licence file, `issue date` in the last 90 days: 246 agencies (other states not counted).
- Other reasons: an r/sales broker thread (date unknown), "taken me about 6 months of cold calling every single day to finally land a client," is weak evidence; Form 5500 renewal timing rated weak in one assessment.
- Sources: census = TX TDI licence file (NPN, issue/expiry dates; 9,546 health agencies); trigger = licence issue date in last 90 days; contact = unknown.
- Geography: Texas (other states not counted).
- Their customers: small employer groups (decision-makers at employers; sizes unknown).
- Proposed roles: broker owner or principal; producer or new-business lead.
- Rivals: none of the 12 comparison vendors. BenefitFlow's homepage pitches established brokers, carriers and vendors (example feed: self-funded groups of 200–1,500 employees), not new agents.
- Proof: none.
- What the source proves: a licence file proves a licence and its issue date. "No book yet" is inferred from one r/sales post, not from the file.

### Teams whose code calls Explorium AgentSource
- Sentence: Teams whose public code or MCP configs call Explorium AgentSource → each references an endpoint Explorium shut on 2 Dec, with all account data deleted by 31 Dec.
- Lead reason: Explorium shutdown 2026-12-02, data deleted by 2026-12-31; "more than 350,000 registered users" (vibeprospecting.ai notice, verified 2026-12-03; strong). Window: 28 days.
- Other reasons: none of the 12 comparison vendors has a migration page (strong in one assessment and weak in a subsequent assessment in which the claim changed); credits refunded within 30 days, weak; 91 usage repos (77 individual / 14 organization), weak.
- Sources: census = GitHub public repositories (organization-to-domain, company level only), MCP Registry and review sites. Reported counts: 80 repos for `explorium` in two counts; 131 combined; 456 code hits, 91 usage repos, 14 organizational; and ~50–100 named reviewers on G2/Capterra. The 350,000 is a ceiling, not a list. Trigger = the shutdown notice; contact = unknown (GitHub's acceptable use policy bars emailing people from information on the site).
- Geography: unknown.
- Their customers: unknown (builders of agents and pipelines on a B2B data source).
- Proposed roles: builder or GTM engineer at the organization that owns the repo; founder, head of growth or RevOps at that organization.
- Rivals: untaken among the 12 comparison vendors (no migration page). Outside that group, at least 11 vendors publish migration pages: CompanyEnrich, EnrichLayer, outbound.dev, Coresignal, Personyze, Ocean.io, Revexa, PredictLeads, Won.dev, akta.pro and Refolk. Lusha has a Vibe alternatives page. Third-party guides name Apollo, Clay, ZoomInfo and Lusha as swaps; none names Loopster.
- Proof: none (no Loopster customer from Explorium).
- What the source proves: a repo proves code once referenced Explorium, not that it still runs or that the owner pays for data. Vibe users paid $29.90 packages vs Loopster's $179 floor.
- Alternative hypotheses: teams whose code or agents called AgentSource and have no replacement wired have a dead data step after Explorium shut AgentSource and Vibe on 2 Dec and deleted data by 31 Dec. More narrowly, companies with organization-owned repos calling AgentSource, a production agent or pipeline and no replacement have a failing job because the API stopped on 2 Dec.

### Small businesses that reviewed Vibe Prospecting
- Sentence: Small businesses that reviewed Vibe Prospecting in 2026, have an in-chat prospecting habit and a budget near $30 → each lost its prospecting tool because Vibe shut on 2 Dec. Poor price fit.
- Lead reason: Vibe Prospecting discontinued 2026-12-02, data deleted by 2026-12-31 (strong), 28 days.
- Other reasons: Vibe users paid from $29.90 or used a free tier (Revexa) vs Loopster's $179 floor. Lusha publishes a Vibe alternatives page.
- Sources: census = G2 (28 reviews, 57% small business) and Capterra (21); trigger = shutdown; contact = unknown.
- Geography: unknown.
- Their customers: unknown.
- Proposed roles: small-business owner who reviewed the product; second role unknown.
- Rivals: untaken among the 12 comparison vendors; crowded outside that group, with at least 11 migration pages (CompanyEnrich, EnrichLayer, outbound.dev, Coresignal, Lusha and others).
- Proof: none.
- What the source proves: a public review proves the reviewer used Vibe, not that they still need a tool or can pay $179.

### Searchers in their first 6 months
- Sentence: Traditional search funds that filed Form D in the last six months → each is inside the first-LOI window where the study puts closes at 74%.
- Lead reason: LOI in the first 6 months → 74% close vs 48% overall (Stanford GSB 2026 study, 2026-06-30; figures cited by Axia Growth 2026-11-11, a secondary source; unverified against the study). The window is 182 days from each fund's filing.
- Other reasons: dated Form ADV/Form D census rated strong in one assessment; analyst $166.9K loaded vs PitchBook/Grata $15K–$40K/yr rated strong in one assessment and weak in another; CT Acquisitions "70% of week building lists" (2025-12-25, vendor first-party), weak; Datasite/Grata/SourceScrub consolidation, weak; Stanford: 77 funds raised in 2025 (Kodiak, secondary).
- Sources: census = SEC EFTS Form D pooled funds by filing date (CIK); public CSV of 120 search funds with websites; Form ADV ERA (CRD, website; 2,033 PE ERAs, 1,453 with website, 1,290 at or under $150M); Stanford 850+ US/Canada funds since 1996. Trigger = Form D filing date; contact = unknown.
- Geography: United States and Canada (Stanford: 850+ US/Canada funds); SEC filings.
- Their customers: owners of small private companies they hope to buy (1,000–3,000 owners to reach in one hypothesis).
- Proposed roles: searcher or principal; associate or MBA intern.
- Rivals: one assessment rates the pocket taken by Apollo (apollo.io/insights/lead-generation-for-private-equity-firms); another rates it contested or untaken for searchers. The Apollo page (2026-10-29, verified 2026-12-03) targets PE firms and never says "search fund", "searcher" or "independent sponsor". Databar has a PE/VC portfolio-ops blog.
- Proof: none. Terms 5.6 pooling is the likely objection.
- What the source proves: a filing proves the fund exists and gives its filing date, not that the searcher is pre-LOI or doing outbound. The 74%/48% is a cohort statistic cited from a secondary source.
- Alternative hypothesis: search funds raised in the last six months with no LOI yet and owners found one by one face a deadline because early-LOI searchers closed 74% vs 48% overall.

### Independent sponsors
- Sentence: Independent sponsors on ACG or McGuireWoods attendee pages → each is raising deal by deal and needs owner contacts before an event, with no fund to buy PitchBook. The PitchBook assumption is an inference.
- Lead reason: no dated event. "850+ sponsors at McGuireWoods 2026-10" (no public list); weak in both assessments.
- Other reasons: Kodiak ~1,400 active US independent sponsors (2026-09-10, estimate); analyst vs PitchBook economics; the idea that sponsors must show a deal to raise is unverified.
- Sources: census = ACG chapter attendee pages (~350 per event, not verified) and McGuireWoods interview series (~28 interviews); not counted. Trigger = event registration; contact = unknown.
- Geography: United States (ACG chapters and McGuireWoods US/Canada event); finer geography unknown.
- Their customers: owners of small private companies (deal targets).
- Proposed roles: sponsor or principal; deal associate.
- Rivals: neither assessment found a page for independent sponsors among the comparison vendors. Apollo's PE lead-gen page targets PE firms (taken for small PE), not independent sponsors.
- Proof: none.
- What the source proves: an attendee page proves an event registration, not that the sponsor lacks a data tool or is raising per deal.
- Alternative hypothesis: independent sponsors without a committed fund who source deals owner by owner and raise capital per deal need proprietary deal flow because they must show a deal to raise.

### Small teams hiring a first GTM engineer or SDR while the founder builds in Claude Code
- Sentence: Companies under 50 staff posting their first GTM engineer role → each is choosing between code-only tools and a table a non-coder can also run.
- Lead reason: no strong dated event. Hiring signal: getaob lists 316 GTME roles in 30 days at 293 companies (page updated 2026-12-01); another count was 301. A Loopster jobs search counted 509 GTM Engineer posts in 30 days. Generic hiring alone did not qualify as a trigger.
- Other reasons: Clay Workflows 100-run cap on legacy plans on 2026-12-31, strong for Clay users only (28 days); "a second person needs to run enrichment without touching Claude Code" (foundersgtm.com, 2026-09-22) rated weak in one assessment and strong in the other; need for agent-first tools that people can use (2026-07-21); "visibility problem" (G2); Prospeqt at least 2x build speed, strong in one assessment.
- Sources: census = getaob jobs with company headcount, job boards for first SDR/GTM-engineer posts at 1–50-person companies (first-hire subset not counted), and organizations building on GitHub/MCP. Trigger = job post; contact = unknown.
- Geography: unknown.
- Their customers: unknown (founder-led $1–10M ARR teams; sectors not stated).
- Proposed roles: founder or solo GTM engineer (builder); incoming SDR, RevOps or first GTM hire.
- Rivals: MCP taken (13/13). Deepline, MoltSets, Freckle and Cargo cover the Claude Code angle. Databar pitches "the agent can build and run a table"; Floqer sells "one-click apps" for non-technical reps. None of the rival homepages says "first hire."
- Proof: Prospeqt (an agency, not solo; at least 2x build speed) and G2 review evidence. Six buyers: a signal, not proof.
- What the source proves: a job post proves hiring, not that a Claude Code pipeline exists or that a second person will run enrichment. Below ~5,000 rows, Claude Code plus one $27 API wins.
- Alternative hypotheses: teams of 1–50 posting their first SDR or GTM role, with enrichment run by the founder in Claude Code, must hand off a workflow because the new hire won't code. Founders posting Claude Code GTM builds who hire a non-technical SDR must hand enrichment to someone who will not open a terminal (inference based on the 2026-09-10 and 2026-09-22 buyer accounts in the Clay replacement pocket).

### Fractional GTM engineers handing builds to clients
- Sentence: Fractional GTM engineers serving several clients, with builds in their own Claude Code and engagements that end → each must leave something clients can run because the agent leaves with them.
- Lead reason: no dated event; buyer words only. Need for tools that people can use (2026-07-21); CS2 GTM Ops on auditability gaps (2026-06-04).
- Other reasons: "a second person needs to run enrichment without touching Claude Code" (foundersgtm.com, 2026-09-22); "visibility problem" (G2).
- Sources: census = GTME Pulse 25, Fieldwork and gtmfolio; not counted. Trigger = unknown (engagements that end are not public); contact = unknown.
- Geography: unknown.
- Their customers: the fractional engineer's clients (sizes and sectors unknown).
- Proposed roles: fractional GTM engineer; client's incoming SDR or RevOps hire.
- Rivals: not observed in rival headlines (Freckle, Deepline and Cargo address the builder's own work). No page-level verification. MCP taken (13/13).
- Proof: none (Prospeqt is an agency).
- What the source proves: quotes show operators describe the pattern, not that fractional engineers buy or how many exist.

### Sponsors who bought organizer attendee lists
- Sentence: Sponsors buying organiser attendee packages for H1-2027 shows → each pays for names before knowing how many fit, as one sponsor's 25% Tier-A hit rate showed.
- Lead reason: Mobly paid $13,000 for the Unbound list; 79 of 313 Tier A were in its actual ideal customer profile (getmobly.com, 2026-11-18; weak, one vendor's account as buyer). The Dec–Feb sprint ends 2027-02-28 (87 days; seasonal, weak).
- Other reasons: Cvent/Bizzabo renewals and Dec–Feb 90–150-day pre-show sprints (primary terms), weak; event budgets up (vendor survey), weak; Gmail personal-address rules, weak; Luma integration with a 2,000-attendee documentation example, no customer, weak.
- Sources: census = sponsor/exhibitor pages per show (50–200 per event, unverified estimate), TSNN (4,000+ shows; unverified) and ProPublica 501(c)(6) API (EIN; 10,000 cap). Trigger = show calendar; contact = unknown.
- Geography: unknown.
- Their customers: show attendees, the sponsor's target buyers (Mobly: Tier A fit accounts).
- Proposed roles: event or field marketing manager; head of demand gen. For organisers: head of sponsorship sales and marketing ops.
- Rivals: none of the 12 comparison vendors (Mobly is a booth-engagement vendor outside that group); none pitches event-platform renewals. Clay names "Media & trade exhibitions" and has the Terrapinn case (organiser-side).
- Proof: none (Terrapinn is a Clay customer; Mobly used Clay).
- What the source proves: an exhibitor page proves the company paid to exhibit, not that it bought the attendee list. One buyer, one post.
- Alternative hypothesis: companies sponsoring a B2B show this spring, with an organiser list and a booth meeting goal, must find the fitting rows first because one sponsor found 25% fit.

### Companies running events on Luma
- Sentence: Organisers running registration on Luma → each receives personal-address sign-ups it must match to companies before sponsors will pay. The claim about sponsors is an inference.
- Lead reason: no dated event. Gmail/Outlook personal-address rules (2025-05-05 / 2025-11; weak) and the Loopster Luma tutorial.
- Other reasons: Clay's Terrapinn case; Luma public discovery, 87 cities (unverified); Dec–Feb season.
- Sources: census = Luma public discovery (87 cities; unverified); Luma is a native Loopster source. Trigger = recurring events with attendee lists; contact = unknown.
- Geography: unknown (87 cities, not individually identified).
- Their customers: sponsors who pay the organiser, or the community's attendees; unknown which.
- Proposed roles: event or field marketing manager; head of demand gen. Alternative organiser roles: head of sponsorship sales and marketing ops.
- Rivals: Clay's Terrapinn case covers organisers' registration enrichment (partly taken for organisers). One assessment did not find rivals addressing hosts; Freckle mentioned "event attendees" in a 2024 pre-seed post. The organiser interpretation is taken by Clay (Terrapinn).
- Proof: none (the Luma documentation example is not a customer).
- What the source proves: Luma export fields were not verified; "names and emails, not roles" is an assumption.
- Alternative hypothesis: companies running recurring Luma events with attendee lists and no enrichment follow up blind because Luma exports names and emails, not roles (unverified).

### ZoomInfo script + Clay job posts
- Sentence: Companies with ZoomInfo's script that also hire for Clay → each pays for a contact database and a table tool at once. "Double-paying" is inferred from two signals.
- Lead reason: no dated event. ZoomInfo CFO on 2026-12-01: downmarket is 23% of revenue, down 14% "largely by design" (transcriptdaily.com, secondary; quote not verified, weak). Vendr median $33,359, strong in one assessment.
- Other reasons: GTM One from $3K on 2026-12-02 cuts against the pitch; 60-day vs 90-day notice; 327 US companies with sales jobs mentioning Clay (Loopster jobs search).
- Sources: census = HTTP Archive ZoomInfo scripts (domain, unverified; requires a GCP account); alternative source: 307 GitHub repos. Trigger = job posts naming Clay; contact = unknown.
- Geography: United States (job search); finer geography unknown.
- Their customers: unknown.
- Proposed roles: sales ops or RevOps; VP sales.
- Rivals: segment taken by Apollo, Floqer, FullEnrich, MoltSets and Databar, which pitch against ZoomInfo. Apollo and MoltSets pitch switching, not using both systems. ZoomInfo's own GTM One at $3K narrows the gap.
- Proof: none (0 of 6 customers came from ZoomInfo).
- What the source proves: a script proves a ZoomInfo product on the site, not contract size, seats or renewal date. A Clay job post proves hiring, not a paid Clay plan.

### ZoomInfo script + SDR hiring that needs mobiles
- Sentence: ZoomInfo-script companies hiring SDRs → each needs mobiles, which ZoomInfo's self-serve GTM.AI gates to Enterprise contracts.
- Lead reason: no dated event. gtm.ai pricing puts mobile data on enterprise plans.
- Other reasons: the same ZoomInfo context (CFO 2026-12-01, weak; Vendr median $33,359; GTM One $3K). Phones need Scale ($449); mobile accuracy was not benchmarked.
- Sources: census = HTTP Archive ZoomInfo scripts (unverified) × SDR job posts; trigger = SDR job post; contact = unknown.
- Geography: unknown.
- Their customers: unknown.
- Proposed roles: sales ops or RevOps; VP sales (SDR manager).
- Rivals: partly taken. FullEnrich and Apollo pitch mobiles generally; Apollo, Floqer, FullEnrich, MoltSets and Databar cover the segment.
- Proof: none.
- What the source proves: the GTM.AI pricing page proves where mobile data sits, not that a given company needs mobiles or is on ZoomInfo's plan.

### Texas commercial-auto agencies × Texas carriers on the FMCSA cancellation feed
- Sentence: Texas agencies licensed for commercial auto → each has Texas carriers on the daily FMCSA cancellation feed whose cover lapses on a filed date.
- Lead reason: FMCSA Motus InsHist `cancl_effective_date` per carrier, daily. On 2026-12-03 there were 125 rows, 101 CANCEL; on 2026-12-02 there were 196 rows. Rolling window, 1–35 days (reported 30–35; the 2026-12-03 sample has 1-day TERM/REPL gaps). Weak because it binds carriers, not brokers.
- Other reasons: two findable sources on one shared key, strong for findability; FMCSA retired `li-public` on 2026-05-14 and legacy scrapers broke (xdatealert.com blog, 2026-06-12), weak; Zywave 90-day notice, weak; "Apparently they scrape FMCSA to find leads for us" (r/Insurance 1si4n1w, date unknown), weak.
- Sources: census = TX TDI 57,529 agencies (all lines; commercial-auto count unknown). Trigger = FMCSA InsHist and carriers file (USDOT; 214,344 in the 2026-12-03 count vs 212,691); contact = unknown.
- Geography: Texas.
- Their customers: motor carriers and trucking fleets (owners often off LinkedIn).
- Proposed roles: agency owner or principal; commercial-lines producer or agency lead-gen manager.
- Rivals: none of the 12 comparison vendors covers FMCSA; Deepline's Adapt case names independent P&C agencies. Outside that group XDateAlert, Docketwatch, HaulerCheck and ParseData sell the trigger; newauthorityleads.com, carrieriq.io and truckr.cloud appeared in excerpts only. XDate Alert claims owner names and phones in an excerpt, not verified on the page.
- Proof: none.
- What the source proves: a row proves a carrier's filing was cancelled or replaced with a date, not that the carrier is shopping or which broker it uses. The TDI file proves a licence, not a trucking book.
- Alternative hypothesis: Texas-licensed P&C agencies writing commercial auto need the phones of owners without LinkedIn after new carrier authorizations and cancellations, because FMCSA lists names and addresses only.

### Agencies already on an FMCSA alert tool
- Sentence: Agencies subscribed to XDateAlert-style FMCSA alerts → each already gets the date but still needs the carrier owner's phone and email. The need for contacts is inferred.
- Lead reason: the FMCSA InsHist feed also serves Texas commercial-auto agencies. A rival is in place. No separate dated event.
- Other reasons: FMCSA retired `li-public` on 2026-05-14 (weak); subscriptions per seat may be an objection. One assessment found tools outside the comparison set selling alerts without a contact waterfall; another found an XDate Alert excerpt claiming owner names and phones, which would undercut this pocket (not verified on the page).
- Sources: census = vendors' customer pages (unverified); trigger = FMCSA InsHist; contact = unknown.
- Geography: unknown (national tools; Texas filter applies to the commercial-auto pocket only).
- Their customers: motor carriers and trucking fleets.
- Proposed roles: agency owner or principal; commercial-lines producer.
- Rivals: XDateAlert, Docketwatch, HaulerCheck and ParseData cover the trigger outside the comparison set; none of the 12 covers FMCSA.
- Proof: none.
- What the source proves: who subscribes is not verified; vendors' customer pages do not provide verified evidence here.

### Small federal subcontractors × primes with new awards over $900K
- Sentence: Small federal contractors facing prime awards over $900K this month and "trash" Apollo government data need the prime's small-business contact because FAR 19.702 makes those primes file subcontracting plans.
- Lead reason: USASpending new awards (free API, `recipient_uei`): 43,621 contract awards to small-business recipients from 2026-11-03 to 12-02 and 568 awards at or above $900K. An alternative count for the same period found 588 awards, 272 to other-than-small firms. Strong for findability. FAR 19.702 (plan for offers over $900K, $2M construction; FAC 2026-01 effective 2026-03-13) rated strong in one assessment and weak in the other because it binds the prime.
- Other reasons: FAR 52.219-9 ISR periods close Mar 31 and Sep 30 and are due 30 days later, weak; FAR thresholds MPT $15K / SAT $350K from 2025-10-01, weak; "Apollo gov data trash" (r/sales 1hcwzi2, one source), weak; GovWin/HigherGov $10K–$30K+/yr, unverified and weak. One assessment uses the ISR close 2027-03-31 in 118 days (due 2027-04-30 in 148 days); the other found no strong dated reason, with the next Q4 sweep 2027-07-01 in 210 days. The Dec 16 E-Verify deadline is unverified and is not evidence for the pocket.
- Sources: census = SAM.gov Entity API (UEI/CAGE; key-gated, not counted) and SBA prime directory FY24 (2,917 UEIs, 856 with contracts running past 2026-12-03). Trigger = USASpending award API (`new_awards_only`); contact = unknown (SAM.gov points of contact, key-gated). Shared key: UEI.
- Geography: United States (federal contracting); finer geography unknown.
- Their customers: large federal primes and, through them, federal agencies.
- Proposed roles: owner or CEO of the small contractor; BD or capture lead.
- Rivals: untaken among the 12 comparison vendors. Outside that group: GovWin, HigherGov, ParseData, CLEATUS "Prime Finder Agent", GovPointe "Teaming Intel", PrimeFinder, ContractsInfo and GovSignalIQ (not live). A Clay community thread (2026-05-14) is a user request, not Clay marketing.
- Proof: none.
- What the source proves: an award proves a prime won at least $900K and a small business won a contract, not that the prime still needs subs, which subs it has, or that it files a plan (exemptions unverified).
- Alternative hypothesis: small federal subcontractors have a large prime to reach when it wins an award of at least $900K and meets the FAR 19.702 plan threshold because the award record names no subcontracting contact.

### Subcontractors whose prime's plan contract ends by 2027-06-30
- Sentence: Small subcontractors whose large prime's plan contract ends by 2027-06-30 → each needs that prime's contact before recompete teaming closes. "Teaming starts now" is an estimate, not in the source.
- Lead reason: SBA prime directory FY24, `Completion Date` 2026-12-03 to 2027-06-30: 688 contracts / 372 prime UEIs.
- Other reasons: FAR 52.219-9; USASpending 588 awards at or above $900K; FAR 19.702.
- Sources: census = SAM entities in the same `NAICS Code` as the primes (key-gated); trigger = SBA directory `Completion Date` linked by UEI to USASpending; contact = unknown.
- Geography: United States (federal); finer geography unknown.
- Their customers: large federal primes and, through them, federal agencies.
- Proposed roles: owner or CEO of the small contractor; BD or capture lead.
- Rivals: none of the 12 comparison vendors has a GovCon page for this. Outside that group, CLEATUS ranks primes by "scope fit, award recency, and repeat wins" and GovPointe by subaward dollars; neither names plan completion dates.
- Proof: none.
- What the source proves: the directory proves a prime's contract completion date, not that the prime recompetes or needs subs.

### NIH SBIR/STTR awardees since 2026-04-13
- Sentence: NIH SBIR/STTR awardees after 2026-04-13 may request up to $6,500/$50,000 because NIH's TABA policy for their awards covers sales help and online databases.
- Lead reason: NIH NOT-OD-26-075 (2026-04-20, checked 2026-12-03): TABA up to $6,500 Phase I / $50,000 Phase II for "Assistance with product sales", "Market research" and on-line databases; awards on or after 2026-04-13; authority through 2031-09-30 (1,762 days). One assessment rated this strong; the other rated it weak because the notice is "Discretionary" and the request belongs in the application or a declinable supplement (PA-26-001). The benefit is not mandatory.
- Other reasons: Phase II contract end dates for 932 companies from 2026-12-03 to 2027-06-30 (SBIR.gov CSV; weak, inferred); "SBIR Mills" (r/SBIR 1qw4l1p, date unknown; DTA "usually only about $10k"), weak; findability via RePORTER (UEI) and SBIR.gov CSV rated strong in one assessment and weak in the other (RePORTER API access not confirmed).
- Sources: census = NIH RePORTER, 1,180 SBIR/STTR projects with award notice 2026-04-13 to 12-02 (alternative count 785; `primary_uei`); SBIR.gov bulk CSV, 219,784 rows and 156 companies since 04-13 (lagging; latest award 2026-09-01; `Company Website`, `Duns`). Other counts: ~4,000/yr; USASpending keyword count 149. Trigger = award date / TABA notice; contact = unknown. The CSV includes contact emails, not reproduced here.
- Geography: United States; finer geography unknown.
- Their customers: unknown (deep-tech R&D startups; downstream customers not stated).
- Proposed roles: business official on the award; principal investigator.
- Rivals: untaken among the 12 comparison vendors. Clay and ZoomInfo list SBIR grants only as funding events; no rival page was found targeting SBIR recipients.
- Proof: none.
- What the source proves: the award, its date and phase, not a TABA request, a named vendor or any unspent balance. Some agencies (NASA, not verified here) require a US vendor; Loopworks OÜ is Estonian.
- Alternative hypothesis: SBIR/STTR awardees since 13 Apr 2026 have commercialization to fund since the R&D award itself doesn't pay for selling and TABA pays for sales help only when requested.

### Newly registered SEC advisers, 10 staff or fewer
- Sentence: Small SEC advisers with a status dated within 12 months and a website on file → each must build a book with 10 or fewer people. "Must build a book" is an inference.
- Lead reason: Form ADV roster (Dec 1 2026), `SEC Status Effective Date` on or after 2025-12-01: 1,660 firms; 1,455 with at most 10 staff (`5A`); 1,212 with a website; key CRD#. An alternative definition uses the last 90 days (on or after 2026-09-04).
- Other reasons: SEC Marketing Rule risk alert 2025-12-16 (no deadline), weak; FINRA Notice 26-14 2026-07-09, weak; "458 new SEC registrations in 90d" (unverified secondary source); r/CFP threads (date unknown, one from an Ameriprise advisor), weak. No dated deadline.
- Sources: census = SEC Form ADV roster (CRD#, status date, 5A, website); trigger = `SEC Status Effective Date`; contact = unknown (Form ADV names a chief compliance officer). Counts differ and are not averaged: 17,277 SEC RIAs; 17,263 RIAs plus 6,848 ERAs; ~33,300–33,588 including state RIAs.
- Geography: United States (SEC-registered).
- Their customers: business owners and wealthy households; the B2B slice is the business-owner clients.
- Proposed roles: chief compliance officer (Form ADV); managing principal or owner (Form ADV Schedule A).
- Rivals: none of the 12 comparison vendors targets newly registered advisers. Segment partly taken: Apollo "Lead Generation for Financial Advisors" (2026-10-29), Clay "generate financial advisor leads" tool (date unknown, ambiguous). Outside that group, FINTRX, AdvizorPro and SpecStream sell RIA lists; Aidentified appeared in an excerpt only.
- Proof: none.
- What the source proves: current SEC status, date, headcount and website, not that the firm is new (it may be a state-to-SEC switch) or has a prospecting need. Buyer objection: "Not with cold call. The FA needs to network." Rival in place: SmartAsset.
- Alternative hypothesis: SEC-registered RIAs effective in the last 90 days with no referral base must build a prospect list from zero because a new registration starts with no book of leads. The claim about the book is inferred.

### Advisers in 120-Day Approval status
- Sentence: Advisers in SEC 120-Day Approval whose registration is still settling (292 on the Dec 1 roster) → each is launching under a fresh SEC status. The status meaning is not verified against SEC guidance.
- Lead reason: Form ADV roster `SEC Current Status` = "120-Day Approval": 292 firms (Dec 1 2026); key CRD#.
- Other reasons: SEC risk alert 2025-12-16 and r/CFP, both weak.
- Sources: census = SEC Form ADV roster; trigger = `SEC Current Status`; contact = unknown.
- Geography: United States (SEC-registered).
- Their customers: business owners and wealthy households, as in the newly registered advisers pocket.
- Proposed roles: chief compliance officer; managing principal or owner.
- Rivals: no page of the 12 comparison vendors mentions the status, including Apollo and Clay. The broader adviser segment is partly taken.
- Proof: none.
- What the source proves: the roster proves the status label, not what it means for the firm's launch or any need.

### NYC brokers × new General Construction permits
- Sentence: NYC commercial brokers → each has 3,136 fresh owner leads to qualify in GC permits issued in 30 days that name the owner LLC and BBL.
- Lead reason: NYC DOB NOW permits (`rbx6-tga4`), `work_type` = General Construction, `issued_date` in the last 30 days: 3,136 (alternative count 3,318); 13,792 total permits in 30 days. BBL links to PLUTO `ownername`. Strong for findability; no dated deadline.
- Other reasons: CoStar 60-day notice and CPI hikes, weak; "CoStar does NOT export email addresses" (r/CommercialRealEstate, 2026-02-26, verified), weak (one thread); TCPA "revoke-all" 2027-01-31 (59 days) and TX SB 140 govern calling, not data, weak.
- Sources: census = NY DOS licences 146,072 (2026-12-03) vs 146,013 (12-02); licence number, no domain or commercial flag; commercial brokers not counted. Trigger = DOB NOW permits; PLUTO 858,312 lots (matching a sample BBL returned "NAME NOT ON FILE"); contact = unknown.
- Geography: New York City.
- Their customers: commercial property owners, usually behind LLCs and off LinkedIn.
- Proposed roles: managing broker or office principal; research or marketing coordinator who builds lists (tentative).
- Rivals: one assessment rates it taken: Clay's CRE decision-maker tool, Actovia integration returning owner contacts by address/BBL, and demandDrive story (8,618 multifamily properties). More narrowly, partly taken: Clay and Shovels market permits to contractors and homeowners, not CRE brokers. The other assessment rates it partly taken or contested: Clay's evidence covers customers selling into real estate; none of the 12 comparison vendors names permit feeds for brokers. Outside that group: CoStar, Reonomy, Crexi and Outscraper.
- Proof: none (demandDrive is a Clay customer).
- What the source proves: a licence proves someone may broker in New York; a permit proves a permitted job and its owner LLC. It does not show that a broker works in commercial real estate or that the building is for sale or lease. "Permits name the building, not the owner's email" was not verified against the permit fields.
- Alternative hypothesis: NYC CRE brokers chasing owners behind LLCs on 3,136 new General Construction permits a month must do it by hand because the permits name the building, not the owner's email (unverified).

### CRE brokerages on a CoStar contract
- Sentence: CRE brokerages on a CoStar contract with a 60-day renewal notice and no owner emails exported → each pays yearly for property data that stops short of owner contacts.
- Lead reason: CoStar terms: 60-day notice, month-end expiry and CPI hikes (primary, verified 12-02); per-firm renewal dates are not public, weak. "CoStar does NOT export email addresses" (r/CommercialRealEstate, 2026-02-26).
- Other reasons: TCPA "revoke-all" 2027-01-31 (59 days) and TX SB 140 (2025-09-01) govern calling, not data, weak.
- Sources: census = ATS job posts naming "CoStar" (not counted) and NY DOS licence business names (146,013; no domain), company name → domain. Trigger = none findable; CoStar terms could not be accessed in one assessment. Contact = unknown.
- Geography: New York (licence file); finer geography unknown.
- Their customers: commercial property owners behind LLCs, off LinkedIn.
- Proposed roles: managing broker or office principal; research or marketing coordinator who builds lists (tentative).
- Rivals: none of the 12 comparison vendors pitches CoStar's renewal window. Clay and its Actovia integration sell owner contacts by BBL. Outside that group: CoStar, Reonomy, Crexi and Outscraper.
- Proof: none.
- What the source proves: the contract terms, not each firm's renewal date. This group was judged not findable.
- Alternative hypothesis: CoStar-licensed brokers face a renewal decision because of their 60-day non-renewal notice and CPI uplift.

### Suppliers to Texas A/C and electrical contractors
- Sentence: Suppliers to Texas A/C and electrical contractors whose 34,551 licences name holders but list no email → each sells to owners databases miss.
- Lead reason: TDLR All Licenses (`7358-krk7`): A/C Contractor 20,480 plus Electrical Contractor 14,071 = 34,551; the file names holders and has no email; sample expiry 02/06/2027. No dated deadline.
- Other reasons: weak support from Gmail/Outlook rules, an r/b2b_sales thread, an Apollo Trustpilot review (2026-11-17), and the economics of finding contacts.
- Sources: census = supplier company listings in Loopster/Clay (not counted); trigger = TDLR licence file (licence number, owner, county, expiry); contact = unknown.
- Geography: Texas.
- Their customers: Texas A/C and electrical contractor owners.
- Proposed roles: owner or sales manager at the supplier; rep who builds lists (tentative).
- Rivals: partly taken. Clay's Google Maps guide (2026-05-06) names HVAC and Regency Supply but uses no state licence files. Shovels sells contractor licence data into Clay outside the 12 comparison vendors. None of the 12 guarantees non-LinkedIn coverage (0/13).
- Proof: none (Regency Supply and Eden Studio are not Loopster customers).
- What the source proves: a licensed trade at the target, not which suppliers sell to them or that any supplier lacks contacts. No supplier census; Loopster's pool is LinkedIn-centric, a likely structural limitation.

### Suppliers to NYC permit-pulling contractors
- Sentence: Suppliers to NYC contractors see 3,136 new General Construction permits a month but miss new jobs because the owners are off LinkedIn and permit holders rarely sit in B2B databases.
- Lead reason: NYC DOB permits, 3,136 General Construction permits in 30 days (BBL, issue date). No dated deadline. "Rarely sit in B2B databases" rests on one r/b2b_sales thread (date unknown) and one G2 review.
- Other reasons: Gmail/Outlook bulk-sender rules (2025-05-05 / 2025-11), weak and covered by 4 rivals; Apollo Trustpilot (2026-11-17), "hit or miss" for local firms, weak; VA $225/mo vs $179, weak.
- Sources: census = suppliers not counted; trigger = NYC DOB permits (BBL, issue date, daily); contact = unknown.
- Geography: New York City.
- Their customers: NYC contractors pulling General Construction permits.
- Proposed roles: owner or sales manager at the supplier; rep who builds lists (tentative).
- Rivals: none of the 12 comparison vendors names permit triggers, but Clay names commercial supply (Regency Supply) and has its Maps guide (2026-05-06), so partly taken.
- Proof: none.
- What the source proves: a permit proves a permitted job and its holder, not which suppliers sell to them.

### Early-stage VC funds already doing hands-on portfolio GTM
- Sentence: Early-stage VC funds already doing hands-on portfolio GTM with a new platform or GTM hire, or a named outbound stack → one fund team runs pipeline for many portfolio companies.
- Lead reason: a new or promoted Head of Platform, GTM Operating Partner, BD Ops Lead or Head of AI appeared at 4/6 funds that built portfolio GTM vs 1/8 lookalikes, 4.5–17 months before buildout. Primary's first Director of GTM Engineering job description was dated 2025-05-30 and expanded 2026-11-17. No legal mandate or dated deadline forces a fund to move.
- Other reasons: naming the outbound stack occurred in 6/6 at buildout vs 3/8 lookalikes, a relatively strong signal, but those 3 were real builders. A firm-level GTM Engineer post occurred at 3/6 vs 0/8 (50% recall). Rule 1: "the same small team is responsible for pipeline generation inside six different companies" (2026-08-27), strong. Loopster index: 14 GTM Engineers, 57 Heads of Platform, 24 VPs of Platform, 276 open platform/GTM jobs at US VC funds; strong as a preliminary findability signal. Bytemine Scale costs $2,500/mo for 6 portfolio companies vs Clay Growth $495/mo per workspace (strong economics). Primary's $625M Fund V on 2026-02-10 is weak evidence (the funds built GTM before raising); Clay per-workspace pricing as a reason to act is weak. Fund closes, lean platform teams and static pages did not qualify as triggers.
- Sources: census = Loopster people index (domain and LinkedIn URL fields), a proxy, not a count of the pocket. Segment roster = SEC Form ADV ERA, 1,525 US VC advisers, CRD# / root domain, dated 2026-12-01. Trigger sources = ATS postings and public LinkedIn posts from partners; not a verified list. Contact = unknown.
- Geography: US (Loopster index and SEC ADV file).
- Their customers: their portfolio companies (one fund team runs outbound for many of them). The portfolio companies' own buyers are unknown.
- Proposed roles: Head or VP of Platform; firm-level GTM Engineer, GTM Operating Partner or BD Ops Lead. Who signs is unknown.
- Rivals: segment taken; offer not found in one search. Bytemine (multi-workspace plan, Rule 1 case), The GTM Studio (agency), FullEnrich and Pipecorn (free portfolio-company credits, not a list) cover the segment. Also PortCo AI, FunnL, LeanScale, Clay, Apollo, ZoomInfo and warm-intro tools. Nobody was found offering a done-for-you lead list for one portfolio company.
- Proof: none (no Loopster VC customer or case study).
- What the source proves: hands-on funds exist, and a job post or named stack appeared at all 6 funds that built portfolio GTM. These are not Loopster buyers. It does not prove any fund wants a list from Loopster. The exemplars are large (Primary ~80 staff) and already on Clay; the sample is 6 vs 8, a signal, not proof.
- Offer: a target-account list for one portfolio company, matched to the fund's network for introductions.
