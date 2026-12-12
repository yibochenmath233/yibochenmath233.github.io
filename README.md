# Yibo Chen — personal academic homepage

Website: https://yibochenmath233.github.io/

A bilingual Jekyll static site for my academic profile, publications, activities and CV.

## Editing the site

- English home, publications, activities and CV: `_includes/sections/`
- Home page entry (front matter only): `_pages/about.md`
- Chinese home, publications, activities and CV: `_includes/sections/zh/`
- Shared banner: `_includes/profile-banner.html`
- Bilingual navigation labels: `_data/navigation.yml`
- Profile, translations and site metadata: `_config.yml`
- Styling: `assets/css/` and `_sass/`
- Icon classes: `assets/css/icons.css` (local fonts, limited to current and configured optional profile links)
- Banner: responsive WebP files in `images/`
- Language, theme and mobile profile menu: `assets/js/site.js`
- Search metadata: `_includes/seo.html`, `robots.txt`, and the Jekyll sitemap plugin

Both languages are generated in the same static HTML. Language switching is local, with English as the default. Keep the two sets of Markdown content synchronized when updating the website.

GitHub Pages publishes the site. For local development, run `bundle install` and `bundle exec jekyll serve`.

Based on Academic Pages / Minimal Mistakes. Original MIT license retained in `LICENSE`. Third-party icon and font notices are retained in their respective sources.
