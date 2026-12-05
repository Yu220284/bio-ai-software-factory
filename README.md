# Biofactory

Marketing site for **Biofactory**, a Biology × AI Software Factory.

Agents turn one laboratory’s or one clinic’s own workflow into on-prem software. Cellinone is the imaging workspace. The same factory configures the clinic record.

## Product

Labs and clinics do not share one workflow. Generic software fits a vendor’s average customer. Software built for one site, scoped as a services project, is expensive, slow, and finished the day the microscope or the form changes.

Biofactory intakes the site and runs it through eight agents:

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
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847). The dev server listens on port 3847, on all interfaces. `allowedDevOrigins` includes `127.0.0.1` so that URL can hydrate.

Production build (static export, no server required):

```bash
npm run build
```

`output: 'export'` writes the site to `out/`. Preview that folder with any static file server, for example:

```bash
npx --yes serve out -p 3847
```

No environment variables. No backend. No secrets.

## Language

The page is English. The header switches to Japanese and stores the choice in `localStorage` under `biofactory-lang`. Copy lives in `lib/copy/en.ts` and `lib/copy/ja.ts`.

## A 90-second click path

1. Hero: “Ship the software one lab actually runs.”
2. **Configure a lab**. Cellinone preset is `.oir`. **Zeiss FRET** switches the badge to `.czi`. The spec stays on premises for every maker.
3. **Factory**, then **Review** — the data path.
4. Cellinone, then the market bars: Singapore 34% Evident, California 46% Zeiss.
5. Toggle **日本語**, then back to EN.

## Maintainer notes

The university license dollar band (USD 15,000–40,000) is illustrative. The instrument count — 294 instruments; Singapore 96 / 10 facilities; California 198 / 16 — is our estimate from public core facility lists, December 2026. It is not a TAM.

Contact on the page is Yu Iwase, Founder, Kitasato University: [github.com/Yu220284](https://github.com/Yu220284). The Cellinone link is [https://cellinone.com](https://cellinone.com) only.

## Deploy

The site is a static Next.js export and can be hosted on Vercel.

1. Push the project to a GitHub repository you control. The GitHub URL of that repository is the URL for the hackathon form.
2. In Vercel, import that repository. Framework preset: Next.js. Build command: `npm run build`. No environment variables.
3. This repo sets `output: 'export'`, so the build emits `out/`. If the project asks for an output directory, set it to `out`.
4. Deploy. Attach a domain when you have one. Until then the `*.vercel.app` URL is enough to click through.

`npm start` is not the static-export path. Use the hosted site, or serve `out/` as above.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS. Static export. Interactive pieces are client components. shadcn-style `Button` (`class-variance-authority`, Radix slot) is the shared control.

## 概要

生物学 × AI ソフトウェア工場のサイト。Cellinone はイメージングの作業環境で、同じ工場がクリニックの記録を構成する。英語が既定で、ヘッダから日本語に切り替える。起動は `npm install` のあと `npm run dev`（ポート 3847）。`npm run build` は静的書き出しで `out/` を作る。大学ライセンスの金額幅（15,000〜40,000 米ドル）は説明用。機器台数は公開コアファシリティ一覧からの推計（2026年12月、294台）。
