# vocaloid.in

Static website for **vocaloid.in**, deployed to GitHub Pages via GitHub Actions.

## Project Structure

```text
.
├── .github/workflows/
│   └── static.yml         # Builds and deploys public site files to GitHub Pages
├── assets/
│   └── images/
│       └── logo.png       # Site icon / branding image
├── auth/
│   └── callback.html      # Supabase OAuth callback (/auth/callback)
├── docs/
│   └── SUPABASE_SETUP.md  # Supabase authentication setup guide
├── js/
│   ├── app.js             # Music player controls (used by musicplay.html)
│   ├── auth.js            # Supabase auth helpers
│   ├── config.js          # Supabase project & redirect configuration
│   ├── session.js         # User session persistence
│   ├── supabase.js        # Supabase client initializer
│   └── ui-auth.js         # Auth UI bindings
├── sql/
│   └── schema.sql         # Supabase database schema & RLS policies
├── CNAME                  # Custom domain configuration (vocaloid.in)
├── index.html             # Main landing page
├── bot.html               # Bot documentation page
├── community.html         # Community page
├── events.html            # Events page
├── highlights.html        # Highlights gallery
├── mobile.html            # Mobile landing page
├── musicplay.html         # Music player page
├── t&c.html               # Terms & conditions
├── bg_site.mp4            # Background video (referenced by index.html)
└── side_drawer_bg.mp4     # Drawer background video asset
```

## Deployment

Pushes to `main` automatically run `.github/workflows/static.yml`, which packages the public site assets (`*.html`, `CNAME`, `assets/`, `auth/`, `js/`, and media files) and deploys them to GitHub Pages (`vocaloid.in`), keeping `docs/`, `sql/`, and `README.md` out of the published output.
