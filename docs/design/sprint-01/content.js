const channel = {
  name: 'A Living Reverie of Nature',
  url: 'https://www.youtube.com/@ALivingReverieofNature',
};

const scenes = {
  'scene.relaxation': 'Relaxation', 'scene.sleep': 'Sleep', 'scene.reading': 'Reading',
  'scene.focus': 'Focus', 'scene.meditation': 'Meditation', 'scene.large_screen': 'Large-screen ambience',
};

const works = [
  {
    id: 'S2DIbEwcqyc', slug: 'countryside', title: 'Scottish Starlit Countryside',
    originalTitle: 'Find Your Quiet Place 🌙 | 4K Starry Countryside Ambience for Sleep & Reading (3.5 Hours)',
    originalLanguage: null, durationLabel: '3.5 hours', durationBand: 'long', date: null, exposure: null,
    category: 'Fresh Finds', visual: 'Starry countryside', audio: 'Nature and music',
    tags: ['scene.relaxation', 'scene.sleep', 'scene.reading'],
    summary: 'A star-filled countryside, framed for quiet evening viewing.',
    reason: 'The cover sets a warm interior against a vast night sky. The contrast gives us a specific visual idea to investigate in the work.',
    alt: 'Source thumbnail with a starry mountain valley, waterfalls and a firelit room.',
    coverObservation: 'The source thumbnail frames a star-filled valley through an open, firelit room. Cool blues occupy the distance, with warmer tones around the foreground fire.',
    storyTitle: 'A quiet place after dark',
    storyLead: 'A first-party work pairs the idea of a countryside escape with a place to pause at the end of the day.',
    essay: 'The cover places a warm room against a landscape much larger than it. The fire anchors the foreground while a river pulls the eye away toward the hills. What remains to test is whether the moving image keeps that sense of stillness once the soundtrack and transitions enter.',
  },
  {
    id: '8Ldj86ZIUT0', slug: 'northern', title: 'Northern Lights',
    originalTitle: 'Let the World Slow Down 🌌 | 4K Northern Lights & Ocean Ambience (3.5 Hours)',
    originalLanguage: null, durationLabel: '3.5 hours', durationBand: 'long', date: null, exposure: null,
    category: 'Fresh Finds', visual: 'Aurora coast', audio: 'Nature and music',
    tags: ['scene.relaxation', 'scene.large_screen'],
    summary: 'An aurora-lit coast with ocean, ice and a warm foreground.',
    reason: 'The source cover combines icy blues, sea cliffs and firelight. It gives a reason to examine the work as a large-screen setting.',
    alt: 'Source thumbnail showing an aurora, icy coastline, waterfalls and a fireplace.',
    coverObservation: 'The source thumbnail places sea cliffs and an aurora behind a firelit terrace. The foreground warmth offsets the prominent blue coast.',
    storyTitle: 'Stillness at the water’s edge',
    storyLead: 'A first-party work brings the scale of a Nordic coastline into an evening viewing setting.',
    essay: 'The design of the cover gives the eye two distances to work with. Ice and cliffs set the horizon, while a narrow line of fire brings the scene back to the viewer. The video still needs listening and pacing checks before those visual cues can support a viewing recommendation.',
  },
];

const dimensions = [
  ['Visual Identity', 'Color, composition and recurring motifs'],
  ['Audio Identity', 'Nature sound, music and transitions'],
  ['Temporal Experience', 'Rhythm, progression and repeats'],
  ['Artistic Originality', 'Distinctive formal choices'],
  ['Emotional Experience', 'Response in a defined viewing context'],
  ['Scene Suitability', 'Fit and limitations for a particular setting'],
  ['Production Quality', 'Image and audio consistency'],
  ['Discovery Potential', 'Distinctive qualities and relative exposure'],
];

const evidencePlan = [
  ['00:00', 0, 'Opening composition', 'Check the first shot against the cover and record the actual opening sound.'],
  ['10:00', 600, 'Pacing and sound', 'Listen for transitions and note whether motion interrupts a quiet activity.'],
  ['30:00', 1800, 'Continuity over time', 'Check how framing and sound change and whether the excerpt can support a scene-fit claim.'],
];

const journey = [
  ['Create an account & submit', 'Confirm permission and submit up to two new videos per day.'],
  ['Use your free AI-only analyses', 'Receive an AI-only analysis and eligible catalogue entry. No human viewer study or story is included.'],
  ['Upgrade when you are ready', 'Add a real viewer experience, creator interview, Creator Story and editorial article.'],
  ['Use a seed creator coupon', 'Apply an approved campaign code at VIP checkout and see the final price before paying.'],
  ['Review and receive your VIP story', 'Follow the human research, interview, fact review and final Passport delivery.'],
  ['Share & refer', 'A new creator’s first completed paid order unlocks one US$3.99 follow-up VIP video for you.'],
];

const deliverables = [
  'Full eight-dimension AI analysis', 'One honest viewer experience study', 'Creator Story from your interview',
  'Original editorial article', 'Shareable Video Passport', 'Official YouTube link and sharing tools',
  'Copyable ChatGPT Search prompt', 'Structured data for search and agents',
];

const productionSteps = [
  'Payment Confirmed', 'Contributor Assigned', 'Video Experience in Progress', 'Contributor Response Received',
  'Creator Interview Requested', 'Creator Response Received', 'Editorial Draft in Progress', 'Creator Fact Review',
  'Final Quality Review', 'Published and Delivered',
];

const pricePoints = [
  ['First paid VIP video', 'US$3.99', 'Once per creator account; free AI analyses do not use this price.'],
  ['Follow-up video', 'US$10', 'Standard price per subsequent video.'],
  ['Qualified referral', 'US$3.99', 'One follow-up video per qualified referral.'],
];

const queries = [
  ['English', 'Find quiet nature ambience for reading.'],
  ['Chinese', '找一个适合阅读的安静自然氛围视频。'],
  ['Japanese', '読書に合う静かな自然の環境映像を探して。'],
  ['Spanish', 'Busca un ambiente natural tranquilo para leer.'],
];

const readingTerms = /\b(reading|read|leer|lectura)\b|阅读|閱讀|読書/iu;
const relaxationTerms = /\b(relax|relaxation|relajación|calm)\b|放松|放鬆|リラックス/iu;

function findAgentMatches(query) {
  if (readingTerms.test(query)) return works.filter(work => work.tags.includes('scene.reading'));
  if (relaxationTerms.test(query)) return works.filter(work => work.tags.includes('scene.relaxation'));
  return [];
}
