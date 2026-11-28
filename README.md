# Charlie Studio — Kenya Marketing Portal

A production-quality, dark and cinematic multi-page marketing website for **Charlie Studio**, an integrated robot-dog and drone security/inspection studio targeting Kenya.

## Stack

- **React 19** + **Vite 8** + **TypeScript**
- **React Router** for client-side routing
- **Tailwind CSS v4** for styling
- **Lucide React** for icons

## Quick start

```bash
npm install
npm run dev
```

The dev server runs on `http://127.0.0.1:43123` by default. Open that URL in your browser.

```bash
npm run build
```

Builds the site into `dist/` for static hosting.

```bash
npm run lint
```

Runs `oxlint`.

## Project structure

```
public/images/extracted/   # All images extracted from the product PDF
public/images/site/        # Curated, renamed photos used on the site
src/content/siteContent.ts # Single source of truth for all content
src/components/            # Reusable UI components
src/pages/                 # Route-level pages
```

## How to change the homepage scenario order

All scenario content and the homepage order live in one file:

**`src/content/siteContent.ts`**

Find the array `homepageScenarioOrder` near the top of the file:

```ts
export const homepageScenarioOrder: string[] = [
  'premium-residential',
  'work-camps',
  'fire-building-safety',
  'factory-industrial',
  'mining-heavy',
  'power-chemical',
  'tunnel-pipe',
]
```

Re-order the IDs to change the cards on the homepage. Each ID must match a scenario key in the `scenarios` object in the same file.

## How to edit content

- **Scenarios / solutions**: edit objects under `scenarios` in `src/content/siteContent.ts`.
- **Stats, CTA, contact form labels**: edit the matching exported objects in the same file.
- **Navigation / brand**: edit `brand`, `nav`, etc. in the same file.
- **Images**: add new photos to `public/images/site/` and reference them with `/images/site/<file>` in `siteContent.ts`.

No facts, specs or numbers in the site are invented; they are taken from the attached product briefing and design brief.

## Contact details

The site now shows the confirmed Charlie Studio contact details:

- **Phone:** [+254 796 045045](tel:+254796045045)
- **Email:** [charley8studio@gmail.com](mailto:charley8studio@gmail.com)
- **Address:** Nyangumi Rd, Kilimani, Nairobi

These values live in `src/content/siteContent.ts` in the `contactInfo` object.

## Remaining placeholders / backend

- **Form backend**: the inquiry form records the submission to `localStorage` and shows a confirmation message. Connect it to a real endpoint or form service before launch.
- **Videos**: no videos are embedded or autoplayed. The media section uses still photos only, including stills extracted from the "Video" and "Video Materials" pages of the PDF.

## Content rules followed

- Claims, specs and numbers come only from the attached PDF and design brief.
- No invented prices, contact details, addresses, team bios, customer logos, case studies or certifications.
- No claim of completed deployments in Kenya, Africa or anywhere else.
- Single-manufacturer branding is avoided; the site presents the wheeled-legged platform as the current solution capability.
- For mining, chemical, petroleum, tunnel and explosion-prone needs, only PDF-listed capabilities are stated, and gaps are noted plainly.
