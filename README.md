# TMirror content site — Astro + Markdown

Static content site for **TMirror: Tesla Screen Mirror**.
Deployed to https://tmirror.ldtiger.com via Cloudflare Pages (project to be
created — see below), from the `main` branch of
https://github.com/ldtech007/tmirror.git.

Verified facts baked into the site (from the Apple iTunes lookup for
id 6764506782, checked 2026-12-02, and the App Store description):
icon is the real App Store icon (`public/app-icon.png`); free to download;
3-day free trial on the monthly plan ($0.99/month after, cancel anytime) or $0.99 once for lifetime;
10 minutes free on day 1 then 5 minutes free a day without membership;
v1.6 (released 2026-12-01, first released 2026-06-29);
iOS 16.0+, 25.4 MB, Entertainment + Utilities, 4+, 0 ratings; US App Store
only — not in the mainland China App Store; App Store link
https://apps.apple.com/us/app/tmirror-tesla-screen-mirror/id6764506782.
Screenshots in `public/shot-*.jpg` are the real App Store screenshots.

Use-case split (user correction 2026-12-02, applies everywhere on the site):
videos / movies / streaming / web browsing are parked-or-charging only;
navigation / maps mirroring can be used while driving; always follow local
traffic laws and do not touch the phone or the Tesla browser while driving.
The App Store description's "while parked" line covers video only — do not
quote it as a universal rule.

## Develop

```bash
npm install
npm run dev     # local preview
npm run build   # outputs static site to dist/
```

## Add a new guide

1. Copy an existing file in `src/content/guides/`, e.g. `setup.md`, to a new
   slug, e.g. `src/content/guides/roadtrip.md`.
2. Fill in the frontmatter at the top (same keys as the other guides):
   `title`, `scenario`, `category` (`video` | `everyday` | `customise` |
   `help`), `pair`, `dek`, `meta[]`, `cardTitle`, `cardDek`, `updated`.
3. Write the body in Markdown: a short intro, `### Step 1/2/3` headings with
   the exact in-app button names in **bold**, a `> Good to know:` tip, and
   a `## FAQ` section. Keep every claim to what the app actually does:
   mirroring shows whatever is on the phone; the Tesla browser is the
   display; protected (DRM) content may not play; video is parked-only,
   maps may be used while driving. Do **not** claim CarPlay/Android Auto,
   a Tesla native app, use while driving for video, offline use, or that
   any one streaming service is guaranteed to work.
4. Commit and push to `main` (or open a PR branch and merge). The new guide
   appears automatically on the homepage guides list and at
   `/guides/<slug>/` — no code changes needed. Translate it into the other
   8 languages under `src/content/guides/<lang>/<slug>.md` (see
   I18N_KEYS.md).

## Regenerate llms-full.txt

```bash
python3 scripts/build-llms-full.py   # after editing English guides
```

## Cloudflare Pages settings (to be created)

- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Production branch: `main`
- Custom domain: `tmirror.ldtiger.com`

Every push to `main` rebuilds and redeploys; every pull request gets a
preview deployment link automatically.

## Still to do (manual)

- GitHub repo https://github.com/ldtech007/tmirror.git — created and pushed
  2026-12-02 (`main`, 131 files). The fine-grained token covers sublive +
  tmirror with Contents write.
- Cloudflare Pages project `tmirror` live since 2026-12-02; custom domain
  `tmirror.ldtiger.com` active with SSL; every push to `main` redeploys.
- Search-console verification for the new domain (no verification files
  were copied from the old site — Bing/Google/Baidu/Sogou files must
  be created fresh for tmirror.ldtiger.com).
- Check the homepage on a real phone.
