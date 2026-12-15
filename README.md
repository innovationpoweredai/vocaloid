# twintail.in (vocaloid.in)

Static website for **twintail.in** (`vocaloid.in`), India's Vocaloid & virtual singer community hub, optimized for Google SEO and deployed to GitHub Pages via GitHub Actions.

## Project Structure

```text
.
├── .github/workflows/
│   └── static.yml         # Builds and deploys public site files to GitHub Pages
├── assets/
│   └── images/
│       ├── favicon.webp   # Site favicon & PWA icon
│       ├── hero-banner.webp # Landing hero & Open Graph banner
│       ├── logo.png       # Site branding image
│       └── mascot-miku.webp # Community mascot artwork
├── auth/
│   └── callback.html      # Supabase OAuth callback (/auth/callback)
├── css/
│   └── features.css       # Essential community utilities & countdown styling
├── docs/
│   └── SUPABASE_SETUP.md  # Supabase authentication setup guide
├── js/
│   ├── app.js             # Music player controls (used by musicplay.html)
│   ├── auth.js            # Supabase auth helpers
│   ├── config.js          # Supabase project & redirect configuration
│   ├── features.js        # Essential site utilities & event countdown
│   ├── session.js         # User session persistence
│   ├── supabase.js        # Supabase client initializer
│   └── ui-auth.js         # Auth UI bindings
├── sql/
│   └── schema.sql         # Supabase database schema & RLS policies
├── CNAME                  # Custom domain configuration (vocaloid.in)
├── README.md              # Project documentation
├── index.html             # Main landing page
├── bot.html               # Bot documentation / Terms of Service page
├── community.html         # Community hub page
├── events.html            # Events & Monday Music Night page
├── highlights.html        # Highlights & curated artwork gallery
├── mobile.html            # Mobile landing page
├── musicplay.html         # Music player page
├── t&c.html               # Terms & conditions
├── manifest.webmanifest   # PWA web app manifest
├── robots.txt             # Search engine crawler directives
├── sitemap.xml            # XML sitemap for Google Search Console
├── bg_site.mp4            # Background video (referenced by index.html)
└── side_drawer_bg.mp4     # Drawer background video asset
```

## Google SEO & Deployment

- **SEO & Metadata**: Pages include canonical links, Open Graph & Twitter metadata, `robots.txt`, `sitemap.xml`, and JSON-LD structured data (`Organization`, `WebSite`, `FAQPage`, `Event`, `CollectionPage`, `WebPage`).
- **GitHub Pages Deployment**: Pushes to `main` automatically run `.github/workflows/static.yml`, which packages the public site assets (`*.html`, `CNAME`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `assets/`, `auth/`, `css/`, `js/`, and media files) and deploys them to GitHub Pages (`vocaloid.in`), keeping `docs/`, `sql/`, and `README.md` out of the published output.
