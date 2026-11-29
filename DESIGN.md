# Arkanis Studio — V7 / Arcane Violet

## Source of truth
The included index.html, styles.css, app.js and logo.svg are the working standalone design reference. Open index.html in a browser (or serve the folder locally). No build or dependencies are required. This is a browser-ready prototype, not a production Next.js application.

## Identity
- Georgian (ka) is the initial language; English (en) is secondary.
- Hero slogan: სიმარტივე სირთულის მიღმა. / Mastering complexity.
- Geometric A monogram and animated canvas orb, labeled FIG. 01 — ARCANE GEOMETRY.
- Typography: Noto Sans Georgian preferred, Arial fallback. Fonts are not bundled. For production, configure licensed Noto Sans Georgian and the Latin typography explicitly.
- Palette: background #12111A, foreground #F1EDF8, accent #AE9BDA, muted #A5A0B3, borders #373043, CTA #D7C8FA, secondary surface #1D1928.
- No neon gradients, unnecessary rounding or additional decorative elements.

## Layout and behavior
Header, hero, services (four categories), projects, about, contact/footer, fixed bottom-right chat. Use the CSS as the reference for responsive typography, spacing and hover states. Service grid has 4/2/1 columns. Contact button has 32px top margin on desktop and 24px at widths up to 590px, with the preceding paragraph margin reset. The canvas responds to pointer position, respects reduced motion, and pauses when outside the viewport or the tab is hidden.

## Codex handoff
Read these files, then implement in the existing project's framework without redesigning. Separate header, hero, orb, services, projects, about, footer and chat into reusable components. For Next.js, keep static sections server-rendered and isolate interactive components. Use locale-specific routes and translation dictionaries, localized metadata and hreflang; default Georgian. Verify screenshots at 1440, 768, 390 and 360 CSS pixels, and check keyboard navigation, mobile menu, language switcher, chat and reduced-motion behavior. The standalone reference uses normal browser scrolling, with genuinely fixed chat, rather than the embedded preview toolbar.

## Before launch
Forma Commerce and Nexus Platform are fictional concept placeholders, not verified completed client projects. Replace them with real approved projects. Chat is frontend-only and explicitly does not send messages. Connect a real provider or backend before launch. No personal contact details have been invented. Verify logo and trademark availability independently. The standalone language switcher updates the current page but does not implement localized routes or persistence; those are production tasks.
