# MedCode

**MedCode — Biology × AI Software Factory.** A store for lab and clinic software. The factory configures each app. Suggestions run on the server. Cellinone opens as a workspace in the store. A request with no shelf match builds a workspace in that same layout. Dictation uses Soniox when `SONIOX_API_KEY` is set.

Agents turn one laboratory’s or one clinic’s own workflow into on-prem software. Cellinone is the imaging workspace. The same factory configures the clinic record.

## Product

Labs and clinics do not share one workflow. Generic software fits a vendor’s average customer. Software built for one site, scoped as a services project, is expensive, slow, and finished the day the microscope or the form changes.

MedCode intakes the site and runs it through eight agents:

1. Intake — the lab’s or clinic’s own workflow
2. Design
3. Build
4. Test
5. Review and security
6. Deploy
7. Operate
8. Maintain

Two product lines share that pipeline:

- **Cellinone**, the imaging workspace, configured per microscope. Readers follow the file the instrument writes: `.oir`, `.czi`, `.nd2`, `.lif`. Cellpose, FRET ratios (ATeam, Laconic), exports, an assistant sidebar, and a local analysis server keep raw data in the lab. Public site: [cellinone.com](https://cellinone.com).
- **Clinic EMR**, configured per clinic. Visits, roles, and forms in. An on-prem record out.

Deployment is on premises. Raw images and records stay in the building. Three YC Requests for Startups on the Winter 2027 list name that constraint: [AI for the Air-Gapped Economy](https://www.ycombinator.com/rfs#ai-for-the-air-gapped-economy) (Brad Flora), [Own Your Intelligence](https://www.ycombinator.com/rfs#own-your-intelligence) (Jon Xu), and [Vertical Foundation Models](https://www.ycombinator.com/rfs#vertical-foundation-models) (Diana Hu).

**Configure a lab** writes the site spec in the browser. Every microscope uses the same on-prem status. The YAML `reader` is the format (`.oir`, `.czi`, `.nd2`, `.lif`). A FRET ratio without a CFP/YFP pair flags the missing channels.

Go-to-market starts with university bio-imaging labs in Singapore and California, licensed per lab per year, then clinic records on the same factory.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847). The dev server listens on port 3847, on all interfaces. `allowedDevOrigins` includes `127.0.0.1` so that URL can hydrate.

`.env.local` is gitignored (`.env*.local`). Leave the values empty and the site still builds and runs. Sign-in and checkout then say they are not configured. No real secrets belong in the repo.

Production build is a normal Next.js server build. It does not write a static `out/` directory.

```bash
npm run build
npm start
```

## Language

The page is English. The header switches to Japanese and stores the choice in `localStorage` under `medcode-lang`. Copy lives in `lib/copy/en.ts` and `lib/copy/ja.ts`.

## A 90-second click path

1. Hero: “Ship the software one lab actually runs.”
2. **Configure a lab**. Cellinone preset is `.oir`. **Zeiss FRET** switches the badge to `.czi`. The spec stays on premises for every maker.
3. **Factory**, then **Review** — the data path.
4. Cellinone, then the market bars: Singapore 34% Evident, California 46% Zeiss.
5. Toggle **日本語**, then back to EN.

## Maintainer notes

Stripe test checkout uses the floor of the illustrative annual band (USD 15,000–40,000 per year, per site). The instrument count — 294 instruments; Singapore 96 / 10 facilities; California 198 / 16 — is our estimate from public core facility lists, December 2026. It is not a TAM.

Contact on the page is Yu Iwase, Founder, Kitasato University: [github.com/Yu220284](https://github.com/Yu220284). The Cellinone link is [https://cellinone.com](https://cellinone.com) only.

## Auth and saved specs

Google sign-in uses Supabase Auth. The header shows sign-in and sign-out. If the Supabase URL or anon key is missing, the header says sign-in is not configured and does not throw.

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. In the Supabase dashboard, enable the Google provider.
4. Set the redirect URL to `<NEXT_PUBLIC_SITE_URL>/auth/callback`. Locally that is `http://127.0.0.1:3847/auth/callback`.
5. Run `supabase/migrations/20261205082833_specs.sql` on that project (SQL editor or `supabase db push`). The table is `public.specs` (`lab` or `clinic`), with row level security so a signed-in user can select, insert, update, and delete only their own rows.

`lib/specs.ts` exports a client-only helper:

```ts
saveSpec({ kind, name, yaml }: { kind: "lab" | "clinic"; name: string; yaml: string })
```

Call it from a Client Component. The dashboard semi-bespoke spec uses `saveSpec({ kind: "lab", name, yaml })`. A clinic configurator can later call `saveSpec({ kind: "clinic", name, yaml })`. Do not import it from a Server Component or a route handler.

Session refresh lives in `proxy.ts` (`export async function proxy`). It calls `supabase.auth.getClaims()`. If the Supabase URL or anon key is missing, the proxy returns `NextResponse.next()` and does not throw.

## Checkout

`POST /api/checkout` opens Stripe Checkout in test mode for the annual lab or clinic license. The published band is USD 15,000–40,000 per year and is illustrative. The route sends inline `price_data` at the floor: 1,500,000 cents, USD, recurring yearly. The product name says illustrative / test mode.

- Set `STRIPE_SECRET_KEY` to a key that starts with `sk_test_`. Any other secret returns HTTP 400.
- If `STRIPE_SECRET_KEY` is missing, the route returns HTTP 503 and the button says checkout is not configured.
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is the matching test publishable key. This checkout creates the session on the server and redirects to Stripe, so the button does not load Stripe.js.
- `NEXT_PUBLIC_SITE_URL` is the origin for the success and cancel URLs (`/billing/success`, `/billing/cancel`).

## Deploy

The site is a Next.js server app and can be hosted on Vercel. There is no static `out/` export.

1. Push the branch and open a pull request. Do not push directly to `main`.
2. In Vercel, import the repository. Framework preset: Next.js. Build command: `npm run build`. Do not set the output directory to `out`.
3. Set the same keys as `.env.example` in Vercel Environment Variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`, and `NEXT_PUBLIC_CELLINONE_APP_URL` (the live Cellinone app's production URL; empty opens cellinone.com).
4. Set `NEXT_PUBLIC_SITE_URL` to the deployment origin, and add `<NEXT_PUBLIC_SITE_URL>/auth/callback` as the Supabase Google redirect URL.
5. Run the specs migration on the Supabase project those keys point at.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS. Server build. Interactive pieces are client components. shadcn-style `Button` (`class-variance-authority`, Radix slot) is the shared control. Supabase Auth for Google sign-in. Stripe Checkout in test mode for the annual license.

## 概要

MedCode — 生物学 × AI ソフトウェア工場。Cellinone はイメージングの作業環境で、同じ工場がクリニックの記録を構成する。英語が既定で、ヘッダから日本語に切り替える。起動は `.env.example` を `.env.local` にコピーしたあと `npm install`、`npm run dev`（ポート 3847）。`npm run build` は通常の Next.js サーバビルドで、`out/` への静的書き出しはしない。Stripe のテスト決済は、説明用の年額（15,000〜40,000 米ドル）の下限 15,000 米ドルです。機器台数は公開コアファシリティ一覧からの推計（2026年12月、294台）。仕様の保存はクライアント専用の `saveSpec({ kind: "lab" | "clinic", name, yaml })`。Google のリダイレクト URL は `<NEXT_PUBLIC_SITE_URL>/auth/callback`。
