# Garden View Restaurant, Matheran: concept website

A one-page concept website for Garden View Restaurant (pure veg, multi-cuisine), Kapadia Market, Matheran.
Made for the owner to review. Not the official site yet.

Static Next.js site (App Router, `output: 'export'`).

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Build
```bash
npm run build      # outputs to ./out
```

## Content
Everything is in `site.config.js`: menu, hours, contact, highlights, gallery, form options.
Items marked `CONFIRM` still need the owner's confirmation.

## Photos
`public/placeholders/` holds neutral placeholder images. Real photos go in `public/photos/`
(gitignored) and are used when `.env.local` contains `NEXT_PUBLIC_PHOTO_SET=local`.

## Deploy (GitHub Pages)
Push to `main`, then set Settings > Pages > Source to **GitHub Actions**.
