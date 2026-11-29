# AI@Princeton website

A plain static site (HTML + CSS, no build step), so it can be hosted directly on GitHub Pages.

## Files

```
index.html             About page (home): description, sponsors, officers
aitt.html              AITT page
past-presidents.html   Past Presidents page
css/style.css          All styling. Brand colours are at the top (--gold, --blue)
js/main.js             Makes the sponsor row loop seamlessly
images/                Logos and photos
```

## Editing content

Everything to fill in is marked `PLACEHOLDER` in the HTML, with a comment above it
showing exactly what to paste.

- **Officers:** copy one `<div class="officer sticker">` block per person in `index.html`.
  Put square photos in `images/officers/`.
- **Sponsors:** one `<div class="sponsor">` per sponsor in `index.html`, logos in
  `images/sponsors/`. List each sponsor once.
- **Past presidents:** one `<li>` per year in `past-presidents.html`, newest first.
- **Princeton logo:** add the official file to `images/` and swap it in for the
  `logo-slot` in each page's footer.
- **Top bar / footer:** these are copied into all three pages. If you change one, change all three.

## Previewing locally

Open `index.html` in a browser, or from this folder run:

```
python3 -m http.server 8000
```

and go to http://localhost:8000.

## Publishing on GitHub Pages

1. Push this folder to a GitHub repo (the files go at the top level of the repo).
2. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
3. After a minute the site is live at `https://<username>.github.io/<repo>/`.
4. To use the club domain: in the same Pages settings, enter it under **Custom domain**,
   and add the matching DNS records where the domain is managed (Cloudflare).
