const studioStages = {
  overview: ['Overview', ''], channel: ['Channel verification', '01'], submit: ['Submission', '02'], review: ['AI-only record', '03'], match: ['Proposed match', '04'],
  checkout: ['Checkout', '05'], production: ['Production', '06'], interview: ['Creator interview', '06'],
  facts: ['Fact review', '06'], delivery: ['Final delivery', '07'],
};
const FREE_DAILY_LIMIT = 2;
const SAMPLE_SEED_COUPON = { code: 'SEED-TRY', type: 'percent', value: 25, label: 'Seed creator pilot · Sample only' };
const session = { submission: null, interview: null, factReview: null, contributor: null, channelVerified: false, channelUrl: '', freeAnalysesUsed: 0, freeVideoIds: new Set(), coupon: null };

function freeQuotaRemaining() {
  return Math.max(0, FREE_DAILY_LIMIT - session.freeAnalysesUsed);
}

function freeQuotaLabel() {
  return freeQuotaRemaining() + ' of ' + FREE_DAILY_LIMIT + ' free AI-only analyses remaining today';
}


function studioLink(label, stage, style = 'button primary') {
  return link(label, 'studio', { stage }, style);
}

function workspaceHeader(section, title, lead) {
  return `<div class="workspace-heading"><p class="kicker">${section}</p><h1>${title}</h1><p class="lead">${lead}</p></div>`;
}

function workflowNav(title, items) {
  return `<nav aria-label="${title}" class="workspace-nav"><button class="button secondary workflow-toggle" type="button" aria-expanded="false" aria-controls="workflow-links" data-workflow>Browse ${title.toLowerCase()} <span aria-hidden="true">⌄</span></button><div class="workflow-links" id="workflow-links">${items}</div></nav>`;
}

function studioNav(stage) {
  return workflowNav('Studio steps', `<p class="kicker">Video Story VIP</p>${Object.entries(studioStages).map(([key, [label, number]]) => `<a data-route href="${pageHref('studio', { stage: key })}" ${key === stage ? 'aria-current="page"' : ''}>${number ? `<span aria-hidden="true">${number}</span>` : ''}${label}</a>`).join('')}<a data-route href="${pageHref('referral')}" ${stage ? '' : 'aria-current="page"'}><span aria-hidden="true">07</span>Referrals</a>`);
}

function studioFrame(stage, inner) {
  const title = stage ? 'Creator Studio' : 'Creator Referral';
  return `<div class="workspace-bar"><div class="wrap"><div><span class="workspace-brand">${brandMark()} ${title}</span><p>Video Story VIP</p></div>${sample}</div></div>
  <div class="wrap workspace-layout section compact">${studioNav(stage)}<div class="workspace-main">${inner}</div></div>`;
}

function overviewStage() {
  const hasDraft = Boolean(session.submission);
  const channelPanel = session.channelVerified
    ? `<div class="panel mist quota-panel"><div><p class="kicker">Channel control verified · Sample</p><h2>${esc(session.channelUrl || 'Example YouTube channel')}</h2><p>Verification is simulated in this local prototype. Production will re-check the public channel challenge and expiry.</p></div><div class="actions">${studioLink('Review channel status', 'channel')}</div></div>`
    : `<div class="panel mist quota-panel"><div><p class="kicker">Required before analysis</p><h2>Verify your YouTube channel</h2><p>We only analyse public videos from a channel you can actually manage. This protects creators and prevents unrelated submissions from consuming AI resources.</p></div><div class="actions">${studioLink('Verify your YouTube channel', 'channel')}</div></div>`;
  const quotaPanel = session.channelVerified
    ? `<div class="panel quota-panel"><div><p class="kicker">Free plan · AI-only</p><h2>${freeQuotaLabel()}</h2><p>Two new public videos per verified channel each UTC day. Resets at 00:00 UTC. Human viewer research and stories are not included.</p></div><div class="actions">${studioLink('Submit a free video', 'submit')}</div></div>`
    : `<div class="panel quota-panel"><div><p class="kicker">Free plan · Locked until verification</p><h2>2 free AI-only analyses / day</h2><p>Verify your channel first. The allowance is shared by channel ID, not by multiple TECHAI8 logins.</p></div><div class="actions">${studioLink('Verify to unlock', 'channel')}</div></div>`;
  return `${workspaceHeader('Creator Studio', 'Your video workspace', 'Verify your channel, analyse your own public videos for free, and add a human story when you are ready.')}
  ${channelPanel}
  ${quotaPanel}
  <div class="checkout-grid"><article class="panel"><p class="kicker">Your next step</p><h2>${hasDraft ? 'Review your AI-only analysis' : 'Add a new video'}</h2><p>${hasDraft ? 'Your local sample submission is ready to inspect.' : 'Submit a public video that belongs to your verified YouTube channel. Public listing requires a separate opt-in.'}</p><div class="actions">${hasDraft ? link('Open AI-only analysis', 'studio', { stage: 'review', mode: 'free' }, 'button primary') : studioLink('Use a free AI analysis', session.channelVerified ? 'submit' : 'channel')}</div></article>
  <article class="panel"><p class="kicker">Optional paid upgrade</p><h2>Human experience &amp; Creator Story</h2><p>Add a real viewer study, creator interview, editorial story and enhanced Passport. Seed coupons can be applied at VIP checkout.</p><div class="actions">${studioLink('Explore VIP upgrade', 'checkout')}${link('View coupon campaign example', 'coupons', {}, 'text-link')}</div></article></div>`;
}
function channelVerificationStage() {
  return `${workspaceHeader('01 / Channel verification', 'Verify your YouTube channel', 'Only analyse videos from a channel you can actually manage. Channel verification happens before any AI processing.')}
  ${session.channelVerified ? bulletin('Channel control verified · Sample', 'This local prototype simulated a successful public-description challenge. No YouTube API call or real verification occurred.', 'success') : bulletin('Required before free analysis', 'A public one-time challenge proves you can edit the channel profile. It does not claim to identify your legal ownership or exact YouTube role.', 'warning')}
  <div class="checkout-grid"><article class="panel form-stack"><p class="kicker">Recommended · Works for channel operators</p><h2>Verify with a public challenge code</h2>
  <label>YouTube channel URL or @handle<input id="channel-url" type="url" value="${esc(session.channelUrl)}" placeholder="https://www.youtube.com/@YourChannel"></label>
  <div class="panel mist"><p class="kicker">One-time code · Sample only</p><h3 class="referral-code">TECHAI8-VERIFY-7K9Q2P</h3><p>Add this sample code temporarily to your channel's public About / Description, without removing your existing text. Then return here and verify.</p></div>
  <ol><li>Enter the channel URL or @handle.</li><li>Add the one-time code to the public channel description.</li><li>Click Verify. In production, TECHAI8 checks the public channel description against your channel ID.</li><li>After success, remove the code from your description.</li></ol>
  <p class="fine">Production codes are random, single-use, stored as hashes and expire after 30 minutes. The sample code above is not valid for a real channel.</p>
  <p class="fine">New YouTube Studio invited Managers and Editors may not be able to use YouTube APIs. The public challenge is designed for them. Direct channel owners may also use a read-only OAuth shortcut.</p>
  <button class="button primary" type="button" data-simulate-channel-verification ${session.channelVerified ? 'disabled' : ''}>Simulate successful verification</button>
  <p class="fine">Prototype only: this button changes local sample state. It does not verify a real channel.</p></article>
  <article class="panel"><p class="kicker">What happens next</p><h2>Public video eligibility</h2><ul class="check-list"><li>Video privacy is Public</li><li>Video is already published</li><li>Video channel ID matches your verified channel</li><li>Not private, unlisted, scheduled, live or upcoming</li><li>Video is publicly accessible and not still processing</li></ul><p>We check these conditions before reserving quota or sending a Gemini YouTube URL request. If URL processing is unavailable, the creator must provide an authorized original media file; we do not automatically download the YouTube video. A failed check costs no AI credits.</p><p class="fine">Daily free quota is shared by the verified channel ID, not by separate TECHAI8 accounts. We do not require a minimum subscriber count, view count, channel age or YPP status.</p></article></div>`;
}
function submitStage(params = new URLSearchParams()) {
  const verifiedSample = params.get('verified') === 'sample';
  if (!session.channelVerified && !verifiedSample) {
    return `${workspaceHeader('02 / Submission', 'Channel verification required', 'You must verify channel control before submitting a video for AI analysis.')}
    ${bulletin('No AI processing has started', 'Your account has no verified channel in this sample session. No quota has been used and no AI task has been created.', 'warning')}
    <div class="panel"><h2>Verify the channel first</h2><p>We will only accept public, already-published videos whose channel ID matches your verified channel.</p>${link('Verify your YouTube channel', 'studio', { stage: 'channel', ref: params.get('ref') || undefined }, 'button primary')}</div>`;
  }
  const exhausted = params.get('quota') === 'exhausted' || freeQuotaRemaining() === 0;
  const remaining = params.get('quota') === 'exhausted' ? 0 : freeQuotaRemaining();
  return `${workspaceHeader('02 / Free AI-only analysis', 'Submit a public video', 'Only already-published public videos from your verified channel are eligible. Each verified channel can analyse up to two new videos each UTC day.')}
  ${session.channelVerified ? bulletin('Channel control verified · Sample', 'This is a local prototype state. Production verification must be confirmed by the server.', 'success') : ''}
  ${exhausted ? bulletin('Daily free quota used', 'You have used both free AI-only analyses for today. Your quota resets at 00:00 UTC. You can still upgrade an existing AI-only Passport to VIP.', 'warning') : bulletin('Free plan · AI-only', remaining + ' of ' + FREE_DAILY_LIMIT + ' free AI-only analyses remaining today. No human viewer study or story is included.')}
  <div class="panel mist"><p class="kicker">Public video preflight · Production check</p><p>Before any AI job, TECHAI8 checks that the video is Public, already published, publicly accessible, not live/upcoming, and belongs to your verified channel. Owner-only processing metadata is used only when actually available. Private, Unlisted, Scheduled, Live/Upcoming or channel-mismatched videos are rejected without using quota.</p><p class="fine">This local prototype does not call the YouTube API. The checks shown here are a production requirement, not a live verification result.</p></div>
  <form class="panel form-stack" id="submission-form" novalidate>
  <div><h2>Creator account</h2><p>Use sample details for this local walkthrough. Entries stay in this open prototype.</p>${currentParams().get('ref') === 'SAMPLE-CREATOR' ? '<p class="fine">Sample referral link opened. A signup does not qualify for a reward.</p>' : ''}</div>
  <label>Creator or channel name<input name="creator" required value="${esc(session.submission?.creator)}" maxlength="120" placeholder="Example Studio" aria-describedby="submission-error"></label>
  <label>Email<input name="email" type="email" required value="${esc(session.submission?.email)}" maxlength="180" placeholder="creator@example.test" aria-describedby="submission-error"></label>
  <div><h2>Video details</h2><p>Each new, unique public YouTube video uses one daily AI-only analysis. Duplicate submissions do not use another slot.</p></div>
  <label>YouTube video URL<input name="video" type="url" required value="${esc(session.submission?.video)}" placeholder="https://www.youtube.com/watch?v=…" aria-describedby="submission-error"></label>
  <label class="checkbox"><input name="rights" type="checkbox" required ${session.submission ? 'checked' : ''}><span>I created this video or have permission to submit it for AI analysis.</span></label>
  <label class="checkbox"><input name="publicListing" type="checkbox" ${session.submission?.listingConsent ? 'checked' : ''}><span>I separately authorize a public AI-only catalogue listing if the video passes eligibility review.</span></label>
  <p class="fine">Without public listing permission, the AI-only result remains private. Free analysis is clearly labelled AI-only and is not a human review or Hidden Gems endorsement.</p>
  <p id="submission-error" class="error-text" role="alert"></p><div class="actions"><button class="button primary" ${exhausted ? 'disabled' : ''}>Run free AI-only analysis ${right}</button><button class="plain-link" type="button" data-fill-submission>Fill sample details</button></div>
  ${exhausted ? link('Upgrade an existing video to VIP', 'studio', { stage: 'match' }, 'text-link') : ''}
  </form>`;
}
function preliminaryStage(params) {
  const submittedId = session.submission?.id;
  const work = works.find(item => item.id === submittedId) || works[0];
  const listing = Boolean(session.submission?.listingConsent);
  const remaining = freeQuotaRemaining();
  if (params.get('mode') === 'free') {
    return `${workspaceHeader('02 / Free AI-only analysis', 'Your AI-only discovery record', 'A free automated analysis sample. No human viewer research or creator interview has taken place.')}
    <article class="panel form-stack"><div class="panel-heading"><div><p class="kicker">Free plan · AI-only</p><h2>${work.title}</h2></div>${sample}</div>
    <dl class="detail-list"><div><dt>Original source</dt><dd>${watchLink(work, 'Open the original YouTube video', 'text-link')}</dd></div><div><dt>Analysis type</dt><dd>AI-only · No human experience collected</dd></div><div><dt>Daily quota</dt><dd>${remaining} of ${FREE_DAILY_LIMIT} remaining</dd></div><div><dt>Catalogue status</dt><dd>${listing ? 'Public listing requested · Eligibility review pending' : 'Private AI-only record · Public listing not authorized'}</dd></div></dl>
    <section class="panel mist"><p class="kicker">AI-only analysis · Sample format</p><h3>Initial video understanding</h3><dl class="detail-list"><div><dt>Visual identity</dt><dd>${work.coverObservation}</dd></div><div><dt>Audio identity</dt><dd>Not assessed in this sample because no audio evidence was processed.</dd></div><div><dt>Possible scenes</dt><dd>${work.tags.map(tag => scenes[tag]).join(', ')}</dd></div><div><dt>Standout point</dt><dd>Candidate moments require video inspection and verified timecodes before publication.</dd></div><div><dt>Coverage</dt><dd>Sample format only. No model ran in this local prototype.</dd></div></dl></section>
    ${bulletin('What the free plan does not include', 'No human viewer experience, audience interview, creator interview, Creator Story or original editorial article. Upgrade to VIP to add those services.')}
    ${bulletin('Public listing permission', listing ? 'You requested public AI-only listing. It remains pending eligibility and editorial checks.' : 'This record remains private because public listing was not authorized.')}
    <div class="actions">${studioLink('Explore VIP human experience upgrade', 'match')}${studioLink('Submit another free video', 'submit')}</div></article>`;
  }
  return `${workspaceHeader('02 / AI-only analysis', 'Your AI-only discovery record', 'A metadata and eligibility fallback is shown when the free analysis budget is unavailable.')}
  ${bulletin('AI-only fallback', 'No model call ran. Use the free quota when the cost cap is available, or review the video metadata and eligibility only.')}
  <div class="panel"><h2>${work.title}</h2><p>${work.summary}</p>${studioLink('Return to free submission', 'submit')}</div>`;
}
function matchStage(params) {
  const unavailable = params.get('match') === 'none' || (Boolean(session.submission) && params.get('match') !== 'sample');
  return `${workspaceHeader('03 / Before payment', 'Proposed contributor match', 'See the information a contributor has explicitly opted in to share before you decide to commission.')}
  <article class="panel match-panel"><div class="panel-heading"><div><p class="kicker">${unavailable ? 'Pending availability' : 'Proposed Match · Sample profile fields'}</p><h2>${unavailable ? 'No consented profile available' : 'Profile preview'}</h2></div>${sample}</div>
  ${unavailable ? '<p>We’ll show a proposed profile when a contributor is available and approves the fields for sharing. Final assignment follows payment and an availability check.</p>' : `<p class="notice">These fields illustrate the design. There is no identified contributor or confirmed assignment.</p><dl class="detail-list"><div><dt>Display name</dt><dd>Withheld in sample</dd></div><div><dt>Interests</dt><dd>Example: slow video and nature ambience</dd></div><div><dt>Relevant viewing experience</dt><dd>Example: compares ambient videos for reading and evening routines</dd></div><div><dt>Introduction</dt><dd>Available only if the contributor approves sharing it</dd></div><div><dt>YouTube account</dt><dd>Separate opt-in required</dd></div></dl><p>We confirm availability and final assignment after payment. Contact, payment and private platform details stay private.</p>`}
  <div class="actions">${studioLink('Commission the Full Video Story', 'checkout')}${link(unavailable ? 'Show sample profile layout' : 'Show unavailable match state', 'studio', { stage: 'match', match: unavailable ? 'sample' : 'none' })}</div></article>`;
}

function checkoutStage(params) {
  const interrupted = params.get('checkout') === 'interrupted';
  const coupon = session.coupon || (params.get('coupon') === 'sample' ? SAMPLE_SEED_COUPON : null);
  const subtotal = 3.99;
  const discount = coupon ? Math.min(subtotal, Math.round(subtotal * coupon.value) / 100) : 0;
  const total = Math.max(0, subtotal - discount);
  const couponRows = coupon ? '<div><dt>Seed coupon · ' + esc(coupon.code) + '</dt><dd>−US$' + discount.toFixed(2) + '</dd></div>' : '';
  return `${workspaceHeader('04 / VIP checkout', 'Upgrade to the full Video Story', 'Your AI-only analysis is already available. VIP adds human experience, interviews and story production.')}
  ${interrupted ? bulletin('Sample checkout interruption', 'The order remains unpaid. Review the order and return to checkout when the option is available.', 'warning') : ''}
  <div class="checkout-grid"><article class="panel"><h2>Included with your VIP commission</h2>${deliveryList()}<p>VIP production adds contributor assignment, a real viewer experience study, creator interview, factual review and final quality checks.</p><p>Cancellation and refund terms await approval. Payment will be available after those terms are set.</p></article>
  <article class="panel mist"><p class="kicker">First paid VIP video · Sample order</p><h2 class="price">US$3.99</h2><p>First paid VIP order once per creator account. Free AI-only analyses do not use this first-order price.</p>
  <form id="coupon-form" class="form-stack"><label>Seed creator coupon code<input name="code" value="${esc(coupon?.code || '')}" placeholder="Enter your seed creator code" maxlength="40"></label><div class="actions"><button class="button secondary" type="submit">Apply coupon</button>${coupon ? '<button class="plain-link" type="button" data-remove-coupon>Remove coupon</button>' : ''}</div><p id="coupon-error" class="error-text" role="status">${coupon ? 'Sample coupon applied. This code is illustrative and not redeemable.' : 'Have a seed creator coupon? Enter it here.'}</p></form>
  <dl class="detail-list"><div><dt>Subtotal</dt><dd>US$${subtotal.toFixed(2)}</dd></div>${couponRows}<div><dt>Total due</dt><dd><strong>US$${total.toFixed(2)}</strong></dd></div><div><dt>Standard follow-up</dt><dd>US$10</dd></div><div><dt>Referral offer</dt><dd>US$3.99 for one follow-up if qualified</dd></div><div><dt>Payment status</dt><dd>Unpaid · Prototype</dd></div></dl>
  <p class="fine">Only one promotion per order. A coupon and referral reward cannot be combined. Free AI-only analysis is not coupon eligible.</p>
  <button class="button primary" type="button" disabled>Payment unavailable in prototype</button></article></div>
  <div class="panel preview-next"><div><h3>See what Studio shows after payment</h3><p>Open a separate sample production record. This order remains unpaid.</p></div><div class="actions">${studioLink('Preview post-payment workflow ' + right, 'production')}${interrupted ? studioLink('Return to order summary', 'checkout', 'text-link') : link('Preview checkout interruption', 'studio', { stage: 'checkout', checkout: 'interrupted' })}</div></div>`;
}
function productionTimeline(current) {
  return `<ol class="timeline">${productionSteps.map((label, index) => `<li ${index === current ? 'aria-current="step"' : ''}><span class="timeline-marker" aria-hidden="true">${index < current ? '✓' : index + 1}</span><div><strong>${label}</strong><small>${index < current ? 'Completed in sample' : index === current ? 'Current sample stage' : 'Upcoming'}</small></div></li>`).join('')}</ol>`;
}

function productionStage(params) {
  const issue = params.get('issue');
  const stage = (params.get('progress') === 'quality' || session.factReview?.facts) ? 8 : (session.interview || session.factReview) ? 7 : 4;
  const action = stage === 8 ? ['Preview delivery notice', 'delivery'] : stage === 7 ? ['Review sample facts', 'facts'] : ['Answer interview questions', 'interview'];
  return `${workspaceHeader('05 / Production', 'Follow your production timeline', 'Sample order · Scottish Starlit Countryside')}
  ${bulletin('Post-payment walkthrough', 'This is a separate design fixture. No payment, contributor assignment, research or publication occurred.')}
  ${issue === 'facts' ? bulletin('Sample corrections saved', 'The editor will review your notes. Fact confirmation remains open.', 'warning') : ''}
  ${issue === 'research' ? bulletin('Sample research delay', 'The assignment is being reviewed. Delivery estimate awaits an updated research schedule.', 'warning') : ''}
  <div class="checkout-grid production-grid"><article class="panel"><h2>Production timeline</h2>${productionTimeline(stage)}</article><div class="studio-side"><article class="panel mist"><p class="kicker">Your next step</p><h2>${productionSteps[stage]}</h2><p>${stage === 4 ? 'The editor needs your creative background before drafting.' : stage === 7 ? 'Check the facts and identify any wording that needs a correction.' : 'The sample is ready for the final disclosure and quality review.'}</p><div class="actions">${studioLink(`${action[0]} ${right}`, action[1])}</div></article><article class="panel"><h3>Delivery estimate</h3><p>Pending research and review scheduling. Studio and email notify the creator when published.</p>${link('Preview a research delay', 'studio', { stage: 'production', issue: 'research' })}</article></div></div>`;
}

function interviewStage() {
  return `${workspaceHeader('05 / Creator interview', 'Tell us how you made it', 'Add the background that footage alone can’t provide. The editor will ask for separate permission to publish direct quotations.')}
  <form id="interview-form" class="panel form-stack"><label>What inspired the setting or idea?<textarea name="inspiration" rows="3" required maxlength="1500">${esc(session.interview?.inspiration)}</textarea></label>
  <label>What should we notice about the visual or sound design?<textarea name="craft" rows="3" required maxlength="1500">${esc(session.interview?.craft)}</textarea></label>
  <label>Is there any context you’d like the editor to have?<textarea name="additional" rows="3" maxlength="1500">${esc(session.interview?.additional)}</textarea></label>
  <div class="actions"><button class="button primary">Save sample interview ${right}</button>${studioLink('Back to production', 'production', 'text-link')}</div></form>`;
}

function factStage() {
  return `${workspaceHeader('05 / Creator fact review', 'Check the facts before publication', 'Review factual details and any proposed quotation. Editors retain responsibility for interpretation and selection.')}
  <div class="panel form-stack"><div><p class="kicker">Draft excerpt · Sample</p><h2>${works[0].storyTitle}</h2><p>${works[0].storyLead}</p>${link('Read the sample Creator Story', 'story', { work: works[0].slug })}</div>
  <p>${session.interview ? `Interview context saved locally. Your response remains private until quote approval.` : 'Direct quotes await creator response and publication permission.'}</p>
  <form id="fact-form" class="form-stack"><label>Factual corrections or source links<textarea name="notes" rows="3" maxlength="1500">${esc(session.factReview?.notes)}</textarea></label><label class="checkbox"><input type="checkbox" name="facts" ${session.factReview?.facts ? 'checked' : ''}><span>I confirm the draft facts I have reviewed.</span></label><div class="actions"><button class="button primary" type="submit">Save fact review ${right}</button>${studioLink('Back to production', 'production', 'text-link')}</div></form></div>`;
}

function deliveryStage() {
  const work = works[0];
  const items = [
    ['Read the eight-dimension sample report', 'passport', '#intelligence'],
    ['View audience experience', 'passport', '#voices'],
    ['Read the Creator Story', 'story', ''],
    ['Read the original editorial article', 'passport', '#voices'],
    ['Open the Video Passport', 'passport', ''],
  ];
  return `${workspaceHeader('06 / Final delivery', 'Your Video Passport is ready', 'Sample notification · Scottish Starlit Countryside')}
  ${bulletin('Studio notice · Sample', 'When the approved package is published, Studio shows this notice and email points to the delivery page. This preview sent no email.', 'success')}
  <div class="panel delivery-assets"><div class="panel-heading"><h2>Delivery package</h2>${sample}</div><ul>${items.map(([label, page, fragment]) => `<li><a data-route href="${pageHref(page, { work: work.slug })}${fragment}">${label} ${right}</a></li>`).join('')}<li>${watchLink(work, 'Official YouTube video', 'text-link')}</li></ul><div class="actions"><button class="button secondary" type="button" data-copy="passport">Copy Passport share link</button><span role="status" data-copy-status></span></div><p class="fine">This local package demonstrates delivery and disclosure. Real report and research content still require production and review.</p></div>
  <details class="panel spaced"><summary>View completed sample timeline</summary>${productionTimeline(9)}</details>${promptCard(work)}<div class="panel preview-next"><div><h3>Invite another creator</h3><p>A qualified paid referral unlocks a US$3.99 follow-up video.</p></div>${link('View Creator Referral', 'referral', {}, 'button secondary')}</div>`;
}

function studioPage(params) {
  const stage = Object.hasOwn(studioStages, params.get('stage')) ? params.get('stage') : 'overview';
  const renderStage = { overview: overviewStage, channel: channelVerificationStage, submit: submitStage, review: preliminaryStage, match: matchStage, checkout: checkoutStage, production: productionStage, interview: interviewStage, facts: factStage, delivery: deliveryStage }[stage];
  return studioFrame(stage, renderStage(params));
}

const referralStates = {
  pending: ['First paid order pending', 'Pending', 'Locked', 'No'],
  unlocked: ['First paid order completed in sample', 'Qualified', 'US$3.99 available', 'No'],
  redeemed: ['First paid order completed in sample', 'Qualified', 'Used', 'Redeemed in sample'],
};

function referralPage(params) {
  const key = Object.hasOwn(referralStates, params.get('reward')) ? params.get('reward') : 'unlocked';
  const [status, qualified, reward, redeemed] = referralStates[key];
  return studioFrame('', `${workspaceHeader('07 / Share & refer', 'Creator Referral', 'When a referred new creator completes their first real paid order, you unlock one follow-up video for US$3.99 instead of US$10.')}
  <div class="panel mist"><h2>Referral Link</h2><p>Share your link with a creator who has yet to place their first paid order.</p><code class="referral-code">?page=studio&amp;stage=submit&amp;ref=SAMPLE-CREATOR</code><div class="actions"><button class="button primary" type="button" data-copy="referral">Copy sample referral link</button><span role="status" data-copy-status></span></div></div>
  <div class="panel spaced"><div class="panel-heading"><h2>Reward status</h2>${sample}</div><dl class="detail-list"><div><dt>Referred Creator Status</dt><dd>${status}</dd></div><div><dt>Qualified Referral</dt><dd>${qualified}</dd></div><div><dt>Reward Unlocked</dt><dd>${reward}</dd></div><div><dt>Reward Redeemed</dt><dd>${redeemed}</dd></div></dl><nav class="examples" aria-label="Sample referral states">${Object.keys(referralStates).map(state => `<a data-route href="${pageHref('referral', { reward: state })}" class="pill" ${state === key ? 'aria-current="page"' : ''}>${state[0].toUpperCase() + state.slice(1)}</a>`).join('')}</nav></div>
  <div class="spaced"><h2>What qualifies</h2><p>One new creator’s first completed paid order qualifies. Signups, unpaid submissions, self-referrals, fraudulent orders, video views, likes, public comments and positive reviews do not qualify. The dashboard exposes qualification and reward status only.</p><p class="fine">Attribution window, expiry, refund reversals, stacking and fraud rules await owner approval.</p></div>`);
}

function couponAdminPage() {
  return `${pageIntro('Creator Studio / Admin · Sample', 'Seed creator coupon campaigns.', 'Internal campaign-management concept. No real coupon can be issued or redeemed from this prototype.', sample)}
  <section class="wrap section compact"><div class="panel"><p class="kicker">Campaign setup</p><h2>Create a seed creator offer</h2><form class="form-stack" id="coupon-admin-form"><label>Campaign name<input value="Launch seed creators" disabled></label><label>Discount type<select disabled><option>Percentage / fixed amount / full comp</option></select></label><label>Eligible product<select disabled><option>Video Story VIP only</option></select></label><label>Validity and redemption limits<input value="Start/end date · total uses · per creator" disabled></label><button class="button secondary" type="button" disabled>Campaign creation unavailable in prototype</button></form></div>
  <div class="panel spaced"><p class="kicker">Sample campaign</p><h2>SEED-TRY · Sample only</h2><dl class="detail-list"><div><dt>Discount</dt><dd>25% example · not approved for production</dd></div><div><dt>Eligible service</dt><dd>Paid Video Story VIP</dd></div><div><dt>Redemption</dt><dd>Sample state only</dd></div><div><dt>Stacking</dt><dd>Disabled · one promotion per order</dd></div></dl><p class="fine">Production admin controls must validate campaign status, dates, total/per-user limits, product eligibility, refunds and audit history on the server.</p></div></section>`;
}
function contributorPage(params) {
  const stage = params.get('task');
  const active = stage === 'experience' || stage === 'submitted';
  const work = works[0];
  let content;
  if (stage === 'submitted') {
    content = `${bulletin('Sample response received', session.contributor ? 'Your response and consent choices are held in this open prototype for the walkthrough.' : 'This state illustrates how a local submission is acknowledged.', 'success')}<article class="panel spaced"><h2>Review &amp; compensation</h2><dl class="detail-list"><div><dt>Review</dt><dd>Pending · Sample</dd></div><div><dt>Compensation</dt><dd>US$3 proposed · No payment initiated</dd></div><div><dt>Public profile choices</dt><dd>${session.contributor?.profile ? 'Opt-in selected in this sample' : 'Private by default'}</dd></div><div><dt>Quotation permission</dt><dd>${session.contributor?.quote ? 'Separate opt-in selected in this sample' : 'Private by default'}</dd></div><div><dt>Public YouTube handle</dt><dd>${session.contributor?.youtube ? 'Separate opt-in selected in this sample' : 'Private by default'}</dd></div></dl>${link('Back to the task', 'contribute', {})}</article>`;
  } else if (stage === 'experience') {
    content = `<form class="panel form-stack" id="contributor-form"><div><p class="kicker">Task brief · Sample</p><h2>${work.title}</h2><p>Watch the sample windows at 00:00 and 10:00 for a few minutes each. Record what you see, hear and feel before checking the sample AI notes. Budget 12–15 minutes in all.</p><div class="actions">${watchLink(work, 'Open the original video', 'button secondary')}${link('See sample AI notes', 'passport', {}, 'text-link')}</div></div>
    <fieldset><legend>Research consent</legend><p>Participation is voluntary. The editor uses responses for research. Approval to publish a profile, quote or account is a separate choice.</p><label class="checkbox"><input type="checkbox" name="consent" required><span>I agree to submit a sample research response.</span></label></fieldset>
    <label>What stood out visually? Include a timestamp if possible.<textarea name="visual" required rows="2" maxlength="1500"></textarea></label><label>How did the sound, rhythm or pacing affect your experience?<textarea name="sound" required rows="2" maxlength="1500"></textarea></label><label>Where would you use this video, and what might limit that fit?<textarea name="context" required rows="2" maxlength="1500"></textarea></label><label>What would you ask the creator?<textarea name="question" rows="2" maxlength="1500"></textarea></label>
    <fieldset><legend>Optional sharing permissions</legend><label class="checkbox"><input type="checkbox" name="profile"><span>I agree to share my chosen display name, interests and viewing experience with the creator if I’m proposed for a match.</span></label><label class="checkbox"><input type="checkbox" name="quote"><span>Ask me to confirm exact wording before quoting my response publicly.</span></label><label class="checkbox"><input type="checkbox" name="youtube"><span>Record my opt-in to share a separately provided public YouTube handle.</span></label><p class="fine">No identity fields are collected in this prototype. Contact details and payments remain private.</p></fieldset><div class="actions"><button class="button primary">Submit sample experience ${right}</button>${link('Back to task brief', 'contribute', {})}</div></form>`;
  } else {
    content = `<div class="panel form-stack"><div class="panel-heading"><div><p class="kicker">Sample research task</p><h2>${work.title}</h2></div>${sample}</div><dl class="detail-list"><div><dt>Estimated time</dt><dd>12–15 minutes</dd></div><div><dt>Proposed compensation</dt><dd>US$3</dd></div><div><dt>Task status</dt><dd>Available in walkthrough</dd></div></dl><p>Watch representative excerpts, describe your experience and suggest a question for the creator. Then review the sample analysis and add any context it missed.</p>${bulletin('Independent feedback and compensation', 'Research time and deliverables determine compensation. Honest positive, mixed and negative feedback are welcome. No public comment, like, subscription, share or view target is required.')}<div class="actions">${link(`Review consent & start ${right}`, 'contribute', { task: 'experience' }, 'button primary')}</div></div>`;
  }
  return `<div class="workspace-bar"><div class="wrap"><span class="workspace-brand">${brandMark()} Contributor Portal</span>${sample}</div></div><div class="wrap workspace-layout section compact">${workflowNav('Contributor steps', `<p class="kicker">Experience research</p><a data-route href="${pageHref('contribute')}" ${active ? '' : 'aria-current="page"'}>Task brief</a><a data-route href="${pageHref('contribute', { task: 'experience' })}" ${stage === 'experience' ? 'aria-current="page"' : ''}>Consent &amp; response</a><a data-route href="${pageHref('contribute', { task: 'submitted' })}" ${stage === 'submitted' ? 'aria-current="page"' : ''}>Submission &amp; status</a>`)}<div class="workspace-main">${workspaceHeader('Contributor Portal', stage === 'submitted' ? 'Submission status' : 'Try an experience research task', 'Give the editor an honest account of what it’s like to watch. This is a local walkthrough of the contributor experience.')}${content}</div></div>`;
}
