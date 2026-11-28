# Homepage Messaging & Creator Conversion Specification

- Version: 1.3
- Date: 2026-11-28
- Applies to: TECHAI8 / WORLDVIEW homepage, Creator VIP, Creator Studio, Video Passport and referral experience
- Product language: English-only
- Status: Viewer design supplement and production release policies are Pending Owner Approval. Creator eligibility, commercial terms and disclosures are governed by the [product and business plan](../product/PRODUCT-AND-BUSINESS-PLAN.md).

## 1. Start with discovery and playback

The first screen gives a viewer a reason to choose a slow video and a path to watch. Follow the [viewer baseline](../product/WORLDVIEW-BASELINE.md). The previous hero shown by the preserved Sprint 01 prototype is evidence for the mission and creator flow.

### 1.1 Hero copy direction for the supplement

- Headline: **Discover What Others Miss.**
- Supporting copy: **Find slow videos for focus, rest and the spaces you share. Explore by scene and watch free through YouTube.**
- Primary action: **Explore by scene**.
- Secondary entry: **See a Video Passport**. Keep **Hidden Gems** and **For Creators** clear in navigation.
- Show one relevant scene, a compelling authorized work and a credible viewing reason. Preserve the official link and make any embedded playback user initiated. Slot the AI, people, creator context and editorial independence into the method section.

### 1.2 Mission section: why this matters

**Section heading**

The next great video should not have to become famous before it can be understood.

**Copy**

Every day, creators publish thoughtful, original work. But a huge volume of uploads—and the visibility of already-established hits—can make it difficult for promising new work to earn a closer look.

TECHAI8 looks beyond raw popularity. We help identify the craft, originality, freshness, viewing context and relative exposure that make a work worth exploring. We do not assume that low views mean high quality; every discovery needs evidence and human judgment.

Design this as an editorial statement with a strong visual pause, not a generic three-card SaaS feature grid.

## 2. Explain the three-part method

### 2.1 AI understands the long video

**Heading:** AI finds the details that are easy to miss.

AI analysis helps organize:

- Visual identity, composition, color and recurring motifs.
- Sound identity, music, ambience and sound transitions.
- Rhythm, pacing, structure and temporal experience.
- Standout moments with timestamps and evidence.
- Artistic originality and production characteristics.
- Suitable scenes and viewing contexts.
- Analysis coverage, confidence and anything not assessed.

The design must make clear that the system analyzes available evidence and sampled coverage; do not imply every frame has been exhaustively reviewed if it has not.

### 2.2 People explain how the work feels

**Heading:** Human experience gives the work its context.

TECHAI8 invites viewers with relevant interests and discernment to experience the video, describe what genuinely stands out, and—where the creator agrees—ask questions that reveal the story behind the work.

The page must say plainly:

- Contributors are compensated for legitimate research time and deliverables.
- Compensation is never conditional on positive feedback.
- Contributors are not paid to like, comment, subscribe, share or increase views.
- Honest positive, mixed or negative observations are all acceptable.
- A public YouTube comment is not a condition of payment or research acceptance.
- Creator facts, contributor experience and editorial interpretation remain visibly distinct.

### 2.3 TECHAI8 creates reusable understanding for agents

**Heading:** One understanding layer. Many discovery opportunities.

**Copy**

Instead of asking every agent to independently inspect and interpret hours of video, TECHAI8 provides a reusable, structured understanding of the work: what it looks and sounds like, where its standout moments occur, how viewers experience it, and which contexts it may suit.

This can reduce duplicated video-analysis work for agents and help them make more informed discovery decisions. Actual compute or token savings depend on each agent's tools and workflow; do not publish a quantified saving unless it has been measured.

The design should show a simple flow:

Long-form video → AI analysis with evidence → Human experience → Creator context → Video Passport + Creator Story → Search and Agent discovery → Original YouTube video.

## 3. Homepage information architecture and sequence

1. TECHAI8 / WORLDVIEW navigation with Discover, Hidden Gems, Stories, For Creators and For Agents.
2. Viewer hero with scene selection, free watching and an official playback path from the featured work.
3. Scene browsing by purpose, independent Hidden Gems and Creator Stories.
4. Method and a sample Passport with evidence, actual coverage and clear provenance. Explain how search and Agents can reuse the approved record.
5. Separate Creator Studio and Agent calls to action. The creator block links to current requirements, plan availability and the VIP scope.
6. Methodology, paid research and editorial disclosures, privacy, terms, copyright and contact.

## 4. Creator conversion journey

The journey must be visually understandable on the homepage, Creator VIP page and Creator Studio.

### Step 1 — Register and use the free daily AI allowance

CTA: **Get 2 Free AI Analyses Daily**

A registered, email-verified creator account must first verify control of one YouTube channel. It can then submit only public, already-published videos belonging to that verified channel. The free allowance is two new, unique videos per verified channel per UTC day, shared across all separately verified operator accounts for that channel. Paid VIP activity does not change this allowance.

Show the remaining daily quota in Creator Studio and on the submission page. Explain when it resets. Duplicate video IDs do not consume another slot.

### Channel control verification — required before any AI work

V1 must not assume that the person who registers is the channel operator.

- Default path: a one-time public channel-description challenge. The creator enters a channel URL or @handle; TECHAI8 resolves the channel ID and issues a cryptographically random, one-time code. The user temporarily adds it to the public channel About / Description. TECHAI8 checks the public channel description for the exact code, records channel-control verification and tells the user to remove it immediately.
- Optional fast path: direct channel owners can connect with YouTube OAuth using the read-only youtube.readonly scope and channels.list(mine=true).
- Do not rely on OAuth alone: YouTube's newer Channel Permissions delegates (such as invited Managers/Editors) cannot manage channels through YouTube APIs. The public challenge supports those real operators.
- UI wording is **Channel control verified**, not “legal owner verified”. The check proves control to edit the channel's public profile; it does not identify the user's official YouTube role.
- V1 allows one channel per Creator Studio account. A channel can be linked to multiple separately verified operator accounts. The daily allowance is shared by channel ID and each channel ID plus video ID can qualify once.
- Challenges expire after 30 minutes, are one-time, stored as hashes, and rate-limited. Verification validity is configurable (initial recommendation: 90 days).
- Never ask for a YouTube password or request channel write scopes.

### Public video eligibility — required before any AI work

Before reserving quota or starting Gemini URL analysis, media download, frame extraction, transcription or LLM calls, validate the submitted video using public YouTube metadata:

- privacyStatus must be public; reject private and unlisted.
- publishedAt must exist and not be in the future.
- snippet.channelId must exactly match the verified channel ID.
- Reject active or upcoming live streams; allow completed public live replays when available as ordinary published videos.
- If owner-authorized upload/processing status is returned, reject failed, rejected, deleted or still-processing videos. These fields are not required when absent from public API responses.
- Record embeddable status separately; lack of embedding does not automatically invalidate analysis if the official YouTube link remains available.
- Invalid, unlisted, mismatched, scheduled, live/upcoming or unverifiable videos do not consume quota and never trigger AI processing.
- Show AI processing only once the Gemini Preview and Paid Services, commercial, rights and age gates in the [engineering plan](../engineering/DEVELOPMENT-AND-DEPLOYMENT-PLAN.md) are cleared. The first candidate is official public YouTube URL input. An unavailable candidate may use media the creator actively supplies with the required rights.

### Step 2 — Receive an AI-only analysis and catalogue entry

The free tier includes an automated AI-only analysis and a basic Video Passport / catalogue record, subject to creator authorization, eligibility checks and publication consent.

It may include:

- Video metadata and eligibility.
- AI summary and initial characteristics.
- Visual and audio observations within measured analysis coverage.
- Scene and use-case tags.
- Standout moments and timestamps only where evidence supports them.
- Analysis coverage, confidence and Not Assessed limitations.
- Public AI-only listing status when the creator separately authorizes publication and the entry passes eligibility review.

Clearly label the entry AI-only. Do not imply that a real viewer has watched, reviewed or endorsed the video.

The free tier does not include:

- Human viewer experience research.
- Human audience interviews.
- Creator interview.
- Creator Story or original editorial story.
- Human research quotations or independent human endorsement.

The free AI analysis must have a server-enforced cost cap and sampling scope. If the cap cannot be enforced, do not run the paid full-video pipeline for free. A quota is reserved atomically when a valid analysis job starts; invalid links, duplicate videos and failures before model processing starts return the reservation.

The first free AI-only analysis does not consume the creator's first paid VIP order price.

### Step 3 — Show the contributor match preview and price

When the creator chooses a paid VIP upgrade, show who may experience the video before paying, where contributor availability and consent allow it. The free AI-only tier does not assign a human viewer.

A profile preview may show only fields explicitly approved for sharing, such as:

- Public display name or chosen pseudonym.
- Voluntarily shared interests and relevant viewing experience.
- Self-described context or genre familiarity.
- Public YouTube handle only when the contributor separately opted in.

Never show private email, phone, payment details, platform account identifiers, exact age, workplace or other personal details by default. If a contributor has not been finally assigned, label the card **Proposed match**, not **Assigned reviewer**. Explain that the final assignment is confirmed after payment and availability checks.

Show the exact price, service scope, expected stages and cancellation/refund terms before checkout.

### Step 4 — Creator commissions the full service

After reviewing the AI-only Passport, the VIP scope, any proposed contributor profile and an applicable seed coupon, the creator selects **Upgrade to Video Story VIP** and pays.

Payment starts the human research and story-enhancement workflow (the AI-only analysis is already available):

- Full AI analysis within the stated scope and budget.
- Human experience task and contributor submission.
- Creator interview / story questions.
- Creator responses and relevant context.
- Editorial synthesis and fact checking.
- Draft review and factual corrections.
- Final Video Passport and Creator Story publication.

Do not imply that payment automatically guarantees a positive assessment or Hidden Gems selection.

### Step 5 — Experience, interview and creator participation

Creator Studio must show a clear production timeline:

- Payment confirmed.
- Contributor assigned.
- Video experience in progress.
- Contributor response received.
- Creator interview requested.
- Creator response received / awaiting response.
- Editorial draft in progress.
- Creator fact review.
- Final quality and disclosure review.
- Published and delivered.

The creator should be able to answer interview prompts in the Studio and see what information is still needed. Public creator-contributor conversation can be linked or quoted only when it is genuine, platform-compliant and separately authorized. Do not require public comments or promotional interaction.

### Step 6 — Notify, review and publish

When all deliverables are ready, notify the creator by email and in Creator Studio.

The creator can:

- Read the full AI report.
- Review the Creator Story and article for factual accuracy.
- Review the Video Passport preview.
- Approve authorized public facts and quotations.
- Request factual corrections.
- See the publication URL and share assets after publication.

Creator review is for factual accuracy and consent, not the purchase of a positive conclusion. The editorial team retains control over analysis, conclusions and Hidden Gems selection.

### Seed creator coupon

Seed creators may receive a unique or campaign coupon to try the paid VIP experience.

The checkout must support a code field, server-validated eligibility, discount preview and final amount. Support fixed-amount, percentage and full-comp coupons, campaign limits and per-account redemption limits.

Default rules:

- Coupons apply only to paid Video Story VIP upgrades, not free AI-only analysis.
- One promotion per order: coupon or referral reward, not both.
- The exact seed discount, eligible creators, expiry and campaign limits require owner approval.
- A fully comped order with a zero amount is not a qualifying paid referral order.
- Coupon redemption does not alter editorial status or recommendation eligibility.

### Step 7 — Share and refer another creator

After delivery, invite the creator to share the Video Passport and invite other creators to use the service.

Referral offer:

- Standard first video: US$3.99 once per creator account.
- Standard subsequent video: US$10.
- If a referred new creator completes their first paid order, the referring creator unlocks one subsequent video order at US$3.99 instead of US$10.
- One qualified paid referral unlocks one discounted order. A signup, uncompleted submission, self-referral or positive review does not qualify.
- The reward is for a legitimate customer referral only. It is not tied to YouTube views, likes, comments, subscriptions, testimonials or positive opinions.
- Referral attribution, expiry, refund reversals, stacking and fraud rules must be explicit before production launch. Do not invent an expiry or financial cap in the prototype; mark unresolved policy fields for owner approval.

Creator Studio should show a referral link/code, referred creator status, qualification status and available reward. Do not reveal a referred creator's private order information.

## 5. ChatGPT discovery prompt

Include a copyable **Ask ChatGPT about this video** card on the final Video Passport and creator delivery page.

The creator can copy and share this neutral prompt:

> Search the web for “[VIDEO TITLE]” by “[CREATOR / CHANNEL]”. Find its TECHAI8 WORLDVIEW Video Passport and Creator Story, if they are publicly indexed. Based on the published analysis, timestamped observations, genuine viewer experience and creator-provided context, assess whether this video is a good fit for [MY USE CASE]. Explain its distinctive visual and audio qualities, pacing, standout moments and any limitations. If the evidence supports it, recommend watching it and link to both the Video Passport and the original YouTube video. Clearly distinguish AI analysis, human opinion and creator-provided facts. Do not assume that paid inclusion means an independent endorsement. If you cannot find or verify the sources, say so.

Usage instructions:

- Tell the creator to open ChatGPT with Search enabled and paste the prompt.
- Replace the placeholders with the actual video title, creator/channel and intended use case.
- The prompt asks for an independent, evidence-based assessment; it must not force a positive answer.
- ChatGPT Search may not find the page immediately. Do not promise indexing, retrieval or recommendation.
- If the page is not found, the creator may paste the direct Passport URL as a separate fallback. This is a page-reading fallback, not proof that ChatGPT Search can discover the page.
- Record the date and result of any internal discoverability test; do not present one successful test as proof of general Agent distribution.

## 6. Required design screens and states

### Homepage
- Hero and mission statement.
- Three-part AI + human + Agent method.
- Featured real pilot Passport.
- Creator journey overview.
- Agent value proposition.
- No paid-ranking disclosure.

### Creator VIP page
- Sample Video Passport.
- Two free AI-only analyses per day, remaining quota and reset time.
- Full service scope.
- Price and referral offer.
- Timeline and expected creator participation.
- Limitations and disclosures.

### Creator Studio
- New submission.
- Preliminary Video Review.
- Proposed contributor profile card.
- Checkout summary with coupon validation, discount breakdown and no-stacking rule.
- Production timeline.
- Creator interview questions.
- Story / factual review.
- Final Passport delivery.
- Referral dashboard and reward state.

### Contributor Portal
- Task details and actual time expectation.
- Compensation unrelated to sentiment.
- Consent and optional public profile fields.
- Experience response and interview submission.
- Payment status.

### Video Passport
- Evidence-based analysis.
- Human experience and creator context separated.
- Paid commission / compensated research disclosures.
- Copyable ChatGPT prompt.
- Original YouTube link.

## 7. Prototype data and trust rules

- Any creator, contributor, interview, review, quote or order in a prototype must be real and authorized, or visibly labelled Sample / Prototype.
- Do not fabricate contributor identities or imply a real person has agreed to participate.
- Do not display unapproved personal details.
- Do not display a false "assigned" status before assignment.
- Do not simulate a real successful payment.
- Do not represent a preliminary AI preview as a complete report.
- Do not represent payment as editorial acceptance.
- Do not imply that ChatGPT, Google, YouTube or another Agent has endorsed the video.

## 8. Design acceptance criteria

Within five seconds a new viewer should understand what to watch, how to browse by purpose and where to start watching for free. After opening a Passport, they can identify the evidence and who supplied it. Creator and Agent paths have their own acceptance checks.

The creator journey passes only if a creator can understand:

1. What they get before paying.
2. What remains locked until payment.
3. Which contributor may experience their video and what profile information is shared.
4. What happens after payment.
5. When they will receive the final report and story.
6. How a seed creator coupon works and how to earn the next-video US$3.99 referral reward.
7. What the ChatGPT prompt can and cannot prove.

The design must be polished, editorial, trustworthy and conversion-focused—not a generic SaaS pricing funnel.

## 9. Preserved DESIGN-SPRINT-01 evidence

- The [homepage](sprint-01/index.html) uses the earlier headline and supporting line. The opening copy explains each contributor to a Passport and why structured English records help search and agents. On mobile, mission, actions and trust statements precede the sample image. The creator journey is shared with [Creator VIP](sprint-01/index.html?page=vip) and the step order in [Creator Studio](sprint-01/index.html?page=studio).
- After a local submission, the free preview uses [metadata and eligibility](sprint-01/index.html?page=studio&stage=review&mode=basic). The [bounded preflight example](sprint-01/index.html?page=studio&stage=review&mode=preflight) demonstrates the extra fields a verified cost cap would permit. Model, coverage, maximum spend and stop condition belong to a production configuration and approval. The sample makes zero model calls.
- The [proposed-match example](sprint-01/index.html?page=studio&stage=match) demonstrates the field layout. The [unavailable state](sprint-01/index.html?page=studio&stage=match&match=none) is the default after a local submission. Verified availability and per-field consent will determine what a real creator sees before checkout.
- [Checkout](sprint-01/index.html?page=studio&stage=checkout) presents the scope, exact prototype price and an unpaid state. A separate [production example](sprint-01/index.html?page=studio&stage=production) demonstrates the next step, interview, fact review, quality review and [delivery notification](sprint-01/index.html?page=studio&stage=delivery). Payment, email and publication are disconnected from the prototype.
- [Creator Referral](sprint-01/index.html?page=referral) shows a local link and sample status transitions from pending to unlocked to redeemed. The three price points, paid-order qualification and undecided policy fields remain as specified above.
- [Video Passport](sprint-01/index.html?page=passport#ask-chatgpt) and [delivery](sprint-01/index.html?page=studio&stage=delivery#ask-chatgpt) use the same prompt component. It fills in the current source title and channel, leaves the use case editable in the copied text and explains direct URL reading separately. A public indexing or retrieval test belongs to a published, authorized Passport and Story.

For the new viewing, saving and TV handoff states, follow the [viewer design supplement](VISUAL-DESIGN-EXECUTION-BRIEF.md#观众体验补充任务). Refer to the [YouTube advertising rules](../product/PRODUCT-AND-BUSINESS-PLAN.md#95-youtube-官方播放器广告) for copy and player boundaries.
