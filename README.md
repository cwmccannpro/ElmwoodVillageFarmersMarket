# Elmwood Village Farmers Market — Website

A fast, responsive, producer-only farmers market site. No build step, no framework —
open `index.html` in a browser, or host the folder anywhere static files can live
(Netlify, GitHub Pages, shared hosting, etc.).

## How to update the site (the 3 files that matter)

| To change… | Edit this file |
|---|---|
| **Season dates, hours, application open/closed, email, socials** | `js/config.js` |
| **Vendors** (add/remove/edit, categories, featured) | `js/vendors-data.js` |
| **News posts** | `js/news-data.js` |

Everything else updates automatically. Season dates and hours appear in the header
chip, hero, about page, footer, contact page, and application page — all read from
`js/config.js`, so there is exactly **one** place to change them and nothing goes
stale. The footer copyright year is computed automatically.

### Starting a new season
Open `js/config.js` and change `seasonYear`, `seasonStart`, `seasonEnd`. Done.

### Opening/closing vendor applications
In `js/config.js` → `applications`: flip `open` to `true`/`false`, update `year`
and the headline text, and set `formUrl` (and `communityFormUrl`) to your live
form or PDF links.

## Swapping in real photos

Vendor cards and the editorial image blocks currently show tasteful generated
placeholder art (the `.ph` blocks).

- **Vendors:** add a `photo: "images/vendors/name.jpg"` line to any vendor in
  `js/vendors-data.js` — the photo automatically replaces the placeholder.
- **Page imagery:** replace any `<div class="ph ...">` in the HTML with an
  `<img>` (keep a descriptive `alt`), or drop an `<img class="ph-photo">` inside
  the existing `.ph` div to keep the rounded frame.

Several vendors in `js/vendors-data.js` are marked `(Placeholder.)` — swap them
for the real vendor roster as you collect names and blurbs.

## Before launch

- Wire the contact form to a real backend (Formspree, Netlify Forms, or your own
  endpoint) — see the note in `js/site.js` → `initContactForm()`. It currently
  validates and shows a success state client-side only.
- Replace the `#` application form links in `js/config.js`.

## File map

```
index.html      Home (hero, essentials, Double Up Food Bucks, featured vendors, news)
about.html      History, producer-only story, why markets matter, why buy local
vendors.html    Filterable vendor grid
news.html       News list        post.html   Individual post (post.html?id=...)
apply.html      Application status banner + vendor info + community orgs
contact.html    Hours, email, contact form, embedded map
css/style.css   All styling (design tokens at the top)
js/config.js    ★ Season/hours/contact/application config — single source of truth
js/vendors-data.js  ★ Vendor directory
js/news-data.js     ★ News posts
js/site.js      Shared header/footer + page rendering (rarely needs editing)
```
