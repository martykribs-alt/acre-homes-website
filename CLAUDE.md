# acre.homes: instructions for Claude sessions

Read this first. It is the operating card for the acre.homes website. Do not duplicate the Notion standards here; fetch them.

## What this repository is

- **Production source for https://acre.homes.** Astro 4 static site, vanilla CSS.
- **Netlify project `acre-homes`** (site ID `6800d9bd-ceba-40ea-bc0d-781cef9ddb45`) builds `main` automatically: `npm run build` → `dist`, Node 20 (see `netlify.toml`).
- **Merging to `main` publishes.** There is no separate deploy step. Every pull request also gets a Netlify deploy preview at `https://deploy-preview-<PR#>--acre-homes.netlify.app`.
- Contact form: `src/pages/contact.astro`, Netlify Forms, form name `project-inquiry`.

## Not sources of truth

These look like the site but are superseded. Never build from or deploy them.

- Claude artifact "acre.homes preview (Nov 23 rework)". Stale preview from the first rework session.
- `~/ACRE Homes` on Marty's MacBook Air. A Nov 26 static-HTML package that was never deployed. Its image inventory (`gallery/inventory.json`, 733 screened images with source paths) is useful as a photo library only.

## Canonical references (Notion; fetch current versions)

- ACRE Creative & Editorial System v0.1: https://app.notion.com/p/429ca0b347c981049124f4cae37cd7c6
- Publishing SOP, Claude & Netlify: https://app.notion.com/p/429ca0b347c9815db813f6a4e6449458
- ACRE Website Production, Claude Skill v1.0: https://app.notion.com/p/429ca0b347c9812e8bd7c6a43e01606e
- ACRE Design System: https://app.notion.com/p/3b0ca0b347c981b1860eed76c7a96008
- Current brief, Homepage 001: https://app.notion.com/p/429ca0b347c981eeadd5d9e0a6b1adb5

## Release lanes (ruled by Marty, 2026-12-01)

**Lane 1, small fixes.** Typos, contact details, broken links, a heading or sentence Marty dictates, an image swap he names. Marty's request is the approval.

1. Branch from `main`, make the change, `npm run build` must pass.
2. Open a PR, squash-merge it, delete the branch.
3. Verify the live page (`curl -s https://acre.homes/<path> | grep "<new text>"`).
4. Add a row to `docs/RELEASES.md` (in the same PR where possible).

**Lane 2, editorial work.** New pages, homepage rework, new sections, new claims, design changes, anything under a Notion brief.

1. Branch, build, open a PR. Do not merge.
2. Share the deploy preview and a review packet (brief version, changed files, screenshots, tests, claim and asset gaps, deviations).
3. Merge only after Marty's explicit approval of the reviewed revision. Then verify live and log it.

When unsure which lane applies, use Lane 2.

## Creative Artifact Library (Google Drive)

Creative resources for briefs: retrieve by artifact ID when implementing an approved Notion brief.

- Library: https://drive.google.com/drive/folders/1jH7z85e0G8iwe6EI8PeYjGP7uLKl0Hnk
- Index and production guide (00): https://docs.google.com/document/d/1Px1V7DZosq18GFE8WbEmk6KsNQ6RNcyg0Bqkdwr9WFU/edit
- ID prefixes: HP homepage concepts, ED editorial features, VC visual communication, ID interactive demonstrations, CE customer experience, RE research and evidence, CO commercial offerings. `08 — Visual Assets` holds cleared imagery only.

How to use it:

- Preserve each artifact's substance, emotional intent, visual storytelling and interactive concept. Layout can change; the idea can't be silently dropped.
- Artifacts are resources, not templates, approvals or strategic constraints. Notion holds the approved brief and wins on copy. If an artifact and the brief disagree, raise it in the review packet.
- Track status: exploratory, selected for preview, approved for release, published, superseded. Add revisions; never overwrite an artifact.
- Conceptual figures stay labeled as conceptual. Evidence figures need their original source checked before release, not an AI summary of them.
- Storing an artifact in the library does not authorize publishing it. Editorial work from the library is Lane 2.

## Content rules that apply to every change

- Phone 541.286.5416 (`tel:+15412865416`), email marty@acre.homes, Oregon CCB #250993.
- Visualization is an ACRE service delivered through ACRE's own resources and qualified specialists. Never name CRAYDL or any other provider.
- No blanket budget or schedule guarantees in new copy.
- Label AI-generated or illustrative images as illustrations, never as client projects.
- Photo rights still need confirming before new public use of the 2019 Skalko set and the AVR shoot.

## Working mechanics

```bash
git clone --depth 1 https://github.com/martykribs-alt/acre-homes-website
npm install && npm run build          # must pass before any PR
git -c push.negotiate=true push -u origin <branch>
# gh's GraphQL commands (gh pr create / gh pr merge) are blocked in Claude sessions; use REST:
gh api repos/martykribs-alt/acre-homes-website/pulls -f title='...' -f head='<branch>' -f base='main' -f body='...'
gh api -X PUT repos/martykribs-alt/acre-homes-website/pulls/<PR#>/merge -f merge_method=squash
gh api -X DELETE repos/martykribs-alt/acre-homes-website/git/refs/heads/<branch>
```

The session needs GitHub access to this repository (attach it when the session starts). Previews and production status: Netlify MCP `get-project` on the site ID above.

## Rollback

- Preferred: revert the PR on GitHub ("Revert" button on the merged PR), then merge the revert PR. Netlify republishes the prior state in about a minute.
- Fast path in Netlify: Deploys → pick the previous production deploy → "Publish deploy". Then revert in git so `main` matches what is live.

## Release log

`docs/RELEASES.md`, newest first. Every merge to `main` gets a row.
