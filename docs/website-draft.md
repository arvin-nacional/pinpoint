# Pinpoint website draft

The homepage content follows the supplied `pinpoint profile 2026.pdf`. Core copy, services, process, industries and five project summaries are kept in `src/components/Pinpoint/content.ts` and `Home.tsx`. This first draft is authored in code; it does not read homepage content from a Payload collection. Existing Payload collections and routes remain available.

## Assets

- `public/brand/hero.webp`: AI-generated editorial portrait, generated with the built-in Image Generation tool and converted to WebP. It is illustrative brand imagery, not a photograph of a Pinpoint employee.
- The other five WebP images are cropped directly from the supplied PDF. Their source resolution is low; replace with original case-study images before a final launch.
- The wordmark is a typographic interpretation of the profile. Replace with an official vector logo when available.

Final hero generation prompt:

> Use case: photorealistic-natural. Asset type: full bleed portrait photograph for the Pinpoint communication and creative agency website, inspired by their existing Philippine company profile. Create an editorial close-up portrait of a young adult Filipina woman with dark hair, looking upwards and to the right with a subtle confident hopeful smile, natural authentic skin texture, wearing a dark navy top. Nighttime Manila city architecture softly out of focus behind her, cinematic cool blue light and subtle warm coral rim lighting. Subject positioned on the right half of a landscape image, head fully visible with room above; dark navy negative space left. Premium thoughtful human-centered brand photography, fine film grain. No text, no logos, no graphics or ribbons. Landscape 3:2.

## Enquiries

The PDF provides no email address or contact details. The form validates fields and downloads a plain-text project brief locally. It explicitly says it does not send an enquiry. Add a confirmed contact destination and delivery integration before enabling enquiry submissions.

## Verification

TypeScript checked successfully. Browser checks covered desktop and mobile layouts, image loading, mobile menu, expandable services, work filtering, project dialog and a sample project-brief download.

Production build (pnpm build) passed, including TypeScript, static generation and sitemap generation.
