# Project memory

## Product intent & audience

- Rebuild of the personal tennis-coach one-pager „Tennis mit Martin | Graz“ (originally Wix), deployed on GitHub Pages.
- Single-page site: Hero, Über mich, Erfolge, Fragen (FAQ), Kontakt, plus header and footer.
- Audience: prospective tennis students in Graz looking for a private coach.

## Brand personality & voice

- Personal, friendly, approachable (hero greeting „Hi :) Lust auf Tennis?“).
- German-language content throughout.

## Visual design & UX direction

- Dark tennis-court aesthetic with lime (tennis-ball) accent color.
- Hero with photo and CTA buttons; about with bio, qualifications, images; achievements list; FAQ as collapsible accordion; contact section with Instagram, superprof.com, and an inquiry form.
- Sticky header on scroll; all sections integrated into navigation.
- Banner photo: object position set to show the upper part of the image (two faces visible), not cropped away.
- Blue court photo used as dark-translucent background behind the text in the „Fragen“ (FAQ) section.
- User-provided photo of feet placed at the very bottom of the page (footer area); stock Pexels placeholders fully replaced with the five user-provided photos.
- lucide-react has no tennis-ball icon; a custom ball icon is used instead.

## Decisions, constraints & rationale

- Contact form („Stunde direkt anfragen“): submissions now go through a server-side sending service directly to Martin's address (configured in code, never stored here). The previous mailto flow (opening the visitor's email client) was removed; no storage in a project database.
- The sending service may require a one-time confirmation on first use; pending user confirmation.
- Former Supabase submission flow was removed; Supabase env vars and GitHub Pages secrets are no longer needed for the form.
- Email spam protection: contact card and footer show „Martin Supnig“ under „E-Mail“ instead of the raw address; clicking opens the inquiry form.
- FAQ content (equipment/loan racket, first-session prep, public courts vs. clay, first-lesson flow, group size max 4, 1–2 hours/day) provided by the user; rendered as accordion items.
- GitHub Pages deployment: relative build paths, GitHub Actions workflow publishes on push to `main`.

## Open questions & assumptions

- One-time activation/confirmation of the server-side sending service may still be required; not yet confirmed as done.
- No fallback (e.g. copy-to-clipboard) exists for visitors if the sending service fails or is unconfirmed.
- Assume deployment at `https://<user>.github.io/<repo>/`; repo setup not yet confirmed by user.