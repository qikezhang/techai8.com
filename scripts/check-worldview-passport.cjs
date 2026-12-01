const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Ajv2020 = require('ajv/dist/2020');
const addFormats = require('ajv-formats');

const root = path.join(__dirname, '..');
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const schema = read(path.join(root, 'worldview/schema/video-passport.schema.json'));
const baseline = fs.readFileSync(path.join(root, 'docs/product/WORLDVIEW-BASELINE.md'), 'utf8');
const canonicalScenes = new Set([...baseline.matchAll(/`(scene\.[a-z0-9_]+)`/g)].map(match => match[1]));
canonicalScenes.delete('scene.large_screen');
const media = ['visual', 'audio', 'transcript'];
const schemaCheck = addFormats(new Ajv2020({ allErrors: true })).compile(schema);

function validate(record) {
  assert.ok(schemaCheck(record), JSON.stringify(schemaCheck.errors));
  const { coverage, provenance, evidence, dimensions } = record;
  const duration = record.duration_seconds;
  assert.equal(coverage.duration_seconds, duration);
  assert.equal(record.source_video_url, `https://www.youtube.com/watch?v=${record.source_video_id}`);
  assert.ok(record.canonical_scene_ids.every(id => canonicalScenes.has(id)), 'Unknown scene ID');
  assert.ok(!record.canonical_scene_ids.length || dimensions.scene_suitability.status === 'assessed', 'Scene lacks an assessed finding');

  function bounds(timecode, allowInstant) {
    const { start_seconds: start, end_seconds: end } = timecode;
    assert.ok(duration !== null && end <= duration && (allowInstant ? start <= end : start < end), 'Invalid timecode bounds');
  }

  const analyzed = coverage.analyzed_ranges;
  const gaps = coverage.not_checked_ranges;
  if (coverage.method === 'none') assert.equal(analyzed.length, 0, 'Unanalyzed record contains ranges');
  else assert.ok(analyzed.length > 0, 'Analysis requires a covered range');
  if (duration === null) assert.equal(gaps.length, 0, 'Coverage cannot invent an unknown duration');
  for (const segment of [...analyzed, ...gaps]) bounds(segment.timecode, false);

  // A known duration must be assigned to either covered or unassessed for each modality.
  for (const modality of media) {
    const ranges = [...analyzed, ...gaps].filter(segment => segment.modality === modality).map(segment => segment.timecode);
    ranges.sort((left, right) => left.start_seconds - right.start_seconds);
    let coveredUntil = 0;
    for (const range of ranges) {
      assert.equal(range.start_seconds, coveredUntil, `Gap or overlap in ${modality} coverage`);
      coveredUntil = range.end_seconds;
    }
    if (duration !== null) assert.equal(coveredUntil, duration, `Incomplete ${modality} coverage`);
  }
  if (coverage.method === 'continuous') {
    assert.ok(['visual', 'audio'].every(modality => !gaps.some(segment => segment.modality === modality)), 'Continuous coverage has audiovisual gaps');
  }

  function validateSource(source) {
    if (!source?.url) return;
    const url = new URL(source.url);
    assert.ok(url.protocol === 'https:' && !url.username && !url.password &&
      url.hostname.includes('.') && !/\.(?:local|localhost|internal)$/i.test(url.hostname), 'Nonpublic source URL');
  }

  validateSource({ url: record.creator.channel_url });
  const sources = new Map();
  for (const item of evidence) {
    assert.ok(!sources.has(item.id), `Duplicate evidence ID: ${item.id}`);
    validateSource(item.source);
    if (item.timecode) bounds(item.timecode, true);
    if (item.source.role === 'ai') {
      assert.ok(media.includes(item.modality) && item.timecode, 'AI media observations require a modality and timecode');
      assert.ok(analyzed.some(segment => segment.modality === item.modality
        && segment.timecode.start_seconds <= item.timecode.start_seconds
        && segment.timecode.end_seconds >= item.timecode.end_seconds), 'AI evidence lies outside covered intervals');
    }
    sources.set(item.id, item);
  }
  if (analyzed.length || evidence.some(item => item.source.role === 'ai')) {
    for (const key of ['provider', 'model', 'model_version', 'input_mode', 'created_at']) {
      assert.ok(provenance[key], `AI analysis requires provenance.${key}`);
    }
  }
  assert.ok(Date.parse(provenance.source_checked_at) <= Date.parse(record.updated_at), 'Source check is after the update');
  if (provenance.created_at) assert.ok(Date.parse(provenance.created_at) <= Date.parse(record.updated_at), 'Analysis is after the update');

  function refs(section) {
    return section.evidence_refs.map(id => {
      assert.ok(sources.has(id), `Unknown evidence ID: ${id}`);
      return sources.get(id);
    });
  }
  for (const finding of Object.values(dimensions)) {
    const supporting = refs(finding);
    if (finding.status === 'assessed') {
      assert.ok(supporting.some(item => item.source.role !== 'unverified'), 'Assessed finding lacks attributable evidence');
      assert.ok(finding.confidence, 'Assessed finding lacks confidence');
    } else {
      assert.equal(finding.confidence, null, 'Unassessed finding cannot carry confidence');
      assert.ok(finding.limitations.length, 'Missing or unverified finding needs a limitation');
    }
  }
  const narratives = [
    [record.creator_story, 'creator'],
    [record.audience_experience, 'human'],
    [record.editorial_review, 'editorial'],
  ];
  for (const [section, role] of narratives) {
    const related = refs(section);
    validateSource(section.provenance);
    if (section.status === 'published') {
      assert.equal(section.provenance?.role, role, 'Incorrect narrative attribution');
      assert.ok(related.some(item => item.source.role === role), 'Narrative lacks attributable evidence');
    }
  }
  if (['sample', 'published'].includes(record.creator_story.status)) {
    for (const field of ['title', 'body', 'canonical_url', 'provenance']) assert.ok(record.creator_story[field], `Story requires ${field}`);
  }
  if (record.publication_status === 'published') {
    assert.equal(record.review_status, 'reviewed');
    assert.notEqual(record.creator_story.status, 'sample');
  }
}

if (process.argv[2] === '--private-report') {
  assert.equal(process.argv.length, 4, 'Supply one private Passport file');
  const record = read(process.argv[3]);
  validate(record);
  assert.equal(record.publication_status, 'private');
  assert.equal(record.review_status, 'reviewed');
  assert.equal(record.coverage.method, 'sampled');
  assert.ok(record.evidence.some(item => item.source.role === 'ai' && item.review_status === 'reviewed'));
  assert.ok(Object.values(record.dimensions).every(finding => finding.review_status === 'reviewed'));
  console.log('Private Passport schema and evidence checks passed.');
  process.exit(0);
}

const source = read(path.join(root, 'worldview/data/worldview/passports/northern.json'));
validate(source);
for (const filename of process.argv.slice(2)) {
  const generated = read(filename);
  validate(generated);
  assert.deepEqual(generated, source, 'Built JSON drifted from the Passport source');
}

// A synthetic ten-second record exercises the assessed branch without creating a public finding.
const assessed = structuredClone(source);
assessed.duration_seconds = assessed.coverage.duration_seconds = 10;
assessed.coverage.method = 'sampled';
const segment = (modality, start_seconds, end_seconds) => ({ modality, timecode: { start_seconds, end_seconds } });
assessed.coverage.analyzed_ranges = [segment('visual', 0, 4)];
assessed.coverage.not_checked_ranges = [segment('visual', 4, 10), segment('audio', 0, 10), segment('transcript', 0, 10)];
Object.assign(assessed.provenance, {
  provider: 'Test only', model: 'Synthetic', model_version: '0', input_mode: 'video_attachment', created_at: assessed.updated_at,
});
assessed.evidence.push({
  id: 'ev_test', ...segment('visual', 1, 3), observation: 'Synthetic test evidence.',
  source: { role: 'ai', label: 'Synthetic QA', url: null }, review_status: 'not_reviewed',
});
Object.assign(assessed.dimensions.visual_identity, { status: 'assessed', evidence_refs: ['ev_test'], confidence: 'low' });
validate(assessed);

const invalidCases = [
  [value => delete value.dimensions.audio_identity, /audio_identity/],
  [value => { value.evidence[0].source.role = 'anonymous'; }, /enum/],
  [value => { value.creator.email = 'private@example.test'; }, /additionalProperties/],
  [value => { value.canonical_scene_ids = ['scene.large_screen']; }, /Unknown scene/],
  [value => { value.evidence[1].timecode.end_seconds = 5; }, /outside covered/],
  [value => { value.evidence[1].timecode.end_seconds = 11; }, /timecode bounds/],
  [value => { value.coverage.not_checked_ranges[0].timecode.start_seconds = 3; }, /overlap/],
  [value => { value.dimensions.visual_identity.evidence_refs = ['ev_missing']; }, /Unknown evidence/],
  [value => { value.provenance.model = null; }, /provenance.model/],
  [value => { value.dimensions.audio_identity.confidence = 'high'; }, /cannot carry confidence/],
  [value => { value.evidence.push(value.evidence[1]); }, /Duplicate evidence/],
];
for (const [mutate, expected] of invalidCases) {
  const invalid = structuredClone(assessed);
  mutate(invalid);
  assert.throws(() => validate(invalid), expected);
}
console.log(`Passport schema and cross-field contract passed, including ${invalidCases.length} negative tests.`);
