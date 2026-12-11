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

## Decisions, constraints & rationale

- Contact form: submissions open the visitor's email client with a prefilled mail to Martin's address (subject, name, reply address, message). No server-side storage; confirmation copy explains the mail client handles final sending. Martin's address is configured in code, not stored here.
- Former Supabase submission flow was removed; Supabase env vars and GitHub Pages secrets are no longer needed for the form.
- Email spam protection: contact card and footer show „Martin Supnig“ under „E-Mail“ instead of the raw address; clicking opens the inquiry form.
- FAQ content (equipment/loan racket, first-session prep, public courts vs. clay, first-lesson flow, group size max 4, 1–2 hours/day) provided by the user; rendered as accordion items.
- lucide-react has no tennis-ball icon; a custom ball icon is used instead.
- GitHub Pages deployment: relative build paths, GitHub Actions workflow publishes on push to `main`.
- Stock Pexels placeholders fully replaced with the five user-provided photos.

## Open questions & assumptions

- Users without a configured email client can't submit via the form; no fallback (e.g. copy-to-clipboard) requested yet.
- Assume deployment at `https://<user>.github.io/<repo>/`; repo setup not yet confirmed by user.