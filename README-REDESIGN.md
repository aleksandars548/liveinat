# LiveInAustria redesign

This is a separate, unpublished working copy of the uploaded GitHub Pages site. No live site, DNS, GitHub repository or hosting settings have been changed.

## Free hosting

The website still consists of ordinary HTML, CSS, JavaScript and local images. It needs no paid service, database, subscription, runtime or third-party font. The existing CNAME, robots.txt and sitemap.xml are preserved. Continue using the same GitHub Pages repository and branch/folder settings.

The HTML pages in the project root are ready to serve. `dist/` can alternatively be generated as a clean static deployment directory. The `.openai` file is only for local preview; it does not migrate hosting to Sites.

## Updating articles

- Shared article layout: `templates/article.html`
- Shared header and footer: `templates/header.html`, `templates/footer.html`
- Article sources: `content/articles/<existing-slug>.json`
- Design: `assets/css/design.css`
- Mobile navigation: `assets/js/design.js`

Each article JSON stores the original head metadata, title/byline block, breadcrumbs, article HTML and original scripts. Edit its `content` field for article text and `header` / `head` for title, description or dates when deliberately updating them. Use a JSON-aware editor so quotes inside HTML remain escaped. Existing anchor IDs and filenames should stay stable. Layout changes belong in the template, not each generated page.

Run from the project folder with Python 3 (standard library only):

```
python3 scripts/build.py
python3 scripts/test.py
python3 scripts/package.py
```

The build writes ready-to-host article HTML. Readers and search engines receive full content, navigation and the table of contents without needing JavaScript. Existing search/filter, checklist, calculators, comparisons and analytics-consent scripts are retained.

For a new article, copy a source JSON, change its content/metadata/URL, then add its entry to the existing article index (`assets/js/articles.20260902-2041.js`) and sitemap. The regression test's expected article count should be updated when adding articles intentionally.

## Before publishing

1. Keep the original ZIP as rollback backup and work on a separate branch.
2. Review the homepage, an article, search and mobile menu locally.
3. Run the regression test with the original extracted site path as its optional argument for a before/after SEO and URL comparison.
4. Review the changes against the current GitHub repository in case the live site has changed since this ZIP was exported.
5. Publish the generated root files through the existing GitHub Pages flow when ready. Do not change the domain or Pages settings. To undo, revert the publishing commit.

No automatic publishing workflow has been added. No live deployment was attempted.

## Design notes

The layout follows the supplied government-inspired references: navy navigation, Austrian flag branding, pale-blue hero, blue line icons, task cards, guide lists and a two-column article layout with mobile contents disclosure. It reuses the supplied site's Vienna photograph rather than adding an externally hosted image. The independent-site disclosure remains explicit. Original substantive article wording and source-check dates have not been updated or newly fact-checked.
