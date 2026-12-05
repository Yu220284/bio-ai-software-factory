# Medisofts

Marketing site for **Medisofts**, a Biology × AI Software Factory.

AI agents turn a single laboratory’s or clinic’s workflow into custom, on-premises software.

## Product

No two labs or clinics share the exact same workflow. Generic SaaS forces teams to adapt to a vendor’s average customer, while traditional custom-built software is expensive, slow, and breaks the moment a microscope or intake form changes.

**Medisofts** takes a site’s specific workflow and runs it through an eight-agent pipeline:

1. **Intake** — capture the lab’s or clinic’s actual workflow
2. **Design**
3. **Build**
4. **Test**
5. **Review and security**
6. **Deploy**
7. **Operate**
8. **Maintain**

All deployments run on premises so raw images and patient records never leave the building. Three Y Combinator Requests for Startups (Winter 2027) highlight this exact shift: [AI for the Air-Gapped Economy](https://www.ycombinator.com/rfs#ai-for-the-air-gapped-economy) (Brad Flora), [Own Your Intelligence](https://www.ycombinator.com/rfs#own-your-intelligence) (Jon Xu), and [Vertical Foundation Models](https://www.ycombinator.com/rfs#vertical-foundation-models) (Diana Hu).

**Configure a lab** generates a live site spec directly in the browser. Every microscope configuration defaults to on-premises deployment, maps the YAML `reader` to the native format (`.oir`, `.czi`, `.nd2`, `.lif`), and flags missing channels if a FRET ratio is selected without a CFP/YFP pair.

Our go-to-market starts with university bio-imaging labs in Singapore and California on an annual per-lab license, then expands to clinics on the same factory pipeline.

## 概要

**Medisofts**（Biology × AI ソフトウェア工場）のマーケティングサイトです。AIエージェントが研究室やクリニックごとの独自ワークフローを読み取り、オンプレミスで動作する専用ソフトウェアを構築します。

- **言語切り替え:** 英語がデフォルトで、ヘッダーから日本語に切り替えられます。
- **データ注記:** 大学向けライセンスの価格帯（年額 15,000〜40,000 米ドル）は説明用の目安です。機器台数は公開されているコアファシリティ一覧をもとにした推計値です（2026年12月時点、計294台）。

---

## Developer & Maintainer Notes

> The sections below are for developers, contributors, and hackathon demo walkthroughs.

### Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847). The dev server listens on port `3847` across all interfaces, and `allowedDevOrigins` includes `127.0.0.1` for proper hydration.

Production build (static export, no backend server required):

```bash
npm run build
```

Because `output: 'export'` is enabled, the build outputs static files to `out/`. You can preview it with any static file server:

```bash
npx --yes serve out -p 3847
```

No environment variables. No backend. No secrets.

### Language & Copy

The default language is English. Use the header toggle to switch to Japanese (stored in `localStorage` under `biofactory-lang`). All site copy lives in `lib/copy/en.ts` and `lib/copy/ja.ts`.

### Demo Click Path (90 seconds)

1. **Hero:** “Ship the software one lab actually runs.”
2. **Configure a lab:** The default preset outputs `.oir`. Selecting **Zeiss FRET** switches the badge to `.czi`, while keeping the spec on premises for every maker.
3. **Factory → Review:** Walk through the agent pipeline and data path.
4. **Market:** View the core-facility market share bars (Singapore: 34% Evident; California: 46% Zeiss).
5. **Language toggle:** Switch to **日本語**, then back to **EN**.

### Data & Contact

- The university license band (USD 15,000–40,000/year) is illustrative.
- The instrument counts (294 instruments total; Singapore: 96 across 10 facilities; California: 198 across 16 facilities) are our December 2026 estimates based on public core-facility lists and do not represent a formal TAM.
- Contact: Yu Iwase, Founder, Kitasato University — [github.com/Yu220284](https://github.com/Yu220284).

### Deploy (Vercel)

The site is a static Next.js export and can be deployed directly to Vercel:

1. Push this repository to a GitHub account you control (use this GitHub URL for the hackathon submission).
2. Import the repository in Vercel with **Framework Preset:** `Next.js`, **Build Command:** `npm run build`, and no environment variables.
3. Since `output: 'export'` emits to `out/`, set the **Output Directory** to `out` if prompted.
4. Deploy. The generated `*.vercel.app` URL is ready to share immediately, or you can attach a custom domain later.

Note: `npm start` is not used for static exports—use the hosted site or serve `out/` locally as shown above.

### Stack

Next.js (App Router), React, TypeScript, and Tailwind CSS (static export). Interactive sections are client components, sharing a shadcn-style `Button` (`class-variance-authority`, Radix Slot).
