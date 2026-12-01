# WORLDVIEW viewer product baseline

2026-12-01 · Current product requirements for discovery, playback and viewer continuity. Implementation status lives in the [roadmap](../ROADMAP.md). Creator and advertising rules live in the [product and business plan](PRODUCT-AND-BUSINESS-PLAN.md).

## Three core capabilities

1. **AI-mediated Video Discovery.** Viewers describe what they want in the assistant they already use. If it can search and read public pages, it can evaluate works using accessible evidence. The free, signed-out AI Discovery Prompt Generator offers an editable prompt to copy and paste. A visit to WORLDVIEW is optional. Discover and Hidden Gems provide supplementary browsing. The initial release uses no third-party AI integration.
2. **Evidence-backed Video Knowledge.** A Video Passport is the authoritative structured record for one work. Creator Stories explain creative intent from attributed, authorized sources. Passport conclusions document timestamps, scope, provenance, confidence and unassessed areas. AI findings, human audience experience, creator context and independent editorial judgment remain separately attributed. [Passport contract](../engineering/VIDEO-PASSPORT-CONTRACT.md)
3. **Official Viewing Experience.** An AI result can lead to a Passport and the original YouTube watch link. Viewers can also enter the collection directly. Responsive official links are part of the foundation. Optional embed, saving, continuity and TV handoff follow their own validation track.

## AI Discovery Prompt Generator

One natural-language line or one preference is enough. The seven scene parents, sound, motion, duration, device and other details are optional. Users choose **Find within WORLDVIEW** or **Compare across the open web**, then edit and copy the English prompt, which preserves the viewer’s free-form wording. The output requests Passport and Story evidence, verifiable timestamps, source boundaries, missing states and official links. It permits zero matches and asks for a direct Passport URL when public search or page access fails. Copied text leaves the browser only when the user pastes it elsewhere. External AI discovery depends on platform and session access. No recommendation is guaranteed.

The taxonomy organizes prompt options, analysis, Passports, Agent retrieval and suitability. Scene, sound, pace, duration and device are independent dimensions. Large-screen viewing is a device preference.

## Scene taxonomy V1

A scene answers what the viewer wants the work to do. A nature video can fit reading, sleep or shared space if its evidence supports each use. Forest, ocean, rain, snow, aurora and urban night identify settings or motifs. Sound, pace, duration, visible motion and interruptions are separate facets. For nature immersion the purpose is to feel present in a setting, even though settings can also serve as filters. Assign scenes independently of genre, landscape and popularity.

| Canonical parent ID | English label and purpose | Initial child IDs and labels |
|---|---|---|
| `scene.shared_space` | Shared Space · sustain an unobtrusive atmosphere where people come and go | `scene.cafe` Café, `scene.small_bar` Small Bar, `scene.lounge` Lounge, `scene.public_space` Public Space |
| `scene.study_work` | Study & Work · support a sustained individual activity | `scene.reading` Reading, `scene.study` Study, `scene.focus` Focus, `scene.work` Work |
| `scene.meeting_space` | Meeting Space · provide optional background without competing with speech | `scene.meeting_background` Meeting Background, `scene.discussion_ambience` Discussion Ambience |
| `scene.mindful_practice` | Mindful Practice · accompany intentional relaxation or guided movement | `scene.meditation` Meditation, `scene.breathing` Breathing, `scene.yoga` Yoga, `scene.relaxation` Relaxation |
| `scene.bedroom_sleep` | Bedroom & Sleep · wind down or accompany nighttime viewing | `scene.wind_down` Wind Down, `scene.night_ambience` Night Ambience, `scene.sleep` Sleep |
| `scene.short_rest` | Short Rest · make a brief break or nap easy to choose | `scene.nap` Nap, `scene.quiet_break` Quiet Break |
| `scene.nature_immersion` | Nature & Place Immersion · spend time attending to the atmosphere of a place | `scene.nature_observation` Nature Observation, `scene.weather_immersion` Weather Immersion, `scene.nightscape_immersion` Nightscape Immersion |

A work can have several scene assignments. An assessed positive child match rolls up to its parent once. Record rationale, source, scope, confidence and any caveat (for example abrupt audio, speech or bright flashes). Omit unknown suitability from positive filters. Keep IDs stable and version the vocabulary. Map prototypes before publishing: retain the matching IDs above and treat prototype `scene.large_screen` as a display preference to reclassify under a device facet, with no automatic scene assignment. Test aliases and language-independent matches under the [language strategy](LANGUAGE-AND-AGENT-STRATEGY.md). Sleep and meditation describe use cases without health promises. Public and commercial venues need a separate rights review before any claim about authorized public exhibition.

## Playback and device scope

| Scope | Viewer experience | Responsibility |
|---|---|---|
| Web MVP (V1–V2) | Generate a prompt, browse by scene or open a recommended Passport on desktop, phone or tablet. Use **Watch on YouTube** and, where eligible and usable, an official click-to-play embed with a visible YouTube fallback. On a phone, open YouTube and follow its eligible TV workflow. Design a Save control for V3 and show it only when a usable save path exists. | YouTube supplies the player, controls, ads, playback availability and its own device features. WORLDVIEW supplies discovery, context, sharing and the outbound link. |
| First-party account continuity (V3) | Save works, arrange private WORLDVIEW lists, sync scene preferences and reopen saved or explicitly selected items on another supported device. “Recently opened” may describe an approved first-party action. | WORLDVIEW owns the records, consent, access, deletion and cross-device conflict policy. Use first-party item IDs and no YouTube history reads. Signed-out use remains available. |
| Position recovery and TV (Pending Validation, V3/V4) | Assess optional resume from a captured position in an eligible WORLDVIEW session. Test **Open in YouTube** on a phone, Cast or TV-code use in supported YouTube surfaces, compatible AirPlay paths and TV-app fallback. Verify device switch and position recovery by combination. | YouTube documents app-level Cast, companion and code pairing. AirPlay varies by app, OS and receiver. A WORLDVIEW embed, mobile browser, external YouTube session or TV cannot be assumed to expose position or controls to WORLDVIEW. Native iOS, Android, Apple TV and Android TV remain feasibility options. |

Show an external-handoff or unavailable state when continuity is unknown. Prefer a safe reopen at the start when position is unavailable and a user-confirmed resume when validated. Provide an official-link fallback for offline, restricted, private, deleted or embed-blocked states when a source link can still help the viewer. Playback uses authorized official paths only. WORLDVIEW stores no YouTube audiovisual copies and makes no remote control or guaranteed position transfer promise. See [technical validation](../engineering/DEVELOPMENT-AND-DEPLOYMENT-PLAN.md#观众播放与跨设备边界).

Official device documentation checked 2026-11-28 (Asia/Shanghai). [YouTube TV, casting and companion help](https://support.google.com/youtube/answer/7640706?hl=en) · [Apple AirPlay compatibility and setup](https://support.apple.com/en-us/102661)

## Community scope

Phase 1 centers on discovery, playback, sharing, saved items and Creator Stories. Comments, direct messages, feed mechanics and broader social engagement remain deferred exploration. Hidden Gems, paid Creator Studio services, Contributor Portal research and Agent read interfaces retain their roles under the [product and business plan](PRODUCT-AND-BUSINESS-PLAN.md).
