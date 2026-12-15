# MIMCareers.com — Website Files

Built December 15, 2026, from the approved visual preview
(`../MIMCareers-Visual-Preview-2026-12-15.html`) and the Dec 17 website
package copy (`../Dec17-Website-Package-DRAFT-2026-12-15.md`).
**Status: DRAFT — FOR ANDREW'S APPROVAL. Not yet uploaded anywhere.**

## What's built

| File | What it is |
|---|---|
| `index.html` | Home — full copy: launch banner, hero, Train → Practice → Certify, featured phlebotomy card, career directory preview, Why MIM, open houses, homepage FAQ, closing interest-list band |
| `phlebotomy.html` | Phlebotomy program page — full copy: at-a-glance table, how the program works, 8 modules, launch-week schedule, what's included, clinical-hours section with honest limits, certification in plain language, requirements, tuition placeholder, how to join, 10-question FAQ, interest-list form |
| `careers.html` | Explore Careers — starter content: the eight NHA career cards + "Not sure yet / Other" (incl. CNA, EMT, community health worker) |
| `about.html` | About MIM Careers — starter content |
| `resources.html` | Resources / FAQs — starter content: certification explained, clinical experience explained, cost information, open houses, common questions |
| `contact.html` | Contact & Get Updates — general career interest form (multi-career selection, stage, location, preferred format, separate marketing opt-in) |
| `privacy.html` | Placeholder page — "This page is being prepared." No legal text yet |
| `terms.html` | Placeholder page — same |
| `refund-policy.html` | Placeholder page — same |
| `accessibility.html` | Placeholder page — same |
| `styles.css` | One shared stylesheet (MIM palette, Baloo 2 / Nunito, phone-first responsive) |
| `script.js` | Small shared script (smooth-scroll for in-page anchors; FAQs use native `<details>`) |

Design carried over from the approved preview: navy #082C50, teal #008B8B,
yellow #FFD23F, sky #D6EDFF, coral/purple accents. Every page has the real
header/nav/footer with working links between pages. Photo spots are labeled
placeholder blocks for real MIM photos; the logo is a labeled text-lockup
placeholder. The only call to action anywhere is **"Join the January 25
Interest List."** There are no prices and no enrollment/checkout anywhere;
tuition appears only as "To be announced — pending approval" with the blank
itemized table on the phlebotomy page.

## What must happen before launch

1. **Andrew's approval** of the package, then his decisions:
   - **Tuition figures** — regular tuition, introductory discount (amount,
     savings, deadline, terms), deposit, payment-plan terms, whether the NHA
     exam fee is included or separate, materials in or out. These fill the
     blank table on `phlebotomy.html`.
   - **Role names and the executive project plan / committee charters**
     (separate from these site files).
2. **Domain + hosting** — confirm MIMCareers.com is registered and who
   controls it; choose hosting; upload this `site/` folder; point the domain;
   confirm HTTPS/SSL works.
3. **Form endpoints** — both forms (phlebotomy interest list on
   `phlebotomy.html`, general career interest on `contact.html`) are marked
   in the HTML with `<!-- FORM ENDPOINT: connect to Kit/form handler before launch -->`
   and currently submit nowhere. Connect them to Kit (per the blueprint) or
   the chosen form handler, set up the confirmation screen + confirmation
   email + admissions notification, and test a real submission end to end.
4. **Official logo file** — replace the text-lockup placeholder in every
   page header with the approved MIM logo (web-ready file).
5. **Real photos** — replace every labeled photo-placeholder block with
   MIM's own photos (learners, FDA lab/classroom, open house), with
   permission/releases for everyone pictured. No stock photos.
6. **Written lab confirmation** — Frederick Douglass Academy / Labcorp lab
   use must be confirmed in writing before the site names the lab without
   the "planned, subject to confirmed approval" wording; the same applies to
   the clinical-partner pipeline behind the clinical-hours language.
7. **Approved program facts** — total course hours/length, class size,
   minimum age, materials/practice kit, session locations and times: the
   "TO BE CONFIRMED" items on `phlebotomy.html` get filled from the clinical
   lead's approved facts sheet.
8. **Legal page text** — full Privacy Policy, Terms of Use, Refund &
   Cancellation Policy (approved before any payment is ever taken), and the
   Accessibility statement replace the four placeholder pages.
9. **Verified contact details** — MIM Careers email/phone for the footer and
   advisor contact.
10. **Final QA** — test every page and link on phone and desktop, test both
    forms, check accessibility basics, then publish (blueprint target:
    test and publish December 22–23, 2026; leadership GO/NO-GO January 22,
    2027; first cohort January 25, 2027).
