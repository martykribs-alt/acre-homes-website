# acre.homes

Website for **ACRE**, custom homes and major remodels in Eugene, Corvallis and the Willamette Valley. ACRE is the construction brand of **Aspen Custom Ranch Enterprises, LLC** (Oregon CCB #250993).

Static Astro 4 site, hosted on Netlify. Merging to `main` publishes to https://acre.homes.

- **How changes get made and released:** `CLAUDE.md`
- **What has shipped, and how to roll it back:** `docs/RELEASES.md`

## Pages

| Page | File |
| --- | --- |
| Home | `src/pages/index.astro` |
| Bend | `src/pages/bend.astro` |
| Major remodels (Corvallis and Eugene) | `src/pages/remodel.astro` |
| Work | `src/pages/work.astro` |
| Gallery | `src/pages/gallery.astro` |
| How It Works | `src/pages/approach.astro` |
| Idea to Reality | `src/pages/idea-to-reality.astro` |
| About | `src/pages/about.astro` |
| Contact (Netlify form `project-inquiry`) | `src/pages/contact.astro` |
| Book a Call | `src/pages/book.astro` |
| Thank you | `src/pages/thank-you.astro` |

Header and footer: `src/components/`. Shared layout and structured data: `src/layouts/BaseLayout.astro`. Design tokens: `src/styles/`.

Retired 2026 remediation-era pages (`/for-realtors/`, `/foundation-repair-corvallis/`, `/pre-listing-repairs/`) redirect to the home page via `netlify.toml`.

## Running locally

Node 20 or later.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # produces ./dist, the same build Netlify runs
npm run preview   # serves ./dist
```

## Forms

Submissions to the contact form appear in Netlify under Forms for the `acre-homes` project. Email notifications to marty@acre.homes are configured in Netlify, not in this code.
