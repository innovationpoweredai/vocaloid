# twintail.in (vocaloid.in)

Static website for **twintail.in** (`vocaloid.in`), featuring the **twintail.in** 50-feature interactive studio (`css/features.css` & `js/features.js`), PWA manifest, and custom artworks, deployed to GitHub Pages via GitHub Actions.

## Project Structure

```text
.
├── .github/workflows/
│   └── static.yml             # Builds and deploys public site files to GitHub Pages
├── assets/
│   └── images/
│       ├── favicon.webp       # Site favicon & PWA icon
│       ├── hero-banner.webp   # Landing hero & Open Graph banner
│       ├── logo.png           # Site branding image
│       ├── mascot-miku.webp   # Interactive studio mascot artwork
│       ├── stage-concert.jpg  # Concert stage gallery artwork
│       ├── synth-studio.jpg   # Synth studio gallery artwork
│       └── twintail-album.jpg # Album showcase gallery artwork
├── auth/
│   └── callback.html          # Supabase OAuth callback (/auth/callback)
├── css/
│   └── features.css           # Modular styling for the 50-feature interactive studio
├── docs/
│   └── SUPABASE_SETUP.md      # Supabase authentication setup guide
├── js/
│   ├── app.js                 # Music player controls (used by musicplay.html)
│   ├── auth.js                # Supabase auth helpers
│   ├── config.js              # Supabase project & redirect configuration
│   ├── features.js            # Modular 50-feature interactive studio engine
│   ├── session.js             # User session persistence
│   ├── supabase.js            # Supabase client initializer
│   └── ui-auth.js             # Auth UI bindings
├── sql/
│   └── schema.sql             # Supabase database schema & RLS policies
├── CNAME                      # Custom domain configuration (vocaloid.in)
├── manifest.webmanifest       # PWA web app manifest
├── index.html                 # Main landing page & 50-feature interactive studio
├── bot.html                   # Bot documentation page
├── community.html             # Community page
├── events.html                # Events & live countdown page
├── highlights.html            # Highlights & expanded artwork archive
├── mobile.html                # Mobile landing page
├── musicplay.html             # Music player page
├── t&c.html                   # Terms & conditions
├── bg_site.mp4                # Background video (referenced by index.html)
└── side_drawer_bg.mp4         # Drawer background video asset
```

## Deployment

Pushes to `main` automatically run `.github/workflows/static.yml`, which packages the public site assets (`*.html`, `CNAME`, `manifest.webmanifest`, `assets/`, `auth/`, `css/`, `js/`, and media files) and deploys them to GitHub Pages (`vocaloid.in`), keeping `docs/`, `sql/`, and `README.md` out of the published output.
