# TMirror content site — i18n keys & translator guide

The site is English-first with 9 languages routed by URL prefix:
`en` (no prefix), `ja`, `ko`, `es`, `de`, `fr`, `pt-br`, `zh-tw`, `zh-cn`.
The language registry lives in `src/i18n/langs.ts`. All 9 dictionaries and
all 10 guides × 9 languages exist (translated 2026-12-02).

## What a translator delivers for one language `<lang>`

1. **Dictionary file — `src/i18n/<lang>.ts`.** Copy `src/i18n/en.ts`, translate
   the VALUES only. Same keys, same structure, same export shape
   (`export const dict = {...}` + `export type Dict = typeof dict` +
   `export default dict`). It is already wired in `src/i18n/index.ts`.
2. **Guide files — `src/content/guides/<lang>/<slug>.md`, one per English guide.**
   All 10 slugs: `charging`, `youtube`, `streaming`, `maps`, `music`,
   `browsing`, `setup`, `audio`, `troubleshooting`, `layout`. Same frontmatter
   keys (`title`, `scenario`, `category`, `pair`, `dek`, `meta[]`, `cardTitle`,
   `cardDek`, `updated`), translated values, and the **same `updated` dates**
   as the English originals. Translate the Markdown body the same way.
   Do NOT change `category` (it drives the filters: `video`, `everyday`,
   `customise`, `help`) and do NOT rename the file.
3. **Verify:** `npm run build` must pass, and `dist/<lang>/index.html` and
   `dist/<lang>/guides/<slug>/index.html` must exist for all 10 guides.

## Translation rules

- **Natural local phrasing, not word-for-word.**
- **Product / app terms stay EXACTLY as-is in every language:** TMirror,
  Tesla, "Start Mirroring", "Personal Hotspot", App Store, iOS 16.0+, Free.
- **Facts stay exactly as-is:** free to download; membership $0.99/month
  after a 3-day free trial, or $4.99 once for lifetime; 10 minutes free on
  day 1, then 5 minutes free a day without membership; v1.6, iOS 16.0+,
  25.4 MB, US App Store only, 3 setup steps. The strings **$0.99/month**,
  **$4.99**, **3-day free trial**, **10 minutes** and **5 minutes** stay
  identical in every language.
- **Use-case split (never a blanket parked-only line):** videos / movies /
  streaming / web browsing are parked-or-charging only; navigation / maps
  mirroring can be used while driving; follow local traffic laws, do not
  touch the phone or the Tesla browser while driving.
- **Keep the inline HTML tags** (`<strong>…</strong>`, `<br/>`).
- **Keep the placeholders.** `guideCountTemplate` must keep `{shown}` and
  `{total}` exactly.
- **Step headings** use the localized word + number (see
  `src/lib/guideJsonLd.ts` STEP_RE): Step / ステップ / 단계 / Schritt /
  Paso / Étape / Passo / 步驟 / 步骤.
- **FAQ headings** use the localized heading (see `FAQ_HEADINGS` in
  `src/lib/guideJsonLd.ts`): FAQ / よくある質問 / 자주 묻는 질문 /
  Preguntas frecuentes / Häufige Fragen / Questions fréquentes /
  Perguntas frequentes / 常見問題 / 常见问题.
- **No Simplified Chinese in `zh-tw`.** Traditional characters only.
- **zh-cn is aimed at OVERSEAS Chinese users** — TMirror is **not listed
  in the mainland China App Store**, so zh-cn copy must never imply a
  mainland listing or mainland availability.

## How the pieces fit

- `src/i18n/langs.ts` — language list, URL segments, labels, `htmlLang` /
  `hreflang`, and `mapBrowserLang()`. The first-visit redirect script in
  `src/layouts/Layout.astro` replicates that mapping inline.
- `src/i18n/en.ts` — the English dict (source of truth for keys/values).
- `src/i18n/index.ts` — `getDict(lang)`; unknown languages fall back to `en`.
- `src/components/HomePage.astro` — the whole homepage, props
  `{ lang, dict, guides }`. Hero is a Tesla-browser mock built from the
  real App Store screenshots — no PiP demo (TMirror has no PiP).
- `src/components/GuidePage.astro` — one guide page, props
  `{ lang, dict, guide, related }`.
- `src/layouts/Layout.astro` — props `{ lang, title, description,
  alternates }`; renders `<html lang>`, canonical + hreflang links,
  the header language switcher (sets `localStorage 'tmirror-lang'`),
  and the first-visit detection script.
