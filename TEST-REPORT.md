# Redesign verification — 1 November 2026

## Passed

- All 48 existing HTML page paths retained.
- All 48 pages retain their title, meta tags, canonical URL and JSON-LD blocks from the uploaded ZIP.
- All 26 article bodies preserved verbatim inside the new template, including original links, dates and FAQs. Original article headers, breadcrumbs and supplementary sidebar text retained.
- Existing non-homepage anchor IDs retained; original homepage section IDs retained as well.
- CNAME, robots.txt and sitemap.xml unchanged.
- No broken local file links found in the original or redesigned HTML.
- Article JSON-LD parses; one H1 per article; no duplicate article IDs.
- New JavaScript passes Node syntax validation.
- Rebuilding twice produces identical HTML output.
- Chrome browser audit: all 48 pages loaded at widths 320, 390, 768 and 1280 px (192 checks); zero detected horizontal-overflow or broken-loaded-image failures.
- Visually inspected desktop homepage, desktop article, mobile homepage and mobile article; inspected mobile menu and contents disclosure behavior.
- Homepage search for “meldezettel” navigated to the existing search URL and displayed the matching guide.
- Article FAQ anchor and FAQ disclosure opened correctly.
- Analytics rejection dismissed the existing consent prompt. Existing consent implementation retained.

## Scope and limitations

Checks compare the supplied ZIP, not a fresh checkout of the current live GitHub branch. Review changes against the current repository before publishing. Browser checks used Chrome; real-device Safari/Firefox testing and Lighthouse/Core Web Vitals measurement were not performed. External source links and article facts/prices were preserved, not reverified. The existing calculators, comparison logic and checklist scripts were retained; not every calculation or persisted-state scenario was exhaustively retested. Search rankings cannot be guaranteed by a redesign.

The homepage uses the supplied site's existing Vienna photograph and follows the mockup's layout and visual style. It is not a pixel-for-pixel recreation. Existing secondary homepage sections remain below the popular guides so their information stays accessible.

## Deployment status

Not deployed. No GitHub commits pushed, DNS changed or hosting settings modified. The package remains compatible with the existing free GitHub Pages static hosting setup. There are no new paid services or server dependencies.
