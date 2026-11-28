const arrow = '<span aria-hidden="true">↗</span>';
const right = '<span aria-hidden="true">→</span>';
const sample = '<span class="badge">Sample / Prototype</span>';
const channelLink = `<a href="${channel.url}">${channel.name} ${arrow}</a>`;

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function pageHref(page, params = {}) {
  return `?${new URLSearchParams({ page, ...params })}`;
}

function link(label, page, params, style = 'text-link') {
  return `<a class="${style}" href="${pageHref(page, params)}" data-route>${label}</a>`;
}

function watchURL(work, seconds) {
  return `https://www.youtube.com/watch?v=${work.id}${seconds === undefined ? '' : `&t=${seconds}s`}`;
}

function watchLink(work, label = 'Watch on YouTube', style = 'button primary', seconds) {
  return `<a class="${style}" href="${watchURL(work, seconds)}" target="_blank" rel="noopener noreferrer">${label} ${arrow}</a>`;
}

function tagList(work) {
  return `<ul class="chips" aria-label="Possible viewing contexts">${work.tags.map(tag => `<li>${scenes[tag]}</li>`).join('')}</ul>`;
}

function photo(work, { eager = false, sizes = '(max-width: 760px) 92vw, 46vw' } = {}) {
  const base = `assets/${work.slug}`;
  return `<img src="${base}-640.webp" srcset="${base}-640.webp 640w, ${base}-1280.webp 1280w" sizes="${sizes}" width="1280" height="720" alt="${esc(work.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function brandMark(direction = 'a') {
  return `<span class="mark mark-${direction}" aria-hidden="true"><i></i><i></i></span>`;
}

function brandLockup(direction = 'a') {
  return `<span class="brand-lockup">${brandMark(direction)}<span><strong>TECHAI8 <span class="infinity">∞</span></strong><small>WORLDVIEW</small></span></span>`;
}

function pageIntro(kicker, title, text, extra = '') {
  return `<header class="page-intro wrap"><p class="kicker">${kicker}</p><h1>${title}</h1><p class="lead">${text}</p>${extra}</header>`;
}

function sectionLead(kicker, title, extra = '') {
  return `<div class="section-lead"><div><p class="kicker">${kicker}</p><h2>${title}</h2></div>${extra}</div>`;
}

function emptyState(title, description, action = '') {
  return `<div class="empty"><h3>${title}</h3><p>${description}</p>${action}</div>`;
}

function bulletin(title, body, kind = '') {
  return `<div class="notice ${kind}"><strong>${title}</strong><p>${body}</p></div>`;
}

function workCard(work) {
  return `<article class="work-card"><a class="media" data-route href="${pageHref('passport', { work: work.slug })}" aria-label="Read the ${work.title} sample Video Passport">${photo(work)}</a>
    <div class="work-content"><div class="metadata"><span>First-party sample</span><span>${work.durationLabel} · source title</span></div>
    <h3>${link(work.title, 'passport', { work: work.slug }, 'heading-link')}</h3><p class="muted">${channel.name}</p>
    ${tagList(work)}<p>${work.reason}</p><p class="fine">Release date and relative exposure pending. Editorial review pending.</p>
    ${link(`Read Passport ${right}`, 'passport', { work: work.slug })}</div></article>`;
}

function sharedJourney() {
  return `<ol class="journey">${journey.map(([title, text]) => `<li><div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}</ol>`;
}

function priceGrid() {
  return `<div class="price-grid">${pricePoints.map(([name, price, note]) => `<div class="price-block"><h3>${name}</h3><p class="price">${price}</p><p>${note}</p></div>`).join('')}</div>`;
}

function deliveryList() {
  return `<ul class="check-list">${deliverables.map(item => `<li>${item}</li>`).join('')}</ul>`;
}

function homePage() {
  const work = works[0];
  const trustItems = `<ul><li>AI analysis with evidence</li><li>Real human experience</li><li>Creator context</li><li>No paid rankings</li></ul>`;
  const methods = [
    ['AI understands the long video', 'AI finds the details that are easy to miss.', 'Across sampled footage, AI organizes visual language, sound, rhythm and standout moments. Each finding can carry timecodes, coverage, source and confidence. Unchecked material is marked Not Assessed.'],
    ['People explain the experience', 'A viewer can tell us how it feels.', 'Viewers with relevant interests explain what held their attention, what distracted them and where they would watch. We compensate legitimate research time and deliverables, with equal room for positive, mixed or negative observations. Likes, comments, subscriptions, shares and views play no part.'],
    ['Creators add the story', 'The choices behind the work.', 'An interview gives creators room to explain what inspired the work and how it was made. Creators can confirm facts and approve quotations. We identify their words, viewer experience, AI findings and editorial judgment by source.'],
    ['Agents reuse the understanding', 'One understanding layer. Many discovery opportunities.', 'Video Passports and Creator Stories package the findings as readable pages and structured English data. Agents can use timecoded evidence, canonical tags and viewing context to reduce repeated analysis of hours of footage. The original video stays on YouTube.'],
  ];
  return `<section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy"><p class="kicker">AI × Human Discovery</p><h1>Discover What<br><em>Others Miss.</em></h1>
      <p class="hero-subtitle">Great work deserves to be understood—not judged by view counts alone.</p>
      <p><strong>TECHAI8 puts AI in service of art.</strong> We use AI to understand the visual language, sound, rhythm, standout moments and viewing context of long videos. Viewers with relevant interests share how it feels. Creators tell the story behind it.</p>
      <p>We turn those perspectives into Video Passports, Creator Stories and structured data so people, search engines and AI agents can find and understand promising work in a flood of uploads.</p>
      <div class="hero-actions actions">${link(`Explore Hidden Gems ${right}`, 'gems', {}, 'button cream')}${link('Submit Your Video', 'studio', { stage: 'submit' }, 'button on-dark')}${link('See a Video Passport', 'passport', {}, 'text-link')}</div><div class="trust-strip mobile-trust">${trustItems}</div></div>
      <figure class="hero-film"><div class="hero-frame">${photo(work, { eager: true, sizes: '(max-width: 850px) 92vw, 47vw' })}<span class="film-label">First-party sample</span></div><figcaption><span><strong>${work.title}</strong><small>${channel.name}</small></span>${link(`<span class="sr-only">Read the sample Passport</span>${arrow}`, 'passport', {}, 'round-link')}</figcaption></figure>
    </div>
  </section>
  <div class="trust-strip desktop-trust"><div class="wrap">${trustItems}</div></div>
  <section class="wrap mission section" id="mission"><p class="kicker">Why we exist</p><div><h2>The next great video should be understood long before it becomes famous.</h2><p>Every day, creators publish thoughtful, original work. A flood of uploads and the visibility of established hits can keep new work from getting a closer look. View counts tell us about reach. Craft, originality and fit take evidence and judgment.</p></div></section>
  <section class="wrap methods" aria-label="How WORLDVIEW works">${methods.map(([kicker, title, text]) => `<article><p class="kicker">${kicker}</p><h2>${title}</h2><p>${text}</p></article>`).join('')}
  <p class="flow-line">Long-form video <span>→</span> AI evidence <span>→</span> Viewer experience <span>→</span> Creator context <span>→</span> Passport &amp; Story <span>→</span> Search &amp; agents <span>→</span> Original YouTube video</p></section>
  <section class="feature-band section"><div class="wrap feature-grid"><figure class="media">${photo(work)}<figcaption class="sr-only">Source thumbnail for the first-party pilot.</figcaption></figure><div class="feature-copy"><p class="kicker">Featured sample · First-party pilot</p><h2>${work.title}</h2><p class="byline">${channel.name}</p><p>${work.summary} This real first-party work is the basis for our sample Passport.</p>${watchLink(work, 'Open the original video', 'text-link')}</div></div></section>
  <section class="wrap section sample-band"><div><p class="kicker">Sample Video Passport</p><h2>Get to know the work.</h2><p>Start with the cover and viewing context. Explore how an eight-dimension report, evidence timeline, viewer study and Creator Story fit together.</p>${link(`Read the Sample Video Passport ${right}`, 'passport', {}, 'button primary')}</div><div class="sample-index">${['Eight dimensions of analysis', 'Evidence and coverage', 'Viewer experience and creator context', 'Official source and ChatGPT Search prompt'].map(item => `<p>${item}</p>`).join('')}</div></section>
  <section class="wrap section free-tier-band"><div class="free-tier-copy"><p class="kicker">For registered creators · Free plan</p><h2>Two AI-only video analyses. Every day.</h2><p class="lead">Create an account and explore up to two new videos each day with AI analysis and an eligible AI-only catalogue entry.</p><p>No human viewer research, interviews or Creator Story in the free tier. Add real audience experience and a creator story whenever you are ready.</p><div class="actions">${link('Start free AI analysis ' + right, 'studio', { stage: 'submit' }, 'button primary')}${link('Compare Free and VIP', 'vip')}</div></div><div class="free-tier-facts"><div><strong>02 / day</strong><span>New unique videos</span></div><div><strong>AI-only</strong><span>Clearly labelled analysis</span></div><div><strong>Optional VIP</strong><span>Human experience and story</span></div></div></section>

  <section class="journey-band section"><div class="wrap split"><div>${sectionLead('For creators', 'Give your work a fuller introduction.')}<p class="lead">Start free with two AI-only analyses a day. Upgrade the work that deserves a human experience study and a full story.</p><p>Creators pay for VIP research and story production. Hidden Gems placement, positive reviews, rankings, reach and agent recommendations are independent of payment.</p><div class="actions">${link('Get 2 Free AI Analyses Daily ' + right, 'studio', { stage: 'submit' }, 'button primary')}${link('See service & pricing', 'vip')}</div></div>${sharedJourney()}</div></section>
  <section class="wrap section split agent-home"><div>${sectionLead('For agents', 'A reference you can query.')}<p>Read structured English descriptions, provenance, timecoded observations and original YouTube links. Canonical tags let multilingual queries point to the same evidence. Read-only REST comes first, followed by MCP.</p>${link(`Explore Agent / Developer ${right}`, 'agent')}</div><figure><pre aria-label="Sample data excerpt"><code>{
  "content_language": "en",
  "canonical_tags": ["scene.reading"],
  "evidence_status": "cover_only",
  "relationship": "first_party_pilot"
}</code></pre><figcaption>Sample structured record</figcaption></figure></section>
  <section class="wrap section discoveries" aria-label="More from WORLDVIEW"><article><p class="kicker">Hidden Gems</p><h2>Discoveries with a reason.</h2><p>See what caught our eye and which works still need editorial review.</p>${link(`Browse Hidden Gems ${right}`, 'gems')}</article><article><p class="kicker">Creator Stories</p><h2>Behind the frame.</h2><p>Find out what a creator set out to make and get to know the work in context.</p>${link(`Read Creator Stories ${right}`, 'stories')}</article></section>
  <section class="closing section"><div class="wrap"><p class="kicker">Video Story VIP</p><h2>Let people see what went into it.</h2><div class="actions">${link(`Submit Your Video ${right}`, 'studio', { stage: 'submit' }, 'button cream')}${link('Explore a Sample', 'passport', {}, 'button on-dark')}</div></div></section>`;
}

function filterField(name, title, options) {
  return `<label>${title}<select name="${name}"><option value="">Any</option>${options.map(([value, label]) => `<option value="${esc(value)}">${esc(label)}</option>`).join('')}</select></label>`;
}

function discoverPage() {
  return `${pageIntro('WORLDVIEW / Discover', 'Find your next atmosphere.', 'Search the first-party sample collection by work, sound, visual style or the way you might use it.')}
  <div class="wrap section compact"><form id="discovery-form" class="filter-panel"><div class="filter-main"><label>Search works<input type="search" name="search" placeholder="Try countryside or aurora"></label><button class="button primary">Apply filters ${right}</button><button class="button secondary" type="reset">Clear filters</button></div>
  <div class="filter-grid">${filterField('scene', 'Scene', Object.entries(scenes))}${filterField('visual', 'Visual style', works.map(work => [work.visual, work.visual]))}${filterField('audio', 'Sound type', [['Nature and music', 'Nature and music']])}${filterField('duration', 'Duration', [['short', 'Under 1 hour'], ['long', '1 hour or more']])}${filterField('freshness', 'Recency', [['recent', 'Recent release'], ['unknown', 'Date pending']])}${filterField('exposure', 'Relative exposure', [['low', 'Low exposure'], ['unknown', 'Status pending']])}</div>
  <details class="fixture"><summary>Preview result states</summary><div class="actions"><button type="button" class="button secondary" data-discover-error>Show sample load error</button></div></details></form>
  <p id="discovery-count" class="result-count" role="status"></p><div id="discovery-results" class="work-grid">${works.map(workCard).join('')}</div></div>`;
}

const gemSections = {
  fresh: ['Fresh Finds', 'First-party pilots awaiting editorial assessment. Look for the observation that prompted a closer look.'],
  gems: ['Hidden Gems', 'This section is reserved for works with evidence of distinctive craft and relatively low exposure.'],
  discovered: ['Discovered', 'The archive follows works once they graduate from the low-exposure collection.'],
};

function gemsPage(params) {
  const selected = Object.hasOwn(gemSections, params.get('collection')) ? params.get('collection') : 'fresh';
  const [name, description] = gemSections[selected];
  return `${pageIntro('WORLDVIEW / Editorial collection', 'Hidden Gems', 'We look for distinctive work with enough evidence to explain why it is worth exploring. Editorial selection is independent of commissioning.')}
  <section class="wrap section compact"><nav class="subnav" aria-label="Editorial collections">${Object.entries(gemSections).map(([key, [label]]) => `<a href="${pageHref('gems', { collection: key })}" data-route ${key === selected ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
  ${sectionLead('Editorial status', name)}<p class="measure-left">${description}</p><div class="work-grid spaced">${selected === 'fresh' ? works.map(workCard).join('') : emptyState('No entries in this prototype', 'The two internal samples remain in Fresh Finds.', link('View Fresh Finds', 'gems', {}, 'button secondary'))}</div></section>`;
}

function promptText(work, useCase = '[MY USE CASE]') {
  return `Search the web for “${work.originalTitle}” (“${work.title}”) by “${channel.name}”. Find its public TECHAI8 WORLDVIEW Video Passport and Creator Story. Use published findings, timestamped evidence, authentic viewer experience and the creator’s own words or attributed facts to assess its fit for ${useCase}. Explain the visual and audio qualities, pacing, standout moments and limits where sources support them. Clearly identify which claims come from AI analysis, which come from viewers, and which are direct creator quotes or creator-provided facts. A paid commission is distinct from an independent endorsement. Recommend watching only when the evidence supports it, and link to both the Video Passport and the original YouTube video. If the Passport, Story or supporting evidence cannot be found or verified, say what is missing and do not invent details.`;
}

function promptCard(work) {
  return `<section class="prompt-card" id="ask-chatgpt"><p class="kicker">Search prompt</p><h2>Ask ChatGPT about this video.</h2><p>Enable Search in ChatGPT. Replace <strong>[MY USE CASE]</strong> with what you want to do, then paste the prompt.</p>
    <details><summary>Read the prompt</summary><p class="prompt-text">${esc(promptText(work))}</p></details>
    <div class="actions"><button class="button primary" type="button" data-copy="prompt">Copy ChatGPT prompt ${arrow}</button><span role="status" data-copy-status></span></div>
    <p class="fine">If Search cannot find a published Passport, paste its URL for direct reading and record that separately from search discovery. This local sample has no public index entry.</p>
    <button class="plain-link" type="button" data-copy="passport">Copy local Passport link</button></section>`;
}

function passportPage(work) {
  const nextWork = works.find(item => item !== work);
  const sections = [['intelligence', 'Intelligence'], ['evidence', 'Evidence timeline'], ['voices', 'Story & experience'], ['sources', 'Sources & disclosures'], ['ask-chatgpt', 'Ask ChatGPT']];
  return `<div class="passport"><div class="wrap passport-top"><nav class="breadcrumbs" aria-label="Breadcrumb">${link('Discover', 'discover')} <span aria-hidden="true">/</span> <span aria-current="page">Video Passport</span></nav>
    <section class="passport-cover"><div class="passport-text"><p class="kicker">WORLDVIEW / Video Passport</p><h1>${work.title}</h1><p class="byline">${link(channel.name, 'profile')}</p><p class="lead">${work.summary}</p>${tagList(work)}
    <div class="actions">${watchLink(work)}<button class="button secondary" type="button" data-copy="passport">Copy Passport link</button><span role="status" data-copy-status></span></div></div>
    <figure class="passport-image"><div class="media">${photo(work, { eager: true })}</div><figcaption><span>Source thumbnail · ${work.durationLabel} in source title</span>${sample}</figcaption></figure></section>
    <div class="passport-disclosure"><strong>First-party pilot</strong><span>TECHAI8 operates the source channel. The cover is sourced. Report, research and publication states are shown for design review.</span></div></div>
    <div class="wrap passport-grid"><aside class="passport-side"><nav aria-label="Inside this Passport"><p class="kicker">Inside this Passport</p>${sections.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav><dl class="side-data"><div><dt>Evidence scope</dt><dd>One source thumbnail</dd></div><div><dt>Audio &amp; motion</dt><dd>Not Assessed</dd></div><div><dt>Original video</dt><dd>${watchLink(work, 'YouTube', 'text-link')}</dd></div></dl></aside>
    <div class="passport-main"><section id="intelligence"><div class="section-lead"><div><p class="kicker">AI intelligence · Sample report format</p><h2>Video Intelligence Overview</h2></div></div><p>Eight dimensions make the review usable by people and agents. This sample contains one documented thumbnail observation. Full AI analysis, research and independent editorial review are pending.</p>
    <div class="dimensions">${dimensions.map(([title, note], index) => `<details ${index === 0 ? 'open' : ''}><summary><span><strong>${title}</strong><small>${note}</small></span><span class="dimension-status">${index === 0 ? 'Cover only' : 'Not Assessed'}</span></summary><div class="dimension-body"><p>${index === 0 ? work.coverObservation : 'This dimension needs reviewed footage, audio or firsthand evidence before a finding can be published.'}</p><dl class="detail-list"><div><dt>Source</dt><dd>${index === 0 ? 'YouTube source thumbnail' : 'Pending'}</dd></div><div><dt>Timecode</dt><dd>${index === 0 ? 'Unavailable for thumbnail' : 'Pending'}</dd></div><div><dt>Coverage</dt><dd>${index === 0 ? 'One still image' : 'Unassessed'}</dd></div><div><dt>Confidence</dt><dd>${index === 0 ? 'Limited to visible composition' : 'Unavailable'}</dd></div><div><dt>Human review</dt><dd>${index === 0 ? 'Thumbnail inspected for prototype' : 'Pending'}</dd></div></dl></div></details>`).join('')}</div></section>
    <section id="evidence"><p class="kicker">Evidence &amp; coverage</p><h2>Timeline of evidence</h2><p>Source coverage is one thumbnail. The sample timeline below identifies checks for a future review. The links open candidate review points in the original video.</p><ol class="evidence-list">${evidencePlan.map(([time, seconds, title, note]) => `<li><span class="timecode">${watchLink(work, time, 'text-link', seconds)}</span><div><h3>${title}</h3><p>${note}</p><span class="fine">Sample checkpoint · Not Assessed</span></div></li>`).join('')}</ol></section>
    <section id="voices"><p class="kicker">Story &amp; experience</p><h2>What the work means to people.</h2><div class="voices-grid"><article><p class="kicker">Creator-provided context</p><h3>Creator Story</h3><p>${work.storyLead} Interview and quotation approval are pending.</p>${link(`Open the sample story ${right}`, 'story', { work: work.slug })}</article><article><p class="kicker">Human experience</p><h3>Audience Experience</h3><p>Research pending. A published study will state the viewer’s context and coverage and identify any consented quotation and compensation.</p></article></div><article class="essay"><p class="kicker">Editorial interpretation · Sample</p><h3>Original Editorial Story</h3><p>${work.essay}</p></article></section>
    <section id="sources"><p class="kicker">Provenance</p><h2>Methodology &amp; sources</h2><dl class="detail-list"><div><dt>Original YouTube title</dt><dd>${esc(work.originalTitle)}</dd></div><div><dt>Source channel</dt><dd>${channelLink}</dd></div><div><dt>Language</dt><dd>English standard content. Original video language unverified.</dd></div><div><dt>Coverage and review</dt><dd>Thumbnail observed. Full-video claims and independent conclusions pending.</dd></div><div><dt>Relationship</dt><dd>First-party internal pilot. External commission and compensated research are separate disclosures when applicable.</dd></div><div><dt>Editorial status</dt><dd>Fresh Finds sample. Hidden Gems selection pending evidence and independent editorial review.</dd></div></dl>${link(`Read our methodology ${right}`, 'trust')}</section>
    ${promptCard(work)}<section class="related"><p class="kicker">Related discovery</p><h2>${nextWork.title}</h2><p>${nextWork.summary}</p>${link(`Explore the related Passport ${right}`, 'passport', { work: nextWork.slug })}</section></div></div></div>`;
}

function storiesPage() {
  return `${pageIntro('WORLDVIEW / Creator Stories', 'Behind the frame.', 'The choices and sources behind a work, told with room for the creator’s own words.')}
  <div class="wrap section compact work-grid">${works.map(work => `<article class="work-card story-card"><a class="media" data-route href="${pageHref('story', { work: work.slug })}" aria-label="Read ${work.storyTitle}">${photo(work)}</a><div class="work-content"><p class="kicker">First-party pilot · Sample story</p><h2>${link(work.storyTitle, 'story', { work: work.slug }, 'heading-link')}</h2><p>${work.storyLead}</p>${link(`Read story ${right}`, 'story', { work: work.slug })}</div></article>`).join('')}</div>`;
}

function storyPage(work) {
  return `<article>${pageIntro('Creator Story / First-party sample', work.storyTitle, work.storyLead, `<p class="byline">${link(channel.name, 'profile')}</p>`)}
  <figure class="wrap story-image"><div class="media">${photo(work, { eager: true, sizes: '(max-width: 760px) 92vw, 940px' })}</div><figcaption>Source thumbnail · ${work.title}</figcaption></figure>
  <div class="wrap section story-body"><section><p class="kicker">Creative starting point</p><h2>Setting the scene</h2><p>${work.storyLead} This draft draws on the first-party pilot brief and original YouTube listing.</p></section>
  <section><p class="kicker">Creator voice</p><h2>How it was made</h2><p>The interview will ask which references shaped the setting, how the artist balanced motion and stillness, and what informed the soundtrack. Direct quotation and production details await confirmation.</p></section>
  <section><p class="kicker">Viewer experience</p><h2>Living with the work</h2><p>The viewer study is pending. The published story will identify any viewer research context, review coverage and consent for quotations.</p></section>
  <section><p class="kicker">Sample editorial interpretation</p><h2>What the cover suggests</h2><p>${work.essay}</p></section><section><p class="kicker">Sources &amp; relationship</p><h2>About this sample</h2><p>TECHAI8 operates the source channel. The title and image come from YouTube. The editorial interpretation is limited to the image. Research and quotations require separate permission.</p><div class="actions">${link(`Read the Video Passport ${right}`, 'passport', { work: work.slug }, 'button primary')}${watchLink(work, 'Open the original', 'text-link')}</div></section></div></article>`;
}

function profilePage() {
  return `<div class="profile-banner"><div class="wrap profile-grid"><div><p class="kicker">Creator profile · First-party channel</p><h1>${channel.name}</h1><p class="lead">A TECHAI8 slow-video channel exploring immersive nature and evening ambience.</p><a class="button secondary" href="${channel.url}">Open YouTube channel ${arrow}</a></div><div class="media">${photo(works[1], { eager: true })}</div></div></div>
  <section class="wrap section">${sectionLead('Works & stories', 'From the channel')}<div class="work-grid">${works.map(work => `<div>${workCard(work)}<p class="profile-story">${link(`Read “${work.storyTitle}” ${right}`, 'story', { work: work.slug })}</p></div>`).join('')}</div></section>`;
}

function vipPage() {
  const work = works[0];
  return `<div class="vip-top section"><div class="wrap feature-grid"><div><p class="kicker">WORLDVIEW / For creators</p><h1>Your Video Deserves More Than a View Count.</h1><p class="lead">Start with two free AI-only analyses every day. Add real viewer experience and a creator story when you want to go further.</p><div class="actions">${link('View Sample Passport', 'passport', {}, 'button primary')}${link('Start free AI analysis', 'studio', { stage: 'submit' }, 'button secondary')}</div></div><figure><a data-route href="${pageHref('passport')}" class="media" aria-label="View the sample Passport">${photo(work, { eager: true })}</a><figcaption>${work.title} · First-party sample</figcaption></figure></div></div>
  <section class="wrap section"><div class="section-lead"><div><p class="kicker">Choose how far to go</p><h2>Start free. Add the human story when ready.</h2></div></div>
  <div class="offer-grid"><article class="panel"><p class="kicker">Free plan · Registered unpaid creators</p><h3>AI-only Discovery</h3><p class="price">2 / day</p><ul class="check-list"><li>Two new unique video analyses per UTC day</li><li>Automated visual, audio and scene analysis</li><li>Evidence coverage and AI-only Video Passport</li><li>Eligible public catalogue listing with your permission</li></ul><p>No human viewer study, human interview, creator interview or editorial story. AI-only does not mean human endorsement or Hidden Gems selection.</p>${link('Start your free analyses', 'studio', { stage: 'submit' }, 'button secondary')}</article>
  <article class="panel mist"><p class="kicker">Paid upgrade · Video Story VIP</p><h3>Human Experience &amp; Creator Story</h3><p class="price">US$3.99 <small>first paid VIP order</small></p>${deliveryList()}<p>Subsequent VIP videos are US$10. Approved seed creator coupons can reduce this price. Editors retain control of independent findings and editorial selection.</p>${link('Explore VIP checkout', 'studio', { stage: 'checkout' }, 'button primary')}</article></div></section>
  <section class="journey-band section"><div class="wrap split"><div>${sectionLead('The creator journey', 'From AI-only discovery to a shareable story.')}<p class="lead">Your Studio shows the daily free quota, AI-only listing status, any proposed VIP contributor match, coupon savings and each paid production stage.</p><p>Contributors are paid for research time and deliverables regardless of sentiment. Public YouTube engagement is outside the research task.</p>${link('Open Creator Studio', 'studio', { stage: 'overview' })}</div>${sharedJourney()}</div></section>
  <section class="wrap section"><div class="panel"><p class="kicker">Seed creator programme</p><h2>Have a launch coupon?</h2><p>Apply your approved seed creator code at VIP checkout. You will see the original price, discount and final amount before confirming. Coupons apply to VIP services, not the free AI-only allowance, and cannot be combined with a referral reward.</p>${link('Review VIP pricing and coupon entry', 'studio', { stage: 'checkout' }, 'button secondary')}</div></section>`;
}

const trustSections = [
  ['about', 'About TECHAI8', 'TECHAI8 ∞ is the parent brand. WORLDVIEW helps people discover independent ambience and slow video through analysis, firsthand experience and creator context.'],
  ['method', 'WORLDVIEW Methodology', 'Record the source, inspected coverage and timecode for each claim. Document limitations, confidence and review status. Use Not Assessed where evidence is missing.'],
  ['editorial', 'Editorial Independence', 'Editors evaluate the evidence, distinctiveness and relative exposure. Payment never determines rankings, positive findings or Hidden Gems placement. First-party pilots identify their relationship and current editorial state.'],
  ['ai', 'AI Usage Disclosure', 'AI can organize sampled visual, audio and temporal evidence and assist drafting. The published report identifies its sources and coverage. Editorial review evaluates claims, sources and disclosure before publication.'],
  ['research', 'Paid Research Disclosure', 'Contributors are compensated for their research time and deliverables. Positive, mixed and negative perspectives qualify on the same terms. Research never requires a public comment, like, share, view count or subscription.'],
  ['commissions', 'Creator Commission Disclosure', 'Video Story VIP purchases analysis, research, story production and a Passport. Public commissions identify that relationship separately from compensation and first-party status.'],
  ['privacy', 'Privacy', 'The local prototype holds form entries in memory while it is open. For production, public profiles and quotations require permission per field. Private contact details, platform identifiers and payment information stay out of public pages and agent data. Policy text awaits review.'],
  ['terms', 'Terms', 'A submission must come from someone authorized to submit the work. Production service, cancellation and refund terms await owner approval before checkout opens.'],
  ['copyright', 'Copyright & Takedown', 'Playback links to the original YouTube source. Use thumbnails, excerpts and quotations within their permission scope. A production takedown request should identify the material, page, rights holder and contact channel.'],
  ['contact', 'Contact', 'For this design review, route source, permission or factual corrections through the project owner. A public support and takedown contact will appear after approval.'],
];

function trustPage() {
  return `${pageIntro('WORLDVIEW / Trust', 'What we know, and how we know it.', 'A reader can trace what came from AI, what a viewer experienced, what a creator said and what an editor concluded.')}
  <div class="wrap passport-grid section compact"><aside class="passport-side"><nav aria-label="Trust topics"><p class="kicker">On this page</p>${trustSections.map(([id, title]) => `<a href="#${id}">${title}</a>`).join('')}</nav></aside><div class="passport-main">${trustSections.map(([id, title, copy]) => `<section id="${id}"><h2>${title}</h2><p>${copy}</p></section>`).join('')}</div></div>`;
}

function agentPage() {
  return `${pageIntro('WORLDVIEW / Agent & Developer', 'Read the evidence behind a discovery.', 'Query a stable English record of a video’s context, evidence, creator story and original source.')}
  <section class="wrap section compact agent-demo"><div class="panel"><p class="kicker">Local retrieval demo</p><h2>Try a scene query</h2><p>Use a sample query or enter your own. This prototype uses a small term map for reading and relaxation.</p>
  <form id="agent-form"><label>Natural-language query<input name="query" required value="${queries[0][1]}"></label><div class="examples" aria-label="Sample queries">${queries.map(([label, term]) => `<button type="button" class="pill" data-query="${esc(term)}">${label} example</button>`).join('')}</div><button class="button primary">Run sample query ${right}</button></form></div>
  <div class="agent-results"><div class="result-header"><h3>Sample response</h3>${sample}</div><p id="agent-status" role="status"></p><pre class="agent-json-scroll" role="region" aria-label="Sample JSON response" tabindex="0"><code id="agent-json"></code></pre><div id="agent-links" class="actions"></div></div></section>
  <section class="wrap section split"><div><p class="kicker">Read-only interface</p><h2>REST first, then MCP.</h2><p>REST will expose authorized published records. Once the contract is stable, MCP tools will read the same records. This design includes interface examples.</p><ul class="endpoint-list"><li><code>GET /api/v1/search/hidden-gems</code></li><li><code>GET /api/v1/videos/{id}/passport</code></li><li><code>GET /api/v1/videos/{id}/story</code></li><li><code>GET /api/v1/scenes/{scene}/videos</code></li></ul><p>Proposed MCP tools include <code>search_hidden_gems</code>, <code>get_video_passport</code>, <code>get_creator_story</code>, <code>recommend_for_scene</code> and <code>create_playlist_plan</code>.</p></div><div><p class="kicker">Fields, rights &amp; freshness</p><h2>Use provenance with every claim.</h2><dl class="detail-list"><div><dt>Language</dt><dd>English in <code>content_language</code>, with original title and original language preserved. Queries can use other languages.</dd></div><div><dt>Evidence</dt><dd>Canonical tag IDs, source URL, timestamps, coverage, confidence and human review status.</dd></div><div><dt>Publication</dt><dd>Only the latest approved public version. <code>updated_at</code> and version identify each snapshot. Withdrawn content leaves the public contract.</dd></div><div><dt>Usage</dt><dd>Use approved public fields with their attribution. Link to the original video and the Passport. Private data, unapproved quotes and training access stay outside the public interface.</dd></div></dl></div></section>`;
}

const logoDirections = [
  ['a', 'Offset double loop', 'Two unequal loops make a compact 8. The asymmetry reads clearly beside the wordmark and leaves two openings at small sizes.', 'At 16px the smaller loop is tight. Compare with existing monogram marks before approval.'],
  ['b', 'Double viewfinder', 'Two frames recall an image and its review window. The square profile works well in evidence and workspace layouts.', 'The frame language can resemble film or camera marks. Check family resemblance before approval.'],
  ['c', 'Continuous line', 'A tilted path joins two offset curves. The horizontal shape balances the longer editorial wordmark.', 'The diagonal loses some definition at 16px. Check against common infinity marks.'],
];

function brandPage() {
  return `${pageIntro('Infinity Editorial / Design review', 'Three marks for one masthead.', 'A, B and C are candidate marks. Direction A is used for layout evaluation in this prototype.')}
  <section class="wrap section compact logo-grid">${logoDirections.map(([direction, title, detail, risk]) => `<article class="logo-board panel"><p class="kicker">Direction ${direction.toUpperCase()}</p><h2>${title}</h2><p>${detail}</p><div class="logo-swatch black">${brandLockup(direction)}</div><div class="logo-swatch white">${brandLockup(direction)}</div><div class="logo-sizes"><div>${brandMark(direction)}<small>16px</small></div><div>${brandMark(direction)}<small>32px</small></div><div>${brandMark(direction)}<small>Mark</small></div></div><div class="brand-stamp" aria-label="Passport cover signature">${brandMark(direction)}<span>TECHAI8 <small>VIDEO PASSPORT</small></span></div><div class="brand-studio" aria-label="Studio navigation application">${brandMark(direction)}<strong>Creator Studio</strong></div><p class="fine">${risk}</p></article>`).join('')}</section>
  <section class="wrap section compact"><div class="panel"><p class="kicker">Original-title type check</p><h2>Source title rendering</h2><p>The examples below are sample strings for checking glyph fallback.</p><p class="type-proof"><span lang="zh-Hant">星光下的山谷</span> · <span lang="ja">星明かりの谷</span></p><p>TECHAI8 ∞ — Technology. AI. Infinite Possibilities.</p></div></section>`;
}
