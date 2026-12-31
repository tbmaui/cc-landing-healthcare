# Healthcare landing page: plain HTML package

Built Dec 31, 2026 from the final Lovable version of this page. No WordPress, PHP, React or build step is needed to host it.

Intended URL (from the page's canonical tag): https://www.completecontroller.com/info/healthcare/

## What's in this folder

- `index.html`: the complete page, including its own Complete Controller header and footer.
- `content.html`: only the page body (the `<main>` section), for placing inside the site's existing header and footer.
- `page-imports/`: the page's CSS, JavaScript and images. Every file name starts with `healthcare` so it can sit beside the other page packages without overwriting anything.

## Option A: standalone page

1. Upload `page-imports/` to the site root so the files are served at `/page-imports/...`.
2. Serve `index.html` at the page URL above.

## Option B: inside the existing site template

1. Upload `page-imports/` to the site root.
2. In the page's head, load:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap">
<link rel="stylesheet" href="/page-imports/css/healthcare.css">
```

3. Paste the contents of `content.html` into the content area. Keep the wrapper `<div id="cc-html-healthcare">`, since all of the page's CSS is scoped to it and cannot affect the site's header, footer or other pages. If the template already supplies a `<main>`, change the inner `<main>` tag to a `<div>` and keep its id.
4. Load the script once, after the content: `<script src="/page-imports/js/healthcare.js" defer></script>`
5. Copy the title, meta description, canonical and structured data (JSON-LD) from the head of `index.html` into the page's SEO settings.

## Forms, video and behavior

- The quote form is HubSpot form `4ed46381-c1f2-461e-8394-fbe9bfd3273a` (portal 2446402, region na2). It loads from HubSpot's own embed script, so the site's domain must be allowed in HubSpot. No test leads were sent while preparing this package.
- Every "Get Your Free Quote" button jumps to that on-page form. Pricing links go to https://www.completecontroller.com/pricing-sign-up/.
- The CAS-i video loads from YouTube only after a visitor clicks play.
- The FAQ shows 6 questions and a button that reveals all 17.
- On phones, the menu button opens the page's own section links.

Please clear the page and CDN cache after publishing.
