const main = document.querySelector('#main');
const masthead = document.querySelector('#site-header');
const footer = document.querySelector('#site-footer');
const live = document.querySelector('#announcement');
let renderedSearch;

const navItems = [['discover', 'Discover'], ['gems', 'Hidden Gems'], ['stories', 'Stories'], ['vip', 'For Creators'], ['agent', 'For Agents']];
const pages = {
  home: ['Home', homePage], discover: ['Discover', discoverPage], gems: ['Hidden Gems', gemsPage],
  passport: ['Video Passport', (_params, work) => passportPage(work)], stories: ['Creator Stories', storiesPage],
  story: ['Creator Story', (_params, work) => storyPage(work)], profile: ['Creator Profile', profilePage],
  vip: ['Video Story VIP', vipPage], studio: ['Creator Studio', studioPage], referral: ['Creator Referral', referralPage],
  contribute: ['Contributor Portal', contributorPage], agent: ['Agent & Developer', agentPage],
  trust: ['Trust & Methodology', trustPage], brand: ['Brand direction review', brandPage], coupons: ['Seed Creator Coupons', couponAdminPage],
};

function currentParams() {
  return new URLSearchParams(location.search);
}

function selectedWork(params = currentParams()) {
  return works.find(work => work.slug === params.get('work')) || works[0];
}

function inNav(page, navPage) {
  const related = { passport: 'discover', profile: 'stories', story: 'stories', studio: 'vip', referral: 'vip' };
  return page === navPage || related[page] === navPage;
}

function header(page) {
  return `<header class="masthead"><div class="wrap header-row">${link(brandLockup(), 'home', {}, 'home-link')}
  <button class="button menu-button" type="button" aria-controls="site-nav" aria-expanded="false" data-menu><span aria-hidden="true" class="menu-icon"></span>Menu</button>
  <nav id="site-nav" class="site-nav" aria-label="Main navigation">${navItems.map(([target, label]) => `<a href="${pageHref(target)}" data-route ${inNav(page, target) ? 'aria-current="page"' : ''}>${label}</a>`).join('')}${link(`Creator Studio ${arrow}`, 'studio', {}, 'button secondary nav-cta mobile-cta')}</nav>
  ${link(`Creator Studio ${arrow}`, 'studio', {}, 'button secondary nav-cta desktop-cta')}</div></header>`;
}

function foot() {
  const trustLinks = [['method', 'Methodology'], ['editorial', 'Editorial Independence'], ['research', 'Paid Research Disclosure'], ['privacy', 'Privacy'], ['terms', 'Terms'], ['copyright', 'Copyright'], ['contact', 'Contact']];
  return `<footer class="site-footer"><div class="wrap"><div class="footer-grid"><div>${link(brandLockup(), 'home', {}, 'home-link')}<p>Technology. AI. Infinite Possibilities.</p></div><nav aria-label="Explore WORLDVIEW"><h2>WORLDVIEW</h2>${link('Discover', 'discover')}${link('Hidden Gems', 'gems')}${link('Creator Stories', 'stories')}${link('For Agents', 'agent')}</nav><nav aria-label="Creator and contributor links"><h2>Creators &amp; contributors</h2>${link('Video Story VIP', 'vip')}${link('Creator Studio', 'studio')}${link('Creator Referral', 'referral')}${link('Contributor Portal', 'contribute')}</nav><nav aria-label="Trust and contact"><h2>Trust</h2>${trustLinks.map(([id, label]) => `<a href="${pageHref('trust')}#${id}" data-route>${label}</a>`).join('')}</nav></div><div class="footer-meta"><span>TECHAI8 ∞ · Local design prototype</span>${link('Review brand directions', 'brand')}</div></div></footer>`;
}

function scrollToFragment() {
  const id = location.hash.slice(1);
  if (!id) return false;
  const section = document.getElementById(id);
  if (!section) return false;
  section.scrollIntoView();
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
  return true;
}

function render(focus = false) {
  const params = currentParams();
  renderedSearch = location.search;
  const page = Object.hasOwn(pages, params.get('page')) ? params.get('page') : 'home';
  const [title, body] = pages[page];
  const work = selectedWork(params);
  masthead.innerHTML = header(page);
  main.innerHTML = body(params, work);
  footer.innerHTML = foot();
  document.title = `${page === 'passport' ? `${work.title} · ` : ''}${title} · TECHAI8 WORLDVIEW Prototype`;
  if (page === 'discover') updateDiscovery();
  if (page === 'agent') updateAgent(queries[0][1]);
  if (!scrollToFragment()) {
    window.scrollTo(0, 0);
    if (focus) {
      const heading = main.querySelector('h1');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
}

function navigate(href) {
  try {
    history.pushState(null, '', href);
    render(true);
  } catch (error) {
    if (error.name !== 'SecurityError') throw error;
    location.assign(href);
  }
}

function openStage(stage, extra = {}) {
  navigate(pageHref('studio', { stage, ...extra }));
}

function updateDiscovery(forceError = false) {
  const form = document.querySelector('#discovery-form');
  const results = document.querySelector('#discovery-results');
  const summary = document.querySelector('#discovery-count');
  if (!form || !results || !summary) return;
  if (forceError) {
    results.innerHTML = emptyState('Results unavailable', 'Sample load error. Retry to read the local collection.', '<button class="button secondary" type="button" data-discover-retry>Retry results</button>');
    summary.textContent = 'Sample loading error';
    return;
  }
  const criteria = new FormData(form);
  const query = criteria.get('search').trim().toLowerCase();
  const matches = works.filter(work => {
    const text = [work.title, work.originalTitle, channel.name, work.visual, work.audio, ...work.tags.map(tag => scenes[tag])].join(' ').toLowerCase();
    return text.includes(query)
      && (!criteria.get('scene') || work.tags.includes(criteria.get('scene')))
      && (!criteria.get('visual') || work.visual === criteria.get('visual'))
      && (!criteria.get('audio') || work.audio === criteria.get('audio'))
      && (!criteria.get('duration') || work.durationBand === criteria.get('duration'))
      && (!criteria.get('exposure') || (work.exposure || 'unknown') === criteria.get('exposure'))
      && (!criteria.get('freshness') || (work.date ? 'recent' : 'unknown') === criteria.get('freshness'));
  });
  summary.textContent = `${matches.length} sample ${matches.length === 1 ? 'work' : 'works'}`;
  results.innerHTML = matches.length ? matches.map(workCard).join('') : emptyState('No works match those filters', 'Try a different term or clear the filters.', '<button class="button secondary" type="button" data-discover-clear>Clear filters</button>');
}

function retryDiscovery() {
  const summary = document.querySelector('#discovery-count');
  summary.textContent = 'Loading sample results…';
  document.querySelector('#discovery-results').textContent = '';
  setTimeout(() => {
    updateDiscovery();
    if (summary.isConnected) {
      summary.tabIndex = -1;
      summary.focus();
    }
  }, 400);
}

function updateAgent(query) {
  const matches = findAgentMatches(query);
  const record = matches.map(work => ({
    id: work.id,
    title: work.title,
    original_title: work.originalTitle,
    original_language: work.originalLanguage,
    canonical_tags: work.tags.map(tag => ({ id: tag, name: scenes[tag] })),
    summary: work.summary,
    source_url: watchURL(work),
    passport_url: pageHref('passport', { work: work.slug }),
    story_url: pageHref('story', { work: work.slug }),
    source: { type: 'youtube_thumbnail', coverage: 'One still image', timecode: null, confidence: 'Limited to visible composition', human_review: 'Thumbnail inspected for prototype' },
    relationship: 'first_party_pilot',
    updated_at: null,
  }));
  document.querySelector('#agent-status').textContent = record.length ? `${record.length} sample ${record.length === 1 ? 'match' : 'matches'} · English response` : 'No matching sample. Try a reading or relaxation example.';
  document.querySelector('#agent-json').textContent = JSON.stringify({ prototype: true, content_language: 'en', results: record }, null, 2);
  document.querySelector('#agent-links').innerHTML = matches.map(work => link(`Read ${work.title} ${right}`, 'passport', { work: work.slug })).join('');
}

function youtubeId(raw) {
  try {
    const url = new URL(raw);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.port) return null;
    const host = url.hostname.toLowerCase();
    const segments = url.pathname.split('/').filter(Boolean);
    let id;
    if (host === 'youtu.be' && segments.length === 1) id = segments[0];
    if (['www.youtube.com', 'youtube.com', 'm.youtube.com'].includes(host)) {
      if (url.pathname === '/watch') id = url.searchParams.get('v');
      if (segments.length === 2 && ['shorts', 'live', 'embed'].includes(segments[0])) id = segments[1];
    }
    return /^[\w-]{11}$/.test(id || '') ? id : null;
  } catch {
    return null;
  }
}

function saveSubmission(form) {
  if (!session.channelVerified) {
    openStage('channel');
    return;
  }
  const { creator, email, video, rights, publicListing } = form.elements;
  const id = youtubeId(video.value.trim());
  const error = document.querySelector('#submission-error');
  const issues = [
    [creator, !creator.value.trim(), 'Enter a creator or channel name.'],
    [email, !email.validity.valid, 'Use an email address such as creator@example.test.'],
    [video, !id, 'Enter a valid YouTube video link.'],
    [rights, !rights.checked, 'Confirm you are authorized to submit the video.'],
  ];
  for (const [field, invalid] of issues) field.setAttribute('aria-invalid', String(invalid));
  const first = issues.find(([, invalid]) => invalid);
  if (first) {
    error.textContent = first[2];
    first[0].focus();
    return;
  }
  if (session.freeVideoIds.has(id)) {
    session.submission = { creator: creator.value.trim(), email: email.value, video: watchURL({ id }), id, listingConsent: Boolean(publicListing.checked) };
    openStage('review', { mode: 'free' });
    return;
  }
  if (freeQuotaRemaining() <= 0) {
    error.textContent = 'You have used both free AI-only analyses today. Your quota resets at 00:00 UTC.';
    return;
  }
  session.freeAnalysesUsed += 1;
  session.freeVideoIds.add(id);
  session.submission = { creator: creator.value.trim(), email: email.value, video: watchURL({ id }), id, listingConsent: Boolean(publicListing.checked) };
  openStage('review', { mode: 'free' });
}

function saveForm(event) {
  const form = event.target;
  switch (form.id) {
    case 'discovery-form':
      event.preventDefault();
      updateDiscovery();
      break;
    case 'agent-form':
      event.preventDefault();
      updateAgent(form.elements.query.value);
      break;
    case 'submission-form':
      event.preventDefault();
      saveSubmission(form);
      break;
    case 'interview-form':
      event.preventDefault();
      session.interview = Object.fromEntries(new FormData(form));
      openStage('production');
      live.textContent = 'Sample interview saved.';
      break;
    case 'fact-form': {
      event.preventDefault();
      session.factReview = Object.fromEntries(new FormData(form));
      const confirmed = Boolean(session.factReview.facts);
      openStage('production', confirmed ? { progress: 'quality' } : { issue: 'facts' });
      live.textContent = 'Sample fact review saved.';
      break;
    }
    case 'coupon-form': {
      event.preventDefault();
      const code = form.elements.code.value.trim().toUpperCase();
      if (code === SAMPLE_SEED_COUPON.code) {
        session.coupon = SAMPLE_SEED_COUPON;
        navigate(pageHref('studio', { stage: 'checkout' }));
      } else {
        document.querySelector('#coupon-error').textContent = 'This sample code is not valid. Check the code or contact the campaign owner.';
      }
      break;
    }
    case 'contributor-form':
      event.preventDefault();
      session.contributor = Object.fromEntries(new FormData(form));
      navigate(pageHref('contribute', { task: 'submitted' }));
      break;
    default:
      break;
  }
}

function localURL(page, params) {
  return new URL(pageHref(page, params), location.href).href;
}

async function copyText(button) {
  const work = selectedWork();
  const kind = button.dataset.copy;
  const sources = {
    prompt: [promptText(work), 'Prompt copied.'],
    passport: [localURL('passport', { work: work.slug }), 'Local Passport link copied.'],
    referral: [localURL('studio', { stage: 'submit', ref: 'SAMPLE-CREATOR' }), 'Sample referral link copied.'],
  };
  const [value, success] = sources[kind];
  const nearby = button.parentElement.querySelector('[data-copy-status]');
  const status = nearby || live;
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = success;
  } catch {
    let field = button.parentElement.querySelector('[data-copy-fallback]');
    if (!field) {
      field = document.createElement('textarea');
      field.dataset.copyFallback = '';
      field.readOnly = true;
      field.setAttribute('aria-label', 'Text to copy');
      button.after(field);
    }
    field.value = value;
    field.select();
    status.textContent = document.execCommand('copy') ? success : 'Text selected. Copy it with your keyboard.';
  }
}

function handleClick(event) {
  const route = event.target.closest('a[data-route]');
  if (route && !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
    event.preventDefault();
    navigate(route.getAttribute('href'));
    return;
  }
  const button = event.target.closest('button');
  if (!button) return;
  const { dataset } = button;
  if (Object.hasOwn(dataset, 'menu')) {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    document.querySelector('#site-nav').classList.toggle('open', open);
  }
  if (Object.hasOwn(dataset, 'workflow')) {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    document.querySelector('#workflow-links').classList.toggle('open', open);
  }
  if (dataset.copy) void copyText(button);
  if (Object.hasOwn(dataset, 'simulateChannelVerification')) {
    const field = document.querySelector('#channel-url');
    if (!field?.value.trim()) {
      live.textContent = 'Enter a sample YouTube channel URL or @handle first.';
      field?.focus();
      return;
    }
    session.channelVerified = true;
    session.channelUrl = field.value.trim();
    const ref = currentParams().get('ref');
    navigate(pageHref('studio', ref ? { stage: 'submit', ref } : { stage: 'submit' }));
    live.textContent = 'Sample channel control verified. No YouTube API call was made.';
  }
  if (Object.hasOwn(dataset, 'removeCoupon')) {
    session.coupon = null;
    navigate(pageHref('studio', { stage: 'checkout' }));
  }
  if (dataset.query) {
    document.querySelector('#agent-form').elements.query.value = dataset.query;
    updateAgent(dataset.query);
  }
  if (Object.hasOwn(dataset, 'fillSubmission')) {
    const { creator, email, video } = document.querySelector('#submission-form').elements;
    creator.value = 'Example Studio';
    email.value = 'creator@example.test';
    video.value = watchURL(works[0]);
  }
  if (Object.hasOwn(dataset, 'discoverError')) {
    updateDiscovery(true);
    document.querySelector('[data-discover-retry]').focus();
  }
  if (Object.hasOwn(dataset, 'discoverRetry')) retryDiscovery();
  if (Object.hasOwn(dataset, 'discoverClear')) {
    const form = document.querySelector('#discovery-form');
    form.reset();
    form.elements.search.focus();
  }
}

window.addEventListener('popstate', () => {
  if (location.search !== renderedSearch) render();
});
document.addEventListener('click', handleClick);
document.addEventListener('submit', saveForm);
document.addEventListener('reset', event => {
  if (event.target.id === 'discovery-form') setTimeout(updateDiscovery, 0);
});
document.addEventListener('keydown', event => {
  const menu = document.querySelector('[data-menu]');
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.click();
    menu.focus();
  }
});
render();
