# acre.homes release log

Newest first. Every merge to `main` publishes to https://acre.homes and gets a row here.
Rollback: revert the PR on GitHub, or republish an earlier production deploy in Netlify (see `CLAUDE.md`).

| Date (PT) | PR | Commit | Lane | Change |
| --- | --- | --- | --- | --- |
| 2026-12-28 | #54 | ee32a90 | 1 | Retouched two photos on /idea-to-reality/. Requested by Marty. Previous production 5eccff3. |
| 2026-12-28 | #52 | 5eccff3 | 2 | New page /bend/ (custom homes in Bend and Deschutes County: city or county permits, wildfire code, snow load, rock, cost, experience), new /sitemap.xml with a pointer in robots.txt, Bend and Deschutes County added to the service area in structured data, footer link. Local rules rechecked against City of Bend and Deschutes County sources before release. Reviewed as draft #51. Approved by Marty. Previous production a0ff27e. |
| 2026-12-28 | #50 | | 2 | Partners BIM plan page (Draft 0.7): record model is standard when ACRE is general contractor, architect and engineers review it before turnover, equipment list fields set at kickoff and filled in at purchase and installation, RFIs, supplemental instructions, sketches and change orders route back to the model, owner steps added in phases F and G. Approved by Marty. Previous production 6f46d94. |
| 2026-12-28 | #49 | | 2 | Partners BIM plan page (Draft 0.6, web edition 2; Supplement 1 Draft 0.3): scanning through construction with conflicts resolved in the model, work can advance on a tape-verified measurement, general contractor of record signs off on layout, kitchen electrical example rewritten (solved in the model, confirmed on site), before cover defined. Approved by Marty. Previous production 4263f9f. |
| 2026-12-28 | #48 | | 2 | Partners BIM plan page: main plan updated from Draft 0.4 to Draft 0.6, web edition (VDC Field Engineer handoffs in every phase, when field conditions differ, scan to verified work, electrical rough-in example, authorized builder releases work). Kept from the published page: project system by who is general contractor, VDC Field Engineer title, Supplement 1 Draft 0.2. Shorter phone header, one phase per printed page. Approved by Marty. Previous production f1b6926. |
| 2026-12-28 | #47 | | 2 | Partners BIM plan page, Supplement 1 (Draft 0.2): VDC Field Engineer recommends holds, superintendent holds work, builder's authorized lead issues field release (ACRE as GC, or the GC of record on consulting projects); differing field conditions go to the superintendent and Field Engineer before work continues. Approved by Marty. Previous production 401417e. |
| 2026-12-26 | #46 | | 2 | Partners BIM plan page: added How an ACRE Project Is Managed (org position of the model), Supplement 1 VDC Field Engineer (six sections, workflow diagram, three illustrative stills), hub box names the project system (JobTread when ACRE is GC) |
| 2026-12-23 | #45 | | 2 | Homepage rework: Virtual Build headline and hero, shared understanding, named projects with roles, six-step sequence for lots and existing homes, owner's rep and GC services, project record and transfer to another builder, research wording limited to the sample with methods, weekly brief beside the hub, architect path, two clear contact paths. Footer tagline, title, description and sharing image updated. Approved by Marty. Previous production 92c3e25. |
| 2026-12-21 | #44 | | 1 | Added one production GTM container (GTM-M2FD8CLW) for Ads and GA4 to public pages. Excluded the private assessment link, unlisted pages and opt-out visitors. Distinguish successful inquiries, study activity, and phone and booking clicks. Previous production 95ad706. |
| 2026-12-20 | #43 | | 1 | Idea to Reality: heading "Good bones, a long list of problems." becomes "Sentimental value, a long list of problems." (dictated by Marty) |
| 2026-12-20 | #42 | | 1 | Home page: removed "Conceptual illustration, not measured data." from the capacity chart caption (Marty's request; overrides the CLAUDE.md rule that conceptual charts keep their label, for this chart) |
| 2026-12-20 | #41 | | 1 | About page: Aspen paragraph rewritten as dictated by Marty (ranch resort construction and GM, own site development/landscape/masonry company, owner's rep, development manager) |
| 2026-12-20 | #40 | | 1 | Experience page: lede "Every construction project teaches you something." becomes "Jackson Hole, Aspen, Now Bend" (dictated by Marty) |
| 2026-12-20 | #38 | | 2 | Gallery opens on the 3 Creek Ranch covered bridge alone, full width; any filter (incl. All work) shows the grid; bridge alt text corrected. Approved by Marty |
| 2026-12-20 | #39 | | 1 | Gallery: Amangani hillside image removed (not the log residence; per Marty). Log residence now 4 images |
| 2026-12-20 | #37 | | 1 | Gallery: Log residence trimmed from 14 to 4 images (kept aerial at dusk, lodge exterior, great hall, great room, per Marty); hillside image (Amangani residence, not the log home) alt text corrected, filter placement pending |
| 2026-12-20 | #36 | | 2 | Unlisted page /share/acre-method/ for selected recipients: how ACRE compares with design-build (four-page storyboard rebuilt in HTML: delivery model, owner experience, cost record, owner's choice); no site nav, noindex (meta and /share/* header); Print / Save PDF. Approved by Marty |
| 2026-12-18 | #35 | | 2 | /partners/bim-plan/: information hub principle (model + Forma = what is built; JobTread = money and authority; one tag links both); selections specified in the model, signed off in JobTread; plan stamp Draft 0.4. Approved by Marty |
| 2026-12-18 | #34 | | 2 | Unlisted trade partner page /partners/bim-plan/: capabilities sheet (2 pages, rebuilt in HTML) and BIM execution plan (click to reveal by phase); no site nav, noindex (meta and /partners/* header); links to acre.homes and martinkribs.com; Print / Save PDF. Approved by Marty |
| 2026-12-16 | | | 2 | Repositioned as custom home builder serving Oregon: tagline, titles, meta and schema; homepage study band removed (study pages and footer link kept); scan steps reframed to site capture; contact option Major renovation; service area adds Bend and Deschutes County. Approved by Marty |
| 2026-12-06 | #32 | | 1 | /study: assessment preview tag now reads "Visualization Example" (dictated by Marty) |
| 2026-12-06 | #30 | | 2 | Willamette Valley Homeowner Remodeling Study: /study landing page and questionnaire (Netlify Forms: homeowner-study, study-assessment-contact), assessment coordination and booking via the ACRE appointment schedule, /study/assessment continuation link, /study/privacy, homepage study band under the hero, footer link, /m/:batch EDDM QR redirect. Approved by Marty |
| 2026-12-03 | #29 | | 2 | How We Work: VA-017 "A Better Way to Build" video band at top (muted loop, "Play with sound"; 17.3 MB re-encoded to 2.1 MB); page renamed How It Works → How We Work in menu, footer, title and home link (URL stays /approach/). Approved by Marty |
| 2026-12-02 | #28 | | 1 | How It Works: remove the "A process built to take the guesswork out" intro; walkthrough section now opens the page (its heading becomes the H1) |
| 2026-12-02 | #27 | | 2 | How It Works: top section with concept walkthrough video and floor plan (click for larger views) and a finish-level cost slider: construction $500–$800/SF, soft costs/permits/design, contingency ($705K–$1,095K total). Approved by Marty |
| 2026-12-01 | #26 | | 1 | "See my experience" on home page link and About / thank-you buttons |
| 2026-12-01 | #25 | | 1 | About and thank-you pages: "View the Work" button becomes "View Experience" |
| 2026-12-01 | #24 | | 1 | Work page: VA-006 illustration under the intro; menu label Work → Experience; /experience redirects to /work/ |
| 2026-12-01 | #23 | | 1 | Remove "Conceptual illustration" tags from images (home, Work); content rule updated |
| 2026-12-01 | #22 | | 1 | Home page: communication hub diagram opens full screen on click |
| 2026-12-01 | #21 | | 1 | Gallery intro: Jackson Hole to Aspen and the Pacific Northwest |
| 2026-12-01 | #20 | | 1 | Work page: hero text spans full width in two columns, tighter spacing |
| 2026-12-01 | #19 | | 1 | Work page: remove headshot from the hero (it duplicated the About page) |
| 2026-12-01 | #17 | 04ff122 | 2 | Work page: EX-001 "40 Years of Learning" (career chapters, 3 Creek Ranch and Aspen Valley Ranch case studies, career record, Built by ACRE). Approved by Marty. Production deploy `6b0f0abb0feb36b6e017c599` |
| 2026-12-01 | #16 | 2ee4da4 | 2 | Homepage: HP-003 integrated narrative with conceptual visuals VA-001..013. Approved by Marty |
| 2026-12-01 | #14 | | 1 | Add CLAUDE.md operating card, this release log; rewrite README for the current site |
| 2026-11-28 | #13 | ace81fa | n/a | Home page promise 02 heading: "Priced at every step so you stay in control of your project." Production deploy `6b0b93814448522ad24127f8` |
| 2026-11-28 | #12 | e26cd4e | n/a | How It Works step IV heading: you in the conversation |
| 2026-11-28 | #11 | 7409642 | n/a | Budget wording: tracks with the design |
| 2026-11-28 | #10 | 3ceb2cf | n/a | Book a Call made a primary button (contact header, home hero and closing, thank-you) |
| 2026-11-28 | #9 | b5d87e2 | n/a | Add Book a Call page (/book/) |
| 2026-11-28 | #8 | a236918 | n/a | Phone number changed site-wide to 541.286.5416 |
| 2026-11-28 | #7 | 9ec1e1c | n/a | Add Cooper Lane duplex to Work, Gallery and home page |
| 2026-11-28 | #6 | 616e590 | n/a | Home page: Lundy lower-level living room in Behind the Promise |
| 2026-11-28 | #5 | 773131d | n/a | Home page: new images for promises 01 and 02 |
| 2026-11-28 | #4 | 73446a5 | n/a | Fix Studio ADU floor plan circulation |
| 2026-11-28 | #3 | 187ed03 | n/a | How It Works: illustration for each step (AI-generated, process illustrations) |
| 2026-11-28 | #2 | 2e5b2d7 | n/a | Remodel case study: remove interior photos pending reshoot |
| 2026-11-28 | #1 | f54ea6c | n/a | Add Idea to Reality page (remodel and Studio ADU case studies) |
| 2026-11-27 | direct | 4d389e1 | n/a | Home page reframed around customer experience; drop architect-exclusive positioning. First push of the rework to production |
| 2026-11-26 | direct | 7bfa074 | n/a | Contemporary Aspen and Jackson log residences, 3CR panoramas, field photos; captions removed (pushed with 4d389e1) |
| 2026-11-23 | direct | 6d3a5ff | n/a | Gallery page and 3 Creek Ranch portfolio (pushed with 4d389e1) |
| 2026-11-23 | direct | d342ab7 | n/a | Reposition acre.homes as a GC for custom homes and remodels; retire repair pages with 301s (pushed with 4d389e1) |
| 2026-06-25 | direct | 203a14b | n/a | Fix: remove broken sitemap integration |
| 2026-06-25 | direct | e8be3cf | n/a | Initial site, "Property Problem Specialists" (retired) |

Lanes did not exist before 2026-12-01, so earlier rows show n/a. On Nov 28, each PR was merged at Marty's request, which published it.
