# TECHAI8 Repository Instructions

## Project and workspace

Work only in `qikezhang/techai8.com` at `/Volumes/xbb-home/github/techai8.com`. The former Documents/GitHub path is a symlink to this workspace. Stop writes if the external volume is unmounted. Keep work on a dedicated feature branch. Before editing, check the real path, Git status (including untracked files), branch, remotes, recent commits and submodule status. Preserve existing work. Avoid destructive cleanup, hard resets, force pushes and overwrites.

TECHAI8 Infinity 8 is the parent brand. WORLDVIEW is the free viewer product for finding slow videos by use case, watching through official YouTube playback and understanding works through evidence-backed Video Passports. Creator Studio handles creator verification, submissions and services. Video Story VIP commissions are per video. Hidden Gems is editorially independent.

## Read before implementation

Start with the [authority map](docs/PROJECT-SPECIFICATIONS.md), [current status](PROJECT-STATUS.md) and [roadmap](docs/ROADMAP.md). Use the [documentation index](docs/README.md) to read the governing documents for the task. In particular, read the [viewer baseline](docs/product/WORLDVIEW-BASELINE.md), [product and commercial rules](docs/product/PRODUCT-AND-BUSINESS-PLAN.md), [language and Agent strategy](docs/product/LANGUAGE-AND-AGENT-STRATEGY.md), [engineering plan](docs/engineering/DEVELOPMENT-AND-DEPLOYMENT-PLAN.md) and, for product design work, the [design plan](docs/design/VISUAL-DESIGN-PLAN.md) and [execution brief](docs/design/VISUAL-DESIGN-EXECUTION-BRIEF.md). Use the [operations plan](docs/operations/COLD-START-OPERATIONS-PLAN.md) for cold-start work. Record conflicts and resolve them against the domain owner in the authority map. Treat archives, Phase 0 audits and prototype fixtures as evidence scoped to their dates.

## Current gate and sequence

Phase 0 is complete. The 2026-11-28 baseline is ready for review. DESIGN-SPRINT-01 has a high-fidelity prototype and local acceptance evidence. Owner sign-off and the scene discovery, playback and device handoff design supplement remain pending. R1 public frontend implementation has yet to start.

1. Consolidate the documentation baseline and define scene discovery and playback.
2. Complete the viewer design supplement and obtain owner sign-off on it and DESIGN-SPRINT-01.
3. Implement R1 engineering and frontend foundations, then R2 accounts and commerce, R3 AI analysis, R4 experience research and stories, R5 Passport publishing, and R6 Agent retrieval. Follow the separate V1–V4 viewer milestones and their dependencies in the [roadmap](docs/ROADMAP.md).
4. Local build isolation, secret ignores, legacy URL regression and preview isolation can proceed in parallel within the production boundary. Verify each phase against its acceptance criteria, diagnose and resolve recoverable failures, and report actual evidence, gaps and rollback steps.

## Product and release boundaries

- WORLDVIEW Phase 1 UI, Passport and standard API/MCP output are English. Agent queries can be in any language and use canonical IDs and tested cross-language retrieval. Preserve authorized original source text and language metadata. Preserve existing zh-Hant/ja URLs until an owner-approved URL-by-URL SEO review. New WORLDVIEW localization, locale routes and hreflang are outside Phase 1.
- Keep viewers free and use official YouTube playback. Follow the product eligibility and quota rules and engineering gates before model work. Keep creator commissions, paid research, first-party pilots and independent editorial selection separately disclosed. Never condition contributor pay on sentiment or YouTube engagement.
- Require explicit approval for production deploys, Cloudflare/DNS changes, production OAuth/Stripe/Supabase changes, real payments, paid API calls and paid research. Record unresolved owner decisions as **Pending Owner Approval** and untested technical proposals as **Pending Validation**. Keep secrets out of source, output and screenshots.
- Preserve historical articles, media, shortcodes, themes and URLs. Scope all tooling to this repository and protect independent applications.

## Channel3 GDrive

Preserve these independent production OAuth files and exact public URLs:

- `static/channel3/index.html` → [OAuth homepage](https://techai8.com/channel3/)
- `static/channel3/privacy/index.html` → [privacy policy](https://techai8.com/channel3/privacy/)

Every Hugo artifact requires the Channel3 build check. Release acceptance and rollback require direct HTTP GET 200 on both exact URLs, on the rollback candidate before selection and on production after restoration. Keep the permissions and privacy disclosures intact. Before proposing changes, confirm the registered Google Cloud Console URLs and current Google verification requirements, and obtain the Channel3 owner's approval. [Channel3 protection](docs/engineering/CHANNEL3-OAUTH-PROTECTION.md)
