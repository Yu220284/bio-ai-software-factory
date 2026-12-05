# Medisofts

Marketing site for **Medisofts**, a Biology × AI Software Factory.

AI agents turn a single laboratory’s or clinic’s workflow into custom, on-premises software. **Cellinone** is our imaging workspace; the same factory configures on-prem **Clinic EMR** systems.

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

Two product lines share this pipeline:

- **Cellinone** — an imaging workspace configured per microscope. Native readers match the exact file formats each instrument outputs (`.oir`, `.czi`, `.nd2`, `.lif`). Built-in Cellpose segmentation, FRET ratio analysis (ATeam, Laconic), data exports, an AI assistant sidebar, and a local analysis server keep all raw data inside the lab. Public site: [cellinone.com](https://cellinone.com).
- **Clinic EMR** — an electronic health record configured per clinic, turning local visit types, staff roles, and clinical forms directly into an on-premises system.

All deployments run on premises so raw images and patient records never leave the building. Three Y Combinator Requests for Startups (Winter 2027) highlight this exact shift: [AI for the Air-Gapped Economy](https://www.ycombinator.com/rfs#ai-for-the-air-gapped-economy) (Brad Flora), [Own Your Intelligence](https://www.ycombinator.com/rfs#own-your-intelligence) (Jon Xu), and [Vertical Foundation Models](https://www.ycombinator.com/rfs#vertical-foundation-models) (Diana Hu).

**Configure a lab** generates a live site spec directly in the browser. Every microscope configuration defaults to on-premises deployment, maps the YAML `reader` to the native format (`.oir`, `.czi`, `.nd2`, `.lif`), and flags missing channels if a FRET ratio is selected without a CFP/YFP pair.

Our go-to-market starts with university bio-imaging labs in Singapore and California on an annual per-lab license, then expands to clinic EMRs on the same factory pipeline.

## Run locally

```bash
npm install
npm run dev
