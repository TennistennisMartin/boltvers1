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
- Banner photo: horizontally mirrored per user request so the blonde person appears on the right; object position still shows the upper part of the image (both faces visible). Use CSS transform to mirror rather than editing the image file.
- Blue court photo used as dark-translucent background behind the text in the „Fragen“ (FAQ) section.
- User-provided photo of feet placed at the very bottom of the page (footer area); stock Pexels placeholders fully replaced with the five user-provided photos.
- lucide-react has no tennis-ball icon; a custom ball icon is used instead.

## Decisions, constraints & rationale

- Contact form („Stunde direkt anfragen“): submissions go through a server-side sending service directly to Martin's address (configured in code, never stored here). No mailto flow; no storage in a project database.
- Success handling: the client now verifies the sending service's actual response and only shows success on confirmed delivery — a service failure must not display as a successful request. Sending credentials/config live only in code, never in memory.
- Email spam protection: contact card and footer show „Martin Supnig“ under „E-Mail“ instead of the raw address; clicking opens the inquiry form. This was fixed after it initially only scrolled back to the section without opening the form.
- Third CTA button under „Melde dich bei mir“ was also repaired to reach the email/contact action (user-reported breakage fixed).
- FAQ content (equipment/loan racket, first-session prep, public courts vs. clay, first-lesson flow, group size max 4, 1–2 hours/day) provided by the user; rendered as accordion items.
- GitHub Pages deployment: relative build paths, GitHub Actions workflow publishes on push to `main`.

## Open questions & assumptions

- A real end-to-end test send through the sending service has not been triggered; only local verification done. Service may still need one-time activation/confirmation.
- No fallback (e.g. copy-to-clipboard) exists for visitors if the sending service fails.
- Assume deployment at `https://<user>.github.io/<repo>/`; repo setup not yet confirmed by user.
- Confirm with user that the mirrored banner orientation and all three contact CTAs behave as expected in their preview.