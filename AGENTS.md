# TECHAI8 Repository Instructions

## Project and workspace

Work only in `qikezhang/techai8.com` at `/Volumes/xbb-home/github/techai8.com`. The former Documents/GitHub path is a symlink to this workspace. Stop writes if the external volume is unmounted. Keep work on a dedicated feature branch. Before editing, check the real path, Git status (including untracked files), branch, remotes, recent commits and submodule status. Preserve existing work. Avoid destructive cleanup, hard resets, force pushes and overwrites.

TECHAI8 Infinity 8 is the parent brand. WORLDVIEW is the free AI-first slow-video discovery and understanding product. Viewers use their own AI, optionally with a copied Discovery Prompt. Passport and Creator Stories publish authorized evidence; viewing uses official YouTube. Creator Studio handles creator verification, submissions and services. Video Story VIP commissions are per video. Hidden Gems is editorially independent.

## Read before implementation

Start with the [authority map](docs/PROJECT-SPECIFICATIONS.md), [current status](PROJECT-STATUS.md) and [roadmap](docs/ROADMAP.md). Use the [documentation index](docs/README.md) to read the governing documents for the task. In particular, read the [viewer baseline](docs/product/WORLDVIEW-BASELINE.md), [product and commercial rules](docs/product/PRODUCT-AND-BUSINESS-PLAN.md), [language and Agent strategy](docs/product/LANGUAGE-AND-AGENT-STRATEGY.md), [engineering plan](docs/engineering/DEVELOPMENT-AND-DEPLOYMENT-PLAN.md) and, for product design work, the [design plan](docs/design/VISUAL-DESIGN-PLAN.md) and [execution brief](docs/design/VISUAL-DESIGN-EXECUTION-BRIEF.md). Use the [operations plan](docs/operations/COLD-START-OPERATIONS-PLAN.md) for cold-start work. Record conflicts and resolve them against the domain owner in the authority map. Treat archives, Phase 0 audits and prototype fixtures as evidence scoped to their dates.

## Current gate and sequence

Phase 0 and DESIGN-SPRINT-01 are preserved baseline evidence. The AI-first local vertical slice may proceed independently of design release sign-off and device handoff. See [current status](PROJECT-STATUS.md) and [roadmap](docs/ROADMAP.md).

1. P0 ships the local Discovery Prompt, primary homepage CTA and shared Passport/Story contract.
2. P1 validates a first-party long-video analysis in an isolated internal Antigravity workflow. A verified input route, rights, quota and output QA gate any real run or public claims. Keep production customer analysis separate.
3. P2 prepares the public knowledge layer. Owner approval gates publication of any actual sample and deployment.
4. P3 measures real external AI discovery in authorized human sessions. Separate search discovery, direct URL reading, prior model knowledge and blocked access.
5. P4 adds Creator Studio eligibility and per-video services. P5 evolves the same public data contract into REST/MCP. Viewer V1–V4 remains the separate browsing and playback track.

## Product and release boundaries

- WORLDVIEW Phase 1 UI, Passport and standard API/MCP output are English. The Discovery Prompt uses one English template and preserves the viewer’s own text. Agent queries can be in any language and use canonical IDs and tested cross-language retrieval. Preserve authorized original source text and language metadata. Preserve existing zh-Hant/ja URLs until an owner-approved URL-by-URL SEO review. New WORLDVIEW localization, locale routes and hreflang are outside Phase 1.
- Keep viewers free and use official YouTube playback. Follow the product eligibility and quota rules and engineering gates before model work. Keep creator commissions, paid research, first-party pilots and independent editorial selection separately disclosed. Never condition contributor pay on sentiment or YouTube engagement.
- Require explicit approval for production deploys, Cloudflare/DNS changes, production OAuth/Stripe/Supabase changes, real payments, paid API calls and paid research. Record unresolved owner decisions as **Pending Owner Approval** and untested technical proposals as **Pending Validation**. Keep secrets out of source, output and screenshots.
- Preserve historical articles, media, shortcodes, themes and URLs. Scope all tooling to this repository and protect independent applications.

## Channel3 GDrive

Preserve these independent production OAuth files and exact public URLs:

- `static/channel3/index.html` → [OAuth homepage](https://techai8.com/channel3/)
- `static/channel3/privacy/index.html` → [privacy policy](https://techai8.com/channel3/privacy/)

Every Hugo artifact requires the Channel3 build check. Release acceptance and rollback require direct HTTP GET 200 on both exact URLs, on the rollback candidate before selection and on production after restoration. Keep the permissions and privacy disclosures intact. Before proposing changes, confirm the registered Google Cloud Console URLs and current Google verification requirements, and obtain the Channel3 owner's approval. [Channel3 protection](docs/engineering/CHANNEL3-OAUTH-PROTECTION.md)
