# Origin-Country Relocation Guide Template Playbook

Use [`templates/origin-country-guide.json`](templates/origin-country-guide.json) to publish new high-intent origin-country guides (e.g., Moving to Austria from the USA, UK, India, Canada, Australia, Germany) in under 10 minutes with full **Viennese Modern Editorial** styling, JSON-LD structured data, and zero-emoji compliance.

## Quick Launch Steps

1. **Copy the template** into `content/articles/`:
   ```powershell
   Copy-Item templates/origin-country-guide.json content/articles/moving-to-austria-from-usa.json
   ```
2. **Replace all `{{PLACEHOLDERS}}`** using verified primary Austrian government & embassy sources:
   - `{{COUNTRY_NAME}}`, `{{COUNTRY_SLUG}}`, `{{COUNTRY_DEMONYM}}`
   - `{{ISO_DATE}}` (e.g. `2026-12-16`) and `{{DISPLAY_DATE}}` (e.g. `16 December 2026`)
   - `{{VISA_FREE_OR_EMBASSY}}`, `{{PRIMARY_PERMIT_NAME}}`, `{{LEGALIZATION_TYPE}}` (Hague Apostille vs. full diplomatic legalization)
   - `{{TAX_TREATY_STATUS}}`, `{{PENSION_AGREEMENT_NOTE}}`, `{{DRIVING_LICENSE_DETAILS}}`, `{{AUSTRIAN_EMBASSY_URL}}`
3. **Check SEO title & description limits** enforced by `scripts/test.mjs`:
   - `<title>`: `<= 62` characters
   - `<meta name="description">`: `105–165` characters
4. **Register the new guide** in:
   - `assets/js/articles.20260902-2041.js` (add catalog object so it appears in `blog.html` and related-guide widgets)
   - `sitemap.xml` (add `<url><loc>https://liveinaustria.com/articles/moving-to-austria-from-<slug>.html</loc>...</url>`)
   - Link to it from at least 2 existing pages (e.g., `start-here.html` and `articles/residence-permits-austria.html`) so there are zero orphan pages.
5. **Build, verify, and package**:
   ```powershell
   node scripts/build.mjs
   node scripts/test.mjs
   node scripts/package.mjs
   ```
